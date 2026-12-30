/* Pure Explore tiles. preview is trusted markup from AtlasCardPreviews, never user HTML. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasExploreCard = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );

  // index is the one-based learner number, not the position in a filtered list.
  function render(card, { index = 1, preview = '', summary, challengeCount = 0 } = {}) {
    if (
      !card ||
      typeof card !== 'object' ||
      Array.isArray(card) ||
      !Object.hasOwn(card, 'slug') ||
      typeof card.slug !== 'string' ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.slug)
    )
      throw new TypeError('An Explore card needs a canonical safe slug.');
    if (typeof card.title !== 'string' || !card.title.trim())
      throw new TypeError('An Explore card needs a title.');
    if (!Number.isInteger(index) || index < 1)
      throw new RangeError('The learner number must be a positive integer.');
    if (typeof preview !== 'string')
      throw new TypeError('An Explore preview must be trusted generated markup.');
    if (!Number.isInteger(challengeCount) || challengeCount < 0)
      throw new RangeError('A challenge count must be a nonnegative integer.');
    const guided = card.interactive?.mode === 'guided',
      model = !!card.interactive && !guided,
      action = guided ? 'Follow the reasoning' : model ? 'Try the model' : 'Open the lesson',
      capability = guided ? 'Worked guide' : model ? 'Interactive model' : 'Lesson',
      titleId = 'explore-card-title-' + card.slug,
      title = esc(card.title),
      branches = Array.isArray(card.branches) ? card.branches.join(' · ') : '',
      examples = Array.isArray(card.examples) ? card.examples.length : 0;
    return (
      '<article class="card-tile" aria-labelledby="' +
      titleId +
      '"><div class="tile-art"><span class="tile-index">' +
      String(index).padStart(2, '0') +
      ' / ' +
      esc(branches) +
      '</span>' +
      preview +
      '</div><div class="tile-content"><div><div class="tile-capabilities"><span class="tile-capability" data-lesson-kind="' +
      (guided ? 'guided' : model ? 'interactive' : 'reference') +
      '">' +
      capability +
      '</span>' +
      (model && challengeCount
        ? '<span class="tile-challenge-count">' +
          challengeCount +
          ' prediction' +
          (challengeCount === 1 ? '' : 's') +
          '</span>'
        : '') +
      '</div><h3 id="' +
      titleId +
      '">' +
      title +
      '</h3><p>' +
      esc(summary ?? card.purpose ?? '') +
      '</p></div><div class="tile-footer"><a href="#card/' +
      card.slug +
      '" data-explore-card="' +
      card.slug +
      '" aria-label="' +
      action +
      ': ' +
      title +
      '">' +
      action +
      ' <span aria-hidden="true">↗</span></a><span>' +
      examples +
      ' worked example' +
      (examples === 1 ? '' : 's') +
      '</span></div></div></article>'
    );
  }
  return Object.freeze({ render });
});
