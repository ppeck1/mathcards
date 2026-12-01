import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Explore = require('../src/explore-collection.js');
const Regions = require('../src/atlas-regions.js');
const Learning = require('../src/learning-order.js');
const cards = Learning.order(
  fs
    .readdirSync(new URL('../content/cards/', import.meta.url))
    .filter(name => name.endsWith('.json'))
    .map(name =>
      JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
    )
);
const areas = Regions.create({ cards });
const model = Explore.create({ cards, areas });
const slugs = values => values.map(card => card.slug);

test('Explore loads as a classic script without DOM, timers, model evaluation or storage', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/explore-collection.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(Object.keys(context), ['AtlasExploreCollection']);
  const result = context.AtlasExploreCollection.create({ cards, areas });
  assert.equal(result.sections.length, 8);
  assert.equal(result.select({ matchingSlugs: new Set(['ratio-scale']) }).total, 1);
});

test('the eight atlas sections retain every card, learner order and honest overlap counts', () => {
  assert.equal(model.total, cards.length);
  assert.deepEqual(
    model.sections.map(section => section.id),
    areas.regions.map(region => region.id)
  );
  assert.equal(new Set(model.sections.flatMap(section => slugs(section.cards))).size, cards.length);
  assert.equal(
    model.membershipCount,
    model.sections.reduce((sum, section) => sum + section.count, 0)
  );
  assert.equal(model.overlapping, true);
  assert.deepEqual(slugs(model.starters), slugs(cards.slice(0, 6)));
  for (const section of model.sections) {
    const source = areas.getRegion(section.id);
    assert.equal(section.count, source.availableCount);
    assert.equal(section.description, source.description);
    const membership = new Set(source.availableCards.map(card => card.slug));
    assert.deepEqual(slugs(section.cards), slugs(cards.filter(card => membership.has(card.slug))));
    assert.ok(Object.isFrozen(section) && Object.isFrozen(section.cards));
    assert.ok(Object.isFrozen(section.topics));
    assert.equal(model.getSection(section.id), section);
  }
});

test('section, topic and search intersect without changing learning order or mutating supplied sets', () => {
  const matchingSlugs = new Set([
    'ratio-scale',
    'vector-projection',
    'cross-product',
    'linear-search'
  ]);
  const before = [...matchingSlugs];
  const result = model.select({
    sectionId: 'structures',
    topicId: 'structures:linear-algebra',
    matchingSlugs,
    limit: 1
  });
  assert.equal(result.sectionId, 'structures');
  assert.equal(result.topicId, 'structures:linear-algebra');
  assert.deepEqual(slugs(result.visible), ['vector-projection']);
  assert.equal(result.total, 2);
  assert.equal(result.remaining, 1);
  assert.deepEqual([...matchingSlugs], before);
  assert.equal(
    result.topics.find(topic => topic.id === 'structures:linear-algebra').matchingCount,
    2
  );
  assert.equal(
    model.select({
      sectionId: 'structures',
      topicId: 'structures:linear-algebra',
      matchingSlugs: [],
      limit: 24
    }).total,
    0
  );
});

test('paging remains stable and can reach the complete collection without duplicate cards', () => {
  const first = model.select();
  const second = model.select({ limit: 24 });
  const all = model.select({ limit: cards.length + 100 });
  assert.equal(first.visible.length, 12);
  assert.deepEqual(second.visible.slice(0, 12), first.visible);
  assert.equal(second.remaining, cards.length - 24);
  assert.equal(all.total, cards.length);
  assert.equal(all.remaining, 0);
  assert.deepEqual(all.visible, cards);
  assert.equal(model.select({ limit: 2.8 }).visible.length, 2);
  for (const limit of [0, -1, Infinity, NaN, '12'])
    assert.equal(model.select({ limit }).visible.length, 12);
});

test('unknown and prototype-like values reset safely, and a foreign topic never escapes its section', () => {
  for (const sectionId of [null, {}, [], 'missing', '__proto__', 'constructor', 'toString']) {
    const normalized = model.normalize({ sectionId, topicId: 'structures:linear-algebra' });
    assert.deepEqual(normalized, { sectionId: 'all', topicId: null });
    assert.equal(model.getSection(sectionId), null);
  }
  assert.deepEqual(model.normalize(null), { sectionId: 'all', topicId: null });
  assert.deepEqual(
    model.normalize({ sectionId: 'numbers', topicId: 'structures:linear-algebra' }),
    {
      sectionId: 'numbers',
      topicId: null
    }
  );
  assert.equal(model.select({ matchingSlugs: '__proto__' }).total, 0);
  assert.equal(model.select(null).total, cards.length);
});

test('future unassigned cards remain discoverable without changing existing atlas memberships', () => {
  const future = { slug: 'future-lesson', title: 'Future lesson' };
  const expanded = Explore.create({ cards: [...cards, future], areas });
  const fallback = expanded.getSection('unassigned');
  assert.equal(expanded.sections.length, 9);
  assert.equal(fallback.count, 1);
  assert.equal(fallback.cards[0], future);
  assert.equal(expanded.select({ sectionId: 'unassigned' }).visible[0], future);
  assert.equal(expanded.total, cards.length + 1);
  assert.deepEqual(expanded.sections.slice(0, 8), model.sections);
  assert.equal(Object.isFrozen(future), false);
});

test('empty data, duplicate inputs and ownership have explicit outcomes', () => {
  const empty = Explore.create({ cards: [], areas: { regions: [] } });
  assert.equal(empty.total, 0);
  assert.equal(empty.overlapping, false);
  assert.deepEqual(empty.select().visible, []);
  assert.deepEqual(empty.starters, []);
  assert.throws(() => Explore.create({ cards, areas: null }), TypeError);
  assert.throws(() => Explore.create({ cards: [cards[0], cards[0]], areas }), RangeError);
  assert.throws(() => Explore.create({ cards: [{ slug: '__proto__' }], areas }), TypeError);
  const mutable = [{ slug: 'new-card', title: 'New card' }];
  const local = Explore.create({ cards: mutable, areas: { regions: [] } });
  mutable.push({ slug: 'another-card' });
  assert.equal(local.total, 1);
  assert.equal(Object.isFrozen(mutable[0]), false);
  assert.ok(Object.isFrozen(local) && Object.isFrozen(local.select().visible));
});
