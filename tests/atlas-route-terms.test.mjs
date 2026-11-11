import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const RouteTerms = require('../src/atlas-route-terms.js');
const Terms = require('../src/math-terms.js');
const Notation = require('../src/math-notation.js');
const { validateReferenceAuthoring } = require('../tools/reference_authoring.cjs');
const ownIds = new Set(RouteTerms.entries.map(entry => entry.id));
const baseEntries = Terms.entries.filter(entry => !ownIds.has(entry.id));
const merged = {
  entries: [...baseEntries, ...RouteTerms.entries],
  sources: { ...Terms.sources, ...RouteTerms.sources }
};
const get = id => RouteTerms.entries.find(entry => entry.id === id);
const expectedIds = [
  'complex-logarithm',
  'constraint',
  'coordinate-system',
  'topological-space',
  'phase-space',
  'probability-measure',
  'sigma-algebra',
  'bayes-rule',
  'bayesian-inference',
  'regression',
  'graph',
  'path-cycle',
  'tree',
  'computability',
  'convexity'
];

test('atlas readers load as inert immutable data in Node and classic scripts', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/atlas-route-terms.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(JSON.parse(JSON.stringify(context.AtlasRouteTerms)), RouteTerms);
  assert.ok(Object.isFrozen(RouteTerms) && Object.isFrozen(RouteTerms.entries));
  assert.deepEqual(
    RouteTerms.entries.map(entry => entry.id),
    expectedIds
  );
  for (const entry of RouteTerms.entries) {
    assert.ok(Object.isFrozen(entry));
    assert.ok(entry.definition.length > 60 && entry.example && entry.readAs);
    assert.equal(Object.hasOwn(entry, 'definitionCards'), false, entry.id);
    for (const key of ['symbols', 'tokens', 'mathSymbols', 'grammarCards', 'formulaCards'])
      assert.deepEqual(entry[key], [], entry.id + ' does not claim mathematical glyph bindings');
    assert.ok(entry.wordMatches.length > 0, entry.id + ' requires actual prose evidence');
  }
});

test('new definitions keep unique identities, known related readers and explicit offline provenance', () => {
  assert.equal(ownIds.size, RouteTerms.entries.length);
  assert.equal(validateReferenceAuthoring(merged), true);
  const baseIds = new Set(baseEntries.map(entry => entry.id));
  const baseTitles = new Set(baseEntries.map(entry => entry.title.toLowerCase()));
  for (const entry of RouteTerms.entries) {
    assert.ok(!baseIds.has(entry.id));
    assert.ok(
      !baseTitles.has(entry.title.toLowerCase()),
      entry.title + ' is not an existing title'
    );
    assert.equal(
      new Set(entry.relatedIds).size,
      entry.relatedIds.length,
      entry.id + ' has no duplicate related readers'
    );
    assert.ok(
      entry.relatedIds.every(id => id !== entry.id && (baseIds.has(id) || ownIds.has(id))),
      entry.id + ' links known readers without self-links'
    );
    for (const key of entry.sourceKeys) {
      const source = RouteTerms.sources[key];
      assert.ok(source && source.title);
      assert.equal(source.url, '');
      assert.equal(source.kind, 'original-offline');
      assert.equal(source.verification, 'unverified-offline');
      assert.equal(source.locator, 'src/atlas-route-terms.js');
      assert.ok(fs.existsSync(new URL('../' + source.locator, import.meta.url)));
    }
  }
  for (const id of [
    'cost-function',
    'local-optimization-preparation-feasible-set',
    'local-prep-point-estimation-estimator-versus-estimate',
    'local-extremum'
  ])
    assert.ok(baseIds.has(id) && !ownIds.has(id), id + ' retains its existing meaning');
  for (const [a, b] of [
    ['probability-measure', 'sigma-algebra'],
    ['graph', 'path-cycle'],
    ['graph', 'tree']
  ]) {
    assert.ok(get(a).relatedIds.includes(b));
    assert.ok(get(b).relatedIds.includes(a));
  }
  assert.ok(get('computability').relatedIds.includes('algorithm'));
  assert.ok(get('complex-logarithm').relatedIds.includes('logarithm'));
});

test('definitions preserve the distinctions hidden by broad atlas labels', () => {
  assert.match(get('complex-logarithm').definition, /nonzero.*exponential.*branch/is);
  assert.match(get('complex-logarithm').definition, /zero has no complex logarithm/i);
  assert.match(
    get('complex-logarithm').definition,
    /continuous choice.*open domain.*not every domain admits/i
  );
  assert.match(
    get('probability-measure').definition,
    /countable.*pairwise disjoint.*sigma-algebra/is
  );
  assert.match(get('sigma-algebra').definition, /complement.*countable unions/is);
  assert.match(get('topological-space').definition, /arbitrary unions.*finite intersections/is);
  assert.match(get('phase-space').definition, /state variables.*positions and momenta/is);
  assert.match(get('path-cycle').definition, /without repeating a vertex.*starting vertex.*walk/is);
  assert.match(get('tree').definition, /connected graph with no cycles/);
  assert.match(get('computability').definition, /every allowed input.*partial.*efficiency/is);
  assert.match(
    get('convexity').definition,
    /set is convex.*function.*no greater.*Strict convexity/is
  );
  assert.match(
    get('convexity').definition,
    /interior points.*distinct inputs.*endpoints give equality/i
  );
  assert.match(get('bayesian-inference').definition, /prior.*likelihood.*posterior/is);
  assert.match(get('regression').definition, /does not automatically identify a causal effect/);
});

test('plain-language cross-links come from actual canonical prose, not forced card lists or glyphs', () => {
  const slugs = [
    'sample-spaces',
    'bayes-theorem',
    'linear-regression',
    'matrix-regression',
    'graph-theory',
    'graph-coloring',
    'minimum-spanning-tree',
    'computable-functions',
    'optimization',
    'linear-programming',
    'gradient-descent',
    'coordinate-transformation',
    'topology',
    'complex-number',
    'quadratic-optimization'
  ];
  const cards = slugs.map(slug =>
    JSON.parse(
      fs.readFileSync(new URL('../content/cards/' + slug + '.json', import.meta.url), 'utf8')
    )
  );
  const context = vm.createContext({ AtlasMathTerms: merged, AtlasMathNotation: Notation });
  vm.runInContext(
    fs.readFileSync(new URL('../src/math-index.js', import.meta.url), 'utf8'),
    context
  );
  const index = context.AtlasMathIndex.create({ cards });
  const positive = {
    constraint: 'linear-programming',
    'coordinate-system': 'coordinate-transformation',
    'topological-space': 'topology',
    'probability-measure': 'sample-spaces',
    'bayes-rule': 'bayes-theorem',
    'bayesian-inference': 'bayes-theorem',
    regression: 'linear-regression',
    graph: 'graph-theory',
    'path-cycle': 'graph-coloring',
    tree: 'minimum-spanning-tree',
    computability: 'computable-functions',
    convexity: 'gradient-descent'
  };
  for (const [id, slug] of Object.entries(positive))
    assert.ok(
      index.get(id).usedBy.some(use => use.slug === slug),
      id + ' has real prose in ' + slug
    );
  for (const id of ownIds) {
    const projected = index.get(id);
    assert.ok(projected);
    assert.ok(
      projected.usedBy.every(use => use.contexts.every(context => context.via === 'term')),
      id
    );
    for (const usage of projected.usedBy) {
      assert.ok(slugs.includes(usage.slug));
      assert.equal(usage.href, '#card/' + usage.slug);
    }
  }
  assert.ok(
    !index.get('graph').usedBy.some(use => use.slug === 'quadratic-optimization'),
    'a function graph is not silently renamed a network graph'
  );
  assert.ok(
    !index.get('tree').usedBy.some(use => use.slug === 'graph-coloring'),
    'a cycle does not become a tree'
  );
});
