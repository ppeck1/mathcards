/* Original compact probability bars; the shared card host supplies the frame. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./sponge-duel.js') : root.AtlasSpongeDuel);
  if (node) module.exports = api;
  root.AtlasDuelPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = value => Number(value.toFixed(6));
  const f = value => Number(value.toPrecision(4)).toString();
  const text = (x, y, value, color = '#eef8f4', size = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const rect = (x, y, width, height, color, extra = '') =>
    `<rect x="${x}" y="${y}" width="${n(width)}" height="${height}" fill="${color}" ${extra}/>`;
  const quantity = (key, value, body) =>
    `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function draw(slug, p, r) {
    if (slug !== 'sponge-duel' || !r?.valid) return '';
    return (
      `<g data-preview-layer="art">` +
      text(180, 28, 'Step, or throw?', '#eef8f4', 25) +
      text(
        180,
        56,
        'Gap ' + r.gap + ' · Player ' + String(r.turn).toUpperCase() + ' to act',
        '#a0b5bc',
        16
      ) +
      quantity(
        'output',
        r.output,
        text(44, 87, 'A win chance ≈ ' + f(r.output), '#c6f276', 18, 'start') +
          rect(44, 98, 272, 18, '#294352') +
          rect(44, 98, 272 * r.output, 18, '#c6f276', 'data-role="duel-a-chance" data-maximum="1"')
      ) +
      quantity(
        'bWin',
        r.bWin,
        text(44, 141, 'B win chance ≈ ' + f(r.bWin), '#77d8e8', 18, 'start') +
          rect(44, 152, 272, 18, '#294352') +
          rect(44, 152, 272 * r.bWin, 18, '#77d8e8', 'data-role="duel-b-chance" data-maximum="1"')
      ) +
      text(44, 184, '0', '#a0b5bc', 13, 'start') +
      text(316, 184, '1', '#a0b5bc', 13, 'end') +
      '</g><g data-preview-layer="caption">' +
      text(180, 216, 'Best-play chances, before the throw.', '#eef8f4', 16) +
      '</g>'
    );
  }
  return Object.freeze({
    has: slug => slug === 'sponge-duel',
    list: () => ['sponge-duel'],
    draw,
    describe: (slug, p, r) =>
      slug === 'sponge-duel'
        ? 'Two complementary best-play winning probabilities on the same fixed zero-to-one scale. The saved throw outcome is a separate trial result.'
        : ''
  });
});
