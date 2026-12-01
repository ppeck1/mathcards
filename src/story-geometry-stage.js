/* Original bounded geometry-story adapters; models own mathematical values. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./story-stage-tools.js') : root.AtlasStoryStageTools
  );
  if (node) module.exports = api;
  root.AtlasStoryGeometryStage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Models, Tools) {
  'use strict';
  const ids = Object.freeze(['cross-product', 'sphere-measurement']);
  const supported = id => ids.includes(id),
    finite = Number.isFinite;
  const world = (x, y, height) => ({ x, y, height });
  const sameKeys = (value, keys) =>
    value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.keys(value).length === keys.length &&
    keys.every(key => Object.hasOwn(value, key));

  function allowed(id, p, options) {
    const reference = options.stageReference,
      bounds = options.controlBounds;
    const key = id === 'cross-product' ? 'angle' : 'radius';
    const [lo, hi] = id === 'cross-product' ? [-180, 180] : [0.25, 5];
    if (!sameKeys(reference, Object.keys(Models.defaults(id))) || !sameKeys(bounds, [key]))
      return false;
    if (!Models.validateParams(id, reference).valid) return false;
    if (
      id === 'cross-product' &&
      (reference.uLength !== 3 || reference.vLength !== 2 || p.uLength !== 3 || p.vLength !== 2)
    )
      return false;
    const bound = bounds[key];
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
  }

  function circle(radius, pointAt, count = 64) {
    return Array.from({ length: count + 1 }, (_, index) =>
      pointAt(index === count ? 0 : (2 * Math.PI * index) / count, radius)
    );
  }

  function geometry(id, input, options = {}) {
    if (!supported(id)) return null;
    const result = Models.evaluate(id, input);
    if (!result.valid || !allowed(id, result.parameters, options)) return null;
    const p = { ...result.parameters },
      origin = world(0, 0, 0);
    if (id === 'cross-product') {
      const u = world(result.uX, result.uY, result.uZ),
        v = world(result.vX, result.vY, result.vZ);
      const uPlusV = world(u.x + v.x, u.y + v.y, u.height + v.height);
      const sign = Math.sign(result.normalComponent);
      return {
        id,
        p,
        result,
        origin,
        u,
        v,
        uPlusV,
        parallelogram: [origin, u, uPlusV, v],
        perpendicular: [world(v.x, 0, 0), v],
        normalDirection:
          result.area > 0
            ? { start: origin, tip: world(0, 0, sign * 0.9), sign, displayLength: 0.9 }
            : null,
        worldScale: 0.8,
        center: { x: 1.5, y: 0, height: 0 },
        originY: 0.55
      };
    }
    const radius = p.radius,
      latitudeCount = 16,
      longitudeCount = 24;
    const latitudeRings = Array.from({ length: latitudeCount + 1 }, (_, i) => {
      const latitude = -Math.PI / 2 + (Math.PI * i) / latitudeCount;
      return Array.from({ length: longitudeCount + 1 }, (_, j) => {
        if (i === 0 || i === latitudeCount) return world(0, 0, i === 0 ? -radius : radius);
        const longitude = j === longitudeCount ? 0 : (2 * Math.PI * j) / longitudeCount;
        return world(
          radius * Math.cos(latitude) * Math.cos(longitude),
          radius * Math.cos(latitude) * Math.sin(longitude),
          radius * Math.sin(latitude)
        );
      });
    });
    const mesh = [];
    for (let i = 0; i < latitudeCount; i++)
      for (let j = 0; j < longitudeCount; j++)
        mesh.push({
          id: i + '-' + j,
          corners: [
            latitudeRings[i][j],
            latitudeRings[i][j + 1],
            latitudeRings[i + 1][j + 1],
            latitudeRings[i + 1][j]
          ]
        });
    const longitudeRings = Array.from({ length: 12 }, (_, j) => {
      const longitude = (Math.PI * j) / 12;
      return circle(radius, (angle, r) =>
        world(
          r * Math.cos(angle) * Math.cos(longitude),
          r * Math.cos(angle) * Math.sin(longitude),
          r * Math.sin(angle)
        )
      );
    });
    const frame = Tools.layout(options),
      maximumVolume = 550;
    return {
      id,
      p,
      result,
      origin,
      center: origin,
      mesh,
      latitudeRings,
      longitudeRings,
      equator: circle(radius, (angle, r) => world(r * Math.cos(angle), r * Math.sin(angle), 0)),
      radiusLine: [origin, world(radius, 0, 0)],
      volumeBar: {
        value: result.volume,
        maximum: maximumVolume,
        ratio: result.volume / maximumVolume
      },
      worldScale: Math.min(frame.width - 50, frame.height - 190) / (10 * frame.scale),
      originY: 0.47
    };
  }

  function render(id, input, options = {}) {
    const data = geometry(id, input, options);
    if (!data) return null;
    const scene = Tools.scene({
      ...options,
      verticalScale: 1,
      model: id,
      worldScale: data.worldScale,
      center: data.center,
      originY: data.originY
    });
    const {
      frame,
      namespace,
      C,
      P,
      text,
      cue,
      coordinates,
      f,
      n,
      line,
      path,
      poly,
      dot,
      arrow,
      wrap
    } = scene;
    const { result: r, p } = data,
      w = frame.width,
      h = frame.height;
    const firstY = h - 40,
      secondX = frame.stacked ? 20 : w * 0.53,
      secondY = frame.stacked ? h - 15 : h - 40;
    let body = '',
      caption,
      description;
    if (id === 'cross-product') {
      let grid = '';
      for (let x = -2; x <= 5; x++) grid += line(world(x, -2, 0), world(x, 2, 0), C.grid, 1);
      for (let y = -2; y <= 2; y++) grid += line(world(-2, y, 0), world(5, y, 0), C.grid, 1);
      grid +=
        line(world(-2, 0, 0), world(5, 0, 0), C.muted, 1.3) +
        line(world(0, -2, 0), world(0, 2, 0), C.muted, 1.3);
      body += `<g class="story-stage-context" clip-path="url(#${namespace}-clip)">${grid}</g>`;
      body += `<g clip-path="url(#${namespace}-clip)">`;
      body += cue(
        'angle normalComponent area',
        'output',
        poly(data.parallelogram, r.normalComponent < 0 ? C.orange : C.mint, 'fill-opacity=".17"') +
          path(
            [...data.parallelogram, data.origin],
            r.normalComponent < 0 ? C.orange : C.mint,
            1.6
          ),
        { 'data-role': 'stage-frame-panel', 'data-world-vertices': coordinates(data.parallelogram) }
      );
      body += cue('uLength', 'reference', arrow(data.origin, data.u, C.cyan, 3.5), {
        'data-role': 'stage-frame-u',
        'data-world-points': coordinates([data.origin, data.u])
      });
      body += cue('angle vLength vX vY sine', 'input', arrow(data.origin, data.v, C.violet, 3.5), {
        'data-role': 'stage-frame-v',
        'data-world-points': coordinates([data.origin, data.v])
      });
      body += cue(
        'vY sine',
        'intermediate',
        path(data.perpendicular, C.gold, 2.6, 'stroke-dasharray="4 3"'),
        {
          'data-role': 'stage-frame-perpendicular',
          'data-world-points': coordinates(data.perpendicular)
        }
      );
      body += dot(data.origin, C.ink, 3);
      if (data.normalDirection) {
        const normal = data.normalDirection,
          q = P(normal.tip);
        body += cue(
          'normalComponent output',
          'output',
          arrow(normal.start, normal.tip, C.gold, 3),
          {
            'data-role': 'stage-frame-normal',
            'data-direction-only': 'true',
            'data-display-length': normal.displayLength,
            'data-world-points': coordinates([normal.start, normal.tip])
          }
        );
        body += text(
          q.x + (normal.sign > 0 ? 10 : -10),
          q.y + (normal.sign > 0 ? -7 : 10),
          normal.sign > 0 ? '+z direction' : '−z direction',
          C.gold,
          13,
          normal.sign > 0 ? 'start' : 'end'
        );
      }
      const ux = P(data.u),
        vx = P(data.v);
      body +=
        text(ux.x + 8, ux.y + 15, 'u', C.cyan, 14) + text(vx.x + 8, vx.y - 8, 'v', C.violet, 14);
      body += '</g>';
      body += text(20, 27, 'Turn an edge. Watch the area.', C.ink, frame.stacked ? 17 : 21);
      body += text(20, 51, 'Fixed 3 m base · fixed 2 m edge', C.muted, 13);
      body += cue(
        'vY',
        'intermediate',
        text(20, firstY, 'Signed height: ' + f(r.vY) + ' m', C.violet, 14)
      );
      body += cue(
        'area',
        'output',
        text(secondX, secondY, 'Area: ' + f(r.area) + ' m²', C.mint, 14)
      );
      if (!data.normalDirection)
        body += text(w / 2, 105, 'Zero area; no normal direction', C.gold, 13, 'middle');
      caption = 'The patch spans the two edges. Gold shows the normal direction, not another edge.';
      description =
        'The cyan base is fixed at three metres and the violet edge is fixed at two metres. Turning the edge changes its signed perpendicular height, the signed cross-product component and the nonnegative patch area. Grid spacing is one metre and all three world axes use one uniform scale before projection. The gold normal arrow has a fixed 0.9 display length and conveys direction only; the actual square-metre component remains a separate reading. At zero area there is no distinguished normal direction. Camera changes do not change the geometry or measurements.';
    } else {
      const center = P(data.origin),
        screenRadius = frame.scale * data.worldScale * p.radius;
      body += `<g clip-path="url(#${namespace}-clip)">`;
      body += `<circle cx="${n(center.x)}" cy="${n(center.y)}" r="${n(screenRadius)}" fill="${C.bg}" stroke="${C.grid}" stroke-width="1.3" data-role="stage-sphere-silhouette" data-radius="${p.radius}"/>`;
      const cells = data.mesh
        .map(cell => ({
          ...cell,
          depth: cell.corners.reduce((sum, point) => sum + P(point).depth, 0) / 4
        }))
        .sort((a, b) => a.depth - b.depth);
      let shell = '';
      for (const cell of cells) {
        const average = cell.corners.reduce(
          (sum, point) => ({
            x: sum.x + point.x,
            y: sum.y + point.y,
            height: sum.height + point.height
          }),
          world(0, 0, 0)
        );
        const norm = Math.hypot(average.x, average.y, average.height);
        const light = norm
          ? Math.max(
              0,
              Math.min(
                1,
                0.38 + (0.62 * (0.4 * average.x - 0.5 * average.y + 0.75 * average.height)) / norm
              )
            )
          : 0.38;
        const color = `rgb(${Math.round(25 + 42 * light)},${Math.round(64 + 87 * light)},${Math.round(85 + 88 * light)})`;
        shell += poly(
          cell.corners,
          color,
          `stroke="${color}" stroke-width=".65" data-role="stage-sphere-cell" data-world-vertices="${coordinates(cell.corners)}"`
        );
      }
      const frontWire = (points, color, width = 0.6, extra = '') => {
        let value = '';
        for (let i = 1; i < points.length; i++)
          if (P(points[i - 1]).depth + P(points[i]).depth >= 0)
            value += line(points[i - 1], points[i], color, width, extra);
        return value;
      };
      for (const ring of [...data.latitudeRings, ...data.longitudeRings])
        shell += frontWire(ring, '#9dc7c8', 0.65, 'stroke-opacity=".28"');
      body += cue('radius surfaceArea', 'intermediate', shell, {
        'data-role': 'stage-sphere-shell'
      });
      body += cue(
        'radius crossSectionArea',
        'intermediate',
        path(data.equator, C.cyan, 1.7, 'stroke-dasharray="4 4" stroke-opacity=".45"') +
          frontWire(data.equator, C.cyan, 2.5),
        { 'data-role': 'stage-sphere-equator', 'data-world-points': coordinates(data.equator) }
      );
      body += cue(
        'radius diameter',
        'input',
        path(data.radiusLine, C.gold, 3) +
          dot(data.origin, C.ink, 3) +
          dot(data.radiusLine[1], C.gold, 4.5),
        { 'data-role': 'stage-sphere-radius', 'data-world-points': coordinates(data.radiusLine) }
      );
      body += '</g>';
      body += text(20, 27, 'Grow a radius. Grow the sphere.', C.ink, frame.stacked ? 17 : 21);
      body += text(20, 51, 'One fixed metre scale · full spherical tank', C.muted, 13);
      body += cue(
        'volume output',
        'output',
        text(20, h - 90, 'Volume · 0–' + f(data.volumeBar.maximum) + ' m³', C.mint, 13) +
          `<rect x="20" y="${h - 81}" width="${w - 40}" height="8" rx="4" fill="${C.grid}"/><rect x="20" y="${h - 81}" width="${n((w - 40) * data.volumeBar.ratio)}" height="8" rx="4" fill="${C.mint}"/>`,
        {
          'data-role': 'stage-sphere-volume-bar',
          'data-world-value': data.volumeBar.value,
          'data-world-maximum': data.volumeBar.maximum,
          'data-ratio': data.volumeBar.ratio
        }
      );
      body += cue(
        'crossSectionArea',
        'intermediate',
        text(20, firstY, 'Great circle ≈ ' + f(r.crossSectionArea) + ' m²', C.cyan, 14)
      );
      body += cue(
        'surfaceArea',
        'intermediate',
        text(secondX, secondY, 'Surface ≈ ' + f(r.surfaceArea) + ' m²', C.violet, 14)
      );
      caption = 'Gold measures radius, cyan traces a great circle, and the bar measures capacity.';
      description =
        'Every surface vertex has the selected radius in metres. The same fixed metre scale is used for all radii in the current viewport, so the sphere is not resized to fill the frame when the radius changes. The silhouette is an equal-scale orthographic circle. Cyan traces the equatorial great circle; its flat area is pi times radius squared, while the entire sphere surface area is four times that amount. The enclosing sphere has volume four thirds pi times radius cubed. The volume bar retains the existing fixed zero-to-550 cubic-metre scale; its fill ratio follows the actual cubic-metre measurement. Surface shading is fixed geometric lighting, not a measurement of volume. Viewing angle changes projection only.';
    }
    return wrap(body, { model: id, caption, description });
  }
  return Object.freeze({ supported, geometry, render });
});
