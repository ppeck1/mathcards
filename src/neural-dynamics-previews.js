/* Quantitative thumbnail artwork uses the same evaluated decay as each scene. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./neural-dynamics.js')
      : root.AtlasNeuralDynamics
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasNeuralDynamicsPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const n = v => Number(v.toFixed(5)),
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
  function draw(slug, p, r) {
    if (!M.has(slug) || !r?.valid) return '';
    const passive = slug === 'passive-membrane';
    let body = q(
      'output',
      r.output,
      text(
        180,
        34,
        passive ? 'V(t) ≈ ' + f(r.output) + ' mV' : 'I(t) ≈ ' + f(r.output) + ' pA',
        '#c6f276',
        24
      )
    );
    if (passive) {
      const X = v => 45 + (v + 80) * 6.75;
      body +=
        `<path d="M45 108H315" stroke="#35535e"/>` +
        q('initial', p.initial, `<circle cx="${n(X(p.initial))}" cy="108" r="5" fill="#77d8e8"/>`) +
        q('rest', p.rest, `<path d="M${n(X(p.rest))} 88V128" stroke="#f5cf78" stroke-width="3"/>`) +
        q(
          'residual',
          r.residual,
          `<path d="M${n(X(p.rest))} 145H${n(X(r.output))}" stroke="#c6f276" stroke-width="4"/>`
        ) +
        q('output', r.output, `<circle cx="${n(X(r.output))}" cy="108" r="7" fill="#c6f276"/>`) +
        text(65, 176, '−80 mV', '#a8bfc6', 14) +
        text(295, 176, '−40 mV', '#a8bfc6', 14);
    } else {
      const gx = 45 + r.conductance * 27,
        X = v => 45 + (v + 400) * 0.225,
        z = X(0);
      body +=
        text(180, 67, 'Conductance: ' + f(r.conductance) + ' nS', '#f5cf78', 16) +
        `<path d="M45 86H315" stroke="#35535e" stroke-width="10"/>` +
        q(
          'conductance',
          r.conductance,
          `<path d="M45 86H${n(gx)}" stroke="#f5cf78" stroke-width="10"/>`
        ) +
        `<path d="M45 133H315M${z} 121V145" stroke="#35535e"/>` +
        q(
          'output',
          r.output,
          `<path d="M${z} 133H${n(X(r.output))}" stroke="#c6f276" stroke-width="5"/><circle cx="${n(X(r.output))}" cy="133" r="5" fill="#c6f276"/>`
        ) +
        text(180, 177, r.currentDirection + ' · inward is positive', '#a8bfc6', 15);
    }
    return (
      '<g data-preview-layer="art">' +
      body +
      '</g><g data-preview-layer="caption">' +
      text(
        180,
        216,
        passive
          ? 'Same fraction of displacement survives.'
          : 'Conductance fades; voltage sets direction.',
        '#eef8f4',
        16
      ) +
      '</g>'
    );
  }
  return Object.freeze({
    has: M.has,
    list: () => M.ids.slice(),
    describe: (slug, p, r) =>
      M.specs(slug).title +
      '. ' +
      M.specs(slug).primaryLabel +
      ': ' +
      (r?.valid ? r.output : 'unavailable') +
      '. ' +
      M.specs(slug).setting,
    draw
  });
});
