/* The same finite divisor state supplies both compact card illustrations. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./order-structures.js') : root.AtlasOrderStructures);
  if (node) module.exports = api;
  root.AtlasOrderStructuresPreviews = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const C = {
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#385361',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    violet: '#b8a1ff',
    mint: '#c6f276'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (a, b, c, d, color = C.grid, width = 1.5) =>
    `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${width}"/>`;
  const ring = (x, y, r, color) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
  const mark = (key, value, body) =>
    `<g data-preview-quantity="${key}" data-value="${value}">${body}</g>`;
  function draw(id, p, r) {
    if (!M.has(id) || !r?.valid) return '';
    const projection = id === 'lattice-projection',
      t = M.topology(),
      center = projection ? 95 : 180;
    const position = n => ({ x: center + (n.twos - n.threes) * 22, y: 169 - n.rank * 23 });
    let body = mark(
      'output',
      r.output,
      text(
        180,
        30,
        projection ? 'Both meet routes → ' + r.output : 'Meet ' + r.meet + ' · join ' + r.join,
        C.gold,
        21
      )
    );
    for (const edge of t.edges) {
      const a = position(t.nodes.find(n => n.value === edge.from)),
        b = position(t.nodes.find(n => n.value === edge.to));
      body += line(a.x, a.y, b.x, b.y);
    }
    for (const n of t.nodes) {
      const q = position(n);
      body +=
        `<circle data-preview-divisor="${n.value}" cx="${q.x}" cy="${q.y}" r="9" fill="#111e2b" stroke="${C.grid}" stroke-width="1"/>` +
        text(q.x, q.y + 4, n.value, C.ink, 13);
    }
    for (const [key, value, color, radius] of [
      ['a', r.a, C.cyan, 11],
      ['b', r.b, C.violet, 13],
      ['meet', r.meet, C.gold, 15],
      ['join', r.join, C.mint, 17]
    ]) {
      const q = position(t.nodes.find(n => n.value === value));
      body += mark(key, value, ring(q.x, q.y, radius, color));
    }
    if (projection) {
      const images = [1, 2, 4, 8],
        x = 282,
        y = v => 169 - images.indexOf(v) * 34;
      for (let j = 0; j < 3; j++) body += line(x, y(images[j]), x, y(images[j + 1]));
      for (const value of images)
        body +=
          `<circle data-preview-image="${value}" cx="${x}" cy="${y(value)}" r="11" fill="#111e2b" stroke="${C.grid}" stroke-width="1"/>` +
          text(x, y(value) + 5, value, C.ink, 15);
      for (const [source, image, key, color, radius] of [
        [r.a, r.projectedA, 'projectedA', C.cyan, 13],
        [r.b, r.projectedB, 'projectedB', C.violet, 15],
        [r.meet, r.output, 'output', C.gold, 17],
        [r.join, r.projectedJoin, 'projectedJoin', C.mint, 19]
      ]) {
        const q = position(t.nodes.find(n => n.value === source));
        body += mark(
          key,
          image,
          `<path d="M ${q.x} ${q.y} Q 216 ${q.y} ${x} ${y(image)}" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="3 4" opacity="0.55"/>` +
            ring(x, y(image), radius, color)
        );
      }
    }
    return (
      body +
      `<g data-preview-layer="caption">${text(180, 216, projection ? 'Same operations. Fewer distinctions.' : 'Common bundles and common batches.', C.ink, 16)}</g>`
    );
  }
  function describe(id, p, r) {
    if (!M.has(id) || !r?.valid) return 'Order-structures preview unavailable.';
    return id === 'divisibility-lattice'
      ? 'The complete twelve-node divisor lattice of 72 has upward edges for multiplication by two or three. Cyan selects ' +
          r.a +
          '; violet selects ' +
          r.b +
          '. Their gold meet is ' +
          r.meet +
          ' and green join is ' +
          r.join +
          '. Height counts prime factors with multiplicity, not divisor magnitude.'
      : 'The twelve divisors of 72 project onto the four powers of two. The selected source meet ' +
          r.meet +
          ' maps to ' +
          r.projectedMeet +
          ', equal to the meet of labels ' +
          r.projectedA +
          ' and ' +
          r.projectedB +
          '. The join also agrees. Each image has three source values, so this operation-preserving map is not injective.';
  }
  return Object.freeze({ has: M.has, list: () => M.ids.slice(), draw, describe });
});
