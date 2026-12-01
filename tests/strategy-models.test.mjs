import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  M = require('../src/strategic-games.js');
const fixtures = JSON.parse(
  fs.readFileSync(new URL('../content/planning/strategy-math-cases.json', import.meta.url), 'utf8')
).cases;
const mixed = change => ({ ...M.defaults('mixed-strategies'), ...change });
const repeated = change => ({ ...M.defaults('repeated-games'), ...change });
const near = (actual, expected, message = '') =>
  assert.ok(
    Math.abs(actual - expected) <= 2e-12 * Math.max(1, Math.abs(expected)),
    `${message}: ${actual} versus ${expected}`
  );
function oracle(requests) {
  const result = spawnSync(
    'python',
    [
      '-c',
      'import sys,json;sys.path.insert(0,"tools");from strategy_reference import compute;print(json.dumps([compute(row["model"],row["input"]) for row in json.load(sys.stdin)]))'
    ],
    {
      input: JSON.stringify(requests),
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024
    }
  );
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}
const mixedNumbers = [
  'output',
  'expectedA',
  'expectedB',
  'wLL',
  'wLR',
  'wRL',
  'wRR',
  'cLL',
  'cLR',
  'cRL',
  'cRR',
  'aLeft',
  'aRight',
  'bLeft',
  'bRight',
  'equilibriumP',
  'equilibriumQ',
  'gameValue',
  'worstCase',
  'regretA',
  'regretB',
  'dualityGap'
];
const repeatedNumbers = [
  'output',
  'discountedA',
  'discountedB',
  'rawA',
  'rawB',
  'cooperationA',
  'cooperationB',
  'weightSum',
  'lastPayoffA',
  'lastPayoffB',
  'lastWeight',
  'lastWeightedA',
  'lastWeightedB'
];

test('48 full-key canonical fixtures agree with separately enumerated Fraction references', () => {
  assert.equal(fixtures.length, 48);
  const expected = oracle(fixtures);
  for (const id of M.ids) {
    const subset = fixtures.filter(row => row.model === id);
    assert.equal(subset.length, 24);
    assert.equal(subset.filter(row => row.status === 'valid').length, 18);
    assert.equal(subset.filter(row => row.pedagogical).length, 5);
  }
  fixtures.forEach((fixture, index) => {
    assert.deepEqual(
      Object.keys(fixture.input).sort(),
      Object.keys(M.defaults(fixture.model)).sort(),
      fixture.name
    );
    const actual = M.evaluate(fixture.model, fixture.input),
      reference = expected[index];
    assert.equal(actual.status, fixture.status, fixture.name);
    assert.equal(reference.status, fixture.status, fixture.name);
    if (!actual.valid) {
      assert.equal(actual.output, null);
      return;
    }
    for (const [key, value] of Object.entries(fixture)) {
      if (['model', 'name', 'input', 'pedagogical', 'status'].includes(key)) continue;
      assert.deepEqual(reference[key], value, `${fixture.name}/${key}`);
    }
    for (const key of fixture.model === 'mixed-strategies' ? mixedNumbers : repeatedNumbers)
      near(actual[key], reference[key], `${fixture.name}/${key}`);
  });
});

test('mixed outcome areas, reward contributions and exploitability match independent enumeration across boundaries', () => {
  const requests = [];
  for (const p of [0, 0.000001, 0.25, 0.65, 1])
    for (const q of [0, 0.2, 0.5, 0.999999, 1])
      for (const [left, right] of [
        [0.5, 4],
        [4, 0.5],
        [1, 1],
        [2.25, 1.75]
      ])
        requests.push({ model: 'mixed-strategies', input: mixed({ p, q, left, right }) });
  const refs = oracle(requests);
  requests.forEach(({ input }, index) => {
    const actual = M.evaluate('mixed-strategies', input),
      expected = refs[index];
    for (const key of mixedNumbers) near(actual[key], expected[key], key);
    near(actual.wLL + actual.wLR + actual.wRL + actual.wRR, 1, 'whole joint distribution');
    near(actual.cLL + actual.cLR + actual.cRL + actual.cRR, actual.output, 'weighted outcomes');
    assert.ok(actual.output >= 0 && actual.output <= Math.max(input.left, input.right));
    assert.ok(actual.regretA >= 0 && actual.regretB >= 0 && actual.dualityGap >= 0);
    near(actual.regretA, Math.max(actual.aLeft, actual.aRight) - actual.output);
    near(actual.regretB, actual.output - Math.min(actual.bLeft, actual.bRight));
    near(actual.expectedB, -actual.output, 'zero sum refers to scores');
  });
});

test('unequal rewards shift the equilibrium and indifference is about the opponent mixture', () => {
  for (const [left, right] of [
    [0.5, 4],
    [1, 1],
    [2, 1],
    [3, 1],
    [4, 0.5]
  ]) {
    const equilibrium = M.evaluate(
      'mixed-strategies',
      mixed({ left, right, p: right / (left + right), q: left / (left + right) })
    );
    near(equilibrium.aLeft, equilibrium.aRight);
    near(equilibrium.bLeft, equilibrium.bRight);
    near(equilibrium.output, equilibrium.gameValue);
    near(equilibrium.worstCase, equilibrium.gameValue);
    assert.equal(equilibrium.atEquilibrium, true);
    assert.equal(equilibrium.bestResponseA, 'approximately indifferent');
    assert.equal(equilibrium.bestResponseB, 'approximately indifferent');
    for (const q of [0, 0.15, 0.5, 0.8, 1]) {
      const ownGuarantee = M.evaluate(
        'mixed-strategies',
        mixed({ left, right, p: equilibrium.equilibriumP, q })
      );
      near(
        ownGuarantee.output,
        equilibrium.gameValue,
        'equilibrium A mix guarantees the same score'
      );
    }
    for (const p of [0, 0.15, 0.5, 0.8, 1]) {
      const otherGuarantee = M.evaluate(
        'mixed-strategies',
        mixed({ left, right, p, q: equilibrium.equilibriumQ })
      );
      near(otherGuarantee.output, equilibrium.gameValue, 'equilibrium B mix caps the same score');
      assert.ok(otherGuarantee.worstCase <= equilibrium.gameValue + 1e-12);
    }
  }
});

test('pure choices are exploitable, expected points are not a probability, and the tie flag never rounds the score', () => {
  const blocked = M.evaluate('mixed-strategies', mixed({ p: 1, q: 1 }));
  assert.equal(blocked.output, 0);
  assert.equal(blocked.bestResponseA, 'right');
  assert.equal(blocked.bestResponseB, 'left');
  const scoring = M.evaluate('mixed-strategies', mixed({ p: 1, q: 0, left: 4 }));
  assert.equal(scoring.output, 4);
  assert.equal(scoring.wLR, 1);
  assert.equal(scoring.cLR, 4);
  assert.equal(scoring.bestResponseB, 'left');
  const nearTie = M.evaluate(
    'mixed-strategies',
    mixed({ p: 0.5, q: 0.5 + Number.EPSILON, left: 1, right: 1 })
  );
  assert.equal(nearTie.bestResponseA, 'approximately indifferent');
  assert.notEqual(
    nearTie.aLeft,
    nearTie.aRight,
    'A diagnostic flag does not replace either underlying value.'
  );
  assert.equal(M.evaluate('mixed-strategies', mixed({ p: 0 })).worstCase, 0);
  assert.equal(M.evaluate('mixed-strategies', mixed({ p: 1 })).worstCase, 0);
});

test('simultaneous tit for tat and opponent-triggered grim use previous actual actions', () => {
  const tft = M.evaluate('repeated-games', repeated());
  assert.deepEqual(
    tft.history.map(row => row.actionA + row.actionB),
    ['CC', 'CC', 'DC', 'CD', 'DC', 'CD', 'DC', 'CD']
  );
  assert.deepEqual(
    tft.history.map(row => [row.payoffA, row.payoffB]),
    [
      [3, 3],
      [3, 3],
      [5, 0],
      [0, 5],
      [5, 0],
      [0, 5],
      [5, 0],
      [0, 5]
    ]
  );
  assert.equal(tft.history[2].intendedA, 'C');
  assert.equal(tft.history[2].actionA, 'D');
  assert.equal(tft.history[2].intendedB, 'C', 'B cannot see A’s present flip before choosing.');
  const grim = M.evaluate(
    'repeated-games',
    repeated({ strategyA: 'grim-trigger', strategyB: 'grim-trigger' })
  );
  assert.deepEqual(
    grim.history.map(row => row.actionA + row.actionB),
    ['CC', 'CC', 'DC', 'CD', 'DD', 'DD', 'DD', 'DD']
  );
  const ownFlip = M.evaluate(
    'repeated-games',
    repeated({ strategyA: 'grim-trigger', strategyB: 'cooperate', mistakeAt: 1, rounds: 4 })
  );
  assert.deepEqual(
    ownFlip.history.map(row => row.actionA + row.actionB),
    ['DC', 'CC', 'CC', 'CC'],
    'The declared variant is triggered by the opponent, not by one’s own flip.'
  );
  const opening = M.evaluate(
    'repeated-games',
    repeated({ strategyA: 'defect', mistakeAt: 0, rounds: 3 })
  );
  assert.deepEqual(
    opening.history.map(row => row.actionA + row.actionB),
    ['DC', 'DD', 'DD']
  );
});

test('all response-rule pairs and disturbance boundaries match independent synchronous prefix traces', () => {
  const rules = ['cooperate', 'defect', 'tit-for-tat', 'grim-trigger'],
    requests = [];
  for (const strategyA of rules)
    for (const strategyB of rules)
      for (const rounds of [1, 2, 24])
        for (const discount of [0, 0.3, 0.95])
          for (const mistakeAt of [0, 1, 2, 24])
            requests.push({
              model: 'repeated-games',
              input: repeated({ strategyA, strategyB, rounds, discount, mistakeAt })
            });
  const refs = oracle(requests);
  requests.forEach(({ input }, index) => {
    const actual = M.evaluate('repeated-games', input),
      expected = refs[index];
    for (const key of repeatedNumbers) near(actual[key], expected[key], key);
    assert.equal(actual.history.length, input.rounds);
    assert.equal(actual.lastActionA, expected.lastActionA);
    assert.equal(actual.lastActionB, expected.lastActionB);
    actual.history.forEach((row, turn) => {
      for (const key of [
        'round',
        'intendedA',
        'intendedB',
        'actionA',
        'actionB',
        'payoffA',
        'payoffB',
        'mistake'
      ])
        assert.equal(row[key], expected.history[turn][key], key);
      for (const key of ['weight', 'weightedA', 'weightedB', 'totalA', 'totalB'])
        near(row[key], expected.history[turn][key], key);
    });
    assert.ok(actual.output >= 0 && actual.output < 80);
    assert.ok(actual.discountedB >= 0 && actual.discountedB < 80);
  });
});

test('revealing a prefix never exposes future actions or lets a future disturbance alter its score', () => {
  const full = M.evaluate('repeated-games', repeated({ rounds: 24 }));
  for (let rounds = 1; rounds <= 24; rounds++) {
    const prefix = M.evaluate('repeated-games', repeated({ rounds }));
    assert.deepEqual(prefix.history, full.history.slice(0, rounds));
    assert.equal(prefix.output, prefix.history[rounds - 1].totalA);
    assert.equal(prefix.lastWeight, prefix.history[rounds - 1].weight);
    assert.equal(prefix.lastWeightedA, prefix.history[rounds - 1].weightedA);
    const peaceful = M.evaluate('repeated-games', repeated({ rounds, mistakeAt: 0 }));
    if (rounds < 24) {
      const futureFlip = M.evaluate('repeated-games', repeated({ rounds, mistakeAt: 24 }));
      assert.deepEqual(futureFlip.history, peaceful.history);
      assert.equal(futureFlip.output, peaceful.output);
    }
  }
});

test('discount weights finite accumulated payoffs, including the first-round-only zero boundary', () => {
  const zero = M.evaluate('repeated-games', repeated({ rounds: 24, discount: 0, mistakeAt: 1 }));
  assert.equal(zero.output, 5);
  assert.equal(zero.discountedB, 0);
  assert.equal(zero.weightSum, 1);
  assert.deepEqual(
    zero.history.map(row => row.weight),
    [1, ...Array(23).fill(0)]
  );
  let previous = -1;
  for (const discount of [0, 0.1, 0.5, 0.9, 0.95]) {
    const cooperative = M.evaluate(
      'repeated-games',
      repeated({
        strategyA: 'cooperate',
        strategyB: 'cooperate',
        mistakeAt: 0,
        rounds: 24,
        discount
      })
    );
    const geometric = (3 * (1 - discount ** 24)) / (1 - discount);
    near(cooperative.output, geometric, 'independent geometric sum');
    assert.ok(cooperative.output >= previous);
    previous = cooperative.output;
    assert.equal(cooperative.rawA, 72);
    assert.equal(cooperative.cooperationA, 1);
    assert.equal(cooperative.cooperationB, 1);
  }
});

test('validation rejects undeclared or executable data without coercion or mutating callers', () => {
  for (const id of M.ids) {
    const original = M.defaults(id),
      snapshot = JSON.stringify(original);
    const invalid = M.validateParams(id, { ...original, extra: 1 });
    assert.equal(invalid.valid, false);
    assert.equal(M.evaluate(id, null).valid, false);
    assert.equal(M.validateParams(id, { ...original, [Symbol('hidden')]: 1 }).valid, false);
    let calls = 0;
    const hostile = { ...original },
      key = Object.keys(original)[0];
    Object.defineProperty(hostile, key, {
      enumerable: true,
      get() {
        calls++;
        throw Error('getter invoked');
      }
    });
    assert.equal(M.validateParams(id, hostile).valid, false);
    assert.equal(calls, 0);
    assert.equal(M.evaluate(id, { ...original, [key]: Infinity }).valid, false);
    assert.equal(M.evaluate(id, { ...original, [key]: NaN }).valid, false);
    assert.equal(M.evaluate(id, { ...original, [key]: true }).valid, false);
    assert.equal(JSON.stringify(original), snapshot);
    assert.deepEqual(M.validateParams(id, {}).parameters, original);
  }
});

test('continuous choices and discount stay separate from categorical strategies and whole rounds', () => {
  assert.equal(
    M.canInterpolate('mixed-strategies', mixed(), mixed({ p: 0.13, q: 0.79, left: 0.5 })),
    true
  );
  assert.equal(M.canInterpolate('repeated-games', repeated(), repeated({ discount: 0.1 })), true);
  for (const change of [
    { strategyA: 'defect' },
    { strategyB: 'grim-trigger' },
    { rounds: 9 },
    { mistakeAt: 0 }
  ])
    assert.equal(M.canInterpolate('repeated-games', repeated(), repeated(change)), false);
  for (const rounds of [1, 2, 12, 24])
    assert.equal(
      M.curveValue('repeated-games', repeated(), rounds),
      M.evaluate('repeated-games', repeated({ rounds })).output
    );
  assert.equal(M.curveValue('repeated-games', repeated(), 1.5), null);
  assert.equal(M.controls('repeated-games').find(field => field.key === 'rounds').discrete, true);
  assert.equal(
    M.controls('repeated-games').find(field => field.key === 'mistakeAt').discrete,
    true
  );
  assert.equal(M.specs('repeated-games').y.max, 80);
});

test('provider metadata and result trees stay independent and immutable without clocks, entropy or document access', () => {
  const source = fs.readFileSync(new URL('../src/strategic-games.js', import.meta.url), 'utf8');
  const no = () => {
      throw Error('forbidden external effect');
    },
    safeMath = Object.create(Math);
  safeMath.random = no;
  const sandbox = {
    Math: safeMath,
    setTimeout: no,
    setInterval: no,
    requestAnimationFrame: no,
    Date: no
  };
  Object.defineProperty(sandbox, 'document', { get: no });
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox);
  for (const id of M.ids) {
    const parameters = M.defaults(id),
      first = M.evaluate(id, parameters);
    assert.equal(
      JSON.stringify(sandbox.AtlasStrategicGames.evaluate(id, parameters)),
      JSON.stringify(first)
    );
    assert.equal(JSON.stringify(M.evaluate(id, parameters)), JSON.stringify(first));
    assert.ok(Object.isFrozen(first));
    const a = M.controls(id),
      b = M.controls(id);
    a[0].label = 'caller edit';
    assert.notEqual(a[0].label, b[0].label);
    const defaults = M.defaults(id);
    defaults[Object.keys(defaults)[0]] = 'caller edit';
    assert.deepEqual(M.defaults(id), parameters);
    assert.ok(Object.isFrozen(M.specs(id)));
  }
  assert.equal(M.has('missing-game'), false);
  assert.throws(() => M.defaults('missing-game'), /Unknown/);
  assert.equal(M.evaluate('missing-game', {}).valid, false);
});
