/* Two bounded strategy experiments. Models own mathematics; the host owns time. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(() => (node ? require('./strategy-visuals.js') : root.AtlasStrategyVisuals));
  if (node) module.exports = api;
  root.AtlasStrategicGames = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (getVisuals) {
  'use strict';
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const ids = ['mixed-strategies', 'repeated-games'];
  const strategies = [
    { value: 'cooperate', label: 'Always cooperate' },
    { value: 'defect', label: 'Always defect' },
    { value: 'tit-for-tat', label: 'Tit for tat' },
    { value: 'grim-trigger', label: 'Grim: opponent trigger' }
  ];
  const fields = freeze({
    'mixed-strategies': [
      {
        key: 'p',
        label: 'A chooses left',
        value: 0.65,
        min: 0,
        max: 1,
        step: 0.01,
        unit: 'probability'
      },
      {
        key: 'q',
        label: 'B chooses left',
        value: 0.35,
        min: 0,
        max: 1,
        step: 0.01,
        unit: 'probability'
      },
      {
        key: 'left',
        label: 'Left-side reward',
        value: 2,
        min: 0.5,
        max: 4,
        step: 0.25,
        unit: 'points',
        group: 'Training rewards'
      },
      {
        key: 'right',
        label: 'Right-side reward',
        value: 1,
        min: 0.5,
        max: 4,
        step: 0.25,
        unit: 'points',
        group: 'Training rewards'
      }
    ],
    'repeated-games': [
      {
        key: 'strategyA',
        label: 'A’s response rule',
        value: 'tit-for-tat',
        type: 'select',
        options: strategies
      },
      {
        key: 'strategyB',
        label: 'B’s response rule',
        value: 'tit-for-tat',
        type: 'select',
        options: strategies
      },
      {
        key: 'rounds',
        label: 'Rounds observed',
        value: 8,
        min: 1,
        max: 24,
        step: 1,
        discrete: true,
        unit: 'rounds'
      },
      {
        key: 'discount',
        label: 'Future weight δ',
        value: 0.9,
        min: 0,
        max: 0.95,
        step: 0.01,
        unit: 'dimensionless'
      },
      {
        key: 'mistakeAt',
        label: 'Flip A’s action in round',
        value: 3,
        min: 0,
        max: 24,
        step: 1,
        discrete: true,
        unit: 'rounds',
        group: 'One deliberate disturbance · 0 means off'
      }
    ]
  });
  const has = id => ids.includes(id);
  function get(id) {
    if (!has(id)) throw new RangeError('Unknown strategic-game model.');
    return fields[id];
  }
  const defaults = id => Object.fromEntries(get(id).map(field => [field.key, field.value]));
  const controls = id =>
    get(id).map(({ value, ...field }) => ({
      ...field,
      ...(field.options ? { options: field.options.map(option => ({ ...option })) } : {})
    }));
  function validateParams(id, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input)) {
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared strategy controls.' }],
        warnings: []
      };
    }
    const declared = fields[id];
    for (const key of Reflect.ownKeys(input)) {
      if (typeof key !== 'string' || !declared.some(field => field.key === key)) {
        errors.push({ field: 'parameters', message: 'Unknown strategy input.' });
        continue;
      }
      const descriptor = Object.getOwnPropertyDescriptor(input, key);
      if (!descriptor.enumerable || !Object.hasOwn(descriptor, 'value'))
        errors.push({ field: key, message: 'Strategy controls must be ordinary data values.' });
    }
    if (errors.length) return { valid: false, parameters, errors, warnings: [] };
    for (const field of declared) {
      const value = Object.hasOwn(input, field.key) ? input[field.key] : field.value;
      if (field.type === 'select') {
        if (typeof value !== 'string' || !field.options.some(option => option.value === value))
          errors.push({
            field: field.key,
            message: 'Choose one of the four declared response rules.'
          });
        else parameters[field.key] = value;
      } else if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        value < field.min ||
        value > field.max ||
        (field.discrete && !Number.isSafeInteger(value))
      ) {
        errors.push({
          field: field.key,
          message: field.discrete
            ? 'Use a whole round within the declared bounds.'
            : 'Use a finite number within the declared bounds.'
        });
      } else parameters[field.key] = value === 0 ? 0 : value;
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  function mixed(p) {
    const wLL = p.p * p.q,
      wLR = p.p * (1 - p.q),
      wRL = (1 - p.p) * p.q,
      wRR = (1 - p.p) * (1 - p.q);
    const cLR = wLR * p.left,
      cRL = wRL * p.right,
      output = cLR + cRL;
    const aLeft = p.left * (1 - p.q),
      aRight = p.right * p.q;
    const bLeft = (1 - p.p) * p.right,
      bRight = p.p * p.left;
    // These equivalent nonnegative forms avoid cancellation of nearly equal scores.
    const regretA = aLeft >= aRight ? (1 - p.p) * (aLeft - aRight) : p.p * (aRight - aLeft);
    const regretB = bLeft <= bRight ? (1 - p.q) * (bRight - bLeft) : p.q * (bLeft - bRight);
    const equilibriumTolerance = 32 * Number.EPSILON * Math.max(1, p.left, p.right);
    const aApprox = Math.abs(aLeft - aRight) <= equilibriumTolerance;
    const bApprox = Math.abs(bLeft - bRight) <= equilibriumTolerance;
    return {
      output,
      expectedA: output,
      expectedB: -output,
      wLL,
      wLR,
      wRL,
      wRR,
      cLL: 0,
      cLR,
      cRL,
      cRR: 0,
      aLeft,
      aRight,
      bLeft,
      bRight,
      equilibriumP: p.right / (p.left + p.right),
      equilibriumQ: p.left / (p.left + p.right),
      gameValue: (p.left * p.right) / (p.left + p.right),
      worstCase: Math.min(bLeft, bRight),
      regretA,
      regretB,
      dualityGap: regretA + regretB,
      bestResponseA: aApprox ? 'approximately indifferent' : aLeft > aRight ? 'left' : 'right',
      bestResponseB: bApprox ? 'approximately indifferent' : bLeft < bRight ? 'left' : 'right',
      atEquilibrium: aApprox && bApprox,
      equilibriumTolerance,
      payoffMatrix: [
        [0, p.left],
        [p.right, 0]
      ],
      jointMatrix: [
        [wLL, wLR],
        [wRL, wRR]
      ],
      valueMeaning:
        'Expected training points for A, not a realized score or a probability. B receives the negative of A’s points in this zero-sum model.',
      diagnosticMeaning:
        'Approximately indifferent and equilibrium flags use the stated floating-point diagnostic tolerance only. Scores and mixtures retain unrounded arithmetic.'
    };
  }
  function choose(strategy, opponentPast) {
    if (strategy === 'cooperate') return 'C';
    if (strategy === 'defect') return 'D';
    if (strategy === 'tit-for-tat')
      return opponentPast.length ? opponentPast[opponentPast.length - 1] : 'C';
    return opponentPast.includes('D') ? 'D' : 'C';
  }
  function repeated(p) {
    const aPast = [],
      bPast = [],
      history = [];
    let discountedA = 0,
      discountedB = 0,
      rawA = 0,
      rawB = 0,
      weightSum = 0;
    for (let index = 0; index < p.rounds; index++) {
      // Both intentions use the SAME completed prefix. Neither sees this round early.
      const intendedA = choose(p.strategyA, bPast),
        intendedB = choose(p.strategyB, aPast);
      const mistake = p.mistakeAt === index + 1;
      const actionA = mistake ? (intendedA === 'C' ? 'D' : 'C') : intendedA,
        actionB = intendedB;
      const payoffA = actionA === 'C' ? (actionB === 'C' ? 3 : 0) : actionB === 'C' ? 5 : 1;
      const payoffB = actionB === 'C' ? (actionA === 'C' ? 3 : 0) : actionA === 'C' ? 5 : 1;
      const weight = p.discount ** index,
        weightedA = weight * payoffA,
        weightedB = weight * payoffB;
      discountedA += weightedA;
      discountedB += weightedB;
      rawA += payoffA;
      rawB += payoffB;
      weightSum += weight;
      history.push({
        round: index + 1,
        intendedA,
        intendedB,
        actionA,
        actionB,
        payoffA,
        payoffB,
        weight,
        weightedA,
        weightedB,
        totalA: discountedA,
        totalB: discountedB,
        mistake
      });
      aPast.push(actionA);
      bPast.push(actionB);
    }
    const last = history[history.length - 1];
    return {
      output: discountedA,
      discountedA,
      discountedB,
      rawA,
      rawB,
      weightSum,
      cooperationA: aPast.filter(action => action === 'C').length / p.rounds,
      cooperationB: bPast.filter(action => action === 'C').length / p.rounds,
      lastActionA: last.actionA,
      lastActionB: last.actionB,
      lastPayoffA: last.payoffA,
      lastPayoffB: last.payoffB,
      lastWeight: last.weight,
      lastWeightedA: last.weightedA,
      lastWeightedB: last.weightedB,
      history,
      payoffMatrix: [
        [
          [3, 3],
          [0, 5]
        ],
        [
          [5, 0],
          [1, 1]
        ]
      ],
      valueMeaning:
        'A’s discounted cumulative points over the observed prefix. The prefix length is not an announced final round, and a high score does not establish a Nash equilibrium.',
      disturbanceMeaning:
        'The selected round deliberately flips only A’s intended action. It is a controlled disturbance, not a random error rate.'
    };
  }
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return freeze({ ...checked, status: 'invalid_parameters', output: null });
    return freeze({
      ...checked,
      status: 'valid',
      ...(id === ids[0] ? mixed(checked.parameters) : repeated(checked.parameters))
    });
  }
  function canInterpolate(id, a, b) {
    const x = validateParams(id, a),
      y = validateParams(id, b);
    if (!x.valid || !y.valid) return false;
    return (
      id === ids[0] ||
      ['strategyA', 'strategyB', 'rounds', 'mistakeAt'].every(
        key => x.parameters[key] === y.parameters[key]
      )
    );
  }
  function specs(id) {
    get(id);
    const isMixed = id === ids[0],
      axis = isMixed ? 'p' : 'rounds';
    const sweepKeys = isMixed ? ['p', 'q'] : ['rounds', 'discount'];
    const x = controls(id).find(field => field.key === axis);
    return freeze({
      title: isMixed ? 'Mix the choice, change the response' : 'A response today changes tomorrow',
      expression: isMixed ? 'U_A=p(1−q)L+(1−p)qR' : 'G_A(N)=Σ δ^(t−1)u_A(t)',
      axis,
      interactionHint: 'Use the sliders or enter a value; watch the matching marks.',
      sweeps: controls(id).filter(field => sweepKeys.includes(field.key)),
      canInterpolate: (a, b) => canInterpolate(id, a, b),
      ...(isMixed ? {} : { replay: { key: 'rounds', from: 1, to: 24, mode: 'once' } }),
      unit: 'payoffPoints',
      primaryLabel: isMixed ? 'A expected training score' : 'A discounted cumulative score',
      ymin: 0,
      ymax: isMixed ? 4 : 80,
      x: { key: axis, label: x.label, min: x.min, max: x.max, unit: x.unit },
      y: {
        key: 'output',
        label: isMixed ? 'Expected points for A' : 'Discounted points for A',
        min: 0,
        max: isMixed ? 4 : 80,
        unit: 'payoffPoints'
      },
      controls: fields[id],
      setting: isMixed
        ? 'In a direction-only training shootout, shooter A and keeper B choose left or right simultaneously and independently. Matching directions score zero; an opposite direction earns the selected side’s training reward for A and its negative for B.'
        : 'Two neighbors choose to help or skip a shared garden chore simultaneously. Both helping earns three points each; skipping against help earns five versus zero; both skipping earns one each. Response rules use completed actual rounds.',
      limits: isMixed
        ? 'This is a declared zero-sum score game, not a fitted model of real kicks. Positive side rewards give one fully mixed equilibrium. Joint-cell area measures probability; reward times area measures expected points. A best response is to the other mixture, not a universally dominant action.'
        : 'This is a deterministic observed prefix, not a game with an announced final round or an equilibrium solver. δ weights later payoffs; it is not a random stopping probability here. The one action flip is deliberate. Histories contain no future rounds.',
      readout: (p, r) => ({
        expression: r.valid
          ? (isMixed ? 'A expected points ≈ ' : 'A discounted points ≈ ') + r.output.toFixed(3)
          : 'Choose valid strategy settings.',
        stats: !r.valid
          ? []
          : isMixed
            ? [
                {
                  label: 'A CHOOSES LEFT',
                  value: p.p,
                  note: 'probability; choices are independent'
                },
                { label: 'B CHOOSES LEFT', value: p.q, note: 'probability; B minimizes A’s score' }
              ]
            : [
                { label: 'ROUNDS OBSERVED', value: p.rounds, note: 'whole completed decisions' },
                {
                  label: 'B DISCOUNTED POINTS',
                  value: r.discountedB,
                  note: 'the same weights and observed prefix'
                }
              ],
        insight: !r.valid
          ? r.errors.map(error => error.message).join(' ')
          : isMixed
            ? 'The joint probabilities sum to one. Multiplying each cell by its reward gives A’s expected points.'
            : 'Both decisions use the previous completed round. Watch how one changed action affects the later responses.'
      })
    });
  }
  function curveValue(id, p, x) {
    const r = evaluate(id, { ...p, [specs(id).axis]: x });
    return r.valid ? r.output : null;
  }
  function render(id, input, options = {}) {
    if (!has(id)) return '';
    const r = evaluate(id, input);
    let visuals;
    try {
      visuals = getVisuals();
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND' || !String(error.message).includes('strategy-visuals'))
        throw error;
    }
    if (visuals?.render)
      return visuals.render(id, r.parameters, r, {
        ...options,
        baselineResult: options.baseline ? evaluate(id, options.baseline) : null
      });
    return (
      '<p class="model-status">' +
      (r.valid
        ? 'The strategy model is ready; its measured view is not installed.'
        : 'Choose valid strategy settings.') +
      '</p>'
    );
  }
  return freeze({
    ids,
    has,
    defaults,
    controls,
    validateParams,
    evaluate,
    canInterpolate,
    specs,
    curveValue,
    render
  });
});
