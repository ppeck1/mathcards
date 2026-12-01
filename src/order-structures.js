/* A fixed divisor lattice and its coordinate projection. The host owns time. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./plot-view.js') : root.AtlasPlotView);
  if (node) module.exports = api;
  root.AtlasOrderStructures = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const fields = [
    { key: 'aTwos', symbol: 'r', label: 'Power of 2 in a · r', value: 2, min: 0, max: 3 },
    { key: 'aThrees', symbol: 's', label: 'Power of 3 in a · s', value: 1, min: 0, max: 2 },
    { key: 'bTwos', symbol: 'u', label: 'Power of 2 in b · u', value: 1, min: 0, max: 3 },
    { key: 'bThrees', symbol: 'v', label: 'Power of 3 in b · v', value: 2, min: 0, max: 2 }
  ];
  const limits =
    'Only the 12 positive divisors of 72 are modeled. The four controls are whole prime exponents: powers of 2 from 0 to 3 and powers of 3 from 0 to 2. Order means divisibility. Diagram height counts prime factors with multiplicity, not numerical magnitude. The second experiment projects onto the four powers of 2; it preserves meet and join but discards the power of 3. This finite example does not represent every lattice or every homomorphism.';
  const definitions = freeze({
    'divisibility-lattice': {
      title: 'Divisibility: a lattice of packing sizes',
      axis: 'aTwos',
      unit: '',
      primaryLabel: 'Greatest common divisor',
      expression: 'a ∧ b = gcd(a,b); a ∨ b = lcm(a,b)',
      setting:
        'A workshop packs 72 identical parts into trays of size a or b. Find the largest bundle size that divides both tray sizes, then the smallest batch size divisible by both.',
      limits
    },
    'lattice-projection': {
      title: 'A lattice projection that keeps the twos',
      axis: 'aTwos',
      unit: '',
      primaryLabel: 'Projected greatest common divisor',
      expression: 'φ(a ∧ b) = φ(a) ∧ φ(b)',
      setting:
        'The same workshop uses a simplified label that records only the power-of-two part of a tray size. Follow two routes to the common label and see which distinctions the label forgets.',
      limits
    }
  });
  const ids = Object.freeze(Object.keys(definitions)),
    has = id => typeof id === 'string' && Object.hasOwn(definitions, id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown order-structures experiment.');
    return definitions[id];
  };
  const defaults = id => (get(id), Object.fromEntries(fields.map(f => [f.key, f.value])));
  const controls = id => (
    get(id),
    fields.map(({ value, symbol, ...f }) => ({ ...f, step: 1, discrete: true, unit: '' }))
  );
  const record = v => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
    const p = Object.getPrototypeOf(v);
    return p === null || Object.getPrototypeOf(p) === null;
  };
  function validateParams(id, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(id) || !record(input))
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared prime-exponent object.' }],
        warnings: []
      };
    for (const key of Reflect.ownKeys(input)) {
      const d = Object.getOwnPropertyDescriptor(input, key);
      if (
        typeof key !== 'string' ||
        !fields.some(f => f.key === key) ||
        !Object.hasOwn(d, 'value') ||
        !d.enumerable
      )
        errors.push({
          field: typeof key === 'string' ? key : 'parameters',
          message: 'Use only declared enumerable exponent values, without accessors.'
        });
    }
    for (const f of fields) {
      const d = Object.getOwnPropertyDescriptor(input, f.key),
        value = d && Object.hasOwn(d, 'value') ? d.value : f.value;
      if (
        typeof value !== 'number' ||
        !Number.isSafeInteger(value) ||
        value < f.min ||
        value > f.max
      )
        errors.push({
          field: f.key,
          message: 'Use a whole prime exponent within the declared range.'
        });
      else parameters[f.key] = value === 0 ? 0 : value;
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  const nodes = [];
  for (let twos = 0; twos <= 3; twos++)
    for (let threes = 0; threes <= 2; threes++)
      nodes.push({ value: 2 ** twos * 3 ** threes, twos, threes, rank: twos + threes });
  nodes.sort((a, b) => a.value - b.value);
  const edges = nodes.flatMap(n => [
    ...(n.twos < 3 ? [{ from: n.value, to: n.value * 2, factor: 2 }] : []),
    ...(n.threes < 2 ? [{ from: n.value, to: n.value * 3, factor: 3 }] : [])
  ]);
  const topology = freeze({ nodes, edges });
  function evaluate(id, input) {
    const c = validateParams(id, input);
    if (!c.valid) return { ...c, status: 'invalid_parameters', output: null };
    const p = c.parameters,
      a = 2 ** p.aTwos * 3 ** p.aThrees,
      b = 2 ** p.bTwos * 3 ** p.bThrees;
    const meetTwos = Math.min(p.aTwos, p.bTwos),
      meetThrees = Math.min(p.aThrees, p.bThrees),
      joinTwos = Math.max(p.aTwos, p.bTwos),
      joinThrees = Math.max(p.aThrees, p.bThrees);
    const meet = 2 ** meetTwos * 3 ** meetThrees,
      join = 2 ** joinTwos * 3 ** joinThrees,
      projectedA = 2 ** p.aTwos,
      projectedB = 2 ** p.bTwos,
      projectedMeet = 2 ** meetTwos,
      projectedJoin = 2 ** joinTwos;
    return {
      ...c,
      status: 'valid',
      a,
      b,
      meet,
      join,
      meetTwos,
      meetThrees,
      joinTwos,
      joinThrees,
      projectedA,
      projectedB,
      projectedMeet,
      projectedJoin,
      meetAfterProjection: Math.min(projectedA, projectedB),
      joinAfterProjection: Math.max(projectedA, projectedB),
      output: id === 'divisibility-lattice' ? meet : projectedMeet,
      commonDivisors: nodes.filter(n => a % n.value === 0 && b % n.value === 0).map(n => n.value),
      commonMultiples: nodes.filter(n => n.value % a === 0 && n.value % b === 0).map(n => n.value),
      fiberA: nodes.filter(n => n.twos === p.aTwos).map(n => n.value),
      fiberB: nodes.filter(n => n.twos === p.bTwos).map(n => n.value)
    };
  }
  function readout(id, p, r) {
    if (!r.valid)
      return {
        expression: 'Choose whole prime exponents',
        stats: [],
        insight: r.errors.map(e => e.message).join(' ')
      };
    return {
      expression:
        id === 'divisibility-lattice'
          ? 'gcd(' + r.a + ', ' + r.b + ') = ' + r.output
          : 'φ(gcd(' + r.a + ', ' + r.b + ')) = ' + r.output,
      stats: [
        {
          label: 'Tray a',
          value: r.a,
          note: 'A positive divisor of 72, counted as parts per tray in this story.'
        },
        {
          label: 'Tray b',
          value: r.b,
          note: 'The second positive divisor, ordered by divisibility rather than ordinary size.'
        },
        {
          label: id === 'divisibility-lattice' ? 'Least common multiple' : 'Projected join',
          value: id === 'divisibility-lattice' ? r.join : r.projectedJoin,
          note:
            id === 'divisibility-lattice'
              ? 'Smallest positive batch size divisible by both tray sizes.'
              : 'The power-of-two label agrees whether the join comes before or after projection.'
        }
      ],
      insight:
        id === 'divisibility-lattice'
          ? 'Meet takes the smaller exponent of each prime; join takes the larger exponent.'
          : 'Changing a power of 3 can move a source node while its power-of-two label stays fixed. This projection forgets information.'
    };
  }
  const canInterpolate = (a, b) => fields.every(f => a[f.key] === b[f.key]);
  const specs = id => ({
    ...get(id),
    rendererId: id + '-visual-model',
    views: ['geometry', 'graph'],
    sweeps: controls(id).map(({ key, label, min, max, step }) => ({ key, label, min, max, step })),
    readout: (p, r) => readout(id, p, r),
    canInterpolate
  });
  const curveValue = (id, p, x) => {
    const r = evaluate(id, { ...p, aTwos: x });
    return r.valid ? r.output : null;
  };
  const C = {
    bg: '#111e2b',
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#385361',
    cyan: '#77d8e8',
    gold: '#f5cf78',
    violet: '#b8a1ff',
    mint: '#c6f276'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const num = v => Number(v.toFixed(4));
  const text = (x, y, value, color = C.ink, size = 17, anchor = 'start') =>
    `<text x="${num(x)}" y="${num(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${num(x)}" y1="${num(y)}" x2="${num(a)}" y2="${num(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const ring = (x, y, r, color, width = 3, extra = '') =>
    `<circle cx="${num(x)}" cy="${num(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const mark = (quantity, body, role = 'intermediate', value) =>
    `<g data-quantity="${esc(quantity)}" data-story-part="${role}" data-role="${role}"${Number.isFinite(value) ? ' data-value="' + value + '"' : ''}>${body}</g>`;
  function point(n, compact, projection) {
    return {
      x: (compact ? 165 : 220) + (n.twos - n.threes) * (compact ? 43 : 56),
      y:
        (projection ? (compact ? 327 : 350) : compact ? 348 : 350) -
        n.rank * (projection && compact ? 38 : 46)
    };
  }
  function frame(id, body, o, description, caption, height) {
    const key =
      'order-' +
      Array.from(String(o.id || o.slot || id))
        .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
        .join('');
    const width = o.compact ? 360 : 760;
    return `<figure class="visualization-frame order-structures-scene"><svg class="visual-scene" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${key}-title ${key}-description"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-description">${esc(description)}</desc><rect width="${width}" height="${height}" rx="18" fill="${C.bg}"/><g font-family="Inter, system-ui, sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function lattice(p, r, o, projection) {
    const compact = !!o.compact,
      id = projection ? 'lattice-projection' : 'divisibility-lattice',
      pin = o.baseline && evaluate(id, o.baseline);
    let body = text(
      20,
      31,
      projection ? 'Keep the power of 2' : 'Meet and join among 12 divisors',
      C.ink,
      compact ? 19 : 23
    );
    if (projection)
      body +=
        mark('aTwos aThrees a', text(20, 65, 'a = ' + r.a, C.cyan, 19), 'input', r.a) +
        mark(
          'bTwos bThrees b',
          text(compact ? 190 : 220, 65, 'b = ' + r.b, C.violet, 19),
          'input',
          r.b
        );
    body += '<g data-story-part="reference" data-quantity="carrier">';
    for (const e of edges) {
      const a = point(
          nodes.find(n => n.value === e.from),
          compact,
          projection
        ),
        b = point(
          nodes.find(n => n.value === e.to),
          compact,
          projection
        );
      body += line(
        a.x,
        a.y,
        b.x,
        b.y,
        e.factor === 2 ? '#425f70' : '#334850',
        2,
        'data-lattice-edge="' + e.from + ' ' + e.to + '" data-factor="' + e.factor + '"'
      );
    }
    for (const n of nodes) {
      const q = point(n, compact, projection),
        lower = r.commonDivisors.includes(n.value),
        upper = r.commonMultiples.includes(n.value);
      body +=
        `<circle data-lattice-node="${n.value}" data-rank="${n.rank}" cx="${q.x}" cy="${q.y}" r="16" fill="${lower ? '#3b3d2b' : upper ? '#283e31' : C.bg}" stroke="${C.grid}" stroke-width="1"/>` +
        text(q.x, q.y + 6, n.value, C.ink, 17, 'middle');
    }
    body += '</g>';
    for (const [value, key, color, radius, role] of [
      [r.a, 'aTwos aThrees a', C.cyan, 20, 'input'],
      [r.b, 'bTwos bThrees b', C.violet, 24, 'input'],
      [
        r.meet,
        'meet meetTwos meetThrees' + (projection ? '' : ' output'),
        C.gold,
        28,
        projection ? 'intermediate' : 'output'
      ],
      [r.join, 'join joinTwos joinThrees', C.mint, 32, 'intermediate']
    ]) {
      const q = point(
        nodes.find(n => n.value === value),
        compact,
        projection
      );
      body += mark(key, ring(q.x, q.y, radius, color, 3), 'input' === role ? 'input' : role, value);
    }
    if (pin?.valid) {
      for (const [key, radius] of [
        ['a', 35],
        ['b', 38]
      ]) {
        const q = point(
          nodes.find(n => n.value === pin[key]),
          compact,
          projection
        );
        body += mark(
          'pinned ' + key,
          ring(q.x, q.y, radius, '#d5c4fb', 1.5, 'stroke-dasharray="3 5"'),
          'reference',
          pin[key]
        );
      }
    }
    if (!projection) {
      const x = compact ? 22 : 474,
        y = compact ? 412 : 113;
      body +=
        mark('aTwos aThrees a', text(x, y, 'a = ' + r.a, C.cyan, 20), 'input', r.a) +
        mark(
          'bTwos bThrees b',
          text(x + (compact ? 164 : 0), y + (compact ? 0 : 39), 'b = ' + r.b, C.violet, 20),
          'input',
          r.b
        );
      body +=
        mark(
          'output meet',
          text(x, y + (compact ? 47 : 91), 'Meet · gcd = ' + r.meet, C.gold, 22),
          'output',
          r.meet
        ) +
        mark(
          'join',
          text(x, y + (compact ? 85 : 137), 'Join · lcm = ' + r.join, C.mint, 20),
          'intermediate',
          r.join
        );
      body += text(
        20,
        compact ? 530 : 403,
        'Each upward edge adds one prime factor.',
        C.muted,
        compact ? 15 : 17
      );
      return frame(
        id,
        body,
        o,
        'The complete divisor lattice of 72. Cyan selects a; violet selects b; the gold ring is their greatest common divisor and the green ring is their least common multiple. Coincident rings keep all roles visible. Height is the total prime-exponent count, not divisor magnitude. ' +
          (pin?.valid ? 'Dashed pale rings mark the pinned tray sizes.' : ''),
        'Upward means divisibility: an edge multiplies by 2 or 3. Height counts prime factors, not numerical size. ' +
          (pin?.valid ? 'Dashed rings retain the pinned a and b.' : ''),
        compact ? 550 : 425
      );
    }
    const chainY = compact ? 479 : 310,
      chainXs = compact ? [51, 137, 223, 309] : [482, 560, 638, 716];
    const chainKeys = [1, 2, 4, 8];
    for (let j = 0; j < 3; j++) body += line(chainXs[j], chainY, chainXs[j + 1], chainY, C.grid, 2);
    for (let j = 0; j < 4; j++)
      body +=
        `<circle data-projection-image="${chainKeys[j]}" cx="${chainXs[j]}" cy="${chainY}" r="15" fill="${C.bg}" stroke="${C.grid}" stroke-width="2"/>` +
        text(chainXs[j], chainY + 6, chainKeys[j], C.ink, 18, 'middle');
    for (const [index, [value, source, key, color, radius, role]] of [
      [r.projectedA, r.a, 'aTwos projectedA', C.cyan, 19, 'intermediate'],
      [r.projectedB, r.b, 'bTwos projectedB', C.violet, 23, 'intermediate'],
      [r.projectedMeet, r.meet, 'output projectedMeet meetAfterProjection', C.gold, 27, 'output'],
      [r.projectedJoin, r.join, 'projectedJoin joinAfterProjection', C.mint, 31, 'intermediate']
    ].entries()) {
      const q = point(
          nodes.find(n => n.value === source),
          compact,
          projection
        ),
        x = chainXs[chainKeys.indexOf(value)];
      body += mark(
        key,
        `<path data-projection-from="${source}" data-projection-to="${value}" d="M ${q.x + radius + 3} ${q.y} H ${compact ? 333 + index * 5 : 435 + index * 5} V ${chainY - 33} H ${x} V ${chainY - radius - 2}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.5"/>` +
          ring(x, chainY, radius, color, 2),
        role,
        value
      );
    }
    const tx = compact ? 19 : 465,
      ty = compact ? 379 : 96;
    body +=
      text(
        tx,
        ty,
        'Meet, then label: ' + r.meet + ' → ' + r.projectedMeet,
        C.gold,
        compact ? 17 : 19
      ) +
      text(
        tx,
        ty + 29,
        'Label, then meet: gcd(' + r.projectedA + ', ' + r.projectedB + ')',
        C.ink,
        compact ? 17 : 19
      ) +
      mark(
        'output projectedMeet meetAfterProjection',
        text(tx, ty + 57, 'Both routes give ' + r.output, C.gold, compact ? 20 : 22),
        'output',
        r.output
      );
    body += mark(
      'projectedJoin joinAfterProjection',
      text(
        compact ? 20 : 465,
        compact ? 540 : 375,
        'Join also agrees: ' + r.join + ' → ' + r.projectedJoin,
        C.mint,
        compact ? 17 : 19
      ),
      'intermediate',
      r.projectedJoin
    );
    return frame(
      id,
      body,
      o,
      'The complete 12-node source lattice maps to the four-node chain 1, 2, 4, 8. Colored dashed lines connect the selected source values and their labels; arrows do not measure distance. Both meet routes and both join routes agree. Three source values with the same power of 2 share each image, so the map is not injective. ' +
        (pin?.valid ? 'Pale dashed rings retain pinned source tray sizes.' : ''),
      'The map keeps the power of 2 and forgets the power of 3. Each chain node has three source values. Source height counts prime factors; chain spacing encodes order, not numerical distance.',
      compact ? 568 : 425
    );
  }
  function graph(id, p, r, o) {
    const projection = id === 'lattice-projection',
      seriesFor = (params, key, color) => ({
        id: key,
        label: key === 'current' ? 'Current fixed exponents' : 'Pinned fixed exponents',
        color,
        dots: true,
        quantity: 'aTwos output',
        points: [0, 1, 2, 3].map(x => ({ x, y: curveValue(id, params, x) }))
      });
    const series = [seriesFor(p, 'current', C.gold)],
      current = [
        {
          x: p.aTwos,
          y: r.output,
          label: 'Current divisor result',
          quantity: 'aTwos output',
          color: C.cyan,
          draggable: o.sceneControl !== false
        }
      ],
      pin = o.baseline && evaluate(id, o.baseline);
    if (pin?.valid) {
      series.push(seriesFor(pin.parameters, 'pinned', C.violet));
      current.push({
        x: pin.parameters.aTwos,
        y: pin.output,
        label: 'Pinned divisor result',
        quantity: 'output',
        color: C.violet
      });
    }
    return Plot.render(
      {
        title: get(id).title,
        description:
          'Four legal whole powers of 2 in a are evaluated with the other three exponents fixed. Dots are exact discrete states; no intervening real-exponent values are asserted.',
        x: {
          key: 'aTwos',
          label: 'Power of 2 in a · r',
          min: 0,
          max: 3,
          value: p.aTwos,
          step: 1,
          discrete: true
        },
        y: {
          label: projection ? 'Projected gcd value' : 'Greatest common divisor value',
          min: 0,
          max: projection ? 8 : 72
        },
        series,
        current,
        notes: [
          'Four dots only; no continuous curve. The vertical scale is the actual integer result. ' +
            (projection
              ? 'Changing a power of 3 leaves this projected result fixed.'
              : 'Other prime exponents stay fixed along each series.')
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
        text(20, 55, 'Choose whole exponents in range.', C.gold, 18),
        o,
        'The exponent inputs are invalid. No current lattice quantities are drawn.',
        'The controls accept only the declared whole prime exponents.',
        110
      );
    return o.view === 'graph'
      ? graph(id, r.parameters, r, o)
      : lattice(r.parameters, r, o, id === 'lattice-projection');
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
    topology: () => topology
  });
});
