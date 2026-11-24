/* Lesson landmarks are display navigation, independent of models and story time. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasLessonNavigation = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const sections = Object.freeze(
    [
      ['story', 'Real-life story'],
      ['lab', 'Playground'],
      ['vocabulary', 'Definitions'],
      ['meaning', 'Meaning'],
      ['grammar', 'Grammar'],
      ['examples', 'Examples'],
      ['connections', 'Connections'],
      ['history', 'History'],
      ['sources', 'Sources']
    ].map(row => Object.freeze(row))
  );
  function sectionFor(card, leaf, labFirst = false) {
    if (typeof leaf === 'string' && sections.some(([id]) => id === leaf)) return leaf;
    if (leaf && card?.examples?.some(example => example.id === leaf)) return 'examples';
    return labFirst ? 'lab' : 'story';
  }
  function markup(card, { leaf, labFirst = false } = {}) {
    if (!card || typeof card.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.slug))
      throw new TypeError('Lesson navigation needs a canonical card slug.');
    const active = sectionFor(card, leaf, labFirst);
    return (
      '<nav class="outline" aria-label="Card sections">' +
      sections
        .map(
          ([id, title]) =>
            '<a data-lesson-section="' +
            id +
            '" href="#card/' +
            esc(card.slug) +
            '/section/' +
            id +
            '"' +
            (id === active ? ' aria-current="location"' : '') +
            '>' +
            (id === 'story' && card.interactive?.mode === 'guided' ? 'Guided story' : title) +
            '</a>'
        )
        .join('') +
      '</nav>'
    );
  }
  return Object.freeze({ sectionFor, markup });
});
