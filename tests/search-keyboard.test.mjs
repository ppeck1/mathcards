import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url),
  Search = require('../src/atlas-search.js');

function fixture({ compact = true, kind, entryCount = 3 } = {}) {
  const document = {
    activeElement: null,
    listeners: new Map(),
    addEventListener(type, fn) {
      this.listeners.set(type, fn);
    },
    removeEventListener(type, fn) {
      if (this.listeners.get(type) === fn) this.listeners.delete(type);
    }
  };
  class Node {
    constructor(attrs = {}, parent = null) {
      this.attrs = { ...attrs };
      this.parentElement = parent;
      this.hidden = false;
      this.disabled = false;
      this.value = '';
      this.listeners = new Map();
      this._html = '';
      this.nodes = [];
      this.textContent = '';
    }
    getAttribute(key) {
      return this.attrs[key] ?? null;
    }
    setAttribute(key, value) {
      this.attrs[key] = String(value);
    }
    hasAttribute(key) {
      return Object.hasOwn(this.attrs, key);
    }
    get tabIndex() {
      return Number(this.attrs.tabindex ?? 0);
    }
    set tabIndex(value) {
      this.attrs.tabindex = String(value);
    }
    contains(target) {
      for (let item = target; item; item = item.parentElement) if (item === this) return true;
      return false;
    }
    closest(selector) {
      return selector
        .split(',')
        .some(part =>
          part === 'a' ? this.hasAttribute('href') : this.hasAttribute(part.slice(1, -1))
        )
        ? this
        : null;
    }
    focus() {
      const previous = document.activeElement;
      if (previous === this) return;
      document.activeElement = this;
      if (previous && host.contains(previous))
        host.emit('focusout', previous, { relatedTarget: this });
      if (host.contains(this)) host.emit('focusin', this);
    }
    addEventListener(type, fn) {
      this.listeners.set(type, fn);
    }
    removeEventListener(type, fn) {
      if (this.listeners.get(type) === fn) this.listeners.delete(type);
    }
    emit(type, target = this, extra = {}) {
      const event = {
        type,
        target,
        prevented: false,
        preventDefault() {
          this.prevented = true;
        },
        ...extra
      };
      this.listeners.get(type)?.(event);
      return event;
    }
    set innerHTML(value) {
      this._html = value;
      this.nodes = [
        ...value.matchAll(
          /<a(?: class="[^"]+")? data-search-hit href="([^"]+)"(?: tabindex="([^"]+)")?(?: (data-search-all))?/g
        )
      ].map(
        match =>
          new Node(
            {
              href: match[1],
              'data-search-hit': '',
              ...(match[2] === undefined ? {} : { tabindex: match[2] }),
              ...(match[3] ? { 'data-search-all': '' } : {})
            },
            this
          )
      );
    }
    get innerHTML() {
      return this._html;
    }
    querySelectorAll(selector) {
      return selector === '[data-search-hit]'
        ? [
            ...this.nodes,
            ...(this.children?.flatMap(child => child.querySelectorAll(selector)) || [])
          ]
        : [];
    }
  }
  const host = new Node(),
    toggle = new Node({ 'data-search-toggle': '', 'aria-expanded': 'false' }, host),
    input = new Node({ 'data-search-input': '' }, host),
    results = new Node({}, host),
    content = compact ? new Node({}, results) : results,
    status = new Node({}, host),
    clear = new Node({ 'data-search-clear': '' }, host);
  if (compact) results.children = [content];
  const kinds = ['all', 'term', 'card', 'area'].map(
    value => new Node({ 'data-search-kind': value }, host)
  );
  host.querySelector = selector =>
    ({
      '[data-search-toggle]': toggle,
      '[data-search-input]': input,
      '[data-search-results]': results,
      '[data-search-content]': content,
      '[data-search-status]': status,
      '[data-search-clear]': clear
    })[selector];
  host.querySelectorAll = selector => (selector === '[data-search-kind]' ? kinds : []);
  let proseReads = 0,
    searches = 0;
  const cards = [
    {
      slug: 'math-card',
      title: 'Math card',
      get purpose() {
        proseReads++;
        return 'Mathematics lesson.';
      }
    }
  ];
  const entries = Array.from({ length: entryCount }, (_, i) => i + 1).map(number => ({
    id: 'math-' + number,
    title: 'Math ' + number,
    definition: 'Read mathematics ' + number,
    symbols: ['x' + number],
    aliases: ['math'],
    usedBy: [{ slug: 'math-card' }]
  }));
  const model = Search.create({
    cards,
    index: {
      search(query) {
        searches++;
        return query === 'math' ? entries : [];
      }
    }
  });
  const opened = [],
    navigation = [],
    followed = [],
    prior = globalThis.document;
  globalThis.document = document;
  const view = model.mount(host, {
    compact,
    kind,
    onOpen: value => opened.push(value),
    onNavigate: value => navigation.push(value),
    onFollow: href => followed.push({ href, popupOpen: !results.hidden })
  });
  const dispose = () => {
    view.destroy();
    if (prior === undefined) delete globalThis.document;
    else globalThis.document = prior;
  };
  const type = value => {
    input.value = value;
    return host.emit('input', input);
  };
  const key = (target, value, extra = {}) => host.emit('keydown', target, { key: value, ...extra });
  return {
    host,
    toggle,
    input,
    results,
    content,
    status,
    clear,
    kinds,
    document,
    model,
    view,
    type,
    key,
    opened,
    navigation,
    followed,
    dispose,
    resultButton: (attribute, value) => new Node({ [attribute]: String(value) }, results),
    reads: () => ({ proseReads, searches }),
    links: () => results.querySelectorAll('[data-search-hit]')
  };
}

test('empty mount and focus stay lazy; reopening the same popup keeps its actual links', t => {
  const f = fixture();
  t.after(f.dispose);
  f.input.focus();
  assert.deepEqual(f.reads(), { proseReads: 0, searches: 0 });
  f.key(f.input, 'Escape');
  assert.equal(f.status.textContent, '');
  assert.deepEqual(f.reads(), { proseReads: 0, searches: 0 });
  f.type('math');
  const nodes = f.links(),
    counts = f.reads();
  assert.ok(nodes.length > 1);
  assert.ok(counts.proseReads > 0);
  f.view.close();
  f.host.emit('focusin', f.input);
  assert.deepEqual(f.links(), nodes);
  assert.deepEqual(f.reads(), counts);
  assert.equal(f.input.getAttribute('aria-expanded'), null);
  assert.match(f.status.textContent, /suggestions available/);
});

test('compact arrows enter suggestions and Escape returns to the query without reopening', t => {
  const f = fixture();
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  const nodes = f.links();
  assert.equal(f.key(f.input, 'ArrowDown').prevented, true);
  assert.equal(f.document.activeElement, nodes[0]);
  f.key(nodes[0], 'End');
  assert.equal(f.document.activeElement, nodes.at(-1));
  f.key(nodes.at(-1), 'Home');
  assert.equal(f.document.activeElement, nodes[0]);
  f.key(nodes[0], 'ArrowUp');
  assert.equal(f.document.activeElement, f.input);
  f.key(f.input, 'ArrowDown');
  f.key(nodes[0], 'Escape');
  assert.equal(f.document.activeElement, f.input);
  assert.equal(f.results.hidden, true);
  assert.equal(f.input.getAttribute('aria-expanded'), null);
  assert.equal(f.status.textContent, 'Suggestions closed.');
  assert.equal(f.input.value, 'math');
  assert.deepEqual(f.links(), nodes);
  const beforeReopen = f.reads();
  f.key(f.input, 'ArrowDown');
  assert.match(f.status.textContent, /suggestions available/);
  assert.deepEqual(f.reads(), beforeReopen);
});

test('browser and composition shortcuts remain native while plain query Enter opens all', t => {
  const f = fixture();
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  for (const extra of [
    { ctrlKey: true },
    { altKey: true },
    { metaKey: true },
    { isComposing: true },
    { defaultPrevented: true }
  ]) {
    assert.equal(f.key(f.input, 'Enter', extra).prevented, false);
    assert.equal(f.key(f.input, 'Escape', extra).prevented, false);
  }
  assert.deepEqual(f.opened, []);
  assert.equal(f.results.hidden, false);
  assert.equal(f.key(f.input, 'Enter').prevented, true);
  assert.deepEqual(f.opened, ['math']);
  assert.equal(f.results.hidden, true);
  const link = f.links()[0];
  assert.equal(f.key(link, 'Enter', { ctrlKey: true }).prevented, false);
});

test('full results have one Tab entry and endpoints move focus without intercepting Tab or native Enter', t => {
  const f = fixture({ compact: false });
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  assert.equal(f.links().filter(link => link.tabIndex === 0).length, 1);
  f.key(f.input, 'Enter');
  assert.equal(f.document.activeElement, f.links()[0]);
  f.key(f.links()[0], 'End');
  const last = f.links().at(-1);
  assert.equal(f.document.activeElement, last);
  assert.equal(last.tabIndex, 0);
  assert.equal(f.links().filter(link => link.tabIndex === 0).length, 1);
  assert.equal(f.key(last, 'Tab').prevented, false);
  assert.equal(f.key(last, 'Enter').prevented, false);
  assert.equal(f.key(last, 'Home', { ctrlKey: true }).prevented, false);
  f.key(last, 'Home');
  assert.equal(f.document.activeElement, f.links()[0]);
});

test('full filter and clear retain controls and give focus a safe target when Clear disables itself', t => {
  const f = fixture({ compact: false });
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  const term = f.kinds[1];
  term.focus();
  f.host.emit('click', term);
  assert.equal(f.view.getState().kind, 'term');
  assert.equal(f.document.activeElement, term);
  assert.equal(f.links().filter(link => link.tabIndex === 0).length, 1);
  f.clear.focus();
  f.host.emit('click', f.clear);
  assert.equal(f.document.activeElement, f.input);
  assert.equal(f.clear.disabled, true);
  assert.equal(f.view.getState().kind, 'term');
  assert.equal(f.input.value, '');
  assert.equal(f.navigation.at(-1), '');
  assert.match(f.content.innerHTML, /Start with a symbol/);
  f.type('unlisted');
  assert.equal(f.links().length, 0);
  assert.equal(f.status.textContent, 'No matching results.');
  f.key(f.input, 'Escape');
  assert.equal(f.input.value, '');
  assert.equal(f.document.activeElement, f.input);
});

test('show all and page turns focus results and preserve the query and filter', t => {
  const f = fixture({ compact: false, entryCount: 51 });
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  function activate(attribute, value) {
    assert.ok(f.content.innerHTML.includes(attribute + '="' + value + '"'));
    const button = f.resultButton(attribute, value);
    button.focus();
    f.host.emit('click', button);
    assert.equal(f.document.activeElement, f.links()[0]);
    assert.equal(f.links().filter(link => link.tabIndex === 0).length, 1);
    assert.equal(f.kinds[1].getAttribute('aria-pressed'), 'true');
  }
  activate('data-search-show', 'term');
  assert.equal(f.links().length, 25);
  activate('data-search-page', 2);
  assert.deepEqual(f.view.getState(), { query: 'math', kind: 'term', page: 2 });
  assert.match(f.status.textContent, /Page 2 of 3/);
  assert.equal(f.links()[0].getAttribute('href'), '#index/math-26');
  assert.match(f.model.markup(f.view.getState()), /Showing 26–50/);
  activate('data-search-page', 3);
  assert.equal(f.links().length, 1);
  activate('data-search-page', 2);
  f.input.focus();
  assert.equal(f.view.getState().page, 2);
  f.type('edited');
  assert.deepEqual(f.view.getState(), { query: 'edited', kind: 'term', page: 1 });
});

test('outside dismissal and route cleanup do not steal focus or leave live listeners', t => {
  const f = fixture();
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  const other = {
    focus() {
      f.document.activeElement = this;
    }
  };
  other.focus();
  f.document.listeners.get('pointerdown')({ target: other });
  assert.equal(f.results.hidden, true);
  assert.equal(f.document.activeElement, other);
  f.host.emit('focusin', f.input);
  assert.equal(f.results.hidden, false);
  f.host.emit('focusout', f.input, { relatedTarget: other });
  assert.equal(f.results.hidden, true);
  f.view.close();
  assert.equal(f.document.activeElement, other);
  f.view.destroy();
  assert.equal(f.host.listeners.size, 0);
  assert.equal(f.document.listeners.size, 0);
});

test('a validated initial result kind restores without warming providers and unavailable kinds fall back to Everything', t => {
  for (const [kind, expected] of [
    ['card', 'card'],
    ['term', 'term'],
    ['subject', 'all'],
    ['unknown', 'all']
  ]) {
    const f = fixture({ compact: false, kind });
    assert.equal(f.view.getState().kind, expected);
    assert.deepEqual(f.reads(), { proseReads: 0, searches: 0 });
    f.input.focus();
    assert.deepEqual(f.reads(), { proseReads: 0, searches: 0 });
    const html = f.model.markup({ query: 'math', kind });
    assert.ok(html.includes('data-search-kind="' + expected + '" aria-pressed="true"'));
    if (expected === 'card') {
      assert.match(html, /<h2>Lessons<\/h2>/);
      assert.doesNotMatch(html, /<h2>Definitions & notation<\/h2>/);
    }
    f.dispose();
  }
});

test('plain compact links request a meaningful handoff before closing while modified and new-context links remain native', t => {
  const f = fixture();
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  const link = f.links()[0];
  for (const extra of [
    { ctrlKey: true },
    { metaKey: true },
    { altKey: true },
    { shiftKey: true },
    { button: 1 },
    { defaultPrevented: true }
  ]) {
    assert.equal(f.host.emit('click', link, extra).prevented, false);
    assert.equal(f.results.hidden, false);
    assert.deepEqual(f.followed, []);
  }
  for (const [name, value] of [
    ['download', ''],
    ['target', '_blank']
  ]) {
    link.setAttribute(name, value);
    assert.equal(f.host.emit('click', link).prevented, false);
    assert.equal(f.results.hidden, false);
    assert.deepEqual(f.followed, []);
    delete link.attrs[name];
  }
  assert.equal(f.host.emit('click', link).prevented, false);
  assert.deepEqual(f.followed, [{ href: link.getAttribute('href'), popupOpen: true }]);
  assert.equal(f.results.hidden, true);
});

test('compact search preserves a query and returns to the trigger after dismissing suggestions', t => {
  const f = fixture();
  t.after(f.dispose);
  f.host.emit('click', f.toggle);
  assert.equal(f.document.activeElement, f.input);
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'true');
  f.type('math');
  f.key(f.input, 'Escape');
  assert.equal(f.results.hidden, true);
  assert.equal(f.document.activeElement, f.input);
  f.key(f.input, 'Escape');
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(f.document.activeElement, f.toggle);
  f.host.emit('click', f.toggle);
  assert.equal(f.input.value, 'math');
  assert.equal(f.results.hidden, false);
  f.view.close();
  assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');
});

test('plain See all delegates to the same open callback as query Enter instead of hiding a focused same-hash link', t => {
  const f = fixture();
  t.after(f.dispose);
  f.input.focus();
  f.type('math');
  const link = f.links().at(-1);
  assert.equal(link.hasAttribute('data-search-all'), true);
  assert.equal(f.host.emit('click', link, { ctrlKey: true }).prevented, false);
  assert.equal(f.results.hidden, false);
  assert.deepEqual(f.opened, []);
  assert.equal(f.host.emit('click', link).prevented, true);
  assert.deepEqual(f.opened, ['math']);
  assert.deepEqual(f.followed, []);
  assert.equal(f.results.hidden, true);
});
