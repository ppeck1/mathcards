/* Explore owns browsing UI; the shared atlas owns its classification. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasExploreBrowser = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const pageSize = 12;
  const symbols = {
    foundations: '<path d="M25 15h-5v42h5m30-42h5v42h-5M30 28h20m-20 9h20m-20 9h12"/>',
    numbers:
      '<path d="M12 39h56m-46-7v14m14-14v14m14-14v14m14-14v14"/><circle cx="36" cy="39" r="5" fill="currentColor"/><path d="m44 20 7-7 7 7m-7-7v14"/>',
    structures:
      '<path d="m15 51 17-29 24 8 9 26-27 5-23-10m17-29 6 39m18-31-18 31M15 51l41-21"/><circle cx="32" cy="22" r="3" fill="currentColor"/><circle cx="56" cy="30" r="3" fill="currentColor"/>',
    spaces: '<path d="m17 25 26-12 23 14v29L40 68 17 54V25l23 15 26-13M40 40v28m3-55v28"/>',
    change:
      '<path d="M14 60h53M19 65V14m2 38c21 0 12-31 26-31 10 0 8 23 21 12"/><circle cx="43" cy="25" r="4" fill="currentColor"/>',
    uncertainty:
      '<path d="M12 59h57M16 55c13 0 10-35 25-35s11 35 25 35M41 20v39"/><circle cx="25" cy="35" r="2" fill="currentColor"/><circle cx="56" cy="35" r="2" fill="currentColor"/>',
    computation:
      '<path d="M16 22h18v15H16zm31 21h18v15H47zM34 29h22v14M25 37v14h22m9-36v14"/><circle cx="56" cy="13" r="3" fill="currentColor"/>',
    applications:
      '<circle cx="40" cy="39" r="18"/><path d="M40 15v48M16 39h48m-39-8 30 16M26 52l28-27"/><circle cx="40" cy="39" r="5" fill="currentColor"/>'
  };
  function icon(id) {
    return (
      '<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      (Object.hasOwn(symbols, id) ? symbols[id] : symbols.foundations) +
      '</g></svg>'
    );
  }
  function stateFromPath(path = []) {
    if (Array.isArray(path) && path.length === 1 && path[0] === 'paths')
      return { ...stateFromPath(), pathsOpen: true };
    if (!Array.isArray(path) || path[0] !== 'browse')
      return { mode: 'overview', sectionId: 'all', topicId: null, query: '', limit: pageSize };
    try {
      const parts = path.map(part => decodeURIComponent(String(part)));
      let cursor = 2,
        topicId = null,
        kind = null,
        limit = pageSize;
      if (parts[cursor] && !['page', 'search', 'type'].includes(parts[cursor]))
        topicId = parts[cursor++];
      if (parts[cursor] === 'type') {
        kind = ['interactive', 'guided', 'challenges'].includes(parts[cursor + 1])
          ? parts[cursor + 1]
          : null;
        cursor += 2;
      }
      if (parts[cursor] === 'page') {
        const count = parts[cursor + 1];
        if (/^[1-9]\d{0,3}$/.test(count || '') && Number(count) <= 1000)
          limit = Number(count) * pageSize;
        cursor += 2;
      }
      const query =
        parts[cursor] === 'search'
          ? parts
              .slice(cursor + 1)
              .join('/')
              .slice(0, 160)
          : '';
      if (parts[cursor] && parts[cursor] !== 'search') limit = pageSize;
      return {
        mode: 'list',
        sectionId: parts[1] || 'all',
        topicId,
        ...(kind ? { kind } : {}),
        query,
        limit
      };
    } catch (_) {
      return stateFromPath();
    }
  }
  function pathForState(state = {}) {
    if (state.mode !== 'list') return [];
    return [
      'browse',
      state.sectionId || 'all',
      ...(state.topicId ? [state.topicId] : []),
      ...(['interactive', 'guided', 'challenges'].includes(state.kind) ? ['type', state.kind] : []),
      ...(Number.isFinite(state.limit) && state.limit > pageSize
        ? ['page', String(Math.ceil(state.limit / pageSize))]
        : []),
      ...(state.query ? ['search', state.query] : [])
    ];
  }
  function normalize(collection, input = {}) {
    input = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const scope = collection.normalize(input);
    const query = String(input.query || '').slice(0, 160),
      mode = input.mode === 'list' || query.trim() || scope.kind ? 'list' : 'overview',
      lastPageLimit = Math.max(pageSize, Math.ceil(collection.total / pageSize) * pageSize),
      requestedLimit = Number.isFinite(input.limit)
        ? Math.max(pageSize, Math.ceil(input.limit / pageSize) * pageSize)
        : pageSize;
    return {
      ...(mode === 'overview' ? { sectionId: 'all', topicId: null } : scope),
      mode,
      query,
      ...(mode === 'overview' && input.pathsOpen === true ? { pathsOpen: true } : {}),
      limit:
        requestedLimit > lastPageLimit
          ? pageSize
          : Math.min(requestedLimit, Math.max(pageSize, collection.total))
    };
  }
  function directory(collection) {
    return (
      '<div class="explore-section-grid">' +
      collection.sections
        .map(
          (section, index) =>
            '<button type="button" class="explore-section" data-explore-section="' +
            esc(section.id) +
            '"><span class="explore-section-art" data-field="' +
            esc(section.id) +
            '">' +
            icon(section.id) +
            '<span class="explore-section-number">' +
            String(index + 1).padStart(2, '0') +
            '</span></span><span class="explore-section-copy"><strong>' +
            esc(section.title) +
            '</strong><span class="explore-section-description">' +
            esc(section.description) +
            '</span><span class="explore-section-topics">' +
            section.topics.map(topic => esc(topic.shortTitle)).join(' · ') +
            '</span><span class="explore-section-footer"><span>' +
            section.count +
            ' lessons</span><span aria-hidden="true">Explore ↗</span></span></span></button>'
        )
        .join('') +
      '</div><p class="explore-overlap">An idea can belong to more than one section. Each lesson appears once in your results.</p>'
    );
  }
  function results(collection, state, options) {
    const match = state.query.trim() ? options.search(state.query) : undefined;
    const selection = collection.select({ ...state, matchingSlugs: match });
    const overview = state.mode === 'overview' && !state.query;
    const visible = overview ? collection.starters : selection.visible;
    const title = overview
      ? 'A few places to begin.'
      : selection.topic?.title || selection.section?.title || 'All ideas';
    const description = overview
      ? 'Start small, then follow the connections.'
      : selection.topic?.description ||
        selection.section?.description ||
        'Every available lesson, in a sequence that starts with the basics.';
    const count = overview
      ? visible.length + ' starting ideas · ' + collection.total + ' lessons to explore'
      : 'Showing ' + visible.length + ' of ' + selection.total + ' matching ideas';
    return { selection, visible, title, description, count, overview };
  }
  function pathLink(step, prefix = '') {
    const href = /^#card\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(step.href || '') ? step.href : '#explore';
    return (
      '<a data-explore-path-link href="' + esc(href) + '">' + prefix + esc(step.title) + '</a>'
    );
  }
  function pathMarkup(path) {
    const [first, ...rest] = path.steps;
    if (!first) return '';
    const more = rest.length
      ? '<details><summary>Next ' +
        rest.length +
        ' lessons</summary><ol start="2">' +
        rest.map(step => '<li>' + pathLink(step) + '</li>').join('') +
        '</ol></details>'
      : '';
    return (
      '<article class="learning-path"><h3>' +
      esc(path.title) +
      '</h3><p class="learning-path-question">' +
      esc(path.question) +
      '</p>' +
      pathLink(first, 'Start: ') +
      more +
      '</article>'
    );
  }
  function learningPathsMarkup(learningPaths, open = false) {
    if (!Array.isArray(learningPaths?.paths) || !learningPaths.paths.length) return '';
    return (
      '<details class="explore-learning-paths" data-explore-paths' +
      (open ? ' open' : '') +
      '><summary>Choose a learning path</summary><h2 class="sr-only">Suggested learning paths</h2><p>Pick a question that interests you. Try the first lesson or see what comes next.</p><div class="learning-path-grid">' +
      learningPaths.paths.map(pathMarkup).join('') +
      '</div></details>'
    );
  }
  function scopeText(collection, state) {
    const section = collection.getSection(state.sectionId),
      topic = section?.topics.find(item => item.id === state.topicId);
    return {
      description:
        (section ? section.title + (topic ? ' · ' + topic.title : '') : 'Across the whole atlas') +
        ({
          interactive: ' · Interactive models',
          guided: ' · Worked guides',
          challenges: ' · Prediction challenges'
        }[state.kind] || ''),
      placeholder:
        'Search ' + (topic?.title || section?.title || 'all ' + collection.total + ' ideas') + '…'
    };
  }
  function content(collection, state, options, view = results(collection, state, options)) {
    const { selection, visible, overview } = view;
    const scope = overview
      ? learningPathsMarkup(options.learningPaths, state.pathsOpen) +
        '<div class="explore-directory-head"><div><p class="eyebrow">Browse by field</p><h2 id="explore-directory-title" tabindex="-1">Find your corner of the atlas.</h2><p>Choose a section, then narrow it down to a smaller collection.</p></div><button type="button" class="button secondary" data-explore-section="all">Browse all ' +
        collection.total +
        ' ideas →</button></div>' +
        directory(collection)
      : '<div class="explore-scope-toolbar"><button type="button" class="explore-back" data-explore-action="home">← All sections</button><label>Section<select data-explore-select aria-label="Choose an Explore section"><option value="all"' +
        (state.sectionId === 'all' ? ' selected' : '') +
        '>All ideas · ' +
        collection.total +
        '</option>' +
        collection.sections
          .map(
            section =>
              '<option value="' +
              esc(section.id) +
              '"' +
              (state.sectionId === section.id ? ' selected' : '') +
              '>' +
              esc(section.title) +
              ' · ' +
              section.count +
              '</option>'
          )
          .join('') +
        '</select></label></div>';
    const topics =
      !overview && selection.section && selection.topics.length
        ? '<div class="explore-topics" role="group" aria-label="Narrow this section by topic"><button type="button" data-explore-topic="" aria-pressed="' +
          !state.topicId +
          '">Whole section</button>' +
          selection.topics
            .map(
              topic =>
                '<button type="button" data-explore-topic="' +
                esc(topic.id) +
                '" aria-pressed="' +
                (state.topicId === topic.id) +
                '">' +
                esc(topic.shortTitle) +
                '<span>' +
                topic.matchingCount +
                '</span></button>'
            )
            .join('') +
          '</div>'
        : '';
    const scoped = Boolean(selection.section || selection.topic),
      clearLabel = selection.topic
        ? 'Clear search in this topic'
        : selection.section
          ? 'Clear search in this section'
          : 'Clear search';
    const empty =
      '<div class="empty"><h3>No matching ideas here.</h3><p>' +
      (scoped
        ? 'Try another term or search across the atlas.'
        : 'Try another term or clear the search.') +
      '</p>' +
      (state.query
        ? '<button type="button" class="button secondary" data-explore-action="clear">' +
          clearLabel +
          '</button>'
        : '') +
      (scoped
        ? '<button type="button" class="button secondary" data-explore-section="all">' +
          (state.query ? 'Search all ideas' : 'Browse all ideas') +
          '</button>'
        : '') +
      (options.learningPaths?.paths?.length
        ? '<a class="button secondary" href="#explore/paths">Choose a learning path</a>'
        : '') +
      '</div>';
    const cards = visible.length
      ? '<div class="cards" id="cards">' + visible.map(options.renderCard).join('') + '</div>'
      : '<div id="cards">' + empty + '</div>';
    const more =
      !overview && selection.remaining > 0
        ? '<div class="collection-more"><button type="button" class="button secondary" data-explore-action="more">Show ' +
          Math.min(pageSize, selection.remaining) +
          ' more ideas</button><p>' +
          selection.remaining +
          ' more in this collection</p></div>'
        : '';
    return (
      scope +
      '<section class="explore-results" id="explore-results" aria-labelledby="explore-results-title"><div class="explore-results-head"><div><p class="eyebrow">' +
      (overview ? 'Start with something familiar' : 'Your collection') +
      '</p><h2 id="explore-results-title" tabindex="-1">' +
      esc(view.title) +
      '</h2><p>' +
      esc(view.description) +
      '</p></div>' +
      (overview
        ? '<button type="button" class="explore-text-button" data-explore-section="all">See every idea ↗</button>'
        : state.query && visible.length
          ? '<button type="button" class="explore-text-button" data-explore-action="clear">' +
            clearLabel +
            '</button>'
          : '') +
      '</div>' +
      topics +
      '<p class="explore-result-count">' +
      esc(view.count) +
      '</p>' +
      cards +
      more +
      '</section>'
    );
  }
  function markup({
    collection,
    initialState = {},
    learningPaths = null,
    search = () => [],
    renderCard = card =>
      '<a data-explore-card="' +
      esc(card.slug) +
      '" href="#card/' +
      esc(card.slug) +
      '">' +
      esc(card.title) +
      '</a>'
  }) {
    const state = normalize(collection, initialState);
    return shell(collection, state, { search, renderCard, learningPaths });
  }
  function shell(collection, state, rendering, view = results(collection, state, rendering)) {
    const scope = scopeText(collection, state);
    return (
      '<section class="explore-browser" aria-label="Browse mathematical ideas"><div class="explore-search"><label for="explore-query">Find an idea, symbol or application</label><div><input id="explore-query" data-explore-query type="search" maxlength="160" placeholder="' +
      esc(scope.placeholder) +
      '" value="' +
      esc(state.query) +
      '" aria-describedby="explore-search-scope" aria-controls="explore-results"><button type="button" class="explore-results-jump" data-explore-action="results" aria-controls="explore-results">Jump to results <span aria-hidden="true">↓</span></button><span id="explore-search-scope" data-explore-search-scope>' +
      esc(scope.description) +
      '</span><label class="explore-kind-label">Lesson experience<select data-explore-kind aria-label="Lesson experience"><option value="all">All lessons</option>' +
      [
        ['interactive', 'Interactive models'],
        ['guided', 'Worked guides'],
        ['challenges', 'Prediction challenges']
      ]
        .map(
          ([id, label]) =>
            '<option value="' +
            id +
            '"' +
            (state.kind === id ? ' selected' : '') +
            '>' +
            label +
            ' · ' +
            (collection.capabilityCounts?.[id] || 0) +
            '</option>'
        )
        .join('') +
      '</select></label></div></div><p class="sr-only" data-explore-status role="status" aria-live="polite" aria-atomic="true"></p><div data-explore-content>' +
      content(collection, state, rendering, view) +
      '</div></section>'
    );
  }
  function mount(host, options) {
    const { collection } = options;
    let state = normalize(collection, options.initialState),
      alive = true;
    const rendering = {
      search: options.search || (() => []),
      renderCard:
        options.renderCard ||
        (card =>
          '<a data-explore-card="' +
          esc(card.slug) +
          '" href="#card/' +
          esc(card.slug) +
          '">' +
          esc(card.title) +
          '</a>'),
      learningPaths: options.learningPaths || null
    };
    let view = results(collection, state, rendering);
    host.innerHTML = shell(collection, state, rendering, view);
    const query = host.querySelector('[data-explore-query]'),
      body = host.querySelector('[data-explore-content]'),
      status = host.querySelector('[data-explore-status]'),
      scope = host.querySelector('[data-explore-search-scope]');
    const kindSelect = host.querySelector('[data-explore-kind]');
    const timers = options.announcements || globalThis,
      schedule = timers.setTimeout.bind(timers),
      unschedule = timers.clearTimeout.bind(timers);
    let announcementTimer = null,
      announcementVersion = 0,
      lastPublishedAnnouncement = '';
    function cancelAnnouncement() {
      announcementVersion++;
      if (announcementTimer !== null) unschedule(announcementTimer);
      announcementTimer = null;
    }
    function writeAnnouncement(text) {
      if (text && text === lastPublishedAnnouncement) return;
      if (status.textContent !== text) status.textContent = text;
      if (text) lastPublishedAnnouncement = text;
    }
    function announce(text, kind) {
      cancelAnnouncement();
      if (kind !== 'search') {
        writeAnnouncement(text);
        return;
      }
      writeAnnouncement('');
      const version = announcementVersion;
      announcementTimer = schedule(() => {
        if (!alive || version !== announcementVersion) return;
        announcementTimer = null;
        writeAnnouncement(text);
      }, 300);
    }
    function paint({ focus = false, previousCount = null, kind } = {}) {
      if (!alive) return;
      state = normalize(collection, state);
      if (state.query.trim() && options.waitForIndex?.(body, () => paint({ focus, kind }), query)) {
        cancelAnnouncement();
        writeAnnouncement('');
        return;
      }
      view = results(collection, state, rendering);
      body.innerHTML = content(collection, state, rendering, view);
      announce(view.count + '. ' + view.title, kind);
      const scopeDescription = scopeText(collection, state);
      scope.textContent = scopeDescription.description;
      query.placeholder = scopeDescription.placeholder;
      if (query.value !== state.query) query.value = state.query;
      if (kindSelect.value !== (state.kind || 'all')) kindSelect.value = state.kind || 'all';
      options.onNavigate?.(pathForState(state), { ...state }, { kind });
      if (previousCount !== null)
        body.querySelectorAll('.card-tile')[previousCount]?.querySelector('a')?.focus();
      else if (focus) {
        const heading = body.querySelector(
          view.overview ? '#explore-directory-title' : '#explore-results-title'
        );
        heading?.focus({ preventScroll: true });
        heading?.scrollIntoView({ block: 'start' });
      }
    }
    function click(event) {
      if (!alive) return;
      const pathLink = event.target.closest('[data-explore-path-link]');
      if (pathLink && host.contains(pathLink)) {
        const target = pathLink.getAttribute('target');
        if (
          state.mode !== 'overview' ||
          event.defaultPrevented ||
          (event.button !== undefined && event.button !== 0) ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey ||
          pathLink.hasAttribute('download') ||
          (target && target.toLowerCase() !== '_self')
        )
          return;
        // Native details toggle events may arrive after the link's hash change.
        // Save its live presentation before allowing ordinary link navigation.
        const disclosure = pathLink.closest('[data-explore-paths]');
        if (disclosure) rememberPaths(disclosure.open);
        return;
      }
      const target = event.target.closest(
        '[data-explore-section], [data-explore-topic], [data-explore-action]'
      );
      if (!target || !host.contains(target) || !alive) return;
      if (target.dataset.exploreAction === 'results') {
        cancelAnnouncement();
        const heading = body.querySelector('#explore-results-title');
        heading?.focus({ preventScroll: true });
        heading?.scrollIntoView({ block: 'start' });
        return;
      }
      let kind;
      if (target.hasAttribute('data-explore-section')) {
        kind = 'section';
        state = {
          ...state,
          mode: 'list',
          sectionId: target.dataset.exploreSection,
          topicId: null,
          limit: pageSize
        };
      } else if (target.hasAttribute('data-explore-topic')) {
        kind = 'topic';
        state = { ...state, topicId: target.dataset.exploreTopic || null, limit: pageSize };
      } else if (target.dataset.exploreAction === 'more') {
        if (view.overview || view.selection.remaining === 0) return;
        const before = view.visible.length;
        state.limit += pageSize;
        paint({ previousCount: before, kind: 'more' });
        return;
      } else if (target.dataset.exploreAction === 'home') {
        kind = 'home';
        state = { mode: 'overview', sectionId: 'all', topicId: null, query: '', limit: pageSize };
      } else if (target.dataset.exploreAction === 'clear') {
        kind = 'clear';
        state = { ...state, query: '', limit: pageSize };
      } else return;
      paint({ focus: true, kind });
    }
    function input(event) {
      if (event.target !== query || !alive) return;
      state = { ...state, mode: 'list', query: query.value, limit: pageSize };
      paint({ kind: 'search' });
    }
    function change(event) {
      if (event.target.matches('[data-explore-kind]') && alive) {
        state = { ...state, mode: 'list', kind: event.target.value, limit: pageSize };
        paint({ kind: 'kind' });
        return;
      }
      if (!event.target.matches('[data-explore-select]') || !alive) return;
      state = {
        ...state,
        mode: 'list',
        sectionId: event.target.value,
        topicId: null,
        limit: pageSize
      };
      paint({ focus: true, kind: 'section' });
    }
    function rememberPaths(open) {
      if (!!state.pathsOpen === !!open) return;
      const { pathsOpen, ...base } = state;
      state = open ? { ...base, pathsOpen: true } : base;
      options.onNavigate?.(pathForState(state), { ...state }, { kind: 'paths' });
    }
    function toggle(event) {
      if (!alive || state.mode !== 'overview' || !event.target.matches('[data-explore-paths]'))
        return;
      rememberPaths(event.target.open);
    }
    host.addEventListener('click', click);
    host.addEventListener('input', input);
    host.addEventListener('change', change);
    host.addEventListener('toggle', toggle, true);
    return {
      getState: () => ({ ...state }),
      focusCard(slug, { scroll = true } = {}) {
        if (!alive || typeof slug !== 'string' || !view.visible.some(card => card.slug === slug))
          return false;
        const link = Array.from(body.querySelectorAll('[data-explore-card]')).find(
          item => item.dataset.exploreCard === slug
        );
        if (!link) return false;
        link.focus({ preventScroll: true });
        if (scroll) link.scrollIntoView({ block: 'center', behavior: 'auto' });
        return true;
      },
      destroy() {
        alive = false;
        cancelAnnouncement();
        host.removeEventListener('click', click);
        host.removeEventListener('input', input);
        host.removeEventListener('change', change);
        host.removeEventListener('toggle', toggle, true);
      }
    };
  }
  return Object.freeze({ stateFromPath, pathForState, markup, mount });
});
