import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Routes = require('../src/atlas-concept-routes.js');
const Regions = require('../src/atlas-regions.js');
const Explorer = require('../src/atlas-explorer.js');
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(new URL('../src/catalog.js', import.meta.url), 'utf8'), context);
const catalog = JSON.parse(JSON.stringify(context.AtlasCatalog));
const model = Regions.create(catalog);

test('concept routes retain original identities without manufacturing cards or changing map relief', () => {
  assert.equal(model.availableCount, catalog.cards.length);
  const scoped = Routes.records.map(row => model.getConcept('math:concept:' + row.slug));
  assert.equal(scoped.length, Routes.records.length);
  assert.ok(model.introducedCount >= scoped.filter(concept => concept.introduced).length);
  assert.ok(
    model.plannedCount >= scoped.filter(concept => !concept.available && !concept.introduced).length
  );
  for (const row of Routes.records) {
    const concept = model.getConcept('math:concept:' + row.slug);
    assert.ok(concept, row.slug);
    if (concept.available) {
      assert.ok(catalog.cards.some(card => card.id === concept.id));
      assert.equal(concept.href, '#card/' + row.slug);
      continue;
    }
    assert.equal(concept.available, false);
    assert.equal(concept.slug, null);
    assert.equal(concept.href, null);
    assert.equal(concept.introduced, row.level === 'introduction');
    assert.equal(concept.coverageStatus, 'planned', 'original editorial evidence is retained');
    assert.deepEqual(
      concept.startingPoints.map(card => card.slug),
      row.cards
    );
    for (const card of concept.startingPoints) {
      assert.ok(catalog.cards.some(actual => actual.id === card.id));
      assert.equal(card.href, '#card/' + card.slug);
    }
    assert.ok(Object.isFrozen(concept.startingPoints));
  }
  for (const region of model.regions) {
    assert.equal(region.availableCount, new Set(region.availableCards.map(card => card.id)).size);
    assert.equal(region.introducedCount, new Set(region.introducedConcepts.map(c => c.id)).size);
    assert.ok(region.plannedConcepts.every(concept => !concept.introduced));
  }
});

test('canonical cards win, while missing destinations retain their original coverage evidence', () => {
  const actual = {
    id: 'math:concept:variable',
    slug: 'variable',
    title: 'A dedicated variable card'
  };
  const alreadyDedicated = catalog.cards.some(card => card.id === actual.id);
  const promoted = Regions.create({
    ...catalog,
    cards: [...catalog.cards.filter(card => card.id !== actual.id), actual]
  });
  assert.equal(promoted.getConcept(actual.id).available, true);
  assert.equal(promoted.availableCount, catalog.cards.length + (alreadyDedicated ? 0 : 1));
  const destinations = new Set(Routes.records.flatMap(row => [...row.cards, row.slug]));
  const partial = Regions.create({
    ...catalog,
    cards: catalog.cards.filter(card => !destinations.has(card.slug))
  });
  for (const row of Routes.records) {
    const concept = partial.getConcept('math:concept:' + row.slug);
    const evidence = catalog.coverage.find(item => item.id === concept.id);
    assert.ok(evidence, 'The fixture retains a real coverage row for ' + row.slug + '.');
    assert.equal(concept.available, false);
    assert.equal(concept.introduced, false);
    assert.equal(concept.coverageStatus, evidence.status);
    assert.equal(concept.status, evidence.status === 'planned' ? 'planned' : 'unavailable');
    assert.equal(
      concept.domain,
      evidence.domain,
      'Partial catalogs preserve the original subject domain.'
    );
    assert.equal(concept.href, null);
    assert.equal(concept.slug, null);
    assert.deepEqual(concept.startingPoints, []);
  }
  const phase = partial.getConcept('math:concept:phase-space');
  assert.equal(phase.coverageStatus, 'draft');
  assert.equal(
    phase.status,
    'unavailable',
    'A missing implemented draft is not silently relabeled as planned.'
  );
  for (const id of ['__proto__', 'constructor', null, {}]) assert.equal(model.getConcept(id), null);
});

test('classic browser and Node projections agree and require no index compilation', () => {
  const isolated = vm.createContext({});
  for (const name of ['atlas-concept-routes.js', 'atlas-regions.js']) {
    vm.runInContext(fs.readFileSync(new URL('../src/' + name, import.meta.url), 'utf8'), isolated);
  }
  const browser = isolated.AtlasRegions.create(catalog);
  assert.deepEqual(JSON.parse(JSON.stringify(browser.regions)), model.regions);
  assert.equal(browser.introducedCount, model.introducedCount);
  assert.equal(browser.plannedCount, model.plannedCount);
  assert.equal(isolated.AtlasMathIndex, undefined);
});

test('atlas panels distinguish bounded introductions from genuine gaps and link actual destinations', () => {
  const explorer = Explorer.create(catalog);
  for (const topic of model.topics) {
    const panel = explorer.panelMarkup({ regionId: topic.regionId, topicId: topic.id });
    if (topic.introducedCount) assert.match(panel, /Introductions by concept/);
    if (topic.plannedCount) assert.match(panel, /still need a dedicated introduction/);
    for (const concept of [...topic.introducedConcepts, ...topic.plannedConcepts]) {
      for (const card of concept.startingPoints)
        assert.ok(panel.includes('href="' + card.href + '"'));
      if (concept.definitionHref)
        assert.ok(panel.includes('href="' + concept.definitionHref + '"'));
    }
  }
  for (const slug of ['complex-logarithm', 'vector-space', 'phase-space', 'continuity']) {
    const concept = model.getConcept('math:concept:' + slug);
    if (!concept.available) assert.equal(concept.introduced, false, slug);
  }
  for (const slug of ['variable', 'real-number', 'sample-space', 'event']) {
    const concept = model.getConcept('math:concept:' + slug);
    assert.ok(concept.available || concept.introduced, slug);
    assert.ok(model.search(slug.replaceAll('-', ' ')).length, slug);
  }
});

test('a partial collection can expose a concept introduction without inventing a direct lesson', () => {
  const card = catalog.cards.find(card => card.slug === 'algebraic-symbolism');
  const partial = Explorer.create({ ...catalog, cards: [card] });
  const topic = partial.areas.getTopic('foundations:mathematical-language');
  assert.equal(topic.availableCount, 0);
  assert.ok(topic.introducedCount > 0);
  const panel = partial.panelMarkup({ regionId: topic.regionId, topicId: topic.id });
  assert.match(panel, /Start with an introduction below/);
  assert.doesNotMatch(panel, /There is no lesson here yet/);
  assert.match(panel, /href="#card\/algebraic-symbolism"/);
  const overview = partial.panelMarkup({});
  assert.ok(overview.includes('0 lessons · ' + topic.introducedCount + ' introductions'));
});
