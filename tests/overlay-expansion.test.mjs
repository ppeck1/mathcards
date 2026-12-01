import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Modules = require('../src/playground-modules.js');
const Plot = require('../src/plot-view.js');
const Overlay = require('../src/workspace-overlay.js');
const Graphs = require('../src/module-graphs.js');
const decode = value =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const axes = html => JSON.parse(decode(/data-plot-axes="([^"]*)"/.exec(html)?.[1] || 'null'));
const copy = value => JSON.parse(JSON.stringify(value));

test('read-only coordinate axes gain overlays without inventing an input handle', () => {
  for (const id of [
    'confidence-interval',
    'linear-regression',
    'factorial-interaction',
    'hysteresis'
  ]) {
    const module = Modules.get(id),
      p = module.defaults(),
      graph = module.views.find(view => view.id === 'graph');
    const html = graph.render(p, { id: 'read-only-' + id, view: 'graph' }),
      descriptor = axes(html);
    assert.ok(descriptor, id);
    assert.equal(descriptor.x.key, '', id);
    const declaration = { module_id: id, view: 'graph', axes: descriptor };
    assert.equal(
      Overlay.compatible({ active: declaration, peer: copy(declaration) }).available,
      true,
      id
    );
    assert.doesNotMatch(html, /data-drag-param=""|role="slider"/);
    const changed = copy(declaration);
    changed.axes.x.label += ' different coordinate';
    assert.equal(Overlay.compatible({ active: declaration, peer: changed }).available, false, id);
    changed.axes = copy(descriptor);
    changed.axes.y.unit = 'different-unit';
    assert.equal(Overlay.compatible({ active: declaration, peer: changed }).available, false, id);
  }
});

test('native graph descriptors copy exact projection data and reject unsupported bounds', () => {
  const spec = {
    x: { key: '', label: 'Observed coordinate', min: -2, max: 3, unit: 'm' },
    y: { label: 'Function value', min: -5, max: 10, unit: 'J' }
  };
  const rect = { x: 64, y: 83, width: 658, height: 244 };
  const descriptor = Plot.axesDescriptor(spec, rect);
  assert.deepEqual(descriptor.plot, rect);
  assert.equal(descriptor.x.key, '');
  descriptor.plot.width = 1;
  descriptor.x.min = 99;
  assert.equal(rect.width, 658);
  assert.equal(spec.x.min, -2);
  assert.equal(Plot.axesDescriptor({ ...spec, x: { ...spec.x, max: Infinity } }, rect), null);
  assert.equal(Plot.axesDescriptor({ ...spec, y: { ...spec.y, scale: 'log1p' } }, rect), null);
  assert.equal(Plot.axesDescriptor(spec, { ...rect, width: 0 }), null);
});

test('chaos graph ignores only UI trace state and retains its real initial difference', () => {
  const module = Modules.get('chaos-theory'),
    graph = module.views.find(view => view.id === 'graph'),
    p = module.defaults();
  assert.equal(graph.overlayInspectorIndependent, true);
  assert.notEqual(graph.inspector, false, 'The active trace tools remain available.');
  const snapshot = { kind: 'chaos', version: 1, traceExpanded: true };
  assert.equal(module.validateInspectorState(snapshot).valid, true);
  const before = copy(p),
    context = { id: 'trace-invariance', view: 'graph' };
  assert.equal(
    graph.render(p, { ...context, chaosTrace: true }),
    graph.render(p, { ...context, chaosTrace: false })
  );
  const other = { ...p, delta: p.delta * 2 },
    peers = [p, other];
  const a = Graphs.describe(module.id, p, { graphPeers: peers }),
    b = Graphs.describe(module.id, other, { graphPeers: peers.slice().reverse() });
  assert.deepEqual(a.x.min, b.x.min);
  assert.deepEqual(a.y, b.y);
  assert.notDeepEqual(
    a.series[0].points,
    b.series[0].points,
    'Changing the mathematical delta still changes the actual gap curve.'
  );
  assert.deepEqual(p, before);
  assert.deepEqual(snapshot, { kind: 'chaos', version: 1, traceExpanded: true });
  assert.notEqual(
    Modules.get('fractal-geometry').views.find(view => view.id === 'geometry')
      .overlayInspectorIndependent,
    true,
    'A meaningful zoom is never globally ignored.'
  );
});

test('shared Plot envelopes are symmetric, include pins and never replace model inputs', () => {
  for (const id of [
    'integral-accumulation',
    'complex-multiplication',
    'vector-rotation',
    'chaos-theory'
  ]) {
    const module = Modules.get(id),
      a = module.defaults();
    // Use a real non-axis control, including provider-specific field names.
    const control = module.controls.find(
      field => field.key !== module.primarySweep && field.type !== 'select'
    );
    const b = { ...a, [control.key]: a[control.key] === control.max ? control.min : control.max };
    const pin = { ...a },
      peers = [a, b, pin],
      before = copy(peers);
    assert.equal(module.validateParams(b).valid, true, id);
    const left = Graphs.describe(id, a, { baseline: pin, graphPeers: peers }),
      right = Graphs.describe(id, b, { graphPeers: peers.slice().reverse() });
    assert.deepEqual(left.y, right.y, id);
    for (const spec of [left, right])
      for (const series of spec.series)
        for (const point of series.points) {
          if (Number.isFinite(point.y))
            assert.ok(point.y >= spec.y.min && point.y <= spec.y.max, id);
        }
    assert.deepEqual(peers, before, id);
    assert.equal(left.current[0].x, a[left.x.key], id);
    assert.equal(right.current[0].x, b[right.x.key], id);
  }
});
