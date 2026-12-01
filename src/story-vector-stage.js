/* Original vector-story scenes. Models own values; the shared host owns time. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./story-stage-tools.js') : root.AtlasStoryStageTools
  );
  if (node) module.exports = api;
  root.AtlasStoryVectorStage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Models, Tools) {
  'use strict';
  const ids = Object.freeze(['scalar-triple-product', 'vector-projection']);
  const supported = id => ids.includes(id),
    finite = Number.isFinite;
  const world = (x, y, height) => ({ x, y, height });
  const point = values => world(values[0], values[1], values[2]);
  const add = (a, b) => world(a.x + b.x, a.y + b.y, a.height + b.height);
  const scaled = (v, k) => world(v.x * k, v.y * k, v.height * k);
  const magnitude = v => Math.hypot(v.x, v.y, v.height);
  const limits = {
    'scalar-triple-product': { length: [0, 3], width: [0, 3], height: [-2, 2], shear: [-2, 2] },
    'vector-projection': {
      ux: [-2, 2],
      uy: [-2, 2],
      uz: [-2, 2],
      vx: [-2, 2],
      vy: [-2, 2],
      vz: [-2, 2]
    }
  };
  const sameKeys = (record, keys) =>
    record &&
    typeof record === 'object' &&
    !Array.isArray(record) &&
    Object.keys(record).length === keys.length &&
    keys.every(key => Object.hasOwn(record, key));
  function allowed(id, p, options) {
    const reference = options.stageReference,
      bounds = options.controlBounds,
      keys = Object.keys(limits[id]);
    if (
      !sameKeys(reference, Object.keys(Models.defaults(id))) ||
      !sameKeys(bounds, keys) ||
      !Models.validateParams(id, reference).valid
    )
      return false;
    return keys.every(key => {
      const bound = bounds[key],
        [lo, hi] = limits[id][key];
      return (
        bound &&
        finite(bound.min) &&
        finite(bound.max) &&
        bound.min < bound.max &&
        bound.min >= lo &&
        bound.max <= hi &&
        p[key] >= bound.min &&
        p[key] <= bound.max &&
        reference[key] >= bound.min &&
        reference[key] <= bound.max
      );
    });
  }
  function profile(id, options) {
    const frame = Tools.layout(options);
    const pixelsPerMetre =
      id === 'scalar-triple-product'
        ? Math.min((frame.width - 70) / 9, (frame.height - 190) / 7.2)
        : Math.min((frame.width - 70) / 7.6, (frame.height - 180) / 7.6);
    return {
      worldScale: pixelsPerMetre / frame.scale,
      verticalScale: 1,
      center: id === 'scalar-triple-product' ? world(2, 1.75, 0) : world(0, 0, 0),
      originY: 0.5
    };
  }
  function geometry(id, input, options = {}) {
    if (!supported(id)) return null;
    const result = Models.evaluate(id, input);
    if (!result.valid || !allowed(id, result.parameters, options)) return null;
    const p = { ...result.parameters },
      origin = world(0, 0, 0),
      u = point(result.u),
      v = point(result.v);
    const data = { id, p, result, origin, u, v, profile: profile(id, options) };
    if (id === 'scalar-triple-product') {
      const w = point(result.w),
        base = [origin, u, add(u, v), v],
        top = base.map(value => add(value, w));
      const faces = [
        { id: 'base', corners: base },
        { id: 'top', corners: top },
        ...base.map((_, i) => ({
          id: 'side-' + i,
          corners: [base[i], base[(i + 1) % 4], top[(i + 1) % 4], top[i]]
        }))
      ];
      return {
        ...data,
        w,
        base,
        baseVertices: base,
        crossFace: [origin, v, add(v, w), w],
        top,
        vertices: [...base, ...top],
        heightLine: [world(w.x, w.y, 0), w],
        faces,
        degenerate: result.volume === 0
      };
    }
    const projection = point(result.projection),
      residual = point(result.residual),
      unit = world(result.unitX, result.unitY, result.unitZ);
    const residualSegment = [projection, u];
    let rightAngle = null;
    if (result.residualNorm > 1e-10) {
      const d = Math.min(
        0.18,
        result.residualNorm * 0.35,
        Math.abs(result.parallel) > 1e-10 ? Math.abs(result.parallel) * 0.35 : 0.18
      );
      const towardsOrigin = scaled(unit, result.parallel < 0 ? d : -d),
        towardsU = scaled(residual, d / result.residualNorm);
      rightAngle = [
        add(projection, towardsOrigin),
        add(add(projection, towardsOrigin), towardsU),
        add(projection, towardsU)
      ];
    }
    return {
      ...data,
      projection,
      projected: projection,
      residual,
      residualSegment,
      residualLine: residualSegment,
      guide: [scaled(unit, -3.5), scaled(unit, 3.5)],
      rightAngle,
      rightAnglePoints: rightAngle
    };
  }
  function render(id, input, options = {}) {
    const data = geometry(id, input, options);
    if (!data) return null;
    const s = Tools.scene({ ...options, model: id, ...data.profile, verticalScale: 1 });
    const {
      frame,
      namespace,
      C,
      P,
      text,
      cue,
      coordinates,
      f,
      line,
      path,
      poly,
      dot,
      arrow,
      wrap
    } = s;
    const { result: r, origin } = data,
      w = frame.width,
      h = frame.height;
    const segment = (a, b, color, width = 3) =>
      magnitude(world(b.x - a.x, b.y - a.y, b.height - a.height)) > 1e-12
        ? arrow(a, b, color, width)
        : dot(a, color, 4);
    let context = '',
      body = '',
      caption,
      description;
    if (id === 'scalar-triple-product') {
      for (let x = -2; x <= 6; x++) context += line(world(x, 0, 0), world(x, 3.5, 0), C.grid, 1);
      for (let y = 0; y <= 3; y++) context += line(world(-2, y, 0), world(6, y, 0), C.grid, 1);
      body += `<g class="story-stage-context" clip-path="url(#${namespace}-clip)">${context}</g><g clip-path="url(#${namespace}-clip)">`;
      const fill = data.degenerate ? C.grid : r.output < 0 ? C.orange : C.mint;
      const faces = data.faces
        .map(face => ({
          ...face,
          depth: face.corners.reduce((sum, value) => sum + P(value).depth, 0) / 4
        }))
        .sort((a, b) => a.depth - b.depth);
      body += cue(
        'height length width shear volume output',
        'output',
        faces
          .map(face =>
            poly(
              face.corners,
              fill,
              `fill-opacity="${data.degenerate ? '.04' : face.id === 'base' ? '.08' : '.12'}" stroke="${fill}" stroke-opacity=".45" stroke-width="1.2"`
            )
          )
          .join(''),
        {
          'data-role': 'stage-triple-solid',
          'data-world-vertices': coordinates(data.vertices),
          'data-degenerate': String(data.degenerate)
        }
      );
      body += cue(
        'length width shear baseArea',
        'intermediate',
        poly(data.base, C.cyan, 'fill-opacity=".12"') + path([...data.base, origin], C.cyan, 2),
        { 'data-role': 'stage-triple-base', 'data-world-vertices': coordinates(data.base) }
      );
      body += cue(
        'nx ny nz',
        'intermediate',
        path([...data.crossFace, origin], C.violet, 1.5, 'stroke-opacity=".7"'),
        {
          'data-role': 'stage-triple-cross-face',
          'data-world-vertices': coordinates(data.crossFace)
        }
      );
      for (let i = 0; i < 4; i++)
        body += cue(
          'height',
          'input',
          line(data.base[i], data.top[i], C.gold, 1.8, 'stroke-dasharray="4 4"')
        );
      body += cue('length', 'input', segment(origin, data.u, C.cyan, 3.2), {
        'data-role': 'stage-triple-u',
        'data-world-point': coordinates([data.u])
      });
      body += cue('width shear', 'input', segment(origin, data.v, C.violet, 3.2), {
        'data-role': 'stage-triple-v',
        'data-world-point': coordinates([data.v])
      });
      body += cue('height', 'input', segment(origin, data.w, C.gold, 3.2), {
        'data-role': 'stage-triple-w',
        'data-world-point': coordinates([data.w])
      });
      body += cue('height', 'input', segment(data.heightLine[0], data.heightLine[1], C.orange, 3), {
        'data-role': 'stage-triple-height',
        'data-world-points': coordinates(data.heightLine)
      });
      body += dot(origin, C.ink, 3) + '</g>';
      body += text(20, 27, 'Three edges. One signed volume.', C.ink, frame.stacked ? 17 : 21);
      body += text(20, 51, 'Fixed metre scale · height can reverse', C.muted, 13);
      if (data.degenerate)
        body += text(w / 2, 102, 'Collapsed frame · zero volume', C.gold, 13, 'middle');
      body += cue(
        'baseArea',
        'intermediate',
        text(20, h - 40, 'Base area: ' + f(r.baseArea) + ' m²', C.cyan, 14)
      );
      body += cue(
        'volume',
        'intermediate',
        text(
          frame.stacked ? 20 : w * 0.53,
          frame.stacked ? h - 15 : h - 40,
          'Volume: ' + f(r.volume) + ' m³',
          fill,
          14
        )
      );
      caption =
        'Cyan spans the base. Orange measures signed height; the solid follows all three edges.';
      description =
        'The actual metre-coordinate edges u, v and w form eight vertices of a parallelepiped. All three axes use one uniform fixed scale in the current viewport. The cyan base has area a times b; the orange height is h, perpendicular to that input plane. The separate violet outline spans v then w, matching the oriented face whose cross-product components appear in the formula. Those square-metre components are not drawn as metre vectors or substituted for the base normal. The signed triple product is a times b times h, and geometric volume is its absolute value. Changing shear slants the solid while leaving those perpendicular dimensions and volume unchanged. Negative height reverses orientation; a collapsed base or zero height has zero volume. Face joins are geometric edges, not an extra physical quantity. Viewing angle changes projection only.';
    } else {
      for (let value = -2; value <= 2; value++)
        context +=
          line(world(-2, value, 0), world(2, value, 0), C.grid, 1) +
          line(world(value, -2, 0), world(value, 2, 0), C.grid, 1);
      for (const tip of [world(3.5, 0, 0), world(0, 3.5, 0), world(0, 0, 3.5)])
        context += line(scaled(tip, -1), tip, C.grid, 1.2);
      body += `<g class="story-stage-context" clip-path="url(#${namespace}-clip)">${context}</g><g clip-path="url(#${namespace}-clip)">`;
      body += cue(
        'vx vy vz unitX unitY unitZ',
        'input',
        path(data.guide, C.violet, 1.5, 'stroke-dasharray="5 5"'),
        { 'data-role': 'stage-vector-guide', 'data-world-points': coordinates(data.guide) }
      );
      body += cue('vx vy vz referenceNorm', 'input', segment(origin, data.v, C.violet, 2.1), {
        'data-role': 'stage-vector-reference',
        'data-world-point': coordinates([data.v])
      });
      body += cue('ux uy uz', 'input', segment(origin, data.u, C.cyan, 3.4), {
        'data-role': 'stage-vector-displacement',
        'data-world-point': coordinates([data.u])
      });
      body += cue(
        'px py pz parallel output unitX unitY unitZ',
        'output',
        segment(origin, data.projection, C.mint, 3.8),
        {
          'data-role': 'stage-vector-projection',
          'data-world-point': coordinates([data.projection])
        }
      );
      body += cue(
        'rx ry rz residualNorm',
        'intermediate',
        r.residualNorm > 1e-12 ? arrow(data.projection, data.u, C.gold, 3) : '',
        {
          'data-role': 'stage-vector-residual',
          'data-world-points': coordinates(data.residualSegment)
        }
      );
      if (data.rightAngle)
        body += cue(
          'residualNorm unitX unitY unitZ',
          'intermediate',
          path(data.rightAngle, C.ink, 1.4),
          {
            'data-role': 'stage-vector-right-angle',
            'data-world-points': coordinates(data.rightAngle)
          }
        );
      body += dot(origin, C.ink, 3) + '</g>';
      body += text(
        20,
        27,
        'Split a displacement. Keep both parts.',
        C.ink,
        frame.stacked ? 16 : 21
      );
      body += text(20, 51, 'Metres · one fixed spatial frame', C.muted, 13);
      body += cue(
        'residualNorm',
        'intermediate',
        text(20, h - 40, 'Residual length: ' + f(r.residualNorm) + ' m', C.gold, 14)
      );
      body += text(
        frame.stacked ? 20 : w * 0.53,
        frame.stacked ? h - 15 : h - 40,
        'Parallel + residual = u',
        C.mint,
        14
      );
      caption =
        'Cyan is the displacement. Mint lies along the violet guide; gold closes the right angle.';
      description =
        'The cyan vector is the measured displacement u in metres. The violet vector is the actual reference v; the dashed violet line locates its span over a fixed plus-or-minus 3.5 metre extent. Mint is the vector projection p, and gold runs from p to u, so p plus residual equals u. The small corner marks the residual perpendicular to the guide; it is a geometric marker, not another measured vector. The signed scalar component is reported separately by the shared host. Positive rescaling of v changes its drawn arrow length but not its span or projection; reversing v changes the signed scalar while leaving p fixed. A zero reference direction has no projection and falls back to the provider explanation. A zero residual has no residual arrow or right-angle marker. All world axes use the same fixed metre scale in the current viewport. Viewing angle changes projection only.';
    }
    return wrap(body, { model: id, caption, description });
  }
  return Object.freeze({ supported, geometry, render });
});
