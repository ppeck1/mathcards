/* Three bounded quantitative lessons. The shared host owns clocks and inputs. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./plot-view.js') : root.AtlasPlotView);
  if (node) module.exports = api;
  root.AtlasEssentialChange = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const pi = Math.PI,
    tau = 2 * pi;
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const field = (key, label, value, min, max, unit = 'dimensionless', extra = {}) => ({
    key,
    label,
    value,
    min,
    max,
    step: 0.01,
    unit,
    ...extra
  });
  const definitions = freeze({
    'complex-logarithm': {
      title: 'Complex logarithm and its cut',
      axis: 'angle',
      unit: 'rad',
      primaryLabel: 'Imaginary log coordinate v',
      expression: 'z = r exp(iθ); u = ln r; v = Arg(z) + 2πk',
      setting:
        'A designer tracks a rotating complex signal. Its radius and direction locate z; the logarithm records log-radius and an angle on a selected sheet.',
      limits:
        'This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.',
      controls: [
        field('radius', 'Radius r', 2, 0.25, 3),
        field('angle', 'Unwrapped angle θ', 3.8, -tau, tau, 'rad'),
        field('sheet', 'Log sheet k', 0, -2, 2, 'dimensionless', { step: 1, discrete: true })
      ]
    },
    continuity: {
      title: 'Continuity at a single point',
      axis: 'delta',
      unit: 'dimensionless',
      primaryLabel: 'Punctured-window supremum B',
      expression: 'B = δ + |c| (line); B = 1 + |c| (jump)',
      setting:
        'A plotting rule is checked near its zero input. Move the neighborhood width, tolerance and separately assigned center value; compare the current window with the full continuity condition.',
      limits:
        'At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.',
      controls: [
        {
          key: 'family',
          label: 'Function family',
          type: 'select',
          value: 'line',
          options: [
            { value: 'line', label: 'Punctured line' },
            { value: 'jump', label: 'Jump at zero' }
          ]
        },
        field('pointValue', 'Center value c', 0, -1, 1, 'dimensionless', { step: 0.125 }),
        field('delta', 'Neighborhood radius δ', 0.5, 0.0625, 1.5, 'dimensionless', {
          step: 0.0625
        }),
        field('epsilon', 'Output tolerance ε', 0.5, 0.0625, 2, 'dimensionless', { step: 0.0625 })
      ]
    },
    'local-global-optimum': {
      title: 'Local wells and the global minimum',
      axis: 'probeX',
      unit: 'dimensionless',
      primaryLabel: 'Current objective V(x)',
      expression: 'V(x) = (x² − 1)² + t x; −2 ≤ x ≤ 2',
      setting:
        'A toy planning score has two competing preferred arrangements. A small bias tilts their relative scores. Compare a chosen setting with both local wells and the best feasible value.',
      limits:
        'This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.',
      controls: [
        field('tilt', 'Score tilt t', 0.25, -0.5, 0.5),
        field('probeX', 'Chosen setting x', 0.9, -2, 2)
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions));
  const has = id => typeof id === 'string' && Object.hasOwn(definitions, id);
  const get = id => {
    if (!has(id)) throw new RangeError('Unknown essential-change lesson.');
    return definitions[id];
  };
  const defaults = id => Object.fromEntries(get(id).controls.map(c => [c.key, c.value]));
  const controls = id =>
    get(id).controls.map(({ value, ...c }) => ({
      ...c,
      ...(c.options ? { options: c.options.map(o => ({ ...o })) } : {})
    }));
  function validateParams(id, input = {}) {
    const errors = [],
      parameters = {};
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared lesson input object.' }],
        warnings: []
      };
    const fields = get(id).controls;
    for (const key of Object.keys(input))
      if (!fields.some(c => c.key === key)) errors.push({ field: key, message: 'Unknown input.' });
    for (const c of fields) {
      const value = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      const valid =
        c.type === 'select'
          ? c.options.some(o => o.value === value)
          : typeof value === 'number' &&
            Number.isFinite(value) &&
            value >= c.min &&
            value <= c.max &&
            (!c.discrete || Number.isInteger(value));
      if (valid) parameters[c.key] = value;
      else
        errors.push({
          field: c.key,
          message: c.discrete
            ? 'Choose an integer sheet in the declared range.'
            : 'Choose a finite supported value or declared family.'
        });
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  function principalAngle(angle) {
    let a = angle % tau;
    if (a <= -pi) a += tau;
    else if (a > pi) a -= tau;
    return a === 0 ? 0 : a;
  }
  function exactTrig(angle) {
    const q = angle / (pi / 2);
    if (Number.isInteger(q)) {
      const j = ((q % 4) + 4) % 4;
      return [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1]
      ][j];
    }
    return [Math.cos(angle), Math.sin(angle)];
  }
  // TwoSum preserves the sign of the exact sum of the supplied binary numbers
  // when its rounded value equals the comparison target.
  function compareSum(a, b, target) {
    const sum = a + b,
      tail = sum - a,
      error = a - (sum - tail) + (b - tail);
    return sum < target ? -1 : sum > target ? 1 : error < 0 ? -1 : error > 0 ? 1 : 0;
  }
  const cost = (x, t) => (x * x - 1) ** 2 + t * x;
  const derivative = (x, t) => 4 * x * (x * x - 1) + t;
  function stationaryRoots(tilt) {
    if (tilt === 0) return [-1, 0, 1];
    // The three disjoint basins persist throughout |t|<=1/2. Starting at
    // -1, 0 and 1 also avoids spurious well offsets near a tiny nonzero tilt.
    return [-1, 0, 1].map(start => {
      let x = start;
      for (let j = 0; j < 9; j++) x -= (4 * x * (x * x - 1) + tilt) / (12 * x * x - 4);
      return x === 0 ? 0 : x;
    });
  }
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters;
    if (id === 'complex-logarithm') {
      const arg = principalAngle(p.angle),
        [co, si] = exactTrig(p.angle),
        realPart = Math.log(p.radius),
        imaginary = arg + tau * p.sheet;
      return {
        ...checked,
        status: 'valid',
        pi,
        tau,
        principalAngle: arg,
        realPart,
        imaginary,
        output: imaginary,
        zReal: p.radius * co,
        zImag: p.radius * si,
        liftedImaginary: p.angle + tau * p.sheet,
        winding: Math.round((p.angle - arg) / tau),
        onCut: Math.abs(arg) === pi,
        holomorphicDomain: Math.abs(arg) !== pi
      };
    }
    if (id === 'continuity') {
      const jump = p.family === 'jump',
        first = jump ? 1 : p.delta,
        bound = first + Math.abs(p.pointValue),
        comparison = compareSum(first, Math.abs(p.pointValue), p.epsilon),
        windowPass = jump ? comparison < 0 : comparison <= 0,
        continuous = !jump && p.pointValue === 0;
      return {
        ...checked,
        status: 'valid',
        bound,
        output: bound,
        boundAttained: jump,
        windowPass,
        windowIndicator: windowPass ? 1 : 0,
        continuous,
        continuityIndicator: continuous ? 1 : 0,
        leftLimit: jump ? -1 : 0,
        rightLimit: jump ? 1 : 0,
        limitValue: jump ? null : 0,
        farValue: p.pointValue >= 0 ? -first : first
      };
    }
    const roots = stationaryRoots(p.tilt),
      values = roots.map(x => cost(x, p.tilt)),
      candidates = [
        { kind: 'left endpoint', x: -2, value: cost(-2, p.tilt) },
        ...roots.map((x, i) => ({
          kind: i === 1 ? 'local maximum' : 'local minimum',
          x,
          value: values[i]
        })),
        { kind: 'right endpoint', x: 2, value: cost(2, p.tilt) }
      ],
      globalValue = Math.min(...candidates.map(c => c.value)),
      globalXs = p.tilt === 0 ? [-1, 1] : [p.tilt > 0 ? roots[0] : roots[2]],
      current = cost(p.probeX, p.tilt);
    return {
      ...checked,
      status: 'valid',
      output: current,
      cost: current,
      derivative: derivative(p.probeX, p.tilt),
      stationaryRoots: roots,
      candidates,
      leftMinimumX: roots[0],
      leftMinimumValue: values[0],
      barrierX: roots[1],
      barrierValue: values[1],
      rightMinimumX: roots[2],
      rightMinimumValue: values[2],
      endpointLeftValue: candidates[0].value,
      endpointRightValue: candidates[4].value,
      globalValue,
      globalXs,
      globalCount: globalXs.length,
      globalX: globalXs[0],
      gap: Math.max(0, current - globalValue)
    };
  }
  const canInterpolate = (id, a, b) => {
    const x = validateParams(id, a),
      y = validateParams(id, b);
    if (!x.valid || !y.valid) return false;
    if (id === 'continuity') return x.parameters.family === y.parameters.family;
    if (id === 'complex-logarithm') {
      if (x.parameters.sheet !== y.parameters.sheet) return false;
      const lo = Math.min(x.parameters.angle, y.parameters.angle),
        hi = Math.max(x.parameters.angle, y.parameters.angle);
      return ![-pi, pi].some(cut => lo <= cut && hi > cut);
    }
    return true;
  };
  const curveValue = (id, p, x) => {
    if (!has(id)) return null;
    const r = evaluate(id, { ...p, [get(id).axis]: x });
    return r.valid ? r.output : null;
  };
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
      sweeps: controls(id).filter(c => c.type !== 'select'),
      canInterpolate: (a, b) => canInterpolate(id, a, b),
      readout: (p, r) => ({
        expression: d.expression,
        stats: !r.valid
          ? []
          : id === 'complex-logarithm'
            ? [
                {
                  label: 'IMAGINARY LOG COORDINATE',
                  value: r.output,
                  note: 'radians on the selected sheet'
                },
                { label: 'REAL LOG COORDINATE', value: r.realPart, note: 'natural log of radius' },
                {
                  label: 'CUT STATUS',
                  value: r.onCut ? 'boundary value' : 'off cut',
                  note: 'holomorphic branch excludes the cut'
                }
              ]
            : id === 'continuity'
              ? [
                  {
                    label: 'WINDOW SUPREMUM',
                    value: r.bound,
                    note: r.boundAttained
                      ? 'attained; strict inequality required'
                      : 'not attained; equality is permitted'
                  },
                  {
                    label: 'THIS WINDOW',
                    value: r.windowPass ? 'passes' : 'fails',
                    note: 'one supplied epsilon and delta'
                  },
                  {
                    label: 'CONTINUOUS AT ZERO',
                    value: r.continuous ? 'yes' : 'no',
                    note: 'analytic family classification'
                  }
                ]
              : [
                  { label: 'CURRENT SCORE', value: r.output, note: 'dimensionless toy objective' },
                  {
                    label: 'GLOBAL MINIMUM',
                    value: r.globalValue,
                    note: 'all stationary points and endpoints compared'
                  },
                  {
                    label: 'GAP TO GLOBAL',
                    value: r.gap,
                    note: r.globalCount === 2 ? 'two equal global wells' : 'one lower global well'
                  }
                ],
        insight: !r.valid
          ? r.errors.map(e => e.message).join(' ')
          : id === 'complex-logarithm'
            ? 'A selected sheet jumps at the principal cut. The separate winding lift follows angle history rather than defining a single-valued function of z.'
            : id === 'continuity'
              ? 'The window result checks this epsilon and delta. Analytic continuity requires the quantified condition for every positive epsilon.'
              : 'A stationary point can be a local maximum or a nonglobal local minimum. The global comparison includes both interval endpoints.'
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
    violet: '#b8a1ff',
    red: '#ffab98'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => Number(v.toFixed(6));
  const f = v => Number(v.toPrecision(5)).toString().replace(/-/g, '−');
  const txt = (x, y, v, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(v)}</text>`;
  const line = (x, y, a, b, color = C.grid, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}">${body}</g>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="5" fill="${color}" ${extra}/>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${color}" ${extra}/>`;
  const path = points => points.map(([x, y], i) => (i ? 'L' : 'M') + n(x) + ' ' + n(y)).join(' ');
  function frame(id, body, o, caption, height = 440) {
    const width = o.compact ? 360 : 760,
      key =
        'essential-' +
        Array.from(String(o.id || id))
          .map(c => (/^[A-Za-z0-9-]$/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${key}-title ${key}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc>${rect(0, 0, width, height, C.bg, 'rx="18"')}<g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function logGeometry(p, r, o) {
    const compact = !!o.compact,
      w = compact ? 360 : 760,
      a = { x: compact ? 180 : 190, y: 200 },
      b = { x: compact ? 180 : 570, y: compact ? 535 : 200 },
      zScale = 42,
      uScale = 80,
      vScale = 8,
      pin = o.baseline && evaluate('complex-logarithm', o.baseline);
    let body = txt(w / 2, 30, 'A rotating input becomes a logarithm', C.ink, compact ? 17 : 25);
    for (const [center, label] of [
      [a, 'Input z plane'],
      [b, 'Selected log value']
    ])
      body +=
        txt(center.x, center.y - 145, label, C.cyan, 19) +
        line(center.x - 145, center.y, center.x + 145, center.y) +
        line(center.x, center.y - 130, center.x, center.y + 130);
    body += line(
      a.x - 3 * zScale,
      a.y,
      a.x,
      a.y,
      C.red,
      'stroke-dasharray="5 4" data-role="branch-cut"'
    );
    body += mark(
      'radius angle zReal zImag',
      line(
        a.x,
        a.y,
        a.x + r.zReal * zScale,
        a.y - r.zImag * zScale,
        C.cyan,
        'stroke-width="3" data-role="input-radius"'
      ) +
        dot(
          a.x + r.zReal * zScale,
          a.y - r.zImag * zScale,
          C.cyan,
          'data-role="z-point" data-real="' +
            r.zReal +
            '" data-imag="' +
            r.zImag +
            '" data-scale="42"'
        ),
      'input'
    );
    body += mark(
      'realPart',
      line(
        b.x,
        b.y,
        b.x + r.realPart * uScale,
        b.y,
        C.gold,
        'stroke-width="3" data-role="log-real"'
      ) + txt(b.x, b.y + 154, 'u = ln r ≈ ' + f(r.realPart), C.gold, 17)
    );
    body += mark(
      'output imaginary principalAngle sheet',
      line(
        b.x + r.realPart * uScale,
        b.y,
        b.x + r.realPart * uScale,
        b.y - r.output * vScale,
        C.mint,
        'stroke-width="3" data-role="log-imaginary"'
      ) +
        dot(
          b.x + r.realPart * uScale,
          b.y - r.output * vScale,
          C.mint,
          'data-role="log-point" data-real="' +
            r.realPart +
            '" data-imag="' +
            r.output +
            '" data-u-scale="80" data-v-scale="8"'
        ),
      'output'
    );
    if (pin?.valid)
      body += mark(
        'output',
        dot(a.x + pin.zReal * zScale, a.y - pin.zImag * zScale, C.violet, 'data-role="pinned-z"') +
          dot(
            b.x + pin.realPart * uScale,
            b.y - pin.output * vScale,
            C.violet,
            'data-role="pinned-log"'
          ),
        'reference'
      );
    body +=
      txt(a.x, a.y + 154, 'z: both axes −3 to 3', C.muted, 14) +
      txt(b.x, b.y - 118, 'v axis: −5π to 5π rad', C.muted, 14) +
      txt(b.x, b.y + 132, 'u axis: −1.5 to 1.5', C.muted, 14);
    const y = compact ? 715 : 402;
    body += mark(
      'angle sheet principalAngle output',
      txt(
        w / 2,
        y,
        'v = ' + f(r.principalAngle) + ' + 2π·' + p.sheet + ' ≈ ' + f(r.output) + ' rad',
        C.mint,
        compact ? 16 : 21
      ),
      'output'
    );
    return frame(
      'complex-logarithm',
      body,
      o,
      'Input and log planes use fixed separately labeled scales. A point on the red cut has the stated boundary principal value, but is excluded from the holomorphic branch.',
      compact ? 750 : 440
    );
  }
  function continuityGeometry(p, r, o) {
    const w = o.compact ? 360 : 760,
      left = 44,
      right = w - 38,
      top = 70,
      bottom = 340,
      sx = (right - left) / 4,
      sy = (bottom - top) / 6.4,
      px = x => left + (x + 2) * sx,
      py = y => bottom - (y + 3.2) * sy,
      pin = o.baseline && evaluate('continuity', o.baseline);
    let body = txt(w / 2, 30, 'A window is not the whole definition', C.ink, o.compact ? 18 : 25);
    body += mark(
      'epsilon pointValue',
      rect(
        left,
        py(p.pointValue + p.epsilon),
        right - left,
        2 * p.epsilon * sy,
        C.mint,
        'fill-opacity=".12" data-role="epsilon-band" data-y-scale="' +
          sy +
          '" data-epsilon="' +
          p.epsilon +
          '"'
      ),
      'reference'
    );
    body += mark(
      'delta',
      rect(
        px(-p.delta),
        top,
        2 * p.delta * sx,
        bottom - top,
        C.cyan,
        'fill-opacity=".10" data-role="delta-window" data-x-scale="' +
          sx +
          '" data-delta="' +
          p.delta +
          '"'
      ) +
        line(px(-p.delta), top, px(-p.delta), bottom, C.cyan, 'stroke-dasharray="4 4"') +
        line(px(p.delta), top, px(p.delta), bottom, C.cyan, 'stroke-dasharray="4 4"'),
      'input'
    );
    body += line(left, py(0), right, py(0)) + line(px(0), top, px(0), bottom);
    const sides = [
      [-1.9, 0],
      [0, 1.9]
    ];
    for (const [a, b] of sides) {
      const value = x => (p.family === 'line' ? x : x < 0 ? -1 : 1),
        ya = a === 0 ? 1 : value(a),
        yb = b === 0 ? -1 : value(b);
      body += mark(
        'function',
        line(
          px(a),
          py(p.family === 'line' ? a : ya),
          px(b),
          py(p.family === 'line' ? b : yb),
          C.muted,
          'stroke-width="2"'
        ),
        'reference'
      );
    }
    for (const sign of [-1, 1]) {
      const edge = sign * p.delta,
        value = p.family === 'line' ? edge : sign;
      body += mark(
        'delta pointValue bound output function',
        line(
          px(0),
          py(p.family === 'line' ? 0 : sign),
          px(edge),
          py(value),
          C.gold,
          'stroke-width="3"'
        ) +
          dot(
            px(edge),
            py(value),
            C.bg,
            'stroke="' + C.gold + '" stroke-width="2" data-role="excluded-window-end"'
          )
      );
    }
    for (const value of p.family === 'line' ? [0] : [-1, 1])
      body += dot(
        px(0),
        py(value),
        C.bg,
        'stroke="' + C.muted + '" stroke-width="2" data-role="puncture"'
      );
    body += mark(
      'pointValue',
      dot(
        px(0),
        py(p.pointValue),
        C.cyan,
        'data-role="center-value" data-value="' + p.pointValue + '"'
      ),
      'input'
    );
    const bx = right - 12;
    body += mark(
      'bound output pointValue',
      line(
        bx,
        py(p.pointValue),
        bx,
        py(r.farValue),
        C.mint,
        'stroke-width="4" data-role="bound-bracket" data-bound="' +
          r.bound +
          '" data-y-scale="' +
          sy +
          '"'
      ) +
        dot(
          bx,
          py(r.farValue),
          r.boundAttained ? C.mint : C.bg,
          'stroke="' + C.mint + '" stroke-width="2" data-role="bound-end"'
        ),
      'output'
    );
    if (pin?.valid)
      body += mark(
        'output',
        line(
          left,
          py(pin.parameters.pointValue),
          right,
          py(pin.parameters.pointValue),
          C.violet,
          'stroke-dasharray="6 4" data-role="pinned-center"'
        ),
        'reference'
      );
    body +=
      txt(left, bottom + 22, 'x = −2', C.muted, 13, 'start') +
      txt(px(0), bottom + 22, '0', C.muted, 13) +
      txt(right, bottom + 22, '2', C.muted, 13, 'end');
    body += mark(
      'bound output delta epsilon pointValue',
      txt(
        w / 2,
        397,
        'B ≈ ' + f(r.bound) + '; window ' + (r.windowPass ? 'passes' : 'fails'),
        C.mint,
        o.compact ? 19 : 24
      ),
      'output'
    );
    return frame(
      'continuity',
      body,
      o,
      'The horizontal neighborhood excludes zero and its boundary. The vertical band is centered at c with radius epsilon. The isolated cyan point is f(0); a passing current window does not prove continuity.'
    );
  }
  function optimumGeometry(p, r, o) {
    const w = o.compact ? 360 : 760,
      left = 42,
      right = w - 30,
      top = 66,
      bottom = 326,
      px = x => left + ((x + 2) * (right - left)) / 4,
      py = v => bottom - ((v + 1) * (bottom - top)) / 12,
      pin = o.baseline && evaluate('local-global-optimum', o.baseline);
    let body = txt(w / 2, 30, 'Local wells and the global score', C.ink, o.compact ? 17 : 25);
    body += line(left, py(0), right, py(0)) + line(px(0), top, px(0), bottom);
    const points = Array.from({ length: 161 }, (_, i) => {
      const x = -2 + (4 * i) / 160;
      return [px(x), py(cost(x, p.tilt))];
    });
    body += mark(
      'tilt function',
      `<path d="${path(points)}" fill="none" stroke="${C.cyan}" stroke-width="3" data-role="cost-curve"/>`,
      'input'
    );
    for (const c of r.candidates) {
      const global = r.globalXs.some(x => x === c.x),
        color = global ? C.mint : c.kind === 'local minimum' ? C.gold : C.muted;
      body += mark(
        global ? 'globalValue globalX' : 'stationary',
        dot(
          px(c.x),
          py(c.value),
          color,
          'data-role="candidate" data-kind="' +
            c.kind +
            '" data-x="' +
            c.x +
            '" data-cost="' +
            c.value +
            '"'
        ) +
          txt(
            px(c.x),
            py(c.value) - 12,
            c.kind === 'local minimum' ? (global ? 'global' : 'local') : '',
            color,
            13
          ),
        'reference'
      );
    }
    body += mark(
      'probeX output cost gap',
      line(
        px(p.probeX),
        py(r.globalValue),
        px(p.probeX),
        py(r.output),
        C.mint,
        'stroke-width="3" data-role="global-gap" data-gap="' +
          r.gap +
          '" data-y-scale="' +
          (bottom - top) / 12 +
          '"'
      ) +
        dot(
          px(p.probeX),
          py(r.output),
          C.cyan,
          'data-role="probe-point" data-x="' + p.probeX + '" data-cost="' + r.output + '"'
        ),
      'output'
    );
    if (pin?.valid)
      body += mark(
        'output',
        dot(px(pin.parameters.probeX), py(pin.output), C.violet, 'data-role="pinned-probe"'),
        'reference'
      );
    body +=
      txt(left, bottom + 24, 'x = −2', C.muted, 13, 'start') +
      txt(right, bottom + 24, '2', C.muted, 13, 'end') +
      txt(
        w / 2,
        380,
        'V(x) ≈ ' + f(r.output) + '; best ≈ ' + f(r.globalValue),
        C.mint,
        o.compact ? 18 : 23
      ) +
      txt(
        w / 2,
        410,
        r.globalCount === 2 ? 'Two equal global wells' : 'Gold marks the higher local well',
        C.muted,
        14
      );
    return frame(
      'local-global-optimum',
      body,
      o,
      'The fixed score scale is −1 to 11. Gold and green candidate dots locate actual local and global minima; endpoints are compared too. Probe height and its green gap bracket measure the current score and excess over the global minimum.'
    );
  }
  function graph(id, p, r, o) {
    const d = get(id),
      pin = o.baseline && evaluate(id, o.baseline);
    if (id === 'complex-logarithm') {
      const segments = [
          [-tau, -pi],
          [-pi, pi],
          [pi, tau]
        ],
        series = segments.map(([lo, hi], i) => ({
          id: 'sheet-segment-' + i,
          label: i === 0 ? 'Selected sheet (separate cut segments)' : '',
          quantity: 'angle principalAngle sheet output imaginary',
          color: C.mint,
          points: Array.from({ length: 33 }, (_, j) => {
            const x = lo + ((hi - lo) * j) / 32;
            return {
              x,
              y: i > 0 && j === 0 ? -pi + tau * p.sheet : principalAngle(x) + tau * p.sheet
            };
          })
        }));
      const html = Plot.render(
        {
          title: 'Log angle and explicit cut jumps',
          description:
            'A fixed sheet follows the principal argument on separate segments; no line joins opposite sides of a cut.',
          x: {
            key: 'angle',
            label: 'Unwrapped input angle θ',
            unit: 'rad',
            min: -tau,
            max: tau,
            value: p.angle
          },
          y: { min: -6 * pi, max: 6 * pi, label: 'Imaginary log coordinate v (rad)' },
          series: [
            ...series,
            {
              id: 'winding-lift',
              label: 'Continuous history lift',
              quantity: 'liftedImaginary angle',
              color: C.gold,
              dashed: true,
              points: [
                { x: -tau, y: -tau + tau * p.sheet },
                { x: tau, y: tau + tau * p.sheet }
              ]
            }
          ],
          current: [
            {
              x: p.angle,
              y: r.output,
              label: 'Selected log value',
              quantity: 'output imaginary',
              color: C.mint
            },
            ...(pin?.valid
              ? [
                  {
                    x: pin.parameters.angle,
                    y: pin.output,
                    label: 'Pinned value',
                    quantity: 'output',
                    color: C.violet
                  }
                ]
              : [])
          ],
          notes: [
            'Arg lies in (−π,π]. Open lower cut endpoints are limits, not assigned boundary values. The dashed history lift is not a single-valued logarithm of z.'
          ]
        },
        o
      );
      let endpoints = '';
      for (const x of [-pi, pi]) {
        const xx = 82 + ((x + tau) / (2 * tau)) * 636,
          upper = pi + tau * p.sheet,
          lower = -pi + tau * p.sheet,
          yy = v => 84 + 242 - ((v + 6 * pi) / (12 * pi)) * 242;
        endpoints +=
          dot(xx, yy(upper), C.mint, 'data-role="cut-closed"') +
          dot(xx, yy(lower), C.bg, 'stroke="' + C.mint + '" stroke-width="2" data-role="cut-open"');
      }
      return html.replace('</g></svg>', endpoints + '</g></svg>');
    }
    if (id === 'continuity')
      return Plot.render(
        {
          title: 'Window bound as the neighborhood shrinks',
          description:
            'The supremum depends on the selected family and center value. Epsilon is a separate horizontal threshold.',
          x: {
            key: 'delta',
            label: 'Neighborhood radius δ',
            min: 0.0625,
            max: 1.5,
            value: p.delta
          },
          y: { min: 0, max: 2.6, label: 'Punctured-window supremum B' },
          series: [
            {
              id: 'bound',
              label: 'Window supremum',
              quantity: 'delta pointValue bound output',
              color: C.mint,
              points: [0.0625, 1.5].map(x => ({ x, y: curveValue(id, p, x) }))
            },
            {
              id: 'tolerance',
              label: 'Tolerance ε',
              quantity: 'epsilon',
              color: C.gold,
              dashed: true,
              points: [
                { x: 0.0625, y: p.epsilon },
                { x: 1.5, y: p.epsilon }
              ]
            }
          ],
          current: [
            {
              x: p.delta,
              y: r.bound,
              label: 'Current window bound',
              quantity: 'delta bound output',
              color: C.mint
            },
            ...(pin?.valid
              ? [
                  {
                    x: pin.parameters.delta,
                    y: pin.bound,
                    label: 'Pinned window',
                    quantity: 'output',
                    color: C.violet
                  }
                ]
              : [])
          ],
          notes: [
            p.family === 'line'
              ? 'The line supremum is not attained: equality with epsilon still passes this open window.'
              : 'The jump supremum is attained: equality with epsilon fails the strict test.',
            'The analytic continuity classification is separate from this finite-window graph.'
          ]
        },
        o
      );
    return Plot.render(
      {
        title: 'Stationary points are derivative zeros',
        description:
          'This graph measures V′(x), while Geometry measures the objective V(x). A zero crossing alone does not certify a global minimum.',
        x: { key: 'probeX', label: 'Chosen setting x', min: -2, max: 2, value: p.probeX },
        y: { min: -25, max: 25, label: 'Derivative V′(x)' },
        series: [
          {
            id: 'derivative',
            label: 'Derivative at the current tilt',
            quantity: 'tilt derivative',
            color: C.gold,
            points: Array.from({ length: 121 }, (_, i) => {
              const x = -2 + (4 * i) / 120;
              return { x, y: derivative(x, p.tilt) };
            })
          },
          ...(pin?.valid
            ? [
                {
                  id: 'pinned-derivative',
                  label: 'Pinned tilt derivative',
                  quantity: 'derivative',
                  color: C.violet,
                  dashed: true,
                  points: Array.from({ length: 121 }, (_, i) => {
                    const x = -2 + (4 * i) / 120;
                    return { x, y: derivative(x, pin.parameters.tilt) };
                  })
                }
              ]
            : [])
        ],
        current: [
          ...r.stationaryRoots.map((x, i) => ({
            x,
            y: 0,
            label: i === 1 ? 'Local maximum' : 'Local minimum',
            quantity: 'stationary',
            color: i === 1 ? C.muted : C.mint
          })),
          {
            x: p.probeX,
            y: r.derivative,
            label: 'Current derivative',
            quantity: 'probeX derivative',
            color: C.cyan
          }
        ],
        notes: [
          'All three stationary roots are solved before both interval endpoints join the global score comparison.'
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
        txt(o.compact ? 180 : 380, 160, 'Choose supported model inputs', C.gold, 18),
        o,
        r.errors.map(e => e.message).join(' ')
      );
    return o.view === 'graph'
      ? graph(id, r.parameters, r, o)
      : id === 'complex-logarithm'
        ? logGeometry(r.parameters, r, o)
        : id === 'continuity'
          ? continuityGeometry(r.parameters, r, o)
          : optimumGeometry(r.parameters, r, o);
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
    canInterpolate,
    principalAngle,
    stationaryRoots
  });
});
