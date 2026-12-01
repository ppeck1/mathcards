import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Playground = require('../src/playground.js');
const Registry = require('../src/module-registry.js');
const Motion = require('../src/motion.js');
const Input = require('../src/scene-input.js');
const Readable = require('../src/readable-values.js');

// Use the same small host adapter as the static-module checks. Native event
// dispatch and actual DOM detachment are also replayed in isolated Chrome.
function text(value) {
  return {
    nodeType: 3,
    nodeName: '#text',
    nodeValue: String(value),
    get textContent() {
      return this.nodeValue;
    },
    cloneNode() {
      return text(this.nodeValue);
    }
  };
}
class Element {
  constructor(name = 'div') {
    this.nodeType = 1;
    this.nodeName = this.tagName = name.toUpperCase();
    this.childNodes = [];
    this.attrs = {};
    this.dataset = {};
    this.style = {};
    this.listeners = new Map();
    this.selectors = new Map();
    this.matches = new Map();
    this.classList = { add() {}, remove() {} };
    this.isConnected = true;
  }
  get attributes() {
    return Object.entries(this.attrs).map(([name, value]) => ({ name, value }));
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
  }
  cloneNode() {
    const node = new Element(this.nodeName);
    node.attrs = { ...this.attrs };
    node.childNodes = this.childNodes.map(child => child.cloneNode(true));
    return node;
  }
  contains() {
    return false;
  }
  after() {}
  querySelector(selector) {
    return this.selectors.get(selector) || null;
  }
  querySelectorAll(selector) {
    return this.matches.get(selector) || [];
  }
  addEventListener(event, handler) {
    const listeners = this.listeners.get(event) || new Set();
    listeners.add(handler);
    this.listeners.set(event, listeners);
  }
  removeEventListener(event, handler) {
    this.listeners.get(event)?.delete(handler);
  }
  focus() {}
  scrollIntoView() {}
}
function harness(withControl = false, moduleOptions = {}) {
  const registry = Registry.createRegistry();
  registry.register({
    id: 'static-test',
    version: '1',
    title: 'Unit square',
    defaults: () => (withControl ? { q: 2 } : {}),
    validateParams(parameters) {
      const valid = withControl
        ? Object.keys(parameters).length === 1 && Number.isFinite(parameters.q)
        : Object.keys(parameters).length === 0;
      return {
        valid,
        parameters: { ...parameters },
        errors: valid ? [] : [{ field: 'parameters', message: 'Invalid parameters.' }],
        warnings: []
      };
    },
    evaluate: parameters => ({ valid: true, output: withControl ? parameters.q ** 2 : 1 }),
    controls: withControl ? [{ key: 'q', label: 'Side', type: 'number', min: 0, max: 8 }] : [],
    sweeps: [],
    views: ['geometry', 'table'].map(id => ({
      id,
      label: id,
      render: parameters =>
        '<svg data-view="' +
        id +
        '"><title>Area ' +
        (withControl ? parameters.q ** 2 : 1) +
        '</title></svg>'
    })),
    defaultView: 'geometry',
    readout: (_parameters, result) => ({
      expression: 'Area = ' + result.output,
      stats: [{ label: 'AREA', value: result.output, note: 'square units' }],
      insight: 'The area is inspectable without an automatic sweep.'
    }),
    ...moduleOptions
  });
  function createPanel(slot = 'static-slot') {
    const root = new Element(),
      surface = new Element(),
      numeric = new Element(),
      details = new Element('details');
    root.dataset.slot = slot;
    numeric.parentElement = details;
    root.selectors.set('.lab-surface', surface);
    root.selectors.set('.output', numeric);
    root.selectors.set('[data-reset]', new Element('button'));
    root.selectors.set('[data-capture]', new Element('button'));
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
    ])
      surface.selectors.set(selector, new Element());
    surface.querySelector('.story-content').selectors.set('.story-run', new Element('button'));
    const views = registry.get('static-test').views.map(view => {
      const button = new Element('button');
      button.dataset.view = view.id;
      return button;
    });
    surface.matches.set('[data-view]', views);
    if (withControl) {
      const control = new Element('input');
      control.type = 'number';
      control.dataset.param = 'q';
      control.value = '2';
      root.matches.set('[data-param]', [control]);
    }
    root.matches.set('button,input,select,details', [
      ...root.selectors.values(),
      ...surface.selectors.values(),
      ...views,
      ...root.querySelectorAll('[data-param]'),
      details
    ]);
    return { root, surface, numeric, views };
  }
  const panel = createPanel();
  const document = new Element();
  document.activeElement = null;
  document.body = new Element('body');
  document.createElement = name => new Element(name);
  const media = [],
    frames = [],
    cancelledFrames = new Set();
  const globals = {
    AtlasModules: registry,
    AtlasMotion: Motion,
    AtlasSceneInput: Input,
    AtlasReadableValues: Readable,
    AtlasFractalLens: undefined,
    document,
    matchMedia() {
      const query = new Element();
      query.matches = false;
      media.push(query);
      return query;
    },
    requestAnimationFrame(callback) {
      frames.push(callback);
      return frames.length;
    },
    cancelAnimationFrame(id) {
      cancelledFrames.add(id);
    }
  };
  const before = Object.fromEntries(
    Object.keys(globals).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)])
  );
  for (const [key, value] of Object.entries(globals)) globalThis[key] = value;
  const parameters = registry.get('static-test').defaults();
  return {
    registry,
    ...panel,
    createPanel,
    parameters,
    document,
    media,
    frames,
    cancelledFrames,
    restore() {
      for (const [key, descriptor] of Object.entries(before))
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
    }
  };
}

test('destroy releases native controls and retained callbacks cannot rewrite the removed module or reopen focus', () => {
  const h = harness(true);
  let host,
    changes = 0,
    captures = 0;
  try {
    host = Playground.mount(h.root, {
      slug: 'static-test',
      parameters: h.parameters,
      onChange: () => changes++,
      onCapture: () => captures++
    });
    const input = h.root.querySelectorAll('[data-param]')[0],
      camera = h.surface.querySelector('.camera-control input');
    const pin = h.surface.querySelector('.pin-toggle'),
      focus = h.surface.querySelector('.focus-toggle');
    input.value = '3.25';
    input.oninput();
    pin.onclick();
    const callbacks = {
      input: input.oninput,
      reset: h.root.querySelector('[data-reset]').onclick,
      view: h.views[1].onclick,
      pin: pin.onclick,
      camera: camera.oninput,
      capture: h.root.querySelector('[data-capture]').onclick,
      focus: focus.onclick
    };
    focus.onclick();
    assert.equal(h.document.body.style.overflow, 'hidden');
    host.destroy();
    const before = host.getViewState(),
      count = changes;
    assert.notEqual(
      h.document.body.style.overflow,
      'hidden',
      'Destroy exits focus before blocking old callbacks'
    );
    for (const control of h.root.querySelectorAll('button,input,select,details')) {
      for (const event of ['click', 'input', 'change', 'keydown', 'keyup', 'pointerdown', 'toggle'])
        assert.equal(control['on' + event], null);
    }
    assert.equal(h.numeric.parentElement.ontoggle, null);
    input.value = '9';
    callbacks.input();
    callbacks.reset();
    callbacks.view();
    callbacks.pin();
    callbacks.camera({ target: { value: '.95' } });
    callbacks.capture();
    callbacks.focus();
    host.refresh();
    assert.deepEqual(host.getParameters(), { q: 3.25 });
    assert.deepEqual(
      host.getViewState(),
      before,
      'Detached callbacks preserve the saved pin, camera and view'
    );
    assert.equal(changes, count);
    assert.equal(captures, 0);
    assert.notEqual(h.document.body.style.overflow, 'hidden');
    assert.equal(host.applyParameters({ q: 5 }).valid, false);
    assert.equal(host.restoreViewState(before).valid, false);
    host.destroy();
    host = null;
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('old guided replay and inspector callbacks stay inert after a host with pending animation is removed', () => {
  let inspection,
    disposedInspectors = 0;
  const h = harness(true, {
    sweeps: [{ key: 'q', label: 'Side', min: 0, max: 8 }],
    replay: { key: 'q', from: 3, to: 5, mode: 'once' },
    experiments: [
      {
        id: 'grow',
        title: 'Grow the square',
        kicker: 'Area',
        question: 'What changes?',
        prediction: [],
        answerId: 'larger',
        explanation: 'The square grew.',
        insight: 'Side and area differ.',
        start: { q: 2 },
        finish: { q: 4 },
        view: 'geometry',
        sweep: { key: 'q', from: 2, to: 4, durationMs: 300 }
      }
    ],
    inspector(_element, options) {
      inspection = options;
      return {
        viewOptions: () => ({}),
        update() {},
        settle() {},
        destroy() {
          disposedInspectors++;
        }
      };
    }
  });
  let host;
  try {
    host = Playground.mount(h.root, { slug: 'static-test', parameters: h.parameters });
    const oldReplay = h.surface.querySelector('.story-content').querySelector('.story-run').onclick;
    assert.equal(inspection.onReplay(), true);
    assert.equal(host.getParameters().q, 3);
    assert.ok(h.frames.length > 0);
    host.destroy();
    const before = host.getViewState(),
      frameCount = h.frames.length;
    oldReplay();
    inspection.onParameters({ q: 7 });
    inspection.onViewChange();
    assert.equal(inspection.onReplay(), false);
    for (const callback of [...h.frames]) callback(performance.now() + 200);
    assert.deepEqual(host.getParameters(), { q: 3 });
    assert.deepEqual(host.getViewState(), before);
    assert.equal(h.frames.length, frameCount, 'Canceled callbacks cannot start another animation');
    host.destroy();
    host = null;
    assert.equal(disposedInspectors, 1);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('incomplete edits can clear a comparison and recover the exact typed value without pinning NaN', () => {
  const h = harness(true);
  let host;
  try {
    host = Playground.mount(h.root, { slug: 'static-test', parameters: h.parameters });
    const input = h.root.querySelectorAll('[data-param]')[0],
      pin = h.surface.querySelector('.pin-toggle');
    pin.onclick();
    assert.deepEqual(host.getBaseline(), { q: 2 });
    input.value = '';
    input.oninput();
    assert.equal(Number.isNaN(host.getParameters().q), true);
    pin.onclick();
    assert.equal(
      host.getBaseline(),
      null,
      'An existing comparison remains removable during a draft'
    );
    pin.onclick();
    assert.equal(host.getBaseline(), null, 'An incomplete edit is never a comparison baseline');
    assert.match(h.surface.querySelector('.lab-status').textContent, /supported inputs/);
    input.value = '3.125';
    input.oninput();
    pin.onclick();
    assert.deepEqual(host.getParameters(), { q: 3.125 });
    assert.deepEqual(host.getBaseline(), { q: 3.125 });
    h.root.querySelector('[data-reset]').onclick();
    assert.deepEqual(host.getParameters(), { q: 2 });
    assert.equal(host.getBaseline(), null);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('public pause settles a module-owned inspector while manual input leaves its smooth view follower alone', () => {
  let settled = 0;
  const h = harness(true, {
    inspector() {
      return {
        viewOptions: () => ({}),
        update() {},
        settle() {
          settled++;
        },
        destroy() {}
      };
    }
  });
  let host;
  try {
    host = Playground.mount(h.root, { slug: 'static-test', parameters: h.parameters });
    const input = h.root.querySelectorAll('[data-param]')[0];
    input.value = '3.125';
    input.oninput();
    assert.equal(
      settled,
      0,
      'Continuous input does not repeatedly settle a separate viewing animation'
    );
    const before = host.getViewState();
    host.pause();
    assert.equal(settled, 1);
    assert.deepEqual(host.getParameters(), { q: 3.125 });
    assert.deepEqual(host.getViewState(), before);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('destroy cancels a pending captured pointer frame without flushing it into an inactive module', () => {
  const listeners = new Map(),
    frames = [],
    canceled = [],
    released = [];
  let captured = null,
    changes = 0,
    ends = 0;
  const handle = {
    dataset: { dragParam: 'q', dragMin: '0', dragMax: '8', dragX0: '0', dragX1: '400' },
    closest: () => handle,
    focus() {}
  };
  const svg = {
    getScreenCTM: () => ({ inverse: () => ({}) }),
    createSVGPoint: () => ({
      matrixTransform() {
        return { x: this.x };
      }
    })
  };
  const stage = {
    dataset: {},
    querySelector: () => svg,
    contains: candidate => candidate === handle,
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: name => listeners.delete(name),
    setPointerCapture: id => {
      captured = id;
    },
    hasPointerCapture: id => captured === id,
    releasePointerCapture: id => {
      released.push(id);
      captured = null;
    }
  };
  const bound = Input.bind(stage, {
    getValue: () => 2,
    onChange: () => changes++,
    onEnd: () => ends++,
    requestFrame: callback => {
      frames.push(callback);
      return frames.length;
    },
    cancelFrame: id => canceled.push(id)
  });
  const event = {
    pointerId: 11,
    button: 0,
    target: handle,
    clientX: 300,
    clientY: 0,
    preventDefault() {}
  };
  listeners.get('pointerdown')(event);
  listeners.get('pointermove')({ ...event, clientX: 350 });
  assert.equal(captured, 11);
  assert.equal(frames.length, 1);
  assert.equal(changes, 0);
  bound.destroy();
  bound.destroy();
  frames[0]();
  assert.deepEqual(canceled, [1]);
  assert.deepEqual(released, [11]);
  assert.equal(changes, 0);
  assert.equal(ends, 0);
  assert.equal(listeners.size, 0);
  assert.equal(stage.dataset.dragging, undefined);
});
