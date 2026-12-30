import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Inspector = require('../src/scene-inspector.js');
const DuelTools = require('../src/duel-tools.js');
const Discovery = require('../src/discovery.js');
const Duel = require('../src/sponge-duel.js');
const Readable = require('../src/readable-values.js');

const appSource = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');

class Text {
  constructor(value) {
    this.nodeType = 3;
    this.nodeValue = String(value);
  }
  get textContent() {
    return this.nodeValue;
  }
}
class Element {
  constructor(tag, doc) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = doc;
    this.nodeType = 1;
    this.childNodes = [];
    this.attrs = {};
    this.listeners = new Map();
    this.className = '';
    this.disabled = false;
    this.hidden = false;
    this.classList = {
      add: value => {
        this.className += ' ' + value;
      }
    };
  }
  get firstChild() {
    return this.childNodes[0];
  }
  get textContent() {
    return this.childNodes.map(child => child.textContent).join('');
  }
  set textContent(value) {
    this.replaceChildren(new Text(value));
  }
  append(...children) {
    for (const child of children) {
      child.parentNode = this;
      this.childNodes.push(child);
    }
  }
  replaceChildren(...children) {
    for (const child of this.childNodes) child.parentNode = null;
    this.childNodes = [];
    this.append(...children);
  }
  remove() {
    if (this.parentNode)
      this.parentNode.childNodes = this.parentNode.childNodes.filter(node => node !== this);
    this.parentNode = null;
  }
  setAttribute(key, value) {
    this.attrs[key] = String(value);
  }
  getAttribute(key) {
    return this.attrs[key] ?? null;
  }
  addEventListener(event, handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(handler);
  }
  removeEventListener(event, handler) {
    this.listeners.get(event)?.delete(handler);
  }
  focus() {
    assert.equal(this.hidden || this.disabled, false, 'The focus target must be available.');
    this.ownerDocument.activeElement = this;
  }
  dispatch(event) {
    for (const handler of this.listeners.get(event) || []) handler({ target: this });
  }
}
function documentFixture() {
  const doc = {
    createElement(tag) {
      return new Element(tag, this);
    }
  };
  doc.body = doc.createElement('body');
  doc.activeElement = doc.body;
  return doc;
}
function find(host, attribute, value = '') {
  if (host.attrs?.[attribute] === value) return host;
  for (const child of host.childNodes || []) {
    const match = find(child, attribute, value);
    if (match) return match;
  }
  return null;
}
function inspectorFixture(slug, parameters) {
  const doc = documentFixture(),
    host = doc.createElement('section'),
    changes = [];
  let state = { ...parameters },
    inspector;
  inspector = Inspector.mount(host, {
    slug,
    readable: Readable,
    models: Discovery,
    onParameters(patch) {
      changes.push({ ...patch });
      Object.assign(state, patch);
      inspector.update(state, { settled: true });
    }
  });
  inspector.update(state, { settled: true });
  return {
    doc,
    host,
    inspector,
    changes,
    state,
    action: id => find(host, 'data-inspector-action', id)
  };
}
function duelFixture({ cursor = 0, replay = true } = {}) {
  const doc = documentFixture(),
    host = doc.createElement('section'),
    changes = [];
  let state = { ...Duel.defaults('sponge-duel'), cursor };
  const tools = DuelTools.mount(host, {
    slug: 'sponge-duel',
    readable: Readable,
    onParameters(next) {
      changes.push({ ...next });
      state = { ...next };
      return { valid: true };
    },
    ...(replay ? { onReplay() {} } : {})
  });
  tools.update(state, { settled: true });
  return {
    doc,
    tools,
    host,
    changes,
    state: () => ({ ...state }),
    action: id => find(host, 'data-duel-action', id)
  };
}

test('fractal endpoint actions return focus to the named zoom slider without editing refinement', () => {
  const h = inspectorFixture('fractal-geometry', { depth: 2, length: 1 });
  const slider = find(h.host, 'data-lens-zoom');
  for (let i = 0; i < 3; i++) {
    h.action('zoom-in').focus();
    h.action('zoom-in').dispatch('click');
  }
  assert.equal(h.inspector.getState().zoom, 27);
  assert.equal(h.doc.activeElement, slider);
  assert.match(slider.getAttribute('aria-valuetext'), /27 times magnification/);
  h.action('reset-view').focus();
  h.action('reset-view').dispatch('click');
  assert.equal(h.inspector.getState().zoom, 1);
  assert.equal(h.doc.activeElement, slider);
  h.action('zoom-in').focus();
  h.action('zoom-in').dispatch('click');
  h.action('zoom-out').focus();
  h.action('zoom-out').dispatch('click');
  assert.equal(h.doc.activeElement, slider);
  assert.deepEqual(h.changes, []);
  assert.deepEqual(h.state, { depth: 2, length: 1 });
  h.inspector.destroy();
});

test('finishing refinement can hide its button while preserving the camera, comparison and focus', () => {
  const h = inspectorFixture('fractal-geometry', { depth: 4, length: 2 });
  h.inspector.restoreState({ kind: 'fractal', version: 1, zoom: 9, compare: true });
  h.action('refine').focus();
  h.action('refine').dispatch('click');
  assert.equal(h.action('refine').hidden, true);
  assert.equal(h.doc.activeElement, find(h.host, 'data-lens-zoom'));
  assert.deepEqual(h.changes, [{ depth: 5 }]);
  assert.deepEqual(h.state, { depth: 5, length: 2 });
  assert.deepEqual(h.inspector.getState(), { kind: 'fractal', version: 1, zoom: 9, compare: true });
  h.inspector.destroy();
});

test('the final chaos update focuses its trace summary and keeps both starting values', () => {
  const initial = { generation: 35, rate: 3.8, seed: 0.35, delta: 0.000001 },
    h = inspectorFixture('chaos-theory', initial);
  h.action('next-generation').focus();
  h.action('next-generation').dispatch('click');
  const details = find(h.host, 'data-chaos-trace-details');
  assert.equal(h.doc.activeElement, details.firstChild);
  assert.equal(h.doc.activeElement.tagName, 'SUMMARY');
  assert.equal(details.open, true);
  assert.equal(h.action('next-generation').disabled, true);
  assert.deepEqual(h.state, { ...initial, generation: 36 });
  assert.deepEqual(h.changes, [{ generation: 36 }]);
  assert.equal(h.inspector.getState().traceExpanded, true);
  h.inspector.destroy();
});

test('passive inspector updates and quiet view restores leave unrelated focus alone', () => {
  for (const slug of ['fractal-geometry', 'chaos-theory']) {
    const h = inspectorFixture(
      slug,
      slug === 'fractal-geometry'
        ? { depth: 2, length: 1 }
        : { generation: 2, rate: 3.8, seed: 0.35, delta: 0.000001 }
    );
    const other = h.doc.createElement('input');
    other.focus();
    h.inspector.restoreState(
      slug === 'fractal-geometry'
        ? { kind: 'fractal', version: 1, zoom: 27, compare: false }
        : { kind: 'chaos', version: 1, traceExpanded: true }
    );
    h.inspector.update(
      slug === 'fractal-geometry'
        ? { depth: 5, length: 1 }
        : { generation: 36, rate: 3.8, seed: 0.35, delta: 0.000001 },
      { settled: true }
    );
    assert.equal(h.doc.activeElement, other);
    assert.deepEqual(h.changes, []);
    h.inspector.destroy();
  }
});

test('duel contact moves from Step to Throw, then to the recorded replay action', () => {
  const h = duelFixture({ cursor: 11 });
  h.action('step').focus();
  h.action('step').dispatch('click');
  assert.equal(h.doc.activeElement, h.action('throw'));
  assert.equal(h.action('step').disabled, true);
  assert.equal(h.state().cursor, 12);
  h.action('throw').dispatch('click');
  assert.equal(h.doc.activeElement, h.action('replay'));
  assert.equal(h.action('throw').disabled, true);
  assert.equal(h.action('replay').disabled, false);
  assert.equal(h.state().cursor, 13);
  assert.notEqual(h.state().shot, 'none');
  assert.equal(h.changes.length, 2);
  h.tools.destroy();
});

test('a recorded throw without a replay host returns focus to Restart, never a disabled action', () => {
  const h = duelFixture({ replay: false });
  h.action('throw').focus();
  h.action('throw').dispatch('click');
  assert.equal(h.doc.activeElement, h.action('restart'));
  assert.equal(h.action('replay').disabled, true);
  h.tools.destroy();
});

test('duel background updates preserve other focus and do not alter explanation settings', () => {
  const h = duelFixture(),
    other = h.doc.createElement('input');
  h.action('show-odds').dispatch('click');
  h.action('show-log').dispatch('click');
  const expected = h.tools.getState();
  other.focus();
  h.tools.update({ ...h.state(), cursor: 12 }, { settled: true });
  assert.equal(h.doc.activeElement, other);
  assert.deepEqual(h.tools.getState(), expected);
  assert.deepEqual(h.changes, []);
  h.tools.destroy();
  assert.equal(h.doc.activeElement, other);
});

test('rapid chaos keyboard actions follow committed generations while the scene is still moving', () => {
  const doc = documentFixture(),
    host = doc.createElement('section'),
    initial = { generation: 0, rate: 3.8, seed: 0.35, delta: 0.000001 },
    changes = [];
  let target = { ...initial };
  const inspector = Inspector.mount(host, {
    slug: 'chaos-theory',
    readable: Readable,
    models: Discovery,
    getParameters: () => ({ ...target }),
    onParameters(patch) {
      changes.push({ ...patch });
      target = { ...target, ...patch };
    }
  });
  inspector.update(initial, { settled: true });
  const next = find(host, 'data-inspector-action', 'next-generation');
  next.focus();
  for (let i = 0; i < 5; i++) next.dispatch('click');
  assert.deepEqual(
    changes,
    [1, 2, 3, 4, 5].map(generation => ({ generation }))
  );
  assert.deepEqual(target, { ...initial, generation: 5 });
  assert.deepEqual(initial, { generation: 0, rate: 3.8, seed: 0.35, delta: 0.000001 });
  assert.equal(doc.activeElement, next);
  inspector.destroy();
});

function connectionFixture() {
  const doc = documentFixture(),
    section = doc.createElement('section'),
    content = doc.createElement('div'),
    reveal = doc.createElement('button'),
    observe = doc.createElement('input'),
    outside = doc.createElement('input'),
    scrolls = [];
  reveal.isConnected = true;
  observe.checked = true;
  section.scrollIntoView = options => scrolls.push(options);
  const nodes = new Map([
    ['connections', section],
    ['connections-content', content],
    ['reveal-connections', reveal],
    ['observe', observe]
  ]);
  doc.getElementById = id => nodes.get(id) || null;
  // Model only the DOM-removal boundary; the real replacement and native
  // focus behavior are also exercised in isolated Chrome on six lessons.
  let html = '';
  Object.defineProperty(content, 'innerHTML', {
    get: () => html,
    set(value) {
      html = value;
      if (!value.includes('id="reveal-connections"')) {
        reveal.isConnected = false;
        if (doc.activeElement === reveal) doc.activeElement = doc.body;
      }
    }
  });
  const context = vm.createContext({
    document: doc,
    observe: true,
    esc: String,
    connectionTarget: item => item.target
  });
  const focusStart = appSource.indexOf('function focusLessonSection('),
    focusEnd = appSource.indexOf('\nfunction revealLessonTarget(', focusStart),
    connectionsStart = appSource.indexOf('function connections('),
    connectionsEnd = appSource.indexOf('\nfunction workContext(', connectionsStart);
  assert.ok(focusStart >= 0 && focusEnd > focusStart);
  assert.ok(connectionsStart >= 0 && connectionsEnd > connectionsStart);
  vm.runInContext(
    appSource.slice(focusStart, focusEnd) +
      '\n' +
      appSource.slice(connectionsStart, connectionsEnd),
    context
  );
  const card = {
    prompts: [{ prompt: 'What changes?', answer: 'The input changes.' }],
    connections: [
      {
        type: 'analogy',
        target: 'A related lesson',
        reason: 'The ratio is preserved.',
        conditions: 'Same units.',
        evidence_status: 'draft'
      }
    ]
  };
  context.connections(card);
  return { doc, section, content, reveal, observe, outside, scrolls, context, card };
}

test('revealing curated connections transfers focus from the removed button to the revealed section once', () => {
  const h = connectionFixture(),
    original = structuredClone(h.card);
  h.reveal.focus();
  h.reveal.onclick();
  assert.equal(h.context.observe, false);
  assert.equal(h.observe.checked, false);
  assert.equal(h.reveal.isConnected, false);
  assert.equal(h.doc.activeElement, h.section);
  assert.equal(h.section.getAttribute('tabindex'), '-1');
  assert.deepEqual(JSON.parse(JSON.stringify(h.scrolls)), [{ block: 'start' }]);
  assert.match(h.content.innerHTML, /What changes\?/);
  assert.match(h.content.innerHTML, /The ratio is preserved\./);
  assert.deepEqual(h.card, original);
});

test('a programmatic connections reveal preserves unrelated focus and scroll position', () => {
  const h = connectionFixture();
  h.outside.focus();
  h.reveal.onclick();
  assert.equal(h.context.observe, false);
  assert.equal(h.observe.checked, false);
  assert.equal(h.doc.activeElement, h.outside);
  assert.equal(h.section.getAttribute('tabindex'), null);
  assert.deepEqual(h.scrolls, []);
});
