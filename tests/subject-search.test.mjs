import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url),
  Search = require('../src/atlas-search.js'),
  Inventory = require('../src/subject-inventory.js');
const context = vm.createContext({});
vm.runInContext(
  fs.readFileSync(new URL('../src/subject-inventory-data.js', import.meta.url), 'utf8'),
  context
);
const cards = fs
  .readdirSync(new URL('../content/cards/', import.meta.url))
  .filter(name => name.endsWith('.json'))
  .map(name =>
    JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
  );
const subjects = Inventory.create({
  data: JSON.parse(JSON.stringify(context.AtlasSubjectInventoryData)),
  cards
});
const index = { search: () => [] },
  model = Search.create({ cards, index, subjects });

test('completed live subjects keep separate readable roadmap and lesson destinations', () => {
  assert.equal(subjects.counts.planned, 0);
  assert.equal(subjects.counts.precursor, 0);
  assert.equal(subjects.counts['draft-introduction'], subjects.counts.total);
  assert.ok(subjects.concepts.every(concept => concept.lessons.length > 0));
  const hit = model.search('Galois theory').find(row => row.kind === 'subject');
  assert.ok(hit);
  assert.equal(hit.href, '#subjects/galois-theory');
  assert.equal(hit.availability, 'draft-introduction');
  assert.match(hit.description, /Draft introduction/);
  assert.ok(
    model
      .search('Galois theory')
      .some(row => row.kind === 'card' && row.href === '#card/galois-theory')
  );
  const html = model.resultsMarkup('Galois theory');
  assert.match(html, /Reading roadmap/);
  assert.match(html, /Draft introduction/);
  assert.match(html, /Interactive cards/);
  assert.match(html, /href="#subjects\/galois-theory"/);
  assert.match(html, /href="#card\/galois-theory"/);
  assert.match(model.markup(), /data-search-kind="subject"/);
});

test('future planned subjects retain a roadmap URL without fabricating a live card', () => {
  const fixture = Inventory.create({
    data: {
      formatVersion: 1,
      books: [{ id: 'future-book', title: 'Synthetic book scope', authors: [] }],
      subjects: [{ id: 'algebra', label: 'Algebra' }],
      sources: [],
      concepts: [
        {
          id: 'future-galois-extension',
          label: 'Future Galois extension',
          status: 'planned',
          subjects: ['algebra'],
          cards: [],
          evidence: [
            { book_id: 'future-book', evidence_status: 'proposed_bridge', source_ids: [] }
          ],
          scopeNote: 'A synthetic future lesson for routing coverage.'
        }
      ]
    },
    cards: []
  });
  const future = Search.create({ cards: [], index, subjects: fixture });
  const hit = future.search('Future Galois extension').find(row => row.kind === 'subject');
  assert.ok(hit);
  assert.equal(hit.href, '#subjects/future-galois-extension');
  assert.equal(hit.availability, 'planned');
  assert.match(hit.description, /Planned lesson/);
  const html = future.resultsMarkup('Future Galois extension');
  assert.match(html, /Reading roadmap/);
  assert.match(html, /Planned lesson/);
  assert.match(html, /href="#subjects\/future-galois-extension"/);
  assert.doesNotMatch(html, /Interactive cards|href="#card\//);
  assert.match(
    fixture.markup({ selected: 'future-galois-extension' }),
    /no executable lesson linked yet/
  );
  assert.equal(fixture.counts.planned, 1);
});

test('reading roadmap does not flood symbol or short searches and caps mixed results', () => {
  for (const query of ['+', 'δ', 'm', 'x', 'AB', 'pi'])
    assert.equal(model.search(query).filter(row => row.kind === 'subject').length, 0, query);
  const lattice = model.search('lattice').filter(row => row.kind === 'subject');
  assert.ok(lattice.length > 0 && lattice.length <= 8);
  assert.ok(lattice[0].title.toLowerCase().includes('lattice'));
  assert.ok(
    lattice.every(row => subjects.get(row.id).evidence.some(record => record.book_id === 'B06'))
  );
  assert.ok(
    model.search('lattice', { kind: 'subject' }).length > 8,
    'explicit subject filtering exposes every matching roadmap entry'
  );
  assert.equal(
    model.search('lattice', { kind: 'card' }).filter(row => row.kind === 'subject').length,
    0
  );
  assert.ok(
    model.search('Gratzer').some(row => row.kind === 'subject'),
    'an accented book author can be found from an unaccented query'
  );
});

test('card, definition and map semantics are unchanged when subject data is added', () => {
  const terms = [
      {
        id: 'example',
        title: 'Entropy',
        symbols: [],
        aliases: [],
        definition: 'An example meaning.',
        usedBy: []
      }
    ],
    fixtureIndex = { search: query => (query === 'entropy' ? terms : []) },
    atlas = {
      areas: {
        search: query =>
          query === 'entropy'
            ? [
                {
                  id: 'information:uncertainty',
                  regionId: 'information',
                  shortId: 'uncertainty',
                  title: 'Uncertainty',
                  description: 'A map area.',
                  availableCount: 3
                }
              ]
            : []
      }
    };
  const before = Search.create({ cards, index: fixtureIndex, atlas }),
    after = Search.create({ cards, index: fixtureIndex, atlas, subjects });
  for (const kind of ['term', 'card', 'area'])
    assert.deepEqual(after.search('entropy', { kind }), before.search('entropy', { kind }));
  assert.deepEqual(
    after.search('entropy').filter(row => row.kind !== 'subject'),
    before.search('entropy')
  );
  assert.ok(
    after.search('entropy').some(row => row.kind === 'subject' && row.id === 'shannon-entropy')
  );
});
