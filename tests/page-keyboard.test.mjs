import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const navigation = source.slice(
  source.indexOf('function reuseLessonRoute('),
  source.indexOf("\ndocument.getElementById('cancel-capture')")
);

function fixture({ page = 'atlas', modal = false, handoff = false } = {}) {
  const events = [],
    body = { isConnected: true },
    oldButton = { isConnected: true },
    heading = {
      isConnected: true,
      getClientRects: () => [{}],
      closest: () => null,
      setAttribute(name, value) {
        events.push([name, value]);
      },
      focus(options) {
        document.activeElement = this;
        events.push(['focus', options]);
      }
    },
    dialog = {
      open: modal,
      close() {
        events.push('close capture');
        this.open = false;
        document.activeElement = oldButton;
      }
    },
    document = {
      body,
      activeElement: oldButton,
      getElementById: () => dialog,
      querySelectorAll: () => []
    },
    main = {
      replaceChildren() {
        events.push('replace main');
      },
      querySelectorAll: () => [heading],
      contains: node => node === heading || node === mounted
    },
    mounted = { isConnected: true },
    paint = name => () => {
      events.push(name);
      if (handoff) document.activeElement = mounted;
    },
    context = vm.createContext({
      document,
      main,
      lastRoutedHash: null,
      pendingHeaderTarget: null,
      lessonHandoff: null,
      location: { hash: '#' + page },
      window: { scrollTo() {} },
      capture: { parameters: { x: 2 } },
      captureJob: null,
      clearStudios() {
        events.push('dispose');
        oldButton.isConnected = false;
        document.activeElement = body;
      },
      updateCount() {},
      atlasPage: paint('atlas'),
      indexPage: paint('index'),
      notebookPage: paint('notebook'),
      workbench: paint('workbench'),
      restoreExplorePosition() {},
      AtlasLessonNavigation: { decodeLeaf: value => value }
    });
  vm.runInContext(navigation, context);
  return { context, document, heading, oldButton, mounted, dialog, events };
}

for (const page of ['atlas', 'index', 'notebook', 'workbench']) {
  test(
    page + ' navigation replaces a detached content control with a meaningful focus target',
    () => {
      const h = fixture({ page });
      h.context.route();
      assert.equal(h.document.activeElement, h.heading);
      assert.ok(h.events.includes(page));
      assert.equal(h.context.capture, null);
      assert.ok(
        h.events.find(event => Array.isArray(event) && event[0] === 'tabindex' && event[1] === '-1')
      );
      assert.equal(h.document.title, page[0].toUpperCase() + page.slice(1) + ' · Expression Atlas');
    }
  );
}

test('routing reveals offscreen focus without refocusing controls or moving visible ones', () => {
  const h = fixture({ handoff: true });
  const { window } = h.context;
  window.innerHeight = 320;
  const scrolled = [];
  h.mounted.scrollIntoView = ({ block }) => scrolled.push(block);
  for (const [top, height] of [
    [40, 44],
    [410, 44],
    [-20, 44],
    [8, 900],
    [400, 900]
  ]) {
    h.mounted.getBoundingClientRect = () => ({ top, height, bottom: top + height });
    h.context.route();
    assert.equal(h.document.activeElement, h.mounted);
  }
  assert.deepEqual(scrolled, ['center', 'center', 'start']);
});

test('route fallback keeps an explicit lesson or collection focus handoff', () => {
  const h = fixture({ handoff: true });
  h.context.route();
  assert.equal(h.document.activeElement, h.mounted);
  assert.equal(h.events.filter(event => Array.isArray(event) && event[0] === 'focus').length, 0);
});

test('connected navigation controls and initial body focus do not trigger a second focus announcement', () => {
  const h = fixture();
  for (const previous of [null, undefined, h.oldButton, h.document.body])
    h.context.restoreRouteFocus(previous);
  assert.equal(h.document.activeElement, h.oldButton);
  assert.deepEqual(h.events, []);
});

test('navigation closes an open capture before disposing its page and clears the stale draft', () => {
  const h = fixture({ modal: true, page: 'notebook' });
  h.context.route();
  assert.equal(h.dialog.open, false);
  assert.deepEqual(h.events.slice(0, 2), ['close capture', 'dispose']);
  assert.equal(h.context.capture, null);
  assert.equal(h.document.activeElement, h.heading);
});

test('route fallback skips a hidden alternate view heading', () => {
  const h = fixture(),
    hiddenHeading = {
      getClientRects: () => [{}],
      closest: () => ({ hidden: true }),
      setAttribute() {
        assert.fail('The hidden heading must not become a focus target.');
      }
    };
  h.context.main.querySelectorAll = () => [hiddenHeading, h.heading];
  h.context.route();
  assert.equal(h.document.activeElement, h.heading);
});

test('a followed header suggestion can request content focus while its header input remains connected', () => {
  const h = fixture();
  h.context.restoreRouteFocus(h.oldButton, true);
  assert.equal(h.document.activeElement, h.heading);
});
