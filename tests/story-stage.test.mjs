import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Stage = require('../src/story-stage.js');
const Models = require('../src/models.js');
const Fields = require('../src/calculus-fields.js');
const CalculusStories = require('../src/calculus-field-stories.js');
const LocalStories = require('../src/local-change-stories.js');
const DynamicsStories = require('../src/dynamics-extension-stories.js');
const StoryLibrary = require('../src/story-library.js');
const Scenes = require('../src/story-scenes.js');
const ids = ['gradient', 'directional-derivative', 'tangent-plane'];
const near = (actual, expected, tolerance = 1e-9) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)),
    `${actual} ≈ ${expected}`
  );
const hill = ({ x, y }) => 4 - 0.5 * x * x - 0.25 * y * y;
const storyFor = id =>
  CalculusStories.forSlug(id) ||
  LocalStories.forSlug(id) ||
  DynamicsStories.forSlug(id) ||
  StoryLibrary.forSlug(id);
const optionsFor = id => {
  const story = storyFor(id);
  return {
    id: 'stage:' + id,
    view: 'spatial',
    storyStage: 'spatial',
    stageReference: { ...story.parameters },
    controlBounds: Object.fromEntries(
      story.variables.map(({ key, min, max, step }) => [key, { min, max, step }])
    )
  };
};
const attrs = tag =>
  Object.fromEntries(Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), m => [m[1], m[2]]));
const worldPoints = data => {
  const points = [
    ...data.mesh.flatMap(cell => cell.corners),
    ...data.sliceX,
    ...data.sliceY,
    data.base,
    data.floor
  ];
  if (data.gradient) points.push(data.gradient.start, data.gradient.xTip, data.gradient.tip);
  if (data.direction) {
    const d = data.direction;
    points.push(
      d.start,
      d.tip,
      ...d.slice,
      ...d.tangent,
      ...d.horizontal,
      ...d.xContribution,
      ...d.yContribution,
      ...d.fan
    );
  }
  if (data.plane) {
    const p = data.plane;
    points.push(...p.corners, p.actual, p.predicted, ...p.error, ...p.displacement);
  }
  return points;
};

test('the spatial story adapter accepts its declared setting and falls back for other mathematics and views', () => {
  assert.ok(Object.isFrozen(Stage));
  for (const id of ids) {
    const p = { ...storyFor(id).parameters },
      options = optionsFor(id);
    assert.equal(Stage.supported(id), true);
    assert.ok(Stage.geometry(id, p, options));
    assert.equal(Stage.render(id, p), null, 'An implicit setting is not the authored story.');
    assert.equal(Stage.render(id, { ...p, c: 6 }, options), null);
    assert.equal(
      Stage.render(
        id,
        { ...p, a: 0.5 },
        { ...options, controlBounds: { ...options.controlBounds, a: { min: -1, max: 1 } } }
      ),
      null
    );
    assert.equal(
      Stage.render(id, { ...p, y: 1 }, options),
      null,
      'A nonvariable coordinate retains its declared reference.'
    );
    assert.equal(Stage.render(id, { ...p, x: NaN }, options), null);
    assert.equal(Stage.render(id, { ...p, extra: 1 }, options), null);
    for (const view of ['geometry', 'graph']) {
      const html = Scenes.render(id, p, { ...options, view });
      assert.match(html, /<svg\b/);
      assert.doesNotMatch(html, /class="[^"]*story-stage-scene/);
    }
    const general = { ...p, c: 6 };
    assert.equal(Models.evaluate(id, general).valid, true);
    const fallback = Scenes.render(id, general, options);
    assert.match(fallback, /<svg\b/);
    assert.doesNotMatch(fallback, /class="[^"]*story-stage-scene/);
    const variable = storyFor(id).variables[0];
    const outside = {
      ...p,
      [variable.key]: id === 'gradient' ? 2 : id === 'directional-derivative' ? -90 : 1
    };
    assert.equal(Models.evaluate(id, outside).valid, true);
    assert.equal(
      Stage.geometry(id, outside, options),
      null,
      'General-model inputs are not silently clamped to this story.'
    );
  }
  for (const id of ['chain-rule', 'sponge-duel', 'missing', '__proto__', null, {}]) {
    assert.equal(Stage.supported(id), false);
    assert.equal(Stage.render(id, {}, {}), null);
  }
});

test('every sampled surface and coordinate slice lies on the actual fixed quadratic hill', () => {
  for (const id of ids) {
    const story = storyFor(id),
      variable = story.variables[0],
      options = optionsFor(id);
    for (const value of [variable.min, (variable.min + variable.max) / 2, variable.max]) {
      const p = { ...story.parameters, [variable.key]: value },
        data = Stage.geometry(id, p, options),
        expected = Models.evaluate(id, p);
      assert.ok(data);
      assert.equal(data.mesh.length, (data.rows.length - 1) * (data.rows[0].length - 1));
      assert.equal(new Set(data.mesh.map(cell => cell.id)).size, data.mesh.length);
      for (const point of [
        ...data.mesh.flatMap(cell => cell.corners),
        ...data.sliceX,
        ...data.sliceY
      ]) {
        near(point.height, hill(point));
        near(point.height, Fields.fieldAt(p, point.x, point.y).height);
        assert.ok(point.x >= -2 - 1e-10 && point.x <= 2 + 1e-10);
        assert.ok(point.y >= -2 - 1e-10 && point.y <= 2 + 1e-10);
        assert.ok(point.height >= 1 - 1e-10 && point.height <= 4 + 1e-10);
      }
      near(data.base.height, expected.height);
      near(data.result.output, expected.output);
      assert.deepEqual(data.p, expected.parameters);
      for (const point of data.sliceX) near(point.y, p.y);
      for (const point of data.sliceY) near(point.x, p.x);
    }
  }
});

test('the gradient remains an input-plane vector with a fixed scale and no invented direction at zero', () => {
  const id = 'gradient',
    options = optionsFor(id),
    reference = storyFor(id).parameters;
  for (const x of [-1.5, -0.25, 0, 1, 1.5]) {
    const p = { ...reference, x },
      data = Stage.geometry(id, p, options),
      g = data.gradient;
    assert.ok(g);
    near(g.start.height, 0);
    near(g.xTip.height, 0);
    near(g.tip.height, 0);
    near(g.tip.x - g.start.x, g.scale * data.result.partialX);
    near(g.tip.y - g.start.y, g.scale * data.result.partialY);
    near(Math.hypot(g.tip.x - g.start.x, g.tip.y - g.start.y), g.scale * data.result.gradientNorm);
  }
  const zero = { ...reference, x: 0, y: 0 },
    zeroOptions = { ...options, stageReference: zero };
  const data = Stage.geometry(id, zero, zeroOptions);
  assert.equal(data.result.gradientNorm, 0);
  assert.equal(data.result.unitGradientX, null);
  assert.equal(data.result.unitGradientY, null);
  assert.equal(data.gradient, null);
  const html = Stage.render(id, zero, zeroOptions);
  assert.doesNotMatch(html, /data-role="stage-gradient"/);
  assert.match(html, /unit direction unavailable/);
});

test('bearing slices, tangent rates and vertical contribution segments share the same chosen direction', () => {
  const id = 'directional-derivative',
    reference = storyFor(id).parameters,
    options = optionsFor(id);
  const bearings = [0, 30, 90, (Math.atan2(4, -1) * 180) / Math.PI, 150, 180];
  let displayLength;
  for (const angleDegrees of bearings) {
    const p = { ...reference, angleDegrees },
      data = Stage.geometry(id, p, options),
      d = data.direction,
      r = data.result;
    const length = Math.hypot(d.tip.x - d.start.x, d.tip.y - d.start.y);
    if (displayLength === undefined) displayLength = length;
    near(length, displayLength);
    near((d.tip.x - d.start.x) / length, r.directionX);
    near((d.tip.y - d.start.y) / length, r.directionY);
    for (const point of d.slice) {
      near(point.height, hill(point));
      near((point.x - p.x) * r.directionY - (point.y - p.y) * r.directionX, 0);
    }
    near((d.tangent[1].height - d.tangent[0].height) / (2 * d.run), r.output);
    near(d.xContribution[1].height - d.xContribution[0].height, d.run * r.directionalXTerm);
    near(d.yContribution[1].height - d.yContribution[0].height, d.run * r.directionalYTerm);
    assert.deepEqual(d.xContribution[1], d.yContribution[0]);
    assert.deepEqual(d.yContribution[1], d.tangent[1]);
    for (const point of d.fan) near(point.height, 0);
  }
});

test('the affine patch covers the query while actual, predicted and signed error retain separate meanings', () => {
  const id = 'tangent-plane',
    reference = storyFor(id).parameters,
    options = optionsFor(id);
  for (const dx of [0, 0.1, 0.4, 0.8]) {
    const p = { ...reference, dx },
      data = Stage.geometry(id, p, options),
      plane = data.plane,
      r = data.result;
    for (const point of plane.corners)
      near(
        point.height,
        r.baseHeight + r.partialX * (point.x - p.x) + r.partialY * (point.y - p.y)
      );
    const xs = plane.corners.map(point => point.x),
      ys = plane.corners.map(point => point.y);
    assert.ok(Math.min(...xs) <= r.targetX && Math.max(...xs) >= r.targetX);
    assert.ok(Math.min(...ys) <= r.targetY && Math.max(...ys) >= r.targetY);
    near(plane.actual.x, r.targetX);
    near(plane.actual.y, r.targetY);
    near(plane.predicted.x, r.targetX);
    near(plane.predicted.y, r.targetY);
    near(plane.actual.height, hill(plane.actual));
    near(plane.predicted.height, r.predictedHeight);
    near(plane.error[1].height - plane.error[0].height, r.approximationError);
    near(r.approximationError, -0.5 * p.dx ** 2 - 0.25 * p.dy ** 2);
    if (dx === 0) assert.deepEqual(plane.actual, plane.predicted);
  }
});

test('camera projection uses equal physical units and changes no evaluated world quantity', () => {
  const middle = Stage.layout({ storyWidth: 500 });
  assert.equal(middle.width, 500);
  assert.equal(middle.height, 460);
  assert.equal(middle.stacked, true);
  for (const presentation of [{ compact: true }, { compact: false }, { storyWidth: 500 }])
    for (const camera of [0, 0.65, 1]) {
      const options = { ...presentation, camera },
        o = Stage.project({ x: 0, y: 0, height: 0 }, options);
      const vectors = [
        { x: 1, y: 0, height: 0 },
        { x: 0, y: 1, height: 0 },
        { x: 0, y: 0, height: 1 }
      ].map(point => {
        const q = Stage.project(point, options);
        return { x: q.x - o.x, y: q.y - o.y };
      });
      near(
        vectors.reduce((sum, v) => sum + v.x * v.x, 0),
        vectors.reduce((sum, v) => sum + v.y * v.y, 0)
      );
      near(
        vectors.reduce((sum, v) => sum + v.x * v.y, 0),
        0
      );
      for (const id of ids) {
        const p = storyFor(id).parameters,
          base = optionsFor(id);
        assert.deepEqual(
          Stage.geometry(id, p, { ...base, ...presentation, camera }),
          Stage.geometry(id, p, { ...base, ...presentation, camera: 0.3 })
        );
      }
    }
  assert.equal(Stage.project(null), null);
  assert.equal(Stage.project({ x: 0, y: NaN, height: 1 }), null);
  assert.notDeepEqual(
    Stage.project({ x: 1, y: 1, height: 2 }, { camera: 0 }),
    Stage.project({ x: 1, y: 1, height: 2 }, { camera: 1 })
  );
});

test('compact and desktop stages retain world marks in bounds and independently scoped SVG resources', () => {
  for (const id of ids) {
    const story = storyFor(id),
      variable = story.variables[0],
      base = optionsFor(id);
    for (const value of [variable.min, variable.max])
      for (const presentation of [{ compact: true }, { compact: false }, { storyWidth: 500 }])
        for (const camera of [0, 0.65, 1]) {
          const p = { ...story.parameters, [variable.key]: value },
            options = { ...base, ...presentation, camera },
            data = Stage.geometry(id, p, options),
            html = Stage.render(id, p, options);
          assert.match(html, /<svg\b/);
          assert.doesNotMatch(html, /NaN|Infinity|undefined=/);
          const [x0, y0, width, height] = attrs(html.match(/<svg\b[^>]*>/)[0])
            .viewBox.split(' ')
            .map(Number);
          for (const point of worldPoints(data)) {
            const projected = Stage.project(point, options);
            assert.ok(projected.x >= x0 && projected.x <= x0 + width, `${id} x ${projected.x}`);
            assert.ok(projected.y >= y0 && projected.y <= y0 + height, `${id} y ${projected.y}`);
          }
          const point = attrs(html.match(/<circle[^>]*data-role="stage-base"[^>]*>/)[0]),
            expected = Stage.project(data.base, options);
          near(Number(point.cx), expected.x, 1e-5);
          near(Number(point.cy), expected.y, 1e-5);
        }
    const left = Stage.render(id, story.parameters, { ...base, id: 'slot/a' }),
      right = Stage.render(id, story.parameters, { ...base, id: 'slot:a' });
    const ownIds = new Set(Array.from(left.matchAll(/\bid="([^"]+)"/g), match => match[1]));
    assert.ok(ownIds.size >= 4);
    for (const [, identifier] of right.matchAll(/\bid="([^"]+)"/g))
      assert.ok(!ownIds.has(identifier), identifier);
    for (const [, identifier] of left.matchAll(/url\(#([^)]+)\)/g))
      assert.ok(ownIds.has(identifier), identifier);
    assert.match(left, /Viewing angle changes the projection only/);
  }
});

test('the adapter runs offline without clocks or entropy and preserves caller-owned state', () => {
  let forbiddenCalls = 0;
  const forbidden = () => {
    forbiddenCalls++;
    throw new Error('The stage must stay pure.');
  };
  const math = Object.create(Math);
  math.random = forbidden;
  const sandbox = {
    AtlasModels: Models,
    AtlasCalculusFields: Fields,
    Math: math,
    requestAnimationFrame: forbidden,
    setTimeout: forbidden,
    setInterval: forbidden,
    performance: { now: forbidden },
    Date: { now: forbidden }
  };
  Object.defineProperty(sandbox, 'document', { get: forbidden });
  const context = vm.createContext(sandbox);
  for (const file of [
    'story-stage-tools.js',
    'story-cost-stage.js',
    'story-geometry-stage.js',
    'story-vector-stage.js',
    'story-stage.js'
  ])
    vm.runInContext(fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'), context);
  const beforeKeys = Object.keys(sandbox).sort();
  for (const id of [
    ...ids,
    'partial-derivative',
    'gradient-descent',
    'gradient-flow',
    'cross-product',
    'sphere-measurement',
    'scalar-triple-product',
    'vector-projection'
  ]) {
    const p = { ...storyFor(id).parameters },
      options = optionsFor(id),
      before = JSON.stringify({ p, options });
    const first = context.AtlasStoryStage.render(id, p, options);
    assert.equal(context.AtlasStoryStage.render(id, p, options), first);
    assert.equal(JSON.stringify({ p, options }), before);
    const geometry = Stage.geometry(id, p, options);
    if (id === 'cross-product') {
      const oldX = geometry.u.x;
      geometry.u.x = 1000;
      assert.equal(Stage.geometry(id, p, options).u.x, oldX);
    } else if (id === 'scalar-triple-product') {
      const oldX = geometry.vertices[0].x;
      geometry.vertices[0].x = 1000;
      assert.equal(Stage.geometry(id, p, options).vertices[0].x, oldX);
    } else if (id === 'vector-projection') {
      const oldX = geometry.projection.x;
      geometry.projection.x = 1000;
      assert.equal(Stage.geometry(id, p, options).projection.x, oldX);
    } else {
      const oldHeight = geometry.mesh[0].corners[0].height;
      geometry.mesh[0].corners[0].height = 1000;
      assert.equal(Stage.geometry(id, p, options).mesh[0].corners[0].height, oldHeight);
    }
  }
  assert.deepEqual(Object.keys(sandbox).sort(), beforeKeys);
  assert.equal(forbiddenCalls, 0);
});
