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
  assert.ok(source.includes("markLessonSection('lab');"));
  assert.ok(source.includes("markLessonSection('lab');focusLessonSection('lab');"));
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
