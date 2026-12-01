/* Compact physical previews consume the same evaluated thermal state. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./thermal-dynamics.js') : root.AtlasThermalDynamics);
  if (node) module.exports = api;
  root.AtlasThermalDynamicsPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const C = {
    ink: '#eef8f4',
    muted: '#a0b5bc',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    warm: '#ffb08a',
    grid: '#294352'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(5)),
    f = v => Number(v.toPrecision(4)).toString().replace('-', '−');
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const mark = (key, value, body) =>
    `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  const caption = t => `<g data-preview-layer="caption">${text(180, 216, t, C.ink, 16)}</g>`;
  const color = t => {
    const u = Math.max(0, Math.min(1, (t - 293) / 40));
    return `rgb(${Math.round(70 + 180 * u)},${Math.round(162 - 12 * u)},${Math.round(212 - 92 * u)})`;
  };
  function draw(id, p, r) {
    if (!M.has(id) || !r?.valid) return '';
    let body = mark(
      'output',
      r.output,
      text(
        180,
        33,
        id === 'heat-conduction' ? f(r.output) + ' W heat rate' : f(r.output) + ' J work per cycle',
        C.gold,
        23
      )
    );
    if (id === 'heat-conduction') {
      const side = r.faceSide * 110,
        depth = p.thickness * 110,
        base = 170;
      body += mark(
        'area',
        p.area,
        rect(
          35,
          base - side,
          side,
          side,
          color(r.hotTemperature),
          'stroke="' + C.warm + '" stroke-width="2"'
        ) + text(35 + side / 2, base - side / 2 + 6, 'A', C.ink, 20)
      );
      for (let j = 0; j < 10; j++) {
        const x0 = 195 + (depth * j) / 10,
          t = 293 + p.deltaT * (1 - (j + 0.5) / 10);
        body += mark(
          'deltaT thickness',
          p.deltaT,
          rect(x0, base - side, depth / 10, side, color(t))
        );
      }
      body +=
        rect(195, base - side, depth, side, 'none', 'stroke="' + C.cyan + '" stroke-width="2"') +
        text(90, 183, 'Square face A', C.muted, 14) +
        text(250, 183, 'Thickness L', C.muted, 14);
      return body + caption('Area and thickness shape the rate.');
    }
    body += text(180, 60, 'Energy scale: 0–400 J', C.muted, 14);
    for (const [y, value, label, key, c] of [
      [82, p.heatInput, 'Heat in', 'heatInput', C.warm],
      [123, r.work, 'Work', 'output', C.gold],
      [164, r.rejectedHeat, 'Heat out', 'rejectedHeat', C.cyan]
    ])
      body += mark(
        key,
        value,
        text(14, y + 11, label, c, 15, 'start') +
          rect(90, y, 240, 13, C.grid) +
          rect(90, y, (240 * value) / 400, 13, c)
      );
    return body + caption('Heat in = work + heat rejected.');
  }
  function describe(id, p, r) {
    if (!M.has(id) || !r?.valid) return 'Thermal preview unavailable.';
    return id === 'heat-conduction'
      ? 'The square face represents ' +
          f(p.area) +
          ' square metres, and the side view represents ' +
          f(p.thickness) +
          ' metres of wall thickness on the same fixed length scale. The maintained face-temperature difference is ' +
          f(p.deltaT) +
          ' kelvin; the steady total heat-transfer rate is ' +
          f(r.output) +
          ' watts.'
      : 'Three common-scale energy bars represent heat absorbed, work delivered and heat rejected in one completed cycle. The absorbed ' +
          f(p.heatInput) +
          ' joules divide into ' +
          f(r.output) +
          ' joules of work and ' +
          f(r.rejectedHeat) +
          ' joules of rejected heat. Reservoir temperatures separately set the Carnot efficiency ceiling.';
  }
  return Object.freeze({ has: M.has, list: () => M.ids.slice(), draw, describe });
});
