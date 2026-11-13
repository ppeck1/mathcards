import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Host = require('../src/playground.js');
const Duel = require('../src/sponge-duel.js');
const module = {
  ...Duel.specs('sponge-duel'),
  controls: Duel.controls('sponge-duel'),
  validateParams: p => Duel.validateParams('sponge-duel', p)
};

test('recorded duels narrow the shared replay to their actual final event without rerolling', () => {
  let p = Duel.defaults('sponge-duel');
  p = Duel.action(p, 'throw');
  const before = JSON.stringify(p),
    last = Duel.evaluate('sponge-duel', p);
  const path = Host.resolveReplay(module, p, {
    key: 'cursor',
    from: 0,
    to: last.recordedEnd,
    mode: 'once'
  });
  assert.deepEqual(path, { key: 'cursor', from: 0, to: 1, mode: 'once' });
  assert.equal(
    Host.resolveReplay(module, p),
    null,
    'The installed maximum must not overrun this recorded round.'
  );
  for (let cursor = path.from; cursor <= path.to; cursor++) {
    const r = Duel.evaluate('sponge-duel', { ...p, cursor });
    assert.equal(r.valid, true);
    assert.equal(r.terminal, cursor === path.to);
    if (r.terminal) {
      assert.equal(r.winner, last.winner);
      assert.equal(r.draw, last.draw);
    } else assert.equal(r.draw, null);
  }
  assert.equal(JSON.stringify(p), before);
});

test('replay requests cannot change a declared parameter, escape its range or invoke accessors', () => {
  const p = Duel.action(Duel.defaults('sponge-duel'), 'throw');
  for (const bad of [
    { key: 'seed', from: 1, to: 2, mode: 'once' },
    { key: 'cursor', from: 0, to: 14, mode: 'once' },
    { key: 'cursor', from: -1, to: 1, mode: 'once' },
    { key: 'cursor', from: 1, to: 0, mode: 'once' },
    { key: 'cursor', from: 0, to: 1, mode: 'free' },
    { key: 'cursor', from: 0, to: 1, mode: 'once', other: 1 },
    { key: 'cursor', from: 0, to: NaN, mode: 'once' },
    { key: 'cursor', from: 0, to: 1.5, mode: 'once' }
  ])
    assert.equal(Host.resolveReplay(module, p, bad), null);
  let calls = 0;
  const hostile = { key: 'cursor', from: 0, to: 1, mode: 'once' };
  Object.defineProperty(hostile, 'to', {
    enumerable: true,
    get() {
      calls++;
      return 1;
    }
  });
  assert.equal(Host.resolveReplay(module, p, hostile), null);
  assert.equal(calls, 0);
});

test('tools without a narrowing request retain their existing declared replay', () => {
  const legacy = {
    replay: { key: 'generation', from: 0, to: 36, mode: 'once' },
    controls: [{ key: 'generation', type: 'number' }],
    validateParams: p => ({
      valid: Number.isInteger(p.generation) && p.generation >= 0 && p.generation <= 48,
      parameters: { ...p }
    })
  };
  assert.deepEqual(Host.resolveReplay(legacy, { generation: 20 }), legacy.replay);
});
