import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  Everyday = require('../src/everyday.js'),
  Overlay = require('../src/workspace-overlay.js');
const ids = ['ratio-scale', 'linear-model', 'exponential-change'];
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
const tag = (html, role) =>
  attrs(
    [...html.matchAll(/<[^>]+>/g)]
      .map(match => match[0])
      .find(value => value.includes('data-role="' + role + '"')) || ''
  );
const axes = html => JSON.parse(decode(/data-plot-axes="([^"]*)"/.exec(html)?.[1] || 'null'));
const render = (id, p, options = {}) =>
  Everyday.render(id, p, { view: 'graph', id: 'native-' + id, ...options });
const near = (a, b) => assert.ok(Number.isFinite(a) && Math.abs(a - b) <= 1e-4, `${a} versus ${b}`);

test('native graph metadata retains exact recipe, tank and photo meanings and coordinates', () => {
  const expected = [
    ['ratio-scale', 450, 'servings', 'g', 900, 385, 192.5],
    ['linear-model', 40, 'min', 'L', 68, 90 + (5 / 12) * 590, 290 - (40 / 68) * 195],
    ['exponential-change', 614.4, 'passes', 'px', 1200, 90 + (3 / 8) * 590, 190.16]
  ];
  for (const [id, output, xUnit, yUnit, yMax, x, y] of expected) {
    const p = Everyday.defaults(id),
      html = render(id, p),
      a = axes(html),
      point = tag(html, 'current-point');
    near(Number(point['data-y']), output);
    near(Number(point.cx), x);
    near(Number(point.cy), y);
    assert.equal(Number(point['data-x']), p[Everyday.specs(id).axis]);
    assert.deepEqual(a.plot, { x: 90, y: 95, width: 590, height: 195 });
    assert.equal(a.x.unit, xUnit);
    assert.equal(a.y.unit, yUnit);
    assert.equal(a.y.min, 0);
    assert.equal(a.y.max, yMax);
    assert.equal(a.y.scale, 'linear');
    assert.ok(a.x.label && a.y.label);
    assert.match(html, /viewBox="0 0 760 410"/);
    assert.equal((html.match(/data-plot-area="true"/g) || []).length, 1);
    assert.equal(tag(html, 'model-curve')['data-series'], 'output');
    assert.equal(
      (html.match(/data-role="current-point"/g) || []).length,
      1,
      'The real plot marker is separate from the lower input rail.'
    );
    assert.match(html, /data-drag-x0="90" data-drag-x1="680"/);
    assert.match(html, /data-plot-area="true" clip-path="url\(#everyday-native/);
  }
});

test('shared peers and pins produce a symmetric honest envelope without changing any saved inputs', () => {
  const pairs = {
    'ratio-scale': [
      { servings: 6, amount: 300, baseServings: 4 },
      { servings: 9, amount: 600, baseServings: 3 },
      { servings: 12, amount: 1000, baseServings: 1 },
      12000
    ],
    'linear-model': [
      { initial: 20, rate: 4, time: 5 },
      { initial: 10, rate: 20, time: 8 },
      { initial: 100, rate: 20, time: 12 },
      340
    ],
    'exponential-change': [
      { initial: 1200, factor: 0.8, time: 3 },
      { initial: 2000, factor: 2, time: 6 },
      { initial: 100, factor: 1, time: 0.5 },
      512000
    ]
  };
  for (const id of ids) {
    const [a, b, pin, max] = pairs[id],
      peers = [a, b, pin],
      before = JSON.stringify(peers);
    const first = render(id, a, { graphPeers: peers, baseline: pin }),
      second = render(id, b, { graphPeers: [pin, b, a] });
    assert.deepEqual(axes(first), axes(second));
    assert.equal(axes(first).y.max, max);
    assert.equal(
      Overlay.compatible({
        active: { module_id: id, view: 'graph', axes: axes(first) },
        peer: { module_id: id, view: 'graph', axes: axes(second) }
      }).available,
      true
    );
    assert.equal(tag(first, 'baseline-curve')['data-series'], 'pinned-output');
    const point = tag(second, 'current-point'),
      independent =
        id === 'ratio-scale'
          ? (b.amount * b.servings) / b.baseServings
          : id === 'linear-model'
            ? b.initial + b.rate * b.time
            : b.initial * b.factor ** b.time;
    near(Number(point.cy), 290 - (independent / max) * 195);
    assert.equal(JSON.stringify(peers), before);
    assert.equal(
      render(id, a, { graphPeers: [] }),
      render(id, a),
      'No peers preserves the exact native standalone scale.'
    );
  }
});

test('zero quantities, shrinking images and fractional inputs remain true values on linear axes', () => {
  for (const [id, p, wanted] of [
    ['ratio-scale', { amount: 0, baseServings: 4, servings: 6 }, 0],
    ['ratio-scale', { amount: 300, baseServings: 4, servings: 1.5 }, 112.5],
    ['linear-model', { initial: 0, rate: 0, time: 0 }, 0],
    ['linear-model', { initial: 20, rate: 4, time: 2.5 }, 30],
    ['exponential-change', { initial: 1200, factor: 0.25, time: 0.5 }, 600],
    ['exponential-change', { initial: 1200, factor: 0.8, time: 3 }, 614.4]
  ]) {
    const html = render(id, p),
      a = axes(html),
      point = tag(html, 'current-point');
    near(Number(point['data-y']), wanted);
    near(Number(point.cy), 290 - (wanted / a.y.max) * 195);
    assert.equal(a.y.scale, 'linear');
    assert.doesNotMatch(html, /NaN|Infinity/);
  }
});

test('axis semantics do not depend on the current reading or introduce cross-unit compatibility', () => {
  const a = Everyday.defaults('linear-model'),
    b = { ...a, time: 7.25 };
  assert.deepEqual(axes(render('linear-model', a)), axes(render('linear-model', b)));
  const recipe = axes(render('ratio-scale', Everyday.defaults('ratio-scale'))),
    tank = axes(render('linear-model', a));
  assert.equal(
    Overlay.compatible({
      active: { module_id: 'ratio-scale', view: 'graph', axes: recipe },
      peer: { module_id: 'linear-model', view: 'graph', axes: tank }
    }).available,
    false
  );
  for (const id of ids)
    assert.equal(
      Everyday.render(id, Everyday.defaults(id), { graphPeers: [Everyday.defaults(id)] }),
      Everyday.render(id, Everyday.defaults(id)),
      'Geometry and its viewing reference remain unchanged.'
    );
});

test('only complete finite peer snapshots affect the graph envelope, without invoking accessors', () => {
  const p = Everyday.defaults('linear-model');
  let reads = 0;
  const accessor = { ...p };
  Object.defineProperty(accessor, 'rate', {
    enumerable: true,
    get() {
      reads++;
      return 20;
    }
  });
  const original = render('linear-model', p);
  for (const peers of [
    null,
    {},
    [
      null,
      [],
      {},
      { initial: 20, rate: 100, time: 5 },
      { ...p, rate: Infinity },
      { ...p, rate: '20' },
      accessor
    ]
  ])
    assert.equal(render('linear-model', p, { graphPeers: peers }), original);
  assert.equal(reads, 0);
  assert.equal(axes(render('linear-model', { ...p, time: -1 })), null);
});

test('classic scripts can load everyday before Plot, then declare native graph axes lazily', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(new URL('../src/everyday.js', import.meta.url), 'utf8'), context);
  const p = context.AtlasEveryday.defaults('linear-model');
  assert.match(
    context.AtlasEveryday.render('linear-model', p, { view: 'graph' }),
    /data-role="model-curve"/
  );
  assert.equal(axes(context.AtlasEveryday.render('linear-model', p, { view: 'graph' })), null);
  vm.runInContext(
    fs.readFileSync(new URL('../src/plot-view.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(
    axes(context.AtlasEveryday.render('linear-model', p, { view: 'graph' })).y.unit,
    'L'
  );
});
