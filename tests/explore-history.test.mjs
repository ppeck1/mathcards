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
const Navigation = require('../src/explore-navigation.js');
const Card = require('../src/explore-card.js');
const Lesson = require('../src/lesson-navigation.js');
const Paths = require('../src/learning-paths.js');
const Challenges = require('../src/experiments.js');
const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const cards = Order.order(
  fs
    .readdirSync(new URL('../content/cards/', import.meta.url))
    .filter(name => name.endsWith('.json'))
    .map(name =>
      JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
    )
);
const collection = Collection.create({
  cards,
  areas: Regions.create({ cards }),
  challengeCounts: slug => Challenges.forSlug(slug).length
});
const matchingSlugs = query =>
  cards
    .filter(card => card.title.toLowerCase().includes(query.toLowerCase()))
    .map(card => card.slug);
const plain = value => JSON.parse(JSON.stringify(value));
const esc = value =>
  String(value ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

// Minimal DOM/history boundary: source handlers and collection controller run
// unchanged. The fixture does not model layout, physical input or screen readers.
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
    this.links = new Map();
    this.sectionLinks = new Map();
    this.focusCalls = [];
    this.scrollCalls = [];
    this.value = '';
    this.textContent = '';
    this.html = '';
    this.replacements = 0;
    this.isConnected = true;
  }
  get innerHTML() {
    return this.html;
  }
  set innerHTML(value) {
    this.html = String(value);
  }
  setAttribute(name, value) {
    this.attrs[name] = String(value);
  }
  removeAttribute(name) {
    delete this.attrs[name];
  }
  getAttribute(name) {
    return this.attrs[name] ?? null;
  }
  hasAttribute(name) {
    return Object.hasOwn(this.attrs, name);
  }
  matches(selector) {
    return selector.split(',').some(part => {
      part = part.trim();
      if (part.startsWith('a')) return this.tagName === 'A';
      return /^\[([^\]=]+)\]$/.test(part) && this.hasAttribute(part.slice(1, -1));
    });
  }
  closest(selector) {
    return this.matches(selector) ? this : null;
  }
  contains() {
    return true;
  }
  addEventListener(name, handler) {
    if (!this.listeners.has(name)) this.listeners.set(name, new Set());
    this.listeners.get(name).add(handler);
  }
  removeEventListener(name, handler) {
    this.listeners.get(name)?.delete(handler);
  }
  emit(name, event) {
    for (const listener of this.listeners.get(name) || []) listener(event);
  }
  querySelector(selector) {
    if (!this.nodes.has(selector)) {
      const element = new Element(
        selector === '[data-explore-return]' ? { 'data-explore-return': '' } : {}
      );
      if (selector === '[data-explore-content]') element.innerHTML = this.innerHTML;
      if (selector === '[data-explore-query]')
        element.value = this.innerHTML.match(/data-explore-query[^>]*value="([^"]*)"/)?.[1] || '';
      if (selector.startsWith('#')) {
        const record = [...this.innerHTML.matchAll(/<([a-z]+)\b[^>]*\bid="([^"]*)"[^>]*>/g)].find(
          ([, , id]) => id === selector.slice(1)
        );
        if (record) {
          element.tagName = record[1].toUpperCase();
          element.open = /\sopen(?:\s|>)/.test(record[0]);
        }
      }
      if (selector === 'details.card-vocabulary') {
        element.tagName = 'DETAILS';
        element.open = false;
      }
      this.nodes.set(selector, element);
    }
    return this.nodes.get(selector);
  }
  querySelectorAll(selector) {
    if (selector === '[data-lesson-section]')
      return [...this.innerHTML.matchAll(/<a\b[^>]*\bdata-lesson-section="([^"]+)"[^>]*>/g)].map(
        ([markup, id]) => {
          if (!this.sectionLinks.has(id)) {
            const link = new Element({ 'data-lesson-section': id });
            const current = markup.match(/aria-current="([^"]*)"/)?.[1];
            if (current) link.setAttribute('aria-current', current);
            this.sectionLinks.set(id, link);
          }
          const link = this.sectionLinks.get(id);
          return link;
        }
      );
    const records = [...this.innerHTML.matchAll(/<a\b[^>]*\bdata-explore-card="([^"]+)"[^>]*>/g)];
    const links = records.map(([markup, slug]) => {
      if (!this.links.has(slug)) {
        const link = new Element({ 'data-explore-card': slug, href: '#card/' + slug });
        link.tagName = 'A';
        this.links.set(slug, link);
      }
      const link = this.links.get(slug),
        name = markup.match(/aria-label="([^"]*)"/)?.[1];
      if (name !== undefined)
        link.setAttribute(
          'aria-label',
          name.replace(
            /&(amp|lt|gt|quot|#39);/g,
            (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[entity]
          )
        );
      return link;
    });
    if (selector === '[data-explore-card]') return links;
    if (selector === '.card-tile') return links.map(link => ({ querySelector: () => link }));
    return [];
  }
  replaceChildren() {
    this.html = '';
    this.nodes.clear();
    this.links.clear();
    this.sectionLinks.clear();
    this.replacements++;
  }
  focus(options) {
    this.focusCalls.push(options);
  }
  scrollIntoView(options) {
    this.scrollCalls.push(options);
  }
}

function actual(name) {
  const start = source.indexOf('function ' + name + '(');
  const end = source.indexOf('\nfunction ', start + 1);
  assert.ok(start >= 0 && end > start, 'Actual application helper is available: ' + name);
  return source.slice(start, end);
}

function historyBoundary(initialHash, initialState, emit) {
  const entries = [{ hash: initialHash, state: initialState }];
  const writes = [];
  let cursor = 0;
  const normalize = value => new URL(value, 'https://example.test/').hash;
  function travel(next) {
    if (next < 0 || next >= entries.length) return false;
    const oldHash = entries[cursor].hash;
    cursor = next;
    emit('popstate', { type: 'popstate', state: history.state });
    if (oldHash !== location.hash)
      emit('hashchange', {
        type: 'hashchange',
        oldURL: 'https://example.test/' + oldHash,
        newURL: 'https://example.test/' + location.hash
      });
    return true;
  }
  const location = {
    get hash() {
      return entries[cursor].hash;
    },
    set hash(value) {
      const hash = normalize(String(value).startsWith('#') ? value : '#' + value);
      if (hash === entries[cursor].hash) return;
      const oldHash = entries[cursor].hash;
      entries.splice(cursor + 1);
      entries.push({ hash, state: null });
      cursor++;
      emit('hashchange', {
        type: 'hashchange',
        oldURL: 'https://example.test/' + oldHash,
        newURL: 'https://example.test/' + hash
      });
    }
  };
  const history = {
    get state() {
      return entries[cursor].state;
    },
    get length() {
      return entries.length;
    },
    pushState(state, _title, url) {
      const hash = normalize(url);
      entries.splice(cursor + 1);
      entries.push({ hash, state: state == null ? null : plain(state) });
      cursor++;
      writes.push({ type: 'push', hash, state: history.state });
    },
    replaceState(state, _title, url) {
      const hash = normalize(url);
      entries[cursor] = { hash, state: state == null ? null : plain(state) };
      writes.push({ type: 'replace', hash, state: history.state });
    },
    back() {
      return travel(cursor - 1);
    },
    forward() {
      return travel(cursor + 1);
    }
  };
  return {
    entries,
    writes,
    location,
    history,
    get cursor() {
      return cursor;
    }
  };
}

function browserFixture(t, initialHash = '#explore', initialState = null) {
  const main = new Element(),
    events = new Map(),
    mounts = [],
    outside = [],
    scrolls = [];
  const lessonMounts = [],
    labOpens = [],
    messages = [];
  const emit = (name, event) => {
    for (const listener of events.get(name) || []) listener(event);
  };
  const boundary = historyBoundary(initialHash, initialState, emit);
  const context = {
    main,
    ...boundary,
    exploreCollection: collection,
    learningPaths: Paths.create({ cards }),
    exploreNavigation: Navigation.create({ collection, search: matchingSlugs }),
    exploreController: null,
    lastRoutedHash: null,
    pendingHeaderTarget: null,
    captureJob: null,
    capture: null,
    headerSearch: { close() {} },
    lessonHandoff: null,
    activeStudios: new Set(),
    cards,
    bySlug: slug => cards.find(card => card.slug === slug),
    esc,
    LS: { forSlug: () => null },
    mini: () => '<svg aria-hidden="true"></svg>',
    AtlasExploreBrowser: Browser,
    AtlasExploreCard: Card,
    AtlasExperiments: Challenges,
    AtlasLessonNavigation: Lesson,
    searchData: {
      search(query) {
        return matchingSlugs(query).map(slug => ({ id: slug }));
      }
    },
    document: {
      title: '',
      querySelectorAll: () => [],
      getElementById: id =>
        main.innerHTML.includes('id="' + id + '"') ? main.querySelector('#' + id) : null
    },
    window: {
      scrollTo(...args) {
        scrolls.push(args);
      },
      addEventListener(name, listener) {
        if (!events.has(name)) events.set(name, new Set());
        events.get(name).add(listener);
      }
    },
    updateCount() {},
    message(value) {
      messages.push(value);
    },
    clearStudios() {
      context.activeStudios.forEach(studio => studio.destroy());
      context.activeStudios.clear();
      context.exploreController = null;
      context.lessonHandoff = null;
    },
    explore(path) {
      context.clearStudios();
      mounts.push([...path]);
      context.mountExploreBrowser(path);
    },
    cardPage(slug, leaf) {
      const card = context.bySlug(slug);
      if (!card) {
        outside.push('missing');
        return;
      }
      lessonMounts.push({ slug, leaf });
      main.innerHTML =
        context.exploreReturnMarkup(slug) +
        '<h1 id="card-title" tabindex="-1">' +
        esc(context.bySlug(slug)?.title || 'Unavailable') +
        '</h1>' +
        Lesson.markup(card, { leaf }) +
        '<details id="lab"></details><section id="vocabulary"><details class="card-vocabulary"></details></section><section id="examples"></section><details id="' +
        esc(context.bySlug(slug)?.examples[0].id || '') +
        '"></details>';
      if (main.innerHTML.includes('data-explore-return'))
        main
          .querySelector('[data-explore-return]')
          .addEventListener('click', context.returnToExplore);
      main.addEventListener('click', context.navigateLessonSection);
      context.activeStudios.add({
        destroy() {
          main.removeEventListener('click', context.navigateLessonSection);
        }
      });
      const lab = main.querySelector('#lab');
      const handoff = context.installLessonHandoff(card, () => {
        lab.open = true;
        labOpens.push(slug);
      });
      context.enterLesson(leaf, handoff);
    }
  };
  for (const page of [
    'subjectsPage',
    'atlasPage',
    'indexPage',
    'searchPage',
    'workbench',
    'notebookPage',
    'missing'
  ])
    context[page] = () => outside.push(page);
  const routeStart = source.indexOf('function route('),
    routeEnd = source.indexOf("\ndocument.getElementById('cancel-capture')", routeStart);
  const eventStart = source.indexOf("window.addEventListener('hashchange',route);"),
    eventEnd = source.lastIndexOf('\n})();');
  assert.ok(routeStart >= 0 && routeEnd > routeStart && eventStart >= 0 && eventEnd > eventStart);
  const helpers = [
    'mountExploreBrowser',
    'navigateExplore',
    'plainNavigation',
    'openExploreCard',
    'navigateLessonSection',
    'focusLessonSection',
    'revealLessonTarget',
    'installLessonHandoff',
    'enterLesson',
    'markLessonSection',
    'exploreReturnMarkup',
    'returnToExplore',
    'restoreExplorePosition',
    'onExplorePopState',
    'restoreRouteFocus',
    'reuseLessonRoute'
  ];
  vm.runInContext(
    helpers.map(actual).join('\n') +
      '\n' +
      source.slice(routeStart, routeEnd) +
      '\n' +
      source.slice(eventStart, eventEnd),
    vm.createContext(context),
    { filename: 'explore-app-navigation-under-test.js' }
  );
  t.after(() => context.clearStudios());
  const host = () => main.querySelector('[data-explore-browser]');
  const body = () => host().querySelector('[data-explore-content]');
  function action(attribute, value) {
    host().emit('click', { target: new Element({ [attribute]: value }) });
  }
  function type(value) {
    const input = host().querySelector('[data-explore-query]');
    input.value = value;
    host().emit('input', { target: input });
  }
  function clickCard(slug, modifiers = {}) {
    const link = body()
      .querySelectorAll('[data-explore-card]')
      .find(item => item.dataset.exploreCard === slug);
    assert.ok(link, 'Lesson is rendered in this actual collection: ' + slug);
    assert.equal(
      link.getAttribute('aria-label'),
      (cards.find(card => card.slug === slug).interactive.mode === 'guided'
        ? 'Follow the reasoning: '
        : 'Try the model: ') + cards.find(card => card.slug === slug).title,
      'The actual tile renderer names the opened lesson.'
    );
    const event = {
      target: link,
      defaultPrevented: false,
      button: 0,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...modifiers
    };
    host().emit('click', event);
    return event;
  }
  function clickLessonLink(href, modifiers = {}, attributes = {}) {
    const link = new Element({ href, ...attributes });
    link.tagName = 'A';
    const event = {
      target: link,
      defaultPrevented: false,
      button: 0,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...modifiers
    };
    main.emit('click', event);
    return event;
  }
  return {
    ...boundary,
    main,
    mounts,
    outside,
    scrolls,
    lessonMounts,
    labOpens,
    messages,
    context,
    host,
    body,
    action,
    type,
    clickCard,
    clickLessonLink,
    view: () => context.exploreController
  };
}

test('Explore section and topic history uses real app handlers without remounting the live page', t => {
  const browser = browserFixture(t),
    initial = browser.view();
  browser.action('data-explore-section', 'spaces');
  browser.action('data-explore-topic', 'spaces:geometry-and-measurement');
  assert.deepEqual(
    browser.entries.map(entry => entry.hash),
    [
      '#explore',
      '#explore/browse/spaces',
      '#explore/browse/spaces/spaces%3Ageometry-and-measurement'
    ]
  );
  assert.equal(browser.view(), initial);
  assert.equal(browser.mounts.length, 1);
  assert.equal(browser.main.replacements, 1);
  const length = browser.entries.length;
  browser.type('circle');
  assert.equal(
    browser.entries.length,
    length,
    'Typing replaces the topic entry rather than adding a visit per keystroke.'
  );
  assert.equal(browser.writes.at(-1).type, 'replace');
  assert.match(browser.location.hash, /\/search\/circle$/);
  browser.action('data-explore-action', 'clear');
  assert.equal(browser.entries.length, length);
  assert.equal(browser.history.back(), true);
  assert.equal(browser.view().getState().sectionId, 'spaces');
  assert.equal(browser.view().getState().topicId, null);
  assert.equal(browser.mounts.length, 2, 'popstate plus hashchange mount exactly once.');
  assert.deepEqual(
    plain(browser.main.querySelector('#explore-results-title').focusCalls),
    [{ preventScroll: true }],
    'Back to a section focuses its replacement heading.'
  );
  assert.deepEqual(plain(browser.main.querySelector('#explore-results-title').scrollCalls), [
    { block: 'start' }
  ]);
  assert.equal(browser.history.forward(), true);
  assert.equal(browser.view().getState().topicId, 'spaces:geometry-and-measurement');
  assert.equal(browser.mounts.length, 3);
  assert.deepEqual(
    plain(browser.main.querySelector('#explore-results-title').focusCalls),
    [{ preventScroll: true }],
    'Forward to a topic focuses its replacement heading.'
  );
  assert.equal(browser.outside.length, 0);
});

test('the first deliberate section visit seeds its original directory entry for focus-safe Back', t => {
  for (const initialHash of ['#explore', '#explore/section/cards']) {
    const browser = browserFixture(t, initialHash, { foreign: { keep: true } });
    assert.equal(
      browser.main.querySelector('#explore-directory-title').focusCalls.length,
      0,
      'Initial mounting does not force keyboard focus away from the opening page.'
    );
    browser.action('data-explore-section', 'numbers');
    assert.equal(
      browser.entries.length,
      2,
      'Seeding replaces the first entry without adding a visit.'
    );
    assert.deepEqual(browser.entries[0].state.foreign, { keep: true });
    assert.equal(
      browser.entries[0].hash,
      '#explore',
      'The legacy anchor receives a canonical directory route.'
    );
    const before = browser.main.replacements;
    assert.equal(browser.history.back(), true);
    assert.equal(browser.view().getState().mode, 'overview');
    assert.equal(browser.main.replacements, before + 1, 'Back mounts the directory once.');
    assert.deepEqual(plain(browser.main.querySelector('#explore-directory-title').focusCalls), [
      { preventScroll: true }
    ]);
    assert.deepEqual(plain(browser.main.querySelector('#explore-directory-title').scrollCalls), [
      { block: 'start' }
    ]);
  }
});

test('Back and Forward focus the directory or collection heading of a restored visit', t => {
  const browser = browserFixture(t);
  browser.action('data-explore-section', 'spaces');
  browser.action('data-explore-action', 'home');
  browser.action('data-explore-section', 'numbers');
  const before = browser.main.replacements;
  assert.equal(browser.history.back(), true);
  assert.equal(browser.view().getState().mode, 'overview');
  assert.equal(
    browser.main.replacements,
    before + 1,
    'Directory restoration mounts once despite both browser events.'
  );
  assert.deepEqual(plain(browser.main.querySelector('#explore-directory-title').focusCalls), [
    { preventScroll: true }
  ]);
  assert.deepEqual(plain(browser.main.querySelector('#explore-directory-title').scrollCalls), [
    { block: 'start' }
  ]);
  assert.equal(
    browser.main.querySelector('#explore-results-title').focusCalls.length,
    0,
    'The directory is the focus destination, rather than its starter-card list.'
  );
  assert.equal(browser.history.back(), true);
  assert.equal(browser.view().getState().sectionId, 'spaces');
  assert.equal(browser.main.replacements, before + 2);
  assert.deepEqual(plain(browser.main.querySelector('#explore-results-title').focusCalls), [
    { preventScroll: true }
  ]);
  assert.deepEqual(plain(browser.main.querySelector('#explore-results-title').scrollCalls), [
    { block: 'start' }
  ]);
  assert.equal(browser.history.forward(), true);
  assert.equal(browser.view().getState().mode, 'overview');
  assert.equal(browser.main.replacements, before + 3);
  assert.deepEqual(plain(browser.main.querySelector('#explore-directory-title').focusCalls), [
    { preventScroll: true }
  ]);
});

test('expanded cards survive lesson opening and browser Back with exact focus restoration', t => {
  const browser = browserFixture(t, '#explore/browse/all', { foreign: { keep: true } });
  browser.action('data-explore-action', 'more');
  const state = browser.view().getState();
  assert.equal(state.limit, 24);
  assert.equal(browser.location.hash, '#explore/browse/all/page/2');
  assert.equal(browser.entries.length, 1, 'Expansion updates this browse entry.');
  assert.deepEqual(browser.history.state.foreign, { keep: true });
  const slug = cards[19].slug,
    staleHost = browser.host();
  const event = browser.clickCard(slug);
  assert.equal(event.defaultPrevented, true);
  assert.equal(browser.location.hash, '#card/' + slug);
  assert.match(browser.main.innerHTML, /data-explore-return/);
  assert.match(browser.main.innerHTML, /Back to All ideas/);
  assert.equal(
    browser.main.querySelector('#card-title').focusCalls.length,
    1,
    'Keyboard/native click receives a lesson heading focus destination.'
  );
  assert.equal(
    staleHost.listeners.get('click').size,
    0,
    'Old collection and card handlers were cleaned up.'
  );
  const before = browser.main.replacements;
  assert.equal(browser.history.back(), true);
  assert.equal(browser.main.replacements, before + 1);
  assert.equal(browser.location.hash, '#explore/browse/all/page/2');
  assert.equal(browser.view().getState().limit, 24);
  const restoredLink = browser
    .body()
    .querySelectorAll('[data-explore-card]')
    .find(link => link.dataset.exploreCard === slug);
  assert.equal(restoredLink.focusCalls.length, 1);
  assert.equal(
    restoredLink.getAttribute('aria-label'),
    (cards.find(card => card.slug === slug).interactive.mode === 'guided'
      ? 'Follow the reasoning: '
      : 'Try the model: ') + cards.find(card => card.slug === slug).title,
    'The returned focus target retains its specific lesson name.'
  );
  assert.deepEqual(restoredLink.scrollCalls, [{ block: 'center', behavior: 'auto' }]);
  assert.equal(
    browser.host().scrollCalls.length,
    0,
    'Collection-start scrolling cannot overwrite the restored card position.'
  );
  assert.equal(browser.history.forward(), true);
  assert.match(browser.main.innerHTML, /Back to All ideas/);
});

test('topic, query and expanded page reload from URL and lesson return context', t => {
  const initialHash = '#explore/browse/uncertainty/uncertainty%3Astatistics/page/2/search/stat';
  const browser = browserFixture(t, initialHash);
  const state = browser.view().getState();
  assert.equal(state.sectionId, 'uncertainty');
  assert.equal(state.topicId, 'uncertainty:statistics');
  assert.equal(state.query, 'stat');
  assert.equal(state.limit, 24);
  const slug = browser.body().querySelectorAll('[data-explore-card]')[0].dataset.exploreCard;
  browser.clickCard(slug);
  const saved = plain(browser.history.state);
  const reloaded = browserFixture(t, browser.location.hash, saved);
  assert.match(reloaded.main.innerHTML, /data-explore-return/);
  assert.match(reloaded.main.innerHTML, /Back to Statistics/);
  const link = reloaded.main.querySelector('[data-explore-return]');
  const event = {
    target: link,
    defaultPrevented: false,
    button: 0,
    preventDefault() {
      this.defaultPrevented = true;
    }
  };
  link.emit('click', event);
  assert.equal(event.defaultPrevented, true);
  assert.equal(reloaded.location.hash, initialHash);
  assert.deepEqual(plain(reloaded.view().getState()), plain(state));
  const focused = reloaded
    .body()
    .querySelectorAll('[data-explore-card]')
    .find(item => item.dataset.exploreCard === slug);
  assert.equal(focused.focusCalls.length, 1);
});

test('same-hash history entries restore their own lesson focus without a hashchange event', t => {
  const browser = browserFixture(t, '#explore/browse/all/page/2');
  const state = browser.view().getState(),
    first = cards[12].slug,
    second = cards[18].slug;
  browser.history.replaceState(
    browser.context.exploreNavigation.browseEntry(null, state, first),
    '',
    browser.location.hash
  );
  browser.history.pushState(
    browser.context.exploreNavigation.browseEntry(null, state, second),
    '',
    browser.location.hash
  );
  const before = browser.main.replacements;
  assert.equal(browser.history.back(), true);
  assert.equal(browser.main.replacements, before + 1);
  assert.equal(
    browser
      .body()
      .querySelectorAll('[data-explore-card]')
      .find(link => link.dataset.exploreCard === first).focusCalls.length,
    1
  );
  assert.equal(browser.history.forward(), true);
  assert.equal(browser.main.replacements, before + 2);
  assert.equal(
    browser
      .body()
      .querySelectorAll('[data-explore-card]')
      .find(link => link.dataset.exploreCard === second).focusCalls.length,
    1
  );
});

test('same-lesson section and worked-example links preserve collection context across reload and return', t => {
  const browser = browserFixture(t, '#explore/browse/all/page/2');
  const slug = cards[19].slug;
  browser.clickCard(slug);
  const entryCount = browser.entries.length;
  const event = browser.clickLessonLink('#card/' + slug + '/section/lab');
  assert.equal(event.defaultPrevented, true);
  assert.equal(browser.entries.length, entryCount + 1);
  assert.equal(browser.location.hash, '#card/' + slug + '/section/lab');
  assert.match(browser.main.innerHTML, /Back to All ideas/);
  assert.deepEqual(plain(browser.main.querySelector('#lab').focusCalls), [{ preventScroll: true }]);
  assert.equal(
    browser.main.listeners.get('click').size,
    1,
    'Outline navigation keeps one listener instead of accumulating handlers.'
  );
  const exampleId = cards[19].examples[0].id;
  const exampleHref = '#card/' + slug + '/example/' + encodeURIComponent(exampleId);
  assert.equal(browser.clickLessonLink(exampleHref).defaultPrevented, true);
  assert.equal(browser.entries.length, entryCount + 2);
  assert.equal(browser.location.hash, exampleHref);
  assert.match(browser.main.innerHTML, /Back to All ideas/);
  assert.deepEqual(
    plain(browser.main.querySelector('#' + exampleId).focusCalls),
    [{ preventScroll: true }],
    'A worked-example link focuses its decoded DOM leaf while retaining the same collection context.'
  );
  assert.equal(browser.main.listeners.get('click').size, 1);
  const reloaded = browserFixture(t, browser.location.hash, plain(browser.history.state));
  assert.match(reloaded.main.innerHTML, /data-explore-return/);
  assert.match(reloaded.main.innerHTML, /Back to All ideas/);
  const link = reloaded.main.querySelector('[data-explore-return]');
  const backEvent = {
    target: link,
    defaultPrevented: false,
    button: 0,
    preventDefault() {
      this.defaultPrevented = true;
    }
  };
  link.emit('click', backEvent);
  assert.equal(reloaded.location.hash, '#explore/browse/all/page/2');
  assert.equal(reloaded.view().getState().limit, 24);
  assert.equal(
    reloaded
      .body()
      .querySelectorAll('[data-explore-card]')
      .find(item => item.dataset.exploreCard === slug).focusCalls.length,
    1
  );
});

test('section and example link interception respects native modifiers, downloads, targets, other cards and malformed links', t => {
  const browser = browserFixture(t, '#explore/browse/all/page/2');
  const slug = cards[19].slug;
  browser.clickCard(slug);
  const exampleHref = '#card/' + slug + '/example/' + encodeURIComponent(cards[19].examples[0].id);
  for (const modifier of [
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
    { altKey: true },
    { button: 1 }
  ]) {
    for (const href of ['#card/' + slug + '/section/examples', exampleHref]) {
      const before = browser.writes.length;
      assert.equal(browser.clickLessonLink(href, modifier).defaultPrevented, false);
      assert.equal(browser.writes.length, before);
    }
  }
  for (const href of [
    '#card/' + cards[0].slug + '/section/lab',
    'https://example.test/#card/' + slug + '/section/lab',
    '#card/' + slug + '/section/%E0%A4%A',
    '#card/' + slug
  ]) {
    const before = browser.writes.length;
    assert.equal(browser.clickLessonLink(href).defaultPrevented, false, href);
    assert.equal(browser.writes.length, before);
  }
  for (const attributes of [{ download: '' }, { target: '_blank' }, { target: 'another-window' }]) {
    const before = browser.writes.length;
    assert.equal(
      browser.clickLessonLink('#card/' + slug + '/section/examples', {}, attributes)
        .defaultPrevented,
      false
    );
    assert.equal(browser.writes.length, before);
  }
});

test('direct lesson entries focus their heading and valid section/example targets without inventing Explore context', t => {
  const slug = cards[19].slug;
  const exampleHref = '#card/' + slug + '/example/' + encodeURIComponent(cards[19].examples[0].id);
  const direct = browserFixture(t, '#card/' + slug);
  assert.equal(direct.main.querySelector('#card-title').focusCalls.length, 1);
  assert.equal(
    direct.clickLessonLink('#card/' + slug + '/section/examples').defaultPrevented,
    true,
    'Normal same-card navigation supplies a focus handoff regardless of the entry point.'
  );
  assert.equal(direct.writes.length, 1);
  assert.equal(direct.history.state, null);
  assert.equal(direct.main.querySelector('#examples').focusCalls.length, 1);
  assert.doesNotMatch(direct.main.innerHTML, /data-explore-return/);
  assert.equal(direct.clickLessonLink(exampleHref).defaultPrevented, true);
  assert.equal(direct.writes.length, 2);
  assert.equal(direct.history.state, null);
  const example = direct.main.querySelector('#' + cards[19].examples[0].id);
  assert.equal(example.tagName, 'DETAILS');
  assert.equal(example.open, true);
  assert.equal(example.focusCalls.length, 1);
  assert.doesNotMatch(direct.main.innerHTML, /data-explore-return/);
});

test('different same-lesson sections and browser Back retain the actual edited playground node', t => {
  const slug = cards[19].slug,
    browser = browserFixture(t, '#card/' + slug + '/section/lab');
  const lab = browser.main.querySelector('#lab'),
    handoff = browser.context.lessonHandoff;
  lab.value = 'edited control value';
  const mounts = browser.lessonMounts.length,
    replacements = browser.main.replacements;
  browser.clickLessonLink('#card/' + slug + '/section/meaning');
  browser.clickLessonLink(
    '#card/' + slug + '/example/' + encodeURIComponent(cards[19].examples[0].id)
  );
  assert.equal(browser.main.querySelector('#lab'), lab);
  assert.equal(browser.history.back(), true);
  assert.equal(browser.history.back(), true);
  assert.equal(browser.location.hash, '#card/' + slug + '/section/lab');
  assert.equal(browser.main.querySelector('#lab'), lab);
  assert.equal(lab.value, 'edited control value');
  assert.equal(browser.context.lessonHandoff, handoff);
  assert.equal(browser.lessonMounts.length, mounts);
  assert.equal(browser.main.replacements, replacements);
  assert.equal(browser.main.listeners.get('click').size, 1);
});

test('same-hash Playground revisits reopen and focus the existing fold without remounting or replacing edited values', t => {
  const slug = cards[19].slug;
  const browser = browserFixture(t, '#card/' + slug + '/section/lab');
  const lab = browser.main.querySelector('#lab');
  assert.equal(lab.open, true);
  lab.open = false;
  lab.value = 'edited control value';
  const before = {
    mounts: browser.lessonMounts.length,
    replacements: browser.main.replacements,
    writes: browser.writes.length,
    entries: browser.entries.length
  };
  const handoff = browser.context.lessonHandoff;
  assert.equal(browser.clickLessonLink(browser.location.hash).defaultPrevented, true);
  assert.equal(browser.main.querySelector('#lab'), lab);
  assert.equal(browser.context.lessonHandoff, handoff);
  assert.equal(lab.open, true);
  assert.equal(lab.value, 'edited control value');
  assert.equal(lab.focusCalls.length, 2);
  assert.equal(lab.scrollCalls.length, 2);
  assert.deepEqual(
    {
      mounts: browser.lessonMounts.length,
      replacements: browser.main.replacements,
      writes: browser.writes.length,
      entries: browser.entries.length
    },
    before
  );
  browser.context.clearStudios();
  const after = browser.labOpens.length;
  assert.equal(handoff('lab'), false);
  assert.equal(browser.labOpens.length, after);
  assert.equal(browser.context.lessonHandoff, null);
});

test('Definitions navigation reveals only its known vocabulary fold and malformed routes mount a safe card fallback', t => {
  const slug = cards[19].slug;
  const browser = browserFixture(t, '#card/' + slug + '/section/vocabulary');
  const vocabulary = browser.main.querySelector('#vocabulary');
  const fold = vocabulary.querySelector('details.card-vocabulary');
  assert.equal(fold.open, true);
  fold.open = false;
  const writes = browser.writes.length,
    mounts = browser.lessonMounts.length;
  browser.clickLessonLink(browser.location.hash);
  assert.equal(fold.open, true);
  assert.equal(browser.writes.length, writes);
  assert.equal(browser.lessonMounts.length, mounts);
  assert.equal(vocabulary.focusCalls.length, 2);
  const malformed = '#card/' + slug + '/section/%E0%A4%A';
  assert.doesNotThrow(() => {
    browser.location.hash = malformed;
  });
  assert.equal(browser.lessonMounts.at(-1).slug, slug);
  assert.equal(browser.lessonMounts.at(-1).leaf, null);
  assert.match(browser.main.innerHTML, /id="card-title"/);
  assert.equal(browser.main.querySelector('#card-title').focusCalls.length, 1);
  assert.deepEqual(browser.scrolls.at(-1), [0, 0]);
  const direct = browserFixture(t, malformed);
  assert.equal(direct.lessonMounts[0].leaf, null);
  assert.equal(direct.main.querySelector('#card-title').focusCalls.length, 1);
});

test('unknown and empty section leaves reveal the known card heading after a low-page visit', t => {
  const slug = cards[19].slug,
    browser = browserFixture(t, '#card/' + slug);
  for (const leaf of ['deleted-id', '']) {
    browser.context.window.scrollTo(0, 5000);
    browser.location.hash = '#card/' + slug + '/section/' + leaf;
    const title = browser.main.querySelector('#card-title');
    assert.equal(browser.lessonMounts.at(-1).leaf, leaf);
    assert.deepEqual(plain(title.focusCalls), [{ preventScroll: true }]);
    assert.deepEqual(
      plain(title.scrollCalls),
      [{ block: 'start' }],
      'The fallback must bring its focused title back into view, rather than leave focus offscreen.'
    );
    assert.deepEqual(
      browser.scrolls.at(-1),
      [0, 5000],
      'The valid encoded route does not rely on the malformed/base-path window scroll reset.'
    );
  }
  assert.ok(browser.messages.includes('That section or example is unavailable.'));
});

test('modified lesson clicks stay native and direct or stale lesson contexts do not gain return links', t => {
  const browser = browserFixture(t),
    slug = cards[0].slug;
  for (const modifier of [
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
    { altKey: true },
    { button: 1 }
  ]) {
    const before = browser.writes.length;
    assert.equal(browser.clickCard(slug, modifier).defaultPrevented, false);
    assert.equal(browser.writes.length, before);
    assert.equal(browser.location.hash, '#explore');
  }
  const direct = browserFixture(t, '#card/' + slug, { foreign: { keep: true } });
  assert.doesNotMatch(direct.main.innerHTML, /data-explore-return/);
  assert.match(direct.main.innerHTML, /← All ideas/);
  const stale = browser.context.exploreNavigation.lessonEntry(
    null,
    { mode: 'list', sectionId: 'all' },
    cards[1].slug
  );
  const unrelated = browserFixture(t, '#card/' + slug, stale);
  assert.doesNotMatch(unrelated.main.innerHTML, /data-explore-return/);
  assert.match(unrelated.main.innerHTML, /← All ideas/);
});

test('a queued Explore disclosure change cannot overwrite a departed native lesson link', t => {
  const browser = browserFixture(t);
  const slug = cards[0].slug;
  browser.context.history.pushState(null, '', '#card/' + slug);
  const writes = browser.writes.length;
  browser.context.navigateExplore([], { mode: 'overview', pathsOpen: true }, { kind: 'paths' });
  assert.equal(browser.location.hash, '#card/' + slug);
  assert.equal(browser.writes.length, writes);
});
