import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const V = require('../src/visuals.js'),
  Models = require('../src/models.js'),
  Plot = require('../src/plot-view.js');
const decode = value =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const attrs = tag =>
  Object.fromEntries(
    [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)])
  );
const circles = html => [...html.matchAll(/<circle\b[^>]*>/g)].map(([tag]) => attrs(tag));
const axes = html => JSON.parse(attrs(html.match(/<svg\b[^>]*>/)[0])['data-plot-axes']);
const current = html => circles(html).find(point => point['data-role'] === 'current-point');
const render = (id, p, options = {}) =>
  V.renderLegacy(
    id,
    { ...Models.defaults(id), ...p },
    { id: 'native-test', view: 'graph', ...options }
  );
const near = (a, b, tolerance = 0.0006) =>
  assert.ok(Number.isFinite(a) && Math.abs(a - b) <= tolerance, `${a} versus ${b}`);
const finiteDrawing = html => {
  for (const tag of html.match(/<[^>]+>/g) || []) assert.doesNotMatch(tag, /(?:NaN|[+-]?Infinity)/);
};
function projected(point, descriptor) {
  const { x, y, plot } = descriptor;
  const fraction = (value, low, high) =>
    Number.isFinite(high - low)
      ? (value - low) / (high - low)
      : (value / 2 - low / 2) / (high / 2 - low / 2);
  near(Number(point.cx), plot.x + fraction(Number(point['data-x']), x.min, x.max) * plot.width);
  near(
    Number(point.cy),
    plot.y + plot.height - fraction(Number(point['data-y']), y.min, y.max) * plot.height
  );
}
const composition = { x: 2, a: 1, b: 0, c: 0, m: 2, n: 1, order: 'f_after_g' };
const reverse = { ...composition, order: 'g_after_f' };

test('opposite composition orders use one true envelope while keeping their actual values', () => {
  const peers = [composition, reverse],
    a = render('function-composition', composition, { graphPeers: peers }),
    b = render('function-composition', reverse, { graphPeers: [...peers].reverse() });
  const descriptor = axes(a);
  assert.deepEqual(descriptor, axes(b));
  assert.deepEqual(descriptor.plot, { x: 64, y: 83, width: 658, height: 244 });
  assert.equal(descriptor.x.key, 'x');
  assert.equal(descriptor.y.label, 'Composition value');
  // (2x+1)^2 reaches441 over [-10,10]; the other order reaches201.
  near(descriptor.y.min, -52.92, 1e-10);
  near(descriptor.y.max, 493.92, 1e-10);
  assert.equal(Number(current(a)['data-x']), 2);
  assert.equal(Number(current(a)['data-y']), 25);
  assert.equal(Number(current(b)['data-y']), 9);
  projected(current(a), descriptor);
  projected(current(b), descriptor);
  assert.match(a, /data-plot-area="true"/);
  assert.match(a, /data-series="function"/);
  assert.match(a, /data-series="function" data-label="Composed function"/);
});

test('complete peer/pin snapshots are immutable and replace the single reference only in graphs', () => {
  const pinA = { ...composition, a: 2, x: -1 },
    pinB = { ...reverse, n: -3, x: 1 };
  const peers = Object.freeze([composition, reverse, pinA, pinB].map(p => Object.freeze({ ...p })));
  const before = JSON.stringify(peers),
    reference = { ...composition, a: 5 };
  const a = render('function-composition', composition, { graphPeers: peers, baseline: pinA }),
    b = render('function-composition', reverse, { graphPeers: peers, baseline: pinB, reference });
  assert.deepEqual(axes(a), axes(b));
  near(axes(a).y.min, -109.2, 1e-10);
  near(axes(a).y.max, 988.2, 1e-10);
  const pin = circles(a).find(p => p['data-role'] === 'baseline-point');
  assert.equal(pin['data-series'], 'pinned-point');
  assert.equal(Number(pin['data-x']), -1);
  assert.equal(Number(pin['data-y']), 2);
  projected(pin, axes(a));
  assert.equal(
    render('function-composition', composition, { graphPeers: peers, baseline: pinA }),
    render('function-composition', composition, { graphPeers: peers, baseline: pinA, reference })
  );
  assert.ok(
    axes(render('function-composition', composition, { reference })).y.max > axes(a).y.max,
    'Standalone reference scaling remains active.'
  );
  assert.equal(
    render('function-composition', composition, { view: 'geometry' }),
    render('function-composition', composition, { view: 'geometry', graphPeers: peers })
  );
  assert.equal(JSON.stringify(peers), before);
});

test('logarithm bases2 and one half keep the same argument projection and opposite ordinates', () => {
  const a = { base: 2, argument: 8 },
    b = { base: 0.5, argument: 8 },
    peers = [a, b];
  const first = render('real-logarithm', a, { graphPeers: peers }),
    second = render('real-logarithm', b, { graphPeers: [...peers].reverse() });
  const descriptor = axes(first);
  assert.deepEqual(descriptor, axes(second));
  assert.equal(descriptor.x.min, 0);
  near(descriptor.x.max, 73.6, 1e-12);
  assert.equal(descriptor.y.label, 'Logarithm value');
  assert.equal(Number(current(first)['data-y']), 3);
  assert.equal(Number(current(second)['data-y']), -3);
  near(Number(current(first).cx), Number(current(second).cx), 0);
  projected(current(first), descriptor);
  projected(current(second), descriptor);
});

test('tiny positive and extreme finite logarithms retain finite axes and drawable pinned curves', () => {
  for (const argument of [Number.MIN_VALUE, 0.125, 8, Number.MAX_VALUE]) {
    const a = { base: 2, argument },
      b = { base: 0.5, argument },
      peers = [a, b];
    const first = render('real-logarithm', a, { graphPeers: peers, baseline: b }),
      second = render('real-logarithm', b, { graphPeers: peers });
    assert.deepEqual(axes(first), axes(second));
    finiteDrawing(first);
    finiteDrawing(second);
    assert.ok(Number(current(first)['data-x']) > 0);
    near(Number(current(first)['data-y']), Math.log(argument) / Math.log(2), 1e-9);
    projected(current(first), axes(first));
    assert.match(first, /data-series="pinned-function"/);
    assert.match(first, /data-label="Pinned logarithm function"/);
  }
  for (const p of [
    { base: 1, argument: 8 },
    { base: 0, argument: 8 },
    { base: 2, argument: 0 }
  ]) {
    const html = render('real-logarithm', p, { graphPeers: [p] });
    assert.doesNotMatch(html, /data-plot-axes|data-series=|data-role="current-point"/);
    finiteDrawing(html);
  }
});

test('derivative graph marks function value, not the finite quotient, and preserves h=0', () => {
  const a = { preset: 'cubic', a: 2, h: 0.1 },
    zero = { ...a, h: 0 },
    peers = [a, zero];
  const first = render('derivative', a, { graphPeers: peers }),
    second = render('derivative', zero, { graphPeers: [...peers].reverse() });
  assert.deepEqual(axes(first), axes(second));
  assert.deepEqual(axes(first).plot, { x: 64, y: 99, width: 658, height: 230 });
  assert.equal(axes(first).y.label, 'Function value f(x)');
  assert.equal(Number(current(first)['data-x']), 2);
  assert.equal(Number(current(first)['data-y']), 8);
  projected(current(first), axes(first));
  projected(current(second), axes(second));
  assert.match(first, /data-series="secant"/);
  const roles = Object.fromEntries(
    [...first.matchAll(/<path\b[^>]*>/g)]
      .map(([tag]) => attrs(tag))
      .filter(p => p['data-series'])
      .map(p => [p['data-series'], p['data-label']])
  );
  assert.equal(roles.function, 'Function f(x)');
  assert.equal(roles['analytic-tangent'], 'Analytic tangent');
  assert.equal(roles.secant, 'Finite secant');
  assert.match(first, /12\.61/);
  assert.doesNotMatch(second, /data-series="secant"/);
  assert.match(second, /data-series="analytic-tangent"/);
  assert.match(second, /divides by zero/);
});

test('derivative peers preserve corner distinctions, finite pins and mixed-preset axes', () => {
  const right = { preset: 'absolute', a: 0, h: 0.1 },
    left = { ...right, h: -0.1 },
    linear = { preset: 'linear', a: 0.5, h: 0 },
    cubic = { preset: 'cubic', a: 2, h: 0.1 };
  const corner = render('derivative', right, { graphPeers: [right, left], baseline: left });
  assert.match(corner, /data-series="left-slope"/);
  assert.match(corner, /data-series="right-slope"/);
  assert.doesNotMatch(corner, /data-series="analytic-tangent"/);
  assert.equal(Number(current(corner)['data-y']), 0);
  assert.match(corner, /derivative does not exist|two sides|does not exist/);
  const peers = Object.freeze([Object.freeze({ ...linear }), Object.freeze({ ...cubic })]);
  const a = render('derivative', linear, { graphPeers: peers }),
    b = render('derivative', cubic, { graphPeers: peers });
  assert.deepEqual(axes(a), axes(b));
  assert.equal(axes(a).y.min, -75);
  assert.equal(axes(a).y.max, 75);
  assert.equal(Number(current(a)['data-y']), 2.5);
  projected(current(a), axes(a));
  finiteDrawing(corner);
});

test('only actual visible dots receive markers; native hit areas and handles remain native', () => {
  for (const [id, p] of [
    ['function-composition', composition],
    ['real-logarithm', { base: 2, argument: 8 }],
    ['derivative', { preset: 'cubic', a: 2, h: 0.1 }]
  ]) {
    const html = render(id, p, { graphPeers: [p] });
    const marked = circles(html).filter(p => p['data-role'] === 'current-point');
    assert.equal(marked.length, 1, id);
    assert.equal(Number(marked[0].r), 5);
    assert.ok(
      circles(html)
        .filter(p => p.class === 'scene-handle-hit' || p.class === 'scene-handle-ring')
        .every(p => !p['data-role'] && !p['data-series'])
    );
    const handles = [...html.matchAll(/<g\b[^>]*data-drag-param="([^"]+)"[^>]*>/g)].map(([tag]) =>
      attrs(tag)
    );
    assert.equal(handles.length, id === 'derivative' ? 2 : 1);
    assert.ok(handles.every(handle => handle.role === 'slider' && handle.tabindex === '0'));
    assert.equal(render(id, p, { view: 'geometry' }).includes('data-plot-axes'), false);
    const compact = render(id, p, { graphPeers: [p], compact: true }),
      mobileAxes = axes(compact);
    assert.deepEqual(mobileAxes.x, axes(html).x);
    assert.deepEqual(mobileAxes.y, axes(html).y);
    assert.deepEqual(mobileAxes.plot, { x: 145, y: 135, width: 540, height: 520 });
    projected(current(compact), mobileAxes);
  }
});

test('native standalone visuals resolve the Plot contract lazily in classic scripts', () => {
  const context = vm.createContext({ AtlasModels: Models });
  vm.runInContext(fs.readFileSync(new URL('../src/visuals.js', import.meta.url), 'utf8'), context);
  const before = context.AtlasVisuals.renderLegacy('function-composition', composition, {
    view: 'graph'
  });
  assert.doesNotMatch(before, /data-plot-axes/);
  context.AtlasPlotView = Plot;
  const after = context.AtlasVisuals.renderLegacy('function-composition', composition, {
    view: 'graph'
  });
  assert.equal(axes(after).version, 1);
});
