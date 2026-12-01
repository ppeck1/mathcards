import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Routes = require('../src/atlas-concept-routes.js');
const Regions = require('../src/atlas-regions.js');
const source = fs.readFileSync(new URL('../src/atlas-concept-routes.js', import.meta.url), 'utf8');
const cards = fs
  .readdirSync(new URL('../content/cards/', import.meta.url))
  .filter(name => name.endsWith('.json'))
  .map(name =>
    JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
  );
const rows = fs
  .readFileSync(new URL('../content/coverage.csv', import.meta.url), 'utf8')
  .trim()
  .split(/\r?\n/)
  .map(line => line.split(','));
const coverage = rows
  .slice(1)
  .map(row => Object.fromEntries(rows[0].map((key, i) => [key, row[i]])));

// Captured from the original region model after the eight-book introductions.
// This records the reviewed placeholder scope, not every future coverage row.
const baseline = `algorithm angle bayes-rule bayesian-inference bifurcation circle
complex-logarithm computability constant constraint continuity convexity
coordinate-system differential-equation domain-codomain equation estimator
euclidean-distance event expression feasible-set fundamental-theorem-calculus
geometric-transformation graph inequality initial-condition integer integral
linear-affine linear-map local-global-optimum natural-number objective-function
path-cycle phase-space point-line-plane polynomial probability-measure proportion
random-variable ratio real-number regression sample-space similarity
topological-continuity topological-space tree triangle variable vector-space`
  .split(/\s+/)
  .sort();

function assertOriginalScope(model, canonicalCards) {
  const canonicalById = new Map(canonicalCards.map(card => [card.id, card]));
  const originalIds = new Set(baseline.map(slug => 'math:concept:' + slug));
  const referencedIds = new Set(model.topics.flatMap(topic => topic.conceptIds));
  for (const id of originalIds) {
    assert.ok(referencedIds.has(id), id + ' remains referenced after a dedicated card arrives');
  }
  const uncovered = [
    ...new Set(
      model.topics
        .flatMap(topic => [...(topic.introducedConcepts || []), ...topic.plannedConcepts])
        .filter(concept => originalIds.has(concept.id))
        .map(concept => concept.id)
    )
  ]
    .map(id => id.replace(/^math:concept:/, ''))
    .sort();
  assert.deepEqual(
    uncovered,
    baseline.filter(slug => !canonicalById.has('math:concept:' + slug)),
    'only original-scope concepts without dedicated canonical cards remain uncovered'
  );

  const availableCards = model.topics.flatMap(topic => topic.availableCards);
  for (const card of availableCards) {
    assert.ok(canonicalById.has(card.id), card.id + ' is a real supplied canonical card');
    assert.equal(card.slug, canonicalById.get(card.id).slug);
  }
  assert.equal(
    model.availableCount,
    new Set(availableCards.map(card => card.id)).size,
    'available counts include unique canonical cards rather than introduction routes'
  );
  return uncovered;
}

function assertActiveDestinations(canonicalCards) {
  const bySlug = new Map(canonicalCards.map(card => [card.slug, card]));
  for (const route of Routes.records) {
    if (bySlug.has(route.slug)) continue;
    for (const slug of route.cards) {
      assert.ok(bySlug.has(slug), route.slug + ' targets existing card ' + slug);
      assert.equal(bySlug.get(slug).id, 'math:concept:' + slug);
    }
  }
}

test('routes cover exactly the 51 reviewed original atlas placeholders', () => {
  assert.deepEqual(Object.keys(Routes), ['records']);
  assert.equal(Routes.records.length, 51);
  assert.equal(new Set(Routes.records.map(route => route.slug)).size, 51);
  assert.deepEqual(Routes.records.map(route => route.slug).sort(), baseline);

  const model = Regions.create({ cards, coverage });
  assertOriginalScope(model, cards);
});

test('every route has a scope note and active routes have existing canonical destinations', () => {
  for (const route of Routes.records) {
    const allowed = [
      'slug',
      'level',
      'cards',
      'note',
      ...(route.definitionId ? ['definitionId'] : [])
    ].sort();
    assert.deepEqual(Object.keys(route).sort(), allowed, route.slug);
    assert.match(route.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(['introduction', 'related'].includes(route.level), route.slug);
    assert.equal(typeof route.note, 'string');
    assert.ok(route.note.trim(), route.slug + ' has a scope explanation');
    assert.ok(Array.isArray(route.cards) && route.cards.length, route.slug);
    assert.equal(
      new Set(route.cards).size,
      route.cards.length,
      route.slug + ' has no duplicate destination'
    );
    for (const slug of route.cards) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
  assertActiveDestinations(cards);
});

test('a dedicated card supersedes its historical route without requiring obsolete targets', () => {
  const historical = Routes.records.find(route => route.slug === 'phase-space');
  assert.ok(historical.cards.includes('vector-field'));
  const promoted = {
    id: 'math:concept:phase-space',
    slug: 'phase-space',
    title: 'Dedicated phase-space lesson',
    publication_status: 'draft'
  };
  const futureCards = [
    ...cards.filter(card => !['phase-space', 'vector-field'].includes(card.slug)),
    promoted
  ];
  const futureCoverage = [
    ...coverage.filter(row => row.id !== 'math:concept:vector-field'),
    { id: 'math:concept:vector-field', title: 'Vector field', status: 'planned' }
  ];
  const model = Regions.create({ cards: futureCards, coverage: futureCoverage });
  const dedicated = model.getConcept('math:concept:phase-space');
  assert.equal(dedicated.available, true);
  assert.equal(dedicated.href, '#card/phase-space');
  assert.equal(dedicated.title, promoted.title);
  assert.ok(!dedicated.startingPoints, 'the dedicated card wins over historical starting points');

  const newRegionalGap = model.getConcept('math:concept:vector-field');
  assert.equal(newRegionalGap.available, false);
  assert.equal(newRegionalGap.status, 'planned');
  assert.ok(
    !baseline.includes('vector-field'),
    'an unrelated regional gap is outside the frozen scope'
  );
  assert.ok(!assertOriginalScope(model, futureCards).includes('phase-space'));
  assertActiveDestinations(futureCards);
  assert.equal(
    Routes.records.length,
    51,
    'promotion does not rewrite the historical route inventory'
  );
});

test('optional definition links resolve to actual prepared reader entries', () => {
  const text = fs.readFileSync(new URL('../src/math-index-data.js', import.meta.url), 'utf8');
  const marker = 'globalThis.AtlasMathIndexData = ';
  const start = text.indexOf(marker);
  assert.ok(start >= 0, 'prepared reference data exists');
  const expression = text
    .slice(start + marker.length)
    .trim()
    .replace(/;\s*$/, '');
  const prepared =
    expression.startsWith('JSON.parse(') && expression.endsWith(')')
      ? JSON.parse(JSON.parse(expression.slice('JSON.parse('.length, -1)))
      : JSON.parse(expression);
  const definitions = new Map(prepared.entries.map(entry => [entry.id, entry]));
  for (const route of Routes.records) {
    if (!route.definitionId) continue;
    const entry = definitions.get(route.definitionId);
    assert.ok(entry, route.slug + ' links to an existing definition rather than inventing one');
    assert.ok(
      entry.definition && entry.example && entry.readAs,
      route.definitionId + ' is a complete reader'
    );
  }
});

test('broader gaps and narrower introductions retain their distinct scopes', () => {
  const get = slug => Routes.records.find(route => route.slug === slug);
  assert.equal(Routes.records.filter(route => route.level === 'introduction').length, 41);
  assert.equal(Routes.records.filter(route => route.level === 'related').length, 10);
  for (const slug of [
    'constant',
    'natural-number',
    'integer',
    'complex-logarithm',
    'polynomial',
    'vector-space',
    'continuity',
    'phase-space',
    'path-cycle',
    'local-global-optimum'
  ]) {
    assert.equal(get(slug).level, 'related', slug + ' retains its lesson gap');
  }
  assert.match(get('complex-logarithm').note, /branches.*branch cuts/);
  assert.match(get('linear-map').note, /plane.*Arbitrary vector-space/);
  assert.match(get('probability-measure').note, /finite.*sigma-algebras/);
  assert.match(get('convexity').note, /strictly convex positive quadratic/);
  assert.equal(get('topological-continuity').level, 'introduction');
  assert.match(get('topological-continuity').note, /finite map/);
});

test('the API, records and destination arrays are deeply immutable', () => {
  assert.ok(Object.isFrozen(Routes) && Object.isFrozen(Routes.records));
  for (const route of Routes.records)
    assert.ok(Object.isFrozen(route) && Object.isFrozen(route.cards), route.slug);
  const first = Routes.records[0];
  assert.throws(() => Routes.records.push(first), TypeError);
  assert.throws(() => {
    first.level = 'related';
  }, TypeError);
  assert.throws(() => {
    first.note = 'changed';
  }, TypeError);
  assert.throws(() => first.cards.push('invented-card'), TypeError);
});

test('classic-script loading needs no DOM, network, storage, clocks or timers', () => {
  const sandbox = {};
  for (const key of [
    'window',
    'document',
    'navigator',
    'fetch',
    'XMLHttpRequest',
    'WebSocket',
    'localStorage',
    'sessionStorage',
    'Date',
    'performance',
    'setTimeout',
    'setInterval',
    'requestAnimationFrame'
  ]) {
    Object.defineProperty(sandbox, key, {
      get() {
        throw new Error('Unexpected ambient access: ' + key);
      },
      enumerable: false
    });
  }
  const context = vm.createContext(sandbox);
  vm.runInContext(source, context, { timeout: 1000 });
  assert.deepEqual(Object.keys(context), ['AtlasConceptRoutes']);
  assert.deepEqual(
    JSON.parse(JSON.stringify(context.AtlasConceptRoutes)),
    JSON.parse(JSON.stringify(Routes))
  );
  assert.ok(Object.isFrozen(context.AtlasConceptRoutes));
  assert.ok(
    context.AtlasConceptRoutes.records.every(
      route => Object.isFrozen(route) && Object.isFrozen(route.cards)
    )
  );
});
