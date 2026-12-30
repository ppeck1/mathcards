import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const View = require('../src/notebook-view.js');
const Notebook = require('../src/notebook.js');
const Models = require('../src/models.js');
const cards = ['function-composition', 'real-logarithm', 'derivative'].map(slug =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + slug + '.json', import.meta.url)))
);
const decode = text =>
  text.replace(
    /&(?:amp|lt|gt|quot|#39);/g,
    code =>
      ({
        '&amp;': '&',
        '&lt;': '<',
        '&gt;': '>',
        '&quot;': '"',
        '&#39;': "'"
      })[code]
  );

// Lifecycle fixture: removals really detach the focused node, as browsers do.
// Only note nodes are parsed; generic browser keyboard/AX behavior is checked
// separately by the isolated Chrome acceptance helper.
class Node {
  constructor(tag = 'div', document) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = document;
    this.children = [];
    this.listeners = new Map();
    this.dataset = {};
    this.hidden = false;
    this.disabled = false;
    this.isConnected = true;
    this.textContent = '';
    this.value = '';
    this.focusCalls = 0;
    this.htmlWrites = 0;
  }
  set innerHTML(html) {
    this.htmlWrites++;
    this.html = html;
    this.replaceChildren();
    const match = /<article[^>]*data-notebook-note="([^"]+)"/.exec(html);
    if (!match) return;
    const article = new Node('article', this.ownerDocument);
    article.dataset.notebookNote = decode(match[1]);
    const heading = new Node('h2', this.ownerDocument),
      remove = new Node('button', this.ownerDocument),
      reopen = new Node('button', this.ownerDocument);
    heading.textContent = /<h2[^>]*>([^<]+)<\/h2>/.exec(html)?.[1] || '';
    remove.dataset.delete = article.dataset.notebookNote;
    reopen.dataset.reopen = article.dataset.notebookNote;
    reopen.disabled = /data-reopen="[^"]+" disabled/.test(html);
    article.queries = new Map([
      ['[data-notebook-note-heading]', heading],
      ['[data-delete]', remove],
      ['[data-reopen]', reopen]
    ]);
    article.append(heading, reopen, remove);
    this.append(article);
  }
  get innerHTML() {
    return this.html;
  }
  get firstElementChild() {
    return this.children[0] || null;
  }
  querySelector(selector) {
    return this.queries?.get(selector) || null;
  }
  contains(node) {
    return node === this || this.children.some(child => child.contains(node));
  }
  append(...nodes) {
    for (const node of nodes) {
      if (node.parentElement)
        node.parentElement.children.splice(node.parentElement.children.indexOf(node), 1);
      node.parentElement = this;
      node.isConnected = this.isConnected;
      this.children.push(node);
    }
  }
  remove() {
    const doc = this.ownerDocument;
    if (this.contains(doc.activeElement)) doc.activeElement = doc.body;
    if (this.parentElement)
      this.parentElement.children.splice(this.parentElement.children.indexOf(this), 1);
    this.parentElement = null;
    this.isConnected = false;
  }
  replaceWith(node) {
    const parent = this.parentElement,
      index = parent.children.indexOf(this);
    this.remove();
    parent.children.splice(index, 0, node);
    node.parentElement = parent;
  }
  replaceChildren(...nodes) {
    for (const child of this.children.slice()) child.remove();
    this.append(...nodes);
  }
  addEventListener(event, handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(handler);
  }
  removeEventListener(event, handler) {
    this.listeners.get(event)?.delete(handler);
  }
  trigger(event, target = this) {
    return Promise.all([...(this.listeners.get(event) || [])].map(handler => handler({ target })));
  }
  click() {
    return this.trigger('click');
  }
  closest(selector) {
    return selector === '[data-delete],[data-reopen]' &&
      ('delete' in this.dataset || 'reopen' in this.dataset)
      ? this
      : null;
  }
  focus() {
    if (!this.disabled && !this.hidden) {
      this.ownerDocument.activeElement = this;
      this.focusCalls++;
    }
  }
}
function fresh() {
  const values = new Map();
  return Notebook.createNotebook({
    cards,
    catalog: { cards },
    models: Models,
    storage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value)
    }
  });
}
function add(book, index = 0, text = 'A private fixture observation.') {
  const result = book.add({
    card: cards[index],
    parameters: Models.defaults(cards[index].slug),
    text,
    status: 'observation'
  });
  assert.equal(result.ok, true, result.error);
  return result.note;
}
function connect(book, target, fields = {}) {
  const result = book.add({
    card: cards[0],
    parameters: { ...Models.defaults(cards[0].slug), x: 4, order: 'g_after_f' },
    text: 'Comparing two examples.',
    status: 'conjecture',
    connection: {
      target_card_id: target,
      role_mapping: '',
      preserved_features: '',
      counterexample_attempt: '',
      unresolved_conditions: '',
      ...fields
    }
  });
  assert.equal(result.ok, true, result.error);
  return result.note;
}
function fixture(book = fresh()) {
  const doc = { activeElement: null, createElement: tag => new Node(tag, doc) };
  doc.body = new Node('body', doc);
  doc.activeElement = doc.body;
  const selectors = [
    '[data-notebook-empty]',
    '[data-notebook-notes]',
    '[data-notebook-warning]',
    '#notebook-title',
    '#import-file',
    '#restore',
    '#undo-notebook-delete',
    '#notebook-status',
    '#notebook-error',
    '#recover-notebook',
    '#reload-notebook',
    '[data-notebook-pagination]',
    '#notebook-prev',
    '#notebook-next',
    '#notebook-page-count',
    '#backup',
    '#markdown'
  ];
  const nodes = Object.fromEntries(selectors.map(selector => [selector, new Node('div', doc)]));
  const element = new Node('section', doc);
  element.querySelector = selector => nodes[selector];
  const host = { innerHTML: '', querySelector: () => element },
    downloads = [],
    messages = [],
    reopened = [];
  let changed = 0;
  const controller = View.mount(host, {
    notebook: book,
    cards,
    download: (...args) => downloads.push(args),
    onMessage: text => messages.push(text),
    onReopen: id => reopened.push(id),
    onChange: () => changed++
  });
  const list = nodes['[data-notebook-notes]'];
  const article = id => list.children.find(node => node.dataset.notebookNote === id);
  const action = (id, kind) => article(id).querySelector('[data-' + kind + ']');
  const activate = (id, kind, focus = true) => {
    const button = action(id, kind);
    if (focus) button.focus();
    return list.trigger('click', button);
  };
  return {
    book,
    host,
    doc,
    nodes,
    controller,
    list,
    downloads,
    messages,
    reopened,
    article,
    action,
    activate,
    get changed() {
      return changed;
    }
  };
}

test('a full Notebook renders thirty entries at a time and keyboard page actions focus the new reading', async () => {
  const book = fresh(),
    original = add(book),
    backup = JSON.parse(book.exportBackup());
  backup.notes = Array.from({ length: 2000 }, (_, index) => ({
    ...structuredClone(original),
    id: 'note:paged-' + index,
    snapshot: { ...structuredClone(original.snapshot), id: 'snapshot:paged-' + index }
  }));
  assert.equal(book.importBackup(backup, { mode: 'replace' }).ok, true);
  const h = fixture(book);
  try {
    assert.equal(h.nodes['[data-notebook-notes]'].children.length, 30);
    assert.equal(h.nodes['#notebook-prev'].disabled, true);
    assert.equal(h.nodes['#notebook-page-count'].textContent, '1–30 of 2000 entries');
    await h.nodes['#notebook-next'].trigger('click');
    assert.equal(h.nodes['[data-notebook-notes]'].children.length, 30);
    assert.equal(h.nodes['#notebook-page-count'].textContent, '31–60 of 2000 entries');
    assert.equal(
      h.doc.activeElement,
      h.article('note:paged-30').querySelector('[data-notebook-note-heading]')
    );
    await h.nodes['#notebook-prev'].trigger('click');
    assert.equal(h.nodes['#notebook-page-count'].textContent, '1–30 of 2000 entries');
  } finally {
    h.controller.destroy();
  }
});

test('pending locked deletion disables repeated writes and disposal cancels it before stored data changes', async () => {
  let release,
    requests = 0;
  const values = new Map();
  const book = Notebook.createNotebook({
    catalog: { cards },
    models: Models,
    storage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value)
    },
    lockManager: {
      request(_name, _settings, action) {
        requests++;
        return new Promise(resolve => {
          release = () => resolve(action());
        });
      }
    }
  });
  const saved = add(book),
    h = fixture(book);
  await h.activate(saved.id, 'delete');
  assert.equal(h.nodes['#restore'].disabled, true);
  assert.equal(h.action(saved.id, 'delete').disabled, true);
  await h.activate(saved.id, 'delete');
  assert.equal(requests, 1);
  const messages = h.messages.length;
  h.controller.destroy();
  release();
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(book.count(), 1);
  assert.equal(h.messages.length, messages);
});

test('portable markup names the private picker and connects preserved-revision explanations', () => {
  assert.match(
    View.markup(),
    /<label[^>]*for="import-file"[^>]*>Choose a notebook JSON backup<\/label>/
  );
  assert.match(View.markup(), /type="file" tabindex="-1"/);
  assert.match(
    View.markup(),
    /id="notebook-status" role="status" aria-live="polite" aria-atomic="true"/
  );
  const book = fresh(),
    note = add(book, 0, '<img src=x onerror=alert(1)>');
  const html = View.noteMarkup(note, { cards, notebook: book });
  assert.doesNotMatch(html, /<img|onerror="/);
  assert.match(html, /&lt;img/);
  const old = { ...note, snapshot: { ...note.snapshot, content_revision: 'preserved-old' } };
  const historical = View.noteMarkup(old, { cards, notebook: book });
  assert.match(historical, /disabled aria-describedby="notebook-note-[^"]+-compatibility"/);
  assert.match(historical, /matching Atlas release/);
});

test('the empty notebook leads with the recipe and keeps Import and recovery outside Backup', t => {
  const view = fixture();
  t.after(() => view.controller.destroy());
  const html = view.host.innerHTML;
  assert.equal(view.nodes['[data-notebook-empty]'].hidden, false);
  assert.match(html, /data-notebook-empty[\s\S]*href="#card\/ratio-scale">Try Ratio &amp; scale/);
  assert.ok(html.indexOf('href="#card/ratio-scale"') < html.indexOf('id="restore"'));
  const [before, exports] = html.split('<details data-notebook-exports>');
  for (const id of ['restore', 'reload-notebook', 'recover-notebook', 'undo-notebook-delete'])
    assert.ok(before.includes('id="' + id + '"'));
  assert.match(exports, /<summary>Backup and export options<\/summary>/);
  const options = exports.split('</details>')[0];
  assert.match(options, /id="backup"/);
  assert.match(options, /id="markdown"/);
});

test('notes show a local date and reopen action before the exact preserved state', () => {
  const notebook = fresh(),
    note = add(notebook),
    before = notebook.exportBackup();
  const html = View.noteMarkup(note, { cards, notebook });
  const [reading, state] = html.split('<summary class="fine">Preserved experiment state</summary>');
  const date = new Date(note.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' });
  assert.ok(reading.includes('<time datetime="' + note.created_at + '">' + date + '</time>'));
  assert.ok(reading.includes(note.text));
  assert.ok(reading.includes('data-reopen="' + note.id + '"'));
  const visible = reading.replace(/<[^>]+>/g, '');
  assert.ok(!visible.includes(note.created_at));
  assert.ok(!visible.includes(note.snapshot.content_revision));
  assert.ok(!visible.includes('model ' + note.snapshot.model_version));
  assert.ok(state.includes(note.created_at));
  assert.deepEqual(JSON.parse(decode(/<pre[^>]*>([\s\S]+?)<\/pre>/.exec(state)[1])), note.snapshot);
  assert.equal(notebook.exportBackup(), before);
});

test('a saved connection shows the linked lesson outside the disclosure and keeps the source experiment', () => {
  const source = fresh(),
    note = connect(source, cards[1].id, {
      role_mapping: 'Inputs < 2\nOutputs > 0',
      preserved_features: 'Order & signs',
      counterexample_attempt: 'Try zero',
      unresolved_conditions: 'Check the base'
    }),
    backup = source.exportBackup(),
    notebook = fresh();
  assert.ok(notebook.importBackup(backup).ok);
  const restored = notebook.get(note.id);
  const html = View.noteMarkup(restored, { cards, notebook });
  assert.ok(
    html.includes('<a data-notebook-connection href="#card/real-logarithm">' + cards[1].title)
  );
  assert.ok(html.indexOf('data-notebook-connection') < html.indexOf('<details>'));
  assert.match(
    html,
    /<dt>Which roles correspond\?<\/dt><dd class="note-text">Inputs &lt; 2\nOutputs &gt; 0/
  );
  assert.match(
    html,
    /<dt>What seems to be preserved\?<\/dt><dd class="note-text">Order &amp; signs/
  );
  assert.match(html, /<dt>A counterexample to try<\/dt><dd class="note-text">Try zero/);
  assert.match(html, /<dt>Conditions still unresolved<\/dt><dd class="note-text">Check the base/);
  assert.ok(html.includes('data-reopen="' + note.id + '" aria-label='));
  assert.deepEqual(restored, note);
  assert.equal(notebook.exportBackup(), backup);
});

test('target-only connections link directly and freeform connections keep just the filled fields', () => {
  const notebook = fresh();
  const targetOnly = View.noteMarkup(connect(notebook, cards[2].id), { cards, notebook });
  assert.match(targetOnly, /data-notebook-connection href="#card\/derivative"/);
  assert.doesNotMatch(targetOnly, /<dl>|Connection notes/);
  const freeform = View.noteMarkup(
    connect(notebook, null, { preserved_features: 'Same shape', role_mapping: '   ' }),
    { cards, notebook }
  );
  assert.match(freeform, /<summary>Possible connection<\/summary>/);
  assert.match(freeform, /What seems to be preserved\?.*Same shape/);
  assert.doesNotMatch(freeform, /Which roles|data-notebook-connection|unavailable in this edition/);
  assert.doesNotMatch(View.noteMarkup(add(notebook), { cards, notebook }), /note-connection/);
});

test('unavailable connection targets remain readable but cannot supply a navigation URL', () => {
  const notebook = fresh(),
    note = connect(notebook, 'retired"><img src=x>', { counterexample_attempt: '<script>' });
  const html = View.noteMarkup(note, { cards, notebook });
  assert.match(
    html,
    /unavailable in this edition\. <code>retired&quot;&gt;&lt;img src=x&gt;<\/code>/
  );
  assert.match(html, /A counterexample to try.*&lt;script&gt;/);
  assert.doesNotMatch(html, /<img|<script|href=|data-notebook-connection/);
  assert.ok(html.includes('data-reopen="' + note.id + '" aria-label='));
  const old = {
    ...note,
    snapshot: { ...note.snapshot, content_revision: 'retired' },
    connection: { ...note.connection, target_card_id: cards[1].id }
  };
  const available = View.noteMarkup(old, { cards, notebook });
  assert.match(available, /data-notebook-connection href="#card\/real-logarithm"/);
  assert.match(available, /disabled aria-describedby=/);
});

test('Delete focuses stable Undo and undo restores the exact record without replacing newer notes', async t => {
  const book = fresh(),
    first = add(book),
    view = fixture(book);
  t.after(() => view.controller.destroy());
  assert.equal(view.nodes['[data-notebook-empty]'].hidden, true);
  await view.activate(first.id, 'delete');
  const undo = view.nodes['#undo-notebook-delete'];
  assert.equal(view.doc.activeElement, undo);
  assert.equal(undo.hidden, false);
  assert.equal(view.nodes['[data-notebook-empty]'].hidden, false);
  assert.equal(book.list().length, 0);
  const second = add(book, 1, 'A newer observation.');
  view.controller.refresh();
  await undo.trigger('click');
  assert.deepEqual(book.get(first.id), first);
  assert.deepEqual(book.get(second.id), second);
  assert.equal(
    view.doc.activeElement,
    view.article(first.id).querySelector('[data-notebook-note-heading]')
  );
  assert.equal(undo.hidden, true);
  assert.equal(view.nodes['[data-notebook-empty]'].hidden, true);
  assert.equal(view.changed, 2);
  assert.match(view.nodes['#notebook-status'].textContent, /Deletion undone/);
});

test('Undo restores only its own deleted note while preserving external additions and deletions', async t => {
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
  const lockManager = { request: (_name, _options, action) => Promise.resolve().then(action) };
  const create = () =>
    Notebook.createNotebook({ storage, catalog: { cards }, models: Models, lockManager });
  const book = create(),
    first = add(book),
    second = add(book, 1),
    outside = create();
  const view = fixture(book);
  t.after(() => view.controller.destroy());
  await view.activate(first.id, 'delete');
  assert.equal(outside.reload().ok, true);
  assert.equal((await outside.removeAsync(second.id)).ok, true);
  const third = await outside.addAsync({
    card: cards[2],
    parameters: Models.defaults(cards[2].slug),
    text: 'A different tab added this.',
    status: 'observation'
  });
  assert.equal(third.ok, true);
  await view.nodes['#undo-notebook-delete'].trigger('click');
  assert.deepEqual(book.get(first.id), first);
  assert.equal(
    book.get(second.id),
    null,
    'Undo must not resurrect an unrelated note deleted outside this tab'
  );
  assert.deepEqual(book.get(third.note.id), third.note);
  assert.deepEqual(
    create()
      .list()
      .map(note => note.id)
      .sort(),
    [first.id, third.note.id].sort()
  );
});

test('unchanged note DOM, disclosure state and other focused controls survive a deletion and refresh', async t => {
  const book = fresh(),
    first = add(book),
    second = add(book, 1),
    view = fixture(book);
  t.after(() => view.controller.destroy());
  const retained = view.article(second.id),
    focused = view.action(second.id, 'reopen');
  retained.disclosureOpen = true;
  focused.focus();
  await view.activate(first.id, 'delete', false);
  assert.equal(view.article(second.id), retained);
  assert.equal(retained.disclosureOpen, true);
  assert.equal(view.doc.activeElement, focused);
  view.controller.refresh();
  assert.equal(view.article(second.id), retained);
  assert.equal(view.doc.activeElement, focused);
  await view.activate(second.id, 'reopen');
  assert.deepEqual(view.reopened, [second.id]);
});

test('a valid import merges typed records, focuses a note heading and clears the file input', async t => {
  const source = fresh(),
    record = add(source, 2),
    view = fixture();
  t.after(() => view.controller.destroy());
  const button = view.nodes['#restore'],
    picker = view.nodes['#import-file'];
  button.focus();
  await button.trigger('click');
  picker.files = [{ size: 500, text: async () => source.exportBackup() }];
  picker.value = 'fixture.json';
  await picker.trigger('change');
  assert.deepEqual(view.book.get(record.id), record);
  assert.equal(view.nodes['[data-notebook-empty]'].hidden, true);
  assert.equal(view.changed, 1);
  assert.equal(picker.value, '');
  assert.equal(
    view.doc.activeElement,
    view.article(record.id).querySelector('[data-notebook-note-heading]')
  );
  assert.match(view.nodes['#notebook-status'].textContent, /Backup imported/);
});

test('the file picker restores exported 1,000, 1,001 and 2,000-note backups including saved views', async () => {
  const source = fresh(),
    seed = add(source),
    backup = JSON.parse(source.exportBackup()),
    limit = 8 * 1024 * 1024;
  seed.snapshot.viewport = {
    version: 1,
    view: 'graph',
    camera: 0.35,
    baseline: { ...seed.snapshot.parameters, x: 1.5 },
    inspector: null
  };
  for (const count of [1000, 1001, 2000]) {
    backup.notes = Array.from({ length: count }, (_, index) => ({
      ...seed,
      id: 'note:import-' + index,
      snapshot: { ...seed.snapshot, id: 'snapshot:import-' + index }
    }));
    if (count === 2000) {
      // UTF-8 bytes, not JS string length, determine if indentation can fit.
      const padding = Math.floor((limit - Buffer.byteLength(JSON.stringify(backup))) / (2 * count));
      for (const entry of backup.notes) entry.text += 'π'.repeat(padding);
      assert.ok(Buffer.byteLength(JSON.stringify(backup, null, 2)) > limit);
    }
    const loaded = source.importBackup(backup, { mode: 'replace' });
    assert.equal(loaded.ok, true, loaded.error);
    const raw = source.exportBackup(),
      size = Buffer.byteLength(raw),
      view = fixture();
    try {
      assert.ok(size <= limit);
      const picker = view.nodes['#import-file'];
      picker.files = [{ size, text: async () => raw }];
      await picker.trigger('change');
      assert.equal(view.nodes['#notebook-error'].textContent, '');
      assert.equal(view.book.count(), count);
      assert.equal(view.book.exportBackup(), raw);
      assert.equal(view.list.children.length, 30);
      assert.equal(view.changed, 1);
    } finally {
      view.controller.destroy();
    }
  }
});

test('oversize, malformed, unreadable and cancelled imports retain data and return focus to Import', async t => {
  const book = fresh();
  add(book);
  const before = book.exportBackup(),
    view = fixture(book);
  t.after(() => view.controller.destroy());
  const button = view.nodes['#restore'],
    picker = view.nodes['#import-file'];
  let reads = 0;
  for (const file of [
    {
      size: 8 * 1024 * 1024 + 1,
      text: async () => {
        reads++;
        return '{}';
      }
    },
    { size: 12, text: async () => '{not-json' },
    {
      size: 12,
      text: async () => {
        throw new Error('unreadable');
      }
    }
  ]) {
    button.focus();
    await button.trigger('click');
    picker.files = [file];
    await picker.trigger('change');
    assert.equal(view.doc.activeElement, button);
    assert.equal(book.exportBackup(), before);
    assert.ok(view.nodes['#notebook-error'].textContent);
    assert.equal(picker.value, '');
  }
  assert.equal(reads, 0);
  button.focus();
  await button.trigger('click');
  picker.focus();
  await picker.trigger('cancel');
  assert.equal(view.doc.activeElement, button);
  assert.equal(view.changed, 0);
});

test('an import finishing after focus moves does not interrupt another Notebook control', async t => {
  const incoming = fresh();
  add(incoming);
  const view = fixture();
  t.after(() => view.controller.destroy());
  const button = view.nodes['#restore'],
    picker = view.nodes['#import-file'];
  let resolve;
  button.focus();
  await button.trigger('click');
  picker.files = [
    {
      size: 100,
      text: () =>
        new Promise(done => {
          resolve = done;
        })
    }
  ];
  const pending = picker.trigger('change');
  view.nodes['#backup'].focus();
  resolve(incoming.exportBackup());
  await pending;
  assert.equal(view.book.list().length, 1);
  assert.equal(view.doc.activeElement, view.nodes['#backup']);
});

test('cancel, supersession and disposal invalidate pending reads before they can import or announce', async () => {
  const incoming = fresh();
  add(incoming);
  for (const operation of ['cancel', 'supersede', 'destroy']) {
    const view = fixture(),
      button = view.nodes['#restore'],
      picker = view.nodes['#import-file'];
    let resolve;
    button.focus();
    await button.trigger('click');
    picker.files = [
      {
        size: 100,
        text: () =>
          new Promise(done => {
            resolve = done;
          })
      }
    ];
    const pending = picker.trigger('change');
    if (operation === 'cancel') await picker.trigger('cancel');
    else if (operation === 'supersede') await button.trigger('click');
    else view.controller.destroy();
    resolve(incoming.exportBackup());
    await pending;
    assert.equal(view.book.list().length, 0);
    assert.equal(view.changed, 0);
    assert.equal(view.messages.length, 0);
    view.controller.destroy();
    assert.equal(
      [...Object.values(view.nodes)].reduce(
        (count, node) =>
          count + [...node.listeners.values()].reduce((n, values) => n + values.size, 0),
        0
      ),
      0
    );
  }
});

test('exports use the current record set and report success without changing focus or storage', async t => {
  const book = fresh(),
    first = add(book),
    view = fixture(book);
  t.after(() => view.controller.destroy());
  const before = book.exportBackup();
  for (const selector of ['#backup', '#markdown']) {
    const button = view.nodes[selector];
    button.focus();
    await button.trigger('click');
    assert.equal(view.doc.activeElement, button);
  }
  assert.deepEqual(JSON.parse(view.downloads[0][1]).notes, [first]);
  assert.equal(view.downloads[0][2], 'application/json');
  assert.match(view.downloads[1][1], /private fixture observation/);
  assert.equal(view.downloads[1][2], 'text/markdown');
  assert.equal(book.exportBackup(), before);
  assert.equal(view.changed, 0);
});

test('unreadable stored bytes keep a named recovery action and download unchanged', async t => {
  const raw = '{not-an-openable-notebook';
  const book = Notebook.createNotebook({
    storage: {
      getItem: () => raw,
      setItem() {
        throw new Error('Unopened stored bytes must not be overwritten.');
      }
    },
    catalog: { cards },
    models: Models
  });
  const view = fixture(book);
  t.after(() => view.controller.destroy());
  assert.equal(view.nodes['[data-notebook-warning]'].hidden, false);
  assert.match(view.nodes['[data-notebook-warning]'].textContent, /left untouched/);
  const recover = view.nodes['#recover-notebook'];
  assert.equal(recover.hidden, false);
  recover.focus();
  await recover.trigger('click');
  assert.equal(view.doc.activeElement, recover);
  assert.deepEqual(view.downloads, [['expression-atlas-recovery.json', raw, 'application/json']]);
  assert.equal(view.changed, 0);
});

test('preserved unavailable revisions stay readable/exportable and cannot call the replay host', async t => {
  const source = fresh();
  add(source);
  const raw = JSON.parse(source.exportBackup());
  raw.notes[0].snapshot.content_revision = 'older';
  const book = fresh();
  assert.equal(book.importBackup(raw).ok, true);
  const view = fixture(book);
  t.after(() => view.controller.destroy());
  const note = book.list()[0];
  assert.equal(view.action(note.id, 'reopen').disabled, true);
  await view.activate(note.id, 'reopen', false);
  assert.deepEqual(view.reopened, []);
  await view.nodes['#backup'].trigger('click');
  assert.deepEqual(JSON.parse(view.downloads[0][1]), raw);
});

test('empty refresh keeps the same empty-state DOM and mounted status regions', t => {
  const view = fixture();
  t.after(() => view.controller.destroy());
  const writes = view.list.htmlWrites,
    status = view.nodes['#notebook-status'];
  view.controller.refresh();
  view.controller.refresh();
  assert.equal(view.list.htmlWrites, writes);
  assert.equal(view.nodes['#notebook-status'], status);
});
