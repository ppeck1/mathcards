/* The catalog assembles prediction choices and resolves feedback by ID;
   playback, scene rendering and private learner state belong to their hosts. */
(function (root, factory) {
  'use strict';
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./core-challenges.js') : root.AtlasCoreChallenges,
    node ? require('./geometry-challenges.js') : root.AtlasGeometryChallenges,
    node ? require('./chance-challenges.js') : root.AtlasChanceChallenges
  );
  if (node) module.exports = api;
  root.AtlasExperiments = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Core, Geometry, Chance) {
  'use strict';
  const providers = [Core, Geometry, Chance],
    stories = Object.create(null),
    ids = new Set(),
    empty = Object.freeze([]);
  // Balance positions once per provider and choice count. The question ID breaks
  // ties without a fixed rotation or reshuffling on selection, replay or return.
  function orderChoices(story, counts) {
    const { prediction, answerId } = story;
    const answer = prediction.find(choice => choice.id === answerId);
    const choices = prediction.filter(choice => choice.id !== answerId);
    if (!answer || choices.length !== prediction.length - 1)
      throw new TypeError('A challenge needs exactly one correct choice.');
    const size = prediction.length;
    if (!counts.has(size)) counts.set(size, Array(size).fill(0));
    const used = counts.get(size);
    const minimum = Math.min(...used);
    const seed = [...story.id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
    const step = seed % 2 ? 1 : -1;
    let position = seed % size;
    while (used[position] > minimum) position = (position + size + step) % size;
    used[position]++;
    if (seed % 2) choices.reverse();
    choices.splice(position, 0, answer);
    return Object.freeze({ ...story, prediction: Object.freeze(choices) });
  }
  for (const provider of providers) {
    if (!provider || !Array.isArray(provider.slugs) || typeof provider.forSlug !== 'function')
      throw new TypeError('Load every prediction content provider before the catalog.');
    const counts = new Map();
    for (const slug of provider.slugs) {
      if (Object.hasOwn(stories, slug)) throw new Error('Duplicate challenge lesson: ' + slug);
      const entries = provider.forSlug(slug);
      for (const story of entries) {
        if (ids.has(story.id)) throw new Error('Duplicate challenge: ' + story.id);
        ids.add(story.id);
        if (
          !story.connection ||
          story.prediction.some(
            choice => typeof choice.feedback !== 'string' || !choice.feedback.trim()
          )
        )
          throw new TypeError(
            'A challenge needs connected evidence and feedback for every answer.'
          );
      }
      stories[slug] = Object.freeze(entries.map(story => orderChoices(story, counts)));
    }
  }
  Object.freeze(stories);
  const slugs = Object.freeze(Object.keys(stories));
  function forSlug(slug) {
    return Object.hasOwn(stories, slug) ? stories[slug] : empty;
  }
  function find(slug, id) {
    return forSlug(slug).find(story => story.id === id) || null;
  }
  function outcome(slug, id, choiceId) {
    const story = find(slug, id),
      choice = story?.prediction.find(choice => choice.id === choiceId);
    if (!choice) return null;
    return Object.freeze({
      correct: choiceId === story.answerId,
      explanation: choice.feedback,
      summary: story.explanation,
      insight: story.insight,
      connection: story.connection
    });
  }
  return Object.freeze({ version: '2', slugs, forSlug, find, outcome });
});
