/* Compact artwork reads the same evaluated mathematical quantities. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./essential-space.js')
      : root.AtlasEssentialSpace
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasEssentialSpacePreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const esc = v =>
      String(v ?? '').replace(
        /[&<>"']/g,
        c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
      ),
    n = v => Number(v.toFixed(4)),
    f = v => (Math.abs(v) < 1e-12 ? '0' : Number(v.toPrecision(4)).toString()).replace(/-/g, '−');
  const text = (x, y, value, color = '#eef8f4', size = 17) =>
      `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}">${esc(value)}</text>`,
    q = (key, value, body) => `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function draw(slug, p, r) {
    if (!M.has(slug) || !r?.valid) return '';
    let body = q(
      'output',
      r.output,
      text(
        180,
        34,
        slug === 'path-cycle'
          ? r.output + ' distinct vertices'
          : slug === 'phase-space'
            ? 'x = ' + f(r.output) + ' m'
            : 'L(w) = ' + f(r.output),
        '#c6f276',
        25
      )
    );
    if (slug === 'vector-space') {
      const X = x => 180 + x * 25,
        Y = y => 100 - y * 12;
      body +=
        `<path d="M80 100H280M180 50V154" stroke="#35535e" fill="none"/>` +
        q(
          'constant',
          r.constant,
          `<path d="M180 100L${n(X(r.constant))} ${n(Y(r.linear))}" fill="none" stroke="#c6f276" stroke-width="3"/>`
        ) +
        q(
          'linear',
          r.linear,
          `<circle cx="${n(X(r.constant))}" cy="${n(Y(r.linear))}" r="6" fill="#c6f276"/>`
        ) +
        text(
          180,
          178,
          (p.model === 'plane' ? 'Coordinates (' : 'Coefficients (') +
            f(r.constant) +
            ', ' +
            f(r.linear) +
            ')',
          '#a8bfc6',
          15
        );
    } else if (slug === 'path-cycle') {
      const names = r.visited.join(' → ');
      body +=
        q('prefix', p.prefix, text(180, 82, names, '#77d8e8', 21)) +
        text(180, 122, r.classification, '#f5cf78', 20) +
        text(
          180,
          164,
          r.edgeCount + ' traversals · ' + r.repeatedEdges + ' repeated',
          '#a8bfc6',
          16
        );
    } else {
      const X = x => 180 + x * 55,
        Y = v => 106 - v * 11.5;
      body +=
        `<path d="M60 106H300M180 57V157" stroke="#35535e" fill="none"/>` +
        q(
          'position',
          r.position,
          `<ellipse cx="180" cy="106" rx="${n(p.amplitude * 55)}" ry="${n(p.amplitude * p.frequency * 11.5)}" fill="none" stroke="#35535e"/><circle cx="${n(X(r.position))}" cy="${n(Y(r.velocity))}" r="6" fill="#c6f276"/>`
        ) +
        q('velocity', r.velocity, text(180, 178, 'v = ' + f(r.velocity) + ' m/s', '#f5cf78', 16));
    }
    return (
      '<g data-preview-layer="art">' +
      body +
      '</g><g data-preview-layer="caption">' +
      text(
        180,
        216,
        slug === 'vector-space'
          ? 'Vectors include functions.'
          : slug === 'path-cycle'
            ? 'Closed does not always mean cycle.'
            : 'A state is not just a position.',
        '#eef8f4',
        16
      ) +
      '</g>'
    );
  }
  return Object.freeze({
    has: M.has,
    list: () => M.ids.slice(),
    describe: slug => M.specs(slug).setting,
    draw
  });
});
