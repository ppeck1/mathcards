/* Compact measured artwork; the shared frame supplies its own title. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./measurement-geometry.js')
      : root.AtlasMeasurementGeometry
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasMeasurementGeometryPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const C = {
      ink: '#eef8f4',
      muted: '#a0b5bc',
      grid: '#294352',
      cyan: '#77d8e8',
      gold: '#f5cf78',
      mint: '#c6f276'
    },
    esc = v =>
      String(v).replace(
        /[&<>"']/g,
        c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
      ),
    f = v => (Math.abs(v) < 5e-12 ? '0' : String(Number(v.toPrecision(4))).replace(/-/g, '−')),
    n = v => Number(v.toFixed(5));
  const text = (x, y, v, color = C.ink, size = 17) =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle">${esc(v)}</text>`,
    line = (x, y, a, b, color = C.grid, width = 2) =>
      `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}"/>`,
    dot = (x, y, color) => `<circle cx="${n(x)}" cy="${n(y)}" r="5" fill="${color}"/>`,
    q = (key, value, body) => `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function draw(slug, p, r) {
    if (!M.has(slug) || !r?.valid) return '';
    const X = x => 180 + x * 14,
      Y = y => 137 - y * 14;
    let body = q(
      'output',
      r.output,
      text(
        180,
        31,
        (slug === 'polar-coordinate' ? 'x = ' : 'd = ') + f(r.output) + ' m',
        C.mint,
        25
      )
    );
    body += line(X(-3), Y(0), X(3), Y(0)) + line(X(0), Y(-3), X(0), Y(3));
    let caption;
    if (slug === 'euclidean-distance') {
      body +=
        text(180, 61, 'Subtract, square, add, square root', C.muted, 16) +
        q(
          'px py',
          p.px,
          line(X(p.px), Y(p.py), X(p.qx), Y(p.py), C.cyan, 3) + dot(X(p.px), Y(p.py), C.cyan)
        ) +
        q(
          'qx qy',
          p.qx,
          line(X(p.qx), Y(p.py), X(p.qx), Y(p.qy), C.gold, 3) + dot(X(p.qx), Y(p.qy), C.gold)
        ) +
        q('output', r.output, line(X(p.px), Y(p.py), X(p.qx), Y(p.qy), C.mint, 3));
      caption = 'Two locations. One separation.';
    } else if (slug === 'metric-space') {
      body += text(180, 61, r.metricLabel + ' · r = ' + f(p.radius) + ' m', C.cyan, 18);
      const points = (
          p.metric === 'manhattan'
            ? [
                [p.radius, 0],
                [0, p.radius],
                [-p.radius, 0],
                [0, -p.radius]
              ]
            : [
                [-p.radius, -p.radius],
                [p.radius, -p.radius],
                [p.radius, p.radius],
                [-p.radius, p.radius]
              ]
        )
          .map(([x, y]) => n(X(x)) + ',' + n(Y(y)))
          .join(' '),
        boundary =
          p.metric === 'euclidean'
            ? `<circle cx="180" cy="137" r="${n(p.radius * 14)}" fill="none" stroke="${C.cyan}" stroke-width="2" stroke-dasharray="4 3"/>`
            : `<polygon points="${points}" fill="none" stroke="${C.cyan}" stroke-width="2" stroke-dasharray="4 3"/>`;
      body +=
        q('radius', p.radius, boundary) +
        q('x y', p.x, dot(X(p.x), Y(p.y), r.inside ? C.mint : C.gold));
      caption = 'The rule shapes the neighborhood.';
    } else {
      body +=
        text(180, 61, 'r ' + f(p.radius) + ' m · θ ' + f(p.angle) + ' rad', C.gold, 18) +
        q(
          'radius angle',
          p.radius,
          line(X(0), Y(0), X(r.x), Y(r.y), C.gold, 3) + dot(X(r.x), Y(r.y), C.gold)
        ) +
        q('output', r.output, line(X(0), Y(0), X(r.x), Y(0), C.mint, 4)) +
        q('y', r.y, line(X(r.x), Y(0), X(r.x), Y(r.y), C.cyan, 3));
      caption = 'A radius and angle become coordinates.';
    }
    return body + '<g data-preview-layer="caption">' + text(180, 216, caption, C.ink, 16) + '</g>';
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
