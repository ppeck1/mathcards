/* Attributed book subjects, explicit lesson links and their scope boundaries.
   No mathematics is inferred from a label; no private state, storage or clocks. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasSubjectInventory = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
    );
  const fold = value =>
    String(value ?? '')
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[\s_-]+/g, ' ')
      .trim();
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const statusLabels = {
    'draft-introduction': 'Draft introduction',
    precursor: 'Preparation only',
    planned: 'Planned lesson'
  };
  const evidenceLabels = {
    confirmed_scope: 'Scope reported confirmed',
    provisional_book_mapping: 'Book mapping provisional',
    proposed_bridge: 'Editorial bridge'
  };
  // Editorial suggestions, never additional subject-to-card associations.
  // A suggestion must still appear in the filtered list of introductions.
  const firstLessons = {
    notation: 'variables',
    numbers: 'ratio-scale',
    algebra: 'function',
    geometry: 'sphere-measurement',
    analysis: 'limit',
    discrete: 'permutation-count',
    logic: 'set',
    order: 'partial-order',
    probability: 'probability-distribution',
    statistics: 'population-sample',
    design: 'experimental-design',
    information: 'bits',
    computation: 'turing-machine',
    dynamics: 'fractal-geometry',
    neuroscience: 'stereo-vision',
    thermodynamics: 'heat-balance',
    history: 'notation-development',
    physics: 'photon-energy'
  };
  let nextId = 0;

  function create({ data, cards = [], learningPaths } = {}) {
    if (
      data?.formatVersion !== 1 ||
      !Array.isArray(data.concepts) ||
      !Array.isArray(data.books) ||
      !Array.isArray(data.subjects) ||
      !Array.isArray(cards)
    )
      throw new TypeError('Subject inventory needs versioned data and canonical cards.');
    const copy = JSON.parse(JSON.stringify(data));
    const books = new Map(copy.books.map(book => [book.id, book]));
    const subjects = new Map(copy.subjects.map(subject => [subject.id, subject]));
    const lessons = new Map(cards.map(card => [card.slug, { slug: card.slug, title: card.title }]));
    const sources = new Map((copy.sources || []).map(source => [source.id, source]));
    const ids = new Set();
    const concepts = copy.concepts.map(concept => {
      if (
        ids.has(concept.id) ||
        !Object.hasOwn(statusLabels, concept.status) ||
        !concept.subjects.every(id => subjects.has(id)) ||
        !concept.evidence.every(record => books.has(record.book_id)) ||
        !concept.cards.every(slug => lessons.has(slug))
      )
        throw new TypeError('Unresolved or duplicate inventory record: ' + concept.id);
      ids.add(concept.id);
      return freeze({ ...concept, lessons: concept.cards.map(slug => lessons.get(slug)) });
    });
    const byId = new Map(concepts.map(concept => [concept.id, concept]));
    const searchable = concepts.map(concept => ({
      concept,
      text: fold(
        [
          concept.id,
          concept.label,
          concept.scopeNote,
          ...concept.subjects.map(id => subjects.get(id).label),
          ...concept.evidence.flatMap(row => [
            books.get(row.book_id).title,
            ...(books.get(row.book_id).authors || [])
          ]),
          ...concept.lessons.map(card => card.title)
        ].join(' ')
      )
    }));
    const counts = freeze({
      total: concepts.length,
      books: books.size,
      subjects: subjects.size,
      ...Object.fromEntries(
        Object.keys(statusLabels).map(status => [
          status,
          concepts.filter(concept => concept.status === status).length
        ])
      )
    });
    function search(query = '', { subject = 'all', book = 'all', status = 'all' } = {}) {
      if (typeof query !== 'string') return [];
      const words = fold(query.slice(0, 160)).split(' ').filter(Boolean);
      return searchable
        .filter(
          row =>
            (subject === 'all' || row.concept.subjects.includes(subject)) &&
            (book === 'all' || row.concept.evidence.some(record => record.book_id === book)) &&
            (status === 'all' || row.concept.status === status) &&
            words.every(word => row.text.includes(word))
        )
        .map(row => row.concept);
    }
    function starterMarkup(state) {
      if (state.selected) return '';
      const available = search(state.query, state)
        .filter(row => row.status === 'draft-introduction')
        .flatMap(row => row.lessons);
      if (!available.length) return '';
      const query = fold(state.query);
      const preferred =
        state.subject === 'all'
          ? learningPaths?.paths[0]?.steps[0]?.slug
          : firstLessons[state.subject];
      // A partial word can occur in unrelated book or scope notes. For a
      // typed query, suggest only a matching lesson title or identity.
      const lesson = query
        ? available.find(card => fold(card.slug) === query || fold(card.title) === query) ||
          available.find(card => fold(card.title).startsWith(query + ' ')) ||
          available.find(card => fold(card.title).startsWith(query)) ||
          available.find(card => fold(card.title).includes(' ' + query))
        : available.find(card => card.slug === preferred) || available[0];
      if (!lesson) return '';
      const purpose = cards.find(card => card.slug === lesson.slug)?.purpose;
      return (
        '<a class="subject-starter" data-subject-starter href="#card/' +
        esc(lesson.slug) +
        '"><span><small>Try a lesson</small><strong>' +
        esc(lesson.title) +
        '</strong>' +
        (purpose && purpose.length <= 150 ? '<span>' + esc(purpose) + '</span>' : '') +
        '</span><span aria-hidden="true">→</span></a>'
      );
    }
    function evidenceMarkup(concept) {
      return (
        '<details class="subject-evidence"><summary>Book scope and verification</summary><p>The supplied inventory reports these associations. A book association does not certify this lesson or its depth; page-level checks remain open.</p><ul>' +
        concept.evidence
          .map(record => {
            const book = books.get(record.book_id),
              references = (record.source_ids || []).map(id => sources.get(id)).filter(Boolean);
            return (
              '<li><strong>' +
              esc(book.title) +
              '</strong><span>' +
              esc(evidenceLabels[record.evidence_status] || record.evidence_status) +
              ' · ' +
              esc(record.coverage_depth || 'depth not stated') +
              '</span>' +
              (record.note ? '<p>' + esc(record.note) + '</p>' : '') +
              (references.length
                ? '<div>' +
                  references
                    .map(
                      (source, index) =>
                        '<a href="' +
                        esc(source.url) +
                        '" target="_blank" rel="noopener noreferrer">Inventory source ' +
                        (index + 1) +
                        ' ↗</a>'
                    )
                    .join(' · ') +
                  '</div>'
                : '<p>No linked original page in the supplied inventory.</p>') +
              '</li>'
            );
          })
          .join('') +
        '</ul></details>'
      );
    }
    function conceptMarkup(concept, { selected = false } = {}) {
      return (
        '<article class="subject-concept subject-status-' +
        esc(concept.status) +
        (selected ? ' subject-selected' : '') +
        '" id="subject-' +
        esc(concept.id) +
        '"><div class="subject-concept-heading"><h2><a data-subject-heading="' +
        esc(concept.id) +
        '" href="#subjects/' +
        encodeURIComponent(concept.id) +
        '">' +
        esc(concept.label) +
        '</a></h2><span class="subject-status">' +
        esc(statusLabels[concept.status]) +
        '</span></div><p class="subject-domain-label">' +
        concept.subjects.map(id => esc(subjects.get(id).label)).join(' · ') +
        '</p><p>' +
        esc(concept.scopeNote) +
        '</p>' +
        (concept.lessons.length
          ? '<div class="subject-lesson-links">' +
            concept.lessons
              .map(card => '<a href="#card/' + esc(card.slug) + '">' + esc(card.title) + ' ↗</a>')
              .join('') +
            '</div>'
          : '<p class="subject-not-authored">A planning entry, with no executable lesson linked yet.</p>') +
        evidenceMarkup(concept) +
        '</article>'
      );
    }
    function resultsMarkup(state) {
      const selected = state.selected ? byId.get(state.selected) : null;
      if (selected)
        return (
          '<div class="subject-result-heading"><button type="button" data-subject-clear>Return to matching subjects</button></div>' +
          conceptMarkup(selected, { selected: true })
        );
      const results = search(state.query, state),
        visible = results.slice(0, state.limit);
      return (
        (visible.length
          ? '<div class="subject-concepts">' +
            visible.map(concept => conceptMarkup(concept)).join('') +
            '</div>'
          : '<p>No matching subjects. Try fewer words or clear a filter.</p>') +
        (visible.length < results.length
          ? '<button class="button secondary" type="button" data-subject-more>' +
            moreLabel(Math.min(12, results.length - visible.length)) +
            '</button>'
          : '')
      );
    }
    function moreLabel(amount) {
      return 'Show ' + amount + ' more subject' + (amount === 1 ? '' : 's');
    }
    function resultCount(state) {
      const selected = byId.get(state.selected);
      if (selected) return 'Selected subject: ' + selected.label;
      const count = search(state.query, state).length;
      return (
        count + ' matching subjects' + (count ? ' · showing ' + Math.min(count, state.limit) : '')
      );
    }
    function initial(options = {}) {
      return {
        query: typeof options.query === 'string' ? options.query.slice(0, 160) : '',
        subject: subjects.has(options.subject) ? options.subject : 'all',
        book: books.has(options.book) ? options.book : 'all',
        status: Object.hasOwn(statusLabels, options.status) ? options.status : 'all',
        selected: byId.has(options.selected) ? options.selected : '',
        limit:
          Number.isSafeInteger(options.limit) && options.limit >= 12
            ? Math.min(options.limit, Math.max(12, Math.ceil(concepts.length / 12) * 12))
            : 12
      };
    }
    function markup(options = {}) {
      const state = initial(options),
        scope = 'subject-browser-' + String(options.id || 'page').replace(/[^A-Za-z0-9_-]/g, '-');
      return (
        '<section class="subject-browser" aria-labelledby="' +
        scope +
        '-title"><p class="eyebrow">Browse by topic</p><h1 id="' +
        scope +
        '-title">Follow a subject.</h1><p>Choose a subject area to find a first lesson, or search for a topic you already have in mind.</p><div class="subject-controls"><label class="subject-query" for="' +
        scope +
        '-query">Search subjects<input id="' +
        scope +
        '-query" data-subject-query type="search" maxlength="160" autocomplete="off" aria-controls="' +
        scope +
        '-results" aria-describedby="' +
        scope +
        '-help" value="' +
        esc(state.query) +
        '" placeholder="Entropy, lattice, confidence interval…"></label><label for="' +
        scope +
        '-area">Subject area<select id="' +
        scope +
        '-area" data-subject-area><option value="all">All subject areas</option>' +
        copy.subjects
          .map(
            subject =>
              '<option value="' +
              esc(subject.id) +
              '"' +
              (state.subject === subject.id ? ' selected' : '') +
              '>' +
              esc(subject.label) +
              '</option>'
          )
          .join('') +
        '</select></label><div data-subject-start>' +
        starterMarkup(state) +
        '</div><label for="' +
        scope +
        '-book">Book<select id="' +
        scope +
        '-book" data-subject-book><option value="all">All eight books</option>' +
        copy.books
          .map(
            book =>
              '<option value="' +
              esc(book.id) +
              '"' +
              (state.book === book.id ? ' selected' : '') +
              '>' +
              esc(book.title) +
              '</option>'
          )
          .join('') +
        '</select></label><label for="' +
        scope +
        '-status">Lesson availability<select id="' +
        scope +
        '-status" data-subject-status><option value="all">All states</option>' +
        Object.entries(statusLabels)
          .map(
            ([id, label]) =>
              '<option value="' +
              id +
              '"' +
              (state.status === id ? ' selected' : '') +
              '>' +
              label +
              '</option>'
          )
          .join('') +
        '</select></label></div><div class="subject-filter-actions"><button class="button secondary" type="button" data-subject-reset>Clear filters</button><p class="subject-keyboard-help" id="' +
        scope +
        '-help">Search or choose a filter. Enter from search goes to the first subject; Escape clears the search. Show more continues with the next 12.</p></div><p class="subject-result-count" data-subject-count role="status" aria-live="polite" aria-atomic="true">' +
        esc(resultCount(state)) +
        '</p><div id="' +
        scope +
        '-results" data-subject-results role="region" aria-label="Subject results">' +
        resultsMarkup(state) +
        '</div><details class="subject-source-policy"><summary>About this reading roadmap</summary><p>' +
        counts.total +
        ' planning subjects span ' +
        counts.subjects +
        ' subject areas and ' +
        counts.books +
        ' books. The atlas groups lessons into eight territories. An imported subject is not a completed lesson.</p><div class="subject-overview"><span><strong>' +
        counts['draft-introduction'] +
        '</strong> draft introductions</span><span><strong>' +
        counts.precursor +
        '</strong> preparation links</span><span><strong>' +
        counts.planned +
        '</strong> planned lessons</span></div><p>' +
        esc(copy.provenance || 'Attributed planning data.') +
        '</p><p>The source inventory includes ' +
        esc(copy.counts?.concepts_with_confirmed_scope ?? '') +
        ' concepts with reported confirmed book scope and ' +
        esc(copy.counts?.provisional_only_concepts ?? '') +
        ' with provisional mappings only. These describe source associations, independently of lesson availability.</p><p>Original page anchors, exact editions and coverage depth still need the checks listed in the supplied inventory. Definitions, numerical fixtures and lesson sources remain separate from book-scope claims.</p></details></section>'
      );
    }
    function mount(host, options = {}) {
      if (!host || typeof host.querySelector !== 'function')
        throw new TypeError('Subject browser needs a host element.');
      let state = initial(options),
        destroyed = false;
      host.innerHTML = markup({ ...options, id: 'mount-' + ++nextId });
      const results = host.querySelector('[data-subject-results]'),
        starter = host.querySelector('[data-subject-start]'),
        count = host.querySelector('[data-subject-count]'),
        controls = {
          query: host.querySelector('[data-subject-query]'),
          subject: host.querySelector('[data-subject-area]'),
          book: host.querySelector('[data-subject-book]'),
          status: host.querySelector('[data-subject-status]')
        };
      const focus = target => {
        if (!destroyed) target?.focus?.();
      };
      const heading = id =>
        Array.from(results.querySelectorAll?.('[data-subject-heading]') || []).find(
          node => node.getAttribute('data-subject-heading') === id
        );
      function announce() {
        count.textContent = resultCount(state);
      }
      function paint() {
        if (destroyed) return;
        if (starter) starter.innerHTML = starterMarkup(state);
        results.innerHTML = resultsMarkup(state);
        announce();
      }
      function changed(event) {
        if (destroyed) return;
        const key = event.target?.matches?.('[data-subject-query]')
          ? 'query'
          : event.target?.matches?.('[data-subject-area]')
            ? 'subject'
            : event.target?.matches?.('[data-subject-book]')
              ? 'book'
              : event.target?.matches?.('[data-subject-status]')
                ? 'status'
                : null;
        if (!key) return;
        const value = key === 'query' ? event.target.value.slice(0, 160) : event.target.value;
        if (state[key] === value && !state.selected) return;
        state = { ...state, [key]: value, limit: 12, selected: '' };
        paint();
        options.onChange?.({ ...state });
      }
      function click(event) {
        if (destroyed) return;
        const more = event.target?.closest?.('[data-subject-more]'),
          clear = event.target?.closest?.('[data-subject-clear]'),
          reset = event.target?.closest?.('[data-subject-reset]'),
          ownsFocus = target => event.detail === 0 || host.ownerDocument?.activeElement === target;
        if (more && host.contains(more)) {
          const focused = ownsFocus(more),
            matches = search(state.query, state),
            previous = Math.min(matches.length, state.limit),
            list = results.querySelector?.('.subject-concepts');
          state = { ...state, limit: state.limit + 12 };
          // Appending a batch preserves earlier cards, open evidence and their
          // actual nodes instead of replacing the entire result subtree.
          if (list && typeof list.insertAdjacentHTML === 'function') {
            list.insertAdjacentHTML(
              'beforeend',
              matches
                .slice(previous, state.limit)
                .map(concept => conceptMarkup(concept))
                .join('')
            );
            const remaining = Math.max(0, matches.length - state.limit);
            if (!remaining) more.remove();
            else more.textContent = moreLabel(Math.min(12, remaining));
            announce();
          } else paint();
          options.onChange?.({ ...state });
          if (focused) focus(heading(matches[previous]?.id) || controls.query);
        } else if (clear && host.contains(clear)) {
          const focused = ownsFocus(clear),
            previous = state.selected;
          state = { ...state, selected: '' };
          paint();
          options.onChange?.({ ...state });
          if (focused) focus(heading(previous) || controls.query);
        } else if (reset && host.contains(reset)) {
          const focused = ownsFocus(reset);
          state = initial();
          for (const [key, control] of Object.entries(controls)) control.value = state[key];
          paint();
          options.onChange?.({ ...state });
          if (focused) focus(controls.query);
        }
      }
      function keydown(event) {
        if (
          destroyed ||
          event.defaultPrevented ||
          event.isComposing ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.target !== controls.query
        )
          return;
        if (event.key === 'Enter') {
          const target = results.querySelector?.('[data-subject-heading]');
          if (target) {
            event.preventDefault();
            focus(target);
          }
        } else if (event.key === 'Escape' && state.query) {
          event.preventDefault();
          controls.query.value = '';
          state = { ...state, query: '', selected: '', limit: 12 };
          paint();
          options.onChange?.({ ...state });
        }
      }
      host.addEventListener('input', changed);
      host.addEventListener('change', changed);
      host.addEventListener('click', click);
      host.addEventListener('keydown', keydown);
      return Object.freeze({
        getState: () => ({ ...state }),
        destroy() {
          if (destroyed) return;
          destroyed = true;
          host.removeEventListener('input', changed);
          host.removeEventListener('change', changed);
          host.removeEventListener('click', click);
          host.removeEventListener('keydown', keydown);
        }
      });
    }
    return Object.freeze({
      counts,
      books: freeze(copy.books),
      subjects: freeze(copy.subjects),
      concepts: freeze(concepts),
      get: id => byId.get(id) || null,
      search,
      markup,
      mount
    });
  }
  return Object.freeze({
    create,
    statusLabels: freeze(statusLabels),
    evidenceLabels: freeze(evidenceLabels)
  });
});
