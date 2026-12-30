import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Index = require('../src/math-index.js');
require('../src/math-index-data.js');
const data = globalThis.AtlasMathIndexData;
const index = Index.hydrate(data);

test('the complete reference renders bounded results and card uses without hidden glyph controls', () => {
  const html = index.markup({ entryId: 'addition' });
  assert.equal((html.match(/data-index-entry="/g) || []).length, 60);
  assert.equal((html.match(/data-index-symbol="/g) || []).length, 0);
  assert.equal((html.match(/href="#card\//g) || []).length, 12);
  assert.match(html, /data-index-entry-page=/);
  assert.match(html, /data-index-use-page=/);
  assert.match(html, /data-index-symbol-container><\/div>/);
  assert.ok(index.entries.length > 3000);
  assert.ok(index.symbolCatalog().forms.length > 1400);
  assert.ok(index.get('addition').usedBy.length > 200);
});

test('explicit selected definitions appear in their bounded page rather than disappearing beyond the initial window', () => {
  const matches = index.search('');
  for (const offset of [0, 59, 60, 120, matches.length - 1]) {
    const selected = matches[offset],
      html = index.markup({ entryId: selected.id });
    const buttons = [...html.matchAll(/<button[^>]*data-index-entry="([^"]+)"[^>]*>/g)];
    assert.ok(buttons.length <= 60);
    assert.ok(buttons.find(button => button[1] === selected.id)?.[0].includes('tabindex="0"'));
    assert.equal(buttons.filter(button => button[0].includes('tabindex="0"')).length, 1);
    assert.match(html, /role="region"/);
  }
});

test('query and field filters keep their complete data while narrowing the rendered page', () => {
  const matches = index.search('delta');
  const html = index.markup({ query: 'delta', entryId: matches.at(-1).id });
  assert.equal((html.match(/data-index-entry="/g) || []).length, Math.min(60, matches.length));
  assert.equal((html.match(/data-index-symbol="/g) || []).length, 0);
  assert.equal(
    index.symbolCatalog().forms.some(form => form.symbol === 'δ'),
    true
  );
  assert.equal(
    index.symbolCatalog().forms.some(form => form.symbol === 'Δ'),
    true
  );
  const empty = index.markup({ query: 'no-matching-definition-fixture-819345' });
  assert.match(empty, /Clear search/);
  assert.equal((empty.match(/data-index-entry="/g) || []).length, 0);
});

test('an unavailable explicit entry never substitutes an unrelated definition but leaves recovery results available', () => {
  const html = index.markup({ entryId: 'missing-definition-fixture-819345', query: 'delta' });
  assert.match(html, /data-index-unavailable/);
  assert.match(html, /This definition link is unavailable/);
  assert.match(html, /missing-definition-fixture-819345/);
  assert.match(html, /Browse available definitions/);
  assert.doesNotMatch(html, /<article class="index-definition"/);
  assert.doesNotMatch(html, /aria-pressed="true"[^>]*><span class="index-entry-symbol"/);
  const matches = index.search('delta');
  assert.equal((html.match(/data-index-entry="/g) || []).length, Math.min(60, matches.length));
  assert.equal((html.match(/data-index-symbol="/g) || []).length, 0);
});

test('an unreadable link is escaped and bounded without changing ordinary known-entry and search selection', () => {
  const html = index.markup({ unavailableId: '<img src=x onerror=alert(1)>' + 'x'.repeat(300) });
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.doesNotMatch(html, /<img/);
  assert.doesNotMatch(html, /x{241}/);
  assert.match(index.markup({ entryId: 'addition' }), /aria-label="Addition definition"/);
  const first = index.search('delta')[0];
  assert.match(
    index.markup({ query: 'delta' }),
    new RegExp('data-index-entry="' + first.id + '"[^>]*aria-pressed="true"')
  );
});
