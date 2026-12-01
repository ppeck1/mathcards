/* Original model-derived strategy thumbnails; the shared frame owns layout. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./strategic-games.js') : root.AtlasStrategicGames);
  if (node) module.exports = api;
  root.AtlasStrategyPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const ids = ['mixed-strategies', 'repeated-games'],
    C = {
      ink: '#eef8f4',
      muted: '#a0b5bc',
      track: '#294352',
      a: '#77d8e8',
      b: '#f5cf78',
      mint: '#c6f276',
      violet: '#baa5ff'
    };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(6));
  const f = v => Number(v.toPrecision(4)).toString();
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const quantity = (key, value, body) =>
    `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function mixed(p, r) {
    const x = 40,
      y = 64,
      w = 280,
      h = 62,
      split = w * p.q,
      top = h * p.p;
    return (
      text(180, 28, 'Choose a mix. Keep them guessing.', C.ink, 21) +
      text(180, 51, 'A left ' + f(p.p) + ' · B left ' + f(p.q), C.muted, 15) +
      rect(x, y, split, top, C.track) +
      rect(x + split, y, w - split, top, C.mint) +
      rect(x, y + top, split, h - top, C.violet) +
      rect(x + split, y + top, w - split, h - top, C.track) +
      quantity(
        'output',
        r.output,
        text(40, 150, 'A expected score ≈ ' + f(r.output), C.mint, 18, 'start') +
          rect(40, 161, 280, 12, C.track) +
          rect(
            40,
            161,
            (280 * r.output) / 4,
            12,
            C.mint,
            'data-role="strategy-mixed-score" data-maximum="4"'
          )
      ) +
      text(40, 184, '0 points', C.muted, 13, 'start') +
      text(320, 184, '4 points', C.muted, 13, 'end')
    );
  }
  function repeated(p, r) {
    let body =
      text(180, 28, 'One choice. Later consequences.', C.ink, 21) +
      text(24, 58, 'A', C.a, 14, 'start') +
      text(24, 83, 'B', C.b, 14, 'start');
    for (let i = 0; i < 24; i++)
      for (const [row, key] of [
        ['a', 'actionA'],
        ['b', 'actionB']
      ]) {
        const item = r.history[i],
          x = 46 + i * 12,
          y = row === 'a' ? 53 : 78;
        body += `<circle cx="${x}" cy="${y}" r="4" fill="${item ? (item[key] === 'C' ? C.mint : C.violet) : C.track}"/>`;
      }
    body += text(180, 109, 'C: contribute · D: skip', C.muted, 14);
    body += quantity(
      'output',
      r.output,
      text(40, 135, 'A discounted score ≈ ' + f(r.output), C.a, 17, 'start') +
        rect(40, 145, 280, 8, C.track) +
        rect(
          40,
          145,
          (280 * r.output) / 80,
          8,
          C.a,
          'data-role="strategy-repeated-score" data-maximum="80"'
        )
    );
    body += quantity(
      'discountedB',
      r.discountedB,
      text(40, 176, 'B discounted score ≈ ' + f(r.discountedB), C.b, 17, 'start') +
        rect(40, 185, 280, 3, C.track) +
        rect(40, 185, (280 * r.discountedB) / 80, 3, C.b)
    );
    return body;
  }
  function draw(slug, p, r) {
    if (!ids.includes(slug) || !r?.valid) return '';
    return (
      '<g data-preview-layer="art">' +
      (slug === ids[0] ? mixed(p, r) : repeated(p, r)) +
      '</g><g data-preview-layer="caption">' +
      text(
        180,
        216,
        slug === ids[0]
          ? 'Areas become expected payoff points.'
          : 'A lapse can echo through later rounds.',
        C.ink,
        15
      ) +
      '</g>'
    );
  }
  return Object.freeze({
    has: slug => ids.includes(slug),
    list: () => [...ids],
    draw,
    describe: slug =>
      slug === ids[0]
        ? 'Four joint probability areas combine into an expected score on a fixed zero-to-four payoff-point scale.'
        : slug === ids[1]
          ? 'The observed simultaneous-action prefix and both discounted scores, using a common fixed zero-to-eighty point scale.'
          : ''
  });
});
