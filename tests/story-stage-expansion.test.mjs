import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Stage = require('../src/story-stage.js');
const Tools = require('../src/story-stage-tools.js');
const Models = require('../src/models.js');
const Fields = require('../src/calculus-fields.js');
const Stories = require('../src/story-library.js');
const Scenes = require('../src/story-scenes.js');
const ids = ['partial-derivative', 'gradient-descent', 'gradient-flow'];
const near = (actual, expected, tolerance = 1e-9) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)),
    `${actual} ≈ ${expected}`
  );
const optionsFor = id => {
  const story = Stories.forSlug(id);
  return {
    id: 'expanded-stage:' + id,
    view: 'spatial',
    storyStage: 'spatial',
    stageReference: { ...story.parameters },
    controlBounds: Object.fromEntries(
      story.variables.map(({ key, min, max, step }) => [key, { min, max, step }])
    )
  };
};
const costAt = (p, point) => (p.a * point.x ** 2 + p.b * point.y ** 2) / 2;
const attributes = tag =>
  Object.fromEntries(
    Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), match => [match[1], match[2]])
  );
const costPoints = data => [
  ...data.mesh.flatMap(cell => cell.corners),
  ...data.path,
  data.current,
  ...(data.next ? [data.next] : []),
  ...(data.velocity ? [data.velocity.start, data.velocity.tip] : [])
];

test('the partial derivative stage separates actual slice height from signed local tangent rise', () => {
  const id = 'partial-derivative',
    reference = Stories.forSlug(id).parameters,
    options = optionsFor(id);
  for (const x of [0, 0.75, 1.5]) {
    const p = { ...reference, x },
      data = Stage.geometry(id, p, options),
      expected = Models.evaluate(id, p),
      partial = data.partial;
    assert.ok(partial);
    near(data.result.output, expected.partialX);
    near(data.base.height, Fields.fieldAt(p).height);
    for (const point of data.sliceX) {
      near(point.y, reference.y);
      near(point.height, Fields.fieldAt(p, point.x, point.y).height);
    }
    for (const point of partial.tangent) {
      near(point.y, reference.y);
      near(point.height, expected.height + expected.partialX * (point.x - p.x));
    }
    near(partial.horizontal[1].x - partial.horizontal[0].x, partial.run);
    near(partial.horizontal[1].height, expected.height);
    near(partial.rise[1].height - partial.rise[0].height, partial.run * expected.partialX);
    assert.deepEqual(partial.rise[0], partial.horizontal[1]);
    assert.deepEqual(partial.rise[1], partial.tangent[1]);
    const actualTip = Fields.fieldAt(p, partial.rise[1].x, p.y).height;
    near(actualTip - partial.rise[1].height, p.a * partial.run ** 2);
    if (x === 0) near(partial.rise[1].height - partial.rise[0].height, 0);
  }
});

test('descent marks are complete evaluated updates on the cost surface, with a separate next update', () => {
  const id = 'gradient-descent',
    reference = Stories.forSlug(id).parameters,
    options = optionsFor(id);
  for (const stepSize of [0.05, 0.4, 0.9]) {
    const p = { ...reference, stepSize },
      data = Stage.geometry(id, p, options),
      expected = Models.evaluate(id, p);
    assert.equal(data.path.length, p.iteration + 1);
    assert.deepEqual(
      data.path.map(point => point.iteration),
      [0, 1, 2, 3, 4]
    );
    for (const point of data.path) {
      const evaluated = Models.evaluate(id, { ...p, iteration: point.iteration });
      near(point.x, evaluated.currentX);
      near(point.y, evaluated.currentY);
      near(point.height, evaluated.cost);
      near(point.cost, point.height);
      near(point.height, costAt(p, point));
    }
    near(data.current.x, expected.currentX);
    near(data.current.y, expected.currentY);
    near(data.current.height, expected.cost);
    assert.equal(data.next.iteration, p.iteration + 1);
    near(data.next.x, expected.nextX);
    near(data.next.y, expected.nextY);
    near(data.next.height, expected.nextCost);
    near(data.next.x - data.current.x, -stepSize * expected.partialX);
    near(data.next.y - data.current.y, -stepSize * expected.partialY);
    near(data.result.output, expected.cost);
  }
});

test('continuous flow samples the exact response and its lifted tangent carries the actual rate of cost change', () => {
  const id = 'gradient-flow',
    reference = Stories.forSlug(id).parameters,
    options = optionsFor(id);
  for (const [a, b] of [
    [0.25, 2],
    [2, 0.25],
    [1, 0.5]
  ])
    for (const time of [0, 1, 5]) {
      const p = { ...reference, a, b, time },
        data = Stage.geometry(id, p, options),
        expected = Models.evaluate(id, p),
        velocity = data.velocity;
      assert.equal(data.path.length, time === 0 ? 1 : 65);
      near(data.path[0].time, 0);
      near(data.path.at(-1).time, time);
      let precedingTime = -1,
        precedingCost = Infinity;
      for (const point of data.path) {
        assert.ok(point.time > precedingTime);
        assert.ok(point.height <= precedingCost + 1e-12);
        near(point.x, 2 * Math.exp(-a * point.time));
        near(point.y, Math.exp(-b * point.time));
        near(point.height, costAt(p, point));
        near(point.cost, point.height);
        const evaluated = Models.evaluate(id, { ...p, time: point.time });
        near(point.height, evaluated.cost);
        precedingTime = point.time;
        precedingCost = point.height;
      }
      near(data.current.x, expected.x);
      near(data.current.y, expected.y);
      near(data.current.height, expected.cost);
      near(velocity.vx, expected.velocityX);
      near(velocity.vy, expected.velocityY);
      near(velocity.dCostDt, expected.dissipation);
      near(velocity.dCostDt, expected.gradientX * velocity.vx + expected.gradientY * velocity.vy);
      near(velocity.tip.x - velocity.start.x, velocity.timeScale * velocity.vx);
      near(velocity.tip.y - velocity.start.y, velocity.timeScale * velocity.vy);
      near(velocity.tip.height - velocity.start.height, velocity.timeScale * velocity.dCostDt);
      near(data.result.output, expected.cost);
    }
});

test('cost meshes retain actual cost values under one fixed display scale across parameter and camera changes', () => {
  for (const id of ['gradient-descent', 'gradient-flow']) {
    const reference = Stories.forSlug(id).parameters,
      options = optionsFor(id),
      parameterSets =
        id === 'gradient-flow'
          ? [
              { ...reference, a: 0.25, b: 2 },
              { ...reference, a: 2, b: 0.25 }
            ]
          : [
              { ...reference, stepSize: 0.05 },
              { ...reference, stepSize: 0.9 }
            ];
    for (const p of parameterSets) {
      const data = Stage.geometry(id, p, options);
      assert.deepEqual(data.domain, [-2, 2]);
      assert.deepEqual(data.heightRange, [0, 8]);
      near(data.verticalScale, 0.45);
      for (const point of data.mesh.flatMap(cell => cell.corners)) {
        near(point.height, costAt(p, point));
        assert.ok(point.height >= 0 && point.height <= 8);
        assert.ok(point.x >= -2 && point.x <= 2 && point.y >= -2 && point.y <= 2);
      }
      assert.deepEqual(Stage.geometry(id, p, { ...options, camera: 0, storyWidth: 360 }), data);
      assert.deepEqual(Stage.geometry(id, p, { ...options, camera: 1, storyWidth: 760 }), data);
      for (const camera of [0, 1]) {
        const view = { camera, storyWidth: 500, verticalScale: data.verticalScale },
          renderer = Tools.scene(view),
          point = data.current,
          actual = renderer.P(point),
          expected = Stage.project({ ...point, height: point.height * 0.45 }, view);
        near(actual.x, expected.x);
        near(actual.y, expected.y);
        near(actual.depth, expected.depth);
        assert.deepEqual(
          Stage.project(point, view),
          Stage.project(point, { camera, storyWidth: 500 })
        );
      }
    }
  }
});

test('expanded adapters require their declared setting while ordinary views and general models remain available', () => {
  for (const id of ids) {
    const p = { ...Stories.forSlug(id).parameters },
      options = optionsFor(id);
    assert.equal(Stage.supported(id), true);
    assert.ok(Stage.geometry(id, p, options));
    assert.equal(Stage.render(id, p), null);
    assert.equal(Stage.geometry(id, { ...p, extra: 1 }, options), null);
    for (const view of ['graph', 'geometry']) {
      const html = Scenes.render(id, p, { ...options, view });
      assert.match(html, /<svg\b/);
      assert.doesNotMatch(html, /class="[^"]*story-stage-scene/);
    }
  }
  for (const [id, change] of [
    ['partial-derivative', { y: 0.75 }],
    ['gradient-descent', { iteration: 3 }]
  ]) {
    const p = { ...Stories.forSlug(id).parameters, ...change },
      options = optionsFor(id);
    assert.equal(Models.evaluate(id, p).valid, true);
    assert.equal(Stage.geometry(id, p, options), null);
    const html = Scenes.render(id, p, options);
    assert.match(html, /<svg\b/);
    assert.doesNotMatch(html, /class="[^"]*story-stage-scene/);
  }
  for (const id of ['gradient-descent', 'gradient-flow']) {
    const p = { ...Stories.forSlug(id).parameters },
      options = optionsFor(id),
      variable = Stories.forSlug(id).variables[0];
    const fakeBounds = { ...options.controlBounds, extra: { min: 0, max: 1 } };
    assert.equal(Stage.geometry(id, p, { ...options, controlBounds: fakeBounds }), null);
    assert.equal(Stage.geometry(id, p, { ...options, stageReference: { ...p, extra: 1 } }), null);
    assert.equal(
      Stage.geometry(id, p, {
        ...options,
        controlBounds: {
          ...options.controlBounds,
          [variable.key]: { min: variable.min, max: variable.max + 1 }
        }
      }),
      null
    );
  }
});

test('expanded stages keep projected marks within responsive frames and isolate their SVG definitions', () => {
  for (const id of ids) {
    const reference = Stories.forSlug(id).parameters,
      parameters =
        id === 'gradient-flow'
          ? [
              { ...reference, time: 0, a: 2, b: 2 },
              { ...reference, time: 5, a: 0.25, b: 0.25 }
            ]
          : id === 'gradient-descent'
            ? [
                { ...reference, stepSize: 0.05 },
                { ...reference, stepSize: 0.9 }
              ]
            : [
                { ...reference, x: 0 },
                { ...reference, x: 1.5 }
              ],
      base = optionsFor(id);
    for (const p of parameters)
      for (const storyWidth of [300, 360, 500, 760])
        for (const camera of [0, 0.65, 1]) {
          const options = { ...base, storyWidth, camera },
            data = Stage.geometry(id, p, options),
            html = Stage.render(id, p, options),
            { width, height } = Stage.layout(options),
            renderer = Tools.scene({ ...options, verticalScale: data.verticalScale || 1 }),
            points =
              id === 'partial-derivative'
                ? [
                    ...data.mesh.flatMap(cell => cell.corners),
                    ...data.sliceX,
                    ...data.partial.tangent,
                    ...data.partial.rise
                  ]
                : costPoints(data);
          assert.match(html, /<svg\b/);
          assert.doesNotMatch(html, /NaN|Infinity|undefined=/);
          for (const point of points) {
            const projected = renderer.P(point);
            assert.ok(projected.x >= 0 && projected.x <= width, `${id}: x=${projected.x}`);
            assert.ok(projected.y >= 0 && projected.y <= height, `${id}: y=${projected.y}`);
          }
          if (id !== 'partial-derivative') {
            const dot = attributes(
                html.match(/<circle[^>]*data-role="stage-cost-current"[^>]*>/)[0]
              ),
              projected = renderer.P(data.current);
            near(Number(dot.cx), projected.x, 1e-5);
            near(Number(dot.cy), projected.y, 1e-5);
          }
        }
    const left = Stage.render(id, reference, { ...base, id: 'left/a' }),
      right = Stage.render(id, reference, { ...base, id: 'left:a' }),
      ownIds = new Set(Array.from(left.matchAll(/\bid="([^"]+)"/g), match => match[1]));
    assert.ok(ownIds.size >= 4);
    for (const [, name] of right.matchAll(/\bid="([^"]+)"/g)) assert.ok(!ownIds.has(name), name);
    for (const [, name] of left.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ownIds.has(name), name);
  }
});
