import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  Nav = require('../src/lesson-navigation.js');
const cards = fs
  .readdirSync(new URL('../content/cards/', import.meta.url))
  .filter(name => name.endsWith('.json'))
  .map(name =>
    JSON.parse(fs.readFileSync(new URL('../content/cards/' + name, import.meta.url), 'utf8'))
  );

test('every lesson has one current native section, including exact worked-example routes and lab-first starts', () => {
  for (const card of cards) {
    const options = [
      {},
      { labFirst: true },
      { leaf: 'lab' },
      { leaf: 'examples' },
      { leaf: 'grammar' },
      { leaf: card.examples[0].id },
      { leaf: 'unknown-section' }
    ];
    const expected = ['story', 'lab', 'lab', 'examples', 'grammar', 'examples', 'story'];
    options.forEach((settings, i) => {
      const html = Nav.markup(card, settings);
      assert.equal((html.match(/aria-current="location"/g) || []).length, 1, card.slug);
      assert.ok(
        html.includes(
          'data-lesson-section="' +
            expected[i] +
            '" href="#card/' +
            card.slug +
            '/section/' +
            expected[i] +
            '" aria-current="location"'
        ),
        card.slug
      );
      assert.equal((html.match(/<a /g) || []).length, 9);
    });
    assert.equal(Nav.markup(card).includes('>Guided story<'), card.interactive.mode === 'guided');
  }
});

test('lesson navigation loads as a pure classic script and rejects unsafe identities', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/lesson-navigation.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(context.AtlasLessonNavigation.markup(cards[0]), Nav.markup(cards[0]));
  assert.ok(Object.isFrozen(Nav));
  for (const slug of ['__proto__', 'a" onclick="bad', '../card', '<script>'])
    assert.throws(() => Nav.markup({ slug }), TypeError);
  assert.equal(Nav.sectionFor(cards[0], 'toString'), 'story');
  assert.equal(Nav.targetFor(cards[0], 'lab'), 'lab');
  assert.equal(Nav.targetFor(cards[0], cards[0].examples[0].id), cards[0].examples[0].id);
  for (const leaf of ['__proto__', 'card-title', 'unknown-section', '<script>', null])
    assert.equal(Nav.targetFor(cards[0], leaf), null);
  assert.equal(
    Nav.decodeLeaf(encodeURIComponent(cards[0].examples[0].id)),
    cards[0].examples[0].id
  );
  for (const leaf of ['%E0%A4%A', '%', null, {}]) assert.equal(Nav.decodeLeaf(leaf), null);
});

test('the actual app updates one existing sidebar mark for targeted story-to-playground actions', () => {
  const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const start = source.indexOf('function markLessonSection('),
    end = source.indexOf('\nfunction ', start + 10);
  assert.ok(start >= 0 && end > start);
  const nodes = ['story', 'lab', 'examples'].map(id => ({
    dataset: { lessonSection: id },
    attrs: id === 'story' ? { 'aria-current': 'location' } : {},
    setAttribute(key, value) {
      this.attrs[key] = value;
    },
    removeAttribute(key) {
      delete this.attrs[key];
    }
  }));
  const context = { main: { querySelectorAll: () => nodes } };
  vm.runInContext(source.slice(start, end), vm.createContext(context));
  context.markLessonSection('lab');
  assert.deepEqual(
    nodes.map(node => node.attrs['aria-current']),
    [undefined, 'location', undefined]
  );
  context.markLessonSection('missing');
  assert.deepEqual(
    nodes.map(node => node.attrs['aria-current']),
    [undefined, 'location', undefined]
  );
  assert.ok(source.includes("handoff('lab',{scroll:false});"));
  assert.ok(
    source.includes(
      'markLessonSection(globalThis.AtlasLessonNavigation.sectionFor(card,leaf));focusLessonSection(leaf);'
    )
  );
  const css = fs.readFileSync(new URL('../src/experience.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /\.outline a:first-child/);
  assert.match(css, /\.outline a\[aria-current="location"\]/);
});

test('the shared lesson handoff moves focus to its content, with a heading fallback and no extra scroll', () => {
  const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const start = source.indexOf('function focusLessonSection('),
    end = source.indexOf('\nfunction ', start + 10);
  assert.ok(start >= 0 && end > start);
  const target = () => ({
    attrs: {},
    calls: [],
    setAttribute(key, value) {
      this.attrs[key] = value;
    },
    focus(options) {
      this.calls.push(options);
    }
  });
  const lab = target(),
    title = target();
  const context = {
    document: { getElementById: id => (id === 'lab' ? lab : null) },
    main: { querySelector: () => title }
  };
  vm.runInContext(source.slice(start, end), vm.createContext(context));
  assert.equal(context.focusLessonSection('lab'), true);
  assert.equal(lab.attrs.tabindex, '-1');
  assert.equal(lab.calls.length, 1);
  assert.equal(lab.calls[0].preventScroll, true);
  assert.equal(title.calls.length, 0);
  assert.equal(context.focusLessonSection('missing'), true);
  assert.equal(title.calls.length, 1);
  context.main.querySelector = () => null;
  assert.equal(context.focusLessonSection('missing'), false);
});

test('the actual per-card handoff opens known folds, preserves live targets and becomes inert after teardown', () => {
  const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const actual = name => {
    const start = source.indexOf('function ' + name + '('),
      end = source.indexOf('\nfunction ', start + 1);
    assert.ok(start >= 0 && end > start);
    return source.slice(start, end);
  };
  const card = cards[0],
    exampleId = card.examples[0].id;
  const make = tagName => ({
    tagName,
    open: false,
    attrs: {},
    focusCalls: [],
    scrollCalls: [],
    setAttribute(key, value) {
      this.attrs[key] = value;
    },
    focus(value) {
      this.focusCalls.push(value);
    },
    scrollIntoView(value) {
      this.scrollCalls.push(value);
    }
  });
  const lab = make('DETAILS'),
    vocabulary = make('SECTION'),
    fold = make('DETAILS'),
    example = make('DETAILS'),
    title = make('H1');
  vocabulary.querySelector = selector => {
    assert.equal(selector, 'details.card-vocabulary');
    return fold;
  };
  const nodes = new Map([
    ['lab', lab],
    ['vocabulary', vocabulary],
    [exampleId, example],
    ['card-title', title]
  ]);
  let opens = 0,
    marks = [];
  const context = {
    AtlasLessonNavigation: Nav,
    lessonHandoff: null,
    activeStudios: new Set(),
    main: { contains: () => true, querySelector: () => title },
    document: { getElementById: id => nodes.get(id) || null },
    markLessonSection(section) {
      marks.push(section);
    }
  };
  vm.runInContext(
    ['focusLessonSection', 'revealLessonTarget', 'installLessonHandoff'].map(actual).join('\n'),
    vm.createContext(context)
  );
  const handoff = context.installLessonHandoff(card, () => {
    opens++;
    lab.open = true;
  });
  assert.equal(handoff('lab', { scroll: false }), true);
  assert.equal(opens, 1);
  assert.equal(lab.open, true);
  assert.equal(lab.focusCalls.length, 1);
  assert.equal(lab.scrollCalls.length, 0);
  lab.open = false;
  lab.editedValue = 7;
  assert.equal(handoff('lab'), true);
  assert.equal(lab.open, true);
  assert.equal(lab.editedValue, 7);
  assert.equal(lab.scrollCalls.length, 1);
  assert.equal(handoff('vocabulary'), true);
  assert.equal(fold.open, true);
  assert.equal(vocabulary.focusCalls.length, 1);
  assert.equal(handoff(exampleId), true);
  assert.equal(example.open, true);
  assert.equal(example.focusCalls.length, 1);
  assert.equal(marks.at(-1), 'examples');
  const before = marks.length;
  assert.equal(handoff('card-title'), false);
  assert.equal(marks.length, before);
  assert.equal(title.focusCalls.length, 0);
  [...context.activeStudios][0].destroy();
  assert.equal(context.lessonHandoff, null);
  assert.equal(handoff('lab'), false);
  assert.equal(opens, 2);
});

test('unknown and empty initial leaves focus and reveal the known title from a scrolled viewport', () => {
  const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const actual = name => {
    const start = source.indexOf('function ' + name + '('),
      end = source.indexOf('\nfunction ', start + 1);
    assert.ok(start >= 0 && end > start);
    return source.slice(start, end);
  };
  let viewportTop = 5000;
  const messages = [],
    focusCalls = [],
    scrollCalls = [];
  const title = {
    setAttribute() {},
    focus(options) {
      focusCalls.push(options);
      assert.equal(options.preventScroll, true);
    },
    scrollIntoView(options) {
      scrollCalls.push(options);
      viewportTop = 120;
    }
  };
  const context = {
    document: { getElementById: id => (id === 'card-title' ? title : null) },
    main: { querySelector: () => title },
    message: text => messages.push(text)
  };
  vm.runInContext(
    ['focusLessonSection', 'enterLesson'].map(actual).join('\n'),
    vm.createContext(context)
  );
  for (const leaf of ['deleted-id', '']) {
    viewportTop = 5000;
    context.enterLesson(leaf, () => false);
    assert.equal(viewportTop, 120, 'Fallback focus is visible after a previous low-page position.');
  }
  assert.equal(focusCalls.length, 2);
  assert.equal(scrollCalls.length, 2);
  assert.deepEqual(messages, ['That section or example is unavailable.']);
  viewportTop = 5000;
  context.enterLesson(null, () => false);
  assert.equal(
    scrollCalls.length,
    2,
    'A base/malformed-null mount keeps its existing router-owned top reset.'
  );
});
