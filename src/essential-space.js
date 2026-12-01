/* Three bounded mathematical spaces. The shared host owns every clock. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports ? require('./plot-view.js') : root.AtlasPlotView
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasEssentialSpace = api;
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
    'vector-space': {
      title: 'Vector spaces: vectors and polynomials',
      expression: 'c₀=a+b; c₁=a−b; p(z)=c₀+c₁z',
      axis: 'a',
      unit: 'dimensionless',
      primaryLabel: 'Chosen linear functional',
      controls: [
        {
          key: 'model',
          label: 'Vector representation',
          value: 'plane',
          type: 'select',
          options: [
            { value: 'plane', label: 'Real coordinate pairs R²' },
            { value: 'polynomial', label: 'Polynomials of degree ≤1' }
          ]
        },
        field('a', 'First basis weight a', 1, -2, 2, 0.05, 'dimensionless'),
        field('b', 'Second basis weight b', 0.5, -2, 2, 0.05, 'dimensionless'),
        field('sample', 'Probe / evaluation input z', 0.5, -1, 1, 0.05, 'dimensionless')
      ],
      setting:
        'A design desk combines two independent patterns. In R² they are (1,1) and (1,−1); in P₁ they are the functions 1+z and 1−z. The same coefficients determine different kinds of vectors. Read w₁+z·w₂ by the chosen probe (1,z) in R², or evaluate the combined function at z in P₁.',
      limits:
        'R² and P₁ over all real coefficients are vector spaces. The finite control box is only a viewing window and is not itself a vector space. The coefficient-plane axes are dimensionless coefficients, not physical directions for a polynomial. Primary output is the chosen linear functional w₁+z·w₂ in R², or evaluation at z in P₁; it is not a vector magnitude. Different representations are not pinned on one output scale.'
    },
    'path-cycle': {
      title: 'Walks, simple paths and cycles',
      expression: 'K = number of distinct vertices in the traversed prefix',
      axis: 'prefix',
      unit: 'vertices',
      primaryLabel: 'Distinct visited vertices K',
      controls: [
        field('prefix', 'Traversed edges n', 4, 0, 4, 1, 'edges'),
        {
          key: 'walk',
          label: 'Four-edge itinerary',
          value: 'path',
          type: 'select',
          options: [
            { value: 'path', label: 'Simple path A–B–C–D–E' },
            { value: 'cycle', label: 'Simple cycle A–B–C–D–A' },
            { value: 'repeating', label: 'Repeated edge A–B–A–B–C' },
            { value: 'closed', label: 'Closed walk A–B–C–B–A' },
            { value: 'invalid', label: 'Invalid: A–C is not an edge' }
          ]
        }
      ],
      setting:
        'A courier follows marked links between five stations. Choose an itinerary, then reveal its actual edge prefix. Distinguish a simple path, a simple cycle and a walk that repeats links. The number measures distinct visited stations, not animation progress.',
      limits:
        'The fixed graph is simple, undirected and unweighted, with edges AB, BC, CD, DA and DE. A simple path has no repeated vertex. A simple cycle closes after at least three edges and repeats only its starting vertex. A closed walk need not be a simple cycle. The whole selected itinerary is checked before any prefix is traced. Layout distances have no cost meaning; graph samples are discrete.'
    },
    'phase-space': {
      title: 'Phase space: position and velocity',
      expression: 'x=A cos(ωt); v=−Aω sin(ωt)',
      axis: 'time',
      unit: 'm',
      primaryLabel: 'Cart position x',
      controls: [
        field('time', 'Elapsed time t', 1, 0, 8, 0.02, 's'),
        field('amplitude', 'Amplitude A', 1, 0.25, 2, 0.02, 'm'),
        field('frequency', 'Angular frequency ω', 1, 0.5, 2, 0.02, 'rad/s')
      ],
      setting:
        'An ideal harmonic cart slides on a straight rail. Its complete state is position and velocity together. Compare the state (x,v) with (x,−v): the cart can occupy the same place while moving toward a different future. The phase-plane ellipse is a diagram of states, not the cart’s physical orbit.',
      limits:
        'The exact undamped harmonic model starts at x=A and v=0, with A from0.25 to2 m, ω from0.5 to2 rad/s and time0–8 s. Phase axes are position in metres and velocity in metres per second; their scales and units differ. The rail is physical one-dimensional position. Opposite velocities give different positions after0.25 s except when velocity is zero. No forcing, damping, numerical integrator or general phase-space classification is included.'
    }
  });
  const graph = freeze({
    vertices: ['A', 'B', 'C', 'D', 'E'],
    edges: [
      ['A', 'B'],
      ['B', 'C'],
      ['C', 'D'],
      ['D', 'A'],
      ['D', 'E']
    ],
    walks: {
      path: ['A', 'B', 'C', 'D', 'E'],
      cycle: ['A', 'B', 'C', 'D', 'A'],
      repeating: ['A', 'B', 'A', 'B', 'C'],
      closed: ['A', 'B', 'C', 'B', 'A'],
      invalid: ['A', 'C', 'B', 'D', 'E']
    }
  });
  const edgeKey = (a, b) => [a, b].sort().join('-'),
    edgeSet = new Set(graph.edges.map(([a, b]) => edgeKey(a, b)));
  const ids = Object.freeze(Object.keys(definitions)),
    has = id => typeof id === 'string' && Object.hasOwn(definitions, id),
    get = id => {
      if (!has(id)) throw new RangeError('Unknown essential space.');
      return definitions[id];
    };
  const defaults = id => Object.fromEntries(get(id).controls.map(c => [c.key, c.value]));
  const controls = id =>
    get(id).controls.map(({ value, ...c }) => ({
      ...c,
      ...(id === 'path-cycle' && c.key === 'prefix' ? { discrete: true } : {})
    }));
  function validateParams(id, input = {}) {
    const parameters = {},
      errors = [];
    if (!has(id) || !input || typeof input !== 'object' || Array.isArray(input))
      return {
        valid: false,
        parameters,
        errors: [{ field: 'parameters', message: 'Use the declared mathematical input object.' }],
        warnings: []
      };
    const fields = get(id).controls;
    for (const key of Object.keys(input))
      if (!fields.some(c => c.key === key)) errors.push({ field: key, message: 'Unknown input.' });
    for (const c of fields) {
      const value = Object.hasOwn(input, c.key) ? input[c.key] : c.value;
      if (c.type === 'select') {
        if (typeof value !== 'string' || !c.options.some(o => o.value === value))
          errors.push({ field: c.key, message: 'Choose a declared representation or itinerary.' });
        else parameters[c.key] = value;
      } else if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        value < c.min ||
        value > c.max ||
        (id === 'path-cycle' && !Number.isInteger(value))
      )
        errors.push({
          field: c.key,
          message: 'Use a finite in-range value; an edge count must be an integer.'
        });
      else parameters[c.key] = value;
    }
    if (id === 'path-cycle' && parameters.walk) {
      const route = graph.walks[parameters.walk];
      for (let i = 1; i < route.length; i++)
        if (!edgeSet.has(edgeKey(route[i - 1], route[i]))) {
          errors.push({
            field: 'walk',
            message:
              route[i - 1] + '–' + route[i] + ' is not an edge. This itinerary is unavailable.'
          });
          break;
        }
    }
    return { valid: !errors.length, parameters, errors, warnings: [] };
  }
  function evaluate(id, input) {
    const checked = validateParams(id, input);
    if (!checked.valid) return { ...checked, status: 'invalid_parameters', output: null };
    const p = checked.parameters;
    if (id === 'vector-space') {
      const constant = p.a + p.b,
        linear = p.a - p.b,
        valueAtSample = constant + linear * p.sample;
      return {
        ...checked,
        status: 'valid',
        constant,
        linear,
        x: constant,
        y: linear,
        ax: p.a,
        ay: p.a,
        bx: p.b,
        by: -p.b,
        valueAtSample,
        output: valueAtSample,
        modelLabel: p.model === 'plane' ? 'real coordinate pairs' : 'linear functions'
      };
    }
    if (id === 'path-cycle') {
      const route = graph.walks[p.walk],
        visited = route.slice(0, p.prefix + 1),
        uniqueVertices = new Set(visited).size,
        edges = visited.slice(1).map((v, i) => edgeKey(visited[i], v)),
        distinctEdges = new Set(edges).size,
        closed = p.prefix > 0 && visited[0] === visited.at(-1),
        simplePath = uniqueVertices === visited.length,
        simpleCycle = closed && p.prefix >= 3 && new Set(visited.slice(0, -1)).size === p.prefix;
      return {
        ...checked,
        status: 'valid',
        output: uniqueVertices,
        uniqueVertices,
        edgeCount: p.prefix,
        distinctEdges,
        repeatedEdges: p.prefix - distinctEdges,
        closed,
        simplePath,
        simpleCycle,
        currentVertex: visited.at(-1),
        routeText: visited.join(' → '),
        classification: simpleCycle
          ? 'simple cycle'
          : simplePath
            ? 'simple path'
            : closed
              ? 'closed walk'
              : 'repeating walk',
        visited: [...visited]
      };
    }
    const angle = p.frequency * p.time,
      position = p.amplitude * Math.cos(angle),
      velocity = -p.amplitude * p.frequency * Math.sin(angle),
      acceleration = -p.frequency * p.frequency * position,
      dt = 0.25,
      turn = p.frequency * dt,
      futurePosition = position * Math.cos(turn) + (velocity / p.frequency) * Math.sin(turn),
      oppositeFuture = position * Math.cos(turn) - (velocity / p.frequency) * Math.sin(turn);
    return {
      ...checked,
      status: 'valid',
      output: position,
      position,
      velocity,
      acceleration,
      angle,
      oppositeVelocity: -velocity,
      futurePosition,
      oppositeFuture,
      lookAhead: dt,
      ellipseInvariant:
        (position / p.amplitude) ** 2 + (velocity / (p.amplitude * p.frequency)) ** 2
    };
  }
  const canInterpolate = (id, a, b) =>
    validateParams(id, a).valid &&
    validateParams(id, b).valid &&
    (id === 'path-cycle'
      ? a.walk === b.walk && a.prefix === b.prefix
      : id !== 'vector-space' || a.model === b.model);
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
          : id === 'vector-space'
            ? [
                {
                  label: p.model === 'plane' ? 'PROBE VALUE' : 'FUNCTION VALUE',
                  value: r.output,
                  note:
                    p.model === 'plane' ? 'w₁ + z·w₂, not vector length' : 'p(z) at the selected z'
                },
                {
                  label: 'SECOND COEFFICIENT',
                  value: r.linear,
                  note: 'a−b; not the primary output'
                }
              ]
            : id === 'path-cycle'
              ? [
                  {
                    label: 'DISTINCT VISITED',
                    value: r.output,
                    note: 'vertices, including the starting vertex'
                  },
                  {
                    label: 'TRAVERSED',
                    value: r.edgeCount,
                    note: 'edges, with repetitions counted'
                  }
                ]
              : [
                  { label: 'POSITION', value: r.output, note: 'metres along the rail' },
                  {
                    label: 'VELOCITY',
                    value: r.velocity,
                    note: 'metres per second, including sign'
                  }
                ],
        insight: !r.valid
          ? r.errors.map(e => e.message).join(' ')
          : id === 'vector-space'
            ? 'A vector space includes every real linear combination; the slider box is only a finite window.'
            : id === 'path-cycle'
              ? r.classification + '. Repeated edge traversals have separate numbered lanes.'
              : 'The same position with opposite velocity is a different state. The phase ellipse is not a physical path.'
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
      ),
    n = v => Number(v.toFixed(5)),
    f = v => (Math.abs(v) < 1e-12 ? '0' : Number(v.toPrecision(4)).toString()).replace(/-/g, '−');
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'middle') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const line = (x, y, a, b, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(a)}" y2="${n(b)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const mark = (keys, body, role = 'intermediate') =>
    `<g data-quantity="${esc(keys)}" data-story-part="${role}">${body}</g>`;
  const dot = (x, y, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="${color}" ${extra}/>`;
  function arrow(x, y, a, b, color, extra = '') {
    const dx = a - x,
      dy = b - y,
      length = Math.hypot(dx, dy);
    if (length < 1e-10) return dot(x, y, color, extra);
    const ux = dx / length,
      uy = dy / length;
    return (
      line(x, y, a, b, color, 3, extra) +
      `<path d="M${n(a - ux * 9 - uy * 4)} ${n(b - uy * 9 + ux * 4)}L${n(a)} ${n(b)}L${n(a - ux * 9 + uy * 4)} ${n(b - uy * 9 - ux * 4)}" fill="none" stroke="${color}" stroke-width="2"/>`
    );
  }
  function frame(id, body, o, caption, height = 520) {
    const w = o.compact ? 360 : 760,
      key =
        'essential-' +
        Array.from(String(o.id || id))
          .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
          .join('');
    return `<figure class="visualization-frame"><svg class="visual-scene" viewBox="0 0 ${w} ${height}" role="img" aria-labelledby="${key}-title ${key}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${key}-title">${esc(get(id).title)}</title><desc id="${key}-desc">${esc(caption)}</desc><rect width="100%" height="100%" rx="16" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(caption)}</figcaption></figure>`;
  }
  function geometry(id, p, r, o) {
    const w = o.compact ? 360 : 760,
      cx = w / 2,
      pin = o.baseline && evaluate(id, o.baseline);
    let body = '';
    if (id === 'vector-space') {
      const scale = Math.min((w - 64) / 9, 30),
        cy = 262,
        X = x => cx + x * scale,
        Y = y => cy - y * scale;
      body =
        text(
          cx,
          31,
          p.model === 'plane' ? 'Real coordinate pairs' : 'Polynomials by coefficients',
          C.ink,
          o.compact ? 19 : 25
        ) + mark('a b', text(cx, 65, 'a = ' + f(p.a) + ' · b = ' + f(p.b), C.cyan, 21), 'input');
      body += '<g data-story-part="reference">';
      for (const k of [-4, -2, 0, 2, 4])
        body += line(X(k), Y(-4), X(k), Y(4)) + line(X(-4), Y(k), X(4), Y(k));
      body += '</g>';
      body +=
        mark(
          'x constant',
          line(X(-4), Y(0), X(4), Y(0), C.muted) +
            text(X(4), Y(0) + 20, p.model === 'plane' ? 'w₁' : 'constant', C.muted, 13, 'end')
        ) +
        mark(
          'y linear',
          line(X(0), Y(-4), X(0), Y(4), C.muted) +
            text(X(0) + 10, Y(4) - 8, p.model === 'plane' ? 'w₂' : 'slope', C.muted, 13, 'start')
        );
      body +=
        mark('a ax ay', arrow(X(0), Y(0), X(r.ax), Y(r.ay), C.cyan), 'input') +
        mark('b bx by', arrow(X(r.ax), Y(r.ay), X(r.x), Y(r.y), C.gold), 'input');
      body +=
        line(X(0), Y(0), X(r.bx), Y(r.by), C.gold, 1, 'stroke-dasharray="4 3"') +
        line(X(r.bx), Y(r.by), X(r.x), Y(r.y), C.cyan, 1, 'stroke-dasharray="4 3"');
      body += mark(
        'sample',
        arrow(X(0), Y(0), X(1), Y(p.sample), C.violet, 'data-role="probe-vector"') +
          text(cx, 103, 'z = ' + f(p.sample) + ' · axes −4…4', C.violet, 16),
        'input'
      );
      body += mark(
        'constant linear x y',
        arrow(
          X(0),
          Y(0),
          X(r.x),
          Y(r.y),
          C.mint,
          'data-role="combined-vector" data-x="' + r.x + '" data-y="' + r.y + '"'
        ) + dot(X(r.x), Y(r.y), C.mint),
        'intermediate'
      );
      if (pin?.valid && pin.parameters.model === p.model)
        body += mark(
          'constant linear x y',
          dot(
            X(pin.x),
            Y(pin.y),
            C.violet,
            'data-role="pinned-vector" data-x="' + pin.x + '" data-y="' + pin.y + '"'
          ),
          'reference'
        );
      body += text(
        cx,
        417,
        (p.model === 'plane' ? 'Coordinates (' : 'Coefficients (') +
          f(r.constant) +
          ', ' +
          f(r.linear) +
          ')',
        C.mint,
        20
      );
      body += mark(
        'output valueAtSample sample',
        text(
          cx,
          448,
          p.model === 'plane'
            ? 'w₁ + z·w₂ = ' + f(r.output)
            : 'p(' + f(p.sample) + ') = ' + f(r.output),
          C.mint,
          24
        ),
        'output'
      );
      body += line(36, 478, w - 36, 478, C.grid, 5) + line(cx, 469, cx, 487, C.muted);
      body += mark(
        'output valueAtSample sample',
        dot(
          cx + (r.output * (w - 72)) / 9,
          478,
          C.mint,
          'data-role="functional-value" data-value="' +
            r.output +
            '" data-scale="' +
            (w - 72) / 9 +
            '"'
        ),
        'output'
      );
      if (pin?.valid && pin.parameters.model === p.model)
        body += mark(
          'output',
          line(
            cx + (pin.output * (w - 72)) / 9,
            468,
            cx + (pin.output * (w - 72)) / 9,
            488,
            C.violet,
            2,
            'data-role="pinned-functional" stroke-dasharray="4 3"'
          ),
          'reference'
        );
      body +=
        text(36, 505, '−4.5', C.muted, 13, 'start') +
        text(cx, 505, '0', C.muted, 13) +
        text(w - 36, 505, '4.5', C.muted, 13, 'end');
      return frame(
        id,
        body,
        o,
        'The same fixed coefficient axes show a real linear combination. The bounded control window is not the whole vector space.'
      );
    }
    if (id === 'path-cycle') {
      const positions = {
        A: [w * 0.15, 255],
        B: [w * 0.42, 152],
        C: [w * 0.72, 255],
        D: [w * 0.42, 350],
        E: [w * 0.8, 378]
      };
      body =
        text(cx, 31, 'Follow actual edges', C.ink, 24) +
        mark('prefix edgeCount', text(cx, 66, r.routeText, C.cyan, o.compact ? 19 : 23), 'input');
      body += '<g data-story-part="reference">';
      for (const [a, b] of graph.edges) body += line(...positions[a], ...positions[b], C.grid, 3);
      body += '</g>';
      const used = new Map();
      for (let i = 0; i < p.prefix; i++) {
        const a = r.visited[i],
          b = r.visited[i + 1],
          key = edgeKey(a, b),
          occurrence = used.get(key) || 0;
        used.set(key, occurrence + 1);
        const [x, y] = positions[a],
          [xx, yy] = positions[b],
          [lo, hi] = key.split('-'),
          [lx, ly] = positions[lo],
          [hx, hy] = positions[hi],
          len = Math.hypot(hx - lx, hy - ly),
          offset = (occurrence % 2 ? -1 : 1) * (14 + 12 * Math.floor(occurrence / 2)),
          mx = (x + xx) / 2 - ((hy - ly) / len) * offset,
          my = (y + yy) / 2 + ((hx - lx) / len) * offset;
        body += mark(
          'prefix repeatedEdges distinctEdges',
          `<path data-role="walk-traversal" data-index="${i + 1}" data-edge="${key}" data-lane="${occurrence}" d="M${n(x)} ${n(y)}Q${n(mx)} ${n(my)} ${n(xx)} ${n(yy)}" fill="none" stroke="${i % 2 ? C.gold : C.cyan}" stroke-width="3"/><circle cx="${n(mx)}" cy="${n(my)}" r="11" fill="${C.bg}" stroke="${C.ink}"/>` +
            text(mx, my + 4, i + 1, C.ink, 13),
          'intermediate'
        );
      }
      for (const v of graph.vertices) {
        const [x, y] = positions[v],
          seen = r.visited.includes(v);
        body += mark(
          'uniqueVertices output',
          `<circle data-role="walk-vertex" data-vertex="${v}" data-visited="${seen}" cx="${n(x)}" cy="${n(y)}" r="20" fill="${seen ? '#325345' : '#142d38'}" stroke="${v === r.currentVertex ? C.gold : seen ? C.mint : C.muted}" stroke-width="3"/>` +
            text(x, y + 6, v, C.ink, 19),
          'output'
        );
      }
      if (pin?.valid) {
        const [x, y] = positions[pin.currentVertex];
        body += mark(
          'output',
          `<circle data-role="pinned-walk" cx="${n(x)}" cy="${n(y)}" r="25" fill="none" stroke="${C.violet}" stroke-dasharray="4 3"/>` +
            text(cx, 415, 'Pinned: ' + pin.output + ' distinct vertices', C.violet, 14),
          'reference'
        );
      }
      body +=
        mark(
          'output uniqueVertices',
          text(cx, 451, r.output + ' distinct visited vertices', C.mint, 24),
          'output'
        ) +
        mark(
          'classification repeatedEdges',
          text(
            cx,
            484,
            r.classification + ' · repeated edges ' + r.repeatedEdges,
            C.muted,
            o.compact ? 13 : 16
          )
        );
      return frame(
        id,
        body,
        o,
        'Each numbered curve is one actual traversal. Parallel numbered lanes retain repeated edges. Graph layout does not measure distance.'
      );
    }
    const left = 35,
      right = w - 35,
      rail = (right - left) / 4.4,
      phaseX = cx,
      phaseY = 309,
      sx = (w - 76) / 4.4,
      sy = 96 / 4.4,
      X = x => phaseX + x * sx,
      Y = v => phaseY - v * sy;
    body =
      text(cx, 30, 'One rail, two state coordinates', C.ink, o.compact ? 19 : 26) +
      mark(
        'time angle amplitude frequency',
        text(cx, 61, 't = ' + f(p.time) + ' s · ω = ' + f(p.frequency), C.cyan, 18),
        'input'
      );
    body +=
      '<g data-story-part="reference">' +
      line(left, 111, right, 111, C.muted) +
      text(left, 138, '−2.2 m', C.muted, 13, 'start') +
      text(right, 138, '2.2 m', C.muted, 13, 'end') +
      '</g>';
    body += mark(
      'position output amplitude',
      dot(
        cx + r.position * rail,
        111,
        C.mint,
        'data-role="rail-cart" data-position="' + r.position + '"'
      ) + text(cx, 91, 'x = ' + f(r.position) + ' m', C.mint, 22),
      'output'
    );
    body += text(cx, 172, 'State plane — not a physical orbit', C.ink, 18);
    for (const x of [-2, 0, 2])
      body += line(X(x), Y(-4), X(x), Y(4)) + text(X(x), Y(-4) + 20, x, C.muted, 13);
    for (const v of [-4, 0, 4])
      body += line(X(-2), Y(v), X(2), Y(v)) + text(X(-2) - 8, Y(v) + 4, v, C.muted, 13, 'end');
    body +=
      mark('position output', text(X(2), Y(0) + 18, 'x (m)', C.cyan, 13, 'end'), 'output') +
      mark('velocity', text(X(0) + 8, Y(4) - 12, 'v (m/s)', C.gold, 13, 'start'));
    const ellipse = (A, omega, color, extra = '') =>
      `<path d="${Array.from({ length: 97 }, (_, i) => {
        const q = (2 * Math.PI * i) / 96;
        return (i ? 'L' : 'M') + n(X(A * Math.cos(q))) + ' ' + n(Y(-A * omega * Math.sin(q)));
      }).join(' ')}" fill="none" stroke="${color}" stroke-width="2" ${extra}/>`;
    body += mark(
      'amplitude frequency ellipseInvariant',
      ellipse(p.amplitude, p.frequency, C.grid, 'data-role="phase-ellipse"')
    );
    body +=
      mark(
        'position velocity output',
        dot(
          X(r.position),
          Y(r.velocity),
          C.mint,
          'data-role="phase-state" data-position="' +
            r.position +
            '" data-velocity="' +
            r.velocity +
            '"'
        ),
        'output'
      ) +
      mark(
        'oppositeVelocity',
        dot(
          X(r.position),
          Y(-r.velocity),
          C.gold,
          'data-role="opposite-state" data-velocity="' + -r.velocity + '"'
        )
      );
    if (pin?.valid)
      body += mark(
        'output',
        ellipse(
          pin.parameters.amplitude,
          pin.parameters.frequency,
          C.violet,
          'stroke-dasharray="4 3"'
        ) + dot(X(pin.position), Y(pin.velocity), C.violet, 'data-role="pinned-phase"'),
        'reference'
      );
    body += mark(
      'velocity oppositeVelocity',
      text(cx, 437, 'v = ' + f(r.velocity) + ' m/s', C.gold, 21)
    );
    body += mark(
      'futurePosition oppositeFuture lookAhead',
      text(
        cx,
        470,
        'After 0.25 s: ' + f(r.futurePosition) + ' / ' + f(r.oppositeFuture) + ' m',
        C.muted,
        o.compact ? 14 : 18
      )
    );
    body += text(cx, 503, 'Green: current state · gold: opposite velocity', C.muted, 13);
    return frame(
      id,
      body,
      o,
      'The rail encodes position in metres. The state plane uses fixed position and velocity axes with distinct units. Green and gold states share position but can have different futures.'
    );
  }
  function plot(id, p, r, o) {
    const d = get(id),
      c = controls(id).find(c => c.key === d.axis),
      pin = o.baseline && evaluate(id, o.baseline),
      compatible = pin?.valid && (id !== 'vector-space' || pin.parameters.model === p.model),
      discrete = id === 'path-cycle';
    const sample = parameters =>
      Array.from({ length: discrete ? 5 : 129 }, (_, i) => {
        const x = discrete ? i : c.min + ((c.max - c.min) * i) / 128;
        return { x, y: curveValue(id, parameters, x) };
      });
    const series = [
      {
        id: 'current-rule',
        label:
          id === 'phase-space'
            ? 'Current motion'
            : id === 'path-cycle'
              ? 'Chosen walk'
              : 'Selected evaluation',
        quantity:
          id === 'phase-space'
            ? 'time position output amplitude frequency'
            : id === 'path-cycle'
              ? 'prefix output uniqueVertices'
              : 'a b sample output',
        points: sample(p),
        dots: discrete,
        color: C.mint
      }
    ];
    if (compatible && id === 'phase-space')
      series.push({
        id: 'pinned-rule',
        label: 'Pinned motion',
        quantity: 'output',
        points: sample(pin.parameters),
        color: C.violet,
        dashed: true
      });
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
    if (compatible)
      current.push({
        x: pin.parameters[d.axis],
        y: pin.output,
        label: 'Pinned value',
        quantity: 'output',
        color: C.violet
      });
    return Plot.render(
      {
        title: d.title,
        description: d.setting,
        x: { ...c, value: p[d.axis] },
        y: {
          min: discrete ? 1 : id === 'phase-space' ? -2.2 : -4.5,
          max: discrete ? 5 : id === 'phase-space' ? 2.2 : 4.5,
          label:
            id === 'vector-space'
              ? p.model === 'plane'
                ? 'Probe value w₁+z·w₂'
                : 'Function value p(z)'
              : d.primaryLabel + ' (' + d.unit + ')'
        },
        series,
        current,
        notes: [
          discrete
            ? 'Integer prefixes only. Dots are not fractional walks.'
            : id === 'phase-space'
              ? 'Position against time; phase-plane velocity is shown in Geometry.'
              : 'Only a varies; the chosen probe z and weight b stay fixed.'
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
        text(o.compact ? 180 : 380, 190, 'Unavailable for these inputs', C.gold, 21) +
          text(
            o.compact ? 180 : 380,
            230,
            id === 'path-cycle'
              ? 'Choose an itinerary using actual graph edges.'
              : 'Choose finite supported values.',
            C.muted,
            15
          ),
        o,
        r.errors.map(e => e.message).join(' '),
        300
      );
    return o.view === 'graph' ? plot(id, r.parameters, r, o) : geometry(id, r.parameters, r, o);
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
    graph
  });
});
