import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Notebook from '../src/notebook.js';
import Workspaces from '../src/workspace-store.js';
import models from '../src/models.js';
import modules from '../src/playground-modules.js';
import storyLibrary from '../src/story-library.js';

// Use the shipped format fixtures so this also runs in archives without Git.
const load = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const catalog = ['function-composition', 'real-logarithm', 'stereo-vision'].map(slug =>
  load('content/cards/' + slug + '.json')
);
function disk() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
}
const notebook = (storage = disk(), registry = modules) =>
  Notebook.createNotebook({ storage, catalog, models, modules: registry, storyLibrary });
const workbench = (storage = disk(), registry = modules) =>
  Workspaces.createStore({ storage, modules: registry });
function saved(result) {
  assert.equal(result.ok, true, result.error);
  return result;
}

const graph = {
  view: 'graph',
  camera: 0.37,
  baseline: { ...models.defaults('function-composition'), x: -1.25 },
  inspector: null
};
const observation = {
  card: catalog[0].id,
  text: 'Try the reverse order at the same input.',
  parameters: { ...models.defaults('function-composition'), order: 'g_after_f', x: Math.PI },
  viewState: graph,
  connection: {
    ...load('examples/notebook-format-fixture.json').notes[0].connection,
    target_card_id: catalog[1].id
  }
};

test('legacy numeric viewports coexist with named graphs and Story steps after reimport', async () => {
  const archive = load('examples/notebook-format-fixture.json');
  const old = archive.notes[0];
  old.snapshot.viewport = { xMin: -4.75, xMax: 3.25 };
  const storage = disk();
  const source = notebook(storage);
  saved(await source.importBackupAsync(archive));
  const pinned = saved(await source.addAsync(observation)).note;
  const step = {
    version: 1,
    presentation: 'story',
    step: 1,
    focus: 'intermediate',
    quantities: ['caseExpression2'],
    camera: 0.65,
    inspector: null
  };
  const story = saved(
    await source.addAsync({
      card: catalog[2].id,
      text: 'Check the camera scale before reading the depth.',
      parameters: { stage: 2, example: 'case-2' },
      viewState: step
    })
  ).note;
  const receiver = notebook();
  saved(await receiver.importBackupAsync(notebook(storage).exportBackup()));
  assert.deepEqual(receiver.list(), [old, pinned, story]);
  assert.equal(receiver.viewState(old.id).viewState, null);
  assert.deepEqual(receiver.viewState(pinned.id).viewState, graph);
  assert.deepEqual(receiver.get(pinned.id).connection, observation.connection);
  assert.deepEqual(receiver.viewState(story.id).viewState, step);

  // A copy missing the visual state must not overwrite an existing note on merge.
  const stripped = JSON.parse(receiver.exportBackup());
  stripped.notes[1].snapshot.viewport = {};
  assert.equal((await receiver.importBackupAsync(stripped)).ok, false);
  assert.deepEqual(receiver.list(), [old, pinned, story]);
});

test('a reader lacking a saved graph cannot replace mixed Notebook data with a partial copy', async () => {
  const storage = disk();
  const source = notebook(storage);
  saved(await source.importBackupAsync(load('examples/notebook-format-fixture.json')));
  saved(await source.addAsync(observation));
  const raw = storage.getItem(Notebook.storageKey);
  // Restrict the installed view list to exercise the current recovery path.
  const limited = notebook(storage, {
    get: slug => ({ ...modules.get(slug), views: [{ id: 'geometry' }] })
  });
  assert.equal(limited.status().recoveryAvailable, true);
  assert.equal(limited.exportRecovery(), raw);
  const edit = saved(await limited.addAsync({ card: catalog[0].id, text: 'Separate draft' }));
  assert.equal(edit.persistence, 'memory');
  for (const mode of ['merge', 'replace']) {
    assert.equal((await limited.importBackupAsync(raw, { mode })).ok, false);
    assert.deepEqual(limited.list(), [edit.note]);
  }
  assert.equal(storage.getItem(Notebook.storageKey), raw);
  const recovered = notebook();
  saved(await recovered.importBackupAsync(limited.exportRecovery()));
  assert.deepEqual(recovered.list(), source.list());
});

test('a missing Workbench module preserves both slots and the link until a matching reader returns', async () => {
  const archive = load('examples/workspace-format-fixture.json');
  const original = archive.workspaces[0];
  const storage = disk();
  const limited = workbench(storage, {
    get: slug => (slug === original.slots[1].module_id ? null : modules.get(slug))
  });
  saved(await limited.importBackupAsync(archive));
  assert.equal(limited.compatibility(original.id).replayable, false);
  assert.deepEqual(JSON.parse(limited.exportBackup()), archive);
  const current = workbench(storage);
  assert.equal(current.compatibility(original.id).replayable, true);
  assert.deepEqual(current.get(original.id), original);
  const pair = saved(
    await current.addAsync({
      title: 'Opposite orders with independent cameras',
      slots: ['graph', 'spatial'].map((view, i) => ({
        id: 'work-' + i,
        module_id: 'function-composition',
        module_version: modules.get('function-composition').version,
        parameters: i ? observation.parameters : models.defaults('function-composition'),
        ...graph,
        view,
        camera: i ? 0.87 : 0.37
      }))
    })
  ).workspace;
  const receiver = workbench();
  saved(await receiver.importBackupAsync(current.exportBackup()));
  assert.deepEqual(receiver.list(), [original, pair]);
});
