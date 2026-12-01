import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Index = require('../src/math-index.js');
const rows = [
  ['addition', 'Addition', 'operations', '+'],
  ['multiplication', 'Multiplication', 'operations', '×'],
  ['subtraction', 'Subtraction', 'operations', '−'],
  ['delta', 'Delta', 'greek', 'δ']
].map(([id, title, category, symbol]) => ({
  id,
  title,
  category,
  symbols: [symbol],
  lookupAliases: [symbol],
  aliases: [title],
  readAs: title,
  definition: title + ' fixture definition.',
  example: symbol,
  usedBy: [],
  sources: [],
  relatedIds: []
}));
const index = Index.hydrate({ formatVersion: 1, entries: rows, cardSlugs: [] });
class Control {
  constructor(host, attrs = {}, parent = null) {
    this.host = host;
    this.attrs = attrs;
    this.parentElement = parent;
    this.children = [];
    this.value = '';
    this.hidden = false;
    this.open = false;
    this.focusCount = 0;
    this.textContent = '';
    this.html = '';
  }
  getAttribute(name) {
    return this.attrs[name] ?? null;
  }
  hasAttribute(name) {
    return Object.hasOwn(this.attrs, name);
  }
  setAttribute(name, value) {
    this.attrs[name] = String(value);
  }
  get tabIndex() {
    return Number(this.attrs.tabindex ?? 0);
  }
  set tabIndex(value) {
    this.attrs.tabindex = String(value);
  }
  get innerHTML() {
    return this.html;
  }
  set innerHTML(value) {
    if (this.children.includes(this.host.ownerDocument.activeElement))
      this.host.ownerDocument.activeElement = this.host.ownerDocument.body;
    this.html = value;
    if (this === this.host.nodes.list)
      this.children = [...value.matchAll(/<button[^>]*data-index-entry="([^"]+)"[^>]*>/g)].map(
        match => {
          const attrs = Object.fromEntries(
            [...match[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(x => [x[1], x[2]])
          );
          return new Control(this.host, attrs, this);
        }
      );
  }
  focus() {
    this.host.ownerDocument.activeElement = this;
    this.focusCount++;
  }
  scrollIntoView() {
    this.scrolls = (this.scrolls || 0) + 1;
  }
  contains(node) {
    return node === this || this.children.some(child => child.contains(node));
  }
  closest(selector) {
    if (selector === '.index-symbol-grid') return this.group || null;
    if (selector.split(',').some(part => this.hasAttribute(part.slice(1, -1)))) return this;
    return null;
  }
  querySelector(selector) {
    if (selector === 'summary') return this.summary;
    const id = /data-index-entry="([^"]+)"/.exec(selector)?.[1];
    return this.children.find(child => child.getAttribute('data-index-entry') === id) || null;
  }
  querySelectorAll() {
    return this.children;
  }
}
function fixture(options = {}) {
  const host = {
    ownerDocument: { body: {} },
    nodes: {},
    writes: 0,
    listeners: new Map(),
    querySelector(selector) {
      return this.nodes[/data-index-(\w+)/.exec(selector)?.[1]];
    },
    querySelectorAll(selector) {
      return selector === '[data-index-mode]'
        ? this.modes
        : selector === '[data-index-symbol]'
          ? this.symbolButtons
          : selector === '.index-symbol-grid'
            ? this.groups
            : this.nodes.letters.children;
    },
    contains(node) {
      return node?.host === this;
    },
    addEventListener(type, callback) {
      this.listeners.set(type, callback);
    },
    removeEventListener(type, callback) {
      if (this.listeners.get(type) === callback) this.listeners.delete(type);
    },
    set innerHTML(value) {
      this.html = value;
      this.writes++;
      this.nodes.list.innerHTML = /<nav class="index-entry-list"[^>]*>([\s\S]*?)<\/nav>/.exec(
        value
      )[1];
    },
    emit(type, target, extra = {}) {
      const event = {
        target,
        defaultPrevented: false,
        preventDefault() {
          this.defaultPrevented = true;
        },
        ...extra
      };
      this.listeners.get(type)?.(event);
      return event;
    }
  };
  for (const name of ['search', 'category', 'list', 'detail', 'status', 'letters', 'symbols'])
    host.nodes[name] = new Control(host);
  host.ownerDocument.activeElement = host.ownerDocument.body;
  host.modes = ['all', 'symbols', 'az'].map(mode => new Control(host, { 'data-index-mode': mode }));
  host.nodes.letters.children = ['', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(
    letter => new Control(host, { 'data-index-letter': letter }, host.nodes.letters)
  );
  host.nodes.symbols.summary = new Control(host);
  host.symbolButtons = [];
  host.groups = index.symbolCatalog().groups.map(group => {
    const control = new Control(host, {}, host.nodes.symbols);
    control.children = group.forms.map((form, index) => {
      const button = new Control(
        host,
        { 'data-index-symbol': form.symbol, tabindex: index === 0 ? '0' : '-1' },
        control
      );
      button.group = control;
      host.symbolButtons.push(button);
      return button;
    });
    return control;
  });
  host.nodes.symbols.children = host.groups;
  const navigation = [],
    controller = index.mount(host, { ...options, onNavigate: state => navigation.push(state) });
  const result = id =>
    host.nodes.list.children.find(node => node.getAttribute('data-index-entry') === id);
  return {
    host,
    controller,
    navigation,
    result,
    key: (target, key, extra) => host.emit('keydown', target, { key, ...extra })
  };
}

test('default markup has one result Tab stop and one stop per complete symbol group', () => {
  const markup = index.markup({ entryId: 'multiplication' });
  const resultButtons = [...markup.matchAll(/<button[^>]*data-index-entry="([^"]+)"[^>]*>/g)];
  assert.equal(resultButtons.length, 4);
  assert.equal(resultButtons.filter(x => x[0].includes('tabindex="0"')).length, 1);
  assert.ok(resultButtons.find(x => x[1] === 'multiplication')[0].includes('tabindex="0"'));
  const groups = [...markup.matchAll(/<div class="index-symbol-grid"[^>]*>([\s\S]*?)<\/div>/g)];
  assert.equal(groups.length, 2);
  for (const group of groups) assert.equal((group[1].match(/tabindex="0"/g) || []).length, 1);
  assert.match(markup, /role="region" aria-label="Multiplication definition"/);
  assert.match(markup, /role="status" aria-live="polite" aria-atomic="true"/);
});

test('result arrows and endpoints browse exact entries while leaving one reachable result and its definition', () => {
  const f = fixture(),
    first = f.result('addition');
  first.focus();
  assert.equal(f.key(first, 'ArrowDown').defaultPrevented, true);
  assert.equal(f.controller.getState().entryId, 'delta');
  assert.equal(f.host.ownerDocument.activeElement, f.result('delta'));
  assert.equal(f.host.nodes.detail.getAttribute('aria-label'), 'Delta definition');
  f.key(f.result('delta'), 'End');
  assert.equal(f.controller.getState().entryId, 'subtraction');
  const last = f.result('subtraction');
  f.key(last, 'ArrowDown');
  assert.equal(f.result('subtraction'), last, 'An endpoint does not replace focused DOM.');
  f.key(last, 'Home');
  assert.equal(f.controller.getState().entryId, 'addition');
  assert.equal(f.host.nodes.list.children.filter(node => node.tabIndex === 0).length, 1);
  assert.equal(f.key(f.result('addition'), 'Tab').defaultPrevented, false);
});

test('search keeps its stable control, Enter reaches the selected result, and modifiers stay available', () => {
  const f = fixture(),
    query = f.host.nodes.search;
  query.focus();
  query.value = 'multiply';
  f.host.emit('input', query);
  assert.equal(f.host.ownerDocument.activeElement, query);
  assert.equal(f.host.writes, 1);
  query.value = 'Multiplication';
  f.host.emit('input', query);
  assert.equal(f.key(query, 'Enter').defaultPrevented, true);
  assert.equal(f.host.ownerDocument.activeElement, f.result('multiplication'));
  for (const extra of [
    { altKey: true },
    { ctrlKey: true },
    { metaKey: true },
    { isComposing: true },
    { defaultPrevented: true }
  ]) {
    const before = f.controller.getState();
    f.key(query, 'Escape', extra);
    assert.deepEqual(f.controller.getState(), before);
  }
  query.focus();
  f.key(query, 'Escape');
  assert.equal(query.value, '');
  assert.equal(f.host.ownerDocument.activeElement, query);
});

test('symbol and alphabet groups move focus without silently selecting, and Escape safely closes the palette', () => {
  const f = fixture(),
    buttons = f.host.groups[0].children;
  buttons[0].focus();
  const before = f.controller.getState();
  f.key(buttons[0], 'ArrowRight');
  assert.equal(f.host.ownerDocument.activeElement, buttons[1]);
  assert.deepEqual(f.controller.getState(), before);
  assert.deepEqual(
    buttons.map(button => button.tabIndex),
    [-1, 0, -1]
  );
  f.key(buttons[1], 'End');
  assert.equal(f.host.ownerDocument.activeElement, buttons[2]);
  f.host.nodes.symbols.open = true;
  assert.equal(f.key(buttons[2], 'Escape').defaultPrevented, true);
  assert.equal(f.host.nodes.symbols.open, false);
  assert.equal(f.host.ownerDocument.activeElement, f.host.nodes.symbols.summary);
  const letters = f.host.nodes.letters.children;
  letters[0].focus();
  f.key(letters[0], 'End');
  assert.equal(f.host.ownerDocument.activeElement, letters.at(-1));
  assert.deepEqual(f.controller.getState(), before);
  f.host.emit('click', letters.at(-1), { detail: 0 });
  assert.equal(f.controller.getState().letter, 'Z');
  assert.equal(f.controller.getState().entryId, null);
});

test('pointer or keyboard result activation restores its replaced node but external selection never steals focus', () => {
  const f = fixture(),
    chosen = f.result('multiplication');
  chosen.focus();
  f.host.emit('click', chosen, { detail: 1 });
  assert.equal(f.host.ownerDocument.activeElement, f.result('multiplication'));
  f.host.nodes.search.focus();
  f.controller.select('delta');
  assert.equal(f.host.ownerDocument.activeElement, f.host.nodes.search);
  f.controller.destroy();
  assert.equal(f.host.listeners.size, 0);
  assert.equal(f.controller.select('addition'), false);
});

test('filter resets and pointer choices synchronize roving stops without resetting unrelated symbol groups', () => {
  const f = fixture(),
    letters = f.host.nodes.letters.children,
    all = letters[0],
    a = letters[1],
    [plus, times, minus] = f.host.groups[0].children;
  a.focus();
  f.host.emit('click', a, { detail: 1 });
  assert.equal(a.tabIndex, 0);
  f.host.modes[0].focus();
  f.host.emit('click', f.host.modes[0], { detail: 1 });
  assert.equal(all.tabIndex, 0);
  assert.equal(a.tabIndex, -1);
  times.focus();
  f.key(times, 'End');
  assert.equal(minus.tabIndex, 0);
  f.host.nodes.search.value = 'unlisted';
  f.host.emit('input', f.host.nodes.search);
  assert.equal(minus.tabIndex, 0, 'Unrelated typing keeps the last roving position in this group.');
  plus.focus();
  f.host.emit('click', plus, { detail: 1 });
  assert.deepEqual(
    [plus, times, minus].map(button => button.tabIndex),
    [0, -1, -1]
  );
  assert.equal(f.host.ownerDocument.activeElement, f.host.nodes.detail);
});
