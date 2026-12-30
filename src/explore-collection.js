/* Explore projects the existing atlas territories into a small, pure browse model. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasExploreCollection = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function create({ cards = [], areas, challengeCounts = () => 0 } = {}) {
    if (!Array.isArray(cards) || !Array.isArray(areas?.regions))
      throw new TypeError('Explore needs learner-ordered cards and atlas regions.');
    if (typeof challengeCounts !== 'function')
      throw new TypeError('Explore challenge counts need a reader.');
    const ordered = cards.slice(),
      bySlug = new Map(),
      capabilities = new Map(),
      sectionsById = new Map(),
      topicsById = new Map(),
      assigned = new Set();
    for (const card of ordered) {
      if (!card || typeof card.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.slug))
        throw new TypeError('Explore cards need canonical slugs.');
      if (bySlug.has(card.slug)) throw new RangeError('Duplicate Explore card: ' + card.slug);
      bySlug.set(card.slug, card);
      const guided = card.interactive?.mode === 'guided',
        model = !!card.interactive && !guided;
      const supplied = model ? challengeCounts(card.slug) : 0;
      if (!Number.isInteger(supplied) || supplied < 0)
        throw new TypeError('Explore challenge counts must be nonnegative integers.');
      capabilities.set(
        card.slug,
        Object.freeze({
          kind: guided ? 'guided' : model ? 'interactive' : 'reference',
          challengeCount: supplied
        })
      );
    }
    const list = references => {
      const slugs = new Set((references || []).map(card => card.slug));
      return Object.freeze(ordered.filter(card => slugs.has(card.slug)));
    };
    const sectionRecords = areas.regions.map(region => {
      const sectionCards = list(region.availableCards);
      sectionCards.forEach(card => assigned.add(card.slug));
      const topics = Object.freeze(
        region.topics.map(topic => {
          const topicCards = list(topic.availableCards),
            record = Object.freeze({
              id: topic.id,
              shortId: topic.shortId,
              regionId: region.id,
              title: topic.title,
              shortTitle: topic.shortTitle,
              description: topic.description,
              count: topicCards.length,
              cards: topicCards
            });
          topicsById.set(record.id, record);
          return record;
        })
      );
      return Object.freeze({
        id: region.id,
        title: region.title,
        shortTitle: region.shortTitle,
        description: region.description,
        count: sectionCards.length,
        cards: sectionCards,
        topics
      });
    });
    const unassigned = Object.freeze(ordered.filter(card => !assigned.has(card.slug)));
    if (unassigned.length)
      sectionRecords.push(
        Object.freeze({
          id: 'unassigned',
          title: 'More ideas',
          shortTitle: 'More ideas',
          description: 'Available lessons awaiting a place in the atlas.',
          count: unassigned.length,
          cards: unassigned,
          topics: Object.freeze([])
        })
      );
    const sections = Object.freeze(sectionRecords);
    sections.forEach(section => sectionsById.set(section.id, section));
    const getSection = id => (typeof id === 'string' ? sectionsById.get(id) || null : null);
    function normalize(value = {}) {
      const section = getSection(value?.sectionId),
        topic =
          section && typeof value?.topicId === 'string'
            ? topicsById.get(value.topicId) || null
            : null;
      return Object.freeze({
        sectionId: section?.id || 'all',
        topicId: topic?.regionId === section?.id ? topic?.id || null : null,
        ...(['interactive', 'guided', 'challenges'].includes(value?.kind)
          ? { kind: value.kind }
          : {})
      });
    }
    function select(options = {}) {
      options = options || {};
      const state = normalize(options),
        section = getSection(state.sectionId),
        topic = state.topicId ? topicsById.get(state.topicId) : null,
        candidates = topic?.cards || section?.cards || ordered;
      let matching = null;
      if (options.matchingSlugs != null) {
        const supplied = options.matchingSlugs;
        matching = new Set(
          Array.isArray(supplied) || Object.prototype.toString.call(supplied) === '[object Set]'
            ? [...supplied].filter(slug => typeof slug === 'string')
            : []
        );
      }
      const matches = card =>
          (!matching || matching.has(card.slug)) &&
          (!state.kind ||
            (state.kind === 'challenges'
              ? capabilities.get(card.slug).challengeCount > 0
              : capabilities.get(card.slug).kind === state.kind)),
        filtered = candidates.filter(matches),
        limit =
          Number.isFinite(options.limit) && options.limit > 0 ? Math.floor(options.limit) || 1 : 12;
      return Object.freeze({
        ...state,
        section,
        topic,
        topics: Object.freeze(
          (section?.topics || []).map(item =>
            Object.freeze({ ...item, matchingCount: item.cards.filter(matches).length })
          )
        ),
        total: filtered.length,
        visible: Object.freeze(filtered.slice(0, limit)),
        remaining: Math.max(0, filtered.length - limit),
        limit
      });
    }
    const membershipCount = sections.reduce((sum, section) => sum + section.count, 0);
    return Object.freeze({
      sections,
      total: ordered.length,
      membershipCount,
      overlapping: membershipCount > ordered.length,
      starters: Object.freeze(ordered.slice(0, 6)),
      capabilityFor: slug => capabilities.get(slug) || null,
      capabilityCounts: Object.freeze({
        interactive: [...capabilities.values()].filter(value => value.kind === 'interactive')
          .length,
        guided: [...capabilities.values()].filter(value => value.kind === 'guided').length,
        challenges: [...capabilities.values()].filter(value => value.challengeCount > 0).length
      }),
      getSection,
      normalize,
      select
    });
  }
  return Object.freeze({ create });
});
