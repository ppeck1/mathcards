import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Paths = require('../src/learning-paths.js');
const Browser = require('../src/explore-browser.js');
const Collection = require('../src/explore-collection.js');
const Regions = require('../src/atlas-regions.js');
const Challenges = require('../src/experiments.js');
const Tiles = require('../src/explore-card.js');
const Navigation = require('../src/explore-navigation.js');
const cards = fs
  .readdirSync(new URL('../content/cards/', import.meta.url))
  .filter(name => name.endsWith('.json'))
  .map(name =>
    JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
  );
const paths = Paths.create({ cards });
const collection = Collection.create({
  cards,
  areas: Regions.create({ cards }),
  challengeCounts: slug => Challenges.forSlug(slug).length
});

test('six optional routes contain three to five real lessons with distinct identities and bounded goals', () => {
  assert.equal(paths.paths.length, 6);
  const ids = new Set();
  for (const path of paths.paths) {
    assert.equal(ids.has(path.id), false);
    ids.add(path.id);
    assert.ok(Object.isFrozen(path) && Object.isFrozen(path.steps));
    assert.ok(path.steps.length >= 3 && path.steps.length <= 5);
    assert.equal(new Set(path.steps.map(step => step.slug)).size, path.steps.length);
    for (const step of path.steps) {
      const card = cards.find(card => card.slug === step.slug);
      assert.ok(card);
      assert.equal(step.title, card.title);
      assert.equal(step.href, '#card/' + card.slug);
    }
    assert.ok(path.question.endsWith('?'));
    assert.doesNotMatch(JSON.stringify(path), /score|proficien|mastered|completed/);
  }
  assert.deepEqual(
    paths.get('quantity-and-change').steps.map(step => step.slug),
    ['ratio-scale', 'linear-model', 'exponential-change', 'real-logarithm']
  );
  assert.deepEqual(
    paths
      .get('uncertainty-and-evidence')
      .steps.slice(-2)
      .map(step => step.slug),
    ['conditional-probability', 'bayes-theorem']
  );
});

test('next and previous suggestions are stable links, not learner completion records', () => {
  const next = paths.nextFor('linear-model');
  assert.equal(next.position, 2);
  assert.equal(next.total, 4);
  assert.equal(next.previous.slug, 'ratio-scale');
  assert.equal(next.next.slug, 'exponential-change');
  assert.equal(paths.nextFor('ratio-scale').previous, null);
  assert.equal(paths.nextFor('real-logarithm').next, null);
  assert.equal(paths.nextFor('real-logarithm', 'functions-and-order'), null);
  assert.equal(paths.nextFor('missing'), null);
  assert.equal(paths.get('__proto__'), null);
  assert.throws(() => {
    next.next.title = 'Changed';
  }, TypeError);
  assert.equal(cards.find(card => card.slug === 'exponential-change').title, next.next.title);
});

test('partial builds omit incomplete routes instead of skipping suggested steps or inventing links', () => {
  const selected = paths
    .get('quantity-and-change')
    .steps.map(step => cards.find(card => card.slug === step.slug));
  assert.equal(Paths.create({ cards: selected }).paths.length, 1);
  assert.equal(Paths.create({ cards: selected.slice(1) }).paths.length, 0);
  assert.equal(Paths.create().paths.length, 0);
  assert.throws(() => Paths.create({ cards: [selected[0], selected[0]] }), /Duplicate/);
  assert.throws(
    () => Paths.create({ cards: [Object.create({ slug: 'ratio-scale', title: 'Inherited' })] }),
    /canonical/
  );
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/learning-paths.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(Object.keys(context), ['AtlasLearningPaths']);
  assert.equal(context.AtlasLearningPaths.create({ cards }).paths.length, 6);
});

test('capability filters distinguish 175 models, 192 guides and actual challenge-bearing lessons', () => {
  assert.deepEqual(collection.capabilityCounts, { interactive: 175, guided: 192, challenges: 18 });
  const challenges = collection.select({ kind: 'challenges', limit: 999 });
  assert.equal(challenges.total, 18);
  assert.ok(challenges.visible.every(card => Challenges.forSlug(card.slug).length > 0));
  assert.equal(collection.select({ kind: 'guided', limit: 999 }).total, 192);
  assert.equal(collection.select({ kind: 'interactive', limit: 999 }).total, 175);
  const filtered = collection.select({
    sectionId: 'spaces',
    kind: 'challenges',
    matchingSlugs: ['sphere-measurement', 'absolute-value'],
    limit: 12
  });
  assert.deepEqual(
    filtered.visible.map(card => card.slug),
    ['sphere-measurement']
  );
  assert.equal(collection.capabilityFor('absolute-value').kind, 'guided');
  assert.equal(collection.capabilityFor('__proto__'), null);
  assert.equal(collection.normalize({ kind: 'unknown' }).kind, undefined);
});

test('capability badges do not imply that a worked guide has a quantitative model or predictions', () => {
  const model = cards.find(card => card.slug === 'sphere-measurement');
  const guide = cards.find(card => card.slug === 'absolute-value');
  const html = Tiles.render(model, { challengeCount: 2 });
  assert.match(html, /Interactive model/);
  assert.match(html, /2 predictions/);
  assert.match(html, /Try the model/);
  const guided = Tiles.render(guide, { challengeCount: 2 });
  assert.match(guided, /Worked guide/);
  assert.match(guided, /Follow the reasoning/);
  assert.doesNotMatch(guided, /2 predictions|Interactive model/);
  for (const challengeCount of [-1, 1.5, NaN, '2'])
    assert.throws(() => Tiles.render(model, { challengeCount }), /nonnegative integer/);
});

test('filtered routes round-trip their query, paging and honest return label without changing the old routes', () => {
  const nav = Navigation.create({ collection, search: () => cards.map(card => card.slug) });
  const state = { mode: 'list', sectionId: 'all', kind: 'challenges', query: 'x/y + δ', limit: 24 };
  const hash = nav.hashFor(state);
  assert.equal(hash, '#explore/browse/all/type/challenges/page/2/search/x%2Fy%20%2B%20%CE%B4');
  assert.deepEqual(nav.stateForHash(hash), nav.view(state));
  const record = nav.lessonEntry(null, { ...state, query: '' }, 'sphere-measurement');
  assert.equal(
    nav.returnFor(record, 'sphere-measurement').label,
    'All ideas · Prediction challenges'
  );
  assert.equal(nav.returnFor(record, 'absolute-value'), null);
  assert.equal(nav.stateForHash('#explore/browse/all/type/unknown'), null);
  assert.deepEqual(Browser.pathForState({ mode: 'list', sectionId: 'spaces' }), [
    'browse',
    'spaces'
  ]);
  const open = nav.browseEntry(null, { mode: 'overview', pathsOpen: true });
  assert.equal(nav.restore(open, '#explore').state.pathsOpen, true);
});

test('optional route markup stays bounded, named and escaped', () => {
  const html = Browser.markup({
    collection,
    learningPaths: paths,
    initialState: { pathsOpen: true }
  });
  assert.match(html, /data-explore-paths open/);
  assert.equal((html.match(/class="learning-path"/g) || []).length, 6);
  assert.match(html, /href="#card\/ratio-scale">Start: Ratio &amp; scale/);
  assert.match(html, /Lesson experience/);
  assert.match(html, /Prediction challenges · 18/);
  assert.doesNotMatch(html, /data-progress|data-score/);
  const altered = Browser.markup({
    collection,
    learningPaths: {
      paths: [
        {
          title: '<img>',
          question: '<script>',
          description: '<iframe>',
          steps: [{ href: '#card/safe', title: '<b>' }]
        }
      ]
    }
  });
  assert.doesNotMatch(altered, /<img>|<script>|<iframe>|<b>/);
});
