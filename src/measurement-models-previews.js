/* Compact physical quantities from the same evaluated measurement model. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./measurement-models.js')
      : root.AtlasMeasurementModels
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasMeasurementModelsPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(4)),
    f = v => Number(v.toPrecision(4)).toString().replace(/-/g, '−');
  const text = (x, y, s, color = '#eef8f4', size = 17) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}">${esc(s)}</text>`;
  const q = (key, value, body) =>
    `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function draw(slug, p, r) {
    if (!M.has(slug) || !r?.valid) return '';
    let body = q(
      'output',
      r.output,
      text(
        180,
        34,
        slug === 'measurement-error'
          ? 'Signed error: ' + f(r.output) + ' m'
          : slug === 'dimensional-analysis'
            ? f(r.output) + ' m²'
            : 'Area span: ' + f(r.output) + ' m²',
        '#c6f276',
        24
      )
    );
    if (slug === 'dimensional-analysis') {
      const scale = 37,
        size = r.sideM * scale;
      body +=
        q(
          'sideM',
          r.sideM,
          `<path d="M90 158H270M110 50V160" stroke="#35535e" fill="none"/><rect x="110" y="${n(158 - size)}" width="${n(size)}" height="${n(size)}" fill="#c6f276" fill-opacity=".35" stroke="#c6f276"/>`
        ) + text(180, 184, f(p.sideCm) + ' cm = ' + f(r.sideM) + ' m', '#77d8e8', 16);
    } else if (slug === 'measurement-error') {
      const X = v => 65 + 46 * v;
      body +=
        `<path d="M65 109H295" stroke="#35535e"/>` +
        q(
          'reference',
          p.reference,
          `<circle cx="${n(X(p.reference))}" cy="109" r="7" fill="#77d8e8"/>`
        ) +
        q('reading', p.reading, `<circle cx="${n(X(p.reading))}" cy="109" r="5" fill="#f5cf78"/>`) +
        q(
          'signedError',
          r.output,
          `<path d="M${n(X(p.reference))} 139H${n(X(p.reading))}" stroke="#c6f276" stroke-width="4"/>`
        ) +
        text(180, 179, 'Separation: ' + f(r.absoluteError) + ' m', '#a8bfc6', 16);
    } else {
      const scale = 27,
        left = 110,
        bottom = 158;
      body +=
        q(
          'output',
          r.output,
          `<path d="M${left} ${bottom}h${n(r.highLength * scale)}v${n(-r.highWidth * scale)}h${n(-r.highLength * scale)}ZM${left} ${bottom}h${n(r.lowLength * scale)}v${n(-r.lowWidth * scale)}h${n(-r.lowLength * scale)}Z" fill="#c6f276" fill-opacity=".4" fill-rule="evenodd"/><rect x="${left}" y="${n(bottom - p.width * scale)}" width="${n(p.length * scale)}" height="${n(p.width * scale)}" fill="none" stroke="#77d8e8" stroke-dasharray="4 3"/>`
        ) + text(180, 184, f(r.minimumArea) + ' to ' + f(r.maximumArea) + ' m²', '#a8bfc6', 16);
    }
    return (
      '<g data-preview-layer="art">' +
      body +
      '</g><g data-preview-layer="caption">' +
      text(
        180,
        216,
        slug === 'dimensional-analysis'
          ? 'Convert both length factors.'
          : slug === 'measurement-error'
            ? 'Direction is not magnitude.'
            : 'Possible bounds, not probability.',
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
