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
const slugs = [
  'divisibility-lattice',
  'lattice-projection',
  'boltzmann-populations',
  'ideal-mixing-entropy'
];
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
    assert.equal(
      a.setParameters({
        [control.key]: before[control.key] === control.max ? control.min : control.max
      }).valid,
      true
    );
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
    ['order-diagrams', 'divisibility-lattice'],
    ['lattice-homomorphisms', 'lattice-projection'],
    ['statistical-mechanics', 'boltzmann-populations'],
    ['ideal-solutions', 'ideal-mixing-entropy'],
    ['thermodynamic-entropy', 'ideal-mixing-entropy']
  ]) {
    const base = crosswalk.links.find(row => row.concept_id === concept);
    const row = subject.concepts.find(row => row.id === concept);
    const original = concept === 'thermodynamic-entropy' ? 'heat-balance' : concept;
    assert.deepEqual(base.cards, [original], 'The original introduction remains unchanged.');
    assert.ok(base.quantitative_extensions.some(extension => extension.card === slug));
    assert.ok(row.cards.includes(original) && row.cards.includes(slug));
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
  for (const family of ['order-structures', 'statistical-physics']) {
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

test('scoped notation means meet, projection and physical energy rather than unrelated meanings', () => {
  const N = require('../src/math-notation.js');
  const Terms = require('../src/math-terms.js');
  const cases = [
    ['divisibility-lattice', 'a ∧ b', 'order-structures-divisibility-lattice-meet', 'logical-and'],
    ['lattice-projection', 'a ∨ b', 'order-structures-lattice-projection-join', 'logical-or'],
    ['lattice-projection', 'φ', 'order-structures-lattice-projection-phi', 'phi'],
    ['boltzmann-populations', 'θ', 'statistical-physics-boltzmann-populations-symbol-2', 'theta'],
    [
      'boltzmann-populations',
      'g',
      'statistical-physics-boltzmann-populations-symbol-3',
      'measurement-unit-symbols'
    ],
    ['ideal-mixing-entropy', 'ΔS', 'statistical-physics-ideal-mixing-entropy-symbol-8', 'entropy'],
    [
      'ideal-mixing-entropy',
      '\\Delta G',
      'statistical-physics-ideal-mixing-entropy-symbol-9',
      'gravitational-constant'
    ]
  ];
  for (const [slug, text, wanted, wrong] of cases) {
    const report = N.audit({
      entries: Terms.entries,
      fields: [{ slug, path: 'semantic.probe', kind: 'formula', text }]
    });
    assert.equal(report.counts.unresolved, 0, text);
    const ids = report.records.flatMap(r => r.resolvedIds);
    assert.ok(ids.includes(wanted), text + ' resolves ' + wanted);
    assert.ok(!ids.includes(wrong), text + ' excludes ' + wrong);
  }
  for (const text of ['\\nu_2(a)', 'ν₂(a)'])
    assert.ok(
      N.extract(text, { slug: 'lattice-projection' }).some(r =>
        r.entryIds.includes('order-structures-lattice-projection-valuation')
      )
    );
  assert.ok(
    !N.classify('φ', { slug: 'wave-interference' }).includes(
      'order-structures-lattice-projection-phi'
    )
  );
  assert.ok(
    !N.classify('θ', { slug: 'vector-rotation' }).includes(
      'statistical-physics-boltzmann-populations-symbol-2'
    )
  );
  assert.ok(
    N.extract('2 mol', { slug: 'ideal-mixing-entropy' }).some(
      r => r.kind === 'unit' && r.entryIds.includes('mole')
    )
  );
  assert.deepEqual(N.classify('J/(mol·K)', { kind: 'unit', slug: 'ideal-mixing-entropy' }), [
    'statistical-physics-gas-constant-unit'
  ]);
});

test('every new citation can produce a complete written source record', () => {
  const sources = new Map(
    JSON.parse(read('content/sources.json')).sources.map(row => [row.id, row])
  );
  for (const slug of slugs) {
    const card = JSON.parse(read('content/cards/' + slug + '.json'));
    for (const id of card.source_refs) {
      const source = sources.get(id);
      assert.ok(source, id);
      for (const key of ['title', 'locator', 'verification', 'rights'])
        assert.ok(typeof source[key] === 'string' && source[key].trim(), id + ' ' + key);
      if (source.url) assert.match(source.url, /^https:\/\//);
      else {
        assert.equal(source.kind, 'original-offline');
        assert.equal(source.verification, 'unverified-offline');
        assert.ok(fs.existsSync(new URL('../' + source.locator, import.meta.url)));
      }
    }
  }
});
