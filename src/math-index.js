/* A searchable reference with explicit links to the cards that use each term. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./math-terms.js') : root.AtlasMathTerms,
    node ? require('./math-notation.js') : root.AtlasMathNotation
  );
  if (node) module.exports = api;
  root.AtlasMathIndex = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Terms, Notation) {
  'use strict';
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      for (const child of Object.values(value))
        if (child && typeof child === 'object') freeze(child);
      Object.freeze(value);
    }
    return value;
  };
  const fold = value =>
    String(value ?? '')
      .normalize('NFC')
      .replace(/[A-Z]/g, c => c.toLowerCase())
      .replace(/[’']/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  const reEscape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const safeURL = url => (typeof url === 'string' && /^https:\/\//i.test(url) ? url : null);
  const displayNotation = value =>
    globalThis.AtlasMathDisplay?.formula?.(value, { inline: true }) ?? esc(value);
  const categories = [
    ['operations', 'Numbers & operations'],
    ['language', 'Mathematical language'],
    ['functions', 'Functions & rules'],
    ['geometry', 'Geometry & measurement'],
    ['calculus', 'Calculus & change'],
    ['chance', 'Probability & inference'],
    ['dynamics', 'Patterns & dynamics'],
    ['linear', 'Vectors & matrices'],
    ['greek', 'Greek letters'],
    ['notation', 'Reading notation'],
    ['sets', 'Sets & logic'],
    ['discrete', 'Counting & sequences'],
    ['units', 'Units & measurement'],
    ['card-notation', 'Card-specific notation']
  ];
  const noWordAliases = new Set([
    'given',
    'result',
    'every',
    'output',
    'input',
    'real',
    'initial',
    'width',
    'height',
    'dimension',
    'unit',
    'finite',
    'average'
  ]);
  const localUse = context => ['grammar', 'parameter', 'story', 'notation'].includes(context.via);
  function readLocalToken(token) {
    const normalized = Notation ? Notation.normalize(token) : token;
    return normalized
      .replace(/_\{([^}]+)\}/g, ' subscript $1')
      .replace(/\^\{([^}]+)\}/g, ' to the power $1')
      .replace(/′/g, ' prime')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/_/g, ' subscript ')
      .replace(/\b0\b/g, 'zero')
      .replace(/\b1\b/g, 'one')
      .trim();
  }
  let nextMount = 0;
  function readableFields(card) {
    const sections = [
      ['Title', card.title],
      ['Purpose', card.purpose],
      ['Meaning', card.meaning],
      ['Definition', card.definition?.setting],
      ['Definition', card.definition?.domain_notes],
      ...(card.definition?.conditions || []).map(text => ['Conditions', text]),
      ...(card.properties || []).flatMap(property => [
        ['Property', property.claim],
        ['Property', property.derivation],
        ['Property conditions', property.conditions]
      ]),
      ...(card.examples || []).flatMap(example => [
        ['Worked example', example.title],
        ['Worked example', example.setting],
        ['Worked example', example.interpretation],
        ['Worked example limits', example.limits],
        ['Independent check', example.independent_check?.method],
        ['Independent check', example.independent_check?.expected],
        ...(example.assumptions || []).map(text => ['Worked example assumptions', text]),
        ...(example.conditions_to_check || []).map(text => ['Worked example conditions', text]),
        ...(example.steps || []).flatMap(step => [
          ['Worked example', step.expression],
          ['Worked example', step.reason]
        ])
      ]),
      ...(card.prompts || []).flatMap(prompt => [
        ['Question', prompt.prompt || prompt.question],
        ['Answer', prompt.answer]
      ]),
      ...(card.applications || []).flatMap(application => [
        ['Application', application.context],
        ['Application', application.mapping],
        ['Application limits', application.limitations]
      ])
    ];
    sections.push(
      ['Playground description', card.interactive?.description],
      ...(Array.isArray(card.representations) ? card.representations : []).map(view => [
        'Representation description',
        view?.description
      ])
    );
    return sections
      .filter(([, text]) => typeof text === 'string' && text.length)
      .map(([section, text]) => ({ section, text, folded: fold(text) }));
  }
  function mathFields(card) {
    return [
      card.definition?.formal_latex,
      card.grammar?.formation_rule,
      ...(card.examples || []).flatMap(example =>
        (example.steps || []).map(step => step.expression)
      )
    ]
      .filter(text => typeof text === 'string')
      .join('\n');
  }
  function phraseMatcher(phrase) {
    const value = fold(phrase);
    let boundary;
    // Most fields do not contain the phrase. Avoid a Unicode boundary scan in
    // that common case, and compile each phrase only once per compilation.
    return text => {
      if (!value || !text.includes(value)) return false;
      boundary ||= new RegExp(
        '(^|[^\\p{L}\\p{N}_])' + reEscape(value) + '(?=$|[^\\p{L}\\p{N}_])',
        'u'
      );
      return boundary.test(text);
    };
  }
  function mathIn(math, token) {
    if (/^\\[A-Za-z]+$/.test(token)) return new RegExp(reEscape(token) + '(?![A-Za-z])').test(math);
    return math.includes(token);
  }
  function compile({ cards = [], sources = [], stories = [] } = {}) {
    if (!Terms || !Array.isArray(Terms.entries))
      throw new Error(
        'Reference compilation requires authoring data. Run tools/build.py; the application hydrates its prepared reference.'
      );
    if (!Array.isArray(cards) || !Array.isArray(sources))
      throw new TypeError('Index cards and sources must be arrays.');
    // The same literal notation occurs in many fields and local-reader scopes.
    // Cache only within this compilation so independent authoring fixtures never
    // share mutable state or retain corpus strings after the build finishes.
    const normalizedTokens = new Map();
    function normalizeToken(token) {
      if (!normalizedTokens.has(token))
        normalizedTokens.set(token, Notation ? Notation.normalize(token) : token);
      return normalizedTokens.get(token);
    }
    const validCards = cards.filter(
      card => card && typeof card.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.slug)
    );
    const sourceMap = new Map(
      sources
        .filter(source => source && typeof source.id === 'string')
        .map(source => [
          source.id,
          { title: String(source.title || source.id), url: safeURL(source.url) }
        ])
    );
    const work = Terms.entries.map(entry => ({
      ...entry,
      symbols: [...entry.symbols],
      aliases: [...entry.aliases],
      lookupAliases: [...(entry.lookupAliases || [])],
      usedBy: [],
      contextual: false,
      sources: entry.sourceKeys
        .map(key => Terms.sources[key])
        .filter(Boolean)
        .map(source => ({ ...source }))
    }));
    const cardInfo = validCards.map(card => {
      const mathSources = Notation
        ? Notation.fieldsFor(card, stories)
        : [{ text: mathFields(card), kind: 'tex', location: 'Formula' }];
      const glossaryIds = new Set(
        (Array.isArray(card.glossary) ? card.glossary : [])
          .filter(entry => entry && typeof entry.id === 'string')
          .map(entry => entry.id)
      );
      const localBindings = new Map();
      for (const entry of work)
        if (entry.grammarCards?.includes(card.slug))
          for (const token of entry.tokens || entry.symbols) {
            if (
              !/^(?:[A-Za-z]|\|[^|]+\||≡|⊨)$/.test(token) &&
              !entry.definitionCards?.includes(card.slug)
            )
              continue;
            const form = normalizeToken(token),
              bound = localBindings.get(form) || new Set();
            bound.add(entry.id);
            localBindings.set(form, bound);
          }
      return {
        card,
        glossaryIds,
        localBindings,
        fields: readableFields(card),
        math: mathSources
          .filter(field => field.kind !== 'unit')
          .map(field => field.text)
          .join('\n'),
        notation: Notation
          ? mathSources.flatMap(field =>
              Notation.extract(field.text, { kind: field.kind, slug: card.slug })
                .filter(record => !['formatting', 'invalid'].includes(record.kind))
                .map(record => ({
                  ...record,
                  normalizedToken: normalizeToken(record.token),
                  location: field.location,
                  sourceKind: field.kind
                }))
            )
          : [],
        grammar: (card.grammar?.symbols || []).filter(
          symbol => symbol && typeof symbol.token === 'string'
        )
      };
    });
    function use(entry, card, context) {
      let usage = entry.usedBy.find(item => item.slug === card.slug);
      if (!usage) {
        usage = {
          slug: card.slug,
          title: String(card.title || card.slug),
          href: '#card/' + card.slug,
          contexts: []
        };
        entry.usedBy.push(usage);
      }
      if (
        context.via === 'notation' &&
        usage.contexts.some(
          item => item.token === context.token && ['grammar', 'parameter'].includes(item.via)
        )
      )
        return;
      if (['grammar', 'parameter'].includes(context.via))
        usage.contexts = usage.contexts.filter(
          item => item.token !== context.token || item.via !== 'notation'
        );
      if (
        !usage.contexts.some(
          item =>
            item.token === context.token &&
            item.via === context.via &&
            item.meaning === context.meaning
        )
      )
        usage.contexts.push(context);
    }
    const grammarCovered = new Map(validCards.map(card => [card.slug, new Set()]));
    const matchers = new Map();
    for (const entry of work) {
      const exactTokens =
        entry.tokens ||
        entry.symbols.filter(token => token.length > 1 || !/^[A-Za-z]$/.test(token));
      const notationForms = new Set([
        ...entry.symbols,
        ...(entry.lookupAliases || []),
        ...(entry.mathSymbols || [])
      ]);
      const words = (
        entry.wordMatches || [
          entry.title,
          ...entry.aliases.filter(
            alias => (alias.length >= 5 || alias.includes(' ')) && !noWordAliases.has(alias)
          )
        ]
      ).map(word => {
        if (!matchers.has(word)) matchers.set(word, phraseMatcher(word));
        return matchers.get(word);
      });
      // Declared local readers cannot match outside these explicit card scopes.
      // Skip impossible candidates before scanning their notation and prose.
      const bounded =
        Array.isArray(entry.grammarCards) &&
        Array.isArray(entry.formulaCards) &&
        (!words.length || Array.isArray(entry.definitionCards));
      const allowed = bounded
        ? new Set([...entry.grammarCards, ...entry.formulaCards, ...(entry.definitionCards || [])])
        : null;
      const candidates = allowed
        ? cardInfo.filter(info => allowed.has(info.card.slug) || info.glossaryIds.has(entry.id))
        : cardInfo;
      for (const info of candidates) {
        const { card } = info;
        if (entry.definitionCards?.includes(card.slug) || info.glossaryIds.has(entry.id))
          use(entry, card, {
            token: entry.symbols[0] || entry.title,
            meaning: entry.definition,
            role: 'declared glossary',
            via: 'definition',
            location: 'Card glossary'
          });
        for (const symbol of info.grammar) {
          const preferred = info.localBindings.get(normalizeToken(symbol.token));
          if (preferred?.size && !preferred.has(entry.id)) continue;
          if (
            exactTokens.includes(symbol.token) &&
            (!entry.grammarCards || entry.grammarCards.includes(card.slug))
          ) {
            use(entry, card, {
              token: symbol.token,
              meaning: String(symbol.meaning || symbol.role || 'Meaning is defined in this card.'),
              role: String(symbol.role || ''),
              type: String(symbol.type || ''),
              via: 'grammar',
              location: 'Grammar'
            });
            grammarCovered.get(card.slug).add(symbol.token);
          }
        }
        const mathToken =
          !Notation &&
          (!entry.formulaCards || entry.formulaCards.includes(card.slug)) &&
          (entry.mathSymbols || []).find(token => mathIn(info.math, token));
        if (mathToken && !Notation)
          use(entry, card, {
            token: mathToken,
            meaning: 'This notation appears in the card’s formula or worked calculations.',
            role: '',
            via: 'formula',
            location: 'Formula or worked calculation'
          });
        for (const record of info.notation) {
          const unit = record.kind === 'unit' || record.sourceKind === 'unit';
          if (unit !== (entry.category === 'units')) continue;
          const preferred = !unit
            ? info.localBindings.get(record.normalizedToken || record.token)
            : null;
          if (preferred?.size && !preferred.has(entry.id)) continue;
          if (
            entry.notationKinds?.length &&
            !entry.notationKinds.includes(record.kind) &&
            !entry.notationKinds.includes(record.sourceKind)
          )
            continue;
          if (entry.excludedFormulaCards?.includes(card.slug)) continue;
          if (entry.formulaCards && !entry.formulaCards.includes(card.slug)) continue;
          if (
            entry.grammarCards &&
            !entry.grammarCards.includes(card.slug) &&
            record.kind === 'identifier'
          )
            continue;
          if ((record.entryIds || []).includes(entry.id) || notationForms.has(record.token))
            use(entry, card, {
              token: record.token,
              meaning: 'Used here as ' + entry.title.toLowerCase() + '.',
              role: unit ? 'unit' : 'notation',
              via: record.kind === 'command' ? 'formula' : 'notation',
              location: record.location
            });
        }
        const match =
          (!entry.definitionCards || entry.definitionCards.includes(card.slug)) &&
          info.fields.find(field => words.some(matches => matches(field.folded)));
        if (match)
          use(entry, card, {
            token: entry.title,
            meaning: 'This term appears in the card’s mathematical explanation.',
            role: '',
            via: 'term',
            location: match.section
          });
      }
    }
    const variable = work.find(entry => entry.id === 'variable');
    for (const { card, grammar } of cardInfo)
      for (const control of card.interactive?.controls || []) {
        if (
          control?.type !== 'number' ||
          typeof control.id !== 'string' ||
          !/^[A-Za-z]$/.test(control.id) ||
          grammar.some(symbol => symbol.token === control.id)
        )
          continue;
        if (!variable.symbols.includes(control.id)) variable.symbols.push(control.id);
        use(variable, card, {
          token: control.id,
          meaning:
            'Adjustable numeric model quantity ' +
            control.id +
            '. See this card’s playground expression and conditions for its role.',
          role: 'numeric model control',
          type: 'number',
          via: 'parameter',
          location: 'Playground controls'
        });
      }
    const unknown = new Map();
    for (const { card, grammar } of cardInfo)
      for (const symbol of grammar) {
        if (grammarCovered.get(card.slug).has(symbol.token)) continue;
        let entry = unknown.get(symbol.token);
        if (!entry) {
          const id =
            'notation-' +
            Array.from(symbol.token)
              .map(character => character.codePointAt(0).toString(16))
              .join('-');
          entry = {
            id,
            title: symbol.token,
            category: 'card-notation',
            symbols: [symbol.token],
            aliases: [],
            definition:
              'In ' +
              String(card.title || card.slug) +
              ', this locally named symbol denotes ' +
              String(symbol.meaning || symbol.role || 'a quantity defined by the card') +
              '. Meanings in other cards retain their own stated context.',
            example:
              symbol.token +
              ' — ' +
              String(symbol.meaning || symbol.role || 'a locally defined quantity'),
            readAs: readLocalToken(symbol.token),
            sourceKeys: [],
            sources: [],
            usedBy: [],
            contextual: true
          };
          unknown.set(symbol.token, entry);
          work.push(entry);
        }
        use(entry, card, {
          token: symbol.token,
          meaning: String(symbol.meaning || symbol.role || 'Meaning is defined in this card.'),
          role: String(symbol.role || ''),
          type: String(symbol.type || ''),
          via: 'grammar',
          location: 'Grammar'
        });
        for (const ref of [...(card.source_refs || []), ...(card.definition?.source_refs || [])]) {
          const source = sourceMap.get(ref);
          if (source?.url && !entry.sources.some(item => item.url === source.url))
            entry.sources.push({ ...source });
        }
      }
    const availableIds = new Set(work.map(entry => entry.id));
    const entries = work.map(entry => {
      entry.usedBy.sort((a, b) => a.title.localeCompare(b.title, 'en'));
      return freeze({
        id: entry.id,
        title: entry.title,
        category: entry.category,
        symbols: entry.symbols,
        aliases: entry.aliases,
        lookupAliases: entry.lookupAliases || [],
        readAs: entry.readAs,
        definition: entry.definition,
        example: entry.example,
        sources: entry.sources
          .filter(source => safeURL(source.url))
          .map(source => ({ ...source, url: safeURL(source.url) })),
        usedBy: entry.usedBy,
        relatedIds: [
          ...new Set(
            (entry.relatedIds || []).filter(
              id => typeof id === 'string' && id !== entry.id && availableIds.has(id)
            )
          )
        ],
        contextual: entry.contextual
      });
    });
    return freeze({ formatVersion: 1, cardSlugs: validCards.map(card => card.slug), entries });
  }
  // Compilation owns all source scanning. Hydration consumes only its inert
  // projection; card and story text is deliberately unavailable on this path.
  function hydrate(data) {
    if (
      !data ||
      data.formatVersion !== 1 ||
      !Array.isArray(data.entries) ||
      !Array.isArray(data.cardSlugs)
    )
      throw new TypeError('Unsupported prebuilt math index. Rebuild the application.');
    const entries = data.entries;
    const bySlug = new Set(data.cardSlugs);
    const byId = new Map(
      entries.map(entry => {
        if (!Array.isArray(entry?.aliases) || !Array.isArray(entry.usedBy))
          throw new TypeError('Unsupported prebuilt math index entry. Rebuild the application.');
        for (const usage of entry.usedBy) {
          if (!Array.isArray(usage?.contexts))
            throw new TypeError('Unsupported prebuilt math index entry. Rebuild the application.');
          for (const context of usage.contexts)
            if (context == null)
              throw new TypeError(
                'Unsupported prebuilt math index entry. Rebuild the application.'
              );
        }
        return [entry.id, entry];
      })
    );
    const categoryList = categories
      .map(([id, title]) =>
        freeze({ id, title, count: entries.filter(entry => entry.category === id).length })
      )
      .filter(category => category.count);
    const categoryIds = new Set(categoryList.map(item => item.id));
    let cachedRows = null;
    function searchRows() {
      if (cachedRows) return cachedRows;
      // Search needs a meaning's text once. Keep every canonical use/context,
      // but prepare this derived text only when a search is first requested.
      cachedRows = entries.map((entry, index) => {
        const meanings = new Set();
        for (const usage of entry.usedBy)
          for (const context of usage.contexts) meanings.add(context.meaning);
        return {
          entry,
          index,
          title: fold(entry.title),
          aliases: entry.aliases.map(fold),
          text: fold(
            [
              entry.title,
              entry.definition,
              entry.readAs,
              ...entry.aliases,
              ...entry.symbols,
              ...meanings
            ].join(' ')
          )
        };
      });
      return cachedRows;
    }
    let cachedSymbols = null;
    // This projection is prepared only when the reference is opened. It reads
    // the inert index, never scans cards, and preserves literal case/variants.
    function symbolCatalog() {
      if (cachedSymbols) return cachedSymbols;
      const forms = new Map();
      const namedForms = new Set(
        entries
          .flatMap(entry => entry.symbols)
          .flatMap(symbol =>
            /^[A-Za-z]{2,}$/.test(symbol)
              ? [symbol]
              : /^([A-Za-z]{2,})\(/.exec(symbol)?.slice(1) || []
          )
      );
      function visibleLocal(token) {
        if (typeof token !== 'string' || !token.length || /\s|\\/.test(token)) return false;
        if (/^[A-Za-z]+$/.test(token) && token.length > 1 && !/^[A-Z]{2,3}$/.test(token))
          return false;
        // Extra forms use letter variables or already named mathematical
        // functions. Prose, control keys and raw TeX commands stay out.
        return (token.match(/[A-Za-z]+/g) || []).every(
          word => word.length === 1 || /^[A-Z]{2,3}$/.test(word) || namedForms.has(word)
        );
      }
      for (const entry of entries) {
        const localForms = entry.usedBy
          .flatMap(usage =>
            usage.contexts
              .filter(context => ['grammar', 'parameter', 'story'].includes(context.via))
              .map(context => context.token)
          )
          .filter(visibleLocal);
        for (const symbol of [...entry.symbols, ...localForms]) {
          if (typeof symbol !== 'string' || !symbol.length) continue;
          if (!forms.has(symbol))
            forms.set(symbol, { symbol, category: entry.category, entryIds: [] });
          const form = forms.get(symbol);
          if (!form.entryIds.includes(entry.id)) form.entryIds.push(entry.id);
        }
      }
      const all = [...forms.values()].map(form => ({
        ...form,
        titles: form.entryIds.map(id => byId.get(id).title)
      }));
      const groups = categoryList
        .map(category => ({
          id: category.id,
          title: category.title,
          forms: all.filter(form => form.category === category.id)
        }))
        .filter(group => group.forms.length);
      const other = all.filter(form => !categoryIds.has(form.category));
      if (other.length) groups.push({ id: 'other', title: 'Other indexed notation', forms: other });
      cachedSymbols = freeze({
        forms: all,
        groups,
        meanings: new Set(all.flatMap(form => form.entryIds)).size
      });
      return cachedSymbols;
    }
    function get(id) {
      return typeof id === 'string' ? byId.get(id) || null : null;
    }
    function search(query = '', options = {}) {
      const rows = searchRows();
      const raw = typeof query === 'string' ? query.trim().slice(0, 240) : '',
        q = fold(raw),
        category = categoryIds.has(options.category) ? options.category : 'all',
        mode = options.mode === 'symbols' ? 'symbols' : 'all',
        letter = /^[A-Z]$/.test(options.letter || '') ? options.letter : null;
      const exactNotation =
        raw.startsWith('\\') ||
        (raw.length > 0 &&
          !/\s/.test(raw) &&
          rows.some(
            row =>
              row.entry.lookupAliases.includes(raw) ||
              row.entry.symbols.includes(raw) ||
              row.entry.usedBy.some(usage =>
                usage.contexts.some(context => localUse(context) && context.token === raw)
              )
          ));
      const patternIds = Notation?.classify(raw) || [];
      const symbolsOnly =
        patternIds.length > 0 ||
        exactNotation ||
        (raw.length > 0 && !/[A-Za-z]{2}/.test(raw) && !/\s/.test(raw));
      const analysis = queryAnalysis(raw, patternIds);
      return rows
        .filter(
          row =>
            (category === 'all' || row.entry.category === category) &&
            (mode !== 'symbols' || row.entry.symbols.length) &&
            (letter === null || row.entry.title[0]?.toUpperCase() === letter)
        )
        .map(row => {
          const exactSymbol =
              row.entry.symbols.includes(raw) || row.entry.lookupAliases.includes(raw),
            exactContext = row.entry.usedBy.some(usage =>
              usage.contexts.some(context => localUse(context) && context.token === raw)
            );
          const score = !raw
            ? 1
            : exactSymbol
              ? 120
              : patternIds.includes(row.entry.id)
                ? 118
                : exactContext
                  ? 115
                  : symbolsOnly
                    ? 0
                    : row.title === q
                      ? 110
                      : row.aliases.includes(q)
                        ? 100
                        : row.title.startsWith(q)
                          ? 85
                          : row.title.includes(q)
                            ? 75
                            : row.aliases.some(alias => alias.includes(q))
                              ? 65
                              : q.split(/\s+/).every(word => row.text.includes(word))
                                ? 40
                                : 0;
          return { ...row, score };
        })
        .filter(row => row.score > 0)
        .sort(
          (a, b) =>
            b.score - a.score ||
            a.entry.title.localeCompare(b.entry.title, 'en') ||
            a.index - b.index
        )
        .map(row =>
          analysis.notation
            ? freeze({ ...row.entry, usedBy: usesFor(row.entry, raw, analysis) })
            : row.entry
        );
    }
    const forCard = slug =>
      bySlug.has(slug)
        ? entries.filter(entry => entry.usedBy.some(usage => usage.slug === slug))
        : [];
    const labelCategory = id =>
      categoryList.find(category => category.id === id)?.title || 'Notation';
    function normalize(options = {}) {
      const query = String(options.query || '').slice(0, 240),
        category = categoryIds.has(options.category) ? options.category : 'all',
        mode = ['symbols', 'az'].includes(options.mode) ? options.mode : 'all',
        letter = /^[A-Z]$/.test(options.letter || '') ? options.letter : '';
      const matches = search(query, { category, mode, letter });
      const unavailableId =
        typeof options.unavailableId === 'string' && options.unavailableId
          ? options.unavailableId.slice(0, 240)
          : typeof options.entryId === 'string' && options.entryId && !get(options.entryId)
            ? options.entryId.slice(0, 240)
            : null;
      return {
        query,
        category,
        mode,
        letter,
        entryId: unavailableId ? null : get(options.entryId)?.id || matches[0]?.id || null,
        ...(unavailableId ? { unavailableId } : {})
      };
    }
    function scopedToken(query = '') {
      const token = query.trim();
      return (
        /^[A-Za-z]$/.test(token) ||
        (/^[A-Z]{2,}$/.test(token) && entries.some(entry => entry.symbols.includes(token)))
      );
    }
    function isNotationToken(token, scoped, readers) {
      return (
        !!token &&
        (scoped ||
          token.startsWith('\\') ||
          readers.length > 0 ||
          entries.some(
            entry =>
              entry.symbols.includes(token) ||
              entry.lookupAliases.includes(token) ||
              entry.usedBy.some(usage =>
                usage.contexts.some(context => localUse(context) && context.token === token)
              )
          ))
      );
    }
    function notationQuery(query = '') {
      const token = query.trim();
      return isNotationToken(token, scopedToken(token), Notation?.classify(token) || []);
    }
    function queryAnalysis(query = '', patterns) {
      const token = query.trim(),
        scoped = scopedToken(token),
        readers = patterns || Notation?.classify(token) || [];
      // These maps live for one search or detail render only. All readers of
      // the same form share its normalization and ownership work; no growing
      // cross-query cache or reduced version of the canonical data is needed.
      const normalized = new Map(),
        classified = new Map(),
        normalizedToken = Notation ? Notation.normalize(token) : token;
      const same = value => {
        if (!normalized.has(value))
          normalized.set(value, Notation ? Notation.normalize(value) : value);
        return normalized.get(value) === normalizedToken;
      };
      const readerIds = value => {
        if (!classified.has(value)) classified.set(value, Notation?.classify(value) || []);
        return classified.get(value);
      };
      let owners, ownerSlugs;
      const exactOwners = () =>
        owners ||
        (owners = entries.filter(
          candidate =>
            [...candidate.symbols, ...candidate.lookupAliases].some(same) ||
            candidate.usedBy.some(usage =>
              usage.contexts.some(context => context.via !== 'term' && same(context.token))
            )
        ));
      const exactOwnerSlugs = () =>
        ownerSlugs ||
        (ownerSlugs = new Set(
          exactOwners().flatMap(candidate =>
            candidate.usedBy
              .filter(usage =>
                usage.contexts.some(context => context.via !== 'term' && same(context.token))
              )
              .map(usage => usage.slug)
          )
        ));
      return {
        token,
        scoped,
        readers,
        same,
        readerIds,
        exactOwners,
        exactOwnerSlugs,
        exactForm: !scoped && token.length > 1,
        notation: isNotationToken(token, scoped, readers)
      };
    }
    function usesFor(entry, query = '', analysis = queryAnalysis(query)) {
      if (!analysis.notation) return entry.usedBy;
      const { token, scoped, readers, same, readerIds, exactForm } = analysis,
        structured = readers.includes(entry.id);
      const matches = entry.usedBy
        .map(usage => ({
          ...usage,
          contexts: usage.contexts.filter(context => {
            if (context.via === 'term') return false;
            if (scoped)
              return context.token === token && (localUse(context) || context.via === 'formula');
            if (exactForm) return same(context.token);
            return true;
          })
        }))
        .filter(usage => usage.contexts.length);
      if (matches.length || scoped) return matches;
      // A named compound form can also have a syntax reader (for example the
      // subscript in DᵤF). Keep that reader on cards actually declaring the form.
      const owners = exactForm ? analysis.exactOwners() : [],
        ownerSlugs = exactForm ? analysis.exactOwnerSlugs() : new Set();
      if (ownerSlugs.size)
        return entry.usedBy
          .filter(usage => ownerSlugs.has(usage.slug))
          .map(usage => ({
            ...usage,
            contexts: usage.contexts.filter(context => context.via !== 'term')
          }))
          .filter(usage => usage.contexts.length);
      // A concrete component such as d₄ may be declared by its indexed family
      // dᵢ. When that family has a named meaning, keep its syntax readers on
      // the family's actual cards instead of borrowing every subscript use.
      if (structured && exactForm && ['subscript', 'superscript'].includes(entry.id)) {
        const families = owners.filter(
          candidate => candidate.id !== entry.id && readers.includes(candidate.id)
        );
        const familySlugs = new Set(
          families.flatMap(candidate =>
            candidate.usedBy
              .filter(usage =>
                usage.contexts.some(
                  context =>
                    context.via !== 'term' && readerIds(context.token).includes(candidate.id)
                )
              )
              .map(usage => usage.slug)
          )
        );
        if (familySlugs.size)
          return entry.usedBy
            .filter(usage => familySlugs.has(usage.slug))
            .map(usage => ({
              ...usage,
              contexts: usage.contexts.filter(
                context => context.via !== 'term' && readerIds(context.token).includes(entry.id)
              )
            }))
            .filter(usage => usage.contexts.length);
      }
      if (!structured) return matches;
      // A familiar form with different argument names still has a useful reader.
      // Keep evidence from that same notation family; never borrow prose substrings.
      return entry.usedBy
        .map(usage => ({
          ...usage,
          contexts: usage.contexts.filter(
            context => context.via !== 'term' && readerIds(context.token).includes(entry.id)
          )
        }))
        .filter(usage => usage.contexts.length);
    }
    function relatedMarkup(entry) {
      const related = (entry.relatedIds || []).map(get).filter(Boolean);
      return related.length
        ? '<nav class="index-related" aria-label="Related definitions"><h3>Related definitions</h3><ul>' +
            related
              .map(
                item =>
                  '<li><a href="#index/' +
                  encodeURIComponent(item.id) +
                  '">' +
                  esc(item.title) +
                  ' <span aria-hidden="true">↗</span></a></li>'
              )
              .join('') +
            '</ul></nav>'
        : '';
    }
    const ENTRY_PAGE = 60,
      USE_PAGE = 12,
      SYMBOL_PAGE = 48;
    const pageAt = (length, page, size) =>
      Math.max(
        0,
        Math.min(Math.max(0, Math.ceil(length / size) - 1), Math.floor(Number(page) || 0))
      );
    function pageControls(kind, page, length, size, label, group = '') {
      if (length <= size) return '';
      const at = pageAt(length, page, size),
        first = at * size + 1,
        last = Math.min(length, (at + 1) * size);
      const attribute =
        kind === 'symbol'
          ? 'data-index-symbol-page'
          : kind === 'uses'
            ? 'data-index-use-page'
            : 'data-index-entry-page';
      const extra = group ? ' data-index-symbol-category="' + esc(group) + '"' : '';
      return (
        '<div class="index-pagination" role="group" aria-label="' +
        esc(label) +
        ' pages"><button type="button" ' +
        attribute +
        '="' +
        (at - 1) +
        '"' +
        extra +
        (at === 0 ? ' disabled' : '') +
        ' aria-label="Previous ' +
        esc(label.toLowerCase()) +
        ' page">← Previous</button><span>' +
        first +
        '–' +
        last +
        ' of ' +
        length +
        '</span><button type="button" ' +
        attribute +
        '="' +
        (at + 1) +
        '"' +
        extra +
        (last === length ? ' disabled' : '') +
        ' aria-label="Next ' +
        esc(label.toLowerCase()) +
        ' page">Next →</button></div>'
      );
    }
    const contextMarkup = context =>
      '<p><code>' + esc(context.token) + '</code> ' + esc(context.meaning) + '</p>';
    function usageMarkup(usage) {
      const contexts = usage.contexts.filter(localUse);
      return (
        '<li><a href="' +
        esc(usage.href) +
        '">' +
        esc(usage.title) +
        ' <span aria-hidden="true">↗</span></a>' +
        contexts.slice(0, 2).map(contextMarkup).join('') +
        (contexts.length > 2
          ? '<details class="index-usage-contexts" data-index-use-context="' +
            esc(usage.slug) +
            '"><summary>More notation in this card (' +
            (contexts.length - 2) +
            ')</summary><div data-index-use-context-body></div></details>'
          : '') +
        (!contexts.length
          ? '<p>' +
            esc(usage.contexts[0].location) +
            ' · ' +
            esc(
              usage.contexts[0].via === 'formula'
                ? 'Used in the displayed mathematics.'
                : 'Named in this card’s explanation.'
            ) +
            '</p>'
          : '') +
        '</li>'
      );
    }
    function detail(entry, query = '', requestedPage = 0, unavailableId = null) {
      if (unavailableId)
        return (
          '<div class="index-empty" data-index-unavailable><h2>This definition link is unavailable.</h2><p>The requested link <code>' +
          esc(unavailableId) +
          '</code> does not identify a readable definition in this edition. Search by a word or symbol, or choose an entry from the list.</p><button type="button" class="button secondary" data-index-clear>Browse available definitions</button></div>'
        );
      const exactLetter = notationQuery(query) ? query.trim() : null,
        uses = entry ? usesFor(entry, query) : [],
        page = pageAt(uses.length, requestedPage, USE_PAGE);
      if (!entry)
        return '<div class="index-empty"><h2>No matching entry yet.</h2><p>Try a symbol, its spoken name, or a shorter term. Clear the search to browse the growing index.</p><button type="button" class="button secondary" data-index-clear>Clear search</button></div>';
      return (
        '<article class="index-definition" aria-label="Definition"><div class="index-definition-head"><p class="eyebrow">' +
        esc(labelCategory(entry.category)) +
        '</p><button type="button" data-index-results>← Results</button></div><h2>' +
        esc(entry.title) +
        '</h2>' +
        (entry.symbols.length
          ? '<div class="index-definition-symbols">' +
            entry.symbols.map(symbol => '<span>' + displayNotation(symbol) + '</span>').join('') +
            '</div>'
          : '') +
        '<p class="index-read-as"><strong>Read as</strong> ' +
        esc(entry.readAs) +
        '</p><p class="index-definition-text">' +
        esc(entry.definition) +
        '</p><div class="index-example"><span>Try reading this</span><p>' +
        displayNotation(entry.example) +
        '</p></div><h3 data-index-uses-heading tabindex="-1">Cards that use this <span>' +
        uses.length +
        '</span></h3>' +
        (uses.length
          ? '<ul class="index-used-by">' +
            uses
              .slice(page * USE_PAGE, (page + 1) * USE_PAGE)
              .map(usageMarkup)
              .join('') +
            '</ul>' +
            pageControls('uses', page, uses.length, USE_PAGE, 'Card uses')
          : '<p class="index-no-use">' +
            (exactLetter
              ? 'No identified uses of ' + esc(exactLetter) + ' in the current cards yet.'
              : 'This entry is background reference; it has no identified use in the current cards yet.') +
            '</p>') +
        relatedMarkup(entry) +
        '<details class="index-sources"><summary>Definition sources</summary><ul>' +
        entry.sources
          .map(
            source =>
              '<li><a href="' +
              esc(source.url) +
              '" target="_blank" rel="noopener noreferrer">' +
              esc(source.title) +
              ' ↗</a></li>'
          )
          .join('') +
        '</ul><p>Definitions are editorial learning aids. Card-specific meanings retain each draft card’s stated setting.</p></details><p class="fine">A symbol gets its precise meaning from its context. Check the card’s conditions, units and definitions.</p></article>'
      );
    }
    function listMarkup(matches, selected, query = '') {
      const chosen = matches.findIndex(entry => entry.id === selected),
        page = pageAt(matches.length, Math.floor(Math.max(0, chosen) / ENTRY_PAGE), ENTRY_PAGE),
        visible = matches.slice(page * ENTRY_PAGE, (page + 1) * ENTRY_PAGE),
        focusId = chosen >= 0 ? selected : visible[0]?.id;
      return matches.length
        ? visible
            .map(
              entry =>
                '<button type="button" class="index-entry' +
                (entry.id === selected ? ' is-selected' : '') +
                '" data-index-entry="' +
                esc(entry.id) +
                '" tabindex="' +
                (entry.id === focusId ? '0' : '-1') +
                '" aria-pressed="' +
                (entry.id === selected) +
                '"><span class="index-entry-symbol" aria-hidden="true">' +
                esc(entry.symbols[0] || 'Aa') +
                '</span><span><strong>' +
                esc(entry.title) +
                '</strong><small>' +
                esc(labelCategory(entry.category)) +
                '</small></span><span class="index-entry-count">' +
                usesFor(entry, query).length +
                '</span></button>'
            )
            .join('') + pageControls('entries', page, matches.length, ENTRY_PAGE, 'Definitions')
        : '<p class="index-list-empty">No entries match this search.</p>';
    }
    function symbolGroupBody(group, query, requestedPage) {
      const page = pageAt(group.forms.length, requestedPage, SYMBOL_PAGE),
        forms = group.forms.slice(page * SYMBOL_PAGE, (page + 1) * SYMBOL_PAGE),
        chosen = forms.find(form => form.symbol === query)?.symbol || forms[0]?.symbol;
      return (
        '<div class="index-symbol-grid" role="toolbar" aria-label="' +
        esc(group.title) +
        ' symbols" data-index-symbol-category="' +
        esc(group.id) +
        '">' +
        forms
          .map(
            form =>
              '<button type="button" data-index-symbol="' +
              esc(form.symbol) +
              '" tabindex="' +
              (form.symbol === chosen ? '0' : '-1') +
              '" aria-pressed="' +
              (query === form.symbol) +
              '" aria-label="Look up ' +
              esc(form.symbol) +
              ': ' +
              esc(form.titles.join('; ')) +
              '" title="' +
              esc(form.titles.join(' · ')) +
              '"><span>' +
              displayNotation(form.symbol) +
              '</span>' +
              (form.entryIds.length > 1
                ? '<small aria-hidden="true">' + form.entryIds.length + '</small>'
                : '') +
              '</button>'
          )
          .join('') +
        '</div>' +
        pageControls(
          'symbol',
          page,
          group.forms.length,
          SYMBOL_PAGE,
          group.title + ' symbols',
          group.id
        )
      );
    }
    function symbolGroupsMarkup() {
      return symbolCatalog()
        .groups.map(
          group =>
            '<details class="index-symbol-group" data-index-symbol-group="' +
            esc(group.id) +
            '"><summary><span>' +
            esc(group.title) +
            '</span><small>' +
            group.forms.length +
            ' forms</small></summary><div data-index-symbol-body></div></details>'
        )
        .join('');
    }
    function symbolMarkup() {
      const catalog = symbolCatalog();
      return (
        '<details class="index-symbol-catalog" data-index-symbols><summary><span class="index-symbol-title">All symbols &amp; notation</span><span class="index-symbol-total">' +
        catalog.forms.length +
        ' forms · ' +
        catalog.meanings +
        ' meanings</span><span class="index-symbol-preview" aria-hidden="true">' +
        catalog.forms
          .slice(0, 6)
          .map(form => esc(form.symbol))
          .join(' ') +
        '</span></summary><p class="index-symbol-help">Every symbol and notation form is available here, grouped by meaning. Open a group to browse its pages. Within a group, use ←/→ or Home/End to reach any symbol. Escape closes this list.</p><div class="index-symbol-groups" data-index-symbol-container></div></details>'
      );
    }
    const browseModes = { all: 'All entries', symbols: 'Symbols & notation', az: 'A–Z' };
    function filterSummary(state) {
      const field = state.category === 'all' ? 'All fields' : labelCategory(state.category);
      return field + ' · ' + browseModes[state.mode] + (state.letter ? ' · ' + state.letter : '');
    }
    function markup(options = {}) {
      const state = normalize(options),
        matches = search(state.query, state),
        browse = options.browse || !options.entryId,
        id = 'math-index-' + String(options.id || 'page').replace(/[^A-Za-z0-9_-]/g, '-');
      return (
        '<section class="math-index" data-index-view="' +
        (browse && state.entryId ? 'results' : 'definition') +
        '"><header class="index-heading"><div><p class="eyebrow">A reference you can follow</p><h1><span>Look up the language.</span><span>Index</span></h1><p>From <strong>+</strong> to <strong>δ</strong>: read a symbol, learn a term, and open the cards that use it.</p></div><a href="#atlas">Explore the map ↗</a></header><div class="index-search-controls"><label for="' +
        id +
        '-query">Search definitions<input id="' +
        id +
        '-query" data-index-search type="search" value="' +
        esc(state.query) +
        '" maxlength="240" placeholder="Try +, delta, δ, coefficient, projection…" autocomplete="off"></label>' +
        '<button type="button" data-index-filters aria-expanded="false" aria-controls="' +
        id +
        '-filters" aria-label="Filters" aria-describedby="' +
        id +
        '-summary"><span id="' +
        id +
        '-summary" data-index-summary>' +
        esc(filterSummary(state)) +
        '</span><strong>Filters</strong></button><div class="index-filter-options" data-index-options id="' +
        id +
        '-filters"><label for="' +
        id +
        '-category">Field<select id="' +
        id +
        '-category" data-index-category aria-label="Filter definitions by field"><option value="all">All fields</option>' +
        categoryList
          .map(
            category =>
              '<option value="' +
              category.id +
              '"' +
              (category.id === state.category ? ' selected' : '') +
              '>' +
              esc(category.title) +
              ' (' +
              category.count +
              ')</option>'
          )
          .join('') +
        '</select></label><div class="index-browse" role="group" aria-label="Browse definitions">' +
        Object.entries(browseModes)
          .map(
            ([mode, title]) =>
              '<button type="button" data-index-mode="' +
              mode +
              '" aria-pressed="' +
              (mode === state.mode) +
              '">' +
              esc(title) +
              '</button>'
          )
          .join('') +
        '<span>' +
        entries.length +
        ' entries · a growing reference for this collection</span></div>' +
        '<div class="index-letters" role="toolbar" aria-label="Browse definitions by first letter" data-index-letters' +
        (state.mode !== 'az' ? ' hidden' : '') +
        '>' +
        ['', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
          .map(
            letter =>
              '<button type="button" data-index-letter="' +
              letter +
              '" tabindex="' +
              (state.letter === letter ? '0' : '-1') +
              '" aria-pressed="' +
              (state.letter === letter) +
              '">' +
              (letter || 'All') +
              '</button>'
          )
          .join('') +
        '</div><p class="index-keyboard-help" id="' +
        id +
        '-keys">In the definition list, use ↑/↓ or Home/End to browse all results. Press Enter to open a definition. Letter and symbol groups use ←/→.</p></div></div>' +
        symbolMarkup() +
        '<p class="index-result-status" data-index-status role="status" aria-live="polite" aria-atomic="true">' +
        matches.length +
        ' matching entries</p><div class="index-layout"><nav class="index-entry-list" data-index-list aria-label="Definition entries" aria-describedby="' +
        id +
        '-keys">' +
        listMarkup(matches, state.entryId, state.query) +
        '</nav><div class="index-detail" data-index-detail tabindex="-1" role="region" aria-label="' +
        esc(
          get(state.entryId)?.title
            ? get(state.entryId).title + ' definition'
            : state.unavailableId
              ? 'Unavailable definition link'
              : 'No matching definition'
        ) +
        '">' +
        detail(get(state.entryId), state.query, 0, state.unavailableId) +
        '</div></div></section>'
      );
    }
    function mount(host, options = {}) {
      if (!host || typeof host.addEventListener !== 'function')
        throw new TypeError('Index mount needs a host element.');
      let state = normalize(options),
        destroyed = false;
      const usePages = new Map(),
        symbolPages = new Map();
      let symbolsBuilt = false,
        listPosition = null;
      host.innerHTML = markup({ ...options, id: 'mount-' + ++nextMount });
      const compact = host.ownerDocument?.defaultView?.matchMedia?.('(max-width: 680px)'),
        view = host.querySelector('[data-index-view]'),
        filters = host.querySelector('[data-index-filters]'),
        filterOptions = host.querySelector('[data-index-options]'),
        summary = host.querySelector('[data-index-summary]'),
        query = host.querySelector('[data-index-search]'),
        category = host.querySelector('[data-index-category]'),
        list = host.querySelector('[data-index-list]'),
        content = host.querySelector('[data-index-detail]'),
        status = host.querySelector('[data-index-status]'),
        letters = host.querySelector('[data-index-letters]'),
        symbols = host.querySelector('[data-index-symbols]');
      function renderSymbolGroup(element, page, force = false) {
        const group = symbolCatalog().groups.find(
            group => group.id === element?.getAttribute('data-index-symbol-group')
          ),
          body = element?.querySelector('[data-index-symbol-body]');
        if (!group || !body || (!force && body.getAttribute('data-index-symbol-ready') === 'true'))
          return;
        const chosen = group.forms.findIndex(form => form.symbol === state.query),
          at = pageAt(
            group.forms.length,
            page ?? symbolPages.get(group.id) ?? Math.floor(Math.max(0, chosen) / SYMBOL_PAGE),
            SYMBOL_PAGE
          );
        symbolPages.set(group.id, at);
        body.innerHTML = symbolGroupBody(group, state.query, at);
        body.setAttribute('data-index-symbol-ready', 'true');
      }
      function ensureSymbols() {
        const container = symbols?.querySelector('[data-index-symbol-container]');
        if (!container || symbolsBuilt) return;
        container.innerHTML = symbolGroupsMarkup();
        symbolsBuilt = true;
        const groups = Array.from(container.querySelectorAll('[data-index-symbol-group]')),
          catalog = symbolCatalog(),
          chosen =
            catalog.groups.find(group => group.forms.some(form => form.symbol === state.query)) ||
            catalog.groups[0],
          first = groups.find(
            group => group.getAttribute('data-index-symbol-group') === chosen?.id
          );
        if (first) {
          first.open = true;
          renderSymbolGroup(first);
        }
      }
      function toggle(event) {
        if (destroyed) return;
        if (event.target === symbols && symbols.open) ensureSymbols();
        else if (event.target?.hasAttribute?.('data-index-symbol-group') && event.target.open)
          renderSymbolGroup(event.target);
        else if (event.target?.hasAttribute?.('data-index-use-context') && event.target.open) {
          const body = event.target.querySelector('[data-index-use-context-body]');
          if (!body || body.getAttribute('data-index-context-ready') === 'true') return;
          const usage = usesFor(get(state.entryId), state.query).find(
            usage => usage.slug === event.target.getAttribute('data-index-use-context')
          );
          body.innerHTML = (usage?.contexts || [])
            .filter(localUse)
            .slice(2)
            .map(contextMarkup)
            .join('');
          body.setAttribute('data-index-context-ready', 'true');
        }
      }
      function paint(reason = 'entry') {
        if (destroyed) return;
        delete state.unavailableId;
        const matches = search(state.query, state);
        if (!matches.some(entry => entry.id === state.entryId))
          state.entryId = matches[0]?.id || null;
        listPosition = null;
        view?.setAttribute(
          'data-index-view',
          reason === 'symbol' || !matches.length ? 'definition' : 'results'
        );
        if (summary) summary.textContent = filterSummary(state);
        list.innerHTML = listMarkup(matches, state.entryId, state.query);
        list.scrollTop = 0;
        content.innerHTML = detail(get(state.entryId), state.query, usePages.get(state.entryId));
        content.setAttribute(
          'aria-label',
          get(state.entryId)?.title
            ? get(state.entryId).title + ' definition'
            : 'No matching definition'
        );
        status.textContent =
          matches.length + ' matching entries' + (state.query ? ' for “' + state.query + '”' : '');
        query.value = state.query;
        category.value = state.category;
        letters.hidden = state.mode !== 'az';
        host
          .querySelectorAll('[data-index-mode]')
          .forEach(button =>
            button.setAttribute(
              'aria-pressed',
              String(button.getAttribute('data-index-mode') === state.mode)
            )
          );
        host.querySelectorAll('[data-index-letter]').forEach(button => {
          button.setAttribute(
            'aria-pressed',
            String(button.getAttribute('data-index-letter') === state.letter)
          );
          button.tabIndex = button.getAttribute('data-index-letter') === state.letter ? 0 : -1;
        });
        host
          .querySelectorAll('[data-index-symbol]')
          .forEach(button =>
            button.setAttribute(
              'aria-pressed',
              String(button.getAttribute('data-index-symbol') === state.query)
            )
          );
        host.querySelectorAll('.index-symbol-grid').forEach(group => {
          const buttons = Array.from(group.querySelectorAll?.('[data-index-symbol]') || []),
            chosen = buttons.find(
              button => button.getAttribute('data-index-symbol') === state.query
            );
          if (chosen)
            buttons.forEach(button => {
              button.tabIndex = button === chosen ? 0 : -1;
            });
        });
        if (symbolsBuilt)
          host.querySelectorAll('[data-index-symbol-group]').forEach(element => {
            if (!element.open) return;
            const group = symbolCatalog().groups.find(
                group => group.id === element.getAttribute('data-index-symbol-group')
              ),
              chosen = group?.forms.findIndex(form => form.symbol === state.query) ?? -1;
            if (chosen >= 0 && Math.floor(chosen / SYMBOL_PAGE) !== symbolPages.get(group.id))
              renderSymbolGroup(element, Math.floor(chosen / SYMBOL_PAGE), true);
          });
        options.onNavigate?.({
          ...state,
          entryId: reason === 'search' ? null : state.entryId,
          reason
        });
      }
      function select(id, browse = false) {
        if (destroyed || !get(id)) return false;
        delete state.unavailableId;
        state.entryId = id;
        content.innerHTML = detail(get(id), state.query, usePages.get(id));
        content.setAttribute('aria-label', get(id).title + ' definition');
        list.innerHTML = listMarkup(search(state.query, state), id, state.query);
        view?.setAttribute('data-index-view', browse ? 'results' : 'definition');
        options.onNavigate?.({ ...state, reason: 'entry' });
        return true;
      }
      function focusResults() {
        view?.setAttribute('data-index-view', 'results');
        const selected =
          list.querySelector('[data-index-entry="' + state.entryId + '"]') ||
          list.querySelector('[data-index-entry]') ||
          query;
        // Opening a result replaces its button and hiding the list may reset its scroll.
        // For a direct link, let focus reveal the selected row on the correct page.
        if (listPosition === null) return selected.focus();
        list.scrollTop = listPosition;
        listPosition = null;
        selected.focus({ preventScroll: true });
        list.scrollIntoView?.({ block: 'nearest' });
      }
      function focusDefinition() {
        filters?.setAttribute('aria-expanded', 'false');
        if (symbols) symbols.open = false;
        content.focus?.({ preventScroll: true });
        content.scrollIntoView?.({ block: 'start', behavior: 'auto' });
      }
      function input(event) {
        if (event.target !== query) return;
        state.query = query.value.slice(0, 240);
        state.letter = '';
        state.entryId = null;
        paint('search');
      }
      function change(event) {
        if (event.target !== category) return;
        state.category = category.value;
        state.entryId = null;
        paint('filter');
      }
      function action(event) {
        const target = event.target?.closest?.(
          '[data-index-filters],[data-index-results],[data-index-entry],[data-index-mode],[data-index-query],[data-index-symbol],[data-index-letter],[data-index-clear],[data-index-entry-page],[data-index-use-page],[data-index-symbol-page]'
        );
        if (!target || !host.contains(target)) return;
        event.preventDefault();
        if (target === filters) {
          filters.setAttribute(
            'aria-expanded',
            String(filters.getAttribute('aria-expanded') !== 'true')
          );
        } else if (target.hasAttribute('data-index-results')) {
          focusResults();
        } else if (target.hasAttribute('data-index-entry-page')) {
          const matches = search(state.query, state),
            page = pageAt(matches.length, target.getAttribute('data-index-entry-page'), ENTRY_PAGE);
          if (matches[page * ENTRY_PAGE]) {
            select(matches[page * ENTRY_PAGE].id, true);
            list.querySelector('[data-index-entry="' + state.entryId + '"]')?.focus();
          }
        } else if (target.hasAttribute('data-index-use-page')) {
          const uses = usesFor(get(state.entryId), state.query);
          usePages.set(
            state.entryId,
            pageAt(uses.length, target.getAttribute('data-index-use-page'), USE_PAGE)
          );
          content.innerHTML = detail(get(state.entryId), state.query, usePages.get(state.entryId));
          const heading = content.querySelector('[data-index-uses-heading]');
          heading?.focus({ preventScroll: true });
          heading?.scrollIntoView?.({ block: 'start' });
        } else if (target.hasAttribute('data-index-symbol-page')) {
          const element = Array.from(host.querySelectorAll('[data-index-symbol-group]')).find(
            element =>
              element.getAttribute('data-index-symbol-group') ===
              target.getAttribute('data-index-symbol-category')
          );
          renderSymbolGroup(element, target.getAttribute('data-index-symbol-page'), true);
          const buttons = Array.from(element?.querySelectorAll('[data-index-symbol]') || []);
          buttons.forEach((button, index) => {
            button.tabIndex = index === 0 ? 0 : -1;
          });
          buttons[0]?.focus();
        } else if (target.hasAttribute('data-index-entry')) {
          const id = target.getAttribute('data-index-entry');
          const focused = event.detail === 0 || host.ownerDocument?.activeElement === target;
          if (compact?.matches) listPosition = list.scrollTop;
          select(id);
          if (compact?.matches) focusDefinition();
          else if (focused) list.querySelector('[data-index-entry="' + id + '"]')?.focus();
        } else if (target.hasAttribute('data-index-mode')) {
          state.mode = target.getAttribute('data-index-mode');
          state.letter = '';
          state.entryId = null;
          paint('filter');
        } else if (target.hasAttribute('data-index-letter')) {
          state.letter = target.getAttribute('data-index-letter');
          state.entryId = null;
          paint('filter');
        } else if (target.hasAttribute('data-index-symbol')) {
          state.query = target.getAttribute('data-index-symbol');
          state.category = 'all';
          state.mode = 'all';
          state.letter = '';
          const matches = search(state.query, state),
            form = symbolCatalog().forms.find(form => form.symbol === state.query);
          state.entryId = form?.entryIds.find(id => matches.some(entry => entry.id === id)) || null;
          paint('symbol');
          focusDefinition();
        } else {
          state.query = target.hasAttribute('data-index-clear')
            ? ''
            : target.getAttribute('data-index-query');
          state.category = 'all';
          state.letter = '';
          state.entryId = null;
          paint('search');
          query.focus();
        }
      }
      const keydown = event => {
        if (
          event.defaultPrevented ||
          event.isComposing ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey
        )
          return;
        if (
          event.key === 'Escape' &&
          compact?.matches &&
          filters.getAttribute('aria-expanded') === 'true' &&
          (event.target === filters || filterOptions.contains(event.target))
        ) {
          event.preventDefault();
          filters.setAttribute('aria-expanded', 'false');
          filters.focus();
          return;
        }
        if (event.target === query && event.key === 'Escape') {
          event.preventDefault();
          state.query = '';
          state.letter = '';
          state.entryId = null;
          paint('search');
          return;
        }
        if (event.target === query && event.key === 'Enter' && state.entryId) {
          event.preventDefault();
          focusResults();
          return;
        }
        if (event.target === query && event.key === 'Enter' && state.unavailableId) {
          event.preventDefault();
          paint('search');
          if (state.entryId)
            list.querySelector('[data-index-entry="' + state.entryId + '"]')?.focus();
          return;
        }
        if (event.key === 'Escape' && symbols?.open && symbols.contains?.(event.target)) {
          event.preventDefault();
          symbols.open = false;
          symbols.querySelector('summary')?.focus();
          return;
        }
        const target = event.target?.closest?.(
          '[data-index-entry],[data-index-symbol],[data-index-letter]'
        );
        if (!target || !host.contains(target)) return;
        if (target.hasAttribute('data-index-entry')) {
          const movement = { ArrowDown: 1, ArrowUp: -1, Home: -Infinity, End: Infinity }[event.key];
          if (movement === undefined) return;
          const matches = search(state.query, state),
            current = matches.findIndex(
              entry => entry.id === target.getAttribute('data-index-entry')
            );
          if (current < 0) return;
          event.preventDefault();
          const next = matches[Math.max(0, Math.min(matches.length - 1, current + movement))];
          if (next.id !== state.entryId) select(next.id, true);
          list.querySelector('[data-index-entry="' + next.id + '"]')?.focus();
        } else {
          const movement = { ArrowRight: 1, ArrowLeft: -1, Home: -Infinity, End: Infinity }[
            event.key
          ];
          if (movement === undefined) return;
          const group = target.hasAttribute('data-index-symbol')
            ? target.closest('.index-symbol-grid')
            : letters;
          const category = group?.getAttribute?.('data-index-symbol-category'),
            data = category ? symbolCatalog().groups.find(item => item.id === category) : null;
          if (data) {
            const current = data.forms.findIndex(
              form => form.symbol === target.getAttribute('data-index-symbol')
            );
            if (current < 0) return;
            event.preventDefault();
            const index = Math.max(0, Math.min(data.forms.length - 1, current + movement)),
              symbol = data.forms[index].symbol,
              element = target.closest('[data-index-symbol-group]');
            if (
              symbol !== target.getAttribute('data-index-symbol') &&
              Math.floor(index / SYMBOL_PAGE) !== symbolPages.get(category)
            )
              renderSymbolGroup(element, Math.floor(index / SYMBOL_PAGE), true);
            const buttons = Array.from(element?.querySelectorAll('[data-index-symbol]') || []),
              next = buttons.find(button => button.getAttribute('data-index-symbol') === symbol);
            if (next) {
              for (const button of buttons) button.tabIndex = button === next ? 0 : -1;
              next.focus();
            }
            return;
          }
          const buttons = Array.from(group?.querySelectorAll('button') || []),
            current = buttons.indexOf(target);
          if (current < 0) return;
          event.preventDefault();
          const next = buttons[Math.max(0, Math.min(buttons.length - 1, current + movement))];
          for (const button of buttons) button.tabIndex = button === next ? 0 : -1;
          next.focus();
        }
      };
      host.addEventListener('input', input);
      host.addEventListener('change', change);
      host.addEventListener('click', action);
      host.addEventListener('keydown', keydown);
      host.addEventListener('toggle', toggle, true);
      return Object.freeze({
        select,
        getState: () => ({ ...state }),
        destroy() {
          if (destroyed) return;
          destroyed = true;
          host.removeEventListener('input', input);
          host.removeEventListener('change', change);
          host.removeEventListener('click', action);
          host.removeEventListener('keydown', keydown);
          host.removeEventListener('toggle', toggle, true);
        }
      });
    }
    return Object.freeze({
      entries: freeze(entries),
      categories: freeze(categoryList),
      get,
      search,
      isNotation: notationQuery,
      forCard,
      symbolCatalog,
      markup,
      mount
    });
  }
  const create = input => hydrate(compile(input));
  return Object.freeze({ create, compile, hydrate });
});
