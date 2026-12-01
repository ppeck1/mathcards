/* Bounded discrete and strategic projections. The shared host owns time and input. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./model-registry.js') : root.AtlasModelRegistry,
    node ? require('./plot-view.js') : root.AtlasPlotView
  );
  if (node) module.exports = api;
  root.AtlasRemainingStructuredGraphs = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Models, Providers, Plot) {
  'use strict';
  const ids = Object.freeze([
    'finite-state-machine',
    'quantifier-scope',
    'relation',
    'equivalence',
    'inference',
    'logical-connectives',
    'quantifier',
    'hamming-code',
    'sponge-duel',
    'mixed-strategies',
    'repeated-games'
  ]);
  const has = id => typeof id === 'string' && ids.includes(id);
  const colors = ['gold', 'cyan', 'violet'];
  const caseLabel = 'Assignment: 0=FF, 1=FT, 2=TF, 3=TT';
  const truthAxis = () => ({
    label: 'Truth code: False=0, True=1',
    min: 0,
    max: 1,
    unit: 'truth-value',
    ticks: [
      { value: 0, label: 'False' },
      { value: 1, label: 'True' }
    ]
  });
  const assignmentAxis = () => ({
    key: '',
    label: caseLabel,
    min: 0,
    max: 3,
    step: 1,
    unit: 'truth-assignment',
    ticks: [
      { value: 0, label: 'FF' },
      { value: 1, label: 'FT' },
      { value: 2, label: 'TF' },
      { value: 3, label: 'TT' }
    ]
  });
  const axis = (key, label, min, max, unit, step = 0.01) => ({
    key,
    label,
    min,
    max,
    unit,
    step,
    ...(step === 1 ? { ticks: [min, Math.round((min + max) / 2), max] } : {})
  });
  const assignment = result => result.pTruth * 2 + result.qTruth;

  // Pins and shared snapshots must be complete ordinary records. A partial or
  // malformed saved state must never turn silently into a second default state.
  function snapshot(id, parameters) {
    if (!parameters || typeof parameters !== 'object' || Array.isArray(parameters)) return null;
    try {
      const fields = Object.keys(Models.defaults(id));
      const descriptors = Object.getOwnPropertyDescriptors(parameters);
      if (
        Reflect.ownKeys(descriptors).length !== fields.length ||
        fields.some(
          key =>
            !Object.hasOwn(descriptors, key) ||
            !descriptors[key].enumerable ||
            !Object.hasOwn(descriptors[key], 'value')
        )
      )
        return null;
      const checked = Models.validateParams(id, parameters);
      return checked.valid ? Models.evaluate(id, checked.parameters) : null;
    } catch (_) {
      return null;
    }
  }
  function probes(id, parameters, key, min, max, step, valueKey, anchors = []) {
    const xs = Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => min + i * step);
    xs.push(...anchors, parameters[key]);
    return [...new Set(xs)]
      .filter(x => Number.isFinite(x) && x >= min && x <= max)
      .sort((a, b) => a - b)
      .map(x => {
        const r = Models.evaluate(id, { ...parameters, [key]: x });
        return { x, y: r.valid && Number.isFinite(r[valueKey]) ? r[valueKey] : null };
      });
  }
  function series(id, label, quantity, points, index = 0, dots = true) {
    return { id, label, quantity, points, color: colors[index % colors.length], dots };
  }
  function current(label, x, y, quantity, draggable = false, index = 0) {
    return { label, x, y, quantity, draggable, color: colors[index % colors.length] };
  }
  function truthPairs(id, p, r, definitions, x, notes) {
    const selected = definitions[0];
    return {
      x,
      y: truthAxis(),
      series: definitions.map(([key, label], i) =>
        series(
          key,
          label,
          key + (i ? '' : ' output'),
          probes(id, p, x.key, x.min, x.max, 0.5, key, [2, 3, 7, 12]),
          i
        )
      ),
      current: definitions.map(([key, label], i) =>
        current(label, p[x.key], r[key], x.key + ' ' + key + (i ? '' : ' output'), !i, i)
      ),
      description: selected[1] + ' and its companion statement, against the actual requirement.',
      notes: [
        'Only False=0 and True=1 are possible. Dots are sampled requirements, including exact cut values and the current requirement; no line interpolates truth between them.',
        ...notes
      ]
    };
  }
  function projection(id, p, r) {
    if (id === 'finite-state-machine')
      return {
        x: axis('steps', 'Symbols already read k', 0, 8, 'symbols', 1),
        y: {
          label: 'Parity state: Even=0, Odd=1',
          min: 0,
          max: 1,
          unit: 'parity-state-code',
          ticks: [
            { value: 0, label: 'Even' },
            { value: 1, label: 'Odd' }
          ]
        },
        series: [
          series(
            'state',
            'State after each read prefix',
            'stateCode output',
            r.trace.map(row => ({ x: row.steps, y: row.stateCode }))
          )
        ],
        current: [current('Current state', p.steps, r.stateCode, 'steps stateCode output')],
        description:
          'The exact parity state after each prefix already read. The selected input word is held fixed.',
        notes: [
          'Dots stop at the current reading position; unread states are not revealed. Even=0 and Odd=1 are category codes, not amounts or probabilities. No line invents half-states.',
          'Even is accepting, but whole-word acceptance is decided only after all eight symbols. Use Symbols read to reveal the next prefix.'
        ]
      };
    if (id === 'quantifier-scope') {
      const all = ['allSomeTruth', 'Every desk has some station ∀∃'];
      const some = ['someAllTruth', 'One station serves every desk ∃∀'];
      return truthPairs(
        id,
        p,
        r,
        p.order === 'all-some' ? [all, some] : [some, all],
        axis('reach', 'Cable reach h', 0, 12, 'm'),
        [
          'The ∀∃ statement first becomes true at h=3 m inclusive; ∃∀ first becomes true at h=7 m inclusive. The free desk probe does not alter either bound formula.'
        ]
      );
    }
    if (id === 'relation')
      return {
        x: axis('threshold', 'Required combined length h', 0, 26, 'cm'),
        y: { label: 'Qualifying ordered pairs', min: 0, max: 36, unit: 'ordered-pairs' },
        series: [
          series(
            'pairs',
            'Pairs with x+y ≥ h',
            'pairCount output',
            probes(id, p, 'threshold', 0, 26, 1, 'pairCount')
          )
        ],
        current: [
          current(
            'Current qualifying pair count',
            p.threshold,
            r.pairCount,
            'threshold pairCount output',
            true
          )
        ],
        description:
          'Count the 36 ordered choices meeting x+y ≥ h as the actual requirement h changes.',
        notes: [
          'Dots show whole-centimetre requirements and the current exact requirement. Counts change just above the even totals 4 through 24; equality still qualifies. Dots are never joined across a jump.',
          'The two supplies are independent lists of lengths, so (x,y) and (y,x) are distinct choices. These counts are not probabilities.'
        ]
      };
    if (['equivalence', 'inference', 'logical-connectives'].includes(id)) {
      const rows = r.truthTable;
      const selected = assignment(r);
      const definitions =
        id === 'equivalence'
          ? [
              ['leftTruth', 'Left: ' + r.leftFormula],
              ['rightTruth', 'Right: ' + r.rightFormula]
            ]
          : id === 'inference'
            ? [
                ['conclusionTruth', 'Conclusion: ' + r.conclusionFormula],
                ['premisesHold', 'All premises true'],
                ['counterexample', 'Premises true, conclusion false']
              ]
            : [['output', 'Selected connective: ' + p.operation]];
      const value = (row, key) => row[key];
      return {
        x: assignmentAxis(),
        y: truthAxis(),
        series: definitions.map(([key, label], index) =>
          series(
            key,
            label,
            key + (index ? '' : ' output'),
            rows.map((row, x) => ({ x, y: value(row, key) })),
            index
          )
        ),
        current: definitions.map(([key, label], index) =>
          current(
            label,
            selected,
            r[key],
            key + (index ? '' : ' output') + ' length width',
            false,
            index
          )
        ),
        description:
          'The complete four assignments of P and Q, with the actual measured panel selecting one assignment.',
        notes: [
          caseLabel +
            '. P means length ≥6 cm; Q means width ≥4 cm. Assignment numbers identify cases, not a continuous measurement. No line connects different Boolean assignments.',
          id === 'equivalence'
            ? 'Equivalence requires the two formulas to match on every one of these four assignments. Matching only the selected panel is insufficient.'
            : id === 'inference'
              ? 'An argument is valid only when no assignment has all premises true and its conclusion false. A true current conclusion alone is insufficient.'
              : 'This is the classical truth table of the selected connective. Inclusive OR includes the both-true case; material implication is not a claim of causation.'
        ]
      };
    }
    if (id === 'quantifier') {
      const all = ['allTruth', 'Every strip ∀'];
      const some = ['someTruth', 'At least one strip ∃'];
      return truthPairs(
        id,
        p,
        r,
        p.mode === 'all' ? [all, some] : [some, all],
        axis('threshold', 'Required strip length h', 0, 14, 'cm'),
        [
          'Every is true through h=2 cm inclusive. At least one is true through h=12 cm inclusive. The domain is exactly the six declared strips; this is not a statement about an infinite set.'
        ]
      );
    }
    if (id === 'hamming-code')
      return {
        x: axis('flippedBit', 'Flipped position j (0 means none)', 0, 7, 'position', 1),
        y: {
          label: 'Syndrome address (0 means no failure)',
          min: 0,
          max: 7,
          unit: 'syndrome-address',
          ticks: [0, 4, 7]
        },
        series: [
          series(
            'syndrome',
            'Address from the failed parity checks',
            'syndrome output',
            probes(id, p, 'flippedBit', 0, 7, 1, 'syndrome')
          )
        ],
        current: [
          current(
            'Current syndrome address',
            p.flippedBit,
            r.syndrome,
            'flippedBit syndrome output'
          )
        ],
        description:
          'For each whole flipped position, the parity-check syndrome names that position. The selected four-bit data word is held fixed.',
        notes: [
          'Dots are discrete addresses, not a continuous signal. Zero means no flip; positions 1 through 7 are single-bit errors. No line invents a fractional bit position.',
          'This construction corrects the declared zero-or-one-bit error only. The data-word choice changes encoded bits, while the single-error address relationship is unchanged.'
        ]
      };
    if (id === 'sponge-duel') {
      const rows = r.decisionTable[r.turn];
      const aProbability = value => (value == null ? null : r.turn === 'a' ? value : 1 - value);
      const actor = r.turn.toUpperCase();
      return {
        x: axis('', 'Decision separation d (whole steps)', 0, 12, 'boardSteps', 1),
        y: { label: 'A win probability', min: 0, max: 1, unit: '1' },
        series: [
          ['throwValue', actor + ' throws now'],
          ['stepValue', actor + ' steps, then best play'],
          ['moveValue', actor + ' chooses a best action']
        ].map(([key, label], index) =>
          series(
            key,
            label + ': P(A wins)',
            key,
            rows.map(row => ({ x: row.gap, y: aProbability(row[key]) })),
            index
          )
        ),
        current: [
          current(
            'Current or last decision: P(A wins)',
            r.gap,
            r.output,
            'gap output aWin moveValue'
          )
        ],
        description:
          'Alternative decisions if player ' +
          actor +
          ' moves at each whole separation. All three series use A’s win probability, including when B moves: P(A wins)=1−P(B wins).',
        notes: [
          'Throw and step are separate choices, not shares of one total. A chooses the larger A-win chance; B chooses the smaller A-win chance. Contact has no step alternative.',
          'Dots are backward-induction decision states, not a replay path. The pinned or other module may have a different mover; each series names its mover. A seeded trial outcome does not replace these best-play probabilities.'
        ]
      };
    }
    if (id === 'mixed-strategies')
      return {
        x: axis('q', 'B chooses Left: probability q', 0, 1, '1'),
        y: { label: 'A expected training points', min: 0, max: 4, unit: 'payoffPoints' },
        series: [
          series(
            'aLeft',
            'A always Left',
            'aLeft',
            [
              { x: 0, y: p.left },
              { x: 1, y: 0 }
            ],
            1,
            false
          ),
          series(
            'aRight',
            'A always Right',
            'aRight',
            [
              { x: 0, y: 0 },
              { x: 1, y: p.right }
            ],
            2,
            false
          ),
          series(
            'output',
            'A current mixture',
            'output expectedA',
            [
              { x: 0, y: p.p * p.left },
              { x: 1, y: (1 - p.p) * p.right }
            ],
            0,
            false
          )
        ],
        current: [
          current(
            'A expected score for these mixtures',
            p.q,
            r.output,
            'q p output expectedA',
            true
          )
        ],
        description:
          'A’s expected points against every possible B mixture, while A’s current mixture and the two rewards stay fixed.',
        notes: [
          'The straight lines are exact affine expectations, not sampled trial scores. A always Left earns left·(1−q); A always Right earns right·q; the current mixture weights those alternatives by p and 1−p.',
          'The pure-choice lines cross at q=left/(left+right). A current mixture point alone is not evidence of a Nash equilibrium. B receives the negative of A’s points in this zero-sum model.'
        ]
      };
    return {
      x: axis('rounds', 'Observed round (future moves hidden)', 1, 24, 'rounds', 1),
      y: { label: 'Discounted cumulative points', min: 0, max: 80, unit: 'payoffPoints' },
      series: [
        series(
          'totalA',
          'A cumulative points',
          'output discountedA',
          r.history.map(row => ({ x: row.round, y: row.totalA }))
        ),
        series(
          'totalB',
          'B cumulative points',
          'discountedB',
          r.history.map(row => ({ x: row.round, y: row.totalB })),
          1
        )
      ],
      current: [
        current('A cumulative points now', p.rounds, r.discountedA, 'rounds output discountedA'),
        current('B cumulative points now', p.rounds, r.discountedB, 'rounds discountedB', false, 1)
      ],
      description:
        'Both players’ actual discounted cumulative scores, for the revealed whole-round prefix only.',
      notes: [
        'Dots are exact completed rounds; no line invents intermediate moves. Future rounds stay hidden. Each round uses the earlier action history and the declared deliberate flip of A’s action.',
        'Weight for round t is δ^(t−1). The fixed 0–80 scale covers all declared 24-round cases at δ≤0.95, since each payoff is at most 5 points. Observing a prefix does not announce a final round or establish equilibrium.'
      ]
    };
  }
  function describe(id, parameters, options = {}) {
    if (!has(id)) throw new RangeError('No structured graph for module: ' + id);
    const result = Models.evaluate(id, parameters),
      meta = Providers.specs(id);
    if (!result.valid)
      return {
        valid: false,
        title: meta.title + ' · graph',
        description: 'Choose supported parameters to read this graph.',
        errors: result.errors
      };
    const selected = projection(id, result.parameters, result);
    const pin = snapshot(id, options.baseline);
    const pinned = pin?.valid ? projection(id, pin.parameters, pin) : null;
    if (pinned) {
      selected.series.push(
        ...pinned.series.map(item => ({
          ...item,
          id: 'pinned-' + item.id,
          label: 'Pinned ' + item.label,
          color: 'orange',
          dashed: true
        }))
      );
      selected.current.push(
        ...pinned.current.map(item => ({
          ...item,
          label: 'Pinned ' + item.label,
          color: 'orange',
          draggable: false
        }))
      );
      selected.notes.push('Orange series and markers retain the complete pinned parameter set.');
    }
    // Every vertical range is a declared fixed bound for the full supported
    // domain, not a current-state fit. All peer/pin orders therefore use the
    // same projection without evaluating, storing or defaulting peer records.
    return { ...selected, valid: true, title: meta.title + ' · graph' };
  }
  function render(id, parameters, options = {}) {
    const spec = describe(id, parameters, options);
    return Plot.render(spec, options);
  }
  return Object.freeze({ has, describe, render });
});
