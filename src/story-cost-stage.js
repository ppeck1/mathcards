/* Original cost-bowl story adapters. Models own values; the host owns time. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./models.js') : root.AtlasModels,
    node ? require('./calculus-fields.js') : root.AtlasCalculusFields,
    () => (node ? require('./story-stage-tools.js') : root.AtlasStoryStageTools)
  );
  if (node) module.exports = api;
  root.AtlasStoryCostStage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Models, Fields, getTools) {
  'use strict';
  const ids = Object.freeze(['gradient-descent', 'gradient-flow']);
  const supported = id => ids.includes(id);
  const finite = Number.isFinite;
  const verticalScale = 0.45;
  const world = (x, y, height) => ({ x, y, height });
  const costPoint = (x, y, cost, extra = {}) => ({ x, y, height: cost, cost, ...extra });
  const sameKeys = (record, keys) =>
    record &&
    typeof record === 'object' &&
    !Array.isArray(record) &&
    Object.keys(record).length === keys.length &&
    keys.every(key => Object.hasOwn(record, key));
  const limits = {
    'gradient-descent': { stepSize: [0.05, 0.9] },
    'gradient-flow': { time: [0, 5], a: [0.25, 2], b: [0.25, 2] }
  };

  function allowed(id, p, options) {
    const reference = options.stageReference,
      bounds = options.controlBounds,
      controls = Object.keys(limits[id]);
    if (!sameKeys(reference, Object.keys(Models.defaults(id))) || !sameKeys(bounds, controls))
      return false;
    if (!Models.validateParams(id, reference).valid) return false;
    if (
      id === 'gradient-descent' &&
      (reference.startX !== 2 ||
        reference.startY !== 1.5 ||
        reference.a !== 1 ||
        reference.b !== 2 ||
        reference.iteration !== 4)
    )
      return false;
    for (const key of Object.keys(reference)) {
      if (!controls.includes(key)) {
        if (p[key] !== reference[key]) return false;
        continue;
      }
      const bound = bounds[key],
        [lo, hi] = limits[id][key];
      if (
        !bound ||
        !finite(bound.min) ||
        !finite(bound.max) ||
        bound.min >= bound.max ||
        bound.min < lo ||
        bound.max > hi ||
        p[key] < bound.min ||
        p[key] > bound.max ||
        reference[key] < bound.min ||
        reference[key] > bound.max
      )
        return false;
    }
    return true;
  }

  function bowl(p) {
    const count = 16;
    const rows = Array.from({ length: count + 1 }, (_, j) =>
      Array.from({ length: count + 1 }, (_, i) => {
        const x = -2 + (4 * i) / count,
          y = -2 + (4 * j) / count;
        return world(x, y, Fields.fieldAt({ a: p.a / 2, b: p.b / 2, c: 0 }, x, y).height);
      })
    );
    const mesh = [];
    for (let j = 0; j < count; j++)
      for (let i = 0; i < count; i++)
        mesh.push({
          id: i + '-' + j,
          corners: [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]]
        });
    return { mesh, rows };
  }

  function geometry(id, input, options = {}) {
    if (!supported(id)) return null;
    const result = Models.evaluate(id, input);
    if (!result.valid || !allowed(id, result.parameters, options)) return null;
    const p = { ...result.parameters },
      data = {
        id,
        p,
        result,
        ...bowl(p),
        domain: [-2, 2],
        heightRange: [0, 8],
        verticalScale
      };
    if (id === 'gradient-descent') {
      data.path = result.history.map(point =>
        costPoint(point.x, point.y, point.cost, { iteration: point.iteration })
      );
      data.current = data.path[data.path.length - 1];
      data.next = costPoint(result.nextX, result.nextY, result.nextCost, {
        iteration: p.iteration + 1
      });
    } else {
      const count = p.time === 0 ? 1 : 65;
      data.path = Array.from({ length: count }, (_, i) => {
        const time = i === count - 1 ? p.time : (p.time * i) / (count - 1),
          value = Models.evaluate(id, { ...p, time });
        return costPoint(value.x, value.y, value.cost, { time });
      });
      data.current = data.path[data.path.length - 1];
      const timeScale = 0.2;
      const horizontalTip = world(
        data.current.x + timeScale * result.velocityX,
        data.current.y + timeScale * result.velocityY,
        data.current.height
      );
      data.velocity = {
        start: data.current,
        horizontalTip,
        tip: world(
          horizontalTip.x,
          horizontalTip.y,
          data.current.height + timeScale * result.dissipation
        ),
        timeScale,
        vx: result.velocityX,
        vy: result.velocityY,
        dCostDt: result.dissipation
      };
    }
    data.start = data.path[0];
    data.base = data.start;
    return data;
  }

  function render(id, input, options = {}) {
    const data = geometry(id, input, options);
    if (!data) return null;
    const tools = getTools();
    if (!tools?.scene) return null;
    const s = tools.scene({ ...options, model: id, verticalScale }),
      {
        frame,
        namespace,
        C,
        P,
        text,
        cue,
        coordinates,
        f,
        n,
        esc,
        line,
        path,
        dot,
        arrow,
        surface,
        wrap
      } = s,
      { result: r, p } = data,
      w = frame.width,
      h = frame.height;
    let scene = cue(
      'a b',
      id === 'gradient-flow' ? 'input' : 'reference',
      surface({
        mesh: data.mesh,
        rows: data.rows,
        domain: data.domain,
        heightMax: 8,
        heightTicks: [0, 4, 8],
        heightLabel: id === 'gradient-descent' ? 'score (units)' : 'cost (units)',
        colorRange: data.heightRange
      }),
      { 'data-display-vertical-scale': verticalScale }
    );
    const floor = world(data.current.x, data.current.y, 0);
    if (id === 'gradient-descent') {
      scene += cue(
        'stepSize',
        'input',
        path(
          data.path,
          C.cyan,
          2.8,
          `data-role="stage-cost-discrete-joins" data-world-vertices="${coordinates(data.path)}"`
        )
      );
      const projected = data.path.map(P);
      for (let i = 0; i < data.path.length; i++) {
        const point = data.path[i],
          q = projected[i],
          current = i === data.path.length - 1;
        scene += cue(
          i === 0
            ? 'startX startY initialCost'
            : current
              ? 'currentX currentY cost output'
              : 'iteration',
          i === 0 ? 'reference' : current ? 'output' : 'intermediate',
          `<g><title>${esc('Whole update ' + point.iteration + ', cost ' + f(point.cost))}</title>` +
            dot(
              point,
              current ? C.mint : C.cyan,
              current ? 6 : 4.5,
              `data-role="${current ? 'stage-cost-current' : 'stage-cost-iterate'}" data-iteration="${point.iteration}" data-world="${coordinates([point])}"`
            ) +
            '</g>'
        );
        const separated = projected.every(
          (other, j) => i === j || Math.hypot(q.x - other.x, q.y - other.y) >= 24
        );
        if (separated) {
          const anchor = q.x > w - 38 ? 'end' : 'start',
            x = anchor === 'end' ? q.x - 10 : q.x + 10;
          scene += cue(
            'iteration',
            'reference',
            text(x, q.y - 10, point.iteration, C.ink, 13, anchor)
          );
        }
      }
      scene += cue(
        'partialX partialY nextX nextY',
        'output',
        arrow(data.current, data.next, C.gold, 2.4) +
          dot(
            data.next,
            'none',
            8,
            `stroke="${C.gold}" stroke-width="1.7" data-role="stage-cost-next" data-world="${coordinates([data.next])}"`
          )
      );
    } else {
      scene += cue(
        'time',
        'input',
        path(
          data.path,
          C.cyan,
          2.8,
          `data-role="stage-cost-flow-tail" data-world-vertices="${coordinates(data.path)}"`
        )
      );
      scene += dot(data.start, C.violet, 4.5, 'data-role="stage-cost-start"');
      scene += cue(
        'velocityX velocityY',
        'intermediate',
        line(
          data.velocity.start,
          data.velocity.horizontalTip,
          C.violet,
          2,
          'stroke-dasharray="4 3"'
        )
      );
      scene += cue(
        'dissipation',
        'intermediate',
        line(
          data.velocity.horizontalTip,
          data.velocity.tip,
          C.gold,
          2,
          'data-role="stage-cost-rate-component"'
        )
      );
      scene += cue(
        'velocityX velocityY dissipation',
        'intermediate',
        arrow(data.velocity.start, data.velocity.tip, C.gold, 2.4),
        {
          'data-role': 'stage-cost-velocity',
          'data-time-scale': data.velocity.timeScale,
          'data-world-vertices': coordinates([data.velocity.start, data.velocity.tip])
        }
      );
      scene += cue(
        'x y cost output',
        'output',
        dot(
          data.current,
          C.mint,
          6,
          `data-role="stage-cost-current" data-world="${coordinates([data.current])}"`
        )
      );
    }
    scene += cue(
      'cost output',
      'output',
      line(floor, data.current, C.mint, 1.5, 'stroke-dasharray="3 3"')
    );
    let body = `<g clip-path="url(#${namespace}-clip)">${scene}</g>`;
    body += text(
      20,
      27,
      id === 'gradient-descent'
        ? 'Four steps down the same bowl.'
        : 'A continuous path down the bowl.',
      C.ink,
      frame.stacked ? 17 : 21
    );
    body += text(
      20,
      51,
      (id === 'gradient-descent' ? 'Score' : 'Cost') + ' height · 0.45 display scale',
      C.muted,
      13
    );
    const firstY = frame.stacked ? h - 40 : h - 38,
      secondX = frame.stacked ? 20 : w * 0.53,
      secondY = frame.stacked ? h - 15 : h - 38;
    if (id === 'gradient-descent') {
      body += cue(
        'iteration contractionX contractionY',
        'intermediate',
        text(
          20,
          firstY,
          '4 updates; factors ' + f(r.contractionX) + ', ' + f(r.contractionY),
          C.violet,
          14
        )
      );
      body += cue(
        'partialX partialY',
        'intermediate',
        text(
          secondX,
          secondY,
          'Current gradient: ' + f(r.partialX) + ', ' + f(r.partialY),
          C.gold,
          14
        )
      );
    } else {
      body += cue(
        'gradientX gradientY',
        'intermediate',
        text(20, firstY, 'Gradient: ' + f(r.gradientX) + ', ' + f(r.gradientY), C.violet, 14)
      );
      body += cue(
        'dissipation',
        'intermediate',
        text(secondX, secondY, 'Potential rate: ' + f(r.dissipation), C.gold, 14)
      );
    }
    const caption =
      id === 'gradient-descent'
        ? 'Dots are whole updates; straight joins guide the eye. The gold ring is the next update.'
        : 'Cyan traces elapsed time only. The gold arrow is a local velocity tangent, not a future point.';
    const description =
      id === 'gradient-descent'
        ? 'The surface is the actual positive quadratic score on settings minus two to two. Every dot uses one exact model iteration, numbered zero through four; labels are omitted where endpoints are too close. Connecting straight segments do not describe continuous motion or claim to lie on the surface. Mint is the fourth iterate and its score; the gold ring is the exact fifth update. Changing the learning rate recomputes these discrete endpoints.'
        : 'The surface is the current positive quadratic potential on settings minus two to two. The cyan trace samples only the exact exponential trajectory from time zero through the selected time. Mint is the current point and its potential. The gold tangent uses the instantaneous negative-gradient velocity and potential rate, at a fixed 0.2 time-unit display scale. Purple separates its horizontal component and gold its potential-rate component. Its tip is not an evaluated future state.';
    return wrap(body, {
      model: id,
      caption,
      description:
        description +
        (id === 'gradient-descent' ? ' Score' : ' Cost') +
        ' height uses 0.45 display scale, separate from normalized horizontal settings. Camera changes affect projection only.'
    });
  }
  return Object.freeze({ supported, geometry, render });
});
