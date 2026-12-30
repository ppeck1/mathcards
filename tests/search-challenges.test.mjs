import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Search = require('../src/atlas-search.js');
const Challenges = require('../src/experiments.js');
const cards = fs
  .readdirSync(new URL('../content/cards/', import.meta.url))
  .filter(name => name.endsWith('.json'))
  .map(name => JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url))));
const index = { search: () => [], isNotation: () => false };

test('all authored prediction questions locate their real lesson rather than inventing challenge routes', () => {
  const search = Search.create({ cards, index, experiments: Challenges });
  let count = 0;
  for (const slug of Challenges.slugs) {
    for (const challenge of Challenges.forSlug(slug)) {
      const hits = search.search(challenge.question.slice(0, 140), { kind: 'card' });
      const hit = hits.find(candidate => candidate.id === slug);
      assert.ok(hit, slug + ': ' + challenge.id);
      assert.equal(hit.kind, 'card');
      assert.equal(hit.href, '#card/' + slug);
      assert.equal(hit.description, challenge.question);
      assert.equal(hit.capability, 'Interactive model');
      assert.ok(hits.every(candidate => candidate.kind === 'card'));
      count++;
    }
  }
  assert.equal(count, 36);
});

test('challenge projection stays lazy, is cached once and does not require model evaluation', () => {
  const reads = [];
  const local = Search.create({
    cards: [{ slug: 'quantity', title: 'Quantity', purpose: 'Describe a changing quantity.' }],
    index,
    experiments: {
      forSlug(slug) {
        reads.push(slug);
        return [{ title: 'Crate comparison', question: 'Which crate becomes heavier after rain?' }];
      }
    }
  });
  assert.deepEqual(reads, []);
  for (const kind of ['term', 'area', 'subject']) local.search('rain', { kind });
  assert.deepEqual(reads, [], 'Independent lookup types do not prepare the lesson corpus.');
  assert.equal(local.search('crate comparison', { kind: 'card' })[0].id, 'quantity');
  assert.equal(local.search('heavier after rain', { kind: 'card' })[0].id, 'quantity');
  assert.deepEqual(reads, ['quantity']);
  assert.equal(local.search('absent phrase', { kind: 'card' }).length, 0);
  assert.deepEqual(reads, ['quantity']);
});

test('search calls the mixed library Lessons and preserves guide/model distinctions without adding outcome claims', () => {
  const local = Search.create({
    cards: [
      {
        slug: 'worked',
        title: 'Worked fixture',
        purpose: 'Shared fixture',
        interactive: { mode: 'guided' }
      },
      {
        slug: 'model',
        title: 'Model fixture',
        purpose: 'Shared fixture',
        interactive: { mode: 'quantitative' }
      }
    ],
    index
  });
  const hits = local.search('fixture', { kind: 'card' });
  assert.equal(hits.find(hit => hit.id === 'worked').capability, 'Worked guide');
  assert.equal(hits.find(hit => hit.id === 'model').capability, 'Interactive model');
  const html = local.markup({ query: 'fixture', kind: 'card' });
  assert.match(html, /data-search-kind="card" aria-pressed="true">Lessons<\/button>/);
  assert.match(html, /<h2>Lessons<\/h2>/);
  assert.doesNotMatch(html, /Interactive cards|>Cards<|completion score|mastery score/i);
});

test('challenge question snippets stay escaped and exact notation keeps its definition evidence', () => {
  const local = Search.create({
    cards: [{ slug: 'fixture', title: 'Fixture', interactive: { mode: 'quantitative' } }],
    index: { search: () => [], isNotation: value => value === 'δ' },
    experiments: {
      forSlug: () => [
        { title: 'A tiny change', question: 'Does δ < 0 change the <shape> & value?' }
      ]
    }
  });
  const html = local.resultsMarkup('change the');
  assert.match(html, /δ &lt; 0 change the &lt;shape&gt; &amp; value/);
  assert.doesNotMatch(html, /<shape>/);
  assert.deepEqual(
    local.search('δ', { kind: 'card' }),
    [],
    'A symbol in a question is not a declared notation link.'
  );
});
