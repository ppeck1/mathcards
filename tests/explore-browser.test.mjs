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
  '"><a href="#card/' +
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

function fixture(initialState = {}) {
  const host = new Element();
  const navigations = [];
  const rendered = [];
  const queries = [];
  const controller = Browser.mount(host, {
    collection,
    initialState,
    search(query) {
      queries.push(query);
      return search(query);
    },
    renderCard(card) {
      rendered.push(card.slug);
      return renderCard(card);
    },
    onNavigate(path, state) {
      navigations.push({ path, state });
    }
  });
  const input = host.querySelector('[data-explore-query]');
  const body = host.querySelector('[data-explore-content]');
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
  assert.match(f.host.innerHTML, /Browse all 359 ideas/);
  assert.match(f.host.innerHTML, /more than one section/);
  assert.equal((f.host.innerHTML.match(/role="status"/g) || []).length, 1);
  f.controller.destroy();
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

test('destroy removes delegated listeners and stale callbacks cannot repaint or navigate', () => {
  const f = fixture();
  const handlers = new Map(f.host.listeners);
  assert.deepEqual([...handlers.keys()].sort(), ['change', 'click', 'input']);
  f.controller.destroy();
  f.controller.destroy();
  assert.equal(f.host.listeners.size, 0);
  const before = f.controller.getState();
  handlers.get('click')({ target: new Element({ 'data-explore-section': 'numbers' }) });
  f.input.value = 'entropy';
  handlers.get('input')({ target: f.input });
  const select = new Element({ 'data-explore-select': '' });
  select.value = 'spaces';
  handlers.get('change')({ target: select });
  assert.deepEqual(f.controller.getState(), before);
  assert.equal(f.navigations.length, 0);
  assert.equal(f.body.innerHTML, '');
});
