import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const M = require('../src/sponge-duel.js');

test('both duel representations compare the same fixed A probability against a genuine independent pin', () => {
  const p = M.defaults('sponge-duel'),
    baseline = { ...p, rA: 10, first: 'b' };
  const a = M.evaluate('sponge-duel', p),
    b = M.evaluate('sponge-duel', baseline);
  for (const view of ['geometry', 'graph']) {
    const html = M.render('sponge-duel', p, {
      id: 'duel-pin-' + view,
      view,
      compact: true,
      baseline
    });
    assert.match(
      html,
      new RegExp(
        'data-quantity="baselineOutput" data-value="' + String(b.aWin).replace(/\./g, '\\.') + '"'
      )
    );
    assert.ok(html.includes('data-quantity="output" data-value="' + a.output + '"'));
    assert.match(html, /Pinned A:/);
    assert.doesNotMatch(html, /NaN|Infinity/);
  }
  assert.equal(p.first, 'a');
  assert.equal(baseline.first, 'b');
});

test('hidden arena odds change presentation only and the analytical graph has a complete data table', () => {
  const p = M.defaults('sponge-duel'),
    before = M.evaluate('sponge-duel', p);
  const hidden = M.render('sponge-duel', p, {
    id: 'hidden',
    compact: true,
    duel: { showOdds: false }
  });
  assert.match(hidden, /Odds hidden/);
  assert.ok(!hidden.includes('data-quantity="throwValue"'));
  const graph = M.render('sponge-duel', p, {
    id: 'graph',
    view: 'graph',
    compact: true,
    duel: { showOdds: false }
  });
  assert.match(graph, /Read the backward-induction table/);
  assert.match(graph, /<details class="duel-decision-data" data-preserve-open>/);
  assert.equal((graph.match(/<th scope="row">/g) || []).length, 13);
  assert.match(graph, /alternative decision states, not a history/);
  assert.deepEqual(M.evaluate('sponge-duel', p), before);
});
