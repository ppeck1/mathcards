import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url),
  Inventory = require('../src/subject-inventory.js');
const records = Array.from({ length: 25 }, (_, i) => ({
  id: 'subject-' + i,
  label: 'Fixture ' + i,
  scopeNote: 'A bounded fixture subject.',
  status: 'draft-introduction',
  subjects: ['area'],
  cards: ['card-' + i],
  evidence: [
    { book_id: i % 2 ? 'other' : 'book', evidence_status: 'confirmed_scope', source_ids: [] }
  ]
}));
const model = Inventory.create({
  data: {
    formatVersion: 1,
    books: [
      { id: 'book', title: 'Fixture book' },
      { id: 'other', title: 'Other book' }
    ],
    subjects: [{ id: 'area', label: 'Fixture area' }],
    concepts: records,
    sources: []
  },
  cards: records.map((_, i) => ({ slug: 'card-' + i, title: 'Card ' + i }))
});

function fixture(options = {}) {
  const doc = { activeElement: null },
    callbacks = [];
  class Node {
    constructor(attrs = {}, parent = null) {
      this.attrs = attrs;
      this.parentElement = parent;
      this.ownerDocument = doc;
      this.value = '';
      this.textContent = '';
      this.focusCount = 0;
    }
    getAttribute(key) {
      return this.attrs[key] ?? null;
    }
    matches(selector) {
      return Object.hasOwn(this.attrs, selector.slice(1, -1));
    }
    closest(selector) {
      return this.matches(selector) ? this : this.parentElement?.closest?.(selector) || null;
    }
    focus() {
      doc.activeElement = this;
      this.focusCount++;
    }
    remove() {
      if (this === results.more) results.more = null;
      this.parentElement = null;
    }
  }
  let host;
  const results = new Node({ 'data-subject-results': '' }),
    count = new Node({ 'data-subject-count': '' });
  const controls = Object.fromEntries(
    ['query', 'area', 'book', 'status'].map(key => [key, new Node({ ['data-subject-' + key]: '' })])
  );
  const reset = new Node({ 'data-subject-reset': '' });
  let resultHTML = '';
  function parseCards(html) {
    return [
      ...html.matchAll(/<article\b[\s\S]*?data-subject-heading="([^"]+)"[\s\S]*?<\/article>/g)
    ].map(match => {
      const card = new Node({}, results);
      card.heading = new Node({ 'data-subject-heading': match[1] }, card);
      card.evidence = { open: false };
      return card;
    });
  }
  Object.defineProperty(results, 'innerHTML', {
    get: () => resultHTML,
    set(html) {
      for (const card of results.cards || []) card.parentElement = null;
      if (results.more) results.more.parentElement = null;
      if (results.clear) results.clear.parentElement = null;
      resultHTML = html;
      results.cards = parseCards(html);
      results.more = html.includes('data-subject-more')
        ? new Node({ 'data-subject-more': '' }, results)
        : null;
      results.clear = html.includes('data-subject-clear')
        ? new Node({ 'data-subject-clear': '' }, results)
        : null;
    }
  });
  results.querySelectorAll = selector =>
    selector === '[data-subject-heading]' ? results.cards.map(card => card.heading) : [];
  results.querySelector = selector =>
    selector === '.subject-concepts'
      ? results.list
      : selector === '[data-subject-heading]'
        ? results.cards[0]?.heading
        : null;
  results.list = {
    insertAdjacentHTML(position, html) {
      assert.equal(position, 'beforeend');
      results.cards.push(...parseCards(html));
      resultHTML += html;
    }
  };
  host = {
    ownerDocument: doc,
    handlers: new Map(),
    set innerHTML(html) {
      this.html = html;
      const match = html.match(
        /<div[^>]*data-subject-results[^>]*>([\s\S]*?)<\/div><details class="subject-source-policy">/
      );
      assert.ok(match, 'The actual template retains one result region before source policy.');
      results.innerHTML = match[1];
      count.textContent = html.match(/data-subject-count[^>]*>([^<]*)<\/p>/)?.[1] || '';
      for (const [key, control] of Object.entries(controls)) {
        control.parentElement = this;
        control.value =
          key === 'query'
            ? options.query || ''
            : options[key === 'area' ? 'subject' : key] || 'all';
      }
      results.parentElement = count.parentElement = reset.parentElement = this;
    },
    querySelector(selector) {
      if (selector === '[data-subject-results]') return results;
      if (selector === '[data-subject-count]') return count;
      return Object.values(controls).find(node => node.matches(selector)) || null;
    },
    contains(node) {
      for (let el = node; el; el = el.parentElement) if (el === this) return true;
      return false;
    },
    addEventListener(name, handler) {
      this.handlers.set(name, handler);
    },
    removeEventListener(name, handler) {
      assert.equal(this.handlers.get(name), handler);
      this.handlers.delete(name);
    }
  };
  const view = model.mount(host, { ...options, onChange: state => callbacks.push(state) });
  function dispatch(type, target, extra = {}) {
    const event = {
      type,
      target,
      detail: 0,
      prevented: false,
      preventDefault() {
        this.prevented = true;
      },
      ...extra
    };
    host.handlers.get(type)?.(event);
    return event;
  }
  function input(value, key = 'query', type = 'input') {
    controls[key].value = value;
    return dispatch(type, controls[key]);
  }
  return { host, view, doc, controls, results, count, reset, callbacks, dispatch, input };
}

test('subject markup exposes a stable atomic count, labelled result region and visible native-key guidance', () => {
  const html = model.markup();
  assert.match(html, /data-subject-count role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(html, /data-subject-results role="region" aria-label="Subject results"/);
  assert.match(html, /aria-controls="subject-browser-page-results"/);
  assert.match(html, /Enter from search.*Escape clears/);
  assert.match(html, /data-subject-reset>Clear filters/);
});

test('filter input/change events keep controls and count mounted and announce a real change only once', () => {
  const h = fixture(),
    query = h.controls.query,
    count = h.count;
  query.focus();
  h.input('Fixture 1');
  assert.equal(h.doc.activeElement, query);
  assert.equal(h.count, count);
  assert.match(h.count.textContent, /12 matching subjects/);
  h.input('book', 'book');
  h.input('book', 'book', 'change');
  assert.equal(h.callbacks.length, 2, 'A select input/change pair is one state transition.');
  h.input('no matching fixture');
  assert.match(h.count.textContent, /0 matching subjects/);
  assert.match(h.results.innerHTML, /No matching subjects/);
  h.dispatch('keydown', query, { key: 'Escape' });
  assert.equal(h.view.getState().query, '');
  assert.equal(h.view.getState().book, 'book');
  assert.equal(h.doc.activeElement, query);
  assert.match(h.count.textContent, /13 matching/);
});

test('Show more appends cards, preserves open evidence and focuses the first new subject including the final batch', () => {
  const h = fixture(),
    first = h.results.cards[0],
    more = h.results.more;
  first.evidence.open = true;
  more.focus();
  h.dispatch('click', more);
  assert.equal(h.results.cards.length, 24);
  assert.equal(h.results.cards[0], first);
  assert.equal(first.evidence.open, true);
  assert.equal(h.results.more, more);
  assert.equal(h.doc.activeElement.getAttribute('data-subject-heading'), 'subject-12');
  assert.match(h.count.textContent, /showing 24/);
  assert.equal(more.textContent, 'Show 1 more subject');
  more.focus();
  h.dispatch('click', more);
  assert.equal(h.results.cards.length, 25);
  assert.equal(h.results.cards[0], first);
  assert.equal(h.results.more, null);
  assert.equal(h.host.contains(more), false);
  assert.equal(h.doc.activeElement.getAttribute('data-subject-heading'), 'subject-24');
  assert.match(h.count.textContent, /showing 25/);
});

test('Return to matching subjects keeps filters and focuses the matching heading or the stable query', () => {
  for (const id of ['subject-1', 'subject-24']) {
    const h = fixture({ selected: id, query: 'Fixture', limit: 12 }),
      clear = h.results.clear;
    clear.focus();
    h.dispatch('click', clear);
    assert.equal(h.view.getState().selected, '');
    assert.equal(h.view.getState().query, 'Fixture');
    assert.equal(
      h.doc.activeElement,
      id === 'subject-1' ? h.results.cards[1].heading : h.controls.query
    );
    assert.equal(h.host.contains(clear), false);
  }
});

test('Clear filters restores every native control and gives focus to search without replacing it', () => {
  const h = fixture({
    query: 'Fixture',
    book: 'book',
    subject: 'area',
    status: 'draft-introduction',
    limit: 24
  });
  const query = h.controls.query;
  h.reset.focus();
  h.dispatch('click', h.reset);
  assert.deepEqual(h.view.getState(), {
    query: '',
    book: 'all',
    subject: 'all',
    status: 'all',
    selected: '',
    limit: 12
  });
  assert.equal(query.value, '');
  assert.equal(h.controls.book.value, 'all');
  assert.equal(h.controls.area.value, 'all');
  assert.equal(h.controls.status.value, 'all');
  assert.equal(h.doc.activeElement, query);
});

test('query Enter reaches the first subject while modified, composing and caret keys remain native', () => {
  const h = fixture(),
    query = h.controls.query;
  query.focus();
  const start = h.view.getState();
  for (const extra of [
    { altKey: true },
    { ctrlKey: true },
    { metaKey: true },
    { isComposing: true },
    { defaultPrevented: true }
  ]) {
    const event = h.dispatch('keydown', query, { key: 'Enter', ...extra });
    assert.equal(event.prevented, false);
    assert.equal(h.doc.activeElement, query);
    assert.deepEqual(h.view.getState(), start);
  }
  assert.equal(h.dispatch('keydown', query, { key: 'Home' }).prevented, false);
  assert.equal(h.dispatch('keydown', query, { key: 'Enter' }).prevented, true);
  assert.equal(h.doc.activeElement, h.results.cards[0].heading);
  query.focus();
  h.input('missing');
  assert.equal(h.dispatch('keydown', query, { key: 'Enter' }).prevented, false);
  assert.equal(h.doc.activeElement, query);
});

test('restored paging is bounded and unknown selections remain safe', () => {
  assert.equal(fixture({ limit: 24 }).view.getState().limit, 24);
  assert.equal(fixture({ limit: 100000 }).view.getState().limit, 36);
  for (const limit of [NaN, -1, '24', Infinity, 12.5])
    assert.equal(fixture({ limit }).view.getState().limit, 12);
  assert.equal(fixture({ selected: 'unknown' }).view.getState().selected, '');
});

test('destroy removes every listener and retained handlers cannot edit, notify or focus after disposal', () => {
  const h = fixture(),
    saved = new Map(h.host.handlers),
    before = h.view.getState();
  assert.equal(saved.size, 4);
  h.view.destroy();
  h.view.destroy();
  assert.equal(h.host.handlers.size, 0);
  h.controls.query.value = 'late';
  saved.get('input')({ target: h.controls.query });
  saved.get('click')({ target: h.reset, detail: 0 });
  saved.get('keydown')({ target: h.controls.query, key: 'Enter' });
  assert.deepEqual(h.view.getState(), before);
  assert.equal(h.callbacks.length, 0);
  assert.equal(h.doc.activeElement, null);
});
