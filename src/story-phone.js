/* One narrow Story frame. Models and the lesson player still own all state. */
(function (root, factory) {
  'use strict';
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./story-phone-everyday.js') : root.AtlasPhoneEveryday,
    node ? require('./story-phone-linear.js') : root.AtlasPhoneLinear,
    node ? require('./story-phone-discovery.js') : root.AtlasPhoneDiscovery,
    node ? require('./story-phone-change.js') : root.AtlasPhoneChange
  );
  if (node) module.exports = api;
  root.AtlasStoryPhone = api;
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  function (everyday, linear, discovery, change) {
    'use strict';
    const scenes = Object.freeze(
      Object.assign(Object.create(null), everyday, linear, discovery, change)
    );
    const c = Object.freeze({
      ink: '#f1faf9',
      muted: '#bad0d7',
      grid: '#365360',
      deep: '#10232f',
      cyan: '#79ddef',
      gold: '#ffda83',
      violet: '#cbb7ff',
      mint: '#c6f276',
      orange: '#ffb990'
    });
    const esc = value =>
      String(value).replace(
        /[&<>"']/g,
        ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
      );
    const n = value => Number(value.toFixed(4));
    const f = value => String(Number(value.toPrecision(4))).replace(/^-/, '−');
    const text = (x, y, value, color = c.ink, size = 15, anchor = 'middle', extra = '') =>
      `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(value)}</text>`;
    const path = (d, stroke, width = 2, fill = 'none', extra = '') =>
      `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" ${extra}/>`;
    const line = (x, y, x2, y2, color = c.grid, width = 1, extra = '') =>
      path(`M${n(x)} ${n(y)}L${n(x2)} ${n(y2)}`, color, width, 'none', extra);
    const rect = (x, y, w, height, fill, extra = '') =>
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(height)}" fill="${fill}" ${extra}/>`;
    const circle = (x, y, r, fill, extra = '') =>
      `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
    const mark = (part, quantity, body, extra = '') =>
      `<g class="story-cue" data-story-part="${esc(part)}" data-quantity="${esc(quantity)}" ${extra}>${body}</g>`;

    function render(slug, p, result, id, options) {
      if (!scenes[slug] || !result.valid) return null;
      const scene = scenes[slug](
        p,
        result,
        { c, f, n, text, line, rect, circle, path, mark, id, gradient: `url(#${id}-wash)` },
        options
      );
      if (!scene) return null;
      const { title, body, caption, height, supplement = '' } = scene;
      return (
        `<figure class="visualization-frame phone-figure" data-compact="true"><svg class="visual-scene phone-scene" viewBox="0 0 320 ${height}" role="group" aria-labelledby="${id}-title ${id}-desc" xmlns="http://www.w3.org/2000/svg">` +
        `<title id="${id}-title">${esc(title)}</title><desc id="${id}-desc">${esc(caption)}</desc>` +
        `<defs><linearGradient id="${id}-wash" x1="0" y1="1" x2="1" y2="0"><stop stop-color="${c.cyan}" stop-opacity=".32"/><stop offset="1" stop-color="${c.mint}" stop-opacity=".74"/></linearGradient></defs>` +
        `<g font-family="system-ui,sans-serif" stroke-linejoin="round">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>${supplement}`
      );
    }
    return Object.freeze({ render });
  }
);
