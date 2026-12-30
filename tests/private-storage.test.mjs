import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Notebook = require('../src/notebook.js');
const Workspaces = require('../src/workspace-store.js');
const Models = require('../src/models.js');
const Modules = require('../src/playground-modules.js');
const Stories = require('../src/story-library.js');
const PrivateStorage = require('../src/private-storage.js');
const cards = [
  'function-composition',
  'fractal-geometry',
  'chaos-theory',
  'sphere-measurement'
].map(slug =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + slug + '.json', import.meta.url)))
);
const catalog = { cards };
const disk = () => {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
};
function locks() {
  const tails = new Map();
  let active = 0,
    maximum = 0;
  return {
    get maximum() {
      return maximum;
    },
    request(name, options, action) {
      assert.equal(options.mode, 'exclusive');
      const task = (tails.get(name) || Promise.resolve()).then(async () => {
        if (options.signal?.aborted) throw new Error('aborted');
        maximum = Math.max(maximum, ++active);
        try {
          return await action();
        } finally {
          active--;
        }
      });
      tails.set(
        name,
        task.catch(() => {})
      );
      return task;
    }
  };
}
const book = (storage, extra = {}) =>
  Notebook.createNotebook({
    storage,
    models: Models,
    modules: Modules,
    storyLibrary: Stories,
    catalog,
    lockManager: null,
    ...extra
  });
const note = (index = 0) => ({
  card: cards[index],
  text: 'Synthetic private-store test.',
  parameters: Models.defaults(cards[index].slug)
});
const slot = (id, slug = 'function-composition') => {
  const module = Modules.get(slug);
  return {
    id,
    module_id: slug,
    module_version: module.version,
    parameters: module.defaults(),
    view: 'graph',
    camera: 0.4,
    baseline: null,
    inspector: null
  };
};
const workspace = title => ({ title, slots: [slot('work-0'), slot('work-1')], connection: null });

test('Notebook preserves full graph, pin, camera, fractal zoom, chaos inspection and story reading position', () => {
  const storage = disk(),
    first = book(storage);
  const views = [
    {
      view: 'graph',
      camera: 0.37,
      baseline: { ...Models.defaults('function-composition'), x: 1.25 },
      inspector: null
    },
    {
      view: 'geometry',
      camera: 0.4,
      baseline: Models.defaults('fractal-geometry'),
      inspector: { kind: 'fractal', version: 1, zoom: 8.75, compare: true }
    },
    {
      view: 'graph',
      camera: 0.3,
      baseline: null,
      inspector: { kind: 'chaos', version: 1, traceExpanded: true }
    },
    {
      version: 1,
      presentation: 'story',
      camera: 0.24,
      inspector: null,
      step: 2,
      focus: 'output',
      quantities: ['radius', 'volume']
    }
  ];
  const notes = views.map((viewState, index) => {
    const saved = first.add({ ...note(index), viewState });
    assert.equal(saved.ok, true, saved.error);
    return saved.note;
  });
  views[0].camera = 0.9;
  const loaded = book(storage);
  assert.equal(loaded.count(), 4);
  for (let i = 0; i < notes.length; i++) {
    const expected = i === 0 ? { ...views[0], camera: 0.37 } : views[i];
    assert.deepEqual(loaded.get(notes[i].id), notes[i]);
    assert.equal(loaded.viewState(notes[i]).valid, true);
    assert.deepEqual(loaded.viewState(notes[i]).viewState, expected);
  }
  const imported = book(disk());
  assert.equal(imported.importBackup(first.exportBackup()).ok, true);
  assert.deepEqual(imported.list(), first.list());
});

test('queued object imports snapshot the full note list while preserving nested array and accessor guards', async () => {
  const source = book(disk()),
    receiver = book(disk(), { lockManager: locks() }),
    seed = source.add(note()).note,
    backup = JSON.parse(source.exportBackup());
  backup.notes = Array.from({ length: 2000 }, (_, index) => ({
    ...seed,
    id: 'note:' + index,
    snapshot: { ...seed.snapshot, id: 'snapshot:' + index }
  }));
  const imported = receiver.importBackupAsync(backup);
  backup.notes.at(-1).text = 'Edited while waiting';
  const result = await imported;
  assert.equal(result.ok, true, result.error);
  assert.equal(receiver.count(), 2000);
  assert.equal(receiver.get('note:1999').text, seed.text);
  const before = receiver.exportBackup();
  backup.notes.push(seed);
  assert.match((await receiver.importBackupAsync(backup)).error, /2,000/);
  backup.notes.length = 1;
  backup.notes[0].snapshot.viewport = {
    version: 1,
    view: 'graph',
    camera: 0.5,
    baseline: null,
    inspector: { notes: Array(1001).fill(1) }
  };
  assert.match((await receiver.importBackupAsync(backup)).error, /Saved view data/);
  let accessed = false;
  Object.defineProperty(backup, 'notes', {
    get() {
      accessed = true;
      return [];
    }
  });
  assert.equal((await receiver.importBackupAsync(backup)).ok, false);
  assert.equal(accessed, false);
  assert.equal(receiver.exportBackup(), before);
});

test('legacy numeric viewports and old revisions remain portable without fabricating visual replay', () => {
  const original = book(disk());
  original.add(note());
  const data = JSON.parse(original.exportBackup());
  data.notes[0].snapshot.viewport = { version: 1, view: 2, zoom: 3 };
  const legacy = book(disk());
  assert.equal(legacy.importBackup(data).ok, true);
  assert.equal(legacy.viewState(legacy.list()[0]).viewState, null);
  data.notes[0].snapshot.viewport = {
    version: 1,
    view: 'graph',
    camera: 0.4,
    baseline: null,
    inspector: null
  };
  data.notes[0].snapshot.content_revision = 'older';
  const preserved = book(disk());
  assert.equal(preserved.importBackup(data).ok, true);
  assert.equal(preserved.viewState(preserved.list()[0]).valid, false);
  assert.deepEqual(preserved.list()[0].snapshot.viewport, data.notes[0].snapshot.viewport);
});

test('invalid saved views reject atomically and accessors remain inert', () => {
  const b = book(disk());
  b.add(note());
  const before = b.exportBackup();
  const valid = { view: 'graph', camera: 0.4, baseline: null, inspector: null };
  for (const change of [
    v => {
      v.camera = 99;
    },
    v => {
      v.view = 'missing';
    },
    v => {
      v.baseline = { x: 1 };
    },
    v => {
      v.inspector = { execute: 'code' };
    },
    v => {
      v.extra = 1;
    }
  ]) {
    const v = structuredClone(valid);
    change(v);
    assert.equal(b.add({ ...note(), viewState: v }).ok, false);
    assert.equal(b.exportBackup(), before);
  }
  let reads = 0;
  const hostile = { ...valid };
  Object.defineProperty(hostile, 'camera', {
    enumerable: true,
    get() {
      reads++;
      return 0.5;
    }
  });
  assert.equal(b.add({ ...note(), viewState: hostile }).ok, false);
  assert.equal(reads, 0);
  const badStory = {
    version: 1,
    presentation: 'story',
    camera: 0.2,
    step: 99,
    focus: 'output',
    quantities: [],
    inspector: null
  };
  assert.equal(b.add({ ...note(3), viewState: badStory }).ok, false);
  assert.equal(b.exportBackup(), before);
});

test('cooperating simultaneous Notebook and workspace appends serialize and retain both records', async () => {
  for (const kind of ['notebook', 'workspace']) {
    const storage = disk(),
      manager = locks();
    const create = () =>
      kind === 'notebook'
        ? book(storage, { lockManager: manager })
        : Workspaces.createStore({ storage, modules: Modules, lockManager: manager });
    const a = create(),
      b = create();
    const result = await Promise.all([
      a.addAsync(kind === 'notebook' ? note() : workspace('A')),
      b.addAsync(kind === 'notebook' ? note(1) : workspace('B'))
    ]);
    assert.ok(result.every(r => r.ok && r.persistence === 'local'));
    assert.equal(create().list().length, 2);
    assert.equal(manager.maximum, 1);
    assert.equal(a.status().writeSafety, 'web-locks');
  }
});

test('queued writes capture their invocation values and reject cancelled or invalid imports before mutation', async () => {
  const storage = disk(),
    manager = locks(),
    a = book(storage, { lockManager: manager });
  const command = note();
  command.parameters.x = 2;
  const result = a.addAsync(command);
  command.parameters.x = 9;
  command.text = 'changed later';
  const saved = await result;
  assert.equal(saved.note.snapshot.parameters.x, 2);
  assert.equal(saved.note.text, 'Synthetic private-store test.');
  const controller = new AbortController();
  const pending = a.addAsync(note(1), { signal: controller.signal });
  controller.abort();
  assert.equal((await pending).ok, false);
  assert.equal(book(storage).count(), 1);
  const stale = book(storage, { lockManager: manager });
  await a.addAsync(note(1));
  const local = stale.exportBackup();
  assert.equal((await stale.importBackupAsync('{bad')).ok, false);
  assert.equal(stale.exportBackup(), local);
});

test('external storage events notify without changing focused records; explicit reload and pending fallback stay safe', async () => {
  const storage = disk(),
    events = new EventTarget(),
    a = book(storage),
    b = book(storage, { eventTarget: events });
  let updates = 0;
  const unsubscribe = b.subscribe(() => updates++);
  a.add(note());
  const event = new Event('storage');
  Object.defineProperty(event, 'key', { value: Notebook.storageKey });
  events.dispatchEvent(event);
  assert.equal(updates, 1);
  assert.equal(b.count(), 0);
  assert.equal(b.status().externalChanged, true);
  assert.equal(b.reload().ok, true);
  assert.equal(b.count(), 1);
  a.add(note(1));
  b.add(note(2));
  assert.equal(b.status().persistence, 'memory');
  const pending = b.exportBackup();
  assert.equal(b.reload().ok, false);
  assert.equal(b.exportBackup(), pending);
  unsubscribe();
  b.destroy();
  events.dispatchEvent(event);
  assert.equal(updates, 3);
});

test('a failed lock or view subscriber cannot erase records or turn committed writes into false failures', async () => {
  const storage = disk(),
    b = book(storage, {
      lockManager: {
        request() {
          return Promise.reject(new Error('blocked'));
        }
      }
    });
  assert.equal((await b.addAsync(note())).ok, false);
  assert.equal(book(storage).count(), 0);
  const safe = book(storage);
  safe.subscribe(() => {
    throw new Error('removed view');
  });
  assert.equal(safe.add(note()).ok, true);
  assert.equal(book(storage).count(), 1);
  const c = PrivateStorage.create({ key: 'test', storage: null, lockManager: null });
  c.destroy();
  assert.equal(c.run(() => assert.fail()).ok, false);
});

test('opaque-origin lock rejection retains a truthful stale-check fallback for standalone files', async () => {
  const storage = disk(),
    unavailable = {
      request() {
        const error = new Error('opaque origin');
        error.name = 'SecurityError';
        throw error;
      }
    };
  const a = book(storage, { lockManager: unavailable }),
    b = book(storage, { lockManager: unavailable });
  assert.equal((await a.addAsync(note())).ok, true);
  assert.equal(a.status().writeSafety, 'stale-check');
  const pending = await b.addAsync(note(1));
  assert.equal(pending.ok, true);
  assert.equal(pending.persistence, 'memory');
  assert.equal(book(storage).count(), 1);
  assert.equal(b.count(), 1);
  const before = a.exportBackup();
  a.destroy();
  assert.equal(a.add(note()).ok, false);
  assert.equal(a.exportBackup(), before);
});

test('corruption discovered during a locked append or merge remains downloadable beside pending memory notes', async () => {
  for (const operation of ['append', 'merge']) {
    const storage = disk(),
      manager = locks(),
      current = book(storage, { lockManager: manager });
    const baseline = (await current.addAsync(note())).note;
    const source = book(disk()),
      incoming = source.add(note(1)).note;
    const corrupt = '{external corrupt bytes — δ\n';
    storage.setItem(Notebook.storageKey, corrupt);
    const result =
      operation === 'append'
        ? await current.addAsync(note(2))
        : await current.importBackupAsync(source.exportBackup());
    assert.equal(result.ok, true);
    assert.equal(result.persistence, 'memory');
    assert.equal(storage.getItem(Notebook.storageKey), corrupt);
    assert.equal(current.exportRecovery(), corrupt);
    assert.equal(current.status().recoveryAvailable, true);
    assert.match(current.status().warning, /Download the original stored data/);
    assert.equal(current.count(), 2);
    assert.deepEqual(current.get(baseline.id), baseline);
    if (operation === 'merge') assert.deepEqual(current.get(incoming.id), incoming);
    assert.equal(current.reload().ok, false, 'Pending memory notes cannot be silently replaced.');
    assert.equal(current.exportRecovery(), corrupt);
    await current.addAsync(note(3));
    assert.equal(current.count(), 3);
    assert.equal(
      current.exportRecovery(),
      corrupt,
      'Further memory saves preserve the detected raw copy.'
    );
    assert.equal(storage.getItem(Notebook.storageKey), corrupt);
    assert.equal(JSON.parse(current.exportBackup()).notes.length, 3);
  }
});

test('failed reload preserves current notes and exposes acquired raw bytes; successful repaired reload clears recovery', () => {
  const storage = disk(),
    current = book(storage);
  current.add(note());
  const before = current.exportBackup(),
    corrupt = '{new unreadable notebook δ';
  const statuses = [];
  current.subscribe(() => statuses.push(current.status()));
  storage.setItem(Notebook.storageKey, corrupt);
  const failed = current.reload();
  assert.equal(failed.ok, false);
  assert.match(failed.error, /could not be reloaded safely/);
  assert.equal(current.exportBackup(), before);
  assert.equal(current.exportRecovery(), corrupt);
  assert.equal(storage.getItem(Notebook.storageKey), corrupt);
  assert.equal(
    current.status().persistence,
    'local',
    'A failed explicit reload does not replace the readable current copy.'
  );
  assert.equal(statuses.length, 1);
  assert.equal(
    statuses[0].recoveryAvailable,
    true,
    'The mounted view can reveal its existing recovery action.'
  );
  storage.setItem(Notebook.storageKey, before);
  assert.equal(current.reload().ok, true);
  assert.equal(current.exportBackup(), before);
  assert.equal(current.exportRecovery(), null);
  assert.equal(current.status().recoveryAvailable, false);
  assert.equal(current.status().warning, null);
  assert.equal(statuses.length, 2);
});

test('an external read failure cannot invent a recovery byte stream during refresh or reload', async () => {
  const storage = disk();
  let blocked = false;
  const guarded = {
    getItem: key => {
      if (blocked) throw new Error('unreadable storage');
      return storage.getItem(key);
    },
    setItem: (key, value) => storage.setItem(key, value)
  };
  const current = book(guarded, { lockManager: locks() });
  await current.addAsync(note());
  const before = current.exportBackup();
  blocked = true;
  assert.equal(current.reload().ok, false);
  assert.equal(current.exportBackup(), before);
  assert.equal(current.exportRecovery(), null);
  assert.equal((await current.addAsync(note(1))).ok, true);
  assert.equal(current.status().persistence, 'memory');
  assert.equal(current.exportRecovery(), null);
  assert.equal(current.count(), 2);
});
