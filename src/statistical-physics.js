/* Two bounded statistical-physics experiments. Hosts own time and interaction. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports ? require('./plot-view.js') : root.AtlasPlotView
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasStatisticalPhysics = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const R = 8.31446261815324,
    MIN_NORMAL = 2 ** -1022;
  const field = (key, label, value, min, max, step, unit, extra = {}) => ({
    key,
    label,
    value,
    min,
    max,
    step,
    unit,
    ...extra
  });
  const definitions = freeze({
    'boltzmann-populations': {
      title: 'Boltzmann populations in two energy groups',
      axis: 'temperature',
      unit: '',
      primaryLabel: 'Upper-group probability',
      ymin: 0,
      ymax: 0.85,
      expression: 'q = exp(−θ/T); Z = 1 + gq; pᵤ = gq/Z',
      setting:
        'A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
      limits:
        'Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure.',
      controls: [
        field('temperature', 'Bath temperature T', 500, 200, 1000, 5, 'K'),
        field('gap', 'Energy gap divided by k_B, θ', 600, 0, 2000, 5, 'K'),
        field('degeneracy', 'Upper-state degeneracy g', 2, 1, 4, 1, '', { discrete: true })
      ]
    },
    'ideal-mixing-entropy': {
      title: 'Ideal mixing: entropy and free energy',
      axis: 'fraction',
      unit: 'J/K',
      primaryLabel: 'Entropy of mixing ΔS',
      ymin: 0,
      ymax: 24,
      expression: 'ΔS = −nR[x ln x + (1−x)ln(1−x)]; ΔG = −TΔS',
      setting:
        'A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
      limits:
        'Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure.',
      controls: [
        field('fraction', 'Prepared mole fraction of A, x', 0.25, 0, 1, 0.01, ''),
        field('moles', 'Total amount n', 2, 0, 4, 0.05, 'mol'),
        field('temperature', 'Common temperature T', 300, 250, 600, 5, 'K')
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions)),
    has = id => typeof id === 'string' && Object.hasOwn(definitions, id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown statistical-physics experiment.');
    return definitions[id];
  };
  const defaults = id => Object.fromEntries(get(id).controls.map(c => [c.key, c.value]));
  const controls = id => get(id).controls.map(({ value, ...c }) => ({ ...c }));
  function validateParams(id, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared input object.' }],
        warnings: []
      };
    for (const key of Object.keys(input))
      if (!get(id).controls.some(c => c.key === key))
        errors.push({ field: key, message: 'Unknown input.' });
    for (const c of get(id).controls) {
      const v = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (
        typeof v !== 'number' ||
        !Number.isFinite(v) ||
        v < c.min ||
        v > c.max ||
        (c.discrete && !Number.isInteger(v))
      )
        errors.push({
          field: c.key,
          message: c.discrete
            ? 'Choose a whole state count in its declared range.'
            : 'Use a finite value in the declared range.'
        });
      else parameters[c.key] = v === 0 ? 0 : v;
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  const precision = (checked, message) => ({
    ...checked,
    valid: false,
    status: 'precision_failure',
    output: null,
    errors: [{ field: 'precision', message }]
  });
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters;
    if (id === 'boltzmann-populations') {
      const gapRatio = p.gap / p.temperature,
        boltzmannFactor = Math.exp(-gapRatio),
        upperWeight = p.degeneracy * boltzmannFactor,
        partitionFunction = 1 + upperWeight,
        lowerProbability = 1 / partitionFunction,
        perUpperProbability = boltzmannFactor / partitionFunction,
        upperProbability = upperWeight / partitionFunction,
        meanEnergyOverKb = p.gap * upperProbability;
      if (p.gap > 0 && (gapRatio === 0 || meanEnergyOverKb < MIN_NORMAL))
        return precision(
          checked,
          'The positive gap ratio or mean energy is below the supported numeric range.'
        );
      return {
        ...checked,
        status: 'valid',
        gapRatio,
        boltzmannFactor,
        upperWeight,
        partitionFunction,
        lowerProbability,
        perUpperProbability,
        upperProbability,
        meanEnergyOverKb,
        output: upperProbability
      };
    }
    const x = p.fraction,
      otherFraction = 1 - x,
      amountA = p.moles * x,
      amountB = p.moles * otherFraction;
    let compositionFactor = 0;
    if (x > 0 && x < 1) {
      const u = Math.min(x, otherFraction);
      compositionFactor = -u * Math.log(u) - (1 - u) * Math.log1p(-u);
    }
    const entropy = p.moles * R * compositionFactor,
      freeEnergy = -p.temperature * entropy;
    if (p.moles > 0) {
      if ((x > 0 && amountA < MIN_NORMAL) || (x < 1 && amountB < MIN_NORMAL))
        return precision(
          checked,
          'A nonzero species amount is below the supported normal numeric range.'
        );
      if (x > 0 && x < 1 && (entropy < MIN_NORMAL || Math.abs(freeEnergy) < MIN_NORMAL))
        return precision(
          checked,
          'A nonzero mixing change is below the supported normal numeric range.'
        );
    }
    return {
      ...checked,
      status: 'valid',
      otherFraction,
      amountA,
      amountB,
      compositionFactor,
      gasConstant: R,
      entropy,
      freeEnergy: freeEnergy === 0 ? 0 : freeEnergy,
      output: entropy === 0 ? 0 : entropy
    };
  }
  const curveValue = (id, p, x) => {
    if (!has(id)) return null;
    const r = evaluate(id, { ...p, [get(id).axis]: x });
    return r.valid ? r.output : null;
  };
  function canInterpolate(id, a, b) {
    const first = evaluate(id, a),
      last = evaluate(id, b);
    if (!first.valid || !last.valid) return false;
    const p = first.parameters,
      q = last.parameters;
    if (controls(id).every(c => p[c.key] === q[c.key])) return true;
    if (id === 'boltzmann-populations') {
      if (p.degeneracy !== q.degeneracy) return false;
      if (p.gap === 0 && q.gap === 0) return true;
      if (p.gap === 0 || q.gap === 0) return false;
      return Math.min(p.gap, q.gap) * Math.min(first.output, last.output) >= MIN_NORMAL;
    }
    // Amounts are nonnegative. A zero-to-positive path crosses the excluded
    // subnormal presentation interval; positive ordinary traces remain smooth.
    for (const key of ['amountA', 'amountB'])
      if ((first[key] === 0) !== (last[key] === 0)) return false;
    return true;
  }
  function specs(id) {
    const d = get(id);
    return {
      title: d.title,
      axis: d.axis,
      unit: d.unit,
      primaryLabel: d.primaryLabel,
      expression: d.expression,
      setting: d.setting,
      limits: d.limits,
      views: ['geometry', 'graph'],
      rendererId: id + '-visual-model',
      sweeps: controls(id),
      canInterpolate: (a, b) => canInterpolate(id, a, b),
      readout: (p, r) => ({
        expression: d.expression,
        stats: !r.valid
          ? []
          : id === 'boltzmann-populations'
            ? [
                {
                  label: 'UPPER GROUP',
                  value: r.output,
                  note: 'total probability across all g upper states'
                },
                {
                  label: 'EACH UPPER STATE',
                  value: r.perUpperProbability,
                  note: 'probability for one upper microstate'
                },
                {
                  label: 'MEAN ENERGY / k_B',
                  value: r.meanEnergyOverKb,
                  note: 'kelvin energy units, not temperature'
                }
              ]
            : [
                {
                  label: 'ENTROPY OF MIXING',
                  value: r.output,
                  note: 'J/K; thermodynamic entropy change'
                },
                {
                  label: 'GIBBS ENERGY OF MIXING',
                  value: r.freeEnergy,
                  note: 'J at the common temperature'
                },
                {
                  label: 'COMPOSITION FACTOR',
                  value: r.compositionFactor,
                  note: 'dimensionless, with natural logarithms'
                }
              ],
        insight: !r.valid
          ? r.errors.map(e => e.message).join(' ')
          : id === 'boltzmann-populations'
            ? 'Probability sums over states: the upper group may be more likely, while each upper state is no more likely than the lower state.'
            : 'At fixed amount and composition, temperature changes free energy while entropy and the amount ledger stay unchanged.'
      })
    };
  }
  const C = {
    bg: '#10232e',
    ink: '#eef8f4',
    muted: '#a8bfc6',
    grid: '#35535e',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    mint: '#c6f276',
    violet: '#b8a1ff'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(6)),
    f = v =>
      (v !== 0 && Math.abs(v) < 0.001
        ? v.toExponential(2)
        : Number(v.toPrecision(4)).toString()
      ).replace(/-/g, '−');
  const text = (x, y, s, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${esc(s)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="5" fill="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}">${body}</g>`;
  function frame(id, body, o, caption) {
    const w = o.compact ? 360 : 760,
      key =
        'statistical-physics-' +
        Array.from(String(o.id || id))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${key}-title ${key}-desc"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc><rect width="${w}" height="520" rx="16" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function geometry(id, p, r, o) {
    const w = o.compact ? 360 : 760,
      narrow = o.compact && o.sceneControl === false,
      tickSize = narrow ? 15 : 12,
      noteSize = narrow ? 15 : 13,
      labelSize = narrow ? 15 : 14,
      left = 45,
      right = w - 45,
      width = right - left,
      cx = w / 2,
      pin = o.baseline && evaluate(id, o.baseline);
    const minT = id === 'boltzmann-populations' ? 200 : 250,
      maxT = id === 'boltzmann-populations' ? 1000 : 600,
      tx = left + ((p.temperature - minT) / (maxT - minT)) * width;
    let body =
      text(
        cx,
        29,
        id === 'boltzmann-populations'
          ? 'Two energy groups, one bath'
          : 'The same amounts before and after',
        C.ink,
        o.compact ? 18 : 25
      ) +
      mark(
        'temperature',
        text(
          cx,
          60,
          (id === 'boltzmann-populations' ? 'Bath' : 'Common') + ' T = ' + f(p.temperature) + ' K',
          C.cyan,
          18
        ) +
          line(left, 80, right, 80, C.grid, 3) +
          dot(tx, 80, C.cyan, 'data-role="temperature-marker" data-value="' + p.temperature + '"'),
        'input'
      ) +
      text(left, 102, minT + ' K', C.muted, tickSize) +
      text(right, 102, maxT + ' K', C.muted, tickSize);
    if (id === 'boltzmann-populations') {
      const Y = v => 410 - (v / 2000) * 140;
      body +=
        mark(
          'boltzmannFactor gapRatio',
          text(left, 126, 'q ≈ ' + f(r.boltzmannFactor), C.gold, 15, 'start') +
            line(left, 141, right, 141, C.grid, 7) +
            line(
              left,
              141,
              left + r.boltzmannFactor * width,
              141,
              C.gold,
              7,
              'data-role="relative-state-weight" data-value="' + r.boltzmannFactor + '"'
            )
        ) +
        mark(
          'partitionFunction upperWeight',
          text(right, 126, 'Z ≈ ' + f(r.partitionFunction), C.gold, 15, 'end')
        ) +
        text(cx, 170, 'Probability area · total = 1', C.muted, labelSize) +
        mark(
          'lowerProbability',
          rect(
            left,
            184,
            r.lowerProbability * width,
            28,
            C.cyan,
            'data-role="lower-probability" data-value="' + r.lowerProbability + '"'
          )
        );
      let upper = '';
      for (let i = 0; i < p.degeneracy; i++)
        upper += mark(
          'perUpperProbability',
          rect(
            left + (r.lowerProbability + i * r.perUpperProbability) * width,
            184,
            r.perUpperProbability * width,
            28,
            C.gold,
            'stroke="' +
              C.bg +
              '" stroke-width="1" data-role="upper-state-probability" data-value="' +
              r.perUpperProbability +
              '"'
          )
        );
      body += mark('output upperProbability', upper, 'output');
      if (pin?.valid)
        body += mark(
          'output',
          rect(
            right - pin.output * width,
            180,
            pin.output * width,
            36,
            'none',
            'stroke="' +
              C.violet +
              '" stroke-width="2" stroke-dasharray="4 3" data-role="pinned-upper-group" data-value="' +
              pin.output +
              '"'
          ),
          'reference'
        );
      body +=
        mark(
          'lowerProbability degeneracy',
          text(
            cx,
            232,
            'Lower p₀ ≈ ' + f(r.lowerProbability) + ' · upper states: ' + p.degeneracy,
            C.ink,
            labelSize
          )
        ) +
        text(cx, narrow ? 255 : 252, 'Level height = energy / k_B (K)', C.muted, labelSize) +
        line(left + 16, Y(0), left + 16, Y(2000), C.grid);
      for (const tick of [0, 1000, 2000])
        body += text(left + 8, Y(tick) + 4, tick, C.muted, tickSize, 'end');
      body += line(left + 40, Y(0), right, Y(0), C.cyan, 2) + dot(left + 55, Y(0), C.cyan);
      let states = '';
      for (let i = 0; i < p.degeneracy; i++) {
        const x = left + width * 0.45 + i * width * 0.14;
        states += line(x - 12, Y(p.gap), x + 12, Y(p.gap), C.gold, 3) + dot(x, Y(p.gap), C.gold);
      }
      body +=
        mark('gap degeneracy', states, 'input') +
        mark(
          'meanEnergyOverKb',
          line(
            left + 25,
            Y(0),
            left + 25,
            Y(r.meanEnergyOverKb),
            C.mint,
            4,
            'data-role="mean-energy" data-value="' + r.meanEnergyOverKb + '"'
          ) + dot(left + 25, Y(r.meanEnergyOverKb), C.mint)
        ) +
        mark(
          'meanEnergyOverKb',
          text(
            cx,
            450,
            'Mean energy / k_B ≈ ' + f(r.meanEnergyOverKb) + ' K',
            C.mint,
            o.compact ? 17 : 23
          )
        ) +
        mark(
          'output upperProbability',
          text(cx, 487, 'Upper group ≈ ' + f(r.output), C.mint, narrow ? 21 : 24),
          'output'
        );
      return frame(
        id,
        body,
        o,
        'Areas are probabilities. Each gold piece is one upper state; the gold group sums all of them. Energy-state positions use energy divided by k_B, not bath temperature. Violet outlines the pinned upper-group share. States are not sampled particle counts.'
      );
    }
    const amountScale = width / 4,
      sx = left + (r.output / 24) * width,
      gx = right + (r.freeEnergy / 15000) * width;
    body +=
      text(cx, 126, 'Before · separate species amounts', C.ink, 15) +
      mark(
        'amountA fraction',
        rect(
          left,
          157,
          r.amountA * amountScale,
          13,
          C.cyan,
          'data-role="before-amount-a" data-value="' + r.amountA + '"'
        ) + text(left, 148, 'A: ' + f(r.amountA) + ' mol', C.cyan, labelSize, 'start'),
        'input'
      ) +
      mark(
        'amountB otherFraction',
        rect(
          left,
          202,
          r.amountB * amountScale,
          13,
          C.gold,
          'data-role="before-amount-b" data-value="' + r.amountB + '"'
        ) + text(left, 193, 'B: ' + f(r.amountB) + ' mol', C.gold, labelSize, 'start')
      ) +
      text(cx, 235, 'After · same amounts in one mixture', C.ink, 15) +
      line(left, 284, right, 284, C.grid) +
      mark(
        'moles',
        rect(
          left,
          254,
          p.moles * amountScale,
          29,
          'none',
          'stroke="' + C.muted + '" data-role="total-amount" data-value="' + p.moles + '"'
        ),
        'input'
      ) +
      mark(
        'fraction amountA',
        rect(
          left,
          254,
          r.amountA * amountScale,
          29,
          C.cyan,
          'data-role="after-amount-a" data-value="' + r.amountA + '"'
        ),
        'input'
      ) +
      mark(
        'otherFraction amountB',
        rect(
          left + r.amountA * amountScale,
          254,
          r.amountB * amountScale,
          29,
          C.gold,
          'data-role="after-amount-b" data-value="' + r.amountB + '"'
        )
      ) +
      text(
        cx,
        307,
        p.moles === 0
          ? 'Empty model · requested x = ' + f(p.fraction)
          : (narrow ? 'x = ' : 'Amount ledger · x = ') + f(p.fraction) + ' · 0–4 mol scale',
        C.muted,
        noteSize
      ) +
      mark(
        'output entropy',
        text(cx, 338, 'ΔS ≈ ' + f(r.output) + ' J/K', C.mint, 22) +
          line(left, 359, right, 359, C.grid, 9) +
          line(
            left,
            359,
            sx,
            359,
            C.mint,
            9,
            'data-role="mixing-entropy" data-value="' + r.output + '"'
          ),
        'output'
      ) +
      mark(
        'compositionFactor',
        text(cx, 383, 'Composition factor ≈ ' + f(r.compositionFactor), C.muted, noteSize)
      ) +
      mark(
        'freeEnergy temperature',
        text(cx, narrow ? 410 : 406, 'ΔG ≈ ' + f(r.freeEnergy) + ' J', C.violet, 21) +
          line(left, 428, right, 428, C.grid) +
          line(right, 419, right, 437, C.muted) +
          line(
            right,
            428,
            gx,
            428,
            C.violet,
            5,
            'data-role="mixing-free-energy" data-value="' + r.freeEnergy + '"'
          )
      ) +
      text(left, 452, '−15000 J', C.muted, tickSize) +
      text(right, 452, '0 J', C.muted, tickSize) +
      mark(
        'gasConstant',
        text(cx, 489, 'Natural logs · R ≈ ' + f(R) + ' J/(mol·K)', C.muted, noteSize),
        'reference'
      );
    if (pin?.valid)
      body +=
        mark(
          'output',
          line(
            left + (pin.output / 24) * width,
            350,
            left + (pin.output / 24) * width,
            368,
            C.violet,
            2,
            'stroke-dasharray="3 3" data-role="pinned-entropy" data-value="' + pin.output + '"'
          ),
          'reference'
        ) +
        mark(
          'freeEnergy',
          line(
            right + (pin.freeEnergy / 15000) * width,
            417,
            right + (pin.freeEnergy / 15000) * width,
            439,
            C.cyan,
            2,
            'stroke-dasharray="3 3" data-role="pinned-free-energy" data-value="' +
              pin.freeEnergy +
              '"'
          ),
          'reference'
        );
    return frame(
      id,
      body,
      o,
      'Before and after bars are amount ledgers on a fixed 0–4 mol scale, not a spatial concentration map. Entropy uses 0–24 J/K; Gibbs energy uses −15000 to 0 J. At fixed composition and amount, changing temperature moves only its own ruler and the free-energy marks.'
    );
  }
  function graph(id, p, r, o) {
    const d = get(id),
      axis = controls(id).find(c => c.key === d.axis),
      pin = o.baseline && evaluate(id, o.baseline),
      points = q =>
        Array.from({ length: 121 }, (_, i) => {
          const x = axis.min + ((axis.max - axis.min) * i) / 120;
          return { x, y: curveValue(id, q, x) };
        });
    return Plot.render(
      {
        title: d.title,
        description: d.setting,
        x: { ...axis, value: p[d.axis] },
        y: {
          min: d.ymin,
          max: d.ymax,
          label: d.primaryLabel + (d.unit ? ' (' + d.unit + ')' : '')
        },
        series: [
          {
            id: 'current-statistical-physics',
            label: 'Selected state family',
            quantity:
              id === 'boltzmann-populations'
                ? 'temperature gap degeneracy output'
                : 'fraction moles output',
            color: C.mint,
            points: points(p)
          },
          ...(pin?.valid
            ? [
                {
                  id: 'pinned-statistical-physics',
                  label: 'Pinned state family',
                  quantity: 'output',
                  color: C.violet,
                  dashed: true,
                  points: points(pin.parameters)
                }
              ]
            : [])
        ],
        current: [
          { x: p[d.axis], y: r.output, label: d.primaryLabel, quantity: 'output', color: C.mint },
          ...(pin?.valid
            ? [
                {
                  x: pin.parameters[d.axis],
                  y: pin.output,
                  label: 'Pinned value',
                  quantity: 'output',
                  color: C.violet
                }
              ]
            : [])
        ],
        notes: [
          id === 'boltzmann-populations'
            ? 'The ordinate sums all upper-state probabilities. Each curve keeps the gap and integer degeneracy fixed.'
            : 'Each x is a different prepared mixture. Entropy is independent of the common temperature under this ideal-gas state comparison.'
        ]
      },
      o
    );
  }
  function render(id, input, o = {}) {
    if (!has(id)) return '';
    const r = evaluate(id, input);
    if (!r.valid)
      return frame(
        id,
        text(
          o.compact ? 180 : 380,
          240,
          r.status === 'precision_failure'
            ? 'Numerical precision unavailable'
            : 'Choose supported physical inputs',
          C.gold,
          18
        ),
        o,
        r.errors.map(e => e.message).join(' ')
      );
    return o.view === 'graph' ? graph(id, r.parameters, r, o) : geometry(id, r.parameters, r, o);
  }
  return Object.freeze({
    ids,
    has,
    defaults,
    controls,
    specs,
    validateParams,
    evaluate,
    curveValue,
    canInterpolate,
    render
  });
});
