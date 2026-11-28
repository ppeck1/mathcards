/* Two bounded thermal experiments; the common host owns controls and time. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./plot-view.js') : root.AtlasPlotView);
  if (node) module.exports = api;
  root.AtlasThermalDynamics = api;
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
    'heat-conduction': {
      title: 'Heat conduction through a wall',
      axis: 'deltaT',
      unit: 'W',
      primaryLabel: 'Steady heat rate',
      expression: 'Q̇ = k A ΔT / L',
      setting:
        'Two thermostats hold the faces of one uniform wall at fixed temperatures. Adjust the difference, conductivity, face area or thickness and follow the steady heat rate through the wall.',
      limits:
        'Steady one-dimensional conduction through a homogeneous wall with constant conductivity and no internal heat generation. The cold face stays at 293 K and the hot face is 293 K plus a nonnegative difference. Geometry uses a square face of area A and one fixed physical projection. Surface heat flux and total heat rate are separate quantities. This is not a simulation of transient warming or of a real measured wall.',
      controls: [
        field('deltaT', 'Face temperature difference ΔT', 20, 0, 40, 0.2, 'K'),
        field('conductivity', 'Thermal conductivity k', 2, 0.1, 2, 0.01, 'W/(m·K)'),
        field('area', 'Square face area A', 0.5, 0.1, 1, 0.01, 'm²'),
        field('thickness', 'Wall thickness L', 0.2, 0.1, 1, 0.01, 'm')
      ]
    },
    'heat-engine-efficiency': {
      title: 'Heat-engine efficiency and its ceiling',
      axis: 'reversibleFraction',
      unit: 'J',
      primaryLabel: 'Work delivered per cycle',
      expression: 'η = r(1 − T_c/T_h); W_out = η Q_h',
      setting:
        'A model heat engine takes heat from a hot reservoir, delivers work and rejects the remainder to a cold reservoir. Compare a chosen fraction of the Carnot ceiling while keeping the energy ledger balanced.',
      limits:
        'Each completed cycle takes positive heat Q_h from a reservoir at T_h and rejects Q_c to a reservoir at T_c, with T_h>T_c>0 in kelvin. The original parameter r specifies a hypothetical fraction of the Carnot efficiency; it is not an empirical cycle law. All energies are per cycle, not powers. Reservoir entropy production is distinguished from the zero entropy change of a cyclic engine. No particular engine mechanism or heat-transfer rate is modeled.',
      controls: [
        field(
          'reversibleFraction',
          'Fraction of Carnot ceiling r',
          0.6,
          0,
          1,
          0.01,
          'dimensionless'
        ),
        field('hotTemperature', 'Hot reservoir temperature T_h', 600, 400, 800, 5, 'K'),
        field('coldTemperature', 'Cold reservoir temperature T_c', 300, 250, 350, 2, 'K'),
        field('heatInput', 'Heat absorbed per cycle Q_h', 200, 100, 400, 5, 'J')
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions)),
    has = id => typeof id === 'string' && Object.hasOwn(definitions, id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown thermal experiment.');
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
        errors: [{ field: 'parameters', message: 'Use the declared thermal input object.' }],
        warnings: []
      };
    for (const key of Object.keys(input))
      if (!get(id).controls.some(c => c.key === key))
        errors.push({ field: key, message: 'Unknown input.' });
    for (const c of get(id).controls) {
      const value = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (typeof value !== 'number' || !Number.isFinite(value) || value < c.min || value > c.max)
        errors.push({
          field: c.key,
          message: 'Use a finite value within the declared physical range.'
        });
      else parameters[c.key] = value === 0 ? 0 : value;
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
    if (id === 'heat-conduction') {
      const coldTemperature = 293,
        hotTemperature = coldTemperature + p.deltaT,
        faceSide = Math.sqrt(p.area),
        temperatureGradient = -p.deltaT / p.thickness,
        heatFlux = -p.conductivity * temperatureGradient,
        heatRate = heatFlux * p.area,
        thermalResistance = p.thickness / (p.conductivity * p.area);
      if (
        p.deltaT > 0 &&
        (hotTemperature === coldTemperature || heatRate < 2 ** -1022 || heatFlux < 2 ** -1022)
      )
        return precision(
          checked,
          'The positive temperature difference or heat transfer cannot be represented reliably at this input scale.'
        );
      return {
        ...checked,
        status: 'valid',
        output: heatRate,
        heatRate,
        heatFlux,
        thermalResistance,
        temperatureGradient: temperatureGradient === 0 ? 0 : temperatureGradient,
        faceSide,
        coldTemperature,
        hotTemperature
      };
    }
    const carnotEfficiency = (p.hotTemperature - p.coldTemperature) / p.hotTemperature,
      efficiency = p.reversibleFraction * carnotEfficiency,
      work = efficiency * p.heatInput,
      rejectedHeat = p.heatInput - work,
      entropyProduction =
        (p.heatInput * (1 - p.reversibleFraction) * (p.hotTemperature - p.coldTemperature)) /
        (p.hotTemperature * p.coldTemperature);
    if (
      p.reversibleFraction > 0 &&
      (efficiency < 2 ** -1022 || work < 2 ** -1022 || rejectedHeat === p.heatInput)
    )
      return precision(
        checked,
        'The positive work contribution cannot be resolved in this finite numerical energy ledger.'
      );
    return {
      ...checked,
      status: 'valid',
      output: work,
      work,
      rejectedHeat,
      efficiency,
      carnotEfficiency,
      entropyProduction,
      hotEntropyChange: -p.heatInput / p.hotTemperature,
      coldEntropyChange: rejectedHeat / p.coldTemperature,
      engineEntropyChange: 0
    };
  }
  const f = v =>
    typeof v === 'number' && Number.isFinite(v)
      ? Number(v.toPrecision(6)).toString().replace('-', '−')
      : 'Unavailable';
  function readout(id, p, r) {
    if (!r.valid)
      return {
        expression: 'Thermal reading unavailable',
        stats: [],
        insight: r.errors.map(e => e.message).join(' ')
      };
    return id === 'heat-conduction'
      ? {
          expression: 'Q̇ ≈ ' + f(r.output) + ' W',
          stats: [
            {
              label: 'Hot face',
              value: r.hotTemperature,
              note: 'Absolute face temperature in kelvin; the cold face stays at 293 K.'
            },
            {
              label: 'Heat flux',
              value: r.heatFlux,
              note: 'Watts per square metre, distinct from total heat rate in watts.'
            },
            {
              label: 'Thermal resistance',
              value: r.thermalResistance,
              note: 'Kelvin per watt; larger resistance means less rate for a fixed temperature difference.'
            }
          ],
          insight:
            'Thicker walls reduce the rate. A larger face increases the rate without changing the temperature gradient.'
        }
      : {
          expression: 'Work per cycle ≈ ' + f(r.output) + ' J',
          stats: [
            {
              label: 'Efficiency η',
              value: r.efficiency,
              note: 'Work divided by absorbed heat; dimensionless.'
            },
            {
              label: 'Carnot ceiling',
              value: r.carnotEfficiency,
              note: 'The reversible upper bound at these two absolute reservoir temperatures.'
            },
            {
              label: 'Rejected heat',
              value: r.rejectedHeat,
              note: 'Joules delivered to the cold reservoir in one completed cycle.'
            },
            {
              label: 'Reservoir entropy produced',
              value: r.entropyProduction,
              note: 'Joules per kelvin per cycle; the cyclic engine itself has zero net entropy change.'
            }
          ],
          insight:
            p.reversibleFraction === 1
              ? 'At the declared reversible ceiling, total reservoir entropy production is zero.'
              : p.reversibleFraction === 0
                ? 'All input heat goes to the cold reservoir; no work is delivered.'
                : 'The chosen fraction stays below the reversible ceiling and leaves nonnegative reservoir entropy production.'
        };
  }
  const specs = id => {
    const { controls: ignored, ...d } = get(id);
    return {
      ...d,
      views: ['geometry', 'graph'],
      rendererId: id + '-visual-model',
      sweeps: controls(id).map(({ key, label, min, max, step }) => ({
        key,
        label,
        min,
        max,
        step
      })),
      readout: (p, r) => readout(id, p, r)
    };
  };
  const curveValue = (id, p, value) => {
    const r = evaluate(id, { ...p, [get(id).axis]: value });
    return r.valid ? r.output : null;
  };
  function temperatureAt(p, x) {
    const checked = validateParams('heat-conduction', p);
    if (!checked.valid || !Number.isFinite(x) || x < 0 || x > checked.parameters.thickness)
      return null;
    return 293 + checked.parameters.deltaT * (1 - x / checked.parameters.thickness);
  }
  const C = {
    bg: '#111e2b',
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#294352',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    violet: '#b8a1ff',
    warm: '#ffb08a',
    mint: '#c6f276'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(5)),
    scope = v =>
      Array.from(String(v))
        .map(c => (/^[A-Za-z0-9-]$/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
        .join('');
  const text = (x, y, value, color = C.ink, size = 18, anchor = 'start') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (x, y, xx, yy, color = C.grid, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(xx)}" y2="${n(yy)}" stroke="${color}" ${/(?:^|\s)stroke-width\s*=/.test(extra) ? '' : 'stroke-width="2" '}${extra}/>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate', value = '') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}"${value !== '' ? ' data-value="' + esc(value) + '"' : ''}>${body}</g>`;
  const polygon = (points, color, extra = '') =>
    `<polygon points="${points.map(p => p.map(n).join(',')).join(' ')}" fill="${color}" ${extra}/>`;
  function frame(id, body, o, caption) {
    const key = 'thermal-' + scope(o.id || id),
      w = o.compact ? 360 : 760,
      h = o.compact ? 520 : 450;
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${key}-title ${key}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc><rect width="${w}" height="${h}" rx="18" fill="${C.bg}"/><g font-family="Inter, system-ui, sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  const temperatureColor = t => {
    const u = Math.max(0, Math.min(1, (t - 293) / 40));
    return `rgb(${Math.round(70 + 180 * u)},${Math.round(162 - 12 * u)},${Math.round(212 - 92 * u)})`;
  };
  function conduction(p, r, o) {
    const compact = !!o.compact,
      S = compact ? 135 : 180,
      origin = [compact ? 110 : 135, compact ? 290 : 350],
      project = (x, y, z) => [
        origin[0] + S * (x - 0.35 * y),
        origin[1] - S * (z + 0.18 * x + 0.2 * y)
      ],
      side = r.faceSide;
    let body = text(
      compact ? 180 : 30,
      32,
      compact ? 'Steady heat through a wall' : get('heat-conduction').title,
      C.ink,
      compact ? 21 : 27,
      compact ? 'middle' : 'start'
    );
    body += text(
      compact ? 180 : 30,
      62,
      'Fixed projection · metres',
      C.muted,
      compact ? 16 : 18,
      compact ? 'middle' : 'start'
    );
    const face = x =>
      [
        [x, 0, 0],
        [x, side, 0],
        [x, side, side],
        [x, 0, side]
      ].map(v => project(...v));
    body += mark(
      'area faceSide hotTemperature',
      polygon(
        face(0),
        temperatureColor(r.hotTemperature),
        'stroke="' + C.warm + '" stroke-width="2"'
      ),
      'input',
      p.area
    );
    for (let j = 0; j < 12; j++) {
      const x0 = (p.thickness * j) / 12,
        x1 = (p.thickness * (j + 1)) / 12,
        x = (x0 + x1) / 2,
        t = temperatureAt(p, x);
      body += mark(
        'deltaT thickness temperatureGradient',
        polygon(
          [
            [x0, 0, 0],
            [x1, 0, 0],
            [x1, 0, side],
            [x0, 0, side]
          ].map(v => project(...v)),
          temperatureColor(t),
          'data-temperature="' + t + '"'
        ) +
          polygon(
            [
              [x0, 0, side],
              [x1, 0, side],
              [x1, side, side],
              [x0, side, side]
            ].map(v => project(...v)),
            temperatureColor(t),
            'fill-opacity=".72"'
          ),
        'intermediate'
      );
    }
    body += mark(
      'coldTemperature',
      polygon(
        face(p.thickness),
        temperatureColor(293),
        'fill-opacity=".8" stroke="' + C.cyan + '" stroke-width="2"'
      ),
      'reference',
      293
    );
    const warmLabel = project(0, side / 2, side / 2);
    body += mark(
      'area faceSide',
      text(warmLabel[0] - 5, warmLabel[1], 'A', C.ink, 22, 'middle'),
      'input'
    );
    const a = project(0, 0, -0.12),
      b = project(p.thickness, 0, -0.12);
    body += mark(
      'thickness',
      line(...a, ...b, C.gold) +
        text((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 22, 'L', C.gold, 19, 'middle'),
      'input',
      p.thickness
    );
    const pinned = o.baseline && evaluate('heat-conduction', o.baseline);
    if (pinned?.valid) {
      const q = pinned.parameters,
        t = pinned.faceSide;
      body += mark(
        'area thickness',
        polygon(
          [
            [0, 0, 0],
            [q.thickness, 0, 0],
            [q.thickness, 0, t],
            [0, 0, t]
          ].map(v => project(...v)),
          'none',
          'stroke="' + C.violet + '" stroke-width="2" stroke-dasharray="6 5"'
        ),
        'reference'
      );
    }
    const x0 = compact ? 30 : 440,
      width = compact ? 300 : 280,
      y0 = compact ? 420 : 240,
      height = compact ? 50 : 125,
      px = x => x0 + width * x,
      py = t => y0 - (height * (t - 293)) / 40;
    body += mark(
      'coldTemperature hotTemperature deltaT temperatureGradient thickness',
      text(x0, y0 - height - 15, 'Temperature profile · K', C.ink, compact ? 16 : 18) +
        line(x0, y0 - height, x0, y0) +
        line(x0, y0, x0 + width, y0) +
        line(px(0), py(r.hotTemperature), px(p.thickness), py(293), C.warm, 'stroke-width="3"') +
        text(x0, y0 + 23, '0', C.muted, 15) +
        text(x0 + width, y0 + 23, '1 m', C.muted, 15, 'end') +
        text(x0 - 4, y0 - 5, '293', C.muted, 14, 'end') +
        text(x0 - 4, y0 - height + 5, '333', C.muted, 14, 'end'),
      'intermediate'
    );
    if (pinned?.valid)
      body += mark(
        'temperatureGradient',
        line(
          px(0),
          py(pinned.hotTemperature),
          px(pinned.parameters.thickness),
          py(293),
          C.violet,
          'stroke-dasharray="6 5"'
        ),
        'reference'
      );
    const meterY = compact ? 480 : 340;
    body += mark(
      'output heatRate conductivity area deltaT thickness',
      text(x0, meterY - 18, 'Heat rate Q̇ · W', C.gold, compact ? 17 : 20) +
        rect(x0, meterY, width, 13, C.grid) +
        rect(
          x0,
          meterY,
          (width * r.output) / 800,
          13,
          C.gold,
          'data-role="heat-rate" data-rate="' + r.output + '"'
        ) +
        text(x0, meterY + 35, '0', C.muted, 14) +
        text(x0 + width, meterY + 35, '800 W', C.muted, 14, 'end'),
      'output',
      r.output
    );
    if (pinned?.valid)
      body += mark(
        'output heatRate',
        line(
          x0,
          meterY + 19,
          x0 + (width * pinned.output) / 800,
          meterY + 19,
          C.violet,
          'stroke-width="3"'
        ),
        'reference',
        pinned.output
      );
    return frame(
      'heat-conduction',
      body,
      o,
      'The square face has physical area A and side length √A. Wall thickness and face dimensions share a fixed world scale before projection. The color and temperature profile use fixed 293–333 K bounds; the heat-rate bar uses 0–800 W. ' +
        (pinned?.valid ? 'Violet retains the pinned wall, profile and heat rate. ' : '') +
        'Thermostats maintain the stated face temperatures.'
    );
  }
  function engine(p, r, o) {
    const compact = !!o.compact,
      maxH = compact ? 120 : 180,
      base = compact ? 215 : 290,
      left = compact ? 65 : 80,
      right = compact ? 225 : 270,
      barW = compact ? 70 : 100;
    let body = text(
      compact ? 180 : 30,
      32,
      compact ? 'A cycle’s heat and work' : get('heat-engine-efficiency').title,
      C.ink,
      compact ? 22 : 27,
      compact ? 'middle' : 'start'
    );
    for (const [x, t, label, keys, color] of [
      [left, p.hotTemperature, 'Hot T_h', 'hotTemperature carnotEfficiency', C.warm],
      [right, p.coldTemperature, 'Cold T_c', 'coldTemperature carnotEfficiency', C.cyan]
    ])
      body += mark(
        keys,
        text(x + barW / 2, compact ? 70 : 83, label, color, compact ? 17 : 20, 'middle') +
          rect(x, base - maxH, barW, maxH, C.grid) +
          rect(
            x,
            base - (maxH * t) / 800,
            barW,
            (maxH * t) / 800,
            color,
            'data-temperature="' + t + '"'
          ) +
          line(x - 4, base, x + barW + 4, base, C.muted),
        'input',
        t
      );
    body += text(
      compact ? 180 : 225,
      compact ? 243 : 322,
      'Temperature · K · fixed 0–800',
      C.muted,
      compact ? 15 : 17,
      'middle'
    );
    const x = compact ? 30 : 425,
      width = compact ? 300 : 295,
      rows = compact ? [345, 400, 455] : [120, 215, 310];
    for (const [y, value, label, keys, color] of [
      [rows[0], p.heatInput, 'Heat absorbed Q_h', 'heatInput', C.warm],
      [
        rows[1],
        r.work,
        'Work delivered W_out',
        'output work efficiency reversibleFraction',
        C.gold
      ],
      [rows[2], r.rejectedHeat, 'Heat rejected Q_c', 'rejectedHeat', C.cyan]
    ]) {
      body += mark(
        keys,
        text(x, y - 17, label + ' · J', color, compact ? 17 : 20) +
          rect(x, y, width, 14, C.grid) +
          rect(x, y, (width * value) / 400, 14, color, 'data-energy="' + value + '"'),
        keys === 'heatInput' ? 'input' : 'output',
        value
      );
    }
    const pinned = o.baseline && evaluate('heat-engine-efficiency', o.baseline);
    if (pinned?.valid)
      for (const [y, value] of [
        [rows[0], pinned.parameters.heatInput],
        [rows[1], pinned.work],
        [rows[2], pinned.rejectedHeat]
      ])
        body += mark(
          'output work rejectedHeat heatInput',
          line(x, y + 18, x + (width * value) / 400, y + 18, C.violet, 'stroke-width="3"'),
          'reference',
          value
        );
    body += text(
      x,
      compact ? 505 : 365,
      'One energy scale: 0–400 J per cycle',
      C.muted,
      compact ? 15 : 16
    );
    const sx = compact ? 30 : 55,
      sy = compact ? 291 : 390,
      sw = compact ? 300 : 310;
    body += mark(
      'entropyProduction',
      text(
        sx,
        sy - 16,
        compact ? 'Entropy produced · 0–1.1 J/K' : 'Reservoir entropy produced · J/K',
        C.mint,
        compact ? 16 : 18
      ) +
        rect(sx, sy, sw, 8, C.grid) +
        rect(
          sx,
          sy,
          (sw * r.entropyProduction) / 1.1,
          8,
          C.mint,
          'data-entropy="' + r.entropyProduction + '"'
        ) +
        (compact
          ? ''
          : text(sx, sy + 26, '0', C.muted, 14) +
            text(sx + sw, sy + 26, '1.1 J/K', C.muted, 14, 'end')),
      'intermediate',
      r.entropyProduction
    );
    return frame(
      'heat-engine-efficiency',
      body,
      o,
      'Reservoir bars compare absolute kelvin temperatures on the same 0–800 K scale. Heat and work bars use a separate common 0–400 J scale for one cycle: heat absorbed equals work delivered plus heat rejected. The entropy cue measures total reservoir production on 0–1.1 J/K; the cyclic engine has zero net entropy change. ' +
        (pinned?.valid ? 'Violet marks the pinned per-cycle energies. ' : '') +
        'The fraction r selects the stated share of the Carnot ceiling.'
    );
  }
  function graph(id, p, r, o) {
    const d = get(id),
      c = d.controls.find(x => x.key === d.axis),
      samples = Array.from({ length: 81 }, (_, i) => c.min + ((c.max - c.min) * i) / 80),
      seriesFor = (params, key, label, color) => ({
        id: key,
        label,
        color,
        quantity: d.axis + ' output',
        points: samples.map(x => ({ x, y: curveValue(id, params, x) }))
      });
    const series = [seriesFor(p, 'current', d.primaryLabel, C.gold)],
      current = [
        {
          x: p[d.axis],
          y: r.output,
          label: 'Current reading',
          color: C.cyan,
          quantity: d.axis + ' output',
          draggable: o.sceneControl !== false
        }
      ],
      pin = o.baseline && evaluate(id, o.baseline);
    if (pin?.valid) {
      series.push(seriesFor(pin.parameters, 'pinned', 'Pinned other inputs', C.violet));
      current.push({
        x: pin.parameters[d.axis],
        y: pin.output,
        label: 'Pinned reading',
        color: C.violet,
        quantity: 'output'
      });
    }
    return Plot.render(
      {
        title: d.title,
        description:
          id === 'heat-conduction'
            ? 'Steady heat rate varies with the maintained temperature difference; the other wall inputs stay fixed.'
            : 'Work per cycle varies with the chosen fraction of the Carnot efficiency; reservoir temperatures and absorbed heat stay fixed.',
        x: { key: d.axis, label: c.label, min: c.min, max: c.max, value: p[d.axis], step: c.step },
        y: {
          label: d.primaryLabel + ' · ' + d.unit,
          min: 0,
          max: id === 'heat-conduction' ? 820 : 300
        },
        series,
        current,
        notes: [
          id === 'heat-conduction'
            ? 'A watt is a joule per second. Total heat rate differs from surface heat flux.'
            : 'Joules per cycle are energy, not power. r=1 is the declared reversible ceiling.'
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
        text(25, 65, 'Thermal reading unavailable', C.gold, o.compact ? 22 : 28) +
          text(
            25,
            112,
            r.status === 'precision_failure'
              ? 'The change is below numerical resolution.'
              : 'Choose inputs in the declared ranges.',
            C.ink,
            o.compact ? 16 : 20
          ),
        o,
        r.errors.map(e => e.message).join(' ')
      );
    return o.view === 'graph'
      ? graph(id, r.parameters, r, o)
      : id === 'heat-conduction'
        ? conduction(r.parameters, r, o)
        : engine(r.parameters, r, o);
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
    temperatureAt
  });
});
