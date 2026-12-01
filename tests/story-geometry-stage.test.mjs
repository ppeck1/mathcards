import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Stage = require('../src/story-stage.js');
const Geometry = require('../src/story-geometry-stage.js');
const Tools = require('../src/story-stage-tools.js');
const Models = require('../src/models.js');
const Stories = require('../src/story-library.js');
const Scenes = require('../src/story-scenes.js');
const ids = ['cross-product', 'sphere-measurement'];
const near = (actual, expected, tolerance = 1e-9) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)),
    `${actual} ≈ ${expected}`
  );
const optionsFor = id => {
  const story = Stories.forSlug(id);
  return {
    id: 'geometry-stage:' + id,
    view: 'spatial',
    storyStage: 'spatial',
    stageReference: { ...story.parameters },
    controlBounds: Object.fromEntries(
      story.variables.map(({ key, min, max, step }) => [key, { min, max, step }])
    )
  };
};
const point = (x, y, height) => ({ x, y, height });
const length = p => Math.hypot(p.x, p.y, p.height);
const attrs = tag =>
  Object.fromEntries(
    Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), match => [match[1], match[2]])
  );
const rendererFor = (data, options) =>
  Tools.scene({
    ...options,
    worldScale: data.worldScale,
    center: data.center,
    originY: data.originY
  });
const pointsFor = data =>
  data.id === 'cross-product'
    ? [
        ...data.parallelogram,
        ...data.perpendicular,
        ...(data.normalDirection ? [data.normalDirection.start, data.normalDirection.tip] : [])
      ]
    : [...data.mesh.flatMap(cell => cell.corners), ...data.equator, ...data.radiusLine];

test('the frame stage uses actual edges and spanned area while its normal glyph conveys direction only', () => {
  const id = 'cross-product',
    reference = Stories.forSlug(id).parameters,
    options = optionsFor(id);
  for (const angle of [-180, -90, -45, 0, 30, 90, 135, 180]) {
    const p = { ...reference, angle },
      data = Stage.geometry(id, p, options),
      expected = Models.evaluate(id, p);
    assert.ok(data);
    assert.deepEqual(data.origin, point(0, 0, 0));
    near(data.u.x, expected.uX);
    near(data.u.y, expected.uY);
    near(data.u.height, expected.uZ);
    near(data.v.x, expected.vX);
    near(data.v.y, expected.vY);
    near(data.v.height, expected.vZ);
    near(length(data.u), 3);
    near(length(data.v), 2);
    near(data.uPlusV.x, data.u.x + data.v.x);
    near(data.uPlusV.y, data.u.y + data.v.y);
    assert.deepEqual(data.parallelogram, [data.origin, data.u, data.uPlusV, data.v]);
    const signedArea = data.u.x * data.v.y - data.u.y * data.v.x;
    near(signedArea, expected.normalComponent);
    near(Math.abs(signedArea), expected.area);
    near(data.result.output, signedArea);
    assert.deepEqual(data.perpendicular[0], point(data.v.x, 0, 0));
    assert.deepEqual(data.perpendicular[1], data.v);
    if (expected.area === 0) {
      assert.equal(data.normalDirection, null);
      assert.doesNotMatch(Stage.render(id, p, options), /data-role="stage-frame-normal"/);
    } else {
      const normal = data.normalDirection;
      assert.deepEqual(normal.start, data.origin);
      assert.equal(normal.sign, Math.sign(expected.normalComponent));
      near(length(normal.tip), normal.displayLength);
      near(normal.tip.x, 0);
      near(normal.tip.y, 0);
      near(normal.tip.height, normal.sign * normal.displayLength);
      near(normal.displayLength, 0.9);
      assert.notEqual(
        Math.abs(normal.tip.height),
        expected.area,
        'Area units are not drawn as a physical normal edge.'
      );
    }
  }
  const positive = Stage.geometry(id, { ...reference, angle: 45 }, options),
    negative = Stage.geometry(id, { ...reference, angle: -45 }, options);
  near(positive.result.area, negative.result.area);
  near(positive.result.normalComponent, -negative.result.normalComponent);
  near(positive.normalDirection.tip.height, -negative.normalDirection.tip.height);
});

test('the sphere stage keeps radius, surface area and capacity in their own dimensions', () => {
  const id = 'sphere-measurement',
    reference = Stories.forSlug(id).parameters,
    options = optionsFor(id);
  for (const radius of [0.25, 1, 2, 4, 5]) {
    const data = Stage.geometry(id, { ...reference, radius }, options);
    near(data.result.diameter, 2 * radius);
    near(data.result.crossSectionArea, Math.PI * radius ** 2);
    near(data.result.surfaceArea, 4 * Math.PI * radius ** 2);
    near(data.result.volume, (4 * Math.PI * radius ** 3) / 3);
    near(data.result.output, data.result.volume);
    assert.deepEqual(data.center, point(0, 0, 0));
    assert.ok(data.mesh.length > 100);
    for (const vertex of data.mesh.flatMap(cell => cell.corners)) near(length(vertex), radius);
    for (const vertex of data.equator) {
      near(length(vertex), radius);
      near(vertex.height, 0);
    }
    assert.deepEqual(data.radiusLine, [data.center, point(radius, 0, 0)]);
    assert.deepEqual(data.equator[0], data.equator.at(-1));
  }
  const small = Stage.geometry(id, { radius: 2 }, options),
    large = Stage.geometry(id, { radius: 4 }, options);
  near(large.result.diameter / small.result.diameter, 2);
  near(large.result.surfaceArea / small.result.surfaceArea, 4);
  near(large.result.volume / small.result.volume, 8);
  assert.equal(
    large.worldScale,
    small.worldScale,
    'Changing radius cannot zoom the scene to hide growth.'
  );
});

test('uniform geometry projection changes presentation without distorting or changing world coordinates', () => {
  for (const id of ids) {
    const p = Stories.forSlug(id).parameters,
      base = optionsFor(id),
      data = Stage.geometry(id, p, base);
    assert.equal(
      Stage.render(id, p, { ...base, verticalScale: 0.45 }),
      Stage.render(id, p, base),
      'A carried cost-profile scale cannot distort a uniform metre-based geometry view.'
    );
    for (const presentation of [
      { camera: 0, storyWidth: 300 },
      { camera: 1, storyWidth: 760 }
    ]) {
      const changed = Stage.geometry(id, p, { ...base, ...presentation });
      assert.deepEqual(changed.result, data.result);
      assert.deepEqual(pointsFor(changed), pointsFor(data));
      assert.deepEqual(changed.p, data.p);
      assert.equal(changed.originY, data.originY);
    }
    for (const storyWidth of [300, 500, 760]) {
      const options = { ...base, storyWidth, camera: 0.4 },
        current = Stage.geometry(id, p, options),
        renderer = rendererFor(current, options),
        center = current.center || point(0, 0, 0),
        sample = point(1.25, -0.75, 0.6);
      const transformed = point(
        (sample.x - center.x) * current.worldScale,
        (sample.y - center.y) * current.worldScale,
        (sample.height - center.height) * current.worldScale
      );
      const expected = Tools.project(transformed, options),
        actual = renderer.P(sample),
        frame = Tools.layout(options);
      near(actual.x, expected.x);
      near(actual.y, expected.y + frame.height * data.originY - frame.floorY);
      near(actual.depth, expected.depth);
      for (const axis of [point(1, 0, 0), point(0, 1, 0), point(0, 0, 1)]) {
        const scaled = point(
          axis.x * current.worldScale,
          axis.y * current.worldScale,
          axis.height * current.worldScale
        );
        const a = Tools.project(scaled, options),
          b = Tools.project(point(0, 0, 0), options);
        const projectedAxis = renderer.P(
            point(center.x + axis.x, center.y + axis.y, center.height + axis.height)
          ),
          projectedOrigin = renderer.P(center);
        near(projectedAxis.x - projectedOrigin.x, a.x - b.x);
        near(projectedAxis.y - projectedOrigin.y, a.y - b.y);
      }
    }
  }
  const legacy = { x: 0.75, y: 0.5, height: 2 };
  assert.deepEqual(
    Tools.scene({ camera: 0.4 }).P(legacy),
    Stage.project(legacy, { camera: 0.4 }),
    'Legacy profiles keep their original projection.'
  );
});

test('the sphere volume bar uses one fixed cubic-metre scale across radii and viewports', () => {
  // Match the existing sphere lesson's declared 0–550 m³ reading scale.
  const id = 'sphere-measurement',
    base = optionsFor(id),
    maximum = 550;
  for (const radius of [0.25, 1, 2, 4, 5])
    for (const storyWidth of [300, 360, 500, 760]) {
      const options = { ...base, storyWidth },
        data = Stage.geometry(id, { radius }, options),
        html = Stage.render(id, { radius }, options),
        frame = Tools.layout(options);
      near(data.volumeBar.value, (4 * Math.PI * radius ** 3) / 3);
      near(data.volumeBar.maximum, maximum);
      near(data.volumeBar.ratio, (4 * Math.PI * radius ** 3) / 3 / maximum);
      const group = html.match(/<g[^>]*data-role="stage-sphere-volume-bar"[^>]*>[\s\S]*?<\/g>/)[0],
        metadata = attrs(group.slice(0, group.indexOf('>') + 1));
      near(Number(metadata['data-world-value']), data.volumeBar.value);
      near(Number(metadata['data-world-maximum']), maximum);
      near(Number(metadata['data-ratio']), data.volumeBar.ratio);
      const rectangles = group.match(/<rect[^>]*>/g).map(attrs);
      assert.equal(rectangles.length, 2);
      near(Number(rectangles[0].width), frame.width - 40);
      near(
        Number(rectangles[1].width),
        ((frame.width - 40) * ((4 * Math.PI * radius ** 3) / 3)) / maximum,
        1e-5
      );
    }
});

test('geometry adapters require their authored profiles and cannot register an extra general playground view', () => {
  assert.ok(Object.isFrozen(Geometry));
  for (const id of ids) {
    const story = Stories.forSlug(id),
      p = { ...story.parameters },
      options = optionsFor(id),
      variable = story.variables[0];
    assert.equal(Stage.supported(id), true);
    assert.ok(Stage.geometry(id, p, options));
    assert.equal(Stage.geometry(id, p), null);
    assert.equal(Stage.geometry(id, { ...p, extra: 1 }, options), null);
    assert.equal(Stage.geometry(id, { ...p, [variable.key]: NaN }, options), null);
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
        controlBounds: { [variable.key]: { min: variable.min - 1, max: variable.max + 1 } }
      }),
      null
    );
    for (const view of ['geometry', 'graph']) {
      const html = Scenes.render(id, p, { ...options, view });
      assert.match(html, /<svg\b/);
      assert.doesNotMatch(html, /class="[^"]*story-stage-scene/);
    }
  }
  const p = { ...Stories.forSlug('cross-product').parameters, uLength: 4 },
    options = optionsFor('cross-product');
  assert.equal(Models.evaluate('cross-product', p).valid, true);
  assert.equal(Stage.geometry('cross-product', p, options), null);
  assert.doesNotMatch(Scenes.render('cross-product', p, options), /class="[^"]*story-stage-scene/);
});

test('geometry marks remain inside responsive frames with isolated resources and actual radius/normal attributes', () => {
  for (const id of ids) {
    const story = Stories.forSlug(id),
      variable = story.variables[0],
      base = optionsFor(id);
    const values =
      id === 'cross-product'
        ? [-180, -90, 0, 45, 90, 180]
        : [variable.min, story.parameters.radius, variable.max];
    for (const value of values)
      for (const storyWidth of [300, 360, 500, 760])
        for (const camera of [0, 0.65, 1]) {
          const p = { ...story.parameters, [variable.key]: value },
            options = { ...base, storyWidth, camera },
            data = Stage.geometry(id, p, options),
            renderer = rendererFor(data, options),
            html = Stage.render(id, p, options),
            frame = Tools.layout(options);
          assert.match(html, /<svg\b/);
          assert.doesNotMatch(html, /NaN|Infinity|undefined=/);
          for (const world of pointsFor(data)) {
            const q = renderer.P(world);
            assert.ok(
              q.x >= 12 && q.x <= frame.width - 12,
              `${id} projected x ${q.x} at width ${storyWidth}`
            );
            assert.ok(
              q.y >= 60 && q.y <= frame.height - 60,
              `${id} projected y ${q.y} at width ${storyWidth}`
            );
          }
          if (id === 'sphere-measurement') {
            const radius = attrs(html.match(/<g[^>]*data-role="stage-sphere-radius"[^>]*>/)[0]);
            assert.ok(
              radius['data-world-points'] || radius['data-world-vertices'],
              'The radius identifies the actual raw model endpoints.'
            );
          } else if (data.normalDirection) assert.match(html, /data-role="stage-frame-normal"/);
        }
    const left = Stage.render(id, story.parameters, { ...base, id: 'geometry/a' }),
      right = Stage.render(id, story.parameters, { ...base, id: 'geometry:a' });
    const ownIds = new Set(Array.from(left.matchAll(/\bid="([^"]+)"/g), match => match[1]));
    assert.ok(ownIds.size >= 4);
    for (const [, name] of right.matchAll(/\bid="([^"]+)"/g)) assert.ok(!ownIds.has(name));
    for (const [, name] of left.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ownIds.has(name));
  }
});
