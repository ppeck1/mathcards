/* Probability and thermodynamic thumbnails from the same model outputs. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./statistical-physics.js')
      : root.AtlasStatisticalPhysics
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasStatisticalPhysicsPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const n = v => Number(v.toFixed(6)),
    f = v => Number(v.toPrecision(4)).toString().replace(/-/g, '−');
  const esc = v =>
    String(v).replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const text = (x, y, s, color = '#eef8f4', size = 17) =>
    `<text x="${n(x)}" y="${n(y)}" text-anchor="middle" fill="${color}" font-size="${size}">${esc(s)}</text>`;
  const q = (key, value, body) =>
    `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function draw(id, p, r) {
    if (!M.has(id) || !r?.valid) return '';
    let body;
    if (id === 'boltzmann-populations') {
      body =
        q('output', r.output, text(180, 34, 'Upper group ≈ ' + f(r.output), '#c6f276', 23)) +
        q(
          'lowerProbability',
          r.lowerProbability,
          `<rect x="45" y="80" width="${n(r.lowerProbability * 270)}" height="32" fill="#77d8e8"/>`
        );
      let upper = '';
      for (let i = 0; i < p.degeneracy; i++)
        upper += q(
          'perUpperProbability',
          r.perUpperProbability,
          `<rect x="${n(45 + (r.lowerProbability + i * r.perUpperProbability) * 270)}" y="80" width="${n(r.perUpperProbability * 270)}" height="32" fill="#f5cf78" stroke="#10232e"/>`
        );
      body +=
        q('output', r.output, upper) +
        text(180, 147, 'Each upper state ≈ ' + f(r.perUpperProbability), '#f5cf78', 17) +
        text(
          180,
          177,
          p.degeneracy + ' upper states · ' + f(p.temperature) + ' K bath',
          '#a8bfc6',
          15
        );
    } else {
      body =
        q('output', r.output, text(180, 34, 'ΔS ≈ ' + f(r.output) + ' J/K', '#c6f276', 23)) +
        q(
          'amountA',
          r.amountA,
          `<rect x="45" y="77" width="${n(r.amountA * 67.5)}" height="27" fill="#77d8e8"/>`
        ) +
        q(
          'amountB',
          r.amountB,
          `<rect x="${n(45 + r.amountA * 67.5)}" y="77" width="${n(r.amountB * 67.5)}" height="27" fill="#f5cf78"/>`
        ) +
        text(180, 137, 'Same amounts · ' + f(p.moles) + ' mol total', '#a8bfc6', 16) +
        q(
          'freeEnergy',
          r.freeEnergy,
          text(180, 176, 'ΔG ≈ ' + f(r.freeEnergy) + ' J', '#b8a1ff', 19)
        );
    }
    return (
      '<g data-preview-layer="art">' +
      body +
      '</g><g data-preview-layer="caption">' +
      text(
        180,
        216,
        id === 'boltzmann-populations'
          ? 'A group is not one microstate.'
          : 'Composition fixes entropy; T scales ΔG.',
        '#eef8f4',
        16
      ) +
      '</g>'
    );
  }
  return Object.freeze({
    has: M.has,
    list: () => M.ids.slice(),
    describe: (id, p, r) =>
      M.specs(id).title +
      '. ' +
      M.specs(id).primaryLabel +
      ': ' +
      (r?.valid ? r.output : 'unavailable') +
      '. ' +
      M.specs(id).setting,
    draw
  });
});
