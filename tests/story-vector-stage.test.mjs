import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Stage = require('../src/story-stage.js');
const Vector = require('../src/story-vector-stage.js');
const Tools = require('../src/story-stage-tools.js');
const Models = require('../src/models.js');
const Registry = require('../src/model-registry.js');
const Stories = require('../src/story-library.js');
const Scenes = require('../src/story-scenes.js');
const ids = ['scalar-triple-product', 'vector-projection'];
const near = (actual, expected, tolerance = 1e-9) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)),
    `${actual} ≈ ${expected}`
  );
const point = (x, y, height) => ({ x, y, height });
const add = (a, b) => point(a.x + b.x, a.y + b.y, a.height + b.height);
const sub = (a, b) => point(a.x - b.x, a.y - b.y, a.height - b.height);
const dot = (a, b) => a.x * b.x + a.y * b.y + a.height * b.height;
const norm = a => Math.hypot(a.x, a.y, a.height);
const cross = (a, b) =>
  point(a.y * b.height - a.height * b.y, a.height * b.x - a.x * b.height, a.x * b.y - a.y * b.x);
const assertPoint = (actual, expected) => {
  for (const key of ['x', 'y', 'height']) near(actual[key], expected[key]);
};
const optionsFor = id => {
  const story = Stories.forSlug(id);
  return {
    id: 'vector-stage:' + id,
    view: 'spatial',
    storyStage: 'spatial',
    stageReference: { ...story.parameters },
    controlBounds: Object.fromEntries(
      story.variables.map(({ key, min, max, step }) => [key, { min, max, step }])
    )
  };
};
const rendererFor = (data, options) =>
  Tools.scene({ ...options, ...data.profile, verticalScale: 1 });
const pointsFor = data =>
  data.id === 'scalar-triple-product'
    ? [...data.vertices, ...data.heightLine]
    : [
        data.origin,
        data.u,
        data.v,
        data.projection,
        ...data.residualSegment,
        ...data.guide,
        ...(data.rightAngle || [])
      ];
const attrs = tag =>
  Object.fromEntries(
    Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), match => [match[1], match[2]])
  );
const encodedPoint = value => {
  const [x, y, height] = value.split(',').map(Number);
  return point(x, y, height);
};
const cornersFor = id => {
  const story = Stories.forSlug(id);
  return story.variables.reduce(
    (cases, variable) =>
      cases.flatMap(p =>
        [variable.min, variable.max].map(value => ({ ...p, [variable.key]: value }))
      ),
    [{ ...story.parameters }]
  );
};

test('the triple-product solid uses the actual eight edge sums and signed determinant', () => {
  const id = 'scalar-triple-product',
    options = optionsFor(id),
    reference = Stories.forSlug(id).parameters;
  for (const p of [reference, ...cornersFor(id), { ...reference, height: 0 }]) {
    const data = Stage.geometry(id, p, options),
      u = point(p.length, 0, 0),
      v = point(p.shear, p.width, 0),
      w = point(1, 0.5, p.height);
    assert.ok(data);
    assert.deepEqual(data.origin, point(0, 0, 0));
    assertPoint(data.u, u);
    assertPoint(data.v, v);
    assertPoint(data.w, w);
    const base = [data.origin, u, add(u, v), v],
      top = base.map(value => add(value, w));
    assert.deepEqual(data.base, base);
    assert.deepEqual(data.top, top);
    assert.deepEqual(data.vertices, [...base, ...top]);
    assert.equal(data.vertices.length, 8);
    near(data.result.baseArea, norm(cross(u, v)));
    near(data.result.output, dot(u, cross(v, w)));
    near(data.result.output, p.length * p.width * p.height);
    near(data.result.volume, Math.abs(p.length * p.width * p.height));
    assert.deepEqual(data.heightLine, [point(1, 0.5, 0), w]);
    assert.equal(data.degenerate, p.length * p.width * p.height === 0);
    for (const face of data.faces)
      for (const corner of face.corners)
        assert.ok(
          data.vertices.some(vertex =>
            Object.keys(vertex).every(key => vertex[key] === corner[key])
          )
        );
    // The provider's v×w is an intermediate, not the u×v base normal.
    const intermediate = cross(v, w);
    for (const [index, key] of ['x', 'y', 'height'].entries())
      near(data.result.normal[index], intermediate[key]);
  }
});

test('shear changes the solid without changing its volume and negative height reverses orientation', () => {
  const id = 'scalar-triple-product',
    options = optionsFor(id),
    reference = Stories.forSlug(id).parameters;
  const left = Stage.geometry(id, { ...reference, shear: -2 }, options),
    right = Stage.geometry(id, { ...reference, shear: 2 }, options);
  assert.notDeepEqual(left.vertices, right.vertices);
  near(left.result.output, right.result.output);
  near(left.result.volume, right.result.volume);
  const down = Stage.geometry(id, { ...reference, height: -1 }, options),
    up = Stage.geometry(id, { ...reference, height: 1 }, options);
  near(down.result.output, -up.result.output);
  near(down.result.volume, up.result.volume);
  near(down.heightLine[1].height, -up.heightLine[1].height);
  for (const changed of [{ height: 0 }, { length: 0 }, { width: 0 }]) {
    const p = { ...reference, ...changed },
      data = Stage.geometry(id, p, options);
    assert.equal(data.degenerate, true);
    near(data.result.volume, 0);
    const html = Stage.render(id, p, options);
    assert.match(html, /<svg\b/);
    assert.doesNotMatch(html, /NaN|Infinity|undefined=/);
  }
});

test('the projected vector and residual obey the independent orthogonal decomposition', () => {
  const id = 'vector-projection',
    options = optionsFor(id),
    reference = Stories.forSlug(id).parameters;
  const cases = [
    reference,
    ...cornersFor(id),
    { ...reference, ux: 0, uy: 0, uz: 0 },
    { ...reference, vx: 1e-12, vy: 0, vz: 0 }
  ];
  for (const p of cases) {
    const data = Stage.geometry(id, p, options),
      u = point(p.ux, p.uy, p.uz),
      v = point(p.vx, p.vy, p.vz);
    assert.ok(data);
    const scalar = dot(u, v) / norm(v),
      factor = dot(u, v) / dot(v, v);
    const expected = point(factor * v.x, factor * v.y, factor * v.height),
      residual = sub(u, expected);
    assertPoint(data.u, u);
    assertPoint(data.v, v);
    assertPoint(data.projection, expected);
    assertPoint(data.residual, residual);
    assertPoint(add(data.projection, data.residual), u);
    near(dot(data.residual, v), 0);
    near(data.result.output, scalar);
    near(data.result.residualNorm, norm(residual));
    assert.deepEqual(data.residualSegment, [data.projection, data.u]);
    for (const q of data.guide) near(norm(cross(q, v)), 0);
    if (data.rightAngle) {
      assert.equal(data.rightAngle.length, 3);
      const [a, b, c] = data.rightAngle,
        first = sub(b, a),
        second = sub(c, b);
      assert.ok(norm(first) > 0 && norm(second) > 0);
      near(dot(first, second), 0);
      near(norm(cross(sub(a, data.projection), v)), 0);
      near(norm(cross(sub(c, data.projection), residual)), 0);
    }
    if (norm(u) === 0) assert.equal(data.rightAngle, null);
  }
});

test('guide rescaling preserves the vector projection while reversal changes only its signed scalar', () => {
  const id = 'vector-projection',
    options = optionsFor(id),
    p = { ux: 2, uy: -1, uz: 1, vx: 0.5, vy: 1, vz: -0.25 };
  const base = Stage.geometry(id, p, options),
    scaled = Stage.geometry(id, { ...p, vx: 1, vy: 2, vz: -0.5 }, options),
    reversed = Stage.geometry(id, { ...p, vx: -p.vx, vy: -p.vy, vz: -p.vz }, options);
  assertPoint(scaled.projection, base.projection);
  assertPoint(reversed.projection, base.projection);
  assertPoint(reversed.residual, base.residual);
  near(scaled.result.output, base.result.output);
  near(reversed.result.output, -base.result.output);
  const zero = { ...p, vx: 0, vy: 0, vz: 0 };
  assert.equal(Models.evaluate(id, zero).status, 'undefined_direction');
  assert.equal(Stage.geometry(id, zero, options), null);
  assert.equal(Vector.render(id, zero, options), null);
  const fallback = Scenes.render(id, zero, options);
  assert.match(fallback, /Choose a nonzero reference vector/);
  assert.doesNotMatch(
    fallback,
    /class="[^"]*\bstory-stage-scene\b|data-role="stage-vector-(?:projection|residual)"/
  );
});

test('vector adapters keep bounded authored profiles and leave general Geometry and Graph views intact', () => {
  assert.ok(Object.isFrozen(Vector));
  for (const id of ids) {
    const story = Stories.forSlug(id),
      p = { ...story.parameters },
      options = optionsFor(id),
      first = story.variables[0];
    assert.ok(Stage.supported(id));
    assert.ok(Stage.geometry(id, p, options));
    assert.equal(Stage.geometry(id, p), null);
    assert.equal(Stage.geometry(id, { ...p, extra: 1 }, options), null);
    assert.equal(Stage.geometry(id, { ...p, [first.key]: NaN }, options), null);
    assert.equal(Stage.geometry(id, p, { ...options, stageReference: { ...p, extra: 1 } }), null);
    assert.equal(
      Stage.geometry(id, p, {
        ...options,
        controlBounds: { ...options.controlBounds, extra: { min: 0, max: 1 } }
      }),
      null
    );
    assert.equal(
      Stage.geometry(id, p, {
        ...options,
        controlBounds: Object.fromEntries(
          story.variables.map(v => [v.key, { min: v.min - 1, max: v.max + 1 }])
        )
      }),
      null
    );
    for (const view of ['geometry', 'graph']) {
      const html = Scenes.render(id, p, { ...options, view });
      assert.match(html, /<svg\b/);
      assert.doesNotMatch(html, /story-stage-scene/);
    }
    assert.ok(Registry.specs(id).views.includes(story.view || 'geometry'));
  }
});

test('uniform fitting and camera changes preserve actual vector mathematics and bounded marks', () => {
  for (const id of ids) {
    const reference = Stories.forSlug(id).parameters,
      base = optionsFor(id),
      initial = Stage.geometry(id, reference, base);
    assert.equal(
      Stage.render(id, reference, { ...base, verticalScale: 0.45 }),
      Stage.render(id, reference, base)
    );
    for (const camera of [0, 0.65, 1])
      for (const storyWidth of [300, 360, 500, 760]) {
        const options = { ...base, camera, storyWidth },
          current = Stage.geometry(id, reference, options),
          frame = Tools.layout(options);
        assert.deepEqual(current.result, initial.result);
        assert.deepEqual(pointsFor(current), pointsFor(initial));
        for (const p of cornersFor(id)) {
          const data = Stage.geometry(id, p, options),
            renderer = rendererFor(data, options);
          assert.ok(data);
          assert.deepEqual(
            data.profile,
            current.profile,
            'Fit must not zoom as mathematical inputs change.'
          );
          for (const q of pointsFor(data)) {
            const projected = renderer.P(q);
            assert.ok(
              projected.x >= 12 && projected.x <= frame.width - 12,
              `${id} x=${projected.x} at ${storyWidth}`
            );
            assert.ok(
              projected.y >= 60 && projected.y <= frame.height - 60,
              `${id} y=${projected.y} at ${storyWidth}`
            );
          }
        }
        const renderer = rendererFor(current, options),
          sample = point(0.75, -0.5, 0.4),
          center = current.profile.center;
        const expected = Tools.project(
            point(
              (sample.x - center.x) * current.profile.worldScale,
              (sample.y - center.y) * current.profile.worldScale,
              (sample.height - center.height) * current.profile.worldScale
            ),
            options
          ),
          actual = renderer.P(sample);
        near(actual.x, expected.x);
        near(actual.y, expected.y + frame.height * current.profile.originY - frame.floorY);
      }
  }
});

test('rendered vector marks, semantic quantities and independent SVG resources describe the same state', () => {
  for (const id of ids) {
    const p = Stories.forSlug(id).parameters,
      options = optionsFor(id),
      data = Stage.geometry(id, p, options),
      html = Stage.render(id, p, options);
    assert.match(html, /class="[^"]*story-stage-scene/);
    assert.doesNotMatch(html, /NaN|Infinity|undefined=/);
    if (id === 'scalar-triple-product') {
      const mark = attrs(html.match(/<g[^>]*data-role="stage-triple-solid"[^>]*>/)[0]);
      const vertices = mark['data-world-vertices'].split(';').map(encodedPoint);
      assert.deepEqual(vertices, data.vertices);
    } else {
      const mark = attrs(html.match(/<g[^>]*data-role="stage-vector-projection"[^>]*>/)[0]);
      assertPoint(encodedPoint(mark['data-world-point']), data.projection);
    }
    for (const key of new Set(
      [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(match => match[1].split(/\s+/))
    )) {
      const definition = Stories.quantityFor(id, key);
      assert.ok(definition, `${id}.${key} has story metadata`);
      assert.ok(
        definition.label && definition.description && definition.unit,
        `${id}.${key} has typed explanatory metadata`
      );
    }
    const left = Stage.render(id, p, { ...options, id: 'vector/a' }),
      right = Stage.render(id, p, { ...options, id: 'vector:a' });
    const ownIds = new Set([...left.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
    assert.ok(ownIds.size >= 4);
    for (const [, name] of right.matchAll(/\bid="([^"]+)"/g)) assert.ok(!ownIds.has(name));
    for (const [, name] of left.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ownIds.has(name));
  }
});

test('every scripted vector-story quantity has typed metadata and an actual scene cue', () => {
  for (const id of ids) {
    const story = Stories.forSlug(id),
      html = Stage.render(id, story.parameters, optionsFor(id)),
      text = JSON.stringify([story.steps, story.calculation, story.conclusionTemplate]),
      scripted = new Set([...text.matchAll(/\{\{([A-Za-z0-9_]+)\}\}/g)].map(match => match[1])),
      drawn = new Set(
        [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(match => match[1].split(/\s+/))
      );
    assert.ok(scripted.size > story.variables.length);
    for (const key of scripted) {
      const definition = Stories.quantityFor(id, key);
      assert.ok(definition, `${id}.${key} has an authored definition`);
      assert.ok(
        definition.unit && definition.label && definition.description,
        `${id}.${key} has typed explanatory metadata`
      );
      assert.ok(
        ['reference', 'input', 'intermediate', 'output'].includes(definition.role),
        `${id}.${key} has a semantic role`
      );
      assert.ok(drawn.has(key), `${id}.${key} follows from the text/formula into the scene`);
    }
  }

  const id = 'scalar-triple-product',
    options = optionsFor(id),
    reference = Stories.forSlug(id).parameters;
  for (const parameters of [
    reference,
    { ...reference, height: -1 },
    { ...reference, length: 0 },
    { ...reference, shear: -2, height: 0 }
  ]) {
    const data = Stage.geometry(id, parameters, options),
      expectedFace = [data.origin, data.v, add(data.v, data.w), data.w];
    assert.deepEqual(data.crossFace, expectedFace);
    const faceNormal = cross(
      sub(data.crossFace[1], data.crossFace[0]),
      sub(data.crossFace[3], data.crossFace[0])
    );
    assertPoint(faceNormal, point(data.result.nx, data.result.ny, data.result.nz));
    const html = Stage.render(id, parameters, options),
      faceTag = html.match(/<g[^>]*data-role="stage-triple-cross-face"[^>]*>/);
    assert.ok(faceTag, 'The actual v,w face is rendered, including for collapsed u.');
    const mark = attrs(faceTag[0]);
    assert.deepEqual(mark['data-world-vertices'].split(';').map(encodedPoint), expectedFace);
    assert.ok(['nx', 'ny', 'nz'].every(key => mark['data-quantity'].split(/\s+/).includes(key)));
    // This face's ordered cross product is v×w, independent of the u×v base.
    near(dot(data.u, faceNormal), data.result.output);
  }
});
