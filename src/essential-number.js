/* Four bounded numerical lessons. The host owns interaction and animation time. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./plot-view.js') : root.AtlasPlotView);
  if (node) module.exports = api;
  root.AtlasEssentialNumber = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const field = (key, label, value, min, max, step, unit, discrete = false) => ({
    key,
    label,
    value,
    min,
    max,
    step,
    unit,
    ...(discrete ? { discrete: true } : {})
  });
  const definitions = freeze({
    constant: {
      title: 'Constant fee, changing input',
      expression: 'y = c',
      axis: 'x',
      unit: 'credits',
      primaryLabel: 'Fixed fee y',
      ymin: 0,
      ymax: 12,
      setting:
        'A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.',
      limits:
        'The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.',
      controls: [
        field('x', 'Visit length x', 4, 0, 12, 0.25, 'h'),
        field('c', 'Entry fee c (selects the rule)', 6, 0, 12, 0.25, 'credits')
      ]
    },
    'natural-number': {
      title: 'Whole counts and natural operations',
      expression: 'r = n + 1, n + m, or n × m',
      axis: 'count',
      unit: 'items',
      primaryLabel: 'Result count r',
      ymin: 0,
      ymax: 60,
      setting:
        'A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.',
      limits:
        'The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.',
      controls: [
        field('count', 'First whole count n', 3, 0, 10, 1, 'items', true),
        field('second', 'Other count m (add or multiply)', 2, 0, 6, 1, 'items', true),
        {
          key: 'operation',
          label: 'Natural-number operation',
          value: 'add',
          type: 'select',
          unit: '',
          options: [
            { value: 'successor', label: 'Successor: n + 1' },
            { value: 'add', label: 'Addition: n + m' },
            { value: 'multiply', label: 'Multiplication: n × m' }
          ]
        }
      ]
    },
    integer: {
      title: 'Signed steps and cancellation',
      expression: 's = a + b',
      axis: 'a',
      unit: 'steps',
      primaryLabel: 'Final position s',
      ymin: -16,
      ymax: 16,
      setting:
        'A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.',
      limits:
        'Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.',
      controls: [
        field('a', 'First signed move a', 5, -8, 8, 1, 'steps', true),
        field('b', 'Second signed move b', -3, -8, 8, 1, 'steps', true)
      ]
    },
    polynomial: {
      title: 'Polynomial terms make one rule',
      expression: 'p(x) = ax² + bx + c',
      axis: 'x',
      unit: 'dimensionless',
      primaryLabel: 'Polynomial value p(x)',
      ymin: -32,
      ymax: 32,
      setting:
        'A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
      limits:
        'The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.',
      controls: [
        field('a', 'Square coefficient a', 1, -2, 2, 0.25, 'dimensionless'),
        field('b', 'Linear coefficient b', -2, -3, 3, 0.25, 'dimensionless'),
        field('c', 'Constant coefficient c', 1, -4, 4, 0.25, 'dimensionless'),
        field('x', 'Input x', 2, -3, 3, 0.05, 'dimensionless')
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions));
  const has = slug => typeof slug === 'string' && Object.hasOwn(definitions, slug);
  const get = slug => {
    if (!has(slug)) throw new RangeError('Unknown essential-number lesson.');
    return definitions[slug];
  };
  const defaults = slug => Object.fromEntries(get(slug).controls.map(c => [c.key, c.value]));
  const controls = slug =>
    get(slug).controls.map(({ value, ...c }) => ({
      ...c,
      ...(c.options ? { options: c.options.map(o => ({ ...o })) } : {})
    }));
  function validateParams(slug, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(slug) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared input object.' }],
        warnings: []
      };
    const fields = get(slug).controls;
    for (const key of Object.keys(input))
      if (!fields.some(c => c.key === key)) errors.push({ field: key, message: 'Unknown input.' });
    for (const c of fields) {
      const value = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (c.type === 'select') {
        if (typeof value !== 'string' || !c.options.some(o => o.value === value))
          errors.push({ field: c.key, message: 'Choose a declared operation.' });
        else parameters[c.key] = value;
      } else if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        value < c.min ||
        value > c.max ||
        (c.discrete && !Number.isSafeInteger(value))
      )
        errors.push({
          field: c.key,
          message: c.discrete
            ? 'Use an exact whole-number input within the displayed bounds.'
            : 'Use a finite number within the displayed bounds.'
        });
      else parameters[c.key] = value === 0 ? 0 : value;
    }
    return { valid: errors.length === 0, parameters, errors, warnings: [] };
  }
  function evaluate(slug, input) {
    const checked = validateParams(slug, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters;
    if (slug === 'constant') return { ...checked, status: 'valid', output: p.c };
    if (slug === 'natural-number') {
      const output =
        p.operation === 'successor'
          ? p.count + 1
          : p.operation === 'add'
            ? p.count + p.second
            : p.count * p.second;
      const operationLabel =
        p.operation === 'successor'
          ? 'Successor'
          : p.operation === 'add'
            ? 'Addition'
            : 'Multiplication';
      const rule =
        p.operation === 'successor'
          ? `${p.count} + 1 = ${output}`
          : p.operation === 'add'
            ? `${p.count} + ${p.second} = ${output}`
            : `${p.count} × ${p.second} = ${output}`;
      return { ...checked, status: 'valid', output, operationLabel, rule };
    }
    if (slug === 'integer') {
      const output = p.a + p.b,
        cancelledPairs = p.a * p.b < 0 ? Math.min(Math.abs(p.a), Math.abs(p.b)) : 0;
      return {
        ...checked,
        status: 'valid',
        output: output === 0 ? 0 : output,
        cancelledPairs,
        distance: Math.abs(p.a) + Math.abs(p.b)
      };
    }
    const square = p.x * p.x,
      quadraticTerm = p.a * square,
      linearTerm = p.b * p.x,
      constantTerm = p.c;
    const belowNormal = value => value !== 0 && Math.abs(value) < 2 ** -1022;
    if (
      (p.x !== 0 && square === 0) ||
      (p.a !== 0 && p.x !== 0 && quadraticTerm === 0) ||
      (p.b !== 0 && p.x !== 0 && linearTerm === 0) ||
      [square, quadraticTerm, linearTerm].some(belowNormal)
    )
      return {
        ...checked,
        valid: false,
        status: 'precision_failure',
        output: null,
        errors: [
          { field: 'parameters', message: 'A nonzero term is too small to display reliably.' }
        ]
      };
    const output = (p.a * p.x + p.b) * p.x + p.c;
    const degree = p.a !== 0 ? 2 : p.b !== 0 ? 1 : p.c !== 0 ? 0 : null;
    const degreeLabel = degree === null ? 'not defined' : String(degree);
    const kind =
      degree === 2
        ? 'quadratic'
        : degree === 1
          ? 'linear'
          : degree === 0
            ? 'constant'
            : 'zero polynomial';
    return {
      ...checked,
      status: 'valid',
      square,
      quadraticTerm: quadraticTerm === 0 ? 0 : quadraticTerm,
      linearTerm: linearTerm === 0 ? 0 : linearTerm,
      constantTerm,
      output: output === 0 ? 0 : output,
      degree,
      degreeLabel,
      kind
    };
  }
  function curveValue(slug, input, value) {
    if (!has(slug) || typeof value !== 'number' || !Number.isFinite(value)) return null;
    const checked = validateParams(slug, input);
    if (!checked.valid) return null;
    const r = evaluate(slug, { ...checked.parameters, [get(slug).axis]: value });
    return r.valid ? r.output : null;
  }
  function canInterpolate(slug, a, b) {
    if (!has(slug)) return false;
    const x = evaluate(slug, a),
      y = evaluate(slug, b);
    if (!x.valid || !y.valid) return false;
    if (slug === 'natural-number' || slug === 'integer')
      return get(slug).controls.every(c => x.parameters[c.key] === y.parameters[c.key]);
    return true;
  }
  function specs(slug) {
    const d = get(slug);
    return {
      title: d.title,
      expression: d.expression,
      axis: d.axis,
      unit: d.unit,
      primaryLabel: d.primaryLabel,
      setting: d.setting,
      limits: d.limits,
      views: ['geometry', 'graph'],
      rendererId: slug + '-visual-model',
      sweeps: controls(slug).filter(c => c.type !== 'select'),
      canInterpolate: (a, b) => canInterpolate(slug, a, b),
      readout: (p, r) => ({
        expression: d.expression,
        stats: !r.valid
          ? []
          : slug === 'constant'
            ? [
                { label: 'FIXED FEE', value: r.output, note: 'credits for the selected rule' },
                { label: 'VISIT INPUT', value: p.x, note: 'hours; fee stays fixed as this changes' }
              ]
            : slug === 'natural-number'
              ? [
                  {
                    label: 'EXACT RESULT',
                    value: r.output,
                    note: 'whole items; no fractional counters'
                  },
                  {
                    label: 'SELECTED RULE',
                    value: r.operationLabel,
                    note:
                      p.operation === 'successor'
                        ? 'm is not used by successor'
                        : 'both whole counts enter the rule'
                  }
                ]
              : slug === 'integer'
                ? [
                    { label: 'FINAL SIGNED POSITION', value: r.output, note: 'steps from zero' },
                    {
                      label: 'TRAVELLED DISTANCE',
                      value: r.distance,
                      note: 'nonnegative steps along the two moves'
                    },
                    {
                      label: 'CANCELLED OPPOSITES',
                      value: r.cancelledPairs,
                      note: 'steps each way in the overlap'
                    }
                  ]
                : [
                    { label: 'POLYNOMIAL VALUE', value: r.output, note: 'at the selected x' },
                    { label: 'DEGREE', value: r.degreeLabel, note: r.kind }
                  ],
        insight: !r.valid
          ? r.errors.map(e => e.message).join(' ')
          : slug === 'constant'
            ? 'Changing the visit input moves the marker along a horizontal fee rule. Changing c selects a different horizontal rule.'
            : slug === 'natural-number'
              ? 'Dots are whole counters. Addition appends, multiplication makes equal groups, and successor adds exactly one.'
              : slug === 'integer'
                ? 'Arrow direction gives the sign. Opposite movements can cancel at the endpoint even when the cart travels.'
                : 'The signed terms add to the marked curve value. Changing x samples one rule; changing coefficients changes the rule.'
      })
    };
  }
  const C = {
    bg: '#111e2b',
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#294352',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    mint: '#c6f276',
    violet: '#b8a1ff'
  };
  const esc = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = value => Number(value.toFixed(5));
  const f = value =>
    (value === 0
      ? '0'
      : Math.abs(value) < 0.001
        ? value.toExponential(2)
        : String(Number(value.toPrecision(5)))
    ).replace(/-/g, '−');
  const text = (x, y, value, color = C.ink, size = 18, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const circle = (x, y, r, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}">${body}</g>`;
  function frame(slug, body, o, caption) {
    const w = o.compact ? 360 : 760;
    const id =
      'essential-number-' +
      Array.from(String(o.id || slug))
        .map(c => (/^[A-Za-z0-9-]$/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
        .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} 440" role="img" aria-labelledby="${id}-title ${id}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${id}-title">${esc(get(slug).title)}</title><desc id="${id}-desc">${esc(caption)}</desc>${rect(0, 0, w, 440, C.bg, 'rx="18"')}<g font-family="Inter, system-ui, sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function arrow(from, to, y, project, color, role) {
    const a = project(from),
      b = project(to),
      direction = Math.sign(to - from);
    return (
      line(a, y, b, y, color, 4, `data-role="${role}" data-from="${from}" data-to="${to}"`) +
      (direction
        ? `<polygon points="${n(b)},${y} ${n(b - 8 * direction)},${y - 6} ${n(b - 8 * direction)},${y + 6}" fill="${color}"/>`
        : circle(b, y, 4, color))
    );
  }
  function geometry(slug, p, r, o) {
    const w = o.compact ? 360 : 760,
      left = 36,
      right = w - 36,
      width = right - left,
      cx = w / 2,
      pin = o.baseline && evaluate(slug, o.baseline);
    let body = '';
    if (slug === 'constant') {
      body =
        text(cx, 30, 'One entry, one fixed fee', C.ink, o.compact ? 22 : 28) +
        mark('c output', text(cx, 72, 'Fee y = ' + f(r.output) + ' credits', C.mint, 27), 'output');
      body +=
        text(left, 120, 'Visit length x · hours', C.cyan, 17, 'start') +
        line(left, 159, right, 159);
      body += mark(
        'x',
        line(
          left,
          159,
          left + (width * p.x) / 12,
          159,
          C.cyan,
          8,
          'data-role="visit-length" data-maximum="12"'
        ) +
          circle(left + (width * p.x) / 12, 159, 6, C.cyan) +
          text(cx, 194, 'x = ' + f(p.x) + ' h', C.cyan, 23),
        'input'
      );
      body +=
        mark('c', text(left, 245, 'Entry fee c · credits', C.gold, 17, 'start'), 'intermediate') +
        rect(left, 263, width, 26, C.grid);
      body += mark(
        'c',
        mark(
          'c output',
          rect(
            left,
            263,
            (width * r.output) / 12,
            26,
            C.mint,
            'data-role="constant-fee" data-value="' + r.output + '" data-maximum="12"'
          ),
          'output'
        ),
        'intermediate'
      );
      for (const y of [182, 315])
        body += text(left, y, '0', C.muted, 14, 'start') + text(right, y, '12', C.muted, 14, 'end');
      if (pin?.valid)
        body += mark(
          'output',
          line(
            left + (width * pin.output) / 12,
            256,
            left + (width * pin.output) / 12,
            297,
            C.violet,
            3,
            'data-role="pinned-output" data-value="' + pin.output + '" stroke-dasharray="4 3"'
          ),
          'reference'
        );
      body +=
        text(cx, 363, 'Move x: the fee does not move.', C.ink, 18) +
        text(cx, 397, 'Editing c selects another rule.', C.muted, 16);
      return frame(
        slug,
        body,
        o,
        'The hour ruler follows the visit input. The separate fixed credit ruler measures the entry fee; violet retains a pinned fee.'
      );
    }
    if (slug === 'natural-number') {
      body =
        text(cx, 29, r.operationLabel + ' of whole counts', C.ink, o.compact ? 21 : 28) +
        mark(
          'count second operation output operationLabel rule',
          text(cx, 70, r.rule, C.mint, 29),
          'output'
        );
      body += mark(
        'count second',
        text(cx, 106, 'n = ' + p.count + ' · m = ' + p.second, C.cyan, 18),
        'input'
      );
      body += mark(
        'operation',
        text(
          cx,
          129,
          p.operation === 'successor'
            ? 'Successor adds one; m is unused.'
            : p.operation === 'multiply'
              ? p.count + ' groups · ' + p.second + ' in each group'
              : 'First n counters, then m more.',
          C.muted,
          16
        ),
        'intermediate'
      );
      const dx = width / 10,
        dy = 31;
      for (let row = 0; row < 6; row++)
        for (let col = 0; col < 10; col++) {
          const index = row * 10 + col,
            filled =
              p.operation === 'multiply' ? col < p.count && row < p.second : index < r.output;
          const first = p.operation !== 'multiply' && index < p.count;
          const keys = first
            ? 'count output'
            : p.operation === 'successor'
              ? 'count operation output'
              : 'count second operation output';
          body += mark(
            filled ? keys : 'output',
            circle(
              left + dx * (col + 0.5),
              160 + row * dy,
              Math.min(9, dx * 0.29),
              filled ? (first ? C.cyan : C.gold) : C.grid,
              `data-role="counter" data-filled="${filled}" data-column="${col}" data-row="${row}"`
            ),
            filled ? (first ? 'input' : 'output') : 'reference'
          );
          if (pin?.valid) {
            const old = pin.parameters,
              oldFilled =
                old.operation === 'multiply'
                  ? col < old.count && row < old.second
                  : index < pin.output;
            if (oldFilled)
              body += mark(
                'output',
                `<circle cx="${n(left + dx * (col + 0.5))}" cy="${160 + row * dy}" r="${Math.min(12, dx * 0.39)}" fill="none" stroke="${C.violet}" stroke-width="2" data-role="pinned-counter"/>`,
                'reference'
              );
          }
        }
      body +=
        text(cx, 342, 'Each filled dot is one whole item.', C.ink, 17) +
        text(cx, 374, 'Fixed frame: 60 possible counters', C.muted, 16);
      if (pin?.valid)
        body += mark(
          'output',
          text(cx, 409, 'Pinned count: ' + pin.output, C.violet, 18),
          'reference'
        );
      return frame(
        slug,
        body,
        o,
        'A fixed ten-column, six-row frame measures whole counts. Multiplication uses columns as groups; no fractional counters are drawn.'
      );
    }
    if (slug === 'integer') {
      const project = x => left + (width * (x + 16)) / 32;
      body =
        text(cx, 30, 'Follow two directed moves', C.ink, o.compact ? 22 : 28) +
        mark(
          'a b output',
          text(cx, 73, f(p.a) + ' + ' + f(p.b) + ' = ' + f(r.output), C.mint, 29),
          'output'
        );
      body += mark(
        'a',
        text(left, 125, 'First move a = ' + f(p.a), C.cyan, 19, 'start') +
          arrow(0, p.a, 157, project, C.cyan, 'integer-first-move'),
        'input'
      );
      body += mark(
        'b',
        text(left, 207, 'Second move b = ' + f(p.b), C.gold, 19, 'start') +
          arrow(p.a, r.output, 239, project, C.gold, 'integer-second-move'),
        'input'
      );
      body += line(
        left,
        299,
        right,
        299,
        C.muted,
        2,
        'data-role="integer-ruler" data-minimum="-16" data-maximum="16"'
      );
      for (const tick of [-16, -8, 0, 8, 16])
        body +=
          line(project(tick), 292, project(tick), 307) +
          text(project(tick), 330, f(tick), C.muted, 15);
      body += mark(
        'output',
        circle(
          project(r.output),
          299,
          7,
          C.mint,
          'data-role="integer-endpoint" data-value="' + r.output + '"'
        ),
        'output'
      );
      if (r.cancelledPairs) {
        const lo = Math.max(Math.min(0, p.a), Math.min(p.a, r.output)),
          hi = Math.min(Math.max(0, p.a), Math.max(p.a, r.output));
        body += mark(
          'cancelledPairs',
          line(
            project(lo),
            278,
            project(hi),
            278,
            C.violet,
            8,
            'data-role="cancelled-overlap" data-units="' + r.cancelledPairs + '"'
          )
        );
      }
      body += mark(
        'distance cancelledPairs',
        text(
          cx,
          370,
          'Travel ' + r.distance + ' · cancelled each way ' + r.cancelledPairs,
          C.ink,
          o.compact ? 16 : 20
        )
      );
      if (pin?.valid)
        body += mark(
          'output',
          line(
            project(pin.output),
            288,
            project(pin.output),
            311,
            C.violet,
            3,
            'data-role="pinned-output" data-value="' + pin.output + '" stroke-dasharray="4 3"'
          ) + text(cx, 409, 'Pinned endpoint: ' + f(pin.output), C.violet, 18),
          'reference'
        );
      return frame(
        slug,
        body,
        o,
        'Directed arrows show signed addition on a fixed minus-sixteen to sixteen ruler. Opposite overlapping movements cancel in displacement, not in travelled distance.'
      );
    }
    const project = value => left + (width * (value + 32)) / 64;
    body =
      text(cx, 29, 'Three terms, one polynomial', C.ink, o.compact ? 21 : 28) +
      mark(
        'x',
        mark('x output', text(cx, 69, 'p(' + f(p.x) + ') = ' + f(r.output), C.mint, 28), 'output'),
        'input'
      );
    body += mark(
      'a b c',
      text(cx, 99, r.kind + ' · degree ' + r.degreeLabel, C.muted, 18),
      'input'
    );
    const rows = [
      ['a x square quadraticTerm', 'a·x²', r.quadraticTerm, C.cyan, 'quadratic-term'],
      ['b x linearTerm', 'b·x', r.linearTerm, C.gold, 'linear-term'],
      ['c constantTerm', 'c', r.constantTerm, C.violet, 'constant-term'],
      ['a b c x output', 'sum', r.output, C.mint, 'polynomial-sum']
    ];
    rows.forEach(([keys, label, value, color, role], i) => {
      const y = 143 + i * 57;
      body += mark(
        keys,
        text(left, y - 9, label + ' = ' + f(value), color, 18, 'start') +
          line(left, y + 10, right, y + 10, C.grid, 1) +
          rect(
            Math.min(project(0), project(value)),
            y,
            Math.abs(project(value) - project(0)),
            20,
            color,
            `data-role="${role}" data-value="${value}" data-minimum="-32" data-maximum="32"`
          ),
        i === 3 ? 'output' : 'intermediate'
      );
    });
    body +=
      line(project(0), 132, project(0), 339, C.muted, 1) +
      text(left, 363, '−32', C.muted, 14, 'start') +
      text(project(0), 363, '0', C.muted, 14) +
      text(right, 363, '32', C.muted, 14, 'end');
    if (pin?.valid)
      body += mark(
        'output',
        line(
          project(pin.output),
          309,
          project(pin.output),
          343,
          C.violet,
          3,
          'data-role="pinned-output" data-value="' + pin.output + '" stroke-dasharray="4 3"'
        ),
        'reference'
      );
    body += text(cx, 399, 'All signed bars use the same scale.', C.muted, 16);
    return frame(
      slug,
      body,
      o,
      'The square term, linear term, constant and their sum share one fixed signed-value ruler. The zero polynomial has no defined degree.'
    );
  }
  function graph(slug, p, r, o) {
    const d = get(slug),
      axis = controls(slug).find(c => c.key === d.axis),
      discrete = slug === 'natural-number' || slug === 'integer',
      pin = o.baseline && evaluate(slug, o.baseline);
    const samples = parameters =>
      Array.from({ length: discrete ? axis.max - axis.min + 1 : 121 }, (_, i) => {
        const x = discrete ? axis.min + i : axis.min + ((axis.max - axis.min) * i) / 120;
        return { x, y: curveValue(slug, parameters, x) };
      });
    const series = [
      {
        id: 'selected-rule',
        label: 'Selected rule',
        quantity: d.axis + ' output',
        color: C.gold,
        dots: discrete,
        points: samples(p)
      }
    ];
    const current = [
      {
        x: p[d.axis],
        y: r.output,
        label: d.primaryLabel,
        quantity: d.axis + ' output',
        color: C.mint,
        draggable: o.sceneControl !== false
      }
    ];
    if (pin?.valid) {
      series.push({
        id: 'pinned-rule',
        label: 'Pinned rule',
        quantity: 'output',
        color: C.violet,
        dots: discrete,
        dashed: true,
        points: samples(pin.parameters)
      });
      current.push({
        x: pin.parameters[d.axis],
        y: pin.output,
        label: 'Pinned value',
        quantity: 'output',
        color: C.violet
      });
    }
    return Plot.render(
      {
        title: d.title,
        description: d.setting,
        x: { ...axis, value: p[d.axis] },
        y: { min: d.ymin, max: d.ymax, label: d.primaryLabel + ' (' + d.unit + ')' },
        series,
        current,
        notes: [
          discrete
            ? 'Dots represent allowed whole inputs; gaps between them are not fractional count settings.'
            : 'The full curve uses the selected parameters; the highlighted point follows the input.',
          'Axes stay fixed when inputs or pinned values change.'
        ]
      },
      o
    );
  }
  function render(slug, input, o = {}) {
    if (!has(slug)) return '';
    const r = evaluate(slug, input);
    if (!r.valid)
      return frame(
        slug,
        text(
          o.compact ? 180 : 380,
          209,
          r.status === 'precision_failure'
            ? 'Value too small to display reliably'
            : 'Choose supported inputs',
          C.gold,
          o.compact ? 17 : 24
        ),
        o,
        r.errors.map(e => e.message).join(' ')
      );
    return o.view === 'graph'
      ? graph(slug, r.parameters, r, o)
      : geometry(slug, r.parameters, r, o);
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
