import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Graphs = require('../src/remaining-numeric-graphs.js');
const Models = require('../src/models.js');
const Plot = require('../src/plot-view.js');
const Overlay = require('../src/workspace-overlay.js');
const IDS = [
  'probability-distribution',
  'limit',
  'numeral-system',
  'inverse-function',
  'geometric-series',
  'floor-ceiling',
  'channel-capacity'
];
const clone = value => JSON.parse(JSON.stringify(value));
const close = (a, b) =>
  assert.ok(Math.abs(a - b) < 1e-11 * Math.max(1, Math.abs(b)), `${a} versus ${b}`);
const params = id => Models.defaults(id);
const descriptor = spec => Plot.axesDescriptor(spec, spec.native?.rect);
const axisInfo = spec => ({
  x: { key: spec.x.key, min: spec.x.min, max: spec.x.max, label: spec.x.label, unit: spec.x.unit },
  y: spec.y,
  native: spec.native
});
const freeze = value => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};

test('the seven explicit adapters emit actual finite axes without claiming other lessons', () => {
  for (const id of IDS) {
    assert.equal(Graphs.has(id), true);
    const spec = Graphs.describe(id, params(id));
    assert.equal(spec.valid, true, id);
    const axes = descriptor(spec);
    assert.ok(axes, id);
    assert.equal(
      Overlay.compatible({
        active: { module_id: id, view: 'graph', axes },
        peer: { module_id: id, view: 'graph', axes: clone(axes) }
      }).available,
      true,
      id
    );
    const html = Graphs.render(id, params(id), { id: 'test ' + id, compact: true });
    assert.match(html, /data-plot-axes=/, id);
    assert.match(html, /data-plot-area="true"/, id);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, id);
  }
  assert.equal(Graphs.has('entropy'), false);
  assert.equal(Graphs.has(null), false);
  assert.throws(() => Graphs.describe('unrelated', {}), RangeError);
});

test('finite masses stay at whole outcomes, sum to one and retain exact zero masses', () => {
  const spec = Graphs.describe('probability-distribution', { oneChance: 0.2, twoShare: 0.75 });
  const mass = spec.series.find(s => s.id === 'masses');
  assert.equal(mass.dots, true);
  assert.deepEqual(
    mass.points.map(p => p.x),
    [0, 1, 2]
  );
  for (const [i, wanted] of [0.2, 0.2, 0.6].entries()) close(mass.points[i].y, wanted);
  close(
    mass.points.reduce((a, p) => a + p.y, 0),
    1
  );
  assert.equal(spec.x.key, '');
  assert.ok(spec.current.every(p => !p.draggable));
  const stems = spec.series.find(s => s.id === 'stems').points;
  assert.equal(
    stems.filter(p => p.y === null).length,
    3,
    'No interpolating line between integer outcomes.'
  );
  const certain = Graphs.describe('probability-distribution', { oneChance: 1, twoShare: 0.3 });
  assert.deepEqual(
    certain.series[0].points.map(p => p.y),
    [0, 1, 0]
  );
});

test('changing base rebundles place contributions while preserving the represented quantity', () => {
  const a = Graphs.describe('numeral-system', { value: 27, base: 2 }),
    b = Graphs.describe('numeral-system', { value: 27, base: 10 });
  assert.deepEqual(
    a.series[0].points.map(p => p.y),
    [1, 2, 0, 8, 16, 0]
  );
  assert.deepEqual(
    b.series[0].points.map(p => p.y),
    [7, 20, 0, 0, 0, 0]
  );
  for (const spec of [a, b]) {
    assert.equal(spec.x.key, '');
    assert.equal(spec.series[0].dots, true);
    assert.equal(
      spec.series[0].points.reduce((s, p) => s + p.y, 0),
      27
    );
  }
  assert.deepEqual(axisInfo(a), axisInfo(b));
});

test('limit holes and jumps retain excluded endpoints, actual defined values and two distinct probes', () => {
  const removable = Graphs.describe('limit', { a: 1, h: 0.25, mode: 'removable' });
  assert.deepEqual(
    removable.markers.map(m => [m.x, m.y, m.open]),
    [[1, 2, true]]
  );
  assert.deepEqual(
    removable.current.map(p => [p.x, p.y]),
    [
      [0.75, 1.75],
      [1.25, 2.25]
    ]
  );
  const jump = Graphs.describe('limit', { a: 1, h: 0.25, mode: 'jump' });
  assert.deepEqual(
    jump.markers.map(m => [m.x, m.y, m.open]),
    [
      [1, 0, true],
      [1, 2, true],
      [1, 1, false]
    ]
  );
  assert.deepEqual(
    jump.current.map(p => [p.x, p.y]),
    [
      [0.75, 0],
      [1.25, 2]
    ]
  );
  for (const spec of [removable, jump]) {
    assert.equal(spec.x.key, '', 'h is not a function input x.');
    for (const s of spec.series) {
      assert.ok(s.points.every(p => p.x !== 1));
      assert.ok(
        s.points.every(p => (s.id === 'left-branch' ? p.x < 1 : p.x > 1)),
        'No line crosses the missing function point.'
      );
    }
  }
});

test('inverse graphs retain literal equal-scale coordinate reflection with signed gains', () => {
  for (const compact of [false, true]) {
    const spec = Graphs.describe(
      'inverse-function',
      { reading: 5, gain: 2, offset: 1 },
      { compact }
    );
    assert.deepEqual(
      spec.current.map(p => [p.x, p.y]),
      [
        [2, 5],
        [5, 2]
      ]
    );
    const axes = descriptor(spec);
    close(
      axes.plot.width / (axes.x.max - axes.x.min),
      axes.plot.height / (axes.y.max - axes.y.min)
    );
    assert.equal(axes.x.unit, 'cm');
    assert.equal(axes.y.unit, 'cm');
    const html = Graphs.render(
      'inverse-function',
      { reading: 5, gain: 2, offset: 1 },
      { id: 'inverse', compact }
    );
    assert.match(html, /Forward calibration/);
    assert.match(html, /Inverse calibration/);
    assert.doesNotMatch(
      html,
      /data-drag-param=/,
      'Coordinate reflection does not invent a parameter handle.'
    );
  }
  const reversed = Graphs.describe('inverse-function', { reading: 5, gain: -2, offset: 1 });
  assert.deepEqual(
    reversed.current.map(p => [p.x, p.y]),
    [
      [-2, 5],
      [5, -2]
    ]
  );
});

test('partial sums are whole-command samples, preserve alternating signs and treat r=1 finitely', () => {
  const p = { first: 2, ratio: 0.5, terms: 6 },
    spec = Graphs.describe('geometric-series', p);
  const sums = spec.series.find(s => s.id === 'partial-sums');
  assert.equal(sums.dots, true);
  assert.deepEqual(
    sums.points.map(p => p.y),
    [0, 2, 3, 3.5, 3.75, 3.875, 3.9375]
  );
  assert.equal(spec.current[0].x, 6);
  assert.equal(spec.current[0].y, 3.9375);
  assert.equal(spec.series.find(s => s.id === 'infinite-limit').points[0].y, 4);
  const alternating = Graphs.describe('geometric-series', { first: 2, ratio: -1, terms: 5 });
  assert.deepEqual(
    alternating.series[0].points.map(p => p.y),
    [0, 2, 0, 2, 0, 2]
  );
  assert.equal(
    alternating.series.some(s => s.id === 'infinite-limit'),
    false
  );
  const one = Graphs.describe('geometric-series', { first: 2, ratio: 1, terms: 6 });
  assert.equal(one.current[0].y, 12);
  assert.equal(
    one.series.some(s => s.id === 'infinite-limit'),
    false
  );
  assert.equal(
    one.x.key,
    '',
    'The x axis counts whole commands; ratio remains a separate control.'
  );
});

test('container steps do not connect jumps and retain exact threshold inclusion including entered decimals', () => {
  const spec = Graphs.describe('floor-ceiling', { amount: 13.5, capacity: 4 });
  assert.equal(spec.current[0].x, 13.5);
  assert.equal(spec.current[0].y, 4);
  assert.equal(spec.current[0].draggable, true);
  const open = spec.markers.find(p => p.id === 'step-open-4'),
    closed = spec.markers.find(p => p.id === 'step-closed-4');
  assert.deepEqual([open.x, open.y, open.open], [12, 4, true]);
  assert.deepEqual([closed.x, closed.y, closed.open], [16, 4, false]);
  const points = spec.series[0].points;
  assert.equal(points[2].y, null);
  assert.ok(points[0].x > 0);
  assert.equal(points[1].x, 4);
  assert.equal(Models.evaluate('floor-ceiling', { amount: 12, capacity: 4 }).needed, 3);
  assert.equal(Models.evaluate('floor-ceiling', { amount: 12.00001, capacity: 4 }).needed, 4);
  const decimal = Graphs.describe('floor-ceiling', { amount: 3.3, capacity: 1.1 });
  const threshold = decimal.markers.find(m => m.id === 'step-closed-3');
  assert.equal(threshold.x, 3.3);
  assert.equal(threshold.y, 3);
  assert.equal(decimal.current[0].y, 3);
  assert.deepEqual(
    spec.markers.find(m => m.id === 'zero'),
    {
      id: 'zero',
      label: 'Zero liquid',
      x: 0,
      y: 0,
      quantity: 'amount needed output',
      color: '#f2ca76',
      open: false
    }
  );
});

test('channel capacity and chosen-mix information are distinct quantities on the same information scale', () => {
  const entropy = p => (p === 0 || p === 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
  const spec = Graphs.describe('channel-capacity', { errorChance: 0.1, inputChance: 0.25 });
  const cap = spec.series.find(s => s.id === 'capacity'),
    info = spec.series.find(s => s.id === 'information');
  close(cap.points.find(p => p.x === 0.1).y, 1 - entropy(0.1));
  close(info.points.find(p => p.x === 0.1).y, entropy(0.3) - entropy(0.1));
  assert.equal(cap.points.find(p => p.x === 0.5).y, 0);
  assert.equal(info.points.find(p => p.x === 0.5).y, 0);
  close(info.points[0].y, entropy(0.25));
  close(info.points.at(-1).y, entropy(0.25));
  assert.equal(cap.points[0].y, 1);
  assert.equal(cap.points.at(-1).y, 1);
  const equal = Graphs.describe('channel-capacity', { errorChance: 0.1, inputChance: 0.5 });
  for (let i = 0; i < cap.points.length; i++)
    close(equal.series[0].points[i].y, equal.series[1].points[i].y);
});

test('complete peer and pin contexts give symmetric ranges without mutating module snapshots', () => {
  const other = {
    'probability-distribution': { oneChance: 0.1, twoShare: 0.9 },
    limit: { a: -2, h: 0.1, mode: 'jump' },
    'numeral-system': { value: 63, base: 10 },
    'inverse-function': { reading: 8, gain: -0.25, offset: 3 },
    'geometric-series': { first: 4, ratio: 1.5, terms: 12 },
    'floor-ceiling': { amount: 30, capacity: 1 },
    'channel-capacity': { errorChance: 0.4, inputChance: 0.5 }
  };
  for (const id of IDS) {
    const a = params(id),
      b = other[id],
      pin = clone(a),
      peers = freeze([a, b, pin]),
      before = clone(peers);
    const left = Graphs.describe(id, a, { graphPeers: peers, baseline: pin }),
      right = Graphs.describe(id, b, { graphPeers: [...peers].reverse() });
    assert.deepEqual(axisInfo(left), axisInfo(right), id);
    for (const spec of [left, right])
      for (const p of spec.current) {
        assert.ok(p.y >= spec.y.min && p.y <= spec.y.max, id);
        assert.ok(p.x >= spec.x.min && p.x <= spec.x.max, id);
      }
    assert.deepEqual(peers, before, id);
    assert.equal(
      left.series.some(s => s.id.startsWith('pinned-')),
      true,
      id
    );
  }
});

test('invalid, incomplete and accessor peer records cannot invent defaults or redefine the graph', () => {
  for (const id of IDS) {
    const p = params(id),
      ordinary = Graphs.describe(id, p);
    let reads = 0;
    const accessor = { ...p };
    Object.defineProperty(accessor, Object.keys(p)[0], {
      enumerable: true,
      get() {
        reads++;
        throw Error('Do not read');
      }
    });
    const spec = Graphs.describe(id, p, {
      graphPeers: [null, [], {}, accessor, { ...p, unexpected: 1 }],
      baseline: {}
    });
    assert.deepEqual(axisInfo(spec), axisInfo(ordinary), id);
    assert.equal(reads, 0, id);
    assert.equal(
      spec.series.some(s => s.id.startsWith('pinned-')),
      false,
      id
    );
  }
  assert.equal(
    Graphs.describe('inverse-function', { reading: 1, gain: 0, offset: 0 }).valid,
    false
  );
  assert.equal(Graphs.describe('limit', { a: 1, h: 0, mode: 'removable' }).valid, false);
  assert.equal(
    Graphs.describe('geometric-series', { first: 2, ratio: 0.5, terms: 1.5 }).valid,
    false
  );
  assert.equal(
    Graphs.describe('channel-capacity', { errorChance: 2, inputChance: 0.5 }).valid,
    false
  );
});

test('rendered endpoint topology distinguishes holes, defined values and ceiling inclusion', () => {
  const attrs = html =>
    (html.match(/<circle\b[^>]*>/g) || []).map(tag =>
      Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]))
    );
  for (const compact of [false, true]) {
    const html = Graphs.render(
      'limit',
      { a: 1, h: 0.25, mode: 'jump' },
      { id: 'topology', compact }
    );
    const marks = attrs(html),
      holes = marks.filter(m => m['data-role'] === 'open-point'),
      defined = marks.filter(m => m['data-role'] === 'defined-point');
    assert.deepEqual(
      holes.map(m => [Number(m['data-x']), Number(m['data-y'])]),
      [
        [1, 0],
        [1, 2]
      ]
    );
    assert.deepEqual(
      defined.map(m => [Number(m['data-x']), Number(m['data-y'])]),
      [[1, 1]]
    );
    for (const m of holes) {
      assert.notEqual(m.fill, m.stroke);
      assert.equal(m['pointer-events'], 'none');
      assert.ok(m['data-series']);
    }
    for (const m of defined) assert.equal(m.fill, m.stroke);
    const step = attrs(
      Graphs.render('floor-ceiling', { amount: 12, capacity: 4 }, { id: 'steps', compact })
    );
    const excluded = step.find(m => m['data-series'] === 'step-open-4'),
      included = step.find(m => m['data-series'] === 'step-closed-3');
    assert.equal(excluded['data-role'], 'open-point');
    assert.equal(Number(excluded['data-x']), 12);
    assert.equal(Number(excluded['data-y']), 4);
    assert.equal(included['data-role'], 'defined-point');
    assert.equal(Number(included['data-x']), 12);
    assert.equal(Number(included['data-y']), 3);
    const inverse = Graphs.render(
      'inverse-function',
      { reading: 5, gain: 2, offset: 1 },
      { id: 'square', compact, baseline: { reading: 5, gain: 2, offset: 1 } }
    );
    assert.doesNotMatch(
      inverse,
      /data-series="identity"/,
      'The selected identity diagonal is not a peer model series.'
    );
    const pin = attrs(inverse).find(m => m['data-label'] === 'Pinned Inverse point');
    assert.equal(pin.fill, 'none');
    if (compact) {
      assert.match(inverse, /font-size="18"/);
      assert.equal(
        Graphs.describe('inverse-function', { reading: 5, gain: 2, offset: 1 }, { compact }).native
          .rect.x,
        64
      );
    }
  }
  const invalid = Graphs.render(
    'inverse-function',
    { reading: 5, gain: 0, offset: 1 },
    { id: 'invalid' }
  );
  assert.match(invalid, /gain.*at least 0.25/);
  assert.doesNotMatch(invalid, /data-plot-axes/);
});

test('container count ticks remain whole numbers on desktop and phone graphs', () => {
  for (const compact of [false, true]) {
    const html = Graphs.render('floor-ceiling', Models.defaults('floor-ceiling'), {
      compact,
      id: 'container-ticks'
    });
    const ticks = [...html.matchAll(/data-axis-tick="y" data-axis-value="([^"]+)"/g)].map(m =>
      Number(m[1])
    );
    assert.deepEqual(ticks, [0, 10, 20, 30]);
    assert.ok(ticks.every(Number.isInteger));
  }
});
