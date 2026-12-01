/* The shared card frame supplies its own title; these marks use actual model values. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./essential-number.js') : root.AtlasEssentialNumber);
  if (node) module.exports = api;
  root.AtlasEssentialNumberPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const C = {
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#294352',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    mint: '#c6f276',
    violet: '#b8a1ff'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(5));
  const f = v => String(Number(v.toPrecision(4))).replace(/-/g, '−');
  const text = (x, y, v, color = C.ink, size = 17, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(v)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const circle = (x, y, r, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${color}" ${extra}/>`;
  const q = (key, value, body) =>
    `<g data-preview-quantity="${esc(key)}" data-value="${esc(value)}">${body}</g>`;
  const caption = value =>
    '<g data-preview-layer="caption">' + text(180, 216, value, C.ink, 16) + '</g>';
  function draw(slug, p, r) {
    if (!M.has(slug) || !r?.valid) return '';
    if (slug === 'constant') {
      const px = x => 34 + (292 * x) / 12,
        py = y => 167 - (78 * y) / 12;
      return (
        q('output', r.output, text(180, 31, 'Fee y = ' + f(r.output) + ' credits', C.mint, 25)) +
        q('x', p.x, text(180, 61, 'Visit x = ' + f(p.x) + ' h', C.cyan, 18)) +
        line(34, 167, 326, 167) +
        line(34, 85, 34, 167) +
        q('c', p.c, line(34, py(p.c), 326, py(p.c), C.gold, 3, 'data-role="constant-rule"')) +
        q('x', p.x, circle(px(p.x), py(r.output), 6, C.mint, 'data-role="constant-point"')) +
        text(34, 184, '0', C.muted, 13) +
        text(326, 184, '12 h', C.muted, 13, 'end') +
        caption('Move the input. Keep the fee fixed.')
      );
    }
    if (slug === 'natural-number') {
      let body =
        q('output', r.output, text(180, 31, 'r = ' + r.output + ' whole items', C.mint, 25)) +
        text(180, 61, r.rule, C.cyan, 19);
      for (let row = 0; row < 6; row++)
        for (let col = 0; col < 10; col++) {
          const index = row * 10 + col,
            filled =
              p.operation === 'multiply' ? col < p.count && row < p.second : index < r.output;
          body += q(
            'output',
            r.output,
            circle(
              42 + col * 30,
              89 + row * 17,
              5.5,
              filled ? C.gold : C.grid,
              `data-role="counter" data-filled="${filled}"`
            )
          );
        }
      return body + caption('Successors, sums and equal groups.');
    }
    if (slug === 'integer') {
      const px = x => 34 + (292 * (x + 16)) / 32;
      return (
        q(
          'output',
          r.output,
          text(180, 31, f(p.a) + ' + ' + f(p.b) + ' = ' + f(r.output), C.mint, 26)
        ) +
        text(180, 61, 'Two signed moves from zero', C.muted, 17) +
        line(34, 154, 326, 154) +
        q(
          'a',
          p.a,
          line(px(0), 108, px(p.a), 108, C.cyan, 5, 'data-role="first-move"') +
            circle(px(p.a), 108, 4, C.cyan)
        ) +
        q(
          'b',
          p.b,
          line(px(p.a), 132, px(r.output), 132, C.gold, 5, 'data-role="second-move"') +
            circle(px(r.output), 132, 4, C.gold)
        ) +
        q('output', r.output, circle(px(r.output), 154, 6, C.mint)) +
        text(34, 181, '−16', C.muted, 13) +
        text(180, 181, '0', C.muted, 13) +
        text(326, 181, '16', C.muted, 13) +
        caption('Directed steps on one number line.')
      );
    }
    const px = x => 32 + (296 * (x + 3)) / 6,
      py = y => 184 - (94 * (y + 32)) / 64;
    let connected = false;
    const pathData = Array.from({ length: 121 }, (_, i) => {
      const x = -3 + (6 * i) / 120,
        y = M.curveValue(slug, p, x);
      if (!Number.isFinite(y)) {
        connected = false;
        return '';
      }
      const command = connected ? 'L' : 'M';
      connected = true;
      return command + n(px(x)) + ' ' + n(py(y));
    }).join(' ');
    const path = `<path data-role="polynomial-curve" data-y-min="-32" data-y-max="32" d="${pathData}" fill="none" stroke="${C.gold}" stroke-width="2.5"/>`;
    return (
      q('output', r.output, text(180, 31, 'p(' + f(p.x) + ') = ' + f(r.output), C.mint, 26)) +
      text(180, 61, r.kind + ' · degree ' + r.degreeLabel, C.cyan, 17) +
      line(32, py(0), 328, py(0)) +
      line(px(0), 90, px(0), 184) +
      q('a', p.a, q('b', p.b, q('c', p.c, path))) +
      q('x', p.x, circle(px(p.x), py(r.output), 5, C.mint)) +
      caption('The point evaluates the chosen rule.')
    );
  }
  return Object.freeze({
    has: M.has,
    list: () => M.ids.slice(),
    draw,
    describe: (slug, p, r) =>
      M.has(slug)
        ? M.specs(slug).title +
          '. ' +
          (r?.valid ? M.specs(slug).primaryLabel + ' ' + f(r.output) : 'Choose supported inputs.') +
          '. ' +
          M.specs(slug).setting
        : ''
  });
});
