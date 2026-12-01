import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  M = require('../src/sponge-duel.js'),
  slug = 'sponge-duel';
const fixtures = JSON.parse(
  fs.readFileSync(new URL('../content/planning/duel-math-cases.json', import.meta.url), 'utf8')
).cases;
const p = change => ({ ...M.defaults(slug), ...change });
const near = (a, b) => assert.ok(Math.abs(a - b) < 2e-15, `${a} versus ${b}`);
function reference(inputs) {
  const child = spawnSync(
    'python',
    [
      '-c',
      'import sys,json;sys.path.insert(0,"tools");from duel_reference import compute;print(json.dumps([compute("sponge-duel",p) for p in json.load(sys.stdin)]))'
    ],
    { input: JSON.stringify(inputs), encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }
  );
  assert.equal(child.status, 0, child.stderr);
  return JSON.parse(child.stdout);
}

test('full-key source fixtures and a parameter sweep agree with independent global-A Fraction minimax', () => {
  assert.ok(fixtures.length >= 30);
  const keys = Object.keys(M.defaults(slug)).sort();
  for (const f of fixtures) assert.deepEqual(Object.keys(f.input).sort(), keys, f.name);
  const inputs = fixtures.map(f => f.input);
  for (const rA of [1, 1.5, 6, 12])
    for (const rB of [1, 2.25, 4, 12])
      for (const start of [0, 1, 3, 7, 12])
        for (const first of ['a', 'b']) inputs.push(p({ rA, rB, start, first }));
  const refs = reference(inputs);
  inputs.forEach((input, i) => {
    const actual = M.evaluate(slug, input),
      expected = refs[i];
    assert.equal(actual.status, expected.status, JSON.stringify(input));
    if (!actual.valid) return;
    for (const key of ['output', 'aWin', 'bWin', 'pA', 'pB', 'throwValue', 'moveValue'])
      near(actual[key], expected[key]);
    if (expected.stepValue === null) assert.equal(actual.stepValue, null);
    else near(actual.stepValue, expected.stepValue);
    for (const key of [
      'turn',
      'gap',
      'stepsTaken',
      'aPosition',
      'bPosition',
      'throwCursor',
      'recordedEnd',
      'terminal',
      'canStep',
      'canThrow',
      'bestAction',
      'bothOptimal',
      'aWinFraction',
      'bWinFraction',
      'throwFraction',
      'stepFraction',
      'moveFraction',
      'winner',
      'hit',
      'draw',
      'drawInteger',
      'bestGap',
      'bestThrower'
    ])
      assert.equal(actual[key], expected[key], key + ' ' + JSON.stringify(input));
    for (const actor of ['a', 'b'])
      for (let d = 0; d <= 12; d++) {
        const a = actual.decisionTable[actor][d],
          e = expected.decisionTable[actor][d];
        for (const key of [
          'throwFraction',
          'stepFraction',
          'moveFraction',
          'valueFraction',
          'bestAction',
          'bothOptimal'
        ])
          assert.equal(a[key], e[key], actor + '/' + d + '/' + key);
        near(a.moveValue, e.moveValue);
      }
  });
  fixtures.forEach((f, i) => {
    assert.equal(refs[i].status, f.status, f.name);
    if (f.status === 'valid')
      for (const key of [
        'output',
        'aWinFraction',
        'throwFraction',
        'stepFraction',
        'bestAction',
        'bothOptimal',
        'winner',
        'hit',
        'drawInteger'
      ])
        assert.equal(refs[i][key], f[key], f.name + ' ' + key);
  });
});

test('Step uses the entire optimal continuation rather than the next opponent hit probability', () => {
  const r = M.evaluate(slug, p());
  assert.equal(r.aWinFraction, '5/9');
  assert.equal(r.throwFraction, '1/3');
  assert.equal(r.stepFraction, '5/9');
  assert.equal(r.bestAction, 'step');
  assert.notEqual(r.stepValue, 1 - 4 / 15, 'The opponent need not throw on the next turn.');
  assert.deepEqual(
    r.policyPath.map(v => [v.turn, v.gap, v.action]),
    [
      ['a', 12, 'step'],
      ['b', 11, 'step'],
      ['a', 10, 'step'],
      ['b', 9, 'step'],
      ['a', 8, 'step'],
      ['b', 7, 'step'],
      ['a', 6, 'step'],
      ['b', 5, 'throw']
    ]
  );
});

test('fractional exact ties and immediately adjacent decimal inputs choose without an epsilon', () => {
  const setup = p({ rA: 1.5, rB: 4, start: 3 }),
    tie = M.evaluate(slug, setup);
  assert.equal(tie.bothOptimal, true);
  assert.equal(tie.throwFraction, '1/3');
  assert.equal(tie.stepFraction, '1/3');
  assert.equal(tie.bestAction, 'throw');
  assert.equal(M.action(setup, 'best').shot, 'd3');
  const above = M.evaluate(slug, { ...setup, rA: 1.5000000000000002 }),
    below = M.evaluate(slug, { ...setup, rA: 1.4999999999999998 });
  assert.equal(above.bothOptimal, false);
  assert.equal(above.bestAction, 'throw');
  assert.equal(below.bothOptimal, false);
  assert.equal(below.bestAction, 'step');
});

test('turn-relative values are separate states while actual A and B chances complement each other', () => {
  const a = M.evaluate(slug, p({ start: 0, first: 'a' })),
    b = M.evaluate(slug, p({ start: 0, first: 'b' }));
  assert.equal(a.output, 1);
  assert.equal(b.output, 0);
  assert.equal(a.moveValue, 1);
  assert.equal(b.moveValue, 1);
  assert.equal(a.decisionTable.a[0].moveValue, 1);
  assert.equal(a.decisionTable.b[0].moveValue, 1);
  assert.equal(a.stepValue, null);
  assert.equal(a.canStep, false);
  assert.equal(a.canThrow, true);
  for (const f of fixtures.filter(f => f.status === 'valid')) {
    const r = M.evaluate(slug, f.input);
    near(r.aWin + r.bWin, 1);
    near(r.output, r.aWin);
    near(r.moveValue, r.turn === 'a' ? r.aWin : r.bWin);
  }
});

test('the conditional p-plus-q comparison is not a dominance claim against an opponent who waits', () => {
  const r = M.evaluate(slug, p({ rA: 8, rB: 8, start: 3 }));
  assert.ok(r.throwValue + 8 / 10 > 1);
  assert.equal(r.bestAction, 'throw', 'Throw is best against the optimal continuation.');
  assert.ok(
    8 / 9 > r.throwValue,
    'If the opponent waits, waiting then throwing at gap1 improves on throwing at gap3.'
  );
});

test('seeded hit and miss outcomes are reproducible and never replace the counterfactual primary value', () => {
  const hit = M.evaluate(slug, p({ seed: 1, cursor: 1, shot: 'd12' })),
    miss = M.evaluate(slug, p({ seed: 2, cursor: 1, shot: 'd12' }));
  assert.equal(hit.hit, true);
  assert.equal(hit.winner, 'a');
  assert.equal(hit.drawInteger, 920564995);
  assert.equal(miss.hit, false);
  assert.equal(miss.winner, 'b');
  assert.equal(miss.drawInteger, 3024231355);
  assert.equal(hit.aWinFraction, '5/9');
  assert.equal(miss.aWinFraction, '5/9');
  assert.equal(miss.log, miss.roundLog);
  assert.equal(miss.log.at(-1).action, 'cleanup');
  assert.equal(miss.log.at(-1).winProbability, 1);
  assert.match(miss.log.at(-1).text, /no second random throw/);
  assert.deepEqual(M.evaluate(slug, miss.parameters), miss);
  assert.ok(hit.draw >= 0 && hit.draw < 1);
  assert.ok(miss.draw >= 0 && miss.draw < 1);
});

test('recorded replay hides future chance outcomes and trims its log to the revealed prefix', () => {
  for (let cursor = 0; cursor <= 8; cursor++) {
    const r = M.evaluate(slug, p({ shot: 'd5', cursor }));
    assert.equal(r.recordedEnd, 8);
    assert.equal(r.throwCursor, 7);
    assert.equal(r.stepsTaken, Math.min(cursor, 7));
    assert.equal(r.gap, 12 - Math.min(cursor, 7));
    assert.equal(r.bPosition - r.aPosition, r.gap);
    assert.equal(r.terminal, cursor === 8);
    assert.equal(r.canStep, false);
    assert.equal(r.canThrow, false);
    if (cursor < 8) {
      assert.equal(r.winner, null);
      assert.equal(r.draw, null);
      assert.equal(r.hit, null);
      assert.equal(r.log.length, cursor);
      assert.ok(r.log.every(v => v.action === 'step'));
    }
  }
});

test('legal actions produce fresh validated states and immutable one-throw history', () => {
  const initial = p(),
    before = JSON.stringify(initial),
    step = M.action(initial, 'step');
  assert.equal(step.cursor, 1);
  assert.equal(step.shot, 'none');
  assert.equal(JSON.stringify(initial), before);
  const thrown = M.action(step, 'throw');
  assert.equal(thrown.shot, 'd11');
  assert.equal(thrown.cursor, 2);
  assert.equal(M.evaluate(slug, thrown).terminal, true);
  assert.throws(() => M.action(thrown, 'throw'), RangeError);
  assert.throws(() => M.action({ ...thrown, cursor: 0 }, 'step'), RangeError);
  assert.throws(() => M.action(p({ start: 0 }), 'step'), RangeError);
  assert.throws(() => M.action(initial, 'unknown'), RangeError);
  assert.throws(() => M.action(p({ seed: 0 }), 'restart'), RangeError);
  const restart = M.action(thrown, 'restart');
  assert.equal(restart.cursor, 0);
  assert.equal(restart.shot, 'none');
  assert.equal(restart.seed, thrown.seed);
  const next = M.action({ ...thrown, seed: 65535 }, 'new-trial');
  assert.equal(next.seed, 1);
  assert.equal(next.cursor, 0);
  assert.equal(next.shot, 'none');
});

test('best play terminates within the finite distance horizon and contact throws always hit', () => {
  for (const first of ['a', 'b'])
    for (const start of [0, 1, 7, 12]) {
      let state = p({ first, start }),
        moves = 0;
      while (state.shot === 'none') {
        state = M.action(state, 'best');
        moves++;
        assert.ok(moves <= start + 1);
      }
      assert.equal(M.evaluate(slug, state).terminal, true);
    }
  for (const seed of [1, 2, 7, 65535])
    for (const first of ['a', 'b']) {
      const r = M.evaluate(slug, M.action(p({ seed, start: 0, first }), 'throw'));
      assert.equal(r.hit, true);
      assert.equal(r.winner, first);
      assert.equal(r.output, first === 'a' ? 1 : 0);
    }
});

test('validation rejects unsafe states and static/API ownership does not leak mutations', () => {
  for (const bad of [null, [], false, 'state'])
    assert.equal(M.validateParams(slug, bad).valid, false);
  assert.equal(M.validateParams('unknown', {}).valid, false);
  assert.equal(M.validateParams(slug, { extra: 1 }).valid, false);
  for (const value of [NaN, Infinity, -Infinity])
    assert.equal(M.validateParams(slug, p({ rA: value })).valid, false);
  assert.throws(() => M.defaults('unknown'), RangeError);
  assert.throws(() => M.controls('unknown'), RangeError);
  const input = p(),
    before = JSON.stringify(input),
    r = M.evaluate(slug, input);
  assert.equal(JSON.stringify(input), before);
  assert.equal(Object.isFrozen(input), false);
  assert.ok(Object.isFrozen(r) && Object.isFrozen(r.decisionTable.a[0]));
  assert.throws(() => {
    r.decisionTable.a[0].moveValue = 0;
  }, TypeError);
  const controls = M.controls(slug);
  controls.find(c => c.key === 'first').options[0].label = 'changed';
  assert.notEqual(M.controls(slug).find(c => c.key === 'first').options[0].label, 'changed');
  assert.equal(JSON.stringify(r).includes('BigInt'), false);
});

test('only accuracy sweeps interpolate while replay/setup transitions retain discrete state meaning', () => {
  const initial = p();
  const spec = M.specs(slug);
  assert.equal(spec.canInterpolate(initial, initial), true);
  assert.equal(spec.canInterpolate(initial, p({ rA: 6.25 })), true);
  assert.equal(spec.canInterpolate(initial, p({ first: 'b' })), false);
  assert.equal(spec.canInterpolate(initial, p({ shot: 'd12' })), false);
  assert.deepEqual(
    spec.sweeps.map(sweep => sweep.key),
    ['rA', 'rB']
  );
  assert.equal(M.canInterpolate(slug, initial, initial), true);
  assert.equal(M.canInterpolate(slug, initial, p({ rA: 6.25, rB: 4.5 })), true);
  for (const change of [{ start: 11 }, { first: 'b' }, { seed: 8 }, { cursor: 1 }, { shot: 'd12' }])
    assert.equal(M.canInterpolate(slug, initial, p(change)), false);
  assert.equal(M.curveValue(slug, initial, 6), M.evaluate(slug, initial).output);
  assert.equal(M.curveValue(slug, initial, 13), null);
});

test('the classic global delegates rendering without clocks, entropy or browser-side state', () => {
  const calls = [],
    context = vm.createContext({
      AtlasDuelVisuals: {
        render: (...args) => {
          calls.push(args);
          return '<svg data-duel="test"/>';
        }
      }
    });
  const source = fs.readFileSync(new URL('../src/sponge-duel.js', import.meta.url), 'utf8');
  vm.runInContext(source, context);
  const api = context.AtlasSpongeDuel;
  assert.equal(api.evaluate(slug, {}).aWinFraction, '5/9');
  assert.match(api.render(slug, {}, { id: 'owned', view: 'geometry' }), /<svg/);
  assert.equal(calls[0][0], slug);
  assert.equal(calls[0][2].valid, true);
  assert.equal(calls[0][3].id, 'owned');
  assert.doesNotMatch(
    source,
    /Math\.random|\bDate\b|setTimeout|setInterval|requestAnimationFrame|fetch\(/
  );
});
