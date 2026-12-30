import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Browser = require('../src/explore-browser.js');
const Collection = require('../src/explore-collection.js');
const Regions = require('../src/atlas-regions.js');
const Order = require('../src/learning-order.js');
const Challenges = require('../src/experiments.js');
const Paths = require('../src/learning-paths.js');
const cards = Order.order(
  fs
    .readdirSync(new URL('../content/cards/', import.meta.url))
    .filter(name => name.endsWith('.json'))
    .map(name =>
      JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
    )
);
const areas = Regions.create({ cards });
const collection = Collection.create({ cards, areas });
const plain = value => JSON.parse(JSON.stringify(value));
const escape = value =>
  String(value).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const renderCard = card =>
  '<article class="card-tile" data-card="' +
  card.slug +
  '"><a data-explore-card="' +
  card.slug +
  '" href="#card/' +
  card.slug +
  '">' +
  escape(card.title) +
  '</a></article>';
const search = query =>
  cards
    .filter(card => card.title.toLowerCase().includes(query.toLowerCase()))
    .map(card => card.slug);

// Exercise the real delegated controller with a small DOM boundary. This does
// not emulate HTML parsing, CSS, focus visibility or physical-device behavior.
class Element {
  constructor(attrs = {}) {
    this.attrs = { ...attrs };
    this.dataset = Object.fromEntries(
      Object.entries(attrs)
        .filter(([key]) => key.startsWith('data-'))
        .map(([key, value]) => [
          key.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()),
          value
        ])
    );
    this.listeners = new Map();
    this.nodes = new Map();
    this.value = '';
    this.innerHTML = '';
    this.textContent = '';
    this.focusCalls = [];
    this.scrollCalls = [];
    this.cardLinks = [];
  }
  hasAttribute(name) {
    return Object.hasOwn(this.attrs, name);
  }
  getAttribute(name) {
    return this.attrs[name] ?? null;
  }
  matches(selector) {
    return selector.split(',').some(part => this.hasAttribute(part.trim().slice(1, -1)));
  }
  closest(selector) {
    return this.matches(selector) ? this : null;
  }
  contains() {
    return true;
  }
  querySelector(selector) {
    if (!this.nodes.has(selector)) this.nodes.set(selector, new Element());
    return this.nodes.get(selector);
  }
  querySelectorAll(selector) {
    if (selector === '[data-explore-card]')
      return [...this.innerHTML.matchAll(/data-explore-card="([^"]+)"/g)].map(([, slug], index) => {
        if (!this.cardLinks[index]) this.cardLinks[index] = new Element();
        this.cardLinks[index].dataset.exploreCard = slug;
        return this.cardLinks[index];
      });
    if (selector !== '.card-tile') return [];
    const count = (this.innerHTML.match(/class="card-tile"/g) || []).length;
    return Array.from({ length: count }, (_, index) => {
      if (!this.cardLinks[index]) this.cardLinks[index] = new Element();
      return { querySelector: () => this.cardLinks[index] };
    });
  }
  addEventListener(name, handler) {
    this.listeners.set(name, handler);
  }
  removeEventListener(name, handler) {
    if (this.listeners.get(name) === handler) this.listeners.delete(name);
  }
  focus(options) {
    this.focusCalls.push(options);
  }
  scrollIntoView(options) {
    this.scrollCalls.push(options);
  }
}

function fixture(initialState = {}, options = {}) {
  const host = new Element();
  const navigations = [];
  const rendered = [];
  const queries = [];
  const controller = Browser.mount(host, {
    ...options,
    collection: options.collection || collection,
    initialState,
    search(query) {
      queries.push(query);
      return search(query);
    },
    renderCard(card) {
      rendered.push(card.slug);
      return renderCard(card);
    },
    onNavigate(path, state, meta) {
      navigations.push({ path, state, meta });
    }
  });
  const input = host.querySelector('[data-explore-query]');
  const body = host.querySelector('[data-explore-content]');
  body.innerHTML = host.innerHTML;
  return {
    host,
    controller,
    input,
    body,
    rendered,
    queries,
    navigations,
    click(attribute, value) {
      host.listeners.get('click')?.({ target: new Element({ [attribute]: value }) });
    },
    type(value) {
      input.value = value;
      host.listeners.get('input')?.({ target: input });
    },
    select(value) {
      const target = new Element({ 'data-explore-select': '' });
      target.value = value;
      host.listeners.get('change')?.({ target });
    }
  };
}

function announcementClock() {
  let next = 0;
  const pending = new Map(),
    scheduled = [],
    cancelled = [];
  return {
    pending,
    scheduled,
    cancelled,
    setTimeout(callback, delay) {
      const id = next++;
      const request = { id, callback, delay };
      pending.set(id, request);
      scheduled.push(request);
      return id;
    },
    clearTimeout(id) {
      pending.delete(id);
      cancelled.push(id);
    },
    flush() {
      const requests = [...pending.values()];
      pending.clear();
      requests.forEach(request => request.callback());
    }
  };
}

test('Explore classic script loads without DOM and round-trips section, topic and query routes', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/explore-browser.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(plain(context.AtlasExploreBrowser.stateFromPath([])), Browser.stateFromPath([]));
  assert.equal(
    Browser.stateFromPath(['section', 'cards']).mode,
    'overview',
    'Existing atlas Browse cards anchor remains compatible.'
  );
  const state = {
    mode: 'list',
    sectionId: 'structures',
    topicId: 'structures:linear-algebra',
    query: 'x/y + δ',
    limit: 12
  };
  const path = Browser.pathForState(state);
  assert.deepEqual(Browser.stateFromPath(path.map(encodeURIComponent)), state);
  for (const malformed of [null, {}, ['browse', '%E0%A4%A'], ['anything']]) {
    assert.deepEqual(Browser.stateFromPath(malformed), Browser.stateFromPath([]));
  }
  assert.deepEqual(Browser.pathForState({ mode: 'overview' }), []);
});

test('Explore overview presents all eight atlas sections and renders only six starter cards', () => {
  const f = fixture();
  assert.equal((f.host.innerHTML.match(/class="explore-section"/g) || []).length, 8);
  for (const section of collection.sections) {
    assert.ok(f.host.innerHTML.includes('data-explore-section="' + section.id + '"'));
    assert.ok(f.host.innerHTML.includes(escape(section.title)));
    assert.ok(f.host.innerHTML.includes(section.count + ' lessons'));
  }
  assert.equal((f.host.innerHTML.match(/class="card-tile"/g) || []).length, 6);
  assert.deepEqual(
    f.rendered,
    cards.slice(0, 6).map(card => card.slug)
  );
  assert.equal(f.queries.length, 0);
  assert.equal(f.navigations.length, 0, 'Mounting does not rewrite the current route.');
  assert.match(f.host.innerHTML, /Browse all 367 ideas/);
  assert.match(f.host.innerHTML, /more than one section/);
  assert.equal((f.host.innerHTML.match(/role="status"/g) || []).length, 1);
  f.controller.destroy();
});

test('search and its jump control identify one labelled results region and describe the complete scope', () => {
  const state = { mode: 'list', sectionId: 'spaces', topicId: 'spaces:fractals-and-spaces' };
  const html = Browser.markup({ collection, initialState: state, renderCard });
  assert.match(html, /id="explore-results" aria-labelledby="explore-results-title"/);
  assert.equal((html.match(/id="explore-results"/g) || []).length, 1);
  assert.equal((html.match(/aria-controls="explore-results"/g) || []).length, 2);
  assert.match(html, /placeholder="Search Fractals and spaces…"/);
  assert.match(html, /data-explore-search-scope>Shape and space · Fractals and spaces<\/span>/);
  assert.match(html, /data-explore-action="results"[^>]*>Jump to results/);
  const f = fixture(state);
  f.click('data-explore-topic', '');
  assert.equal(f.host.querySelector('[data-explore-search-scope]').textContent, 'Shape and space');
  assert.equal(f.input.placeholder, 'Search Shape and space…');
  f.click('data-explore-action', 'home');
  assert.equal(
    f.host.querySelector('[data-explore-search-scope]').textContent,
    'Across the whole atlas'
  );
  f.controller.destroy();
});

test('jumping to results focuses the list heading without repainting, searching or changing the route', () => {
  const f = fixture(),
    before = f.body.innerHTML,
    state = f.controller.getState();
  const rendered = f.rendered.length,
    input = f.input;
  f.click('data-explore-action', 'results');
  const heading = f.body.querySelector('#explore-results-title');
  assert.deepEqual(heading.focusCalls, [{ preventScroll: true }]);
  assert.deepEqual(heading.scrollCalls, [{ block: 'start' }]);
  assert.equal(f.body.querySelector('#explore-directory-title').focusCalls.length, 0);
  assert.equal(f.body.innerHTML, before);
  assert.equal(f.rendered.length, rendered);
  assert.equal(f.queries.length, 0);
  assert.equal(f.navigations.length, 0);
  assert.deepEqual(f.controller.getState(), state);
  assert.equal(f.host.querySelector('[data-explore-query]'), input);
  f.controller.destroy();
});

test('search results repaint immediately while only the latest settled count is announced', () => {
  const clock = announcementClock(),
    f = fixture({ mode: 'list' }, { announcements: clock });
  const status = f.host.querySelector('[data-explore-status]');
  assert.equal(
    status.textContent,
    '',
    'Mount does not automatically announce beside the page title.'
  );
  f.type('en');
  assert.equal(clock.pending.size, 1);
  assert.equal(clock.scheduled[0].delay, 300);
  assert.equal(status.textContent, '');
  const first = clock.scheduled[0];
  f.type('entropy');
  assert.deepEqual(f.queries, ['en', 'entropy']);
  assert.equal(clock.pending.size, 1);
  assert.deepEqual(clock.cancelled, [first.id], 'The zero-valued timer ID is cancelled correctly.');
  first.callback();
  assert.equal(
    status.textContent,
    '',
    'A stale cancelled callback cannot announce an earlier count.'
  );
  const expected = collection.select({ matchingSlugs: search('entropy') });
  assert.match(
    f.body.innerHTML,
    new RegExp('Showing ' + expected.visible.length + ' of ' + expected.total + ' matching ideas')
  );
  clock.flush();
  assert.equal(
    status.textContent,
    'Showing ' + expected.visible.length + ' of ' + expected.total + ' matching ideas. All ideas'
  );
  assert.equal(clock.pending.size, 0);
  f.controller.destroy();
});

test('deliberate filters announce immediately and cancel a pending search count', () => {
  const clock = announcementClock(),
    f = fixture({ mode: 'list' }, { announcements: clock });
  const status = f.host.querySelector('[data-explore-status]');
  f.type('entropy');
  const stale = clock.scheduled.at(-1);
  f.click('data-explore-section', 'uncertainty');
  assert.equal(clock.pending.size, 0);
  assert.match(status.textContent, /matching ideas\. Chance and inference$/);
  const current = status.textContent;
  stale.callback();
  assert.equal(status.textContent, current);
  f.type('no such lesson');
  const discarded = clock.scheduled.at(-1);
  f.click('data-explore-action', 'clear');
  assert.equal(clock.pending.size, 0);
  assert.match(status.textContent, /Chance and inference$/);
  discarded.callback();
  assert.match(status.textContent, /Chance and inference$/);
  f.controller.destroy();
});

test('unchanged live messages are not rewritten when a filter is selected again', () => {
  const clock = announcementClock(),
    f = fixture({ mode: 'list' }, { announcements: clock }),
    status = f.host.querySelector('[data-explore-status]'),
    writes = [];
  let value = status.textContent;
  Object.defineProperty(status, 'textContent', {
    get: () => value,
    set(next) {
      writes.push(next);
      value = next;
    }
  });
  f.click('data-explore-section', 'numbers');
  f.click('data-explore-section', 'numbers');
  assert.equal(writes.length, 1, 'Re-selecting the same filter does not repeat its live message.');
  f.type('prime');
  f.type('prime');
  assert.equal(
    writes.filter(text => text === '').length,
    1,
    'Only the first pending search clears the previous status.'
  );
  clock.flush();
  assert.equal(writes.length, 3);
  f.controller.destroy();
});

test('separate settled searches announce only changed result counts or titles', () => {
  const clock = announcementClock(),
    f = fixture({ mode: 'list' }, { announcements: clock }),
    status = f.host.querySelector('[data-explore-status]'),
    writes = [];
  let value = status.textContent;
  Object.defineProperty(status, 'textContent', {
    get: () => value,
    set(next) {
      writes.push(next);
      value = next;
    }
  });
  f.type('no-such-lesson-one');
  clock.flush();
  assert.equal(status.textContent, 'Showing 0 of 0 matching ideas. All ideas');
  f.type('no-such-lesson-two');
  assert.equal(
    status.textContent,
    '',
    'Typing can clear the old status without forgetting its published message.'
  );
  clock.flush();
  assert.deepEqual(writes.filter(Boolean), ['Showing 0 of 0 matching ideas. All ideas']);
  f.type('entropy');
  clock.flush();
  const expected = collection.select({ matchingSlugs: search('entropy') });
  assert.ok(expected.total > 0);
  assert.equal(
    status.textContent,
    'Showing ' + expected.visible.length + ' of ' + expected.total + ' matching ideas. All ideas'
  );
  assert.equal(
    writes.filter(Boolean).length,
    2,
    'A changed result count is still announced after settling.'
  );
  f.type('no-such-lesson-three');
  clock.flush();
  assert.equal(
    writes.filter(Boolean).length,
    3,
    'Returning to a different count is announced even if that message occurred earlier.'
  );
  f.controller.destroy();
});

test('empty-results jumps and teardown cancel deferred announcements without changing collection state', () => {
  const clock = announcementClock(),
    f = fixture({ mode: 'list', sectionId: 'numbers' }, { announcements: clock });
  const status = f.host.querySelector('[data-explore-status]');
  f.type('no such lesson');
  assert.match(f.body.innerHTML, /No matching ideas here/);
  const stale = clock.scheduled.at(-1),
    state = f.controller.getState(),
    before = f.body.innerHTML;
  f.click('data-explore-action', 'results');
  assert.equal(clock.pending.size, 0);
  assert.equal(f.body.querySelector('#explore-results-title').focusCalls.length, 1);
  assert.deepEqual(f.controller.getState(), state);
  assert.equal(f.body.innerHTML, before);
  assert.equal(f.navigations.length, 1, 'Only the query changes history, not the jump.');
  stale.callback();
  assert.equal(status.textContent, '');
  f.type('prime');
  const destroyed = clock.scheduled.at(-1);
  f.controller.destroy();
  assert.equal(clock.pending.size, 0);
  destroyed.callback();
  assert.equal(status.textContent, '');
});

test('expanded browse paths preserve query tokens and reject malformed pagination', () => {
  for (const query of ['page', 'search', 'page/2/search/δ', 'search/page/1000', 'literal%2Fpage']) {
    const state = {
      mode: 'list',
      sectionId: 'structures',
      topicId: 'structures:linear-algebra',
      query,
      limit: 36
    };
    const path = Browser.pathForState(state);
    assert.deepEqual(path.slice(0, 5), [
      'browse',
      'structures',
      'structures:linear-algebra',
      'page',
      '3'
    ]);
    assert.deepEqual(Browser.stateFromPath(path.map(encodeURIComponent)), state);
  }
  assert.deepEqual(
    Browser.stateFromPath(['browse', 'all', 'search', 'page', '2', 'search', 'δ']),
    {
      mode: 'list',
      sectionId: 'all',
      topicId: null,
      query: 'page/2/search/δ',
      limit: 12
    },
    'Everything after the search marker remains query text, including legacy multi-part queries.'
  );
  for (const invalid of ['', '0', '-1', '1.5', '02', 'Infinity', '1001', '999999']) {
    const state = Browser.stateFromPath(['browse', 'numbers', 'page', invalid, 'search', 'prime']);
    assert.equal(state.limit, 12, invalid);
    assert.equal(state.query, 'prime', invalid);
  }
  const unknownTail = Browser.stateFromPath([
    'browse',
    'all',
    'page',
    '2',
    'unexpected',
    'search',
    'x'
  ]);
  assert.equal(unknownTail.limit, 12);
  assert.equal(unknownTail.query, '');
  const pageSize = 12,
    finalPageNumber = Math.ceil(cards.length / pageSize);
  const previousPage = fixture(
    Browser.stateFromPath(['browse', 'all', 'page', String(finalPageNumber - 1)])
  );
  assert.equal(previousPage.controller.getState().limit, (finalPageNumber - 1) * pageSize);
  assert.equal(previousPage.rendered.length, (finalPageNumber - 1) * pageSize);
  assert.ok(
    previousPage.rendered.length < cards.length,
    'The previous page leaves a partial page.'
  );
  previousPage.controller.destroy();
  const finalPage = fixture(
    Browser.stateFromPath(['browse', 'all', 'page', String(finalPageNumber)])
  );
  assert.equal(finalPage.controller.getState().limit, cards.length);
  assert.equal(finalPage.rendered.length, cards.length);
  const before = finalPage.body.innerHTML;
  finalPage.click('data-explore-action', 'more');
  assert.equal(
    finalPage.body.innerHTML,
    before,
    'A stale final-page action cannot reset the collection.'
  );
  assert.equal(finalPage.navigations.length, 0);
  finalPage.controller.destroy();
  for (const limit of [
    Infinity,
    Number.MAX_VALUE,
    finalPageNumber * pageSize + 1,
    (finalPageNumber + 1) * pageSize,
    12000
  ]) {
    const f = fixture({ mode: 'list', limit });
    assert.equal(f.controller.getState().limit, 12, String(limit));
    assert.equal(f.rendered.length, 12, String(limit));
    f.controller.destroy();
  }
});

test('navigation metadata distinguishes user actions and Show more reuses the current query result', () => {
  const f = fixture({ mode: 'list', query: 'a' });
  assert.deepEqual(f.queries, ['a'], 'Initial query is evaluated once.');
  assert.equal(f.navigations.length, 0);
  f.click('data-explore-action', 'more');
  assert.deepEqual(
    f.queries,
    ['a', 'a'],
    'More performs one query for its new paint, not a duplicate for its previous count.'
  );
  assert.equal(f.navigations.at(-1).meta.kind, 'more');
  assert.deepEqual(f.navigations.at(-1).path, ['browse', 'all', 'page', '2', 'search', 'a']);
  f.type('entropy');
  assert.equal(f.navigations.at(-1).meta.kind, 'search');
  assert.equal(f.controller.getState().limit, 12);
  f.click('data-explore-section', 'uncertainty');
  assert.equal(f.navigations.at(-1).meta.kind, 'section');
  f.click('data-explore-topic', collection.getSection('uncertainty').topics[0].id);
  assert.equal(f.navigations.at(-1).meta.kind, 'topic');
  f.select('numbers');
  assert.equal(f.navigations.at(-1).meta.kind, 'section');
  f.click('data-explore-action', 'clear');
  assert.equal(f.navigations.at(-1).meta.kind, 'clear');
  f.click('data-explore-action', 'home');
  assert.equal(f.navigations.at(-1).meta.kind, 'home');
  f.controller.destroy();
});

test('restoring a visible card focuses its exact link without navigation, query or hidden-card changes', () => {
  const f = fixture({ mode: 'list', sectionId: 'numbers', limit: 24 });
  const visible = collection.select({ sectionId: 'numbers', limit: 24 }).visible;
  const slug = visible.at(-1).slug;
  assert.match(f.host.innerHTML, /placeholder="Search Numbers…"/);
  assert.equal(f.controller.focusCard(slug, { scroll: false }), true);
  const link = f.body
    .querySelectorAll('[data-explore-card]')
    .find(item => item.dataset.exploreCard === slug);
  assert.deepEqual(link.focusCalls, [{ preventScroll: true }]);
  assert.equal(link.scrollCalls.length, 0);
  assert.equal(f.controller.focusCard(slug), true);
  assert.deepEqual(link.scrollCalls, [{ block: 'center', behavior: 'auto' }]);
  assert.equal(f.controller.focusCard(collection.getSection('numbers').cards[24].slug), false);
  assert.equal(f.controller.focusCard('not-a-card'), false);
  assert.equal(f.controller.focusCard('"] [data-explore-card]'), false);
  assert.equal(f.controller.focusCard(null), false);
  assert.equal(f.queries.length, 0);
  assert.equal(f.navigations.length, 0);
  const state = f.controller.getState();
  f.controller.destroy();
  assert.equal(f.controller.focusCard(slug), false);
  assert.deepEqual(f.controller.getState(), state);
});

test('Explore list pagination reaches every actual lesson once and focuses the first added card', () => {
  const f = fixture({ mode: 'list' });
  const count = () => (f.body.innerHTML.match(/class="card-tile"/g) || []).length;
  assert.equal((f.host.innerHTML.match(/class="card-tile"/g) || []).length, 12);
  for (let previous = 12; previous < cards.length; previous += 12) {
    f.click('data-explore-action', 'more');
    assert.equal(count(), Math.min(previous + 12, cards.length));
    assert.equal(f.body.cardLinks[previous].focusCalls.length, 1);
  }
  const visible = [...f.body.innerHTML.matchAll(/data-card="([^"]+)"/g)].map(([, slug]) => slug);
  assert.deepEqual(
    visible,
    cards.map(card => card.slug)
  );
  assert.equal(new Set(visible).size, cards.length);
  assert.doesNotMatch(f.body.innerHTML, /data-explore-action="more"/);
  f.controller.destroy();
});

test('section and topic navigation intersect a retained query, reset paging and preserve the search node', () => {
  const f = fixture({ mode: 'list', limit: 36 });
  const input = f.input;
  f.click('data-explore-section', 'uncertainty');
  assert.equal(f.controller.getState().sectionId, 'uncertainty');
  assert.equal(f.controller.getState().limit, 12);
  f.type('entropy');
  assert.deepEqual(
    f.queries,
    ['entropy'],
    'Typing performs one query without replacing the search control.'
  );
  const topic = collection
    .getSection('uncertainty')
    .topics.find(record => record.cards.some(card => search('entropy').includes(card.slug)));
  assert.ok(topic);
  f.click('data-explore-topic', topic.id);
  const expected = collection.select({
    sectionId: 'uncertainty',
    topicId: topic.id,
    matchingSlugs: search('entropy')
  });
  assert.deepEqual(
    [...f.body.innerHTML.matchAll(/data-card="([^"]+)"/g)].map(([, slug]) => slug),
    expected.visible.map(card => card.slug)
  );
  assert.equal(f.controller.getState().query, 'entropy');
  assert.equal(f.controller.getState().topicId, topic.id);
  assert.equal(f.host.querySelector('[data-explore-query]'), input);
  assert.ok(f.body.querySelector('#explore-results-title').focusCalls.length >= 2);
  f.select('structures');
  assert.equal(f.controller.getState().query, 'entropy');
  assert.equal(f.controller.getState().topicId, null);
  assert.equal(f.controller.getState().sectionId, 'structures');
  const snapshot = f.controller.getState();
  snapshot.sectionId = 'numbers';
  assert.equal(f.controller.getState().sectionId, 'structures');
  f.controller.destroy();
});

test('empty search offers a scoped clear and home restores the overview without replacing the search control', () => {
  const f = fixture({ mode: 'list', sectionId: 'uncertainty' });
  f.type('no such lesson');
  assert.match(f.body.innerHTML, /No matching ideas here/);
  assert.match(f.body.innerHTML, /Clear search in this section/);
  f.click('data-explore-action', 'clear');
  assert.equal(f.controller.getState().sectionId, 'uncertainty');
  assert.equal(f.controller.getState().query, '');
  assert.equal(f.input.value, '');
  assert.ok((f.body.innerHTML.match(/class="card-tile"/g) || []).length > 0);
  f.click('data-explore-action', 'home');
  assert.equal(f.controller.getState().mode, 'overview');
  assert.equal(f.controller.getState().sectionId, 'all');
  assert.equal((f.body.innerHTML.match(/class="explore-section"/g) || []).length, 8);
  assert.equal((f.body.innerHTML.match(/class="card-tile"/g) || []).length, 6);
  assert.equal(f.host.querySelector('[data-explore-query]'), f.input);
  f.controller.destroy();
});

test('a global empty search offers one effective clear action instead of searching the same scope again', () => {
  const clock = announcementClock(),
    f = fixture({ mode: 'list', limit: 24 }, { announcements: clock }),
    input = f.input;
  f.type('no such global lesson');
  assert.match(f.body.innerHTML, /Showing 0 of 0 matching ideas/);
  assert.doesNotMatch(f.body.innerHTML, /Search all ideas|Browse all ideas|Clear search in this/);
  assert.equal((f.body.innerHTML.match(/data-explore-action="clear"/g) || []).length, 1);
  assert.match(f.body.innerHTML, /data-explore-action="clear">Clear search<\/button>/);
  const stale = clock.scheduled.at(-1);
  f.click('data-explore-action', 'clear');
  assert.deepEqual(f.controller.getState(), {
    mode: 'list',
    sectionId: 'all',
    topicId: null,
    query: '',
    limit: 12
  });
  assert.equal(f.navigations.at(-1).meta.kind, 'clear');
  assert.deepEqual(f.navigations.at(-1).path, ['browse', 'all']);
  assert.equal(f.host.querySelector('[data-explore-query]'), input);
  assert.equal(input.value, '');
  assert.equal((f.body.innerHTML.match(/class="card-tile"/g) || []).length, 12);
  assert.match(f.body.innerHTML, new RegExp('Showing 12 of ' + cards.length + ' matching ideas'));
  assert.equal(f.body.querySelector('#explore-results-title').focusCalls.length, 1);
  assert.equal(clock.pending.size, 0);
  const recoveredStatus = f.host.querySelector('[data-explore-status]').textContent;
  stale.callback();
  assert.equal(f.host.querySelector('[data-explore-status]').textContent, recoveredStatus);
  f.controller.destroy();
});

test('scoped empty searches can broaden while retaining the query, then clear across the whole atlas', () => {
  for (const scenario of [
    {
      sectionId: 'numbers',
      topicId: null,
      query: 'entropy',
      clearLabel: 'Clear search in this section'
    },
    {
      sectionId: 'spaces',
      topicId: 'spaces:fractals-and-spaces',
      query: 'no such scoped lesson',
      clearLabel: 'Clear search in this topic'
    }
  ]) {
    const f = fixture({ mode: 'list', sectionId: scenario.sectionId, topicId: scenario.topicId }),
      input = f.input;
    f.type(scenario.query);
    assert.match(f.body.innerHTML, /Showing 0 of 0 matching ideas/);
    assert.ok(f.body.innerHTML.includes('>' + scenario.clearLabel + '</button>'));
    assert.equal((f.body.innerHTML.match(/data-explore-action="clear"/g) || []).length, 1);
    assert.equal((f.body.innerHTML.match(/>Search all ideas<\/button>/g) || []).length, 1);
    f.click('data-explore-section', 'all');
    assert.deepEqual(f.controller.getState(), {
      mode: 'list',
      sectionId: 'all',
      topicId: null,
      query: scenario.query,
      limit: 12
    });
    assert.equal(f.navigations.at(-1).meta.kind, 'section');
    assert.deepEqual(f.navigations.at(-1).path, ['browse', 'all', 'search', scenario.query]);
    const expected = collection.select({ matchingSlugs: search(scenario.query) });
    assert.equal(
      (f.body.innerHTML.match(/class="card-tile"/g) || []).length,
      expected.visible.length
    );
    assert.doesNotMatch(f.body.innerHTML, /Search all ideas|Clear search in this/);
    assert.equal((f.body.innerHTML.match(/data-explore-action="clear"/g) || []).length, 1);
    f.click('data-explore-action', 'clear');
    assert.equal(f.controller.getState().query, '');
    assert.equal(f.controller.getState().sectionId, 'all');
    assert.equal(f.controller.getState().topicId, null);
    assert.equal(f.navigations.at(-1).meta.kind, 'clear');
    assert.equal(f.host.querySelector('[data-explore-query]'), input);
    assert.equal(input.value, '');
    assert.equal((f.body.innerHTML.match(/class="card-tile"/g) || []).length, 12);
    f.controller.destroy();
  }
});

test('invalid section and foreign topic normalize safely and authored labels/query are escaped', () => {
  const f = fixture({ mode: 'list', sectionId: '__proto__', topicId: 'spaces:geometry' });
  assert.equal(f.controller.getState().sectionId, 'all');
  assert.equal(f.controller.getState().topicId, null);
  f.click('data-explore-section', 'numbers');
  f.click('data-explore-topic', 'structures:linear-algebra');
  assert.equal(f.controller.getState().sectionId, 'numbers');
  assert.equal(f.controller.getState().topicId, null);
  const malicious = '<img src=x onerror="bad">';
  const unsafeCollection = Collection.create({
    cards: [{ slug: 'safe', title: malicious }],
    areas: {
      regions: [
        {
          id: 'safe',
          title: malicious,
          shortTitle: malicious,
          description: malicious,
          availableCards: [{ slug: 'safe' }],
          topics: []
        }
      ]
    }
  });
  const html = Browser.markup({
    collection: unsafeCollection,
    initialState: { query: malicious },
    renderCard
  });
  assert.doesNotMatch(html, /<img|value="<|<strong></);
  assert.ok(html.includes('&lt;img'));
  const directory = Browser.markup({ collection: unsafeCollection, renderCard });
  assert.doesNotMatch(directory, /<img/);
  assert.ok(directory.includes('<strong>&lt;img'));
  assert.equal((html.match(/role="status"/g) || []).length, 1);
  f.controller.destroy();
});

test('experience filters preserve the search control and query while limiting actual lesson kinds', () => {
  const filtered = Collection.create({
    cards,
    areas,
    challengeCounts: slug => Challenges.forSlug(slug).length
  });
  const f = fixture(
    { mode: 'list', sectionId: 'all', query: 'sphere', limit: 24 },
    { collection: filtered }
  );
  const input = f.input,
    select = f.host.querySelector('[data-explore-kind]');
  const native = new Element({ 'data-explore-kind': '' });
  native.value = 'challenges';
  f.host.listeners.get('change')({ target: native });
  assert.equal(f.controller.getState().kind, 'challenges');
  assert.equal(f.controller.getState().query, 'sphere');
  assert.equal(f.controller.getState().limit, 12);
  assert.equal(f.host.querySelector('[data-explore-query]'), input);
  assert.equal(f.host.querySelector('[data-explore-kind]'), select);
  assert.equal(select.value, 'challenges');
  assert.deepEqual(
    [...f.body.innerHTML.matchAll(/data-card="([^"]+)"/g)].map(match => match[1]),
    ['sphere-measurement']
  );
  assert.equal(f.navigations.at(-1).meta.kind, 'kind');
  f.click('data-explore-action', 'home');
  assert.equal(f.controller.getState().mode, 'overview');
  assert.equal(f.controller.getState().kind, undefined);
  assert.equal(select.value, 'all');
  f.controller.destroy();
});

test('native learning-path disclosure records only presentation state and its stale toggle is inert', () => {
  const f = fixture({}, { learningPaths: Paths.create({ cards }) });
  const target = new Element({ 'data-explore-paths': '' });
  target.open = true;
  const toggle = f.host.listeners.get('toggle'),
    rendered = f.rendered.length;
  toggle({ target });
  assert.equal(f.controller.getState().pathsOpen, true);
  assert.equal(f.navigations.at(-1).meta.kind, 'paths');
  assert.deepEqual(f.navigations.at(-1).path, []);
  assert.equal(f.rendered.length, rendered, 'A disclosure toggle never recreates lesson tiles.');
  assert.equal(f.queries.length, 0);
  target.open = false;
  toggle({ target });
  assert.equal(f.controller.getState().pathsOpen, undefined);
  f.controller.destroy();
  const before = f.navigations.length;
  target.open = true;
  toggle({ target });
  assert.equal(f.navigations.length, before);
});

function pathLink(disclosure, attrs = {}) {
  const link = new Element({
    'data-explore-path-link': '',
    href: '#card/ratio-scale',
    ...attrs
  });
  link.closest = selector =>
    selector === '[data-explore-paths]'
      ? disclosure
      : Element.prototype.closest.call(link, selector);
  return link;
}

test('native path activation saves the live disclosure before a delayed toggle without intercepting the lesson link', () => {
  const f = fixture({}, { learningPaths: Paths.create({ cards }) });
  const disclosure = new Element({ 'data-explore-paths': '' });
  disclosure.open = true;
  const link = pathLink(disclosure),
    body = f.body.innerHTML,
    renders = f.rendered.length,
    query = f.input;
  let prevented = false;
  assert.equal(f.controller.getState().pathsOpen, undefined);
  f.host.listeners.get('click')({
    target: link,
    preventDefault() {
      prevented = true;
    }
  });
  assert.equal(prevented, false, 'The browser still follows the ordinary lesson href.');
  assert.equal(link.getAttribute('href'), '#card/ratio-scale');
  assert.equal(f.controller.getState().pathsOpen, true);
  assert.equal(f.navigations.length, 1);
  assert.deepEqual(f.navigations[0].path, []);
  assert.equal(f.navigations[0].state.pathsOpen, true);
  assert.equal(f.navigations[0].meta.kind, 'paths');
  f.host.listeners.get('toggle')({ target: disclosure });
  assert.equal(f.navigations.length, 1, 'The delayed toggle has no second history write.');
  assert.equal(f.body.innerHTML, body);
  assert.equal(f.rendered.length, renders);
  assert.equal(f.input, query);
  assert.equal(f.queries.length, 0);
  f.controller.destroy();
});

test('modified, downloaded, new-context and canceled path links retain native behavior without a presentation write', () => {
  for (const [event, attrs] of [
    [{ ctrlKey: true }, {}],
    [{ metaKey: true }, {}],
    [{ shiftKey: true }, {}],
    [{ altKey: true }, {}],
    [{ button: 1 }, {}],
    [{ button: 2 }, {}],
    [{ defaultPrevented: true }, {}],
    [{}, { download: '' }],
    [{}, { target: '_blank' }]
  ]) {
    const f = fixture({}, { learningPaths: Paths.create({ cards }) });
    const disclosure = new Element({ 'data-explore-paths': '' });
    disclosure.open = true;
    f.host.listeners.get('click')({
      target: pathLink(disclosure, attrs),
      ...event,
      preventDefault() {
        assert.fail('Modified path navigation must stay native.');
      }
    });
    assert.equal(f.controller.getState().pathsOpen, undefined);
    assert.equal(f.navigations.length, 0);
    f.controller.destroy();
  }
});

test('destroy removes delegated listeners and stale callbacks cannot repaint or navigate', () => {
  const f = fixture();
  const handlers = new Map(f.host.listeners);
  assert.deepEqual([...handlers.keys()].sort(), ['change', 'click', 'input', 'toggle']);
  f.controller.destroy();
  f.controller.destroy();
  assert.equal(f.host.listeners.size, 0);
  const before = f.controller.getState();
  const markupBefore = f.body.innerHTML;
  handlers.get('click')({ target: new Element({ 'data-explore-section': 'numbers' }) });
  f.input.value = 'entropy';
  handlers.get('input')({ target: f.input });
  const select = new Element({ 'data-explore-select': '' });
  select.value = 'spaces';
  handlers.get('change')({ target: select });
  assert.deepEqual(f.controller.getState(), before);
  assert.equal(f.navigations.length, 0);
  assert.equal(f.body.innerHTML, markupBefore);
});
