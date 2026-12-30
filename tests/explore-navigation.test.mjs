import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const Collection = require('../src/explore-collection.js'),
  Regions = require('../src/atlas-regions.js'),
  Order = require('../src/learning-order.js'),
  Navigation = require('../src/explore-navigation.js');
const cards = Order.order(
  fs
    .readdirSync(new URL('../content/cards/', import.meta.url))
    .filter(name => name.endsWith('.json'))
    .map(name =>
      JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
    )
);
const collection = Collection.create({ cards, areas: Regions.create({ cards }) }),
  nav = Navigation.create({ collection, search: () => cards.map(card => card.slug) });

test('a direct lesson or unrelated history entry leaves the Explore collection untouched', () => {
  let reads = 0;
  const lazy = new Proxy(collection, {
    get(target, key) {
      reads++;
      return target[key];
    }
  });
  const direct = Navigation.create({ collection: lazy });
  assert.equal(direct.returnFor(null, 'ratio-scale'), null);
  assert.equal(direct.returnFor({ foreign: true }, 'ratio-scale'), null);
  assert.equal(reads, 0);
  const entry = nav.lessonEntry(null, {}, 'ratio-scale');
  assert.equal(direct.returnFor(entry, 'ratio-scale').href, '#explore');
  assert.ok(reads > 0);
});

test('entry metadata preserves foreign fields without modifying input and validates its exact route', () => {
  const foreign = { other: { keep: true } },
    state = {
      mode: 'list',
      sectionId: 'spaces',
      topicId: 'spaces:fractals-and-spaces',
      query: 'x/y + δ',
      limit: 24
    };
  const entry = nav.browseEntry(foreign, state, 'fractal-geometry'),
    hash = nav.hashFor(state);
  assert.equal(foreign.mathcardsExplore, undefined);
  assert.equal(entry.other, foreign.other);
  assert.deepEqual(nav.restore(entry, hash), {
    state: nav.view(state),
    focusSlug: 'fractal-geometry'
  });
  assert.equal(nav.restore(entry, '#explore'), null);
  assert.equal(nav.restore(entry, '#card/fractal-geometry'), null);
  assert.ok(hash.includes('/page/2/search/x%2Fy%20%2B%20%CE%B4'));
  assert.equal(nav.restore({ mathcardsExplore: { version: 2, kind: 'browse', hash } }, hash), null);
  assert.equal(
    nav.restore(Object.create({ mathcardsExplore: entry.mathcardsExplore }), hash),
    null
  );
});

test('lesson return context belongs to one canonical card and derives labels from the current atlas', () => {
  const state = {
    mode: 'list',
    sectionId: 'spaces',
    topicId: 'spaces:fractals-and-spaces',
    query: 'fractal',
    limit: 12
  };
  const entry = nav.lessonEntry(null, state, 'fractal-geometry'),
    back = nav.returnFor(entry, 'fractal-geometry');
  assert.equal(back.label, 'Fractals and spaces');
  assert.equal(back.href, nav.hashFor(state));
  assert.equal(nav.returnFor(entry, 'sphere-measurement'), null);
  assert.equal(
    nav.returnFor(nav.browseEntry(null, state, 'fractal-geometry'), 'fractal-geometry'),
    null
  );
  assert.equal(nav.lessonEntry(null, state, 'linear-model'), null);
  assert.equal(nav.lessonEntry(null, state, '__proto__'), null);
  const altered = {
    mathcardsExplore: { ...entry.mathcardsExplore, returnHash: '#explore/browse/spaces/foreign' }
  };
  assert.equal(nav.returnFor(altered, 'fractal-geometry'), null);
  const external = {
    mathcardsExplore: { ...entry.mathcardsExplore, returnHash: 'https://example.com/' }
  };
  assert.equal(nav.returnFor(external, 'fractal-geometry'), null);
});

test('overview accepts only starter cards and future malformed or oversized paths cannot request unbounded previews', () => {
  assert.ok(nav.lessonEntry(null, { mode: 'overview' }, 'ratio-scale'));
  assert.equal(nav.lessonEntry(null, { mode: 'overview' }, 'fractal-geometry'), null);
  const all = { mode: 'list', sectionId: 'all', limit: cards.length };
  assert.equal(nav.view(all).limit, cards.length);
  assert.equal(nav.stateForHash(nav.hashFor(all)).limit, cards.length);
  for (const path of [
    '#explore/browse/all/page/999',
    '#explore/browse/__proto__',
    '#explore/browse/all/search/%E0%A4%A',
    '#explore/foreign',
    '#explore/browse/all/page/0'
  ])
    assert.equal(nav.stateForHash(path), null, path);
  assert.equal(nav.view({ ...all, limit: Infinity }).limit, 12);
  assert.equal(nav.view({ ...all, limit: 100000 }).limit, 12);
});

test('return records cannot name a lesson absent from the saved query or visible page', () => {
  const exact = Navigation.create({
    collection,
    search: query =>
      cards
        .filter(card => card.title.toLowerCase().includes(query.toLowerCase()))
        .map(card => card.slug)
  });
  const state = {
    mode: 'list',
    sectionId: 'spaces',
    topicId: 'spaces:fractals-and-spaces',
    query: 'fractal',
    limit: 12
  };
  assert.ok(exact.lessonEntry(null, state, 'fractal-geometry'));
  assert.equal(exact.lessonEntry(null, { ...state, query: 'metric' }, 'fractal-geometry'), null);
  const later = cards[15].slug,
    all = { mode: 'list', sectionId: 'all', limit: 12 };
  assert.equal(exact.lessonEntry(null, all, later), null);
  assert.ok(exact.lessonEntry(null, { ...all, limit: 24 }, later));
  const entry = exact.lessonEntry(null, state, 'fractal-geometry');
  const inherited = Object.assign(
    Object.create({ returnHash: entry.mathcardsExplore.returnHash }),
    { version: 1, kind: 'lesson', cardSlug: 'fractal-geometry', focusSlug: 'fractal-geometry' }
  );
  assert.equal(exact.returnFor({ mathcardsExplore: inherited }, 'fractal-geometry'), null);
  assert.equal(exact.view(null).mode, 'overview');
});
