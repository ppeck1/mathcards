import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Modules = require('../src/playground-modules.js');
const Models = require('../src/model-registry.js');
const Stories = require('../src/story-library.js');
const Previews = require('../src/card-previews.js');
const Metadata = require('../src/continuation-metadata.js');
const Regions = require('../src/atlas-regions.js');
const Index = require('../src/math-index.js');
const groups = [
  ['essential-number', ['constant', 'natural-number', 'integer', 'polynomial']],
  ['essential-space', ['vector-space', 'path-cycle', 'phase-space']],
  ['essential-change', ['complex-logarithm', 'continuity', 'local-global-optimum']]
];
const ids = groups.flatMap(([, ids]) => ids);
const load = name => JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const context = vm.createContext({});
for (const name of ['catalog.js', 'math-index-data.js'])
  vm.runInContext(fs.readFileSync(new URL('../src/' + name, import.meta.url), 'utf8'), context);
const catalog = JSON.parse(JSON.stringify(context.AtlasCatalog));
const index = Index.hydrate(JSON.parse(JSON.stringify(context.AtlasMathIndexData)));

test('all ten dedicated lessons use actual quantities through the existing module and story host', () => {
  assert.equal(new Set(ids).size, 10);
  for (const [family, slugs] of groups) {
    const installed = load('content/planning/' + family + '-integration.json');
    assert.deepEqual(installed.slugs, slugs);
    for (const id of slugs) {
      const card = load('content/cards/' + id + '.json');
      const module = Modules.get(id);
      assert.ok(Models.has(id) && Metadata.ids.includes(id), id);
      assert.notEqual(card.interactive.mode, 'guided', id + ' is quantitative');
      const p = module.defaults();
      const before = JSON.stringify(p);
      const r = module.evaluate(p);
      assert.equal(r.valid, true, id);
      assert.ok(Number.isFinite(r.output), id + ' primary quantity');
      assert.equal(module.canInterpolate(p, p), true, id + ' unchanged valid state');
      assert.equal(JSON.stringify(p), before, id + ' preserves caller inputs');
      assert.deepEqual(
        module.views.map(view => view.id),
        ['geometry', 'graph']
      );
      assert.deepEqual(module.ports, Metadata.ports[id]);
      assert.ok(module.ports.some(port => port.id === 'output:output'));
      const story = Stories.forSlug(id);
      assert.ok(story && Stories.linksFor(id), id + ' connected narrative');
      assert.deepEqual(story.parameters, p);
      const values = { ...p, ...r };
      for (const stage of story.calculation) {
        for (const [, key] of stage.template.matchAll(/\{\{(\w+)\}\}/g)) {
          const value = values[key];
          assert.ok(
            Number.isFinite(value) || (typeof value === 'string' && value.length),
            id + ' ' + key
          );
          assert.ok(Stories.quantityFor(id, key), id + ' declares ' + key);
        }
      }
      const numeric = new Set(
        module.controls.filter(control => control.type !== 'select').map(control => control.key)
      );
      assert.deepEqual(
        new Set(module.ports.filter(port => port.direction === 'input').map(port => port.key)),
        numeric
      );
      assert.equal(card.examples.length, 5);
      assert.equal(new Set(card.examples.map(example => example.title)).size, 5);
      assert.ok(card.examples.every(example => example.steps.length >= 2 && example.preset));
    }
  }
});

test('dedicated lessons supersede their old atlas routes while preserving source and book identities', () => {
  const areas = Regions.create(catalog);
  assert.equal(areas.availableCount, 367);
  assert.equal(areas.introducedCount, 40);
  assert.equal(areas.plannedCount, 0);
  for (const id of ids) {
    const concept = areas.getConcept('math:concept:' + id);
    assert.equal(concept.available, true, id);
    assert.equal(concept.href, '#card/' + id);
    assert.equal(concept.startingPoints, undefined);
    const card = catalog.cards.find(card => card.slug === id);
    assert.ok(card.source_refs.every(ref => catalog.sources.some(source => source.id === ref)));
    assert.ok(index.forCard(id).length, id + ' has searchable actual-use definitions');
  }
});

test('each dedicated lesson glossary supplies exact definition evidence to its indexed reader', () => {
  for (const id of ids) {
    const card = load('content/cards/' + id + '.json');
    for (const definition of card.glossary || []) {
      const reader = index.get(definition.id);
      assert.ok(reader, id + ' ' + definition.id + ' has an indexed definition');
      const use = reader.usedBy.find(use => use.slug === id);
      assert.ok(
        use?.contexts.some(
          context => context.via === 'definition' && context.location === 'Card glossary'
        ),
        id + ' ' + definition.id + ' retains its declared glossary ownership'
      );
    }
  }
});

test('graph path and walk readers follow the actual graph lesson rather than unrelated verification text', () => {
  const reviewed = new Set(['vector-space', 'phase-space', 'path-cycle']);
  const walk = index.get('essential-space-path-cycle-walk');
  assert.deepEqual(
    walk.usedBy.filter(use => reviewed.has(use.slug)).map(use => use.slug),
    ['path-cycle']
  );
  const paths = index.get('path-cycle');
  assert.ok(
    paths.usedBy.some(
      use => use.slug === 'path-cycle' && use.contexts.some(context => context.via === 'term')
    ),
    'The general graph-path reader links the dedicated simple-path and simple-cycle lesson.'
  );
});

test('both views and the shared preview remain independent source renderings with genuine primary marks', () => {
  for (const id of ids) {
    const module = Modules.get(id);
    const p = module.defaults();
    const geometry = Models.render(id, p, {
      id: 'essential-a-' + id,
      view: 'geometry',
      compact: true,
      sceneControl: false
    });
    const graph = Models.render(id, p, {
      id: 'essential-b-' + id,
      view: 'graph',
      compact: true,
      sceneControl: false
    });
    assert.notEqual(geometry, graph, id);
    assert.match(geometry, /<svg\b/);
    assert.match(graph, /<svg\b/);
    assert.ok(Previews.has(id));
    const preview = Previews.render(id, { id: 'essential-preview-' + id });
    const output = module.evaluate(p).output;
    assert.ok(preview.includes('data-preview-output="' + output + '"'), id);
    assert.match(preview, /data-preview-quantity="output"/);
    const other = module.defaults();
    assert.notEqual(other, p);
    assert.deepEqual(other, p);
  }
});
