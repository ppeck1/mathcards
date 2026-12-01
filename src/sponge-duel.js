/* Finite one-sponge duel. Exact choices; deterministic trial illustrations. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(() => (node ? require('./duel-visuals.js') : root.AtlasDuelVisuals));
  if (node) module.exports = api;
  root.AtlasSpongeDuel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (getVisuals) {
  'use strict';
  const SLUG = 'sponge-duel',
    MAX = 12,
    UINT = 1n << 32n;
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const fields = freeze([
    {
      key: 'rA',
      label: 'A half-hit distance',
      value: 6,
      min: 1,
      max: 12,
      step: 0.25,
      unit: 'boardSteps',
      group: 'Round setup'
    },
    {
      key: 'rB',
      label: 'B half-hit distance',
      value: 4,
      min: 1,
      max: 12,
      step: 0.25,
      unit: 'boardSteps',
      group: 'Round setup'
    },
    {
      key: 'start',
      label: 'Starting separation',
      value: 12,
      min: 0,
      max: 12,
      step: 1,
      unit: 'boardSteps',
      discrete: true,
      group: 'Round setup'
    },
    {
      key: 'first',
      label: 'First turn',
      value: 'a',
      type: 'select',
      unit: '',
      group: 'Round setup',
      options: [
        { value: 'a', label: 'A takes the first turn' },
        { value: 'b', label: 'B takes the first turn' }
      ]
    },
    {
      key: 'seed',
      label: 'Trial ID',
      value: 7,
      min: 1,
      max: 65535,
      step: 1,
      unit: 'dimensionless',
      discrete: true,
      group: 'Trial and replay'
    },
    {
      key: 'cursor',
      label: 'Replay position',
      value: 0,
      min: 0,
      max: 13,
      step: 1,
      unit: 'turns',
      discrete: true,
      group: 'Trial and replay'
    },
    {
      key: 'shot',
      label: 'Recorded throw',
      value: 'none',
      type: 'select',
      unit: '',
      group: 'Trial and replay',
      options: [
        { value: 'none', label: 'No throw recorded' },
        ...Array.from({ length: 13 }, (_, d) => ({
          value: 'd' + d,
          label: 'Throw at separation ' + d
        }))
      ]
    }
  ]);
  const has = id => id === SLUG,
    get = id => {
      if (!has(id)) throw new RangeError('Unknown sponge-duel model.');
      return id;
    };
  const defaults = id => (get(id), Object.fromEntries(fields.map(f => [f.key, f.value])));
  const controls = id => (
    get(id),
    fields.map(({ value, ...f }) => ({
      ...f,
      ...(f.options ? { options: f.options.map(o => ({ ...o })) } : {})
    }))
  );
  function validateParams(id, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters,
        errors: [
          { field: 'parameters', message: 'Use the declared duel setup and replay values.' }
        ],
        warnings: []
      };
    for (const key of Object.keys(input))
      if (!fields.some(f => f.key === key))
        errors.push({ field: key, message: 'Unknown duel input.' });
    for (const f of fields) {
      const v = Object.hasOwn(input, f.key) ? input[f.key] : f.value;
      if (f.type === 'select') {
        if (typeof v !== 'string' || !f.options.some(o => o.value === v))
          errors.push({
            field: f.key,
            message: 'Choose one of the declared turn or throw options.'
          });
        else parameters[f.key] = v;
      } else if (
        typeof v !== 'number' ||
        !Number.isFinite(v) ||
        v < f.min ||
        v > f.max ||
        (f.discrete && !Number.isSafeInteger(v))
      )
        errors.push({
          field: f.key,
          message: f.discrete
            ? 'Use a whole value within the declared bounds.'
            : 'Use a finite half-hit distance from 1 to 12.'
        });
      else parameters[f.key] = v === 0 ? 0 : v;
    }
    if (!errors.length) {
      const p = parameters;
      if (p.shot === 'none') {
        if (p.cursor > p.start)
          errors.push({ field: 'cursor', message: 'Before a throw, replay cannot pass contact.' });
      } else {
        const gap = Number(p.shot.slice(1)),
          end = p.start - gap + 1;
        if (gap > p.start)
          errors.push({
            field: 'shot',
            message: 'A recorded throw cannot be farther away than the starting separation.'
          });
        if (p.cursor > end)
          errors.push({
            field: 'cursor',
            message: 'Replay ends immediately after the recorded throw.'
          });
      }
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  const gcd = (a, b) => {
    while (b) {
      const r = a % b;
      a = b;
      b = r;
    }
    return a;
  };
  const fraction = (n, d = 1n) => {
    const g = gcd(n < 0n ? -n : n, d);
    return { n: n / g, d: d / g };
  };
  const decimal = v => {
    const [m, e = '0'] = String(v).split('e'),
      parts = m.split('.'),
      scale = (parts[1] || '').length - Number(e),
      n = BigInt(parts.join(''));
    return scale >= 0 ? fraction(n, 10n ** BigInt(scale)) : fraction(n * 10n ** BigInt(-scale));
  };
  const complement = f => fraction(f.d - f.n, f.d),
    number = f => Number(f.n) / Number(f.d),
    label = f => (f.d === 1n ? String(f.n) : f.n + '/' + f.d);
  const compare = (a, b) => (a.n * b.d < b.n * a.d ? -1 : a.n * b.d > b.n * a.d ? 1 : 0);
  const hitFraction = (r, gap) => fraction(r.n, r.n + BigInt(gap) * r.d),
    other = turn => (turn === 'a' ? 'b' : 'a');
  const actorAt = (first, steps) => (steps % 2 ? other(first) : first);
  function tables(p) {
    const reach = { a: decimal(p.rA), b: decimal(p.rB) },
      exact = { a: [], b: [] },
      publicRows = { a: [], b: [] };
    for (let gap = 0; gap <= MAX; gap++)
      for (const turn of ['a', 'b']) {
        const shot = hitFraction(reach[turn], gap),
          step = gap ? complement(exact[other(turn)][gap - 1].value) : null,
          bothOptimal = step !== null && compare(shot, step) === 0,
          bestAction = step === null || compare(shot, step) >= 0 ? 'throw' : 'step',
          value = bestAction === 'throw' ? shot : step;
        exact[turn].push({ shot, step, value, bestAction, bothOptimal });
        publicRows[turn].push({
          gap,
          turn,
          player: turn,
          throwValue: number(shot),
          stepValue: step === null ? null : number(step),
          moveValue: number(value),
          value: number(value),
          bestAction,
          bothOptimal,
          throwFraction: label(shot),
          stepFraction: step === null ? null : label(step),
          moveFraction: label(value),
          valueFraction: label(value)
        });
      }
    return { reach, exact, publicRows };
  }
  function sampleInteger(seed) {
    let x = (seed ^ 0x9e3779b9) >>> 0;
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
    return (x ^ (x >>> 16)) >>> 0;
  }
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return freeze({ ...checked, status: 'invalid_parameters', output: null });
    const p = checked.parameters,
      t = tables(p),
      recorded = p.shot !== 'none',
      throwCursor = recorded ? p.start - Number(p.shot.slice(1)) : null,
      recordedEnd = recorded ? throwCursor + 1 : null,
      terminal = recorded && p.cursor === recordedEnd,
      stepsTaken = recorded ? Math.min(p.cursor, throwCursor) : p.cursor,
      gap = p.start - stepsTaken,
      turn = actorAt(p.first, stepsTaken),
      row = t.exact[turn][gap],
      aValue = turn === 'a' ? row.value : complement(row.value),
      bValue = complement(aValue),
      pA = hitFraction(t.reach.a, gap),
      pB = hitFraction(t.reach.b, gap);
    const aSteps = p.first === 'a' ? Math.ceil(stepsTaken / 2) : Math.floor(stepsTaken / 2),
      bSteps = stepsTaken - aSteps,
      aPosition = aSteps,
      bPosition = p.start - bSteps;
    const policyPath = [];
    let forecastTurn = turn,
      forecastGap = gap;
    for (let count = 0; count <= MAX; count++) {
      const q = t.exact[forecastTurn][forecastGap];
      policyPath.push({
        turn: forecastTurn,
        gap: forecastGap,
        action: q.bestAction,
        moveValue: number(q.value),
        moveFraction: label(q.value)
      });
      if (q.bestAction === 'throw') break;
      forecastGap--;
      forecastTurn = other(forecastTurn);
    }
    const log = [];
    for (let k = 0; k < stepsTaken; k++) {
      const player = actorAt(p.first, k);
      log.push({
        turn: k + 1,
        gap: p.start - k,
        player,
        action: 'step',
        fromGap: p.start - k,
        toGap: p.start - k - 1,
        text:
          player.toUpperCase() +
          ' steps forward: separation ' +
          (p.start - k) +
          ' → ' +
          (p.start - k - 1) +
          '.'
      });
    }
    let winner = null,
      hit = null,
      draw = null,
      drawInteger = null,
      outcomeText =
        'No throw has resolved. The probabilities describe best play from this decision.';
    if (recorded && !terminal)
      outcomeText = 'Replay before the recorded throw. The trial outcome is hidden.';
    if (terminal) {
      drawInteger = sampleInteger(p.seed);
      draw = drawInteger / 4294967296;
      hit = BigInt(drawInteger) * row.shot.d < row.shot.n * UINT;
      winner = hit ? turn : other(turn);
      outcomeText = hit
        ? turn.toUpperCase() + ' hits and wins this seeded trial.'
        : turn.toUpperCase() +
          ' misses. ' +
          winner.toUpperCase() +
          ' retains a sponge and can approach safely to a certain contact hit.';
      log.push({
        turn: throwCursor + 1,
        gap,
        player: turn,
        action: 'throw',
        hit,
        winner,
        draw,
        drawInteger,
        hitProbability: number(row.shot),
        hitFraction: label(row.shot),
        text: turn.toUpperCase() + ' throws at separation ' + gap + ': ' + (hit ? 'hit.' : 'miss.')
      });
      if (!hit)
        log.push({
          turn: throwCursor + 2,
          gap,
          player: winner,
          action: 'cleanup',
          fromGap: gap,
          toGap: 0,
          winProbability: 1,
          text:
            winner.toUpperCase() +
            ' keeps the only sponge, approaches to contact and wins for sure. This guaranteed continuation is resolved automatically; there is no second random throw.'
        });
    }
    const last = policyPath.at(-1);
    return freeze({
      ...checked,
      status: 'valid',
      output: number(aValue),
      turn,
      currentPlayer: turn,
      gap,
      stepsTaken,
      aPosition,
      bPosition,
      throwCursor,
      recordedEnd,
      recorded,
      terminal,
      canStep: !recorded && gap > 0,
      canThrow: !recorded,
      throwValue: number(row.shot),
      stepValue: row.step === null ? null : number(row.step),
      moveValue: number(row.value),
      bestAction: row.bestAction,
      bothOptimal: row.bothOptimal,
      pA: number(pA),
      pB: number(pB),
      aWin: number(aValue),
      bWin: number(bValue),
      outputFraction: label(aValue),
      aWinFraction: label(aValue),
      bWinFraction: label(bValue),
      throwFraction: label(row.shot),
      stepFraction: row.step === null ? null : label(row.step),
      moveFraction: label(row.value),
      pAFraction: label(pA),
      pBFraction: label(pB),
      winner,
      hit,
      draw,
      drawInteger,
      outcomeText,
      roundLog: log,
      log,
      policyPath,
      bestGap: last.gap,
      bestThrower: last.turn,
      decisionTable: t.publicRows,
      cleanupRule:
        'After a first miss, the remaining armed player can approach safely to contact and win with probability one. The sandbox resolves that guaranteed continuation automatically.',
      valueMeaning:
        'Primary output is A’s best-play win probability at the current or last decision, not the outcome of the seeded trial.',
      inputMeaning:
        'Half-hit distances use the exact decimal Number.toString readings of the supplied finite numbers. Decision ties use exact rational comparisons.'
    });
  }
  function action(input, choice) {
    const r = evaluate(SLUG, input);
    if (!r.valid) throw new RangeError(r.errors.map(e => e.message).join(' '));
    const p = { ...r.parameters };
    if (choice === 'restart' || choice === 'new-trial') {
      p.cursor = 0;
      p.shot = 'none';
      if (choice === 'new-trial') p.seed = p.seed === 65535 ? 1 : p.seed + 1;
    } else {
      if (!['step', 'throw', 'best'].includes(choice)) throw new RangeError('Unknown duel action.');
      if (p.shot !== 'none')
        throw new RangeError('A throw is already recorded. Restart or use replay.');
      const chosen = choice === 'best' ? r.bestAction : choice;
      if (chosen === 'step') {
        if (!r.canStep) throw new RangeError('At contact the only action is Throw.');
        p.cursor++;
      } else {
        p.shot = 'd' + r.gap;
        p.cursor++;
      }
    }
    const next = validateParams(SLUG, p);
    if (!next.valid) throw new RangeError(next.errors.map(e => e.message).join(' '));
    return { ...next.parameters };
  }
  function specs(id) {
    get(id);
    return freeze({
      title: 'One sponge: throw now or step closer?',
      expression: 'pᵢ(d)=rᵢ/(rᵢ+d); Vᵢ(d)=max(pᵢ(d),1−Vⱼ(d−1))',
      axis: 'rA',
      sweeps: controls(id).filter(field => field.key === 'rA' || field.key === 'rB'),
      canInterpolate: (a, b) => canInterpolate(id, a, b),
      replay: { key: 'cursor', from: 0, to: 13, mode: 'once' },
      unit: 'probability',
      primaryLabel: 'A win chance under best play',
      ymin: 0,
      ymax: 1,
      x: { key: 'rA', label: 'A half-hit distance', min: 1, max: 12, unit: 'boardSteps' },
      y: {
        key: 'output',
        label: 'A win chance under best play',
        min: 0,
        max: 1,
        unit: 'probability'
      },
      setting:
        'Two players each have one sponge. Turns alternate. Throw for a chance to hit, or step one board unit closer. After a miss, the opponent can safely approach and secure a contact hit.',
      limits:
        'This declared finite duel uses integer separations, known accuracy curves and no dodging. At contact a throw hits for certain. Exact action ties choose Throw for the automated policy. A seeded trial illustrates one outcome; it does not estimate or replace the exact best-play probabilities.',
      controls: fields,
      readout: (p, r) => ({
        expression: r.valid
          ? 'A win chance under best play ≈ ' + (100 * r.aWin).toFixed(1) + '%'
          : 'Choose valid duel setup and replay values.',
        stats: r.valid
          ? [
              {
                label: 'A HALF-HIT DISTANCE',
                value: p.rA,
                note: 'board steps; larger means more accurate'
              },
              {
                label: 'B HALF-HIT DISTANCE',
                value: p.rB,
                note: 'board steps; larger means more accurate'
              }
            ]
          : [],
        insight: r.valid
          ? r.terminal
            ? 'Chance before the recorded throw; the seeded result is shown separately.'
            : 'Chance under best play from this decision; Throw and Step compare alternative actions.'
          : r.errors.map(error => error.message).join(' ')
      })
    });
  }
  function curveValue(id, p, x) {
    get(id);
    const r = evaluate(id, { ...p, rA: x });
    return r.valid ? r.output : null;
  }
  function canInterpolate(id, a, b) {
    const x = validateParams(id, a),
      y = validateParams(id, b);
    if (!x.valid || !y.valid) return false;
    return ['start', 'first', 'seed', 'cursor', 'shot'].every(
      key => x.parameters[key] === y.parameters[key]
    );
  }
  function render(id, input, options = {}) {
    if (!has(id)) return '';
    const r = evaluate(id, input);
    let visuals;
    try {
      visuals = getVisuals();
    } catch (e) {
      if (e.code !== 'MODULE_NOT_FOUND' || !String(e.message).includes('duel-visuals')) throw e;
    }
    if (visuals?.render)
      return visuals.render(id, r.parameters, r, {
        ...options,
        baselineResult: options.baseline ? evaluate(id, options.baseline) : null
      });
    return (
      '<p class="model-status">' +
      (r.valid
        ? 'The duel model is ready; its measured view is not installed.'
        : 'Choose valid duel setup and replay values.') +
      '</p>'
    );
  }
  return freeze({
    ids: [SLUG],
    has,
    defaults,
    controls,
    specs,
    validateParams,
    evaluate,
    curveValue,
    render,
    canInterpolate,
    action
  });
});
