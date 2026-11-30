import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Overlay = require('../src/workspace-overlay.js');
const Plot = require('../src/plot-view.js');
const clone = value => JSON.parse(JSON.stringify(value));
const descriptor = () => ({
  version: 1,
  x: { key: 'time', min: 0, max: 10, unit: 's', label: 'Elapsed time', scale: 'linear' },
  y: { min: 0, max: 20, unit: 'm', label: 'Distance', scale: 'linear' },
  plot: { x: 82, y: 84, width: 636, height: 242 }
});
const declaration = (axes = descriptor()) => ({ module_id: 'distance', view: 'graph', axes });
const decodedAxes = html => {
  const attribute = /data-plot-axes="([^"]*)"/.exec(html)?.[1];
  return attribute
    ? JSON.parse(
        attribute
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&amp;/g, '&')
      )
    : null;
};

// The adapter exercises DOM ownership and attribute copying. Browser layout and
// native HTML/SVG parsing are separate checks, not claims of this fixture.
class Node {
  constructor(name, document, attributes = {}) {
    this.localName = name;
    this.nodeName = name;
    this.ownerDocument = document;
    this.attrs = { ...attributes };
    this.children = [];
    this.parentNode = null;
  }
  get attributes() {
    return Object.entries(this.attrs).map(([name, value]) => ({ name, value }));
  }
  setAttribute(name, value) {
    this.attrs[name] = String(value);
  }
  getAttribute(name) {
    return this.attrs[name] ?? null;
  }
  hasAttribute(name) {
    return Object.hasOwn(this.attrs, name);
  }
  appendChild(node) {
    node.remove();
    this.children.push(node);
    node.parentNode = this;
    return node;
  }
  remove() {
    if (this.parentNode)
      this.parentNode.children = this.parentNode.children.filter(node => node !== this);
    this.parentNode = null;
  }
  contains(other) {
    return other === this || this.children.some(node => node.contains(other));
  }
  matches(selector) {
    const result = /^([a-z]+)?(?:\[([\w-]+)(?:="([^"]*)")?\])?$/.exec(selector);
    return (
      !!result &&
      (!result[1] || result[1] === this.localName) &&
      (!result[2] ||
        (this.hasAttribute(result[2]) &&
          (result[3] === undefined || this.getAttribute(result[2]) === result[3])))
    );
  }
  querySelectorAll(selector) {
    const choices = selector.split(',').map(value => value.trim()),
      found = [];
    const visit = node => {
      for (const child of node.children) {
        if (choices.some(choice => child.matches(choice))) found.push(child);
        visit(child);
      }
    };
    visit(this);
    return found;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
  set innerHTML(value) {
    this.children = [];
    const factory = this.ownerDocument.templates.get(value);
    if (factory) this.appendChild(factory());
  }
}
class Document {
  constructor() {
    this.templates = new Map();
    this.created = [];
  }
  createElement(name) {
    const node = new Node(name, this);
    this.created.push(node);
    return node;
  }
  createElementNS(namespace, name) {
    const node = this.createElement(name);
    node.namespaceURI = namespace;
    return node;
  }
}
function harness() {
  const document = new Document(),
    node = (name, attributes = {}) => new Node(name, document, attributes);
  const stage = node('div'),
    svg = node('svg', { 'data-plot-axes': JSON.stringify(descriptor()) }),
    area = node('g', { 'data-plot-area': 'true', 'clip-path': 'url(#active-clip)' });
  const activePath = node('path', {
    'data-series': 'active',
    d: 'M82 326 L718 84',
    'data-quantity': 'output'
  });
  const handle = node('g', { 'data-drag-param': 'time', role: 'slider', tabindex: '0' }),
    text = node('text', { 'data-active-text': 'true' });
  area.appendChild(activePath);
  area.appendChild(handle);
  svg.appendChild(area);
  svg.appendChild(text);
  stage.appendChild(svg);
  let renders = 0,
    lastOptions,
    peerAxes = descriptor(),
    cachedSource,
    empty = false,
    throwing = false;
  const module = {
    id: 'distance',
    version: '1',
    defaultView: 'graph',
    validateParams: p => ({ valid: Number.isFinite(p.value) }),
    views: [
      {
        id: 'graph',
        render(p, options) {
          renders++;
          lastOptions = clone(options);
          if (throwing) throw Error('Unavailable');
          const token = 'peer-' + renders,
            savedValue = p.value;
          document.templates.set(token, () => {
            const peerSvg = node('svg', { 'data-plot-axes': JSON.stringify(peerAxes) }),
              peerArea = node('g', { 'data-plot-area': 'true' });
            peerSvg.appendChild(node('rect', { width: '760', height: '420', fill: '#111e2b' }));
            peerSvg.appendChild(node('text', { 'data-unrelated': 'caption', onclick: 'bad()' }));
            if (!empty) {
              peerArea.appendChild(
                node('path', {
                  'data-series': 'curve',
                  'data-quantity': 'distance output',
                  'data-label': 'Travel distance',
                  d: 'M82 326 L718 ' + savedValue,
                  fill: 'none',
                  stroke: '#c6f276',
                  id: 'source-path',
                  style: 'bad',
                  onclick: 'bad()',
                  href: 'bad'
                })
              );
              const samples = node('g', { 'data-series': 'dots', 'data-quantity': 'output' });
              samples.appendChild(
                node('circle', {
                  'data-role': 'sample-point',
                  'data-x': '1',
                  'data-y': '2',
                  cx: '145.6',
                  cy: '301.8',
                  r: '3'
                })
              );
              samples.appendChild(node('script'));
              peerArea.appendChild(samples);
              const slider = node('g', {
                role: 'slider',
                tabindex: '0',
                'data-drag-param': 'time'
              });
              slider.appendChild(node('circle', { class: 'scene-handle-hit', r: '22' }));
              slider.appendChild(
                node('circle', {
                  'data-role': 'current-point',
                  'data-quantity': 'output',
                  'data-label': 'Current value',
                  'data-x': '5',
                  'data-y': String(savedValue),
                  cx: '400',
                  cy: String(savedValue),
                  r: '5',
                  fill: '#77d8e8'
                })
              );
              peerArea.appendChild(slider);
            }
            peerSvg.appendChild(peerArea);
            cachedSource = peerSvg;
            return peerSvg;
          });
          return token;
        }
      }
    ]
  };
  const active = {
    id: 'work-0',
    label: 'A',
    module,
    parameters: { value: 10 },
    viewState: { view: 'graph', camera: 0.65, baseline: null, inspector: null }
  };
  const peer = {
    id: 'work-1',
    label: 'B',
    module,
    parameters: { value: 12 },
    viewState: { view: 'graph', camera: 0.8, baseline: { value: 8 }, inspector: null }
  };
  return {
    document,
    stage,
    svg,
    area,
    activePath,
    handle,
    text,
    module,
    active,
    peer,
    get renders() {
      return renders;
    },
    get lastOptions() {
      return lastOptions;
    },
    get source() {
      return cachedSource;
    },
    set axes(value) {
      peerAxes = value;
    },
    set empty(value) {
      empty = value;
    },
    set throwing(value) {
      throwing = value;
    }
  };
}

test('overlay provider loads inertly in Node and classic scripts', () => {
  assert.ok(Object.isFrozen(Overlay));
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/workspace-overlay.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(typeof context.AtlasWorkspaceOverlay.paint, 'function');
  assert.equal(Overlay.clear(null), 0);
});

test('Plot declares exact escaped axes without changing mathematical coordinates', () => {
  const spec = {
    title: 'Sample',
    x: { key: 'time', label: 'Time "now" & later', min: -1, max: 1, unit: 's' },
    y: { min: 0, max: 100, unit: 'm', label: 'Distance', scale: 'log1p' },
    series: [
      {
        points: [
          { x: -1, y: 0 },
          { x: 1, y: 100 }
        ]
      }
    ]
  };
  const before = clone(spec),
    html = Plot.render(spec),
    axes = decodedAxes(html);
  assert.deepEqual(axes, {
    version: 1,
    x: { key: 'time', min: -1, max: 1, unit: 's', label: 'Time "now" & later', scale: 'linear' },
    y: { min: 0, max: 100, unit: 'm', label: 'Distance', scale: 'log1p' },
    plot: descriptor().plot
  });
  assert.match(html, /data-plot-area="true"/);
  assert.match(html, /d="M82 326 L718 84"/);
  assert.deepEqual(spec, before);
  assert.equal(decodedAxes(Plot.render({ ...spec, x: { ...spec.x, max: -1 } })), null);
});

test('compatibility requires one module and identical declared axes and physical units', () => {
  const a = declaration(),
    b = declaration();
  assert.equal(Overlay.compatible({ active: a, peer: b }).available, true);
  const mutations = [
    x => (x.x.key = 'distance'),
    x => (x.x.unit = 'min'),
    x => (x.y.unit = 'J'),
    x => (x.y.label = 'Energy'),
    x => (x.x.min = -1),
    x => (x.x.max = 11),
    x => (x.y.scale = 'log1p'),
    x => (x.plot.width = 640),
    x => (x.version = 2),
    x => (x.x.max = Infinity),
    x => (x.y.min = NaN),
    x => (x.plot.height = 0),
    x => (x.extra = true),
    x => (x.x.extra = 'not declared')
  ];
  for (const mutate of mutations) {
    const bad = descriptor();
    mutate(bad);
    assert.equal(Overlay.compatible({ active: a, peer: declaration(bad) }).available, false);
  }
  assert.equal(
    Overlay.compatible({ active: a, peer: { ...b, module_id: 'energy' } }).available,
    false
  );
  assert.equal(
    Overlay.compatible({ active: a, peer: { ...b, view: 'geometry' } }).available,
    false
  );
  assert.equal(Overlay.compatible({ active: a, peer: { ...b, axes: undefined } }).available, false);
  assert.equal(Overlay.compatible().available, false);
  assert.deepEqual(a.axes, descriptor());
});

test('only peer curves, sample dots and current markers enter the active clipping area', () => {
  const h = harness(),
    result = Overlay.paint(h.stage, h);
  assert.equal(result.available, true);
  assert.equal(result.visible, true);
  const group = h.area.querySelector('[data-workspace-overlay]');
  assert.equal(group.parentNode, h.area);
  assert.equal(group.getAttribute('pointer-events'), 'none');
  assert.equal(group.getAttribute('aria-label'), 'B graph overlay on matching axes');
  assert.equal(group.querySelectorAll('[data-series]').length, 2);
  const path = group.querySelector('path');
  assert.equal(path.getAttribute('d'), 'M82 326 L718 12');
  assert.equal(path.getAttribute('stroke'), '#ff9bc7');
  assert.equal(path.getAttribute('stroke-dasharray'), '11 5');
  assert.equal(path.getAttribute('data-quantity'), 'peer:work-1:distance peer:work-1:output');
  assert.equal(path.getAttribute('data-label'), 'B · Travel distance');
  assert.equal(group.querySelectorAll('[data-role="peer-current-point"]').length, 1);
  assert.equal(
    group.querySelectorAll(
      'rect, text, script, [tabindex], [data-drag-param], [onclick], [id], [style], [href]'
    ).length,
    0
  );
  assert.equal(group.querySelector('title').textContent, 'B · Travel distance');
  assert.equal(h.stage.querySelector('[data-series="active"]'), h.activePath);
  assert.equal(h.stage.querySelector('[data-drag-param="time"]'), h.handle);
  assert.equal(h.stage.querySelector('[data-active-text]'), h.text);
  assert.equal(h.source.querySelector('path').getAttribute('stroke'), '#c6f276');
  assert.deepEqual(h.lastOptions.baseline, { value: 8 });
  assert.equal(h.lastOptions.camera, 0.8);
  assert.equal(h.peer.parameters.value, 12);
});

test('a bounded last-template cache follows peer inputs, pins, versions and compact state', () => {
  const h = harness();
  Overlay.paint(h.stage, h);
  Overlay.paint(h.stage, h);
  assert.equal(h.renders, 1);
  assert.equal(h.stage.querySelectorAll('[data-workspace-overlay]').length, 1);
  h.peer.parameters.value = 15;
  Overlay.paint(h.stage, h);
  assert.equal(h.renders, 2);
  assert.equal(
    h.stage.querySelector('[data-workspace-overlay]').querySelector('path').getAttribute('d'),
    'M82 326 L718 15'
  );
  h.peer.viewState.baseline.value = 9;
  Overlay.paint(h.stage, h);
  assert.equal(h.renders, 3);
  Overlay.paint(h.stage, { ...h, compact: true });
  assert.equal(h.renders, 4);
  h.module.version = '2';
  Overlay.paint(h.stage, { ...h, compact: true });
  assert.equal(h.renders, 5);
  assert.equal(h.stage.querySelectorAll('[data-workspace-overlay]').length, 1);
});

test('disabled overlays still report availability and retain no peer graphics', () => {
  const h = harness();
  Overlay.paint(h.stage, h);
  const result = Overlay.paint(h.stage, { ...h, enabled: false });
  assert.equal(result.available, true);
  assert.equal(result.visible, false);
  assert.equal(h.stage.querySelectorAll('[data-workspace-overlay]').length, 0);
  assert.equal(h.renders, 1);
  Overlay.paint(h.stage, h);
  assert.equal(h.renders, 1);
  assert.equal(Overlay.clear(h.stage), 1);
  assert.equal(Overlay.clear(h.stage), 0);
});

test('different bounds, unsupported views and invalid inputs clear the prior overlay honestly', () => {
  for (const kind of ['axes', 'view', 'module', 'invalid', 'error', 'empty', 'inspector']) {
    const h = harness();
    Overlay.paint(h.stage, h);
    if (kind === 'axes') {
      const next = descriptor();
      next.y.max = 40;
      h.axes = next;
      h.peer.parameters.value = 15;
    }
    if (kind === 'view') h.peer.viewState.view = 'geometry';
    if (kind === 'module') h.peer.module = { ...h.module, id: 'other' };
    if (kind === 'invalid') h.peer.parameters.value = NaN;
    if (kind === 'error') {
      h.throwing = true;
      h.peer.parameters.value = 15;
    }
    if (kind === 'empty') {
      h.empty = true;
      h.peer.parameters.value = 15;
    }
    if (kind === 'inspector') h.peer.viewState.inspector = { kind: 'custom', zoom: 2 };
    const result = Overlay.paint(h.stage, h);
    assert.equal(result.available, false, kind);
    assert.ok(result.reason, kind);
    assert.equal(h.stage.querySelectorAll('[data-workspace-overlay]').length, 0, kind);
    assert.equal(h.stage.querySelector('[data-series="active"]'), h.activePath, kind);
  }
});

test('a graph can explicitly declare its saved inspector irrelevant to this view', () => {
  const h = harness();
  h.peer.viewState.inspector = { kind: 'custom', zoom: 2 };
  h.module.views[0].inspector = false;
  assert.equal(Overlay.paint(h.stage, h).available, true);
});

test('peer render contexts retain the complete shared envelope and invalidate the bounded cache', () => {
  const h = harness();
  h.active.graphPeers = [{ value: 10 }, { value: 12 }, { value: 8 }];
  h.active.graphReference = { value: 20 };
  const before = clone(h.active.graphPeers);
  assert.equal(Overlay.paint(h.stage, h).available, true);
  assert.deepEqual(h.lastOptions.graphPeers, before);
  assert.deepEqual(h.lastOptions.reference, { value: 20 });
  const count = h.renders;
  Overlay.paint(h.stage, h);
  assert.equal(h.renders, count);
  h.active.graphPeers.push({ value: 24 });
  Overlay.paint(h.stage, h);
  assert.equal(h.renders, count + 1);
  assert.deepEqual(h.active.graphPeers, [...before, { value: 24 }]);
  const original = h.module.views[0].render;
  h.module.views[0].render = (p, context) => {
    const value = original(p, context);
    context.graphPeers[0].value = 99;
    context.reference.value = 99;
    return value;
  };
  h.active.graphReference = { value: 30 };
  Overlay.paint(h.stage, h);
  assert.equal(h.active.graphPeers[0].value, 10);
  assert.equal(h.active.graphReference.value, 30);
});

test('only an explicit view capability may ignore non-mathematical inspector UI state', () => {
  const h = harness();
  h.peer.viewState.inspector = { kind: 'ui-only', expanded: true };
  assert.equal(Overlay.paint(h.stage, h).available, false);
  h.module.views[0].overlayInspectorIndependent = true;
  assert.equal(Overlay.paint(h.stage, h).available, true);
  assert.deepEqual(h.peer.viewState.inspector, { kind: 'ui-only', expanded: true });
});

test('multi-quantity peer graphs retain distinct dash roles with a compact labelled legend', () => {
  const h = harness();
  const result = Overlay.paint(h.stage, h);
  assert.equal(result.series.length, 2);
  assert.notEqual(result.series[0].dash, result.series[1].dash);
  assert.equal(result.series[0].label, 'Travel distance');
  const legend = h.stage.querySelector('[data-workspace-overlay-legend]');
  assert.ok(legend);
  assert.equal(legend.children.length, 2);
  assert.equal(legend.children[0].children[1].textContent, 'B · Travel distance');
  assert.equal(h.area.querySelectorAll('[data-drag-param]').length, 1);
  Overlay.clear(h.stage);
  assert.equal(h.stage.querySelector('[data-workspace-overlay-legend]'), null);
});

test('excluded endpoints stay hollow and endpoint marks do not flood the comparison legend', () => {
  const h = harness();
  Overlay.paint(h.stage, h);
  const source = h.source.querySelector('[data-plot-area="true"]');
  for (let i = 0; i < 64; i++) {
    const marker = new Node('circle', h.document, {
      'data-series': 'endpoint-' + i,
      'data-role': i % 2 ? 'defined-point' : 'open-point',
      'data-label': i % 2 ? 'Included endpoint' : 'Excluded endpoint',
      cx: String(i),
      cy: '10',
      r: '6',
      fill: i % 2 ? '#c6f276' : '#111e2b'
    });
    source.appendChild(marker);
  }
  const result = Overlay.paint(h.stage, h);
  assert.equal(result.series.length, 2);
  assert.equal(h.stage.querySelector('[data-workspace-overlay-legend]').children.length, 2);
  const layer = h.stage.querySelector('[data-workspace-overlay]');
  assert.equal(
    layer.querySelector('[data-role="peer-open-point"]').getAttribute('fill'),
    '#111e2b'
  );
  assert.equal(
    layer.querySelector('[data-role="peer-defined-point"]').getAttribute('fill'),
    '#ff9bc7'
  );
  assert.equal(layer.querySelectorAll('[data-drag-param]').length, 0);
});
