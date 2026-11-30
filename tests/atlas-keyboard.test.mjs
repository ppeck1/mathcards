import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Explorer = require('../src/atlas-explorer.js');
const Concepts = require('../src/concept-atlas.js');
require('../src/catalog.js');
const input = globalThis.AtlasCatalog;
const map = Explorer.create(input);
const connections = Concepts.create({
  ...input,
  cards: input.cards.filter(card => ['function', 'linear-model', 'derivative'].includes(card.slug))
});

class Element {
  constructor(tag = 'div', attributes = {}) {
    this.tagName = tag.toUpperCase();
    this.attrs = { ...attributes };
    this.dataset = {};
    this.listeners = new Map();
    this.hidden = false;
    this.disabled = false;
    this.value = '';
    this.innerHTML = '';
    this.focusCount = 0;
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
  addEventListener(name, fn) {
    if (!this.listeners.has(name)) this.listeners.set(name, new Set());
    this.listeners.get(name).add(fn);
  }
  removeEventListener(name, fn) {
    this.listeners.get(name)?.delete(fn);
  }
  emit(type, detail = {}) {
    const event = {
      type,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...detail
    };
    for (const fn of this.listeners.get(type) || []) fn(event);
    return event;
  }
  contains(node) {
    for (let p = node; p; p = p.parentElement) if (p === this) return true;
    return false;
  }
  focus() {
    this.focusCount++;
    this.onFocus?.();
  }
  replaceChildren() {
    this.innerHTML = '';
  }
  getBoundingClientRect() {
    return { width: 1200, height: 800 };
  }
}

function mapFixture(t) {
  const pending = new Set();
  t.mock.method(globalThis, 'requestAnimationFrame', fn => {
    pending.add(fn);
    return fn;
  });
  t.mock.method(globalThis, 'cancelAnimationFrame', fn => pending.delete(fn));
  const host = new Element(),
    nodes = new Map(),
    svg = new Element('svg');
  for (const selector of [
    '.atlas-explorer',
    '.world-map',
    '[data-world-panel]',
    '[data-world-connections]',
    '[data-world-search]',
    '[data-world-results]',
    '[data-world-status]',
    '[data-world-search-status]',
    '[data-world-region-select]',
    '[data-world-topic-select]',
    '.world-head',
    '[data-world-canvas]'
  ]) {
    const node = new Element();
    node.parentElement = host;
    nodes.set(selector, node);
  }
  const canvas = nodes.get('[data-world-canvas]'),
    panel = nodes.get('[data-world-panel]'),
    heading = new Element('h2');
  heading.parentElement = panel;
  canvas.querySelector = selector => (selector === 'svg' ? svg : null);
  panel.querySelector = () => heading;
  host.querySelector = selector => nodes.get(selector) || null;
  host.querySelectorAll = () => [];
  const search = nodes.get('[data-world-search]'),
    results = nodes.get('[data-world-results]');
  search.onFocus = () => host.emit('focusin', { target: search });
  const buttons = ['structures:linear-algebra', 'computation:linear-time-algorithms'].map(id => {
    const button = new Element('button', { 'data-world-topic': id });
    button.parentElement = results;
    return button;
  });
  results.querySelectorAll = () => buttons;
  return { host, nodes, canvas, panel, heading, search, results, buttons, pending };
}
// Browsers supply these; this fixture deliberately keeps camera scheduling inert.
globalThis.requestAnimationFrame ??= () => 0;
globalThis.cancelAnimationFrame ??= () => {};

test('map search exposes brief atomic results, keyboard instructions and a non-Tab heading target', () => {
  const html = map.markup();
  assert.match(
    html,
    /data-world-search-status role="status" aria-live="polite" aria-atomic="true"/
  );
  assert.match(html, /Use Tab or arrow keys to choose a result; Escape closes results/);
  assert.match(
    map.panelMarkup(map.stateFromPath(['map', 'change', 'calculus'])),
    /<h2 tabindex="-1">/
  );
});

test('browser/composition shortcuts do not edit the camera or reset the selected territory', t => {
  const f = mapFixture(t),
    view = map.mount(f.host);
  view.selectRegion('change', { animate: false });
  const before = view.getState();
  for (const extra of [
    { ctrlKey: true },
    { altKey: true },
    { metaKey: true },
    { isComposing: true },
    { defaultPrevented: true }
  ]) {
    for (const key of ['ArrowLeft', '+', '0']) {
      const event = f.host.emit('keydown', { target: f.canvas, key, ...extra });
      assert.deepEqual(view.getState(), before);
      assert.equal(Boolean(event.defaultPrevented), Boolean(extra.defaultPrevented));
    }
  }
  view.destroy();
});

test('camera reset keeps a persistent focus target instead of the replaced SVG subtree', t => {
  const f = mapFixture(t),
    view = map.mount(f.host);
  view.selectTopic('change:calculus', { animate: false });
  const oldTopic = new Element('g');
  oldTopic.parentElement = f.canvas;
  const event = f.host.emit('keydown', { target: oldTopic, key: '0' });
  assert.equal(event.defaultPrevented, true);
  assert.equal(view.getState().regionId, null);
  assert.equal(f.canvas.focusCount, 1);
  view.destroy();
});

test('search arrows and Escape work without reopening the results through focusin', t => {
  const f = mapFixture(t),
    view = map.mount(f.host);
  f.search.value = 'linear';
  f.host.emit('input', { target: f.search });
  assert.equal(f.results.hidden, false);
  f.host.emit('keydown', { target: f.search, key: 'ArrowDown' });
  assert.equal(f.buttons[0].focusCount, 1);
  f.host.emit('keydown', { target: f.buttons[0], key: 'Escape' });
  assert.equal(f.search.focusCount, 1);
  assert.equal(
    f.results.hidden,
    true,
    'Search focusin may rebuild matches, but Escape closes that rebuilt popup.'
  );
  f.host.emit('input', { target: f.search });
  f.host.emit('keydown', { target: f.search, key: 'Enter' });
  assert.equal(view.getState().topicId, 'structures:linear-algebra');
  assert.equal(f.heading.focusCount, 1);
  f.search.value = '';
  f.host.emit('input', { target: f.search });
  assert.equal(f.nodes.get('[data-world-search-status]').textContent, '');
  view.destroy();
  for (const handlers of f.host.listeners.values()) assert.equal(handlers.size, 0);
});

function connectionFixture() {
  const host = new Element(),
    list = new Element(),
    buttons = connections.nodes.map(
      node => new Element('button', { 'data-atlas-select': node.slug, tabindex: '-1' })
    );
  list.querySelectorAll = () => buttons;
  for (const button of buttons) {
    button.parentElement = list;
    button.closest = selector => (selector === '.atlas-concept-list' ? list : button);
  }
  list.parentElement = host;
  host.querySelector = selector =>
    selector === '[data-atlas-choice]'
      ? new Element('select')
      : buttons.find(button =>
          selector.includes('"' + button.getAttribute('data-atlas-select') + '"')
        );
  return { host, list, buttons };
}

test('the long concept shortcut list has one Tab entry and describes its arrow keys', () => {
  const html = connections.markup({ selectedSlug: 'derivative' });
  const list = html.split('class="atlas-concept-list"')[1].split('</aside>')[0];
  assert.equal((list.match(/tabindex="0"/g) || []).length, 1);
  assert.equal((list.match(/tabindex="-1"/g) || []).length, connections.nodes.length - 1);
  assert.match(html, /aria-label="Concept shortcuts" aria-describedby=/);
  assert.match(html, /Use arrow keys to move among concept shortcuts, Home or End to jump/);
});

test('roving shortcuts move focus without selecting or notifying and ignore modified keys', () => {
  const f = connectionFixture(),
    notifications = [],
    view = connections.mount(f.host, {
      selectedSlug: 'function',
      onSelect: slug => notifications.push(slug)
    });
  const before = view.getState();
  for (const [key, from, to] of [
    ['ArrowDown', 0, 1],
    ['End', 1, 2],
    ['Home', 2, 0],
    ['ArrowUp', 0, 2]
  ]) {
    const event = f.host.emit('keydown', { target: f.buttons[from], key });
    assert.equal(event.defaultPrevented, true);
    assert.ok(f.buttons[to].focusCount > 0);
    assert.equal(f.buttons.filter(button => button.getAttribute('tabindex') === '0').length, 1);
    assert.deepEqual(view.getState(), before);
    assert.deepEqual(notifications, []);
  }
  const focused = f.buttons.map(button => button.focusCount);
  f.host.emit('keydown', { target: f.buttons[0], key: 'End', ctrlKey: true });
  assert.deepEqual(
    f.buttons.map(button => button.focusCount),
    focused
  );
  view.destroy();
  for (const handlers of f.host.listeners.values()) assert.equal(handlers.size, 0);
});

test('mobile concept reading order follows the visual layout and retains focused shortcuts on resize', t => {
  const previous = globalThis.matchMedia,
    listeners = new Set();
  const media = {
    matches: true,
    addEventListener: (_type, fn) => listeners.add(fn),
    removeEventListener: (_type, fn) => listeners.delete(fn)
  };
  globalThis.matchMedia = () => media;
  t.after(() => {
    if (previous === undefined) delete globalThis.matchMedia;
    else globalThis.matchMedia = previous;
  });
  const f = connectionFixture(),
    layout = new Element(),
    index = new Element(),
    focus = new Element(),
    document = { activeElement: null };
  const children = [index, focus];
  Object.defineProperties(layout, {
    firstElementChild: { get: () => children[0] },
    lastElementChild: { get: () => children.at(-1) }
  });
  const move = (node, first) => {
    children.splice(children.indexOf(node), 1);
    if (first) children.unshift(node);
    else children.push(node);
    document.activeElement = null;
  };
  layout.append = node => move(node, false);
  layout.prepend = node => move(node, true);
  f.host.ownerDocument = document;
  const query = f.host.querySelector.bind(f.host);
  f.host.querySelector = selector =>
    selector === '.atlas-layout' ? layout : selector === '.atlas-index' ? index : query(selector);
  const shortcut = f.buttons[0];
  shortcut.parentElement = index;
  shortcut.isConnected = true;
  shortcut.onFocus = () => {
    document.activeElement = shortcut;
  };
  const view = connections.mount(f.host, { selectedSlug: 'function' });
  assert.deepEqual(
    children,
    [focus, index],
    'The long shortcut index follows the focused lesson on narrow screens.'
  );
  shortcut.focus();
  media.matches = false;
  for (const fn of listeners) fn();
  assert.deepEqual(children, [index, focus]);
  assert.equal(
    document.activeElement,
    shortcut,
    'Moving the same index node must return focus after DOM reparenting.'
  );
  assert.equal(listeners.size, 1);
  view.destroy();
  assert.equal(listeners.size, 0);
});
