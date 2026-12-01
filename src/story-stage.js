/* Original spatial storytelling adapter. Reference ideas, never imported demo code. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./calculus-fields.js') : root.AtlasCalculusFields,
    node ? require('./story-stage-tools.js') : root.AtlasStoryStageTools,
    node ? require('./story-cost-stage.js') : root.AtlasStoryCostStage,
    node ? require('./story-geometry-stage.js') : root.AtlasStoryGeometryStage,
    node ? require('./story-vector-stage.js') : root.AtlasStoryVectorStage
  );
  if (node) module.exports = api;
  root.AtlasStoryStage = api;
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  function (Models, Fields, Tools, Cost, Geometry, Vector) {
    'use strict';
    const ids = Object.freeze([
      'partial-derivative',
      'gradient',
      'directional-derivative',
      'tangent-plane'
    ]);
    const supported = id =>
        ids.includes(id) || Cost.supported(id) || Geometry.supported(id) || Vector.supported(id),
      finite = Number.isFinite;
    const world = (x, y, height) => ({ x, y, height });
    const { layout, project } = Tools;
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
      if (Vector.supported(id)) return Vector.geometry(id, input, options);
      if (Geometry.supported(id)) return Geometry.geometry(id, input, options);
      if (Cost.supported(id)) return Cost.geometry(id, input, options);
      if (!ids.includes(id)) return null;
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
        plane: null,
        partial: null
      };
      if (id === 'partial-derivative') {
        const run = 0.5,
          q = world(p.x + run, p.y, result.height),
          tip = world(q.x, q.y, result.height + run * result.partialX);
        data.partial = {
          run,
          tangent: [world(p.x - run, p.y, result.height - run * result.partialX), tip],
          horizontal: [base, q],
          rise: [q, tip]
        };
      }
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
          world(
            x,
            y,
            result.baseHeight + result.partialX * (x - p.x) + result.partialY * (y - p.y)
          );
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
    function render(id, p, options = {}) {
      if (Vector.supported(id)) return Vector.render(id, p, options);
      if (Geometry.supported(id)) return Geometry.render(id, p, options);
      if (Cost.supported(id)) return Cost.render(id, p, options);
      const data = geometry(id, p, options);
      if (!data) return null;
      const { result: r, base, floor } = data;
      const stage = Tools.scene({ ...options, id: options.id || id });
      const { frame, namespace, C, P, text, cue, coordinates, f, n, line, path, poly, dot, arrow } =
        stage;
      const compact = frame.stacked,
        w = frame.width,
        h = frame.height;
      const context = stage.surface({ mesh: data.mesh, rows: data.rows });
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
      if (data.partial) {
        const d = data.partial;
        body += cue(
          'y',
          'reference',
          poly([world(-2, p.y, 0), ...data.sliceX, world(2, p.y, 0)], C.cyan, 'fill-opacity=".10"'),
          { 'data-role': 'stage-fixed-y', 'data-fixed-y': p.y }
        );
        body += cue('x y height', 'input', path(data.sliceX, C.cyan, 3), {
          'data-role': 'stage-partial-slice',
          'data-world-points': coordinates(data.sliceX)
        });
        body += cue('partialX output', 'output', path(d.tangent, C.gold, 3.5), {
          'data-role': 'stage-partial-tangent',
          'data-world-points': coordinates(d.tangent),
          'data-world-run': d.run
        });
        body += cue(
          'partialX',
          'intermediate',
          path(d.horizontal, C.muted, 1.5, 'stroke-dasharray="3 4"') + path(d.rise, C.violet, 3),
          { 'data-role': 'stage-partial-rise', 'data-world-points': coordinates(d.rise) }
        );
      }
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
        id === 'partial-derivative'
          ? 'One slice. One local slope.'
          : id === 'gradient'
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
      if (id === 'partial-derivative') {
        body += cue('height', 'input', text(20, fy, 'Height ≈ ' + f(r.height) + ' m', C.cyan, 14));
        body += cue(
          'partialX output',
          'output',
          text(secondX, secondY, 'East slope: ' + f(r.partialX) + ' m/m', C.gold, 14)
        );
      } else if (id === 'gradient') {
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
        id === 'partial-derivative'
          ? 'The cyan section holds the north coordinate fixed. The selected height is separate from the gold tangent slope. The purple signed rise over a half-metre eastward run equals that run times the evaluated partial derivative; it is a local tangent prediction, not the finite height change on the curved field.'
          : id === 'gradient'
            ? 'The cyan and violet curves are actual coordinate slices of the hill. The gold gradient arrow lies in the horizontal input plane at one fixed display scale; it is not a surface normal or a simulated climbing path.'
            : id === 'directional-derivative'
              ? 'The gold bearing chooses a unit horizontal direction. Cyan is the corresponding actual surface slice; the gold tangent gives its initial signed rate. Purple and gold vertical segments show the two slope contributions over a fixed half-metre run.'
              : 'The purple patch is the actual local affine plane, covering both base and target. The gold ring is its prediction, the mint point is the field height at the same target, and the orange segment is actual minus predicted.';
      const caption =
        id === 'partial-derivative'
          ? 'Cyan follows one fixed-north slice. Gold gives its local eastward slope.'
          : id === 'gradient'
            ? 'Cyan and violet trace coordinate slices. Gold shows the gradient in the input plane.'
            : id === 'directional-derivative'
              ? 'The bearing turns the cyan slice. Its gold tangent shows the local signed rate.'
              : 'The plane stays fixed. Gold predicts, mint marks the field, and orange measures the gap.';
      return stage.wrap(body, {
        model: id,
        caption,
        description:
          description +
          ' The mesh samples the fixed quadratic hill on the square minus two to two. Horizontal and height coordinates use the same metre scale before projection. Surface colors follow height. Viewing angle changes the projection only.'
      });
    }
    return Object.freeze({ supported, layout, geometry, project, render });
  }
);
