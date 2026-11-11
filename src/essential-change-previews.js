/* Quantitative 360 by 232 card artwork; the host supplies the outer frame. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./essential-change.js') : root.AtlasEssentialChange);
  if (node) module.exports = api;
  root.AtlasEssentialChangePreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const C = {
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#294352',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    mint: '#c6f276',
    red: '#ffab98',
    bg: '#111e2b'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(6)),
    f = v => Number(v.toPrecision(4)).toString().replace(/-/g, '−');
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (x, y, a, b, color = C.grid, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" ${extra}/>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="4" fill="${color}" ${extra}/>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const q = (key, value, body) =>
    `<g data-preview-quantity="${esc(key)}" data-value="${esc(value)}">${body}</g>`;
  const caption = value =>
    `<g data-preview-layer="caption">${text(180, 216, value, C.ink, 17)}</g>`;
  function draw(slug, p, r) {
    if (!M.has(slug) || !r?.valid) return '';
    if (slug === 'complex-logarithm') {
      const a = { x: 91, y: 124 },
        b = { x: 267, y: 124 };
      return (
        q('output', r.output, text(180, 27, 'Log angle v ≈ ' + f(r.output) + ' rad', C.mint, 24)) +
        q(
          'realPart',
          r.realPart,
          text(180, 52, 'u = ln r ≈ ' + f(r.realPart) + ' · sheet ' + p.sheet, C.gold, 17)
        ) +
        text(a.x, 76, 'Input z', C.cyan, 16) +
        text(b.x, 76, 'Selected log', C.mint, 16) +
        line(a.x - 52, a.y, a.x + 52, a.y) +
        line(a.x, a.y - 43, a.x, a.y + 43) +
        line(b.x - 48, b.y, b.x + 48, b.y) +
        line(b.x, b.y - 48, b.x, b.y + 48) +
        line(a.x - 48, a.y, a.x, a.y, C.red, 'stroke-dasharray="4 3"') +
        q(
          'radius',
          p.radius,
          line(a.x, a.y, a.x + 14 * r.zReal, a.y - 14 * r.zImag, C.cyan, 'stroke-width="2"') +
            dot(
              a.x + 14 * r.zReal,
              a.y - 14 * r.zImag,
              C.cyan,
              'data-role="preview-z" data-scale="14"'
            )
        ) +
        q(
          'output',
          r.output,
          line(b.x, b.y, b.x + 30 * r.realPart, b.y, C.gold, 'stroke-width="2"') +
            line(
              b.x + 30 * r.realPart,
              b.y,
              b.x + 30 * r.realPart,
              b.y - 2.6 * r.output,
              C.mint,
              'stroke-width="2"'
            ) +
            dot(
              b.x + 30 * r.realPart,
              b.y - 2.6 * r.output,
              C.mint,
              'data-role="preview-log" data-u-scale="30" data-v-scale="2.6"'
            )
        ) +
        text(a.x, 184, 'z axes: −3 to 3', C.muted, 13) +
        text(b.x, 184, 'u ±1.5; v ±5π', C.muted, 13) +
        caption('One input. Many log values.')
      );
    }
    if (slug === 'continuity') {
      const px = x => 38 + (x + 2) * 71,
        py = y => 169 - (y + 3.2) * 14;
      let body =
        q('output', r.output, text(180, 27, 'Window bound B ≈ ' + f(r.bound), C.mint, 24)) +
        text(
          180,
          52,
          'Window ' +
            (r.windowPass ? 'passes' : 'fails') +
            ' · continuity ' +
            (r.continuous ? 'yes' : 'no'),
          C.gold,
          17
        ) +
        q(
          'epsilon',
          p.epsilon,
          rect(
            38,
            py(p.pointValue + p.epsilon),
            284,
            2 * p.epsilon * 14,
            C.mint,
            'fill-opacity=".15" data-role="preview-epsilon"'
          )
        ) +
        q(
          'delta',
          p.delta,
          rect(
            px(-p.delta),
            80,
            142 * p.delta,
            89,
            C.cyan,
            'fill-opacity=".12" data-role="preview-delta"'
          )
        ) +
        line(38, py(0), 322, py(0)) +
        line(px(0), 80, px(0), 169);
      for (const sign of [-1, 1]) {
        const value = p.family === 'line' ? sign * 1.9 : sign,
          edge = p.family === 'line' ? sign * p.delta : sign,
          start = p.family === 'line' ? 0 : sign;
        body +=
          line(px(0), py(start), px(sign * 1.9), py(value), C.muted, 'stroke-width="2"') +
          line(px(0), py(start), px(sign * p.delta), py(edge), C.gold, 'stroke-width="3"') +
          dot(px(0), py(start), C.bg, 'stroke="' + C.muted + '"');
      }
      body +=
        q(
          'pointValue',
          p.pointValue,
          dot(px(0), py(p.pointValue), C.cyan, 'data-role="preview-center"')
        ) + text(180, 184, 'x: −2 to 2 · y: −3.2 to 3.2', C.muted, 13);
      return body + caption('One window is not a proof.');
    }
    const px = x => 40 + (x + 2) * 70,
      py = v => 166 - (v + 1) * 7.5;
    let body =
      q('output', r.output, text(180, 27, 'Current V(x) ≈ ' + f(r.output), C.mint, 24)) +
      text(180, 52, 'Tilt ' + f(p.tilt) + ' · best ≈ ' + f(r.globalValue), C.gold, 17) +
      line(40, py(0), 320, py(0));
    const points = Array.from({ length: 101 }, (_, i) => {
      const x = -2 + (4 * i) / 100;
      return [px(x), py((x * x - 1) ** 2 + p.tilt * x)];
    });
    body += q(
      'tilt',
      p.tilt,
      `<path d="${points.map(([x, y], i) => (i ? 'L' : 'M') + n(x) + ' ' + n(y)).join(' ')}" fill="none" stroke="${C.cyan}" stroke-width="2" data-role="preview-cost"/>`
    );
    for (const c of r.candidates)
      body += dot(
        px(c.x),
        py(c.value),
        r.globalXs.includes(c.x) ? C.mint : c.kind === 'local minimum' ? C.gold : C.muted
      );
    body +=
      q(
        'output',
        r.output,
        line(
          px(p.probeX),
          py(r.globalValue),
          px(p.probeX),
          py(r.output),
          C.mint,
          'stroke-width="3"'
        ) +
          dot(
            px(p.probeX),
            py(r.output),
            C.cyan,
            'data-role="preview-probe" data-cost="' + r.output + '"'
          )
      ) + text(180, 184, 'x: −2 to 2 · score: −1 to 11', C.muted, 13);
    return body + caption('A local well can lose globally.');
  }
  return Object.freeze({
    has: M.has,
    list: () => M.ids.slice(),
    draw,
    describe: (slug, p, r) =>
      M.specs(slug).title +
      '. ' +
      M.specs(slug).primaryLabel +
      ' ' +
      (r?.valid ? r.output : 'unavailable') +
      '. ' +
      M.specs(slug).setting
  });
});
