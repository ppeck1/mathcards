/* Pure drawing tools shared by original mathematical story adapters. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasStoryStageTools = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const C = Object.freeze({
    bg: '#101f2b',
    grid: '#35515d',
    muted: '#b4cbd0',
    ink: '#edf6f1',
    cyan: '#77d8e8',
    violet: '#c4a9fa',
    gold: '#f5cf78',
    mint: '#c6f276',
    orange: '#ffb089'
  });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
    n = v => (Number.isFinite(v) ? Number(v.toFixed(5)) : 0);
  const f = v =>
    Number.isFinite(v) ? String(Number(v.toPrecision(4))).replace('-', '−') : 'Unavailable';
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const world = (x, y, height) => ({ x, y, height });
  const text = (x, y, value, color = C.muted, size = 14, anchor = 'start') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const attrs = values =>
    Object.entries(values)
      .map(([key, value]) => ` ${key}="${esc(value)}"`)
      .join('');
  const cue = (keys, role, body, extra = {}) =>
    `<g class="story-cue" data-story-part="${role}" data-quantity="${keys}"${attrs(extra)}>${body}</g>`;
  const coordinates = points => points.map(p => [p.x, p.y, p.height].join(',')).join(';');
  function layout(options = {}) {
    const width =
      Number.isFinite(options.storyWidth) && options.storyWidth > 0
        ? clamp(Math.round(options.storyWidth), 300, 900)
        : options.compact
          ? 360
          : 760;
    const height = width < 360 ? 420 : width < 620 ? 460 : 520;
    return {
      width,
      height,
      scale: Math.min(84, width * 0.1362),
      floorY: height - 110,
      stacked: width < 620
    };
  }
  function project(point, options = {}) {
    if (!point || ![point.x, point.y, point.height].every(Number.isFinite)) return null;
    const frame = layout(options),
      camera = Number.isFinite(options.camera) ? clamp(options.camera, 0, 1) : 0.65;
    const yaw = 0.3 + 0.7 * camera,
      pitch = 0.36,
      scale = frame.scale;
    const across = point.x * Math.cos(yaw) - point.y * Math.sin(yaw),
      depth = point.x * Math.sin(yaw) + point.y * Math.cos(yaw);
    return {
      x: frame.width / 2 + scale * across,
      y: frame.floorY + scale * (Math.sin(pitch) * depth - Math.cos(pitch) * point.height),
      depth: Math.cos(pitch) * depth + Math.sin(pitch) * point.height
    };
  }
  function scene(options = {}) {
    const frame = layout(options),
      w = frame.width,
      h = frame.height;
    const namespace =
      'story-stage-' +
      Array.from(String(options.id || options.model || 'scene'))
        .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
        .join('');
    const verticalScale =
      Number.isFinite(options.verticalScale) && options.verticalScale > 0
        ? options.verticalScale
        : 1;
    const worldScale =
      Number.isFinite(options.worldScale) && options.worldScale > 0 ? options.worldScale : 1;
    const center =
      options.center &&
      [options.center.x, options.center.y, options.center.height].every(Number.isFinite)
        ? options.center
        : { x: 0, y: 0, height: 0 };
    const originShift =
      Number.isFinite(options.originY) && options.originY >= 0 && options.originY <= 1
        ? h * options.originY - frame.floorY
        : 0;
    const P = point => {
      if (!point) return null;
      const transformed =
        worldScale === 1 &&
        verticalScale === 1 &&
        center.x === 0 &&
        center.y === 0 &&
        center.height === 0
          ? point
          : {
              x: (point.x - center.x) * worldScale,
              y: (point.y - center.y) * worldScale,
              height: (point.height - center.height) * worldScale * verticalScale
            };
      const projected = project(transformed, options);
      return projected && originShift !== 0
        ? { ...projected, y: projected.y + originShift }
        : projected;
    };
    const line = (a, b, color, width = 2, extra = '') => {
      const u = P(a),
        v = P(b);
      return `<path d="M${n(u.x)} ${n(u.y)}L${n(v.x)} ${n(v.y)}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
    };
    const path = (points, color, width = 2, extra = '') =>
      `<path d="${points
        .map((point, i) => {
          const q = P(point);
          return (i ? 'L' : 'M') + n(q.x) + ' ' + n(q.y);
        })
        .join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
    const poly = (points, color, extra = '') =>
      `<polygon points="${points
        .map(point => {
          const q = P(point);
          return n(q.x) + ',' + n(q.y);
        })
        .join(' ')}" fill="${color}" ${extra}/>`;
    const dot = (point, color, radius = 5, extra = '') => {
      const q = P(point);
      return `<circle cx="${n(q.x)}" cy="${n(q.y)}" r="${radius}" fill="${color}" ${extra}/>`;
    };
    const arrow = (a, b, color, width = 3) => {
      const u = P(a),
        v = P(b),
        angle = Math.atan2(v.y - u.y, v.x - u.x),
        length = Math.hypot(v.x - u.x, v.y - u.y),
        size = Math.min(9, length * 0.35);
      return (
        line(a, b, color, width) +
        `<path d="M${n(v.x - size * Math.cos(angle - 0.45))} ${n(v.y - size * Math.sin(angle - 0.45))}L${n(v.x)} ${n(v.y)}L${n(v.x - size * Math.cos(angle + 0.45))} ${n(v.y - size * Math.sin(angle + 0.45))}" fill="none" stroke="${color}" stroke-width="${width}"/>`
      );
    };
    function surface({
      mesh,
      rows,
      domain = [-2, 2],
      heightMax = 4,
      heightTicks = [0, 2, 4],
      heightLabel = 'height (m)',
      colorRange = [1, 4]
    }) {
      const [lo, hi] = domain;
      let body = '';
      for (let i = 0; i <= 8; i++) {
        const t = lo + ((hi - lo) * i) / 8;
        body +=
          line(world(lo, t, 0), world(hi, t, 0), C.grid, 1) +
          line(world(t, lo, 0), world(t, hi, 0), C.grid, 1);
      }
      const origin = world(lo, lo, 0),
        heightOrigin = world(lo, hi, 0);
      for (const [tip, label, color] of [
        [world(hi + 0.1, lo, 0), 'x', C.cyan],
        [world(lo, hi + 0.1, 0), 'y', C.violet],
        [world(lo, hi, heightMax + 0.2), heightLabel, C.muted]
      ]) {
        const q = P(tip);
        body +=
          line(label === heightLabel ? heightOrigin : origin, tip, color, 1.4) +
          text(clamp(q.x + 8, 24, w - 95), clamp(q.y - 8, 74, h - 65), label, color, 13);
      }
      for (const height of heightTicks) {
        const q = P(world(lo, hi, height));
        body += text(q.x - 9, q.y + 4, height, C.muted, 13, 'end');
      }
      const sorted = mesh
        .map(cell => ({
          ...cell,
          depth: cell.corners.reduce((sum, p) => sum + P(p).depth, 0) / cell.corners.length
        }))
        .sort((a, b) => a.depth - b.depth);
      for (const cell of sorted) {
        const height = cell.corners.reduce((sum, p) => sum + p.height, 0) / cell.corners.length,
          t = clamp((height - colorRange[0]) / (colorRange[1] - colorRange[0]), 0, 1);
        const color = `rgb(${Math.round(30 + 34 * t)},${Math.round(60 + 72 * t)},${Math.round(79 + 61 * t)})`;
        body += poly(
          cell.corners,
          color,
          `data-role="stage-surface-cell" data-world-vertices="${coordinates(cell.corners)}" stroke="${color}" stroke-width=".6"`
        );
      }
      for (const row of rows) body += path(row, '#9dc7c8', 0.65, 'stroke-opacity=".28"');
      for (let i = 0; i < rows[0].length; i++)
        body += path(
          rows.map(row => row[i]),
          '#9dc7c8',
          0.65,
          'stroke-opacity=".28"'
        );
      return body;
    }
    const wrap = (body, { model, caption, description }) =>
      `<figure class="visualization-frame story-stage-scene" data-stage-model="${esc(model)}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${namespace}-title ${namespace}-desc"><title id="${namespace}-title">${esc(caption)}</title><desc id="${namespace}-desc">${esc(description)}</desc><defs><clipPath id="${namespace}-clip"><rect x="12" y="60" width="${w - 24}" height="${h - 120}"/></clipPath><radialGradient id="${namespace}-glow"><stop stop-color="${C.cyan}" stop-opacity=".3"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption>${esc(caption)}</figcaption></figure>`;
    return {
      frame,
      namespace,
      C,
      P,
      world,
      text,
      cue,
      coordinates,
      f,
      n,
      esc,
      line,
      path,
      poly,
      dot,
      arrow,
      surface,
      wrap
    };
  }
  return Object.freeze({ C, layout, project, scene });
});
