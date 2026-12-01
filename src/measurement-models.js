/* Bounded measurement mathematics. The shared host owns controls and clocks. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./plot-view.js') : root.AtlasPlotView);
  if (node) module.exports = api;
  root.AtlasMeasurementModels = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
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
    'dimensional-analysis': {
      title: 'Units change numbers, not the square',
      axis: 'sideCm',
      unit: 'm²',
      primaryLabel: 'Square area in square metres',
      ymin: 0,
      ymax: 9.5,
      expression: 'ℓₘ = ℓcm/100; Aₘ² = (ℓcm/100)² = Acm²/10000',
      setting:
        'A workshop cuts a square panel. Its side is reported in centimetres, while the floor plan uses metres. Both rulers describe the very same square; converting its area requires squaring the length conversion factor.',
      limits:
        'The ideal square has side 0–300 cm. One metre is exactly 100 centimetres, so one square metre is 10000 square centimetres. The model changes numerical units of one physical quantity; it does not enlarge the panel when relabeling it. Dimensional consistency is necessary but does not establish that a proposed physical law is true. No affine temperature conversion or empirical measurement is included. Derived nonzero subnormal values return an explicit numerical precision failure.',
      controls: [field('sideCm', 'Panel side ℓcm', 150, 0, 300, 1, 'cm')]
    },
    'measurement-error': {
      title: 'Signed error against a stipulated reference',
      axis: 'reading',
      unit: 'm',
      primaryLabel: 'Signed measurement error e',
      ymin: -5.2,
      ymax: 5.2,
      expression: 'e = y − r; absolute error = |e|; relative error = e/r (r ≠ 0)',
      setting:
        'A calibration exercise stipulates a reference rail length r and a reported reading y. Compare the two on one fixed metre ruler. The directed difference shows over-reading or under-reading; the magnitude is their separation.',
      limits:
        'Reference and reading are both 0–5 m. The reference is stipulated exactly for this constructed exercise; real experiments generally do not reveal an exact true value. Signed error is reading minus reference, not an uncertainty bound. Absolute error is a nonnegative distance. The signed relative error is undefined at zero reference, while signed error remains valid. Changing metres to centimetres changes the number, not the physical error. An unrepresentable relative secondary reading is reported as unavailable, never Infinity.',
      controls: [
        field('reference', 'Stipulated reference r', 2, 0, 5, 0.01, 'm'),
        field('reading', 'Reported reading y', 2.2, 0, 5, 0.01, 'm')
      ]
    },
    'uncertainty-propagation': {
      title: 'Exact bounds on a rectangular panel',
      axis: 'uL',
      unit: 'm²',
      primaryLabel: 'Full possible area span S',
      ymin: 0,
      ymax: 7.5,
      expression: 'A− = (L−δL)(W−δW); A+ = (L+δL)(W+δW); S = A+−A−',
      setting:
        'A workshop specifies a rectangular panel by nominal sides and absolute side-error bounds. Every pair of side lengths in the two declared intervals is permitted. The smallest and largest permitted rectangles give exact area limits.',
      limits:
        'Nominal length L is 1–4 m, nominal width W is 1–3 m, and each absolute side bound is 0–0.5 m. All lower endpoints stay positive. Every pair in the Cartesian product of the two intervals is allowed, so both area extrema are attainable. These are deterministic possible-value bounds, not standard deviations, probabilities, confidence intervals or a claim of statistical independence. The nominal area LW is generally not the interval midpoint: the midpoint is LW+δLδW. Bounds too small to alter the represented endpoints return a numerical precision failure.',
      controls: [
        field('length', 'Nominal length L', 2, 1, 4, 0.02, 'm'),
        field('width', 'Nominal width W', 1.5, 1, 3, 0.02, 'm'),
        field('uL', 'Absolute length bound δL', 0.2, 0, 0.5, 0.01, 'm'),
        field('uW', 'Absolute width bound δW', 0.1, 0, 0.5, 0.01, 'm')
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions));
  const has = id => typeof id === 'string' && Object.hasOwn(definitions, id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown measurement lesson.');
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
        errors: [{ field: 'parameters', message: 'Use the declared measurement input object.' }],
        warnings: []
      };
    const fields = get(id).controls;
    for (const key of Object.keys(input))
      if (!fields.some(c => c.key === key)) errors.push({ field: key, message: 'Unknown input.' });
    for (const c of fields) {
      const value = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (typeof value !== 'number' || !Number.isFinite(value) || value < c.min || value > c.max)
        errors.push({
          field: c.key,
          message: 'Use a finite value within the declared physical bounds.'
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
    errors: [{ field: 'parameters', message }]
  });
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters;
    if (id === 'dimensional-analysis') {
      const sideM = p.sideCm / 100,
        areaCm2 = p.sideCm * p.sideCm,
        areaM2 = sideM * sideM;
      if (p.sideCm !== 0 && [sideM, areaCm2, areaM2].some(v => v < 2 ** -1022))
        return precision(
          checked,
          'A nonzero converted quantity is too small for this numeric presentation.'
        );
      return {
        ...checked,
        status: 'valid',
        sideM,
        areaCm2,
        areaM2,
        wrongArea: areaCm2 / 100,
        conversionFactor: 100,
        areaFactor: 10000,
        output: areaM2
      };
    }
    if (id === 'measurement-error') {
      const signedError = p.reading - p.reference,
        absoluteError = Math.abs(signedError),
        candidate = p.reference === 0 ? null : signedError / p.reference;
      const relativeError = Number.isFinite(candidate) ? candidate : null,
        relativeStatus =
          p.reference === 0
            ? 'undefined at zero reference'
            : relativeError === null
              ? 'not representable'
              : 'defined';
      return {
        ...checked,
        status: 'valid',
        signedError: signedError === 0 ? 0 : signedError,
        absoluteError,
        errorCm: signedError * 100,
        relativeError,
        relativeStatus,
        output: signedError === 0 ? 0 : signedError
      };
    }
    if (
      (p.uL > 0 && (p.length - p.uL === p.length || p.length + p.uL === p.length)) ||
      (p.uW > 0 && (p.width - p.uW === p.width || p.width + p.uW === p.width))
    )
      return precision(
        checked,
        'The side bound is too small to change the represented interval endpoints.'
      );
    const lowLength = p.length - p.uL,
      highLength = p.length + p.uL,
      lowWidth = p.width - p.uW,
      highWidth = p.width + p.uW;
    const minimumArea = lowLength * lowWidth,
      maximumArea = highLength * highWidth,
      nominalArea = p.length * p.width,
      lengthContribution = 2 * p.width * p.uL,
      widthContribution = 2 * p.length * p.uW,
      output = lengthContribution + widthContribution,
      midpointShift = p.uL * p.uW,
      midpoint = nominalArea + midpointShift;
    if (output > 0 && maximumArea === minimumArea)
      return precision(
        checked,
        'The propagated interval is too narrow to distinguish its area endpoints.'
      );
    return {
      ...checked,
      status: 'valid',
      lowLength,
      highLength,
      lowWidth,
      highWidth,
      minimumArea,
      maximumArea,
      nominalArea,
      lengthContribution,
      widthContribution,
      midpointShift,
      midpoint,
      output
    };
  }
  const curveValue = (id, p, x) => {
    if (!has(id)) return null;
    const r = evaluate(id, { ...p, [get(id).axis]: x });
    return r.valid ? r.output : null;
  };
  const canInterpolate = (id, a, b) => evaluate(id, a).valid && evaluate(id, b).valid;
  function specs(id) {
    const d = get(id);
    return {
      title: d.title,
      expression: d.expression,
      axis: d.axis,
      unit: d.unit,
      primaryLabel: d.primaryLabel,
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
          : id === 'dimensional-analysis'
            ? [
                { label: 'SAME SQUARE, NEW AREA UNITS', value: r.output, note: 'square metres' },
                {
                  label: 'SIDE IN METRES',
                  value: r.sideM,
                  note: 'same physical length as the centimetre reading'
                },
                {
                  label: 'AREA IN SQUARE CENTIMETRES',
                  value: r.areaCm2,
                  note: 'divide by 10000, not 100'
                }
              ]
            : id === 'measurement-error'
              ? [
                  {
                    label: 'SIGNED ERROR',
                    value: r.output,
                    note: 'metres; reading minus reference'
                  },
                  { label: 'ABSOLUTE ERROR', value: r.absoluteError, note: 'metres of separation' },
                  { label: 'SIGNED RELATIVE ERROR', value: r.relativeError, note: r.relativeStatus }
                ]
              : [
                  {
                    label: 'FULL AREA SPAN',
                    value: r.output,
                    note: 'square metres, maximum minus minimum'
                  },
                  {
                    label: 'MINIMUM AREA',
                    value: r.minimumArea,
                    note: 'square metres; attainable lower corner'
                  },
                  {
                    label: 'MAXIMUM AREA',
                    value: r.maximumArea,
                    note: 'square metres; attainable upper corner'
                  }
                ],
        insight: !r.valid
          ? r.errors.map(e => e.message).join(' ')
          : id === 'dimensional-analysis'
            ? 'The numerical area changes by a factor of 10000 between cm² and m²; the physical square stays the same.'
            : id === 'measurement-error'
              ? 'The sign gives the direction of the discrepancy. Its magnitude is a distance; neither is an uncertainty estimate.'
              : 'The shaded outer-minus-inner region measures the full possible area span. The nominal area is generally below the interval midpoint.'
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
  const n = v => Number(v.toFixed(5)),
    f = v =>
      (v === 0
        ? '0'
        : Math.abs(v) < 0.001
          ? v.toExponential(2)
          : Number(v.toPrecision(4)).toString()
      ).replace(/-/g, '−');
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}">${body}</g>`;
  function frame(id, body, o, caption) {
    const w = o.compact ? 360 : 760,
      key =
        'measurement-' +
        Array.from(String(o.id || id))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} 520" role="img" aria-labelledby="${key}-title ${key}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc>${rect(0, 0, w, 520, C.bg, 'rx="16"')}<g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function geometry(id, p, r, o) {
    const w = o.compact ? 360 : 760,
      cx = w / 2,
      pin = o.baseline && evaluate(id, o.baseline);
    let body = '';
    if (id === 'dimensional-analysis') {
      const scale = Math.min((w - 98) / 3, 88),
        left = cx - 1.5 * scale,
        bottom = 399,
        size = r.sideM * scale;
      body =
        text(cx, 30, 'One square, two unit systems', C.ink, o.compact ? 19 : 25) +
        mark('sideCm', text(cx, 64, 'Side: ' + f(p.sideCm) + ' cm', C.cyan, 22), 'input') +
        mark('sideM', text(cx, 97, 'Same side: ' + f(r.sideM) + ' m', C.gold, 19));
      body += '<g data-story-part="reference">';
      for (const tick of [0, 1, 2, 3])
        body +=
          line(left + tick * scale, bottom, left + tick * scale, bottom - 3 * scale) +
          line(left, bottom - tick * scale, left + 3 * scale, bottom - tick * scale) +
          text(left + tick * scale, bottom + 21, tick, C.muted, 13);
      body += text(cx, 447, 'Fixed side ruler: metres', C.muted, 14) + '</g>';
      body += mark(
        'output areaM2 sideM areaCm2',
        rect(
          left,
          bottom - size,
          size,
          size,
          C.mint,
          'fill-opacity=".32" stroke="' +
            C.mint +
            '" stroke-width="3" data-role="physical-square" data-side-m="' +
            r.sideM +
            '" data-area-m2="' +
            r.output +
            '" data-metre-scale="' +
            scale +
            '"'
        ),
        'output'
      );
      body += mark(
        'sideCm sideM',
        line(
          left,
          bottom - size - 10,
          left + size,
          bottom - size - 10,
          C.cyan,
          3,
          'data-role="same-length"'
        ),
        'input'
      );
      if (pin?.valid) {
        const old = pin.sideM * scale;
        body += mark(
          'output',
          rect(
            left,
            bottom - old,
            old,
            old,
            'none',
            'stroke="' +
              C.violet +
              '" stroke-width="2" stroke-dasharray="4 3" data-role="pinned-square"'
          ),
          'reference'
        );
      }
      body += mark(
        'output areaM2 areaCm2',
        text(cx, 482, f(r.areaCm2) + ' cm² = ' + f(r.output) + ' m²', C.mint, o.compact ? 20 : 25),
        'output'
      );
      return frame(
        id,
        body,
        o,
        'The same square uses one fixed physical metre scale. Converting each side by 100 converts area by 10000. Unit relabeling does not change physical size.'
      );
    }
    if (id === 'measurement-error') {
      const left = 38,
        right = w - 38,
        scale = (right - left) / 5,
        X = x => left + x * scale;
      body =
        text(cx, 30, 'Compare two positions on one ruler', C.ink, o.compact ? 18 : 25) +
        mark(
          'reference',
          text(cx, 67, 'Reference r = ' + f(p.reference) + ' m', C.cyan, 20),
          'input'
        ) +
        mark('reading', text(cx, 101, 'Reading y = ' + f(p.reading) + ' m', C.gold, 20), 'input');
      body += '<g data-story-part="reference">' + line(left, 214, right, 214, C.muted);
      for (const tick of [0, 1, 2, 3, 4, 5])
        body += line(X(tick), 205, X(tick), 223, C.muted) + text(X(tick), 247, tick, C.muted, 13);
      body += text(cx, 277, 'Fixed physical ruler · metres', C.muted, 14) + '</g>';
      body += mark(
        'reference',
        line(X(p.reference), 151, X(p.reference), 227, C.cyan, 3) +
          dot(
            X(p.reference),
            214,
            C.cyan,
            'data-role="reference-mark" data-value="' + p.reference + '"'
          ),
        'input'
      );
      body += mark(
        'reading',
        line(X(p.reading), 183, X(p.reading), 228, C.gold, 3) +
          dot(X(p.reading), 214, C.gold, 'data-role="reading-mark" data-value="' + p.reading + '"'),
        'input'
      );
      const end = X(p.reading),
        start = X(p.reference),
        direction = Math.sign(r.output);
      body += mark(
        'output signedError absoluteError errorCm',
        line(
          start,
          326,
          end,
          326,
          C.mint,
          5,
          'data-role="signed-error" data-error="' + r.output + '" data-metre-scale="' + scale + '"'
        ) +
          (direction
            ? `<path d="M${n(end - direction * 9)} 320L${n(end)} 326L${n(end - direction * 9)} 332" fill="none" stroke="${C.mint}" stroke-width="3"/>`
            : dot(end, 326, C.mint)),
        'output'
      );
      if (pin?.valid)
        body += mark(
          'output',
          line(
            X(pin.parameters.reference),
            354,
            X(pin.parameters.reading),
            354,
            C.violet,
            3,
            'stroke-dasharray="4 3" data-role="pinned-error"'
          ),
          'reference'
        );
      body +=
        mark(
          'output signedError errorCm',
          text(
            cx,
            390,
            'e = ' + f(r.output) + ' m = ' + f(r.errorCm) + ' cm',
            C.mint,
            o.compact ? 21 : 26
          ),
          'output'
        ) +
        mark(
          'absoluteError',
          text(cx, 425, 'Separation |e| = ' + f(r.absoluteError) + ' m', C.ink, 18)
        ) +
        mark(
          'relativeError relativeStatus',
          text(
            cx,
            467,
            r.relativeError === null
              ? 'Relative error: ' + r.relativeStatus
              : 'Signed relative error: ' + f(r.relativeError),
            C.muted,
            o.compact ? 14 : 17
          )
        );
      return frame(
        id,
        body,
        o,
        'The reference is stipulated for this exercise. The directed discrepancy is signed; its absolute magnitude is a separation, not an uncertainty or confidence interval.'
      );
    }
    const scale = Math.min((w - 95) / 4.5, 77),
      left = cx - 2.25 * scale,
      bottom = 401;
    body =
      text(cx, 29, 'Every allowed pair of side lengths', C.ink, o.compact ? 18 : 25) +
      mark(
        'length width',
        text(cx, 62, 'Nominal: ' + f(p.length) + ' m × ' + f(p.width) + ' m', C.cyan, 20),
        'input'
      ) +
      mark(
        'uL uW',
        text(cx, 95, 'Side bounds: ' + f(p.uL) + ' m / ' + f(p.uW) + ' m', C.gold, 18),
        'input'
      );
    body += '<g data-story-part="reference">';
    for (const tick of [0, 1, 2, 3, 4])
      body +=
        line(left + tick * scale, bottom, left + tick * scale, bottom - 3.5 * scale) +
        text(left + tick * scale, bottom + 20, tick, C.muted, 13);
    for (const tick of [0, 1, 2, 3])
      body += line(left, bottom - tick * scale, left + 4.5 * scale, bottom - tick * scale);
    body += '</g>';
    const box = (L, W, color, extra = '') =>
      rect(left, bottom - W * scale, L * scale, W * scale, color, extra);
    body += mark(
      'minimumArea maximumArea output lowLength highLength lowWidth highWidth',
      `<path data-role="area-span-shell" data-span="${r.output}" data-metre-scale="${scale}" d="M${n(left)} ${n(bottom)}h${n(r.highLength * scale)}v${n(-r.highWidth * scale)}h${n(-r.highLength * scale)}ZM${n(left)} ${n(bottom)}h${n(r.lowLength * scale)}v${n(-r.lowWidth * scale)}h${n(-r.lowLength * scale)}Z" fill="${C.mint}" fill-opacity=".36" fill-rule="evenodd"/>` +
        box(
          r.highLength,
          r.highWidth,
          'none',
          'stroke="' + C.mint + '" stroke-width="2" data-role="maximum-rectangle"'
        ) +
        box(
          r.lowLength,
          r.lowWidth,
          'none',
          'stroke="' + C.gold + '" stroke-width="2" data-role="minimum-rectangle"'
        ),
      'output'
    );
    body += mark(
      'nominalArea length width',
      box(
        p.length,
        p.width,
        'none',
        'stroke="' +
          C.cyan +
          '" stroke-width="2" stroke-dasharray="5 3" data-role="nominal-rectangle"'
      )
    );
    body +=
      mark(
        'highLength',
        line(
          left,
          bottom - r.highWidth * scale,
          left + r.highLength * scale,
          bottom - r.highWidth * scale,
          C.mint,
          3
        )
      ) +
      mark(
        'highWidth',
        line(
          left + r.highLength * scale,
          bottom,
          left + r.highLength * scale,
          bottom - r.highWidth * scale,
          C.mint,
          3
        )
      );
    if (pin?.valid)
      body += mark(
        'output',
        box(
          pin.highLength,
          pin.highWidth,
          'none',
          'stroke="' + C.violet + '" stroke-dasharray="4 3" data-role="pinned-rectangle"'
        ),
        'reference'
      );
    body +=
      mark(
        'minimumArea maximumArea',
        text(cx, 454, 'Area: ' + f(r.minimumArea) + ' to ' + f(r.maximumArea) + ' m²', C.ink, 20)
      ) +
      mark('output', text(cx, 489, 'Full span S = ' + f(r.output) + ' m²', C.mint, 24), 'output');
    return frame(
      id,
      body,
      o,
      'Nested rectangles share fixed equal metre scales. The shaded outer-minus-inner area equals the full possible area span. Dashed cyan marks nominal sides, not the interval midpoint or a probability.'
    );
  }
  function graph(id, p, r, o) {
    const d = get(id),
      axis = controls(id).find(c => c.key === d.axis),
      pin = o.baseline && evaluate(id, o.baseline);
    const points = q =>
      Array.from({ length: 97 }, (_, i) => {
        const x = axis.min + ((axis.max - axis.min) * i) / 96;
        return { x, y: curveValue(id, q, x) };
      });
    return Plot.render(
      {
        title:
          id === 'dimensional-analysis'
            ? 'Square area after unit conversion'
            : id === 'measurement-error'
              ? 'Signed error follows the reported reading'
              : 'Area span follows an absolute side bound',
        description: d.setting,
        x: { ...axis, value: p[d.axis] },
        y: {
          min: d.ymin,
          max: d.ymax,
          label: d.primaryLabel + ' (' + d.unit.replace('m²', 'm²') + ')'
        },
        series: [
          {
            id: 'current-rule',
            label: 'Declared rule',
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
                  id: 'pinned-rule',
                  label: 'Pinned parameters',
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
        notes: [d.limits]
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
          235,
          r.status === 'precision_failure'
            ? 'Numerical precision unavailable'
            : 'Choose supported physical inputs',
          C.gold,
          o.compact ? 17 : 24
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
