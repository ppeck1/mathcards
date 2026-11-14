/* Original spatial storytelling adapter. Reference ideas, never imported demo code. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./calculus-fields.js') : root.AtlasCalculusFields
  );
  if (node) module.exports = api;
  root.AtlasStoryStage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Models, Fields) {
  'use strict';
  const ids = Object.freeze(['gradient', 'directional-derivative', 'tangent-plane']);
  const C = {
    bg: '#101f2b',
    grid: '#35515d',
    muted: '#b4cbd0',
    ink: '#edf6f1',
    cyan: '#77d8e8',
    violet: '#c4a9fa',
    gold: '#f5cf78',
    mint: '#c6f276',
    orange: '#ffb089'
  };
  const supported = id => ids.includes(id),
    finite = Number.isFinite,
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const n = v => (finite(v) ? Number(v.toFixed(5)) : 0);
  const f = v => (finite(v) ? String(Number(v.toPrecision(4))).replace('-', '−') : 'Unavailable');
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const world = (x, y, height) => ({ x, y, height });
  function layout(options = {}) {
    const width =
      finite(options.storyWidth) && options.storyWidth > 0
        ? clamp(Math.round(options.storyWidth), 300, 900)
        : options.compact
          ? 360
          : 760;
    const height = width < 360 ? 420 : width < 620 ? 460 : 520;
    return {
      width,
      height,
      scale: Math.min(84, width * 0.1362),
      floorY: height - 110,
      stacked: width < 620
    };
  }
  function project(point, options = {}) {
    if (!point || ![point.x, point.y, point.height].every(finite)) return null;
    const frame = layout(options),
      camera = finite(options.camera) ? clamp(options.camera, 0, 1) : 0.65;
    const yaw = 0.3 + 0.7 * camera,
      pitch = 0.36,
      scale = frame.scale;
    const across = point.x * Math.cos(yaw) - point.y * Math.sin(yaw),
      depth = point.x * Math.sin(yaw) + point.y * Math.cos(yaw);
    return {
      x: frame.width / 2 + scale * across,
      y: frame.floorY + scale * (Math.sin(pitch) * depth - Math.cos(pitch) * point.height),
      depth: Math.cos(pitch) * depth + Math.sin(pitch) * point.height
    };
  }
  function allowed(id, p, options) {
    if (!supported(id) || !options.stageReference || !options.controlBounds) return false;
    const reference = options.stageReference;
    // This first adapter is an authored hill setting, not a general surface viewer.
    if (
      reference.a !== -0.5 ||
      reference.b !== -0.25 ||
      reference.c !== 4 ||
      p.a !== -0.5 ||
      p.b !== -0.25 ||
      p.c !== 4
    )
      return false;
    for (const key of Object.keys(reference)) {
      const bound = options.controlBounds[key];
      if (bound) {
        if (!finite(p[key]) || p[key] < bound.min || p[key] > bound.max) return false;
      } else if (p[key] !== reference[key]) return false;
    }
    return Math.abs(p.x) <= 1.5 && Math.abs(p.y) <= 1.5;
  }
  function sampleSlice(p, ux, uy) {
    let low = -5,
      high = 5;
    for (const [origin, direction] of [
      [p.x, ux],
      [p.y, uy]
    ]) {
      if (Math.abs(direction) < 1e-12) continue;
      const a = (-2 - origin) / direction,
        b = (2 - origin) / direction;
      low = Math.max(low, Math.min(a, b));
      high = Math.min(high, Math.max(a, b));
    }
    if (low > high) return [];
    return Array.from({ length: 65 }, (_, i) => {
      const t = low + ((high - low) * i) / 64,
        x = p.x + t * ux,
        y = p.y + t * uy;
      return world(x, y, Fields.fieldAt(p, x, y).height);
    });
  }
  function geometry(id, input, options = {}) {
    if (!supported(id)) return null;
    const result = Models.evaluate(id, input);
    if (!result.valid || !allowed(id, result.parameters, options)) return null;
    const p = { ...result.parameters },
      field = { x: p.x, y: p.y, a: p.a, b: p.b, c: p.c },
      base = world(p.x, p.y, result.height),
      floor = world(p.x, p.y, 0);
    const mesh = Fields.surfaceMesh(field, 16);
    const gradient = result.gradientNorm
      ? {
          start: floor,
          xTip: world(p.x + 0.7 * result.partialX, p.y, 0),
          tip: world(p.x + 0.7 * result.partialX, p.y + 0.7 * result.partialY, 0),
          scale: 0.7
        }
      : null;
    const data = {
      p,
      result,
      mesh: mesh.cells,
      rows: mesh.rows,
      base,
      floor,
      gradient,
      sliceX: sampleSlice(p, 1, 0),
      sliceY: sampleSlice(p, 0, 1),
      direction: null,
      plane: null
    };
    if (id === 'directional-derivative') {
      const run = 0.5,
        ux = result.directionX,
        uy = result.directionY,
        q = world(p.x + run * ux, p.y + run * uy, result.height),
        qx = world(q.x, q.y, result.height + run * result.directionalXTerm),
        tip = world(q.x, q.y, result.height + run * result.directionalSlope);
      const fan = [
        floor,
        ...Array.from({ length: 33 }, (_, i) => {
          const angle = (result.angleRadians * i) / 32;
          return world(p.x + 0.75 * Math.cos(angle), p.y + 0.75 * Math.sin(angle), 0);
        })
      ];
      data.direction = {
        start: floor,
        tip: world(p.x + 0.75 * ux, p.y + 0.75 * uy, 0),
        slice: sampleSlice(p, ux, uy),
        run,
        tangent: [
          world(p.x - run * ux, p.y - run * uy, result.height - run * result.directionalSlope),
          tip
        ],
        horizontal: [base, q],
        xContribution: [q, qx],
        yContribution: [qx, tip],
        fan
      };
    }
    if (id === 'tangent-plane') {
      const dxBounds = options.controlBounds.dx || { min: p.dx, max: p.dx },
        dyBounds = options.controlBounds.dy || { min: p.dy, max: p.dy };
      const x0 = Math.max(-2, p.x + Math.min(0, dxBounds.min) - 0.25),
        x1 = Math.min(2, p.x + Math.max(0, dxBounds.max) + 0.25),
        y0 = Math.max(-2, p.y + Math.min(0, dyBounds.min) - 0.65),
        y1 = Math.min(2, p.y + Math.max(0, dyBounds.max) + 0.65);
      const planeAt = (x, y) =>
        world(x, y, result.baseHeight + result.partialX * (x - p.x) + result.partialY * (y - p.y));
      const actual = world(result.targetX, result.targetY, result.actualHeight),
        predicted = world(result.targetX, result.targetY, result.predictedHeight);
      if ([actual.height, predicted.height].some(z => z < 0 || z > 4.25)) return null;
      data.plane = {
        corners: [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1]
        ].map(([x, y]) => planeAt(x, y)),
        actual,
        predicted,
        error: [predicted, actual],
        displacement: [floor, world(result.targetX, result.targetY, 0)]
      };
    }
    return data;
  }
  const text = (x, y, value, color = C.muted, size = 14, anchor = 'start') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const attrs = values =>
    Object.entries(values)
      .map(([key, value]) => ` ${key}="${esc(value)}"`)
      .join('');
  const cue = (keys, role, body, extra = {}) =>
    `<g class="story-cue" data-story-part="${role}" data-quantity="${keys}"${attrs(extra)}>${body}</g>`;
  const coordinates = points => points.map(p => [p.x, p.y, p.height].join(',')).join(';');
  function render(id, p, options = {}) {
    const data = geometry(id, p, options);
    if (!data) return null;
    const { result: r, base, floor } = data,
      frame = layout(options),
      compact = frame.stacked,
      w = frame.width,
      h = frame.height,
      P = point => project(point, options);
    const namespace =
      'story-stage-' +
      Array.from(String(options.id || id))
        .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
        .join('');
    const line = (a, b, color, width = 2, extra = '') => {
      const u = P(a),
        v = P(b);
      return `<path d="M${n(u.x)} ${n(u.y)}L${n(v.x)} ${n(v.y)}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
    };
    const path = (points, color, width = 2, extra = '') =>
      `<path d="${points
        .map((point, i) => {
          const q = P(point);
          return (i ? 'L' : 'M') + n(q.x) + ' ' + n(q.y);
        })
        .join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
    const poly = (points, color, extra = '') =>
      `<polygon points="${points
        .map(point => {
          const q = P(point);
          return n(q.x) + ',' + n(q.y);
        })
        .join(' ')}" fill="${color}" ${extra}/>`;
    const dot = (point, color, radius = 5, extra = '') => {
      const q = P(point);
      return `<circle cx="${n(q.x)}" cy="${n(q.y)}" r="${radius}" fill="${color}" ${extra}/>`;
    };
    const arrow = (a, b, color, width = 3) => {
      const u = P(a),
        v = P(b),
        angle = Math.atan2(v.y - u.y, v.x - u.x),
        length = Math.hypot(v.x - u.x, v.y - u.y),
        size = Math.min(9, length * 0.35);
      return (
        line(a, b, color, width) +
        `<path d="M${n(v.x - size * Math.cos(angle - 0.45))} ${n(v.y - size * Math.sin(angle - 0.45))}L${n(v.x)} ${n(v.y)}L${n(v.x - size * Math.cos(angle + 0.45))} ${n(v.y - size * Math.sin(angle + 0.45))}" fill="none" stroke="${color}" stroke-width="${width}"/>`
      );
    };
    let context = '';
    for (let i = 0; i <= 8; i++) {
      const t = -2 + i * 0.5;
      context +=
        line(world(-2, t, 0), world(2, t, 0), C.grid, 1) +
        line(world(t, -2, 0), world(t, 2, 0), C.grid, 1);
    }
    const origin = world(-2, -2, 0),
      heightOrigin = world(-2, 2, 0);
    for (const [tip, label, color] of [
      [world(2.1, -2, 0), 'x', C.cyan],
      [world(-2, 2.1, 0), 'y', C.violet],
      [world(-2, 2, 4.2), 'height (m)', C.muted]
    ]) {
      const q = P(tip);
      context +=
        line(label === 'height (m)' ? heightOrigin : origin, tip, color, 1.4) +
        text(clamp(q.x + 8, 24, w - 95), clamp(q.y - 8, 74, h - 65), label, color, 13);
    }
    for (const height of [0, 2, 4]) {
      const point = world(-2, 2, height),
        q = P(point);
      context += text(q.x - 9, q.y + 4, height, C.muted, 13, 'end');
    }
    const mesh = data.mesh
      .map(cell => ({ ...cell, depth: cell.corners.reduce((s, p) => s + P(p).depth, 0) / 4 }))
      .sort((a, b) => a.depth - b.depth);
    for (const cell of mesh) {
      const height = cell.corners.reduce((sum, p) => sum + p.height, 0) / 4,
        t = clamp((height - 1) / 3, 0, 1);
      const color = `rgb(${Math.round(30 + 34 * t)},${Math.round(60 + 72 * t)},${Math.round(79 + 61 * t)})`;
      context += poly(
        cell.corners,
        color,
        `data-role="stage-surface-cell" data-world-vertices="${coordinates(cell.corners)}" stroke="${color}" stroke-width=".6"`
      );
    }
    for (const row of data.rows) context += path(row, '#9dc7c8', 0.65, 'stroke-opacity=".28"');
    for (let i = 0; i < data.rows.length; i++)
      context += path(
        data.rows.map(row => row[i]),
        '#9dc7c8',
        0.65,
        'stroke-opacity=".28"'
      );
    let body = `<g class="story-stage-context" data-story-part="reference" data-quantity="a b c" clip-path="url(#${namespace}-clip)">${context}</g>`;
    const at = P(base);
    body += `<g clip-path="url(#${namespace}-clip)">`;
    body += cue(
      'x y height' + (id === 'tangent-plane' ? ' baseHeight' : ''),
      'input',
      line(floor, base, C.cyan, 1.5, 'stroke-dasharray="4 5"') +
        dot(floor, C.cyan, 4) +
        `<circle cx="${n(at.x)}" cy="${n(at.y)}" r="24" fill="url(#${namespace}-glow)"/>` +
        dot(
          base,
          C.cyan,
          6,
          `stroke="${C.bg}" stroke-width="2" data-role="stage-base" data-world="${coordinates([base])}"`
        )
    );
    if (id === 'gradient') {
      body += cue('y partialX', 'intermediate', path(data.sliceX, C.cyan, 2.5));
      body += cue('x partialY', 'intermediate', path(data.sliceY, C.violet, 2.5));
      if (data.gradient) {
        const g = data.gradient;
        body += cue(
          'partialX partialY gradientNorm output',
          'output',
          arrow(g.start, g.tip, C.gold, 3.5),
          {
            'data-role': 'stage-gradient',
            'data-world-start': coordinates([g.start]),
            'data-world-tip': coordinates([g.tip]),
            'data-display-scale': g.scale
          }
        );
        body += cue(
          'partialX partialY',
          'intermediate',
          line(g.start, g.xTip, C.cyan, 1.5, 'stroke-dasharray="3 4"') +
            line(g.xTip, g.tip, C.violet, 1.5, 'stroke-dasharray="3 4"')
        );
      }
    }
    if (data.direction) {
      const d = data.direction;
      body += cue(
        'angleDegrees angleRadians',
        'input',
        poly(d.fan, C.gold, 'fill-opacity=".12"') + arrow(d.start, d.tip, C.gold, 3),
        { 'data-role': 'stage-bearing', 'data-world-tip': coordinates([d.tip]) }
      );
      if (data.gradient)
        body += cue(
          'partialX partialY gradientNorm',
          'reference',
          arrow(data.gradient.start, data.gradient.tip, C.violet, 2)
        );
      body += cue('directionX directionY', 'input', path(d.slice, C.cyan, 3), {
        'data-role': 'stage-direction-slice',
        'data-world-points': coordinates(d.slice)
      });
      body += cue('directionalSlope output', 'output', path(d.tangent, C.gold, 3.5), {
        'data-role': 'stage-direction-tangent',
        'data-world-points': coordinates(d.tangent),
        'data-world-run': d.run
      });
      body += cue(
        'directionX directionY',
        'intermediate',
        path(d.horizontal, C.muted, 1.5, 'stroke-dasharray="3 4"')
      );
      body += cue('directionalXTerm', 'intermediate', path(d.xContribution, C.violet, 4), {
        'data-world-points': coordinates(d.xContribution)
      });
      body += cue('directionalYTerm', 'intermediate', path(d.yContribution, C.gold, 4), {
        'data-world-points': coordinates(d.yContribution)
      });
    }
    if (data.plane) {
      const plane = data.plane;
      body += cue(
        'partialX partialY baseHeight linearXTerm linearYTerm',
        'intermediate',
        poly(
          plane.corners,
          C.violet,
          'fill-opacity=".25" stroke="' + C.violet + '" stroke-width="1.8"'
        ),
        { 'data-role': 'stage-tangent-plane', 'data-world-vertices': coordinates(plane.corners) }
      );
      body += cue(
        'dx dy targetX targetY',
        'input',
        path(plane.displacement, C.cyan, 2, 'stroke-dasharray="4 4"') +
          line(plane.displacement[1], plane.actual, C.cyan, 1.2, 'stroke-dasharray="3 4"')
      );
      body += cue(
        'predictedHeight output',
        'output',
        dot(plane.predicted, 'none', 7, `stroke="${C.gold}" stroke-width="2"`),
        { 'data-role': 'stage-plane-prediction', 'data-world': coordinates([plane.predicted]) }
      );
      body += cue('actualHeight', 'output', dot(plane.actual, C.mint, 4), {
        'data-role': 'stage-actual-height',
        'data-world': coordinates([plane.actual])
      });
      body += cue('approximationError', 'output', path(plane.error, C.orange, 3), {
        'data-role': 'stage-plane-error',
        'data-world-points': coordinates(plane.error)
      });
    }
    body += '</g>';
    body += text(
      20,
      27,
      id === 'gradient'
        ? 'Two slices. One uphill vector.'
        : id === 'directional-derivative'
          ? 'Turn the direction. Watch its slice.'
          : 'Move the target. Check the plane.',
      C.ink,
      compact ? 17 : 21
    );
    body += text(20, 51, 'Fixed hill · surface height 1–4 m', C.muted, 13);
    const fy = compact ? h - 40 : h - 38,
      secondX = compact ? 20 : w * 0.54,
      secondY = compact ? h - 15 : h - 38;
    if (id === 'gradient') {
      body += cue(
        'partialX partialY',
        'intermediate',
        text(20, fy, 'Slope components: ' + f(r.partialX) + ', ' + f(r.partialY), C.violet, 14)
      );
      body += cue(
        'unitGradientX unitGradientY',
        'output',
        text(
          secondX,
          secondY,
          r.stationary
            ? 'Zero gradient; unit direction unavailable'
            : 'Unit direction: ' + f(r.unitGradientX) + ', ' + f(r.unitGradientY),
          C.gold,
          14
        )
      );
    } else if (id === 'directional-derivative') {
      body += cue(
        'directionalXTerm',
        'intermediate',
        text(20, fy, 'East contribution: ' + f(r.directionalXTerm), C.violet, 14)
      );
      body += cue(
        'directionalYTerm',
        'intermediate',
        text(secondX, secondY, 'North contribution: ' + f(r.directionalYTerm), C.gold, 14)
      );
    } else {
      body += cue(
        'actualHeight',
        'output',
        text(20, fy, 'Actual height ≈ ' + f(r.actualHeight) + ' m', C.mint, 14)
      );
      body += cue(
        'approximationError',
        'output',
        text(secondX, secondY, 'Signed error ≈ ' + f(r.approximationError) + ' m', C.orange, 14)
      );
    }
    const description =
      id === 'gradient'
        ? 'The cyan and violet curves are actual coordinate slices of the hill. The gold gradient arrow lies in the horizontal input plane at one fixed display scale; it is not a surface normal or a simulated climbing path.'
        : id === 'directional-derivative'
          ? 'The gold bearing chooses a unit horizontal direction. Cyan is the corresponding actual surface slice; the gold tangent gives its initial signed rate. Purple and gold vertical segments show the two slope contributions over a fixed half-metre run.'
          : 'The purple patch is the actual local affine plane, covering both base and target. The gold ring is its prediction, the mint point is the field height at the same target, and the orange segment is actual minus predicted.';
    const caption =
      id === 'gradient'
        ? 'Cyan and violet trace coordinate slices. Gold shows the gradient in the input plane.'
        : id === 'directional-derivative'
          ? 'The bearing turns the cyan slice. Its gold tangent shows the local signed rate.'
          : 'The plane stays fixed. Gold predicts, mint marks the field, and orange measures the gap.';
    return `<figure class="visualization-frame story-stage-scene" data-stage-model="${id}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${namespace}-title ${namespace}-desc"><title id="${namespace}-title">${esc(caption)}</title><desc id="${namespace}-desc">${esc(description)} The mesh samples the fixed quadratic hill on the square minus two to two. Horizontal and height coordinates use the same metre scale before projection. Surface colors follow height. Viewing angle changes the projection only.</desc><defs><clipPath id="${namespace}-clip"><rect x="12" y="60" width="${w - 24}" height="${h - 120}"/></clipPath><radialGradient id="${namespace}-glow"><stop stop-color="${C.cyan}" stop-opacity=".3"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption>${esc(caption)}</figcaption></figure>`;
  }
  return Object.freeze({ supported, layout, geometry, project, render });
});
