/* Peer graph marks on explicitly matching axes. No clocks or shared model state. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasWorkspaceOverlay = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const cache = new WeakMap();
  const color = '#ff9bc7';
  const namespace = 'http://www.w3.org/2000/svg';
  const sameKeys = (value, keys) =>
    value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.keys(value).length === keys.length &&
    keys.every(key => Object.hasOwn(value, key));
  const strings = (value, keys) => keys.every(key => typeof value[key] === 'string');
  const finite = (value, keys) => keys.every(key => Number.isFinite(value[key]));
  function normalizedAxes(value) {
    if (!sameKeys(value, ['version', 'x', 'y', 'plot']) || value.version !== 1) return null;
    const { x, y, plot } = value;
    if (
      !sameKeys(x, ['key', 'min', 'max', 'unit', 'label', 'scale']) ||
      !strings(x, ['key', 'unit', 'label', 'scale']) ||
      !x.label.trim() ||
      !finite(x, ['min', 'max']) ||
      x.max <= x.min ||
      x.scale !== 'linear'
    )
      return null;
    if (
      !sameKeys(y, ['min', 'max', 'unit', 'label', 'scale']) ||
      !strings(y, ['unit', 'label', 'scale']) ||
      !y.label.trim() ||
      !finite(y, ['min', 'max']) ||
      y.max <= y.min ||
      !['linear', 'log1p'].includes(y.scale) ||
      (y.scale === 'log1p' && y.min < 0)
    )
      return null;
    if (
      !sameKeys(plot, ['x', 'y', 'width', 'height']) ||
      !finite(plot, ['x', 'y', 'width', 'height']) ||
      plot.width <= 0 ||
      plot.height <= 0
    )
      return null;
    return {
      version: 1,
      x: { key: x.key, min: x.min, max: x.max, unit: x.unit, label: x.label, scale: x.scale },
      y: { min: y.min, max: y.max, unit: y.unit, label: y.label, scale: y.scale },
      plot: { x: plot.x, y: plot.y, width: plot.width, height: plot.height }
    };
  }
  const moduleId = slot => slot?.module_id || slot?.module?.id;
  const view = slot => slot?.viewState?.view || slot?.view || slot?.module?.defaultView;
  function eligible(active, peer) {
    if (typeof moduleId(active) !== 'string' || typeof moduleId(peer) !== 'string')
      return 'Choose two modules to compare.';
    if (moduleId(active) !== moduleId(peer))
      return 'Use the same idea in both modules to compare its curves here.';
    if (view(active) !== 'graph' || view(peer) !== 'graph')
      return 'Choose Graph to compare matching curves here.';
    return null;
  }
  function compatible({ active, peer } = {}) {
    const reason = eligible(active, peer);
    if (reason) return { available: false, reason };
    const a = normalizedAxes(active.axes),
      b = normalizedAxes(peer.axes);
    if (!a || !b)
      return {
        available: false,
        reason: 'This graph is available on its own in the shared canvas.'
      };
    if (JSON.stringify(a) !== JSON.stringify(b))
      return {
        available: false,
        reason: 'These graph axes, units or scales differ. Select a module to inspect its own view.'
      };
    return { available: true, reason: 'Both graphs declare the same axes, units and scales.' };
  }
  function axes(svg) {
    try {
      return normalizedAxes(JSON.parse(svg?.getAttribute('data-plot-axes') || 'null'));
    } catch (_) {
      return null;
    }
  }
  function clear(stage) {
    const existing = stage?.querySelectorAll?.('[data-workspace-overlay]') || [];
    for (const node of existing) node.remove();
    for (const node of stage?.querySelectorAll?.('[data-workspace-overlay-legend]') || [])
      node.remove();
    return existing.length;
  }
  const geometryAttributes = new Set([
    'd',
    'points',
    'x1',
    'y1',
    'x2',
    'y2',
    'cx',
    'cy',
    'r',
    'rx',
    'ry',
    'transform',
    'opacity',
    'fill-opacity',
    'stroke-opacity',
    'stroke-width',
    'stroke-linecap',
    'stroke-linejoin',
    'data-x',
    'data-y',
    'data-value'
  ]);
  const graphics = new Set(['g', 'path', 'circle', 'ellipse', 'line', 'polyline', 'polygon']);
  function copiedMark(source, document, peer, dash = '11 5') {
    const name = String(source.localName || source.nodeName).toLowerCase();
    if (!graphics.has(name)) return null;
    const next = document.createElementNS(namespace, name);
    for (const attribute of Array.from(source.attributes || [])) {
      if (geometryAttributes.has(attribute.name))
        next.setAttribute(attribute.name, attribute.value);
      if (attribute.name === 'data-quantity')
        next.setAttribute(
          attribute.name,
          attribute.value
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .map(key => 'peer:' + encodeURIComponent(String(peer.id || 'peer')) + ':' + key)
            .join(' ')
        );
      if (attribute.name === 'data-series')
        next.setAttribute(
          attribute.name,
          'peer:' + encodeURIComponent(String(peer.id || 'peer')) + ':' + attribute.value
        );
      if (attribute.name === 'data-role')
        next.setAttribute(attribute.name, 'peer-' + attribute.value);
      if (attribute.name === 'data-label')
        next.setAttribute(
          attribute.name,
          (peer.label || peer.id || 'Other module') + ' · ' + attribute.value
        );
    }
    for (const child of Array.from(source.children || [])) {
      const copy = copiedMark(child, document, peer, dash);
      if (copy) next.appendChild(copy);
    }
    next.setAttribute('stroke', color);
    if (name === 'path' || name === 'line' || name === 'polyline' || name === 'polygon') {
      next.setAttribute('stroke-dasharray', dash);
      next.setAttribute(
        'fill',
        source.getAttribute('fill') === 'none' || !source.hasAttribute('fill') ? 'none' : color
      );
    } else if (name === 'circle' || name === 'ellipse') {
      next.setAttribute(
        'fill',
        source.getAttribute('data-role') === 'open-point'
          ? '#111e2b'
          : source.getAttribute('data-role') === 'current-point' ||
              source.getAttribute('fill') === 'none'
            ? 'none'
            : color
      );
      if (source.getAttribute('data-role') === 'current-point')
        next.setAttribute('stroke-width', '2.5');
    }
    if (source.hasAttribute('data-label')) {
      const title = document.createElementNS(namespace, 'title');
      title.textContent =
        (peer.label || peer.id || 'Other module') + ' · ' + source.getAttribute('data-label');
      next.appendChild(title);
    }
    if ((name === 'circle' || name === 'ellipse') && source.hasAttribute('stroke-dasharray'))
      next.setAttribute('stroke-dasharray', source.getAttribute('stroke-dasharray'));
    return next;
  }
  const patterns = ['11 5', '3 4', '11 4 2 4', '1 4', '8 3 1 3', '16 4 2 4'];
  const seriesPattern = index => patterns[index] || '11 4 ' + '2 4 '.repeat(index - 4);
  function legend(stage, series, peer) {
    if (series.length < 2) return;
    const document = stage.ownerDocument,
      box = document.createElement('div');
    box.setAttribute('data-workspace-overlay-legend', String(peer.id || 'peer'));
    box.setAttribute('class', 'workspace-overlay-legend');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Other module graph quantities');
    for (const item of series) {
      const row = document.createElement('span'),
        icon = document.createElementNS(namespace, 'svg');
      icon.setAttribute('viewBox', '0 0 38 12');
      icon.setAttribute('width', '38');
      icon.setAttribute('height', '12');
      icon.setAttribute('aria-hidden', 'true');
      if (item.points) {
        for (const x of [7, 19, 31]) {
          const dot = document.createElementNS(namespace, 'circle');
          dot.setAttribute('cx', String(x));
          dot.setAttribute('cy', '6');
          dot.setAttribute('r', '2.5');
          dot.setAttribute('fill', color);
          icon.appendChild(dot);
        }
      } else {
        const line = document.createElementNS(namespace, 'line');
        for (const [name, value] of Object.entries({
          x1: '0',
          x2: '38',
          y1: '6',
          y2: '6',
          stroke: color,
          'stroke-width': '2.5',
          'stroke-dasharray': item.dash
        }))
          line.setAttribute(name, value);
        icon.appendChild(line);
      }
      const label = document.createElement('span');
      label.textContent = (peer.label || peer.id || 'Other module') + ' · ' + item.label;
      row.appendChild(icon);
      row.appendChild(label);
      box.appendChild(row);
    }
    stage.appendChild(box);
  }
  function peerTemplate(stage, peer, compact, active) {
    const graph = peer.module?.views?.find(item => item.id === 'graph');
    if (!graph || typeof graph.render !== 'function')
      return { reason: 'The other module has no graph view.' };
    if (
      peer.viewState?.inspector != null &&
      graph.inspector !== false &&
      graph.overlayInspectorIndependent !== true
    )
      return { reason: 'This graph uses inspector settings that need its selected view.' };
    let key;
    try {
      key = JSON.stringify([
        peer.id,
        peer.module.version,
        peer.parameters,
        peer.viewState,
        active?.graphPeers,
        active?.graphReference,
        active?.parameters,
        compact
      ]);
    } catch (_) {
      return { reason: 'The comparison inputs are not ordinary saved data.' };
    }
    const prior = cache.get(stage);
    if (prior?.module === peer.module && prior.key === key) return prior;
    let template;
    try {
      const parameters = { ...peer.parameters };
      const checked = peer.module.validateParams?.({ ...parameters });
      if (checked && !checked.valid)
        template = { reason: 'Choose valid inputs for the other module.' };
      else {
        const state = peer.viewState || {},
          holder = stage.ownerDocument.createElement('div');
        const html = graph.render(parameters, {
          id: 'workspace-peer-' + String(peer.id || 'peer'),
          slot: peer.id,
          view: 'graph',
          compact,
          graphPeers: active?.graphPeers?.map(parameters => ({ ...parameters })),
          reference: active?.graphReference ? { ...active.graphReference } : undefined,
          camera: state.camera ?? 0.65,
          baseline: state.baseline == null ? null : { ...state.baseline }
        });
        if (typeof html !== 'string') throw new TypeError('A graph must render inert markup.');
        holder.innerHTML = html;
        const svg = holder.querySelector('svg[data-plot-axes]'),
          declared = axes(svg);
        template = declared
          ? { svg, axes: declared }
          : { reason: 'The other graph is available on its own in the shared canvas.' };
      }
    } catch (_) {
      template = { reason: 'The comparison graph is unavailable for these inputs.' };
    }
    const next = { ...template, key, module: peer.module };
    cache.set(stage, next);
    return next;
  }
  function paint(stage, { active, peer, enabled = true, compact = false } = {}) {
    clear(stage);
    const labels = {
      activeLabel: active?.label || active?.id || 'Selected module',
      peerLabel: peer?.label || peer?.id || 'Other module'
    };
    const unavailable = reason => ({ available: false, visible: false, ...labels, reason });
    try {
      const reason = eligible(active, peer);
      if (reason) return unavailable(reason);
      const svg = stage?.querySelector?.('svg[data-plot-axes]'),
        declared = axes(svg),
        area = svg?.querySelector('[data-plot-area="true"]');
      if (!declared || !area || !stage.ownerDocument)
        return unavailable('This graph is available on its own in the shared canvas.');
      const template = peerTemplate(stage, peer, Boolean(compact), active);
      if (template.reason) return unavailable(template.reason);
      const checked = compatible({
        active: { module_id: moduleId(active), view: view(active), axes: declared },
        peer: { module_id: moduleId(peer), view: view(peer), axes: template.axes }
      });
      if (!checked.available) return unavailable(checked.reason);
      const marks = Array.from(
        template.svg.querySelectorAll('[data-series], [data-role="current-point"]')
      );
      const outer = marks.filter(
        node => !marks.some(other => other !== node && other.contains(node))
      );
      if (!outer.length) return unavailable('The other graph has no comparison marks.');
      const state = {
        available: true,
        visible: Boolean(enabled),
        ...labels,
        color,
        dash: '11 5',
        reason: enabled
          ? labels.peerLabel + ' appears as rose comparison marks on the same axes.'
          : 'Matching axes. Turn on overlay to compare the other module.'
      };
      if (!enabled) return state;
      const group = stage.ownerDocument.createElementNS(namespace, 'g');
      group.setAttribute('data-workspace-overlay', String(peer.id || 'peer'));
      group.setAttribute('pointer-events', 'none');
      group.setAttribute('role', 'img');
      group.setAttribute('aria-label', labels.peerLabel + ' graph overlay on matching axes');
      const series = [];
      let seriesIndex = 0;
      for (const node of outer) {
        const isSeries =
            node.hasAttribute('data-series') &&
            !['open-point', 'defined-point'].includes(node.getAttribute('data-role')),
          dash = isSeries ? seriesPattern(seriesIndex++) : '11 5';
        const copy = copiedMark(node, stage.ownerDocument, peer, dash);
        if (copy) group.appendChild(copy);
        if (isSeries)
          series.push({
            label: node.getAttribute('data-label') || 'Comparison curve ' + seriesIndex,
            dash,
            points:
              ['circle', 'ellipse'].includes(
                String(node.localName || node.nodeName).toLowerCase()
              ) ||
              (!node.querySelector('path') && !!node.querySelector('circle'))
          });
      }
      if (!group.children.length)
        return unavailable('The other graph has no supported comparison marks.');
      area.appendChild(group);
      legend(stage, series, peer);
      return { ...state, series };
    } catch (_) {
      return unavailable('The graphs could not be compared on shared axes.');
    }
  }
  return Object.freeze({ compatible, paint, clear });
});
