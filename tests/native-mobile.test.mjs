import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  V = require('../src/visuals.js'),
  M = require('../src/models.js'),
  E = require('../src/everyday.js'),
  Input = require('../src/scene-input.js');
const examples = [
  ['function-composition', { x: 2, a: 1, b: 0, c: 0, m: 2, n: 1, order: 'f_after_g' }, 'x', 2, 25],
  ['real-logarithm', { base: 2, argument: 8 }, 'argument', 8, 3],
  ['derivative', { preset: 'cubic', a: 2, h: 0.00001 }, 'a', 2, 8],
  ['ratio-scale', { amount: 300, baseServings: 4, servings: 6 }, 'servings', 6, 450],
  ['linear-model', { initial: 20, rate: 4, time: 5 }, 'time', 5, 40],
  ['exponential-change', { initial: 1200, factor: 0.8, time: 3 }, 'time', 3, 614.4]
];
const decode = value =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const attrs = tag =>
  Object.fromEntries(
    [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)])
  );
const tags = (html, name) =>
  [...html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'g'))].map(([tag]) => attrs(tag));
const axes = html => JSON.parse(tags(html, 'svg')[0]['data-plot-axes']);
const near = (a, b, tolerance = 0.0006) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= Math.max(tolerance, Math.abs(b) * 1e-12),
    `${a} versus ${b}`
  );
const render = (id, p, options = {}) =>
  V.render(id, p, { id: 'native-mobile', view: 'graph', compact: true, ...options });
function projected(point, a) {
  near(
    Number(point.cx),
    a.plot.x + ((Number(point['data-x']) - a.x.min) / (a.x.max - a.x.min)) * a.plot.width
  );
  near(
    Number(point.cy),
    a.plot.y +
      a.plot.height -
      ((Number(point['data-y']) - a.y.min) / (a.y.max - a.y.min)) * a.plot.height
  );
}

test('native portrait graphs retain actual quantities while declaring their real projection', () => {
  for (const [id, p, key, x, y] of examples) {
    const snapshot = Object.freeze({ ...p }),
      before = JSON.stringify(snapshot),
      html = render(id, snapshot, { baseline: snapshot, graphPeers: [snapshot] }),
      a = axes(html),
      desktop = axes(render(id, p, { compact: false, baseline: p, graphPeers: [p] }));
    assert.deepEqual(a.plot, { x: 145, y: 135, width: 540, height: 520 }, id);
    assert.deepEqual(a.x, desktop.x, id);
    assert.deepEqual(a.y, desktop.y, id);
    const point = tags(html, 'circle').find(t => t['data-role'] === 'current-point');
    near(Number(point['data-x']), x);
    near(Number(point['data-y']), y);
    projected(point, a);
    assert.equal(a.x.key, key);
    assert.equal(JSON.stringify(snapshot), before);
    assert.match(html, /data-native-mobile="true"/);
  }
});

test('mobile ticks and axes use readable type and a bounded number of labels', () => {
  for (const [id, p] of examples) {
    const html = render(id, p),
      text = tags(html, 'text'),
      tick = text.filter(t => t['data-native-tick']),
      labels = text.filter(t => t['data-native-axis']);
    assert.ok(tick.length >= 4 && tick.length <= 6, id);
    assert.equal(labels.length, 2, id);
    for (const t of [...tick, ...labels]) assert.ok(Number(t['font-size']) >= 36, id);
    assert.equal(
      text.some(t => Number(t['font-size']) < 30),
      false,
      id
    );
    const svg = tags(html, 'svg')[0];
    assert.ok(Number(svg.viewBox.split(' ')[3]) >= 800, id);
  }
});

test('compact native controls retain a136-unit hit target without exposing it as an observation', () => {
  for (const [id, p] of examples) {
    const html = render(id, p, { baseline: p }),
      handles = tags(html, 'g').filter(t => t['data-drag-param']);
    assert.equal(handles.length, id === 'derivative' ? 2 : 1, id);
    for (const h of handles) {
      assert.equal(h.role, 'slider');
      assert.equal(h.tabindex, '0');
      assert.ok(Number(h['data-drag-x1']) > Number(h['data-drag-x0']));
    }
    const hits = [...tags(html, 'circle'), ...tags(html, 'rect')].filter(
      t => t['data-handle-hit-size']
    );
    assert.ok(hits.length >= handles.length, id);
    for (const hit of hits) {
      assert.ok(Number(hit['data-handle-hit-size']) >= 136, id);
      assert.equal(hit['pointer-events'], 'all');
      assert.equal(hit['data-role'], undefined);
      assert.equal(hit['data-series'], undefined);
    }
  }
});

test('derivative a and h stay separate as the finite step collapses, without changing their values', () => {
  for (const h of [-0.00001, 0, 0.00001]) {
    const p = { preset: 'cubic', a: 2, h },
      html = render('derivative', p, { baseline: p }),
      a = axes(html),
      handles = Object.fromEntries(
        tags(html, 'g')
          .filter(t => t['data-drag-param'])
          .map(t => [t['data-drag-param'], t])
      );
    const point = tags(html, 'circle').find(t => t['data-role'] === 'current-point');
    near(Number(point['data-y']), 8);
    projected(point, a);
    const hit = tags(html, 'rect').find(t => t.class === 'scene-handle-hit');
    assert.ok(
      Number(hit.y) > a.plot.y + a.plot.height + 68,
      'The entire h target is below the function-point target'
    );
    const spec = {
      min: -1,
      max: 1,
      x0: Number(handles.h['data-drag-x0']),
      x1: Number(handles.h['data-drag-x1']),
      step: 0.01,
      mode: 'absolute'
    };
    const intended = -0.4,
      x = spec.x0 + ((intended + 1) / 2) * (spec.x1 - spec.x0);
    near(Input.pointerValue(spec, h, 0, x), intended, 1e-12);
    near(Number(handles.h['aria-valuenow']), h, 1e-12);
    near(Number(handles.a['aria-valuenow']), 2);
    assert.equal(html.includes('data-series="secant"'), h !== 0);
  }
  const corner = render('derivative', { preset: 'absolute', a: 0, h: 0 });
  assert.match(corner, /data-series="left-slope"/);
  assert.match(corner, /data-series="right-slope"/);
  assert.doesNotMatch(corner, /data-series="analytic-tangent"/);
});

test('coincident pins retain their value markers without covering the current control or duplicating its caption', () => {
  for (const [id, p] of examples.slice(0, 2)) {
    const html = render(id, p, { compact: false, baseline: p });
    assert.match(html, /<g pointer-events="none"><circle[^>]*>[\s\S]*data-role="baseline-point"/);
    assert.doesNotMatch(html, />pinned<\/text>/);
    const compact = render(id, p, { baseline: p });
    assert.doesNotMatch(compact, />pinned<\/text>|font-size="10"/);
  }
});

test('native mobile layouts do not replace Geometry, saved pins, model states or domain errors', () => {
  for (const [id, p] of examples) {
    const baseline = Object.freeze({ ...p }),
      options = Object.freeze({ id: 'unchanged', view: 'geometry', compact: true, baseline }),
      before = JSON.stringify({ p, options });
    const html = V.render(id, p, options);
    assert.doesNotMatch(html, /data-native-mobile|data-handle-hit-size="136"/);
    assert.equal(JSON.stringify({ p, options }), before);
    assert.equal(M.evaluate(id, p).valid, true);
  }
  for (const p of [
    { base: 1, argument: 8 },
    { base: 2, argument: 0 },
    { base: 0, argument: 8 }
  ])
    assert.doesNotMatch(render('real-logarithm', p), /data-plot-axes|data-role="current-point"/);
});

test('compact native domain errors retain readable labels and remove stale graph observations', () => {
  for (const [id, p] of [
    ['real-logarithm', { base: 1, argument: 8 }],
    ['function-composition', { x: NaN }],
    ['ratio-scale', { servings: 0 }],
    ['linear-model', { rate: -1 }],
    ['exponential-change', { factor: 0 }]
  ]) {
    const html = render(id, p);
    assert.match(html, /data-native-mobile="true"/);
    assert.doesNotMatch(html, /data-plot-axes|data-series=|data-role="current-point"/);
    for (const t of tags(html, 'text')) assert.ok(Number(t['font-size']) >= 36, id);
    assert.ok(tags(html, 'svg')[0].viewBox.endsWith('500'));
  }
});
