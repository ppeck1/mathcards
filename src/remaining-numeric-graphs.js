/* Remaining numeric graphs retain each lesson's mathematical coordinates. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./plot-view.js') : root.AtlasPlotView
  );
  if (node) module.exports = api;
  root.AtlasRemainingNumericGraphs = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Models, Plot) {
  'use strict';
  const IDS = Object.freeze([
    'probability-distribution',
    'limit',
    'numeral-system',
    'inverse-function',
    'geometric-series',
    'floor-ceiling',
    'channel-capacity'
  ]);
  const C = Object.freeze({
    navy: '#111e2b',
    mint: '#c6f276',
    cyan: '#77d8e8',
    gold: '#f2ca76',
    violet: '#b6a3f0',
    orange: '#ffb08a',
    muted: '#91a5b5',
    grid: '#294050',
    white: '#f3f8fb'
  });
  const has = id => IDS.includes(id);
  const finite = Number.isFinite;
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = value => Number(value.toFixed(5));
  const f = value => Number(value.toPrecision(4)).toString().replace('e+', 'e');
  function evaluate(id, parameters) {
    try {
      const r = Models.evaluate(id, parameters);
      return r.valid ? r : null;
    } catch (_) {
      return null;
    }
  }
  function snapshot(id, parameters, shape) {
    if (!parameters || typeof parameters !== 'object' || Array.isArray(parameters)) return null;
    const keys = Object.keys(shape),
      descriptors = Object.getOwnPropertyDescriptors(parameters);
    if (
      Reflect.ownKeys(descriptors).length !== keys.length ||
      keys.some(
        key => !Object.hasOwn(descriptors, key) || !Object.hasOwn(descriptors[key], 'value')
      )
    )
      return null;
    return evaluate(id, parameters);
  }
  function contexts(id, result, options) {
    const values = [
        result.parameters,
        ...(options.baseline ? [options.baseline] : []),
        ...(Array.isArray(options.graphPeers) ? options.graphPeers : [])
      ],
      seen = new Map();
    for (const p of values) {
      const r = snapshot(id, p, result.parameters);
      if (r) seen.set(JSON.stringify(r.parameters), r);
    }
    return [...seen.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, r]) => r);
  }
  function entries(id, result, options) {
    const pin = options.baseline && snapshot(id, options.baseline, result.parameters);
    return [
      { r: result, prefix: '', color: C.gold },
      ...(pin ? [{ r: pin, prefix: 'Pinned ', color: C.orange }] : [])
    ];
  }
  function add(spec, entry, id, label, points, quantity, extra = {}) {
    spec.series.push({
      id: (entry.prefix ? 'pinned-' : '') + id,
      label: entry.prefix + label,
      color: entry.color,
      quantity,
      points,
      dashed: !!entry.prefix,
      ...extra
    });
  }
  function marker(spec, entry, id, label, x, y, quantity, open = false, color = entry.color) {
    spec.markers.push({
      id: (entry.prefix ? 'pinned-' : '') + id,
      label: entry.prefix + label,
      x,
      y,
      quantity,
      color,
      open
    });
  }
  function current(spec, entry, label, x, y, quantity, draggable = false) {
    spec.current.push({
      label: entry.prefix + label,
      x,
      y,
      quantity,
      color: entry.color,
      draggable: draggable && !entry.prefix
    });
  }
  function base(title, description, x, y, notes = []) {
    return { valid: true, title, description, x, y, series: [], markers: [], current: [], notes };
  }
  function distribution(result, options) {
    const spec = base(
      'Probability at whole book counts',
      'Each stem and dot is P(X=x), at one possible whole-number outcome. Moving q or r redistributes mass; the horizontal outcomes stay 0, 1 and 2.',
      { key: '', label: 'Returned books x', min: 0, max: 2, unit: 'books', ticks: [0, 1, 2] },
      { label: 'Probability P(X=x)', min: 0, max: 1, unit: '1' },
      ['The three masses sum to one. No line interpolates probability between whole book counts.']
    );
    for (const e of entries('probability-distribution', result, options)) {
      const points = e.r.rows.map(row => ({ x: row.outcome, y: row.probability }));
      add(spec, e, 'masses', 'Outcome probability', points, 'probabilities p0 p1 p2', {
        dots: true
      });
      add(
        spec,
        e,
        'stems',
        'Probability stems',
        points.flatMap(p => [{ x: p.x, y: 0 }, p, { x: p.x, y: null }]),
        'probabilities p0 p1 p2'
      );
      current(spec, e, 'Probability of two books', 2, e.r.p2, 'p2 output oneChance twoShare');
    }
    return spec;
  }
  function numeral(result, options) {
    const spec = base(
      'Place contributions',
      'Each whole place index j contributes digit × baseʲ items. The contributions sum to the same item count even when the base changes.',
      { key: '', label: 'Place index j', min: 0, max: 5, unit: 'place', ticks: [0, 1, 2, 3, 4, 5] },
      { label: 'Contribution dⱼbʲ (items)', min: 0, max: 63, unit: 'items', ticks: [0, 32, 63] },
      [
        'All six places are shown. Missing leading digits have zero contribution. Stems compare contributions, not a continuous function of place index.'
      ]
    );
    for (const e of entries('numeral-system', result, options)) {
      const points = Array.from({ length: 6 }, (_, j) => ({
        x: j,
        y: e.r.places[j]?.contribution || 0
      }));
      add(spec, e, 'contributions', 'Place contribution', points, 'base places value output', {
        dots: true
      });
      add(
        spec,
        e,
        'stems',
        'Contribution stems',
        points.flatMap(p => [{ x: p.x, y: 0 }, p, { x: p.x, y: null }]),
        'base places value output'
      );
    }
    return spec;
  }
  function limit(result, options) {
    const all = contexts('limit', result, options),
      xmin = Math.min(...all.map(r => r.parameters.a - 1.2)),
      xmax = Math.max(...all.map(r => r.parameters.a + 1.2));
    const values = [];
    for (const r of all) {
      const p = r.parameters;
      values.push(r.leftLimit, r.rightLimit, r.leftValue, r.rightValue);
      if (r.functionAtPoint !== null) values.push(r.functionAtPoint);
      if (p.mode === 'removable') values.push(xmin + p.a, xmax + p.a);
    }
    const lo = Math.min(...values),
      hi = Math.max(...values),
      pad = Math.max(0.4, (hi - lo) * 0.12);
    const spec = base(
      'Limits from both sides',
      'The left and right branches approach the hollow endpoint levels. A filled point, when present, is the actual value f(a). The two-sided limit can fail even though f(a) is defined.',
      { key: '', label: 'Function input x', min: xmin, max: xmax, unit: '1' },
      { label: 'Function value f(x)', min: lo - pad, max: hi + pad, unit: 'units' },
      [
        'h controls the distance of the two probes, not the x-axis coordinate. Use its regular control to move both probes. Finite probes illustrate the stated algebraic families; they are not a proof of a general limit.'
      ]
    );
    const epsilon = (xmax - xmin) * 1e-9;
    for (const e of entries('limit', result, options)) {
      const r = e.r,
        p = r.parameters,
        a = p.a,
        removable = p.mode === 'removable';
      add(
        spec,
        e,
        'left-branch',
        'Left function branch',
        [
          { x: xmin, y: removable ? xmin + a : r.leftLimit },
          { x: a - epsilon, y: removable ? 2 * a - epsilon : r.leftLimit }
        ],
        'a mode leftLimit'
      );
      add(
        spec,
        e,
        'right-branch',
        'Right function branch',
        [
          { x: a + epsilon, y: removable ? 2 * a + epsilon : r.rightLimit },
          { x: xmax, y: removable ? xmax + a : r.rightLimit }
        ],
        'a mode rightLimit'
      );
      marker(spec, e, 'left-end', 'Excluded left endpoint', a, r.leftLimit, 'leftLimit', true);
      if (!removable)
        marker(
          spec,
          e,
          'right-end',
          'Excluded right endpoint',
          a,
          r.rightLimit,
          'rightLimit',
          true
        );
      if (r.functionAtPoint !== null)
        marker(
          spec,
          e,
          'defined-value',
          'Defined value f(a)',
          a,
          r.functionAtPoint,
          'functionAtPoint'
        );
      current(spec, e, 'Left probe', r.leftX, r.leftValue, 'h leftX leftValue');
      current(spec, e, 'Right probe', r.rightX, r.rightValue, 'h rightX rightValue');
    }
    return spec;
  }
  function series(result, options) {
    const all = contexts('geometric-series', result, options),
      values = all.flatMap(r => [0, ...r.partialSums]),
      lo = Math.min(0, ...values),
      hi = Math.max(4, ...values),
      pad = (hi - lo) * 0.12;
    const spec = base(
      'Partial sums after whole commands',
      'Dots are signed partial sums Sₖ after whole commands, beginning with the empty sum S₀=0. No fractional command is invented.',
      { key: '', label: 'Commands added k', min: 0, max: 12, unit: 'commands', ticks: [0, 6, 12] },
      { label: 'Signed displacement Sₖ (cm)', min: lo - pad, max: hi + pad, unit: 'cm' },
      [
        'Changing n determines how many partial sums are present. Negative ratios can alternate the corrections. A finite sum exists at r=1 and beyond; an infinite sum exists only when |r|<1. A convergent limit outside the finite-sum viewing range is omitted.'
      ]
    );
    for (const e of entries('geometric-series', result, options)) {
      const points = [0, ...e.r.partialSums].map((y, x) => ({ x, y }));
      add(
        spec,
        e,
        'partial-sums',
        'Whole-command partial sums',
        points,
        'first ratio terms partialSums output',
        { dots: true }
      );
      if (e.r.convergent && e.r.infiniteSum >= spec.y.min && e.r.infiniteSum <= spec.y.max)
        add(
          spec,
          e,
          'infinite-limit',
          'Infinite sum limit',
          [
            { x: 0, y: e.r.infiniteSum },
            { x: 12, y: e.r.infiniteSum }
          ],
          'infiniteSum',
          { dashed: true, color: e.prefix ? C.orange : C.mint }
        );
      current(
        spec,
        e,
        'Current finite sum',
        e.r.parameters.terms,
        e.r.output,
        'terms partialSums output'
      );
    }
    return spec;
  }
  // Decimal thresholds follow the same shortest-input-decimal interpretation as
  // the model. Avoid 1.1 * 3 becoming the different input 3.3000000000000003.
  function threshold(capacity, count) {
    const [mantissa, power = '0'] = String(capacity).split('e'),
      places = (mantissa.split('.')[1] || '').length - Number(power),
      digits = BigInt(mantissa.replace('.', '')) * BigInt(count);
    return Number(String(digits) + 'e' + String(-places));
  }
  function containers(result, options) {
    const spec = base(
      'Whole-container thresholds',
      'Each horizontal segment is a constant number of needed containers. Its hollow left endpoint is excluded and its filled right endpoint is included. Zero liquid needs zero containers.',
      {
        key: 'amount',
        label: 'Liquid volume v',
        min: 0,
        max: 30,
        step: 0.25,
        value: result.parameters.amount,
        unit: 'L'
      },
      {
        label: 'Containers needed ⌈v/c⌉',
        min: 0,
        max: 30,
        unit: 'containers',
        ticks: [0, 10, 20, 30]
      },
      [
        'Capacity c stays fixed along each step graph. No diagonal connector invents a fractional container count. Floor and ceiling agree at an exact integer quotient.'
      ]
    );
    for (const e of entries('floor-ceiling', result, options)) {
      const capacity = e.r.parameters.capacity,
        points = [];
      for (let count = 1; count <= 30; count++) {
        const a = threshold(capacity, count - 1),
          b = Math.min(30, threshold(capacity, count));
        if (a >= 30) break;
        const epsilon = Math.min(capacity * 1e-9, (b - a) / 4);
        points.push({ x: a + epsilon, y: count }, { x: b, y: count }, { x: b, y: null });
        marker(
          spec,
          e,
          'step-open-' + count,
          'Excluded step endpoint',
          a,
          count,
          'capacity needed output',
          true
        );
        marker(
          spec,
          e,
          'step-closed-' + count,
          'Included step endpoint',
          b,
          count,
          'capacity needed output'
        );
      }
      add(spec, e, 'needed-steps', 'Needed containers', points, 'amount capacity needed output');
      marker(spec, e, 'zero', 'Zero liquid', 0, 0, 'amount needed output');
      current(
        spec,
        e,
        'Containers needed',
        e.r.parameters.amount,
        e.r.needed,
        'amount needed output',
        true
      );
    }
    return spec;
  }
  function capacity(result, options) {
    const spec = base(
      'A channel limit and a chosen input mix',
      'Capacity C is the best mutual information per use of the stated binary symmetric channel. The second curve is the information I supplied by the chosen input probability q.',
      {
        key: 'errorChance',
        label: 'Flip probability p',
        min: 0,
        max: 1,
        step: 0.01,
        value: result.parameters.errorChance,
        unit: '1'
      },
      { label: 'Information per channel use', min: 0, max: 1, unit: 'bit/use' },
      [
        'At p=½ both curves are zero. At p=0 and p=1 a known channel is invertible. Capacity is an asymptotic bound, not the success chance of an individual message.'
      ]
    );
    for (const e of entries('channel-capacity', result, options)) {
      const samples = Array.from({ length: 201 }, (_, i) => {
        const x = i / 200;
        return { x, r: Models.evaluate('channel-capacity', { ...e.r.parameters, errorChance: x }) };
      });
      add(
        spec,
        e,
        'capacity',
        'Capacity C',
        samples.map(({ x, r }) => ({ x, y: r.capacity })),
        'errorChance capacity output',
        { color: e.prefix ? C.orange : C.mint }
      );
      add(
        spec,
        e,
        'information',
        'Chosen-mix information I',
        samples.map(({ x, r }) => ({ x, y: r.mutualInformation })),
        'errorChance inputChance mutualInformation'
      );
      current(
        spec,
        { ...e, color: e.prefix ? C.orange : C.mint },
        'Capacity',
        e.r.parameters.errorChance,
        e.r.capacity,
        'errorChance capacity output',
        true
      );
      current(
        spec,
        e,
        'Chosen-mix information',
        e.r.parameters.errorChance,
        e.r.mutualInformation,
        'errorChance inputChance mutualInformation'
      );
    }
    return spec;
  }
  function inverse(result, options) {
    const all = contexts('inverse-function', result, options),
      range =
        Math.max(8, ...all.flatMap(r => [Math.abs(r.output), Math.abs(r.parameters.reading)])) *
        1.15;
    const rect = options.compact
      ? { x: 64, y: 90, width: 260, height: 260 }
      : { x: 90, y: 84, width: 350, height: 350 };
    const spec = base(
      'Swap the coordinates',
      'Equal centimetre scales on both axes make reflection across y=x literal. Cyan is the forward calibration; gold is its inverse. Their marked ordered pairs exchange coordinates.',
      { key: '', label: 'First coordinate (cm)', min: -range, max: range, unit: 'cm' },
      { label: 'Second coordinate (cm)', min: -range, max: range, unit: 'cm' },
      [
        'The observed reading y is a control, while both axes are mathematical coordinates. Use the existing input to move its reflected pair. Zero gain remains unsupported.'
      ]
    );
    spec.native = { rect, width: options.compact ? 360 : 760, height: 500 };
    spec.series.push({
      id: 'identity',
      label: 'Identity y=x',
      color: C.grid,
      quantity: 'identity',
      points: [
        { x: -range, y: -range },
        { x: range, y: range }
      ],
      dashed: true
    });
    for (const e of entries('inverse-function', result, options)) {
      const p = e.r.parameters;
      add(
        spec,
        { ...e, color: e.prefix ? C.orange : C.cyan },
        'forward',
        'Forward calibration',
        [
          { x: -range, y: -range * p.gain + p.offset },
          { x: range, y: range * p.gain + p.offset }
        ],
        'gain offset'
      );
      add(
        spec,
        e,
        'inverse',
        'Inverse calibration',
        [
          { x: -range, y: (-range - p.offset) / p.gain },
          { x: range, y: (range - p.offset) / p.gain }
        ],
        'gain offset output'
      );
      current(
        spec,
        { ...e, color: e.prefix ? C.orange : C.cyan },
        'Forward point',
        e.r.output,
        p.reading,
        'output reading'
      );
      current(spec, e, 'Inverse point', p.reading, e.r.output, 'reading output');
    }
    return spec;
  }
  function describe(id, parameters, options = {}) {
    if (!has(id)) throw new RangeError('No numeric relationship graph for ' + id);
    let result;
    try {
      result = Models.evaluate(id, parameters);
    } catch (_) {
      result = null;
    }
    if (!result?.valid)
      return {
        valid: false,
        title: 'Choose valid graph inputs',
        description:
          result?.errors?.map(error => error.message).join(' ') ||
          'The input is outside this lesson’s declared numeric domain.',
        errors: result?.errors || []
      };
    return {
      'probability-distribution': distribution,
      limit,
      'numeral-system': numeral,
      'inverse-function': inverse,
      'geometric-series': series,
      'floor-ceiling': containers,
      'channel-capacity': capacity
    }[id](result, options);
  }
  function inverseSvg(spec, options) {
    const { rect: R, width, height } = spec.native,
      range = spec.x.max,
      id =
        'remaining-inverse-' +
        Array.from(String(options.id || options.slot || 'stage'))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    const px = x => R.x + ((x + range) / (2 * range)) * R.width,
      py = y => R.y + R.height - ((y + range) / (2 * range)) * R.height;
    const text = (x, y, value, color = C.muted, size = 18, anchor = 'start') =>
      `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
    const line = (a, b, c, d, color, extra = '') =>
      `<line x1="${n(a)}" y1="${n(b)}" x2="${n(c)}" y2="${n(d)}" stroke="${color}" ${extra}/>`;
    let body =
      text(24, 32, spec.title, C.white, options.compact ? 23 : 28) +
      text(R.x, 66, 'Coordinate 2 · cm', C.mint, options.compact ? 18 : 20);
    body += `<defs><clipPath id="${id}-clip"><rect x="${R.x}" y="${R.y}" width="${R.width}" height="${R.height}"/></clipPath></defs>`;
    for (const tick of [-range, 0, range]) {
      body +=
        line(px(tick), R.y, px(tick), R.y + R.height, C.grid) +
        line(R.x, py(tick), R.x + R.width, py(tick), C.grid) +
        text(px(tick), R.y + R.height + 23, f(tick), C.muted, options.compact ? 18 : 16, 'middle') +
        text(R.x - 10, py(tick) + 5, f(tick), C.muted, options.compact ? 18 : 16, 'end');
    }
    body += text(
      R.x + R.width / 2,
      R.y + R.height + 47,
      'Coordinate 1 · cm',
      C.cyan,
      options.compact ? 18 : 20,
      'middle'
    );
    body += `<g data-plot-area="true" clip-path="url(#${id}-clip)">`;
    for (const s of spec.series) {
      const [a, b] = s.points;
      body += `<path ${s.id === 'identity' ? '' : `data-series="${esc(s.id)}" `}data-label="${esc(s.label)}" data-quantity="${esc(s.quantity)}" d="M${n(px(a.x))} ${n(py(a.y))} L${n(px(b.x))} ${n(py(b.y))}" fill="none" stroke="${s.color}" stroke-width="2.8"${s.dashed ? ' stroke-dasharray="7 5"' : ''}/>`;
    }
    for (const p of spec.current) {
      body += `<circle data-role="current-point" data-x="${p.x}" data-y="${p.y}" data-label="${esc(p.label)}" data-quantity="${esc(p.quantity)}" cx="${n(px(p.x))}" cy="${n(py(p.y))}" r="5" fill="${p.label.startsWith('Pinned ') ? 'none' : p.color}" stroke="${p.label.startsWith('Pinned ') ? p.color : C.navy}" stroke-width="2"><title>${esc(p.label)}</title></circle>`;
    }
    body += '</g>';
    if (!options.compact) {
      body +=
        text(490, 130, 'Forward (x, y)', C.cyan, 20) +
        text(490, 165, 'Inverse (y, x)', C.gold, 20) +
        text(490, 200, 'Reflection in y=x', C.white, 18);
    }
    const legends = spec.series
      .filter(s => s.id !== 'identity')
      .map(
        s => `<span><i style="background:${s.color}" aria-hidden="true"></i>${esc(s.label)}</span>`
      )
      .join('');
    return `<figure class="visualization-frame relationship-graph inverse-relationship"><svg class="visual-scene" data-plot-axes="${esc(JSON.stringify(Plot.axesDescriptor(spec, R)))}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title ${id}-description" xmlns="http://www.w3.org/2000/svg"><title id="${id}-title">${esc(spec.title)}</title><desc id="${id}-description">${esc(spec.description)}</desc><rect width="${width}" height="${height}" rx="20" fill="${C.navy}"/><g font-family="Inter,system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc([spec.description, ...spec.notes].join(' '))}</figcaption><div class="visual-legend">${legends}</div></figure>`;
  }
  function render(id, parameters, options = {}) {
    const spec = describe(id, parameters, options);
    if (!spec.valid) {
      const name =
        'remaining-invalid-' +
        Array.from(String(options.id || options.slot || 'graph'))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
      return `<figure class="visualization-frame relationship-graph"><svg class="visual-scene" viewBox="0 0 360 230" role="img" aria-labelledby="${name}-title ${name}-description" xmlns="http://www.w3.org/2000/svg"><title id="${name}-title">${esc(spec.title)}</title><desc id="${name}-description">${esc(spec.description)}</desc><rect width="360" height="230" rx="20" fill="${C.navy}"/><text x="180" y="100" text-anchor="middle" font-family="Inter,system-ui,sans-serif" fill="${C.orange}" font-size="40">∅</text><text x="180" y="155" text-anchor="middle" font-family="Inter,system-ui,sans-serif" fill="${C.white}" font-size="21">Choose supported values</text></svg><figcaption class="visual-caption">${esc(spec.description)}</figcaption></figure>`;
    }
    return spec.native ? inverseSvg(spec, options) : Plot.render(spec, options);
  }
  return Object.freeze({ has, describe, render });
});
