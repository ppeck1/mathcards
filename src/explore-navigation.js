/* Per-entry Explore context; no browser storage, global visit log or model state. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./explore-browser.js') : root.AtlasExploreBrowser);
  if (node) module.exports = api;
  root.AtlasExploreNavigation = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Browser) {
  'use strict';
  const key = 'mathcardsExplore';
  const record = value => value && typeof value === 'object' && !Array.isArray(value);
  const own = (value, name) => record(value) && Object.hasOwn(value, name);
  function create({ collection, search = () => [] }) {
    const slugs = new Set(
      collection.select({ limit: collection.total || 1 }).visible.map(card => card.slug)
    );
    function view(input = {}) {
      input = record(input) ? input : {};
      const scope = collection.normalize(input),
        query = String(input.query || '').slice(0, 160);
      const mode = input.mode === 'list' || query.trim() ? 'list' : 'overview';
      const maximum = Math.max(12, Math.ceil(collection.total / 12) * 12);
      const limit =
        Number.isFinite(input.limit) && input.limit >= 12 && input.limit <= maximum
          ? Math.min(Math.max(12, collection.total), Math.ceil(input.limit / 12) * 12)
          : 12;
      return {
        ...(mode === 'overview' ? { sectionId: 'all', topicId: null } : scope),
        mode,
        query,
        limit
      };
    }
    function hashFor(input) {
      const path = Browser.pathForState(view(input));
      return '#explore' + (path.length ? '/' + path.map(encodeURIComponent).join('/') : '');
    }
    function stateForHash(hash) {
      if (typeof hash !== 'string' || !/^#explore(?:\/|$)/.test(hash) || hash.length > 2200)
        return null;
      const state = view(Browser.stateFromPath(hash.slice(1).split('/').slice(1)));
      return hashFor(state) === hash ? state : null;
    }
    function accepts(state, slug) {
      if (typeof slug !== 'string' || !slugs.has(slug)) return false;
      const allowed =
        state.mode === 'overview'
          ? collection.starters
          : collection.select({
              ...state,
              matchingSlugs: state.query.trim() ? search(state.query) || [] : undefined
            }).visible;
      return allowed.some(card => card.slug === slug);
    }
    const merge = (previous, value) => ({ ...(record(previous) ? previous : {}), [key]: value });
    function browseEntry(previous, input, focusSlug = null) {
      const state = view(input);
      return merge(previous, {
        version: 1,
        kind: 'browse',
        hash: hashFor(state),
        focusSlug: accepts(state, focusSlug) ? focusSlug : null
      });
    }
    function lessonEntry(previous, input, slug) {
      const state = view(input);
      if (!accepts(state, slug)) return null;
      return merge(previous, {
        version: 1,
        kind: 'lesson',
        cardSlug: slug,
        returnHash: hashFor(state),
        focusSlug: slug
      });
    }
    function read(input, kind) {
      if (!own(input, key)) return null;
      const value = input[key];
      return record(value) &&
        own(value, 'version') &&
        value.version === 1 &&
        own(value, 'kind') &&
        value.kind === kind
        ? value
        : null;
    }
    function restore(input, hash) {
      const value = read(input, 'browse');
      if (!value || !own(value, 'hash') || value.hash !== hash) return null;
      const state = stateForHash(hash);
      if (!state) return null;
      return {
        state,
        focusSlug:
          own(value, 'focusSlug') && accepts(state, value.focusSlug) ? value.focusSlug : null
      };
    }
    function returnFor(input, slug) {
      const value = read(input, 'lesson');
      if (
        !value ||
        !own(value, 'cardSlug') ||
        !own(value, 'focusSlug') ||
        !own(value, 'returnHash') ||
        value.cardSlug !== slug ||
        value.focusSlug !== slug
      )
        return null;
      const state = stateForHash(value.returnHash);
      if (!state || !accepts(state, slug)) return null;
      const section = collection.getSection(state.sectionId),
        topic = section?.topics.find(item => item.id === state.topicId);
      return {
        state,
        focusSlug: slug,
        href: hashFor(state),
        label:
          state.mode === 'overview'
            ? 'Explore sections'
            : topic?.title || section?.title || 'All ideas'
      };
    }
    return Object.freeze({
      view,
      hashFor,
      stateForHash,
      browseEntry,
      lessonEntry,
      restore,
      returnFor
    });
  }
  return Object.freeze({ create });
});
