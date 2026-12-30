import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Playground = require('../src/playground.js');
const Registry = require('../src/module-registry.js');
const Motion = require('../src/motion.js');
const Input = require('../src/scene-input.js');
const Readable = require('../src/readable-values.js');

// A host lifecycle fixture, rather than an HTML/layout emulator. In particular,
// closed DETAILS descendants deliberately retain boxes, as they do in Chromium.
function fixture() {
  let document;
  const text = value => ({
    nodeType: 3,
    nodeName: '#text',
    nodeValue: String(value),
    get textContent() {
      return this.nodeValue;
    },
    cloneNode() {
      return text(this.nodeValue);
    }
  });
  class Element {
    constructor(tag = 'div') {
      this.nodeType = 1;
      this.nodeName = this.tagName = tag.toUpperCase();
      this.attrs = {};
      this.dataset = {};
      this.style = {};
      this.childNodes = [];
      this.selectors = new Map();
      this.lists = new Map();
      this.listeners = new Map();
      this.isConnected = true;
      this.inert = false;
      this.disabled = false;
      this.hidden = false;
      this.focusCount = 0;
      this.boxes = true;
      this.visibility = 'visible';
      const classes = new Set();
      this.classList = {
        add: name => classes.add(name),
        remove: name => classes.delete(name),
        contains: name => classes.has(name)
      };
    }
    get attributes() {
      return Object.entries(this.attrs).map(([name, value]) => ({ name, value }));
    }
    get children() {
      return this.childNodes.filter(child => child.nodeType === 1);
    }
    get firstChild() {
      return this.childNodes[0];
    }
    get textContent() {
      return this.childNodes.map(child => child.textContent).join('');
    }
    set textContent(value) {
      this.childNodes = [text(value)];
    }
    get innerHTML() {
      return this.textContent;
    }
    set innerHTML(value) {
      this.textContent = value;
    }
    get tabIndex() {
      return this.hasAttribute('tabindex')
        ? Number(this.getAttribute('tabindex'))
        : ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY'].includes(this.tagName)
          ? 0
          : -1;
    }
    hasAttribute(key) {
      return Object.hasOwn(this.attrs, key);
    }
    getAttribute(key) {
      return this.attrs[key] ?? null;
    }
    setAttribute(key, value) {
      this.attrs[key] = String(value);
    }
    removeAttribute(key) {
      delete this.attrs[key];
    }
    hasChildNodes() {
      return this.childNodes.length > 0;
    }
    append(child) {
      this.childNodes.push(child);
      child.parentElement = this;
    }
    cloneNode() {
      const node = new Element(this.tagName);
      node.attrs = { ...this.attrs };
      node.childNodes = this.childNodes.map(child => child.cloneNode(true));
      return node;
    }
    contains(element) {
      for (let current = element; current; current = current.parentElement)
        if (current === this) return true;
      return false;
    }
    closest(selector) {
      for (let current = this; current; current = current.parentElement) {
        if (
          (selector.includes('[hidden]') && current.hidden) ||
          (selector.includes('[inert]') && current.inert)
        )
          return current;
      }
      return null;
    }
    matches(selector) {
      return selector === ':disabled' && (this.disabled || !!this.disabledFieldset);
    }
    getClientRects() {
      return this.boxes ? [{}] : [];
    }
    querySelector(selector) {
      return this.selectors.get(selector) || null;
    }
    querySelectorAll(selector) {
      return selector.startsWith('button,a[href]') ? this.targets : this.lists.get(selector) || [];
    }
    addEventListener(type, handler) {
      const listeners = this.listeners.get(type) || new Set();
      listeners.add(handler);
      this.listeners.set(type, listeners);
    }
    removeEventListener(type, handler) {
      this.listeners.get(type)?.delete(handler);
    }
    focus(options) {
      this.preventScroll = options?.preventScroll === true;
      this.focusCount++;
      document.activeElement = this;
    }
    after() {}
    scrollIntoView() {}
  }
  const registry = Registry.createRegistry();
  registry.register({
    id: 'keyboard-host',
    version: '1',
    title: 'Area',
    defaults: () => ({ q: 2 }),
    controls: [{ key: 'q', label: 'Side', type: 'number', min: 0, max: 8 }],
    sweeps: [{ key: 'q', label: 'Side', min: 0, max: 8 }],
    validateParams: p => ({
      valid: Number.isFinite(p.q) && p.q >= 0 && p.q <= 8,
      parameters: { ...p },
      errors: []
    }),
    evaluate: p => ({ valid: true, output: p.q ** 2 }),
    views: ['geometry', 'spatial'].map(id => ({
      id,
      label: id,
      camera: id === 'spatial',
      render: p => '<svg><title>Area ' + p.q ** 2 + '</title></svg>'
    })),
    defaultView: 'geometry',
    readout: (_p, r) => ({ expression: 'Area = ' + r.output, stats: [], insight: '' })
  });
  document = new Element();
  document.body = new Element('body');
  document.createElement = tag => new Element(tag);
  const outside = new Element('button'),
    alreadyInert = new Element('aside'),
    wrapper = new Element();
  document.body.append(outside);
  document.body.append(alreadyInert);
  document.body.append(wrapper);
  alreadyInert.inert = true;
  document.activeElement = outside;
  document.body.style.overflow = 'scroll';
  const root = new Element(),
    surface = new Element(),
    numeric = new Element(),
    numericDetails = new Element('details');
  root.dataset.slot = 'keyboard-slot';
  wrapper.append(root);
  root.append(surface);
  root.append(numericDetails);
  numericDetails.append(numeric);
  root.selectors.set('.lab-surface', surface);
  root.selectors.set('.output', numeric);
  const reset = new Element('button'),
    capture = new Element('button'),
    input = new Element('input');
  input.type = 'number';
  input.dataset.param = 'q';
  input.value = '2';
  for (const [selector, element] of [
    ['[data-reset]', reset],
    ['[data-capture]', capture]
  ]) {
    root.selectors.set(selector, element);
    root.append(element);
  }
  root.append(input);
  root.lists.set('[data-param]', [input]);
  for (const selector of [
    '.visual-stage',
    '.visual-toolbar',
    '.view-switch',
    '.motion-toggle',
    '.pin-toggle',
    '.timeline',
    '.timeline input',
    '.timeline-label',
    '.timeline-value',
    '.story-content',
    '.journey-status',
    '.sweep-label',
    '.speed-label',
    '.sweep-select',
    '.speed-select',
    '.camera-control',
    '.camera-control input',
    '.focus-toggle',
    '.experiment-deck',
    '.scale-chip',
    '.interaction-hint',
    '.live-readout',
    '.lab-insight',
    '.lab-status',
    '.model-data',
    '.model-data-content',
    '.model-data-status'
  ]) {
    const element = new Element(selector === '.focus-toggle' ? 'button' : 'div');
    surface.selectors.set(selector, element);
    element.parentElement = surface;
  }
  surface.querySelector('.story-content').selectors.set('.story-run', new Element('button'));
  const views = registry.get('keyboard-host').views.map(view => {
    const button = new Element('button');
    button.dataset.view = view.id;
    button.parentElement = surface;
    return button;
  });
  surface.lists.set('[data-view]', views);
  const focusButton = surface.querySelector('.focus-toggle');
  root.targets = [reset, ...views, focusButton, input, capture];
  const mediaQueries = new Map(),
    frames = new Map();
  let nextFrame = 0;
  const globals = {
    AtlasModules: registry,
    AtlasMotion: Motion,
    AtlasSceneInput: Input,
    AtlasReadableValues: Readable,
    AtlasModelData: undefined,
    document,
    getComputedStyle: element => ({ visibility: element.visibility }),
    matchMedia(query) {
      const media = new Element();
      media.matches = false;
      mediaQueries.set(query, media);
      return media;
    },
    requestAnimationFrame: callback => {
      frames.set(++nextFrame, callback);
      return nextFrame;
    },
    cancelAnimationFrame: id => frames.delete(id)
  };
  const before = Object.fromEntries(
    Object.keys(globals).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)])
  );
  Object.assign(globalThis, globals);
  const parameters = { q: 2 };
  const host = Playground.mount(root, { slug: 'keyboard-host', parameters });
  function key(name, shiftKey = false) {
    const event = {
      key: name,
      shiftKey,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      }
    };
    for (const handler of root.listeners.get('keydown') || []) handler(event);
    return event;
  }
  return {
    root,
    surface,
    views,
    focusButton,
    reset,
    input,
    host,
    document,
    outside,
    alreadyInert,
    wrapper,
    Element,
    key,
    mediaQueries,
    frames,
    restore() {
      host.destroy();
      for (const [name, descriptor] of Object.entries(before))
        if (descriptor) Object.defineProperty(globalThis, name, descriptor);
        else delete globalThis[name];
    }
  };
}

test('expanded focus enters the dialog and Escape restores focus, inert state and existing semantics without changing the experiment', () => {
  const h = fixture();
  try {
    h.views[1].onclick();
    const camera = h.surface.querySelector('.camera-control input');
    camera.value = '.83';
    camera.oninput({ target: camera });
    h.surface.querySelector('.pin-toggle').onclick();
    const settings = h.host.getViewState(),
      parameters = h.host.getParameters();
    for (const [name, value] of Object.entries({
      role: 'region',
      'aria-label': 'Learner stage',
      'aria-modal': 'false',
      tabindex: '0'
    }))
      h.root.setAttribute(name, value);
    h.focusButton.onclick();
    assert.equal(
      h.document.activeElement,
      h.focusButton,
      'Programmatic entry also starts inside the modal.'
    );
    assert.equal(h.root.getAttribute('role'), 'dialog');
    assert.equal(h.root.getAttribute('aria-modal'), 'true');
    assert.equal(h.focusButton.getAttribute('aria-expanded'), 'true');
    assert.equal(h.outside.inert, true);
    assert.equal(h.alreadyInert.inert, true);
    assert.equal(h.document.body.style.overflow, 'hidden');
    assert.equal(h.key('Escape').defaultPrevented, true);
    assert.equal(h.document.activeElement, h.outside);
    assert.equal(h.outside.preventScroll, false);
    assert.equal(h.root.getAttribute('role'), 'region');
    assert.equal(h.root.getAttribute('aria-label'), 'Learner stage');
    assert.equal(h.root.getAttribute('aria-modal'), 'false');
    assert.equal(h.root.getAttribute('tabindex'), '0');
    assert.equal(h.outside.inert, false);
    assert.equal(h.alreadyInert.inert, true);
    assert.equal(h.document.body.style.overflow, 'scroll');
    assert.equal(h.focusButton.getAttribute('aria-expanded'), 'false');
    assert.deepEqual(h.host.getParameters(), parameters);
    assert.deepEqual(h.host.getViewState(), settings);
  } finally {
    h.restore();
  }
});

test('enabling reduced motion pauses a running sweep without editing inputs, view or pin and never resumes implicitly', () => {
  const h = fixture();
  try {
    h.views[1].onclick();
    h.surface.querySelector('.pin-toggle').onclick();
    const play = h.surface.querySelector('.motion-toggle');
    play.onclick();
    assert.equal(h.root.dataset.motion, 'playing');
    assert.equal(h.frames.size, 1);
    const values = h.host.getParameters(),
      view = h.host.getViewState();
    const media = h.mediaQueries.get('(prefers-reduced-motion:reduce)');
    media.matches = true;
    for (const listener of media.listeners.get('change')) listener();
    assert.equal(h.root.dataset.motion, 'paused');
    assert.equal(play.getAttribute('aria-pressed'), 'false');
    assert.equal(h.frames.size, 0);
    assert.deepEqual(h.host.getParameters(), values);
    assert.deepEqual(h.host.getViewState(), view);
    assert.equal(
      h.surface.querySelector('.lab-status').textContent,
      'Animation paused for reduced motion.'
    );
    media.matches = false;
    for (const listener of media.listeners.get('change')) listener();
    assert.equal(h.frames.size, 0);
    assert.equal(h.root.dataset.motion, 'paused');
    play.onclick();
    assert.equal(h.root.dataset.motion, 'playing');
    assert.equal(h.frames.size, 1);
  } finally {
    h.restore();
    assert.equal(h.frames.size, 0);
  }
});

test('modal Tab wraps around actual eligible controls, excluding closed disclosure contents, disabled fields and hidden targets', () => {
  const h = fixture();
  try {
    const details = new h.Element('details'),
      summary = new h.Element('summary'),
      closedButton = new h.Element('button');
    h.root.append(details);
    details.append(summary);
    details.append(closedButton);
    const disabled = new h.Element('select'),
      fieldsetChild = new h.Element('input'),
      hidden = new h.Element('button'),
      inert = new h.Element('button'),
      negative = new h.Element('button'),
      invisible = new h.Element('button');
    disabled.disabled = true;
    fieldsetChild.disabledFieldset = true;
    hidden.hidden = true;
    inert.inert = true;
    negative.setAttribute('tabindex', '-1');
    invisible.visibility = 'hidden';
    for (const element of [disabled, fieldsetChild, hidden, inert, negative, invisible])
      h.root.append(element);
    h.root.targets.push(
      summary,
      closedButton,
      disabled,
      fieldsetChild,
      hidden,
      inert,
      negative,
      invisible
    );
    h.focusButton.onclick();
    h.reset.focus();
    assert.equal(h.key('Tab', true).defaultPrevented, true);
    assert.equal(
      h.document.activeElement,
      summary,
      'A closed disclosure summary stays reachable; its child cannot become the trap endpoint.'
    );
    assert.equal(summary.preventScroll, false, 'Reverse Tab can reveal the last control.');
    assert.equal(h.key('Tab').defaultPrevented, true);
    assert.equal(h.document.activeElement, h.reset);
    assert.equal(h.reset.preventScroll, false, 'Forward Tab can reveal the first control.');
    details.open = true;
    h.reset.focus();
    h.key('Tab', true);
    assert.equal(
      h.document.activeElement,
      closedButton,
      'Opening the disclosure adds its control to the boundary.'
    );
    h.input.focus();
    assert.equal(h.key('Tab').defaultPrevented, false, 'Intermediate Tab follows browser order.');
  } finally {
    h.restore();
  }
});

test('modal fallback recovers focus from an untabbable mark and handles an empty target list', () => {
  const h = fixture();
  try {
    h.focusButton.onclick();
    h.root.focus();
    assert.equal(h.key('Tab').defaultPrevented, true);
    assert.equal(h.document.activeElement, h.reset);
    h.root.focus();
    h.key('Tab', true);
    assert.equal(h.document.activeElement, h.input, 'Disabled capture is excluded.');
    h.root.targets = [];
    h.input.focus();
    assert.equal(h.key('Tab').defaultPrevented, true);
    assert.equal(h.document.activeElement, h.root);
    assert.equal(h.root.getAttribute('tabindex'), '-1');
  } finally {
    h.restore();
  }
});

test('destroying an expanded host releases the page without stealing replacement focus or changing module settings', () => {
  const h = fixture();
  try {
    h.focusButton.onclick();
    const parameters = h.host.getParameters(),
      settings = h.host.getViewState();
    const replacement = new h.Element('button');
    h.document.body.append(replacement);
    replacement.focus();
    h.host.destroy();
    assert.equal(h.document.activeElement, replacement);
    assert.equal(h.outside.focusCount, 0);
    assert.equal(h.document.body.style.overflow, 'scroll');
    assert.equal(h.outside.inert, false);
    assert.equal(h.alreadyInert.inert, true);
    assert.equal(h.root.getAttribute('role'), null);
    assert.equal(h.root.getAttribute('tabindex'), null);
    assert.equal(h.root.listeners.get('keydown').size, 0);
    assert.deepEqual(h.host.getParameters(), parameters);
    assert.deepEqual(h.host.getViewState(), settings);
  } finally {
    h.restore();
  }
});

test('the focus toggle reveals itself again after the expanded panel changes position', () => {
  const h = fixture();
  try {
    const reveals = [];
    h.focusButton.scrollIntoView = options => reveals.push(options.block);
    h.focusButton.focus();
    h.focusButton.onclick();
    h.key('Escape');
    assert.equal(h.document.activeElement, h.focusButton);
    assert.deepEqual(reveals, ['nearest']);
  } finally {
    h.restore();
  }
});

test('Escape never returns focus to a detached opener', () => {
  const h = fixture();
  try {
    h.focusButton.onclick();
    h.outside.isConnected = false;
    h.key('Escape');
    assert.equal(h.outside.focusCount, 0);
    assert.equal(h.document.activeElement, h.focusButton);
    assert.equal(h.outside.inert, false);
    assert.equal(h.root.getAttribute('role'), null);
  } finally {
    h.restore();
  }
});

test('the scrubber exposes the same named quantity and reading as its paced visible text', () => {
  const h = fixture();
  try {
    const timeline = h.surface.querySelector('.timeline input');
    assert.equal(timeline.getAttribute('aria-label'), 'Scrub Side');
    assert.equal(timeline.getAttribute('aria-valuetext'), 'Side = 2');
    timeline.onkeydown({ key: 'End' });
    timeline.value = '100';
    timeline.oninput();
    assert.deepEqual(h.host.getParameters(), { q: 8 });
    assert.equal(timeline.getAttribute('aria-valuetext'), 'Side = 8');
    assert.equal(
      timeline.getAttribute('aria-valuetext'),
      h.surface.querySelector('.timeline-value').textContent
    );
    timeline.onkeyup();
  } finally {
    h.restore();
  }
});
