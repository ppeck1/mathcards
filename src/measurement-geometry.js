/* Distances and coordinates: measured geometry with host-owned animation time. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports ? require('./plot-view.js') : root.AtlasPlotView
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasMeasurementGeometry = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Plot) {
  'use strict';
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const field = (key, label, value, min, max, step, unit = 'm') => ({
    key,
    label,
    value,
    min,
    max,
    step,
    unit
  });
  const definitions = freeze({
    'euclidean-distance': {
      title: 'Distance between two locations',
      expression: 'd = √((x₂−x₁)²+(y₂−y₁)²)',
      axis: 'qx',
      unit: 'm',
      primaryLabel: 'Straight-line separation d',
      ymin: 0,
      ymax: 9,
      setting:
        'A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.',
      limits:
        'Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.',
      controls: [
        field('px', 'First location x₁', -1, -3, 3, 0.05),
        field('py', 'First location y₁', -1, -3, 3, 0.05),
        field('qx', 'Second location x₂', 2, -3, 3, 0.05),
        field('qy', 'Second location y₂', 1, -3, 3, 0.05)
      ]
    },
    'metric-space': {
      title: 'A distance rule shapes a neighborhood',
      expression: 'd = selected distance from the origin',
      axis: 'x',
      unit: 'm',
      primaryLabel: 'Selected metric distance d',
      ymin: 0,
      ymax: 6,
      setting:
        'A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.',
      limits:
        'The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets supplied numbers by their exact decimal Number.toString readings. Rounded distance readouts do not decide boundary equality.',
      controls: [
        field('x', 'Location x', 1.5, -3, 3, 0.05),
        field('y', 'Location y', 1, -3, 3, 0.05),
        field('radius', 'Open-ball radius r', 2, 0.25, 2.5, 0.05),
        {
          key: 'metric',
          label: 'Distance rule',
          type: 'select',
          value: 'euclidean',
          unit: '',
          options: [
            { value: 'euclidean', label: 'Euclidean: straight line' },
            { value: 'manhattan', label: 'Manhattan: sum of axis changes' },
            { value: 'maximum', label: 'Maximum: largest axis change' }
          ]
        }
      ]
    },
    'polar-coordinate': {
      title: 'Radius and angle locate a point',
      expression: 'x = r cos θ; y = r sin θ',
      axis: 'angle',
      unit: 'm',
      primaryLabel: 'Horizontal coordinate x',
      ymin: -3,
      ymax: 3,
      setting:
        'A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.',
      limits:
        'Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.',
      controls: [
        field('radius', 'Arm radius r', 2, 0, 3, 0.05),
        field('angle', 'Signed angle θ', Math.PI / 6, -Math.PI, Math.PI, 0.02, 'rad')
      ]
    }
  });
  const ids = Object.freeze(Object.keys(definitions)),
    has = id => typeof id === 'string' && Object.hasOwn(definitions, id),
    get = id => {
      if (!has(id)) throw new RangeError('Unknown measured geometry.');
      return definitions[id];
    };
  const defaults = id => Object.fromEntries(get(id).controls.map(c => [c.key, c.value]));
  const controls = id =>
    get(id).controls.map(({ value, ...c }) => ({
      ...c,
      ...(c.options ? { options: c.options.map(o => ({ ...o })) } : {})
    }));
  // Membership follows the exact decimal readings of the supplied numbers;
  // a rounded distance readout must not turn equality into an interior point.
  function ballComparison(p) {
    const parts = [p.x, p.y, p.radius].map(v => {
        const [mantissa, exponent = '0'] = Math.abs(v).toString().split('e'),
          fraction = mantissa.split('.')[1] || '',
          scale = fraction.length - Number(exponent);
        return { digits: BigInt(mantissa.replace('.', '')), scale };
      }),
      scale = Math.max(0, ...parts.map(v => v.scale)),
      [x, y, r] = parts.map(v => v.digits * 10n ** BigInt(scale - v.scale));
    const value =
        p.metric === 'euclidean' ? x * x + y * y : p.metric === 'manhattan' ? x + y : x > y ? x : y,
      limit = p.metric === 'euclidean' ? r * r : r;
    return value < limit ? -1 : value > limit ? 1 : 0;
  }
  function validateParams(id, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared coordinate input object.' }],
        warnings: []
      };
    for (const key of Object.keys(input))
      if (!get(id).controls.some(c => c.key === key))
        errors.push({ field: key, message: 'Unknown input.' });
    for (const c of get(id).controls) {
      const v = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (c.type === 'select') {
        if (typeof v !== 'string' || !c.options.some(o => o.value === v))
          errors.push({ field: c.key, message: 'Choose a declared distance rule.' });
        else parameters[c.key] = v;
      } else if (typeof v !== 'number' || !Number.isFinite(v) || v < c.min || v > c.max)
        errors.push({ field: c.key, message: 'Use a finite value inside the stated bounds.' });
      else parameters[c.key] = Object.is(v, -0) ? 0 : v;
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters;
    if (id === 'euclidean-distance') {
      const dx = p.qx - p.px,
        dy = p.qy - p.py;
      return {
        ...checked,
        status: 'valid',
        dx,
        dy,
        horizontal: Math.abs(dx),
        vertical: Math.abs(dy),
        squaredDistance: dx * dx + dy * dy,
        output: Math.hypot(dx, dy)
      };
    }
    if (id === 'metric-space') {
      const ax = Math.abs(p.x),
        ay = Math.abs(p.y),
        euclidean = Math.hypot(p.x, p.y),
        manhattan = ax + ay,
        maximum = Math.max(ax, ay),
        output = { euclidean, manhattan, maximum }[p.metric],
        comparison = ballComparison(p),
        inside = comparison < 0;
      return {
        ...checked,
        status: 'valid',
        ax,
        ay,
        euclidean,
        manhattan,
        maximum,
        output,
        comparison,
        inside,
        margin: p.radius - output,
        metricLabel: { euclidean: 'Euclidean', manhattan: 'Manhattan', maximum: 'Maximum' }[
          p.metric
        ],
        membership: inside
          ? 'inside the open ball'
          : comparison === 0
            ? 'on the excluded boundary'
            : 'outside the open ball'
      };
    }
    const x = p.radius * Math.cos(p.angle),
      y = p.radius * Math.sin(p.angle);
    return {
      ...checked,
      status: 'valid',
      x,
      y,
      output: x,
      cosine: Math.cos(p.angle),
      sine: Math.sin(p.angle),
      angleDefined: p.radius !== 0,
      angleStatus:
        p.radius === 0
          ? 'Every angle represents this origin.'
          : 'Angle is the chosen representative.'
    };
  }
  function specs(id) {
    const d = get(id),
      axis = d.controls.find(c => c.key === d.axis);
    return freeze({
      ...d,
      x: { key: d.axis, label: axis.label, min: axis.min, max: axis.max, unit: axis.unit },
      y: { key: 'output', label: d.primaryLabel, min: d.ymin, max: d.ymax, unit: d.unit }
    });
  }
  function curveValue(id, p, x) {
    const r = evaluate(id, { ...p, [get(id).axis]: x });
    return r.valid ? r.output : null;
  }
  const C = {
    bg: '#10242f',
    ink: '#eef8f4',
    muted: '#a0b5bc',
    grid: '#294352',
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
    f = v => (Math.abs(v) < 5e-12 ? '0' : String(Number(v.toPrecision(4))).replace(/-/g, '−'));
  const text = (x, y, v, color = C.ink, size = 17, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(v)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="${color}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${keys}" data-story-part="${role}">${body}</g>`;
  function frame(id, body, o, caption) {
    const w = o.compact ? 360 : 760,
      key =
        'measured-' +
        Array.from(String(o.id || id))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} 530" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${key}-title ${key}-desc"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc><rect width="100%" height="100%" rx="16" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function geometry(id, p, r, o) {
    const w = o.compact ? 360 : 760,
      cx = w / 2,
      cy = 260,
      scale = Math.min((w - 72) / 7, 39),
      X = x => cx + x * scale,
      Y = y => cy - y * scale,
      pin = o.baseline && evaluate(id, o.baseline);
    let body = text(
      cx,
      31,
      id === 'metric-space'
        ? r.metricLabel + ' distance'
        : id === 'polar-coordinate'
          ? 'Radius and signed angle'
          : 'Two locations, one separation',
      C.ink,
      o.compact ? 21 : 25
    );
    body += '<g data-story-part="reference">';
    for (let k = -3; k <= 3; k++) {
      body += line(X(k), Y(-3), X(k), Y(3)) + line(X(-3), Y(k), X(3), Y(k));
      if (k === -3 || k === 0 || k === 3)
        body +=
          text(X(k), Y(-3) + 20, k, C.muted, 13) + text(X(-3) - 9, Y(k) + 4, k, C.muted, 13, 'end');
    }
    body +=
      line(X(-3), Y(0), X(3), Y(0), C.muted) + line(X(0), Y(-3), X(0), Y(3), C.muted) + '</g>';
    if (id === 'euclidean-distance') {
      body +=
        mark('px py', dot(X(p.px), Y(p.py), C.cyan, 'data-role="first-location"'), 'input') +
        mark('qx qy', dot(X(p.qx), Y(p.qy), C.gold, 'data-role="second-location"'), 'input');
      body +=
        mark(
          'dx horizontal',
          line(X(p.px), Y(p.py), X(p.qx), Y(p.py), C.cyan, 4, 'data-role="horizontal-change"')
        ) +
        mark(
          'dy vertical',
          line(X(p.qx), Y(p.py), X(p.qx), Y(p.qy), C.gold, 4, 'data-role="vertical-change"')
        ) +
        mark(
          'output',
          line(
            X(p.px),
            Y(p.py),
            X(p.qx),
            Y(p.qy),
            C.mint,
            4,
            'data-role="distance-segment" data-value="' + r.output + '"'
          ),
          'output'
        );
      body +=
        mark('px py', text(cx, 67, 'P (' + f(p.px) + ', ' + f(p.py) + ') m', C.cyan, 18), 'input') +
        mark('qx qy', text(cx, 96, 'Q (' + f(p.qx) + ', ' + f(p.qy) + ') m', C.gold, 18), 'input');
      body +=
        mark('dx dy', text(cx, 433, 'Δx ' + f(r.dx) + ' · Δy ' + f(r.dy) + ' m', C.muted, 17)) +
        mark('output', text(cx, 466, 'd = ' + f(r.output) + ' m', C.mint, 26), 'output');
      if (pin?.valid)
        body += mark(
          'output',
          line(
            X(pin.parameters.px),
            Y(pin.parameters.py),
            X(pin.parameters.qx),
            Y(pin.parameters.qy),
            C.violet,
            2,
            'stroke-dasharray="5 4" data-role="pinned-distance"'
          ),
          'reference'
        );
    } else if (id === 'metric-space') {
      const radius = p.radius;
      if (p.metric === 'euclidean')
        body += mark(
          'radius metric',
          `<circle data-role="metric-boundary" cx="${cx}" cy="${cy}" r="${n(radius * scale)}" fill="${C.cyan}" fill-opacity=".08" stroke="${C.cyan}" stroke-width="2" stroke-dasharray="5 4"/>`,
          'input'
        );
      else {
        const points = (
          p.metric === 'manhattan'
            ? [
                [radius, 0],
                [0, radius],
                [-radius, 0],
                [0, -radius]
              ]
            : [
                [-radius, -radius],
                [radius, -radius],
                [radius, radius],
                [-radius, radius]
              ]
        )
          .map(([x, y]) => n(X(x)) + ',' + n(Y(y)))
          .join(' ');
        body += mark(
          'radius metric',
          `<polygon data-role="metric-boundary" points="${points}" fill="${C.cyan}" fill-opacity=".08" stroke="${C.cyan}" stroke-width="2" stroke-dasharray="5 4"/>`,
          'input'
        );
      }
      body += mark(
        'x y',
        line(X(0), Y(0), X(p.x), Y(p.y), C.gold, 2) +
          dot(X(p.x), Y(p.y), r.inside ? C.mint : C.gold, 'data-role="tested-point"'),
        'input'
      );
      body +=
        mark('radius', text(cx, 67, 'Open radius r = ' + f(p.radius) + ' m', C.cyan, 19), 'input') +
        mark('x y', text(cx, 96, 'Point (' + f(p.x) + ', ' + f(p.y) + ') m', C.gold, 18), 'input');
      body +=
        mark('output', text(cx, 433, 'd = ' + f(r.output) + ' m', C.mint, 26), 'output') +
        mark('inside membership', text(cx, 465, r.membership, C.ink, 17), 'output') +
        text(cx, 498, 'Dashed boundary is excluded.', C.muted, 15);
      if (pin?.valid && pin.parameters.metric === p.metric)
        body += mark(
          'output',
          `<circle data-role="pinned-metric-point" cx="${n(X(pin.parameters.x))}" cy="${n(Y(pin.parameters.y))}" r="10" fill="none" stroke="${C.violet}" stroke-width="2"/>`,
          'reference'
        );
    } else {
      body += mark(
        'radius',
        `<circle data-role="radius-circle" cx="${cx}" cy="${cy}" r="${n(p.radius * scale)}" fill="none" stroke="${C.grid}" stroke-width="2"/>`,
        'input'
      );
      body += mark(
        'radius angle',
        line(X(0), Y(0), X(r.x), Y(r.y), C.gold, 3) +
          dot(X(r.x), Y(r.y), C.gold, 'data-role="polar-point"'),
        'input'
      );
      body +=
        mark(
          'x output radius cosine',
          line(X(0), Y(0), X(r.x), Y(0), C.mint, 5, 'data-role="horizontal-projection"'),
          'output'
        ) +
        mark(
          'y radius sine',
          line(X(r.x), Y(0), X(r.x), Y(r.y), C.cyan, 3, 'data-role="vertical-projection"'),
          'output'
        );
      if (p.radius > 0 && p.angle !== 0) {
        const ar = Math.min(p.radius * scale * 0.45, 36),
          endx = cx + ar * Math.cos(p.angle),
          endy = cy - ar * Math.sin(p.angle);
        body += mark(
          'angle',
          `<path data-role="angle-arc" d="M${n(cx + ar)} ${cy}A${n(ar)} ${n(ar)} 0 0 ${p.angle > 0 ? 0 : 1} ${n(endx)} ${n(endy)}" fill="none" stroke="${C.violet}" stroke-width="3"/>`,
          'input'
        );
      }
      body +=
        mark('radius', text(cx, 67, 'r = ' + f(p.radius) + ' m', C.gold, 19), 'input') +
        mark('angle', text(cx, 96, 'θ = ' + f(p.angle) + ' rad', C.violet, 19), 'input') +
        mark('x output', text(cx, 433, 'x = ' + f(r.x) + ' m', C.mint, 25), 'output') +
        mark('y', text(cx, 465, 'y = ' + f(r.y) + ' m', C.cyan, 20), 'output') +
        text(
          cx,
          498,
          p.radius === 0
            ? 'At the origin, angle is not unique.'
            : 'Angle starts at the positive x-axis.',
          C.muted,
          15
        );
      if (pin?.valid)
        body += mark(
          'output',
          `<circle data-role="pinned-polar-point" cx="${n(X(pin.x))}" cy="${n(Y(pin.y))}" r="10" fill="none" stroke="${C.violet}" stroke-width="2"/>`,
          'reference'
        );
    }
    return frame(id, body, o, get(id).limits);
  }
  function plot(id, p, r, o) {
    const s = specs(id),
      axis = controls(id).find(c => c.key === s.axis),
      points = p =>
        Array.from({ length: 121 }, (_, i) => {
          const x = axis.min + ((axis.max - axis.min) * i) / 120;
          return { x, y: curveValue(id, p, x) };
        }),
      series = [
        {
          id: 'selected',
          label: 'Selected rule',
          quantity: s.axis + ' output',
          color: C.gold,
          points: points(p)
        }
      ],
      current = [
        {
          x: p[s.axis],
          y: r.output,
          label: s.primaryLabel,
          quantity: s.axis + ' output',
          color: C.mint,
          draggable: o.sceneControl !== false
        }
      ];
    if (id === 'metric-space')
      series.push({
        id: 'radius',
        label: 'Open-ball radius',
        quantity: 'radius',
        color: C.cyan,
        dashed: true,
        points: [
          { x: axis.min, y: p.radius },
          { x: axis.max, y: p.radius }
        ]
      });
    if (o.baseline && canInterpolate(id, p, o.baseline)) {
      const pin = evaluate(id, o.baseline);
      series.push({
        id: 'pinned',
        label: 'Pinned rule',
        quantity: 'output',
        color: C.violet,
        dashed: true,
        points: points(pin.parameters)
      });
      current.push({
        x: pin.parameters[s.axis],
        y: pin.output,
        label: 'Pinned value',
        quantity: 'output',
        color: C.violet
      });
    }
    return Plot.render(
      {
        title: s.title,
        description: s.setting,
        x: { ...axis, value: p[s.axis] },
        y: { min: s.ymin, max: s.ymax, label: s.primaryLabel + ' (' + s.unit + ')' },
        series,
        current,
        notes: [
          id === 'metric-space'
            ? 'The point is inside only below the radius line; equality is excluded.'
            : id === 'polar-coordinate'
              ? 'The vertical value is the horizontal coordinate x, not the radius.'
              : 'Only the second horizontal coordinate varies along this curve.',
          'Axes stay fixed when inputs or pinned values change.'
        ]
      },
      o
    );
  }
  function render(id, input, options = {}) {
    const r = evaluate(id, input);
    if (!r.valid)
      return (
        '<p class="model-error" role="status">' +
        esc(r.errors.map(e => e.message).join(' ')) +
        '</p>'
      );
    return options.view === 'graph'
      ? plot(id, r.parameters, r, options)
      : geometry(id, r.parameters, r, options);
  }
  function canInterpolate(id, a, b) {
    const x = validateParams(id, a),
      y = validateParams(id, b);
    return (
      x.valid && y.valid && (id !== 'metric-space' || x.parameters.metric === y.parameters.metric)
    );
  }
  return freeze({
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
