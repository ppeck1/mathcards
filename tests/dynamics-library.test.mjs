import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Models = require('../src/models.js');
const Modules = require('../src/playground-modules.js');
const Stories = require('../src/story-library.js');
const Previews = require('../src/card-previews.js');
const Regions = require('../src/atlas-regions.js');
const Order = require('../src/learning-order.js');
require('../src/catalog.js');
const catalog = globalThis.AtlasCatalog;
const slugs = ['heat-conduction', 'heat-engine-efficiency', 'passive-membrane', 'synaptic-decay'];
const read = name => fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('four quantitative experiments share the installed host, atlas and learner sequence', () => {
  const areas = Regions.create(catalog);
  const ordered = Order.order(catalog.cards);
  for (const slug of slugs) {
    const card = catalog.cards.find(row => row.slug === slug);
    assert.ok(card, slug);
    assert.equal(card.interactive.mode || 'quantitative', 'quantitative');
    assert.equal(card.examples.length, 5);
    assert.equal(ordered.filter(row => row.slug === slug).length, 1);
    assert.ok(areas.regions.some(region => region.availableCards.some(row => row.slug === slug)));
    const module = Modules.get(slug);
    assert.ok(module, slug);
    assert.deepEqual(
      module.views.map(view => view.id),
      ['geometry', 'graph']
    );
    assert.ok(module.ports.some(port => port.direction === 'output' && port.key === 'output'));
    const a = Modules.createInstance(slug, { slot: 'dynamics-a' });
    const b = Modules.createInstance(slug, { slot: 'dynamics-b' });
    const before = b.getParameters();
    const control = module.controls[0];
    assert.equal(a.setParameters({ [control.key]: control.max }).valid, true);
    assert.deepEqual(
      b.getParameters(),
      before,
      'Independent slots retain independent input state.'
    );
    assert.ok(a.evaluate().valid && b.evaluate().valid);
    a.destroy();
    b.destroy();
  }
});

test('stories, formulas and both views use the same quantities and model outputs', () => {
  for (const slug of slugs) {
    const parameters = Models.defaults(slug),
      result = Models.evaluate(slug, parameters);
    const story = Stories.forSlug(slug);
    assert.ok(story && result.valid, slug);
    assert.deepEqual(story.parameters, parameters);
    assert.equal(story.variables.length, Object.keys(parameters).length);
    for (const stage of story.calculation) {
      for (const [, key] of stage.template.matchAll(/\{\{([^}]+)\}\}/g))
        assert.ok(Object.hasOwn(result, key) || Object.hasOwn(parameters, key), slug + ': ' + key);
    }
    const instance = Modules.createInstance(slug, { slot: 'connected-' + slug, parameters });
    for (const view of ['geometry', 'graph']) {
      const markup = instance.render(view, { id: 'connected-' + slug });
      assert.match(markup, /<svg/);
      assert.doesNotMatch(markup, /NaN|Infinity|undefined/);
      assert.match(markup, /data-quantity="[^"]*\boutput\b/);
    }
    const geometry = instance.render('geometry', { id: 'marks-' + slug });
    const marks = new Set(
      [...geometry.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/))
    );
    for (const key of Object.keys(parameters))
      assert.ok(marks.has(key), slug + ': live mark for ' + key);
    const preview = Previews.render(slug, { id: 'preview-' + slug, title: slug });
    assert.match(preview, /<svg/);
    assert.doesNotMatch(preview, /NaN|Infinity|undefined/);
    assert.match(preview, /data-preview-quantity="output"/);
    instance.destroy();
  }
});

test('explicit subject extensions retain the original guide and attributed book evidence', () => {
  const context = vm.createContext({});
  vm.runInContext(read('src/subject-inventory-data.js'), context);
  const subject = context.AtlasSubjectInventoryData;
  const crosswalk = JSON.parse(read('content/planning/eight-book-crosswalk.json'));
  const supplied = JSON.parse(
    read('content/planning/eight-book-subject-inventory-v1.json').replace(/^\uFEFF/, '')
  );
  for (const [concept, slug] of [
    ['heat-and-work', 'heat-conduction'],
    ['heat-engines', 'heat-engine-efficiency'],
    ['membrane-potentials', 'passive-membrane'],
    ['synapses', 'synaptic-decay']
  ]) {
    const base = crosswalk.links.find(row => row.concept_id === concept);
    const row = subject.concepts.find(row => row.id === concept);
    assert.ok(base.cards.includes(concept), 'The guide remains the base introduction.');
    assert.ok(base.quantitative_extensions.some(extension => extension.card === slug));
    assert.ok(row.cards.includes(concept) && row.cards.includes(slug));
    assert.deepEqual(
      JSON.parse(JSON.stringify(row.evidence)),
      supplied.concepts.find(row => row.id === concept).book_evidence
    );
    assert.equal(row.status, base.status);
  }
});

test('the prepared index resolves actual new-card terms and literal forms', () => {
  const context = vm.createContext({});
  vm.runInContext(read('src/math-index-data.js'), context);
  const Index = require('../src/math-index.js').hydrate(context.AtlasMathIndexData);
  for (const slug of slugs) {
    const card = catalog.cards.find(row => row.slug === slug);
    const readers = Index.forCard(slug);
    assert.ok(readers.length, slug);
    for (const symbol of card.grammar.symbols)
      assert.ok(
        readers.some(reader =>
          reader.usedBy.some(
            use => use.slug === slug && use.contexts.some(context => context.token === symbol.token)
          )
        ),
        slug + ': ' + symbol.token
      );
  }
});

test('new authored files retain valid Unicode and never own an animation clock', () => {
  for (const family of ['thermal-dynamics', 'neural-dynamics']) {
    for (const suffix of ['', '-stories', '-previews', '-terms']) {
      const source = read('src/' + family + suffix + '.js');
      assert.doesNotMatch(
        source,
        /\uFFFD|\u00C2[\u0080-\u00BF]|\u00E2[\u0080-\u00BF\u2000-\u206F]|\u00CE[\u0080-\u00BF\u2000-\u206F]/
      );
      assert.doesNotMatch(source, /requestAnimationFrame|setInterval\s*\(|setTimeout\s*\(/);
    }
  }
});

test('new electrical unit readers are scoped and numeric-unit text is actually audited', () => {
  const Notation = require('../src/math-notation.js');
  for (const [token, slug, reader] of [
    ['mV', 'passive-membrane', 'neural-dynamics-unit-mv'],
    ['nS', 'synaptic-decay', 'neural-dynamics-unit-ns'],
    ['pA', 'synaptic-decay', 'neural-dynamics-unit-pa']
  ]) {
    assert.ok(Notation.classify(token, { kind: 'unit', slug }).includes(reader));
    assert.ok(
      Notation.classify(token, {
        kind: 'unit',
        slug: 'reference:neural-dynamics-remaining-fraction'
      }).includes(reader)
    );
    assert.ok(
      !Notation.classify(token, { kind: 'unit', slug: 'artificial-neuron' }).includes(reader)
    );
    assert.ok(
      Notation.extract('3 ' + token, { slug }).some(
        row => row.kind === 'unit' && row.token === token && row.entryIds.includes(reader)
      )
    );
  }
});

test('heat-rate dot notation and thermal units retain their physical scope', () => {
  const Notation = require('../src/math-notation.js');
  assert.ok(
    Notation.classify('\\dot', { slug: 'heat-conduction' }).includes(
      'thermal-dynamics-heat-conduction-symbol-output'
    )
  );
  assert.ok(
    !Notation.classify('\\dot', { slug: 'phase-space' }).includes(
      'thermal-dynamics-heat-conduction-symbol-output'
    )
  );
  for (const unit of ['W', 'W/m²', 'W/(m·K)', 'W/m/K', 'K/W', 'K/m'])
    assert.ok(
      Notation.classify(unit, { kind: 'unit', slug: 'heat-conduction' }).includes(
        'thermal-dynamics-heat-conduction-units'
      )
    );
});

test('the installed host receives the conservative neural interpolation policy', () => {
  for (const slug of ['passive-membrane', 'synaptic-decay']) {
    const a = { ...Models.defaults(slug), time: 0, tau: 5 };
    const b = { ...a, time: 4 * Number.MIN_VALUE };
    assert.ok(Models.evaluate(slug, a).valid && Models.evaluate(slug, b).valid);
    assert.equal(Modules.get(slug).canInterpolate(a, b), false);
    assert.equal(Modules.get(slug).canInterpolate(b, a), false);
    assert.equal(Modules.get(slug).canInterpolate(a, { ...a, time: 20 }), true);
  }
});
