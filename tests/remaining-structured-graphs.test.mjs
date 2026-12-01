import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Graphs = require('../src/remaining-structured-graphs.js');
const Models = require('../src/models.js');
const Providers = require('../src/model-registry.js');
const Plot = require('../src/plot-view.js');
const Overlay = require('../src/workspace-overlay.js');
const ids = [
  'finite-state-machine',
  'quantifier-scope',
  'relation',
  'equivalence',
  'inference',
  'logical-connectives',
  'quantifier',
  'hamming-code',
  'sponge-duel',
  'mixed-strategies',
  'repeated-games'
];
const near = (actual, expected) =>
  assert.ok(
    Math.abs(actual - expected) <= 1e-11 * Math.max(1, Math.abs(expected)),
    actual + ' versus ' + expected
  );
const defaults = id => Models.defaults(id);
const spec = (id, patch = {}, options) =>
  Graphs.describe(id, { ...defaults(id), ...patch }, options);
const values = (graph, id) =>
  graph.series.find(item => item.id === id).points.map(point => point.y);
const sample = (graph, id, x) =>
  graph.series.find(item => item.id === id).points.find(point => point.x === x)?.y;
const copy = value => JSON.parse(JSON.stringify(value));
function freeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}
function finite(graph) {
  assert.equal(graph.valid, true);
  for (const item of [...graph.series.flatMap(series => series.points), ...graph.current]) {
    assert.ok(Number.isFinite(item.x));
    assert.ok(item.y === null || Number.isFinite(item.y));
    assert.ok(item.x >= graph.x.min && item.x <= graph.x.max);
    if (item.y !== null) assert.ok(item.y >= graph.y.min && item.y <= graph.y.max);
  }
}

test('eleven structured graphs are explicit, lazy capabilities with ordinary invalid-input fallback', () => {
  for (const id of ids) {
    assert.equal(Graphs.has(id), true, id);
    finite(spec(id));
    const html = Graphs.render(id, defaults(id), { id: 'graph-' + id });
    assert.match(html, /data-plot-axes=/, id);
    assert.match(html, /data-plot-area="true"/, id);
    const invalid = Graphs.describe(id, { ...defaults(id), unexpected: 1 });
    assert.equal(invalid.valid, false, id);
    assert.doesNotMatch(
      Graphs.render(id, { ...defaults(id), unexpected: 1 }),
      /data-plot-axes=/,
      id
    );
  }
  for (const id of [null, 'unknown', 'probability', 'derivative'])
    assert.equal(Graphs.has(id), false);
  assert.throws(() => Graphs.describe('unknown', {}), RangeError);
  let calls = 0;
  const context = vm.createContext({
    AtlasModels: {
      evaluate() {
        calls++;
      }
    },
    AtlasModelRegistry: {},
    AtlasPlotView: {}
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/remaining-structured-graphs.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(calls, 0, 'Loading the capability does not evaluate any card.');
  assert.equal(context.AtlasRemainingStructuredGraphs.has('relation'), true);
  assert.equal(Object.isFrozen(context.AtlasRemainingStructuredGraphs), true);
});

test('the finite automaton reveals only exact already-read prefix states', () => {
  const first = spec('finite-state-machine');
  assert.deepEqual(first.series[0].points, [{ x: 0, y: 0 }]);
  assert.equal(first.series[0].dots, true);
  assert.equal(first.current[0].draggable, false);
  const full = spec('finite-state-machine', { steps: 8 });
  assert.deepEqual(values(full, 'state'), [0, 1, 1, 1, 0, 0, 0, 1, 1]);
  assert.equal(full.current[0].y, 1);
  const even = spec('finite-state-machine', { pattern: '11111111', steps: 8 });
  assert.deepEqual(values(even, 'state'), [0, 1, 0, 1, 0, 1, 0, 1, 0]);
  assert.match(full.notes.join(' '), /whole-word acceptance/);
  assert.doesNotMatch(
    Graphs.render('finite-state-machine', { ...defaults('finite-state-machine'), steps: 8 }),
    /data-drag-param=/
  );
});

test('nested cable quantifiers change at the exact inclusive 3 m and 7 m cuts', () => {
  for (const [reach, allSome, someAll] of [
    [2.999, 0, 0],
    [3, 1, 0],
    [6.999, 1, 0],
    [7, 1, 1]
  ]) {
    const graph = spec('quantifier-scope', { reach });
    assert.equal(sample(graph, 'allSomeTruth', reach), allSome);
    assert.equal(sample(graph, 'someAllTruth', reach), someAll);
    assert.equal(graph.current[0].x, reach);
    assert.equal(graph.current[0].y, allSome);
  }
  const a = spec('quantifier-scope', { reach: 3, desk: 2 });
  const b = spec('quantifier-scope', { reach: 3, desk: 12 });
  assert.deepEqual(a.series, b.series, 'The free probe cannot alter either bound formula.');
  const selected = spec('quantifier-scope', { reach: 3, order: 'some-all' });
  assert.equal(selected.series[0].id, 'someAllTruth');
  assert.equal(selected.current[0].y, 0);
  assert.ok(selected.series.every(item => item.dots === true));
});

test('relation counts use all 36 ordered pairs and retain equality at each threshold', () => {
  for (const [threshold, expected] of [
    [0, 36],
    [4, 36],
    [4.5, 35],
    [18, 10],
    [24, 1],
    [24.0001, 0],
    [26, 0]
  ]) {
    const graph = spec('relation', { threshold });
    assert.equal(sample(graph, 'pairs', threshold), expected);
    assert.equal(graph.current[0].y, expected);
  }
  assert.equal(spec('relation').series[0].dots, true, 'No line invents a count between jumps.');
  assert.equal(spec('relation').x.unit, 'cm');
  assert.equal(spec('relation').y.unit, 'ordered-pairs');
});

test('Boolean graph coordinates cover all four stable assignments without invented input bindings', () => {
  const expected = {
    and: [0, 0, 0, 1],
    or: [0, 1, 1, 1],
    implies: [1, 1, 0, 1],
    iff: [1, 0, 0, 1],
    not: [1, 1, 0, 0]
  };
  for (const [operation, truth] of Object.entries(expected)) {
    assert.deepEqual(values(spec('logical-connectives', { operation }), 'output'), truth);
  }
  for (const id of ['equivalence', 'inference', 'logical-connectives']) {
    const graph = spec(id, { length: 6, width: 4 });
    assert.equal(graph.x.key, '');
    assert.match(graph.x.label, /0=FF, 1=FT, 2=TF, 3=TT/);
    assert.equal(graph.current[0].x, 3);
    assert.ok(graph.series.every(item => item.dots === true));
    assert.doesNotMatch(
      Graphs.render(id, { ...defaults(id), length: 6, width: 4 }),
      /data-drag-param=/
    );
    assert.equal(spec(id, { length: 5.999, width: 4 }).current[0].x, 1);
  }
});

test('equivalence and inference expose all counterexample assignments, not just the selected panel', () => {
  const demorgan = spec('equivalence');
  assert.deepEqual(values(demorgan, 'leftTruth'), [1, 1, 1, 0]);
  assert.deepEqual(values(demorgan, 'rightTruth'), [1, 1, 1, 0]);
  const lookalike = spec('equivalence', { comparison: 'lookalike', length: 9, width: 5 });
  assert.deepEqual(values(lookalike, 'rightTruth'), [1, 0, 0, 0]);
  assert.equal(
    lookalike.current[0].y,
    lookalike.current[1].y,
    'This selected assignment matches even though the whole tables differ.'
  );
  assert.match(lookalike.notes.join(' '), /every one of these four assignments/);
  assert.deepEqual(
    values(spec('inference', { argument: 'affirming-consequent' }), 'counterexample'),
    [0, 1, 0, 0]
  );
  assert.deepEqual(
    values(spec('inference', { argument: 'modus-ponens' }), 'counterexample'),
    [0, 0, 0, 0]
  );
  assert.deepEqual(
    values(spec('inference', { argument: 'modus-tollens' }), 'counterexample'),
    [0, 0, 0, 0]
  );
});

test('strip quantifiers include 2 cm and 12 cm exactly while excluding greater requirements', () => {
  for (const [threshold, all, some] of [
    [2, 1, 1],
    [2.0001, 0, 1],
    [12, 0, 1],
    [12.0001, 0, 0]
  ]) {
    const graph = spec('quantifier', { threshold });
    assert.equal(sample(graph, 'allTruth', threshold), all);
    assert.equal(sample(graph, 'someTruth', threshold), some);
  }
  const some = spec('quantifier', { mode: 'some', threshold: 8 });
  assert.equal(some.series[0].id, 'someTruth');
  assert.equal(some.current[0].y, 1);
  assert.match(some.notes.join(' '), /exactly the six declared strips/);
});

test('a Hamming syndrome is an address at whole bit positions, independent of the data word', () => {
  const graph = spec('hamming-code');
  assert.deepEqual(
    graph.series[0].points,
    Array.from({ length: 8 }, (_, x) => ({ x, y: x }))
  );
  assert.equal(graph.current[0].x, 3);
  assert.equal(graph.current[0].y, 3);
  assert.deepEqual(
    spec('hamming-code', { dataWord: 0 }).series,
    spec('hamming-code', { dataWord: 15 }).series
  );
  assert.equal(graph.current[0].draggable, false);
  assert.match(graph.notes.join(' '), /zero-or-one-bit error only/);
});

test('duel action alternatives share A-win probabilities even when the mover is B', () => {
  const a = spec('sponge-duel');
  near(sample(a, 'throwValue', 12), 1 / 3);
  near(sample(a, 'stepValue', 12), 5 / 9);
  near(sample(a, 'moveValue', 12), 5 / 9);
  near(a.current[0].y, 5 / 9);
  assert.equal(a.current[0].x, 12);
  const b = spec('sponge-duel', { first: 'b' });
  near(sample(b, 'throwValue', 12), 3 / 4);
  near(sample(b, 'stepValue', 12), 6 / 11);
  near(sample(b, 'moveValue', 12), 6 / 11);
  near(b.current[0].y, 6 / 11);
  assert.equal(sample(b, 'stepValue', 0), null);
  assert.equal(sample(b, 'moveValue', 0), 0);
  assert.equal(
    a.x.key,
    '',
    'Decision gap derives from start/cursor and is not an independent slider.'
  );
  assert.equal(a.y.label, b.y.label);
  assert.ok(b.series.every(item => item.label.startsWith('B ')));
  assert.doesNotMatch(Graphs.render('sponge-duel', defaults('sponge-duel')), /data-drag-param=/);
  const terminal = { start: 12, cursor: 3, shot: 'd10' };
  assert.deepEqual(
    spec('sponge-duel', { ...terminal, seed: 7 }).series,
    spec('sponge-duel', { ...terminal, seed: 99 }).series,
    'Seeded outcomes do not replace decision probabilities.'
  );
});

test('mixed strategy lines are exact expectations against B mixtures, with A mixture held fixed', () => {
  const graph = spec('mixed-strategies');
  assert.equal(
    graph.x.key,
    'q',
    'The horizontal variable is q, as in the original strategic Graph.'
  );
  assert.deepEqual(values(graph, 'aLeft'), [2, 0]);
  assert.deepEqual(values(graph, 'aRight'), [0, 1]);
  assert.deepEqual(values(graph, 'output'), [1.3, 0.35]);
  near(graph.current[0].y, 0.9675);
  assert.equal(graph.current[0].x, 0.35);
  for (const item of graph.series) assert.equal(item.dots, false);
  const q = 2 / 3;
  near(spec('mixed-strategies', { q }).current[0].y, 2 / 3);
  assert.equal(graph.current[0].draggable, true);
  assert.match(graph.notes.join(' '), /not evidence of a Nash equilibrium/);
});

test('repeated games reveal only completed rounds and preserve discounted cumulative totals', () => {
  const graph = spec('repeated-games', {
    strategyA: 'cooperate',
    strategyB: 'cooperate',
    rounds: 3,
    discount: 0.5,
    mistakeAt: 0
  });
  assert.deepEqual(graph.series[0].points, [
    { x: 1, y: 3 },
    { x: 2, y: 4.5 },
    { x: 3, y: 5.25 }
  ]);
  assert.deepEqual(graph.series[0].points, graph.series[1].points);
  assert.equal(graph.current[0].y, 5.25);
  assert.ok(graph.series.every(item => item.dots === true));
  assert.equal(graph.x.max, 24);
  const finitePrefix = spec('repeated-games');
  const a = [3, 3, 5, 0, 5, 0, 5, 0].reduce((sum, payoff, index) => sum + payoff * 0.9 ** index, 0);
  const b = [3, 3, 0, 5, 0, 5, 0, 5].reduce((sum, payoff, index) => sum + payoff * 0.9 ** index, 0);
  near(finitePrefix.current[0].y, a);
  near(finitePrefix.current[1].y, b);
  assert.equal(finitePrefix.series[0].points.length, 8);
  const maximum = spec('repeated-games', {
    strategyA: 'defect',
    strategyB: 'cooperate',
    rounds: 24,
    discount: 0.95,
    mistakeAt: 0
  });
  near(maximum.current[0].y, (5 * (1 - 0.95 ** 24)) / (1 - 0.95));
  assert.ok(maximum.current[0].y < maximum.y.max);
});

test('fixed declared scales share projections for differing complete states and both pins without mutation', () => {
  const patches = {
    'finite-state-machine': { steps: 8, pattern: '11111111' },
    'quantifier-scope': { reach: 7, order: 'some-all' },
    relation: { threshold: 24 },
    equivalence: { comparison: 'lookalike' },
    inference: { argument: 'affirming-consequent' },
    'logical-connectives': { operation: 'not' },
    quantifier: { threshold: 12, mode: 'some' },
    'hamming-code': { flippedBit: 7, dataWord: 15 },
    'sponge-duel': { first: 'b', rA: 1 },
    'mixed-strategies': { p: 0.2, q: 0.8, left: 4, right: 0.5 },
    'repeated-games': { strategyA: 'defect', rounds: 24, mistakeAt: 0 }
  };
  for (const id of ids) {
    const a = freeze(defaults(id)),
      b = freeze({ ...a, ...patches[id] }),
      peers = freeze([a, b]);
    const before = copy(peers);
    const left = Graphs.describe(id, a, { baseline: b, graphPeers: peers });
    const right = Graphs.describe(id, b, { baseline: a, graphPeers: [...peers].reverse() });
    finite(left);
    finite(right);
    assert.deepEqual(left.x, right.x, id);
    assert.deepEqual(left.y, right.y, id);
    const declaration = graph => ({
      module_id: id,
      view: 'graph',
      axes: Plot.axesDescriptor(graph)
    });
    assert.equal(
      Overlay.compatible({ active: declaration(left), peer: declaration(right) }).available,
      true,
      id
    );
    assert.ok(
      left.series.some(item => item.id.startsWith('pinned-')),
      id
    );
    assert.ok(
      left.current.filter(item => item.label.startsWith('Pinned ')).every(item => !item.draggable),
      id
    );
    assert.deepEqual(peers, before, id);
  }
});

test('malformed and incomplete pins cannot become default comparisons', () => {
  let reads = 0;
  const accessor = { threshold: 8 };
  Object.defineProperty(accessor, 'mode', {
    enumerable: true,
    get() {
      reads++;
      return 'all';
    }
  });
  for (const baseline of [{}, { mode: 'all' }, accessor, { threshold: Infinity, mode: 'all' }]) {
    const graph = spec('quantifier', {}, { baseline, graphPeers: [baseline] });
    assert.ok(graph.series.every(item => !item.id.startsWith('pinned-')));
    assert.deepEqual(graph.x, spec('quantifier').x);
    assert.deepEqual(graph.y, spec('quantifier').y);
  }
  assert.equal(reads, 0);
});

test('valid single-control boundary and option states remain finite on declared graph axes', () => {
  let checked = 0;
  for (const id of ids)
    for (const field of Providers.controls(id)) {
      for (const value of field.type === 'select'
        ? field.options.map(option => option.value)
        : [field.min, field.max]) {
        const parameters = { ...defaults(id), [field.key]: value };
        if (!Models.validateParams(id, parameters).valid) continue;
        finite(Graphs.describe(id, parameters));
        checked++;
      }
    }
  assert.ok(
    checked >= 65,
    'At least 65 meaningful declared single-control boundaries/options were checked.'
  );
});

test('discrete graph tick labels never introduce fractional state or truth codes', () => {
  for (const id of [
    'finite-state-machine',
    'equivalence',
    'inference',
    'logical-connectives',
    'hamming-code',
    'repeated-games'
  ]) {
    for (const compact of [false, true]) {
      const html = Graphs.render(id, Models.defaults(id), { compact, id: 'ticks-' + id });
      const values = [...html.matchAll(/data-axis-value="([^"]+)"/g)].map(m => Number(m[1]));
      assert.ok(values.length >= 4, id);
      assert.ok(values.every(Number.isInteger), id + ' contains a fictional fractional case');
    }
  }
});
