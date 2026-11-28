/* Two bounded neural decay models. Shared hosts own controls, pacing and clocks. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports ? require('./plot-view.js') : root.AtlasPlotView
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasNeuralDynamics = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const field = (key, label, value, min, max, step, unit) => ({
    key,
    label,
    value,
    min,
    max,
    step,
    unit
  });
  const definitions = freeze({
    'passive-membrane': {
      title: 'Passive membrane: relax toward rest',
      axis: 'time',
      unit: 'mV',
      primaryLabel: 'Membrane voltage V(t)',
      ymin: -82,
      ymax: -38,
      expression: 'q = exp(−t/τ); V(t) = E + (V₀ − E)q',
      setting:
        'A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
      limits:
        'This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction.',
      controls: [
        field('time', 'Elapsed time t', 10, 0, 80, 0.25, 'ms'),
        field('tau', 'Membrane time constant τ', 10, 5, 40, 0.25, 'ms'),
        field('initial', 'Initial voltage V₀', -50, -80, -40, 0.5, 'mV'),
        field('rest', 'Resting voltage E', -70, -80, -50, 0.5, 'mV')
      ]
    },
    'synaptic-decay': {
      title: 'Synaptic decay under a voltage clamp',
      axis: 'time',
      unit: 'pA',
      primaryLabel: 'Inward-positive current I(t)',
      ymin: -420,
      ymax: 820,
      expression: 'q = exp(−t/τ); g(t) = g₀q; I(t) = g(t)ΔE',
      setting:
        'A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
      limits:
        'This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse.',
      controls: [
        field('time', 'Time after conductance peak t', 3, 0, 30, 0.1, 'ms'),
        field('tau', 'Synaptic decay time constant τ', 3, 1, 12, 0.1, 'ms'),
        field('initialConductance', 'Peak conductance g₀', 5, 0, 10, 0.1, 'nS'),
        field('drivingDifference', 'Reversal minus held voltage ΔE', 60, -40, 80, 1, 'mV')
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions));
  const has = id => typeof id === 'string' && Object.hasOwn(definitions, id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown neural decay model.');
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
    const fields = get(id).controls;
    for (const key of Object.keys(input))
      if (!fields.some(c => c.key === key)) errors.push({ field: key, message: 'Unknown input.' });
    for (const c of fields) {
      const value = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (typeof value !== 'number' || !Number.isFinite(value) || value < c.min || value > c.max)
        errors.push({ field: c.key, message: 'Use a finite number within the declared range.' });
      else parameters[c.key] = value === 0 ? 0 : value;
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  const precision = (checked, message) => ({
    ...checked,
    valid: false,
    status: 'precision_failure',
    output: null,
    errors: [{ field: 'parameters', message }]
  });
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters,
      elapsedRatio = p.time / p.tau;
    const active = id === 'passive-membrane' ? p.initial !== p.rest : p.initialConductance !== 0;
    if (p.time > 0 && elapsedRatio === 0 && active)
      return precision(
        checked,
        'The positive elapsed-time ratio is below the supported numeric range.'
      );
    const remainingFraction = Math.exp(-elapsedRatio),
      lostFraction = -Math.expm1(-elapsedRatio);
    if (id === 'passive-membrane') {
      const initialOffset = p.initial - p.rest,
        residual = initialOffset * remainingFraction,
        voltageChange = -initialOffset * lostFraction;
      const output =
        p.time === 0
          ? p.initial
          : elapsedRatio < 0.5
            ? p.initial + voltageChange
            : p.rest + residual;
      if (initialOffset !== 0 && (residual === 0 || output === p.rest))
        return precision(
          checked,
          'The nonzero residual is too small to distinguish the voltage from rest.'
        );
      return {
        ...checked,
        status: 'valid',
        elapsedRatio,
        remainingFraction,
        lostFraction,
        initialOffset,
        residual,
        voltageChange,
        output: output === 0 ? 0 : output
      };
    }
    const conductance = p.initialConductance * remainingFraction,
      initialCurrent = p.initialConductance * p.drivingDifference,
      output = conductance * p.drivingDifference;
    for (const [value, nonzero] of [
      [conductance, p.initialConductance !== 0],
      [initialCurrent, p.initialConductance !== 0 && p.drivingDifference !== 0],
      [output, p.initialConductance !== 0 && p.drivingDifference !== 0]
    ])
      if (nonzero && Math.abs(value) < 2 ** -1022)
        return precision(
          checked,
          'A nonzero derived conductance or current is below the supported normal numeric range.'
        );
    return {
      ...checked,
      status: 'valid',
      elapsedRatio,
      remainingFraction,
      lostFraction,
      conductance,
      initialCurrent,
      output: output === 0 ? 0 : output,
      currentDirection: output > 0 ? 'inward' : output < 0 ? 'outward' : 'zero current'
    };
  }
  const curveValue = (id, p, x) => {
    if (!has(id)) return null;
    const r = evaluate(id, { ...p, time: x });
    return r.valid ? r.output : null;
  };
  function canInterpolate(id, a, b) {
    const start = evaluate(id, a),
      end = evaluate(id, b);
    if (!start.valid || !end.valid) return false;
    const p = start.parameters,
      q = end.parameters;
    if (controls(id).every(c => p[c.key] === q[c.key])) return true;
    const stationaryPath =
      id === 'passive-membrane'
        ? start.initialOffset === 0 && end.initialOffset === 0
        : p.initialConductance === 0 && q.initialConductance === 0;
    if (stationaryPath) return true;
    // Near the subnormal limit, valid endpoint ratios can hide an underflowed
    // positive time during interpolation. Settle these exceptional traces.
    if ([start, end].some(r => r.parameters.time > 0 && r.elapsedRatio < 2 ** -1022)) return false;
    const maximumRatio = Math.max(start.elapsedRatio, end.elapsedRatio);
    const leastFraction = Math.exp(-maximumRatio);
    if (id === 'passive-membrane') {
      if (Math.sign(start.initialOffset) !== Math.sign(end.initialOffset)) return false;
      // A lower residual bound and an upper rounding bound certify the entire
      // straight control path. Endpoint validity alone can hide a precision hole.
      const leastResidual =
        Math.min(Math.abs(start.initialOffset), Math.abs(end.initialOffset)) * leastFraction;
      return leastResidual > Math.max(Math.abs(p.rest), Math.abs(q.rest)) * Number.EPSILON;
    }
    const leastConductance = Math.min(p.initialConductance, q.initialConductance) * leastFraction;
    if (leastConductance < 2 ** -1022) return false;
    if (p.drivingDifference === 0 && q.drivingDifference === 0) return true;
    if (Math.sign(p.drivingDifference) !== Math.sign(q.drivingDifference)) return false;
    return (
      leastConductance * Math.min(Math.abs(p.drivingDifference), Math.abs(q.drivingDifference)) >=
      2 ** -1022
    );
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
          : id === 'passive-membrane'
            ? [
                {
                  label: 'MEMBRANE VOLTAGE',
                  value: r.output,
                  note: 'mV on the fixed voltage ruler'
                },
                {
                  label: 'SIGNED RESIDUAL',
                  value: r.residual,
                  note: 'mV still separating voltage and rest'
                },
                {
                  label: 'FRACTION REMAINING',
                  value: r.remainingFraction,
                  note: 'exp(−t/τ), dimensionless'
                }
              ]
            : [
                {
                  label: 'INWARD-POSITIVE CURRENT',
                  value: r.output,
                  note: 'pA · ' + r.currentDirection
                },
                { label: 'CONDUCTANCE', value: r.conductance, note: 'nS, never negative' },
                {
                  label: 'FRACTION REMAINING',
                  value: r.remainingFraction,
                  note: 'exp(−t/τ), dimensionless'
                }
              ],
        insight: !r.valid
          ? r.errors.map(e => e.message).join(' ')
          : id === 'passive-membrane'
            ? 'Every time constant leaves the same fraction of the signed displacement from rest.'
            : 'Time reduces conductance. A nonzero current takes the sign of the driving difference.'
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
  const n = v => Number(v.toFixed(6));
  const f = v =>
    (v !== 0 && Math.abs(v) < 0.001
      ? v.toExponential(2)
      : Number(v.toPrecision(4)).toString()
    ).replace(/-/g, '−');
  const text = (x, y, s, color = C.ink, size = 17, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${esc(s)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}">${body}</g>`;
  function frame(id, body, o, caption) {
    const w = o.compact ? 360 : 760,
      key =
        'neural-decay-' +
        Array.from(String(o.id || id))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${key}-title ${key}-desc"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc><rect width="${w}" height="520" rx="16" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function geometry(id, p, r, o) {
    const w = o.compact ? 360 : 760,
      cx = w / 2,
      left = 45,
      right = w - 45,
      pin = o.baseline && evaluate(id, o.baseline);
    let body = text(
      cx,
      31,
      id === 'passive-membrane'
        ? 'Voltage relaxes toward rest'
        : 'Conductance sets current magnitude',
      C.ink,
      o.compact ? 18 : 25
    );
    const fractionX = left + r.remainingFraction * (right - left);
    body +=
      mark(
        'time tau elapsedRatio',
        text(
          cx,
          65,
          't / τ = ' + f(p.time) + ' / ' + f(p.tau) + ' = ' + f(r.elapsedRatio),
          C.cyan,
          19
        ),
        'input'
      ) +
      line(left, 120, right, 120, C.grid, 10) +
      mark(
        'remainingFraction',
        line(left, 120, fractionX, 120, C.gold, 10) +
          dot(
            fractionX,
            120,
            C.gold,
            'data-role="decay-fraction" data-value="' + r.remainingFraction + '"'
          ),
        'intermediate'
      ) +
      text(left, 148, '0', C.muted, 13) +
      text(right, 148, '1', C.muted, 13) +
      text(
        cx,
        94,
        id === 'passive-membrane'
          ? 'Fraction of initial displacement remaining'
          : 'Fraction of peak conductance remaining',
        C.gold,
        o.compact ? 14 : 17
      );
    if (id === 'passive-membrane') {
      const X = v => left + ((v + 80) / 40) * (right - left);
      body += line(left, 235, right, 235, C.muted);
      for (const v of [-80, -70, -60, -50, -40])
        body += line(X(v), 229, X(v), 242, C.muted) + text(X(v), 266, v, C.muted, 13);
      body +=
        text(cx, 296, 'Fixed voltage ruler · mV', C.muted, 14) +
        mark(
          'initial',
          dot(X(p.initial), 235, C.cyan, 'data-role="initial-voltage"') +
            text(cx, 182, 'Initial V₀ = ' + f(p.initial) + ' mV', C.cyan, 18),
          'input'
        ) +
        mark(
          'rest',
          line(X(p.rest), 210, X(p.rest), 255, C.gold, 3, 'data-role="resting-voltage"'),
          'input'
        ) +
        mark(
          'output',
          dot(
            X(r.output),
            235,
            C.mint,
            'data-role="membrane-voltage" data-value="' +
              r.output +
              '" data-millivolt-scale="' +
              (right - left) / 40 +
              '"'
          ),
          'output'
        ) +
        mark(
          'initialOffset',
          line(X(p.rest), 310, X(p.initial), 310, C.cyan, 3, 'data-role="initial-offset"')
        ) +
        mark(
          'residual',
          line(
            X(p.rest),
            340,
            X(r.output),
            340,
            C.mint,
            5,
            'data-role="signed-residual" data-value="' + r.residual + '"'
          ) + text(cx, 369, 'Residual: ' + f(r.residual) + ' mV', C.mint, 20)
        );
      if (pin?.valid)
        body += mark(
          'output',
          dot(
            X(pin.output),
            235,
            'none',
            'stroke="' +
              C.violet +
              '" stroke-width="3" data-role="pinned-voltage" data-value="' +
              pin.output +
              '"'
          ),
          'reference'
        );
      body +=
        mark(
          'output voltageChange',
          text(cx, 426, 'V(t) ≈ ' + f(r.output) + ' mV', C.mint, 26),
          'output'
        ) + mark('rest', text(cx, 467, 'Rest E = ' + f(p.rest) + ' mV', C.gold, 18), 'input');
      return frame(
        id,
        body,
        o,
        'Cyan marks the initial voltage, gold the fixed rest and mint the current voltage. The green segment measures signed residual on the same fixed voltage scale. Violet outlines the pinned voltage.'
      );
    }
    const gx = left + (r.conductance / 10) * (right - left),
      X = v => left + ((v + 400) / 1200) * (right - left),
      zero = X(0),
      end = X(r.output);
    body +=
      text(cx, 186, 'Conductance · nS', C.gold, 17) +
      line(left, 220, right, 220, C.grid, 12) +
      mark(
        'initialConductance',
        line(
          left,
          247,
          left + (p.initialConductance / 10) * (right - left),
          247,
          C.cyan,
          3,
          'data-role="peak-conductance"'
        ),
        'input'
      ) +
      mark(
        'conductance',
        line(
          left,
          220,
          gx,
          220,
          C.gold,
          12,
          'data-role="remaining-conductance" data-value="' +
            r.conductance +
            '" data-nanosiemens-scale="' +
            (right - left) / 10 +
            '"'
        )
      ) +
      text(left, 278, '0', C.muted, 13) +
      text(right, 278, '10 nS', C.muted, 13) +
      mark(
        'drivingDifference',
        text(cx, 309, 'ΔE = ' + f(p.drivingDifference) + ' mV', C.cyan, 19),
        'input'
      ) +
      line(left, 363, right, 363, C.grid) +
      line(zero, 349, zero, 378, C.muted) +
      text(left, 402, '−400', C.muted, 13) +
      text(zero, 402, '0', C.muted, 13) +
      text(right, 402, '800 pA', C.muted, 13) +
      mark(
        'output initialCurrent currentDirection',
        line(
          zero,
          363,
          end,
          363,
          C.mint,
          5,
          'data-role="signed-current" data-value="' +
            r.output +
            '" data-picoampere-scale="' +
            (right - left) / 1200 +
            '"'
        ) +
          (r.output === 0
            ? dot(zero, 363, C.mint)
            : `<path d="M${n(end - Math.sign(r.output) * 9)} 356L${n(end)} 363L${n(end - Math.sign(r.output) * 9)} 370" stroke="${C.mint}" stroke-width="3" fill="none"/>`),
        'output'
      );
    if (pin?.valid)
      body += mark(
        'output',
        line(
          X(pin.output),
          342,
          X(pin.output),
          384,
          C.violet,
          2,
          'stroke-dasharray="4 3" data-role="pinned-current" data-value="' + pin.output + '"'
        ),
        'reference'
      );
    body += mark(
      'output currentDirection',
      text(cx, 450, 'I(t) ≈ ' + f(r.output) + ' pA', C.mint, 26) +
        text(cx, 484, r.currentDirection, C.mint, 18),
      'output'
    );
    return frame(
      id,
      body,
      o,
      'Conductance has a fixed nonnegative 0–10 nS scale. Current has a separate fixed −400 to 800 pA scale: rightward is inward-positive, leftward is outward. Violet marks the actual pinned current.'
    );
  }
  function graph(id, p, r, o) {
    const d = get(id),
      axis = controls(id)[0],
      pin = o.baseline && evaluate(id, o.baseline);
    const points = q =>
      Array.from({ length: 121 }, (_, i) => {
        const x = (axis.max * i) / 120;
        return { x, y: curveValue(id, q, x) };
      });
    return Plot.render(
      {
        title: d.title,
        description: d.setting,
        x: { ...axis, value: p.time },
        y: { min: d.ymin, max: d.ymax, label: d.primaryLabel + ' (' + d.unit + ')' },
        series: [
          {
            id: 'current-decay',
            label: 'Current decay family',
            quantity:
              controls(id)
                .map(c => c.key)
                .join(' ') + ' output',
            color: C.mint,
            points: points(p)
          },
          ...(pin?.valid
            ? [
                {
                  id: 'pinned-decay',
                  label: 'Pinned decay family',
                  quantity: 'output',
                  color: C.violet,
                  dashed: true,
                  points: points(pin.parameters)
                }
              ]
            : [])
        ],
        current: [
          { x: p.time, y: r.output, label: d.primaryLabel, quantity: 'output', color: C.mint },
          ...(pin?.valid
            ? [
                {
                  x: pin.parameters.time,
                  y: pin.output,
                  label: 'Pinned value',
                  quantity: 'output',
                  color: C.violet
                }
              ]
            : [])
        ],
        notes: [
          id === 'passive-membrane'
            ? 'Voltage remains between the initial and resting values; axes stay fixed.'
            : 'Inward-positive current follows a fixed driving difference; axes stay fixed.'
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
          245,
          r.status === 'precision_failure'
            ? 'Numeric precision unavailable'
            : 'Choose supported physical inputs',
          C.gold,
          19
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
    render,
    canInterpolate
  });
});
