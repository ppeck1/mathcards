import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Models = require('../src/models.js');
const Registry = require('../src/model-registry.js');
const Modules = require('../src/playground-modules.js');
const Stories = require('../src/story-library.js');
const Previews = require('../src/card-previews.js');
const Metadata = require('../src/continuation-metadata.js');
const Bindings = require('../src/symbol-bindings.js');
const Data = require('../src/model-data.js');
const Index = require('../src/math-index.js');
const Regions = require('../src/atlas-regions.js');
const Notebook = require('../src/notebook.js');
const Workspace = require('../src/workspace-store.js');
const Links = require('../src/workspace-links.js');
const Flow = require('../src/calculation-flow.js');
const groups = [
  ['measurement-geometry', ['euclidean-distance', 'metric-space', 'polar-coordinate']],
  ['measurement-models', ['dimensional-analysis', 'measurement-error', 'uncertainty-propagation']]
];
const ids = groups.flatMap(([, slugs]) => slugs);
const load = name => JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const cards = ids.map(id => load('content/cards/' + id + '.json'));
const context = vm.createContext({});
for (const name of ['catalog.js', 'math-index-data.js'])
  vm.runInContext(fs.readFileSync(new URL('../src/' + name, import.meta.url), 'utf8'), context);
const catalog = JSON.parse(JSON.stringify(context.AtlasCatalog));
const index = Index.hydrate(JSON.parse(JSON.stringify(context.AtlasMathIndexData)));
const close = (actual, expected) =>
  assert.ok(
    Number.isFinite(actual) &&
      Math.abs(actual - expected) <= 2e-11 * Math.max(1, Math.abs(expected)),
    actual + ' approximately ' + expected
  );
const storage = () => {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
};

test('six quantity-based lessons register through the same model, story, metadata and module boundaries', () => {
  assert.equal(new Set(ids).size, 6);
  for (const [family, slugs] of groups) {
    const declared = load('content/planning/' + family + '-integration.json');
    assert.deepEqual(declared.slugs, slugs);
    for (const id of slugs) {
      const card = cards.find(card => card.slug === id);
      const module = Modules.get(id);
      assert.ok(module && Registry.has(id) && Metadata.ids.includes(id), id);
      assert.notEqual(card.interactive.mode, 'guided', id + ' has a mathematical quantity output');
      assert.equal(module.presentationKind, 'quantitative');
      assert.equal(card.publication_status, 'draft');
      assert.equal(card.examples.length, 5);
      assert.equal(new Set(card.examples.map(example => example.title)).size, 5);
      assert.ok(card.examples.every(example => example.steps.length >= 2 && example.preset));
      assert.deepEqual(module.defaults(), Models.defaults(id));
      const p = module.defaults();
      const r = module.evaluate(p);
      assert.equal(r.valid, true);
      assert.ok(Number.isFinite(r.output));
      assert.equal(module.canInterpolate(p, p), true, id + ' unchanged valid state');
      assert.deepEqual(
        module.views.map(view => view.id),
        ['geometry', 'graph']
      );
      assert.deepEqual(module.ports, declared.ports[id]);
      assert.deepEqual(module.ports, Metadata.ports[id]);
      const numeric = module.controls
        .filter(control => control.type !== 'select')
        .map(control => control.key);
      assert.deepEqual(
        new Set(module.ports.filter(port => port.direction === 'input').map(port => port.key)),
        new Set(numeric)
      );
      const values = { ...p, ...r };
      for (const port of module.ports) {
        assert.ok(Object.hasOwn(values, port.key), id + ' port ' + port.key);
        assert.ok(
          Number.isFinite(values[port.key]) ||
            (port.direction === 'output' && values[port.key] === null),
          id + ' honest numeric/undefined port'
        );
        assert.ok(port.type && port.unit && port.description.length > 20);
      }
      assert.ok(module.ports.some(port => port.id === 'output:output'));
      const controls = card.interactive.controls.map(control => control.id).sort();
      for (const fixture of card.interactive.expected_cases) {
        assert.deepEqual(
          Object.keys(fixture.input).sort(),
          controls,
          id + ' fixture declares every input'
        );
        const result = Models.evaluate(id, fixture.input);
        assert.equal(result.status, fixture.status ?? 'valid');
        if (Object.hasOwn(fixture, 'output')) close(result.output, fixture.output);
      }
      for (const node of card.grammar.ast.nodes)
        if (node.kind === 'apply') {
          assert.equal(typeof node.function, 'string');
          assert.equal(typeof node.argument, 'string');
          assert.equal(node.arguments, undefined, id + ' uses curried unary application');
        }
    }
  }
});

test('stories, formulas and actual scene marks follow the same declared quantities', () => {
  for (const [family, slugs] of groups) {
    const declared = load('content/planning/' + family + '-integration.json');
    for (const id of slugs) {
      const card = cards.find(card => card.slug === id);
      const module = Modules.get(id);
      const story = Stories.forSlug(id);
      const p = module.defaults();
      const values = { ...p, ...module.evaluate(p) };
      assert.ok(story && Stories.linksFor(id));
      assert.deepEqual(story.parameters, p);
      assert.deepEqual(
        Flow.stages(story).map(stage => stage.role),
        ['input', 'intermediate', 'output']
      );
      const markup = module.views
        .map(view =>
          view.render(p, { id: 'measurement-binding-' + id + '-' + view.id, sceneControl: false })
        )
        .join('');
      const marked = new Set(
        [...markup.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/))
      );
      assert.ok(marked.has('output'), id + ' mathematical primary mark');
      for (const symbol of card.grammar.symbols) {
        assert.ok(Object.hasOwn(declared.bindings[id], symbol.token));
        const keys = Bindings.keysFor(id, symbol.token);
        assert.deepEqual(keys, declared.bindings[id][symbol.token]);
        for (const key of keys) {
          assert.ok(Object.hasOwn(values, key), id + ' model quantity ' + key);
          assert.ok(Stories.quantityFor(id, key), id + ' reader for ' + key);
          assert.ok(marked.has(key), id + ' actual mark for ' + key);
        }
      }
      for (const stage of story.calculation)
        for (const [, key] of stage.template.matchAll(/\{\{(\w+)\}\}/g)) {
          assert.ok(Object.hasOwn(values, key), id + ' story field ' + key);
          assert.ok(
            Number.isFinite(values[key]) || typeof values[key] === 'string' || values[key] === null
          );
          assert.ok(Stories.quantityFor(id, key));
        }
      for (const key of ['constructor', '__proto__', 'toString'])
        assert.equal(Stories.quantityFor(id, key), null);
    }
  }
});

test('views, pins, previews and sampled-data alternatives preserve separate module instances', () => {
  for (const id of ids) {
    const module = Modules.get(id);
    const a = Modules.createInstance(id, { slot: 'measurement-left' });
    const b = Modules.createInstance(id, { slot: 'measurement-right' });
    const original = b.getParameters();
    const control = module.controls.find(control => control.type !== 'select');
    const edge = original[control.key] === control.min ? control.max : control.min;
    a.setParameters({ [control.key]: edge });
    assert.deepEqual(b.getParameters(), original, id + ' instance parameters stay isolated');
    const p = a.getParameters();
    const pinned = structuredClone(original);
    const before = JSON.stringify(p);
    const output = a.evaluate().output;
    for (const compact of [false, true]) {
      const geometry = a.render('geometry', {
        compact,
        id: 'measurement-a-' + id,
        baseline: pinned,
        sceneControl: false
      });
      const graph = a.render('graph', {
        compact,
        id: 'measurement-b-' + id,
        baseline: pinned,
        sceneControl: false
      });
      assert.notEqual(geometry, graph);
      assert.match(geometry, /<svg\b/);
      assert.match(graph, /<svg\b/);
      assert.ok(geometry.includes('data-quantity="') && graph.includes('data-quantity="'));
      assert.equal(JSON.stringify(p), before);
      assert.deepEqual(pinned, original);
    }
    const preview = Previews.render(id, { id: 'measurement-preview-' + id });
    assert.ok(
      preview.includes('data-preview-output="' + module.evaluate(module.defaults()).output + '"')
    );
    assert.match(preview, /data-preview-quantity="output"/);
    assert.doesNotMatch(preview, /data-drag-param|role="slider"/);
    const data = Data.sample(module, p);
    const current = data.rows.find(row => row.current);
    assert.equal(data.valid, true);
    close(current.values.output, output);
    assert.match(Data.markup(data), /<table>/);
    a.destroy();
    b.destroy();
  }
});

test('the prepared index owns new glossary definitions and the atlas opens the dedicated cards', () => {
  const areas = Regions.create(catalog);
  for (const card of cards) {
    const installed = catalog.cards.find(row => row.slug === card.slug);
    assert.ok(installed, card.slug + ' is in the prepared catalog');
    assert.equal(installed.definition.formal_latex, card.definition.formal_latex);
    const concept = areas.getConcept(card.id);
    assert.equal(concept.available, true);
    assert.equal(concept.href, '#card/' + card.slug);
    assert.equal(concept.startingPoints, undefined);
    assert.ok(index.forCard(card.slug).length, card.slug + ' actual-use readers');
    assert.ok(card.glossary?.length, card.slug + ' explicitly owns its new local definitions');
    for (const definition of card.glossary) {
      const reader = index.get(definition.id);
      assert.ok(reader, card.slug + ' indexed ' + definition.id);
      assert.ok(
        reader.usedBy.some(
          use =>
            use.slug === card.slug &&
            use.contexts.some(
              context => context.via === 'definition' && context.location === 'Card glossary'
            )
        )
      );
      for (const symbol of definition.symbols || []) {
        const form = index.symbolCatalog().forms.find(form => form.symbol === symbol);
        assert.ok(form, card.slug + ' searchable visual symbol ' + symbol);
      }
    }
    for (const ref of card.source_refs) {
      const source = catalog.sources.find(source => source.id === ref);
      assert.ok(source, card.slug + ' source identity ' + ref);
      assert.equal(source.url, '', 'This expansion makes no online source-verification claim.');
    }
  }
});

test('notebook snapshots preserve the quantity inputs and reject edited results on replay', () => {
  const disk = storage();
  const create = store =>
    Notebook.createNotebook({ storage: store, models: Models, catalog: { cards } });
  const book = create(disk);
  for (const card of cards)
    for (const example of card.examples) {
      const saved = book.add({
        card,
        parameters: example.preset,
        text: 'Compare the declared measurement model with its worked case.'
      });
      assert.equal(saved.ok, true, card.slug + ': ' + saved.error);
      assert.deepEqual(saved.note.snapshot.parameters, example.preset);
      assert.equal(saved.note.snapshot.model_id, card.interactive.model_id);
      assert.equal(saved.note.snapshot.expression_id, card.grammar.ast.id);
      assert.equal(saved.note.snapshot.model_version, String(card.interactive.model_revision));
      assert.equal(saved.note.snapshot.renderer_version, String(card.interactive.renderer_version));
      assert.equal(saved.note.snapshot.outputs.output.kind, 'approximate');
      close(
        saved.note.snapshot.outputs.output.value,
        Models.evaluate(card.slug, example.preset).output
      );
      assert.equal(book.compatibility(saved.note).replayable, true);
    }
  const backup = book.exportBackup();
  assert.deepEqual(create(disk).list(), book.list());
  const restored = create(storage());
  assert.equal(restored.importBackup(backup, { mode: 'replace' }).ok, true);
  assert.equal(restored.exportBackup(), backup);
  const edited = JSON.parse(backup);
  edited.notes[0].snapshot.outputs.output.value += 1;
  const before = restored.exportBackup();
  assert.equal(restored.importBackup(edited, { mode: 'replace' }).ok, false);
  assert.equal(restored.exportBackup(), before);
  for (const card of cards) {
    const invalid = card.interactive.expected_cases.find(
      fixture => fixture.status === 'invalid_parameters'
    );
    assert.ok(invalid, card.slug + ' contains an invalid boundary fixture');
    assert.equal(
      book.add({
        card,
        parameters: invalid.input,
        text: 'Invalid input cannot store a stale measured answer.'
      }).ok,
      false
    );
  }
  assert.equal(book.exportBackup(), backup);
});

test('workspace backups retain both views, exact parameters and their compatible pins', () => {
  for (const id of ids) {
    const module = Modules.get(id);
    const p = module.defaults();
    const slot = (id, view) => ({
      id,
      module_id: module.id,
      module_version: module.version,
      parameters: { ...p },
      view,
      camera: 0.65,
      baseline: { ...p },
      inspector: null
    });
    const disk = storage();
    const book = Workspace.createStore({ storage: disk, modules: Modules });
    const input = {
      title: module.title,
      slots: [slot('work-0', 'geometry'), slot('work-1', 'graph')],
      connection: null
    };
    const saved = book.add(input);
    assert.equal(saved.ok, true, id + ': ' + saved.error);
    assert.deepEqual(saved.workspace.slots, input.slots);
    assert.equal(book.compatibility(saved.workspace).replayable, true);
    const backup = book.exportBackup();
    const restored = Workspace.createStore({ storage: storage(), modules: Modules });
    assert.equal(restored.importBackup(backup).ok, true);
    assert.equal(restored.exportBackup(), backup);
    const reload = Workspace.createStore({ storage: disk, modules: Modules });
    assert.deepEqual(reload.get(saved.workspace.id), saved.workspace);
  }
});

test('quantity links retain explicit semantic types and units without an implicit conversion', () => {
  for (const id of ids) {
    const module = Modules.get(id);
    const input = module.ports.find(port => port.direction === 'input');
    assert.equal(Links.compatible({ ...input, direction: 'output' }, input).valid, true);
    const changedUnit = input.unit === 'm' ? 'cm' : 'm';
    assert.equal(
      Links.compatible({ ...input, direction: 'output', unit: changedUnit }, input).code,
      'unit_mismatch'
    );
    assert.equal(
      Links.compatible(
        { ...input, direction: 'output', type: 'unrelated-measured-quantity' },
        input
      ).code,
      'type_mismatch'
    );
  }
});

test('the 192 guided introductions retain their identities, settings and reviewed content', () => {
  const records = fs
    .readdirSync(new URL('../content/cards/', import.meta.url))
    .filter(file => file.endsWith('.json'))
    .map(file => ({ raw: fs.readFileSync(new URL('../content/cards/' + file, import.meta.url)) }))
    .map(record => ({ ...record, card: JSON.parse(record.raw) }))
    .filter(record => record.card.interactive.mode === 'guided')
    .sort((a, b) => (a.card.slug < b.card.slug ? -1 : a.card.slug > b.card.slug ? 1 : 0));
  assert.equal(records.length, 192);
  const digest = createHash('sha256');
  // The pre-review snapshot and Phase 3 agree on all example IDs, controls
  // and snapshot fields. Keep this guard separate from the edited prose.
  const settings = createHash('sha256');
  for (const record of records) {
    const { id, examples, interactive } = record.card;
    settings.update(JSON.stringify([id, examples.map(e => e.id), interactive]) + '\n');
    digest
      .update(record.card.slug + String.fromCharCode(0))
      .update(record.raw)
      .update(String.fromCharCode(0));
  }
  assert.equal(
    settings.digest('hex'),
    '102294598855f1e78454a2d882e32212f1428ff72be0f207076f2d1cc499bcb0'
  );
  assert.equal(
    digest.digest('hex'),
    '6a1463e55c2495c367ef9079152ec311b4cea28d4cbc5c767bd62c57fa84c656',
    'Guide bytes and identities match the Phase 3 lesson review.'
  );
  for (const { card } of records) {
    assert.ok(!ids.includes(card.slug));
    assert.equal(Modules.get(card.slug).presentationKind, 'guided');
    assert.equal(Stories.forSlug(card.slug).presentation.guided, true);
  }
});
