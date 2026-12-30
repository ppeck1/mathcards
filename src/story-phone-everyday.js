/* Small Story diagrams. Measures use fixed scales over the authored slider
   ranges so dragging never changes the scale used for comparison. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasPhoneEveryday = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const dash = 'stroke-dasharray="5 4"';
  const outline = color => `stroke="${color}" stroke-width="1.5"`;
  const role = (name, key, value) =>
    `data-role="${name}" data-quantity="${key}" data-value="${value}"`;

  function bracket({ line }, x, y, end, color, vertical = false, part = 'output') {
    const span = vertical ? [x, end] : [end, y];
    const tick = (u, v) =>
      vertical ? line(u - 4, v, u + 4, v, color, 2) : line(u, v - 4, u, v + 4, color, 2);
    return (
      line(x, y, ...span, color, 2, `data-role="story-${part}-measure"`) +
      tick(x, y) +
      tick(...span)
    );
  }

  function recipe(p, r, h) {
    if (p.amount !== 300 || p.baseServings !== 4) return null;
    const { c, f, text, line, rect, mark, gradient } = h;
    function jar(x, mass, target) {
      const height = (mass * 132) / 900,
        top = 184 - height;
      const color = target ? c.gold : c.ink;
      let jar =
        rect(x, 52, 80, 132, c.grid, 'rx="5" fill-opacity=".45" ' + outline(c.muted)) +
        rect(
          x,
          top,
          80,
          height,
          gradient,
          role('ingredient-mass', target ? 'output' : 'amount', mass)
        );
      for (let i = 1; i < 6; i++)
        jar += line(x, 184 - i * 22, x + 80, 184 - i * 22, c.deep, 1, 'opacity=".5"');
      return (
        jar +
        line(x, top, x + 80, top, color, 3) +
        (target ? bracket(h, x + 91, top, 184, color, true) : '') +
        text(x + 40, 214, Number(mass.toPrecision(5)) + ' g', color, 21)
      );
    }
    const body =
      mark(
        'reference',
        'baseServings amount',
        text(68, 30, f(p.baseServings) + ' portions', c.ink, 17) + jar(28, p.amount, false)
      ) +
      mark(
        'input',
        'servings',
        text(248, 30, f(p.servings) + (p.servings === 1 ? ' portion' : ' portions'), c.cyan, 17)
      ) +
      mark(
        'intermediate',
        'factor',
        text(158, 124, '× ' + Number(r.factor.toPrecision(5)), c.violet, 17)
      ) +
      mark('output', 'output', jar(208, r.output, true)) +
      mark(
        'reference',
        'perServing',
        text(160, 247, f(r.perServing) + ' g of flour per portion', c.muted, 16)
      );
    return {
      title: 'Flour for two batch sizes',
      body,
      height: 266,
      caption:
        'Both jars use the same scale. Compare the gold level on the right with the original batch on the left.'
    };
  }

  function tank(p, r, h) {
    if (p.initial !== 20 || p.rate !== 4) return null;
    const { c, f, n, text, line, rect, path, mark, gradient } = h;
    const bottom = 228,
      start = bottom - p.initial * 2.5,
      top = bottom - r.output * 2.5;
    const body =
      mark('input', 'time', text(80, 26, f(p.time) + ' min', c.cyan, 18)) +
      mark(
        'reference',
        'rate',
        text(246, 26, f(p.rate) + ' L/min', c.ink, 17) +
          path('M28 43H88V54', c.muted, 8, 'none', 'stroke-linejoin="round"')
      ) +
      rect(24, 53, 128, 175, c.grid, 'rx="5" fill-opacity=".4" ' + outline(c.muted)) +
      mark(
        'input intermediate',
        'increment',
        path(`M88 54V${n(top)}`, c.cyan, 4, 'none', role('flow-stream', 'rate', p.rate)) +
          text(246, 125, 'Added', c.muted, 16) +
          text(246, 156, '+' + f(r.increment) + ' L', c.violet, 21)
      ) +
      mark(
        'output',
        'output',
        rect(24, top, 128, bottom - top, gradient, role('water-volume', 'output', r.output)) +
          line(24, top, 152, top, c.gold, 3, role('water-surface', 'output', r.output))
      ) +
      mark(
        'reference',
        'initial',
        rect(24, start, 128, bottom - start, c.deep, 'opacity=".35"') +
          line(
            24,
            start,
            152,
            start,
            c.ink,
            2,
            dash + ' ' + role('initial-water', 'initial', p.initial)
          ) +
          text(246, 57, 'Start', c.muted, 16) +
          text(246, 88, f(p.initial) + ' L', c.ink, 21)
      ) +
      mark(
        'output',
        'output',
        bracket(h, 166, top, bottom, c.gold, true) +
          text(246, 193, 'Total', c.muted, 16) +
          text(246, 226, f(r.output) + ' L', c.gold, 23)
      );
    return {
      title: 'Water rising in a tank',
      body,
      height: 249,
      caption:
        'The dashed line marks the starting level. Water added by the tap fills the space up to the gold surface.'
    };
  }

  // A single 3:2 scene for the width and exposure lessons.
  function landscape(
    { c, n, gradient, rect, circle, path },
    x,
    bottom,
    width,
    opacity = 1,
    extra = ''
  ) {
    return (
      `<g transform="translate(${n(x)} ${n(bottom - (width * 2) / 3)}) scale(${n(width / 240)})" opacity="${n(opacity)}" ${extra}>` +
      rect(0, 0, 240, 160, gradient) +
      circle(182, 42, 21, c.gold) +
      path('M0 145L76 48L171 160H0Z', 'none', 0, '#285168') +
      path('M65 160L158 78L240 149V160Z', 'none', 0, '#337679') +
      path('M0 132Q44 120 118 142T240 135V160H0Z', 'none', 0, '#163944') +
      '</g>'
    );
  }

  function resize(p, r, h) {
    if (p.initial !== 1200 || p.factor !== 0.8) return null;
    const { c, f, mark, text, rect, line } = h;
    const width = (r.output * 240) / p.initial,
      top = 205 - (width * 2) / 3;
    const body =
      mark('input', 'time', text(74, 27, 'Pass ' + f(p.time), c.cyan, 17)) +
      mark(
        'intermediate',
        'factor',
        text(226, 27, '× ' + f(p.factor) + ' per pass', c.violet, 17)
      ) +
      mark(
        'reference',
        'initial',
        rect(
          40,
          45,
          240,
          160,
          c.grid,
          dash + ' ' + outline(c.muted) + ' ' + role('original-photo', 'initial', p.initial)
        )
      ) +
      mark(
        'output',
        'output width',
        landscape(h, 40, 205, width) +
          rect(
            40,
            top,
            width,
            205 - top,
            'none',
            outline(c.gold) + ' ' + role('photo-width', 'output width', r.output)
          ) +
          line(
            40 + width,
            top,
            40 + width,
            205,
            c.gold,
            3,
            role('changing-photo-edge', 'output width', r.output)
          ) +
          bracket(h, 40, 218, 40 + width, c.gold) +
          text(160, 250, 'Width  ' + f(r.output) + ' px', c.gold, 21)
      ) +
      mark('reference', 'initial', text(83, 277, 'Original ' + f(p.initial) + ' px', c.muted, 16)) +
      mark(
        'output',
        'rounded',
        text(237, 277, 'Export ' + f(Math.round(r.output)) + ' px', c.ink, 16)
      );
    return {
      title: 'The original frame and the resized photo',
      body,
      height: 295,
      caption:
        'The gold edge tracks the unrounded width inside the original frame. Round to whole pixels only at export.'
    };
  }

  function patio(p, r, h) {
    if (
      p.order !== 'f_after_g' ||
      p.a !== 1 ||
      p.b !== 0 ||
      p.c !== 0 ||
      p.m !== 2 ||
      p.n !== 1 ||
      p.x < 0 ||
      p.x > 4
    )
      return null;
    const { c, f, mark, text, rect, line, gradient } = h;
    const side = 20 * r.intermediate,
      left = 104 - side / 2,
      top = 108 - side / 2;
    let grid = '';
    for (let i = 0; i <= 9; i++) {
      grid += line(14 + i * 20, 18, 14 + i * 20, 198) + line(14, 18 + i * 20, 194, 18 + i * 20);
    }
    const body =
      grid +
      mark(
        'output',
        'output area function:f',
        rect(
          left,
          top,
          side,
          side,
          gradient,
          `${outline(c.gold)} fill-opacity=".58" data-role="patio-square" data-side="${r.intermediate}" data-area="${r.output}"`
        ) +
          text(257, 153, 'Total area', c.muted, 16) +
          text(257, 180, f(r.output) + ' m²', c.gold, 20)
      ) +
      mark(
        'reference',
        'reference',
        rect(94, 98, 20, 20, '#295d3b', outline(c.ink) + ' data-role="herb-patch"') +
          text(257, 39, 'Patch', c.muted, 16) +
          text(257, 62, '1 m²', c.ink, 18)
      ) +
      mark(
        'input',
        'x',
        bracket(h, left, 108, 94, c.cyan, false, 'input') +
          text(257, 95, 'Border', c.muted, 16) +
          text(257, 118, f(p.x) + ' m', c.cyan, 18)
      ) +
      mark(
        'intermediate',
        'intermediate side function:g',
        bracket(h, left, 211, left + side, c.violet, false, 'intermediate') +
          text(104, 239, 'Side  ' + f(r.intermediate) + ' m', c.violet, 18)
      );
    return {
      title: 'A fixed herb patch with a growing border',
      body,
      height: 258,
      caption:
        'The violet bracket spans both borders and the herb patch. The gold outline encloses the entire footprint.'
    };
  }

  function exposure(p, r, h) {
    if (p.base !== 2 || p.argument < 0.125 || p.argument > 16) return null;
    const { c, f, mark, text, rect, line } = h;
    const glow = stops => 0.15 + (0.85 * (stops + 3)) / 7;
    const end = 24 + p.argument * 17;
    const body =
      mark(
        'reference',
        'base',
        text(85, 27, 'Reference', c.ink, 16) + landscape(h, 19, 128, 132, glow(0))
      ) +
      mark(
        'input',
        'argument',
        text(235, 27, f(p.argument) + '× light', c.cyan, 17) +
          landscape(
            h,
            169,
            128,
            132,
            glow(r.output),
            role('exposure-light', 'argument', p.argument)
          )
      ) +
      rect(24, 150, 272, 9, c.grid) +
      mark(
        'input',
        'argument',
        line(24, 154.5, end, 154.5, c.cyan, 9, role('light-ratio', 'argument', p.argument)) +
          line(end, 145, end, 164, c.cyan, 2)
      ) +
      mark(
        'reference',
        'base',
        line(41, 142, 41, 167, c.ink, 2) +
          text(41, 186, '1×', c.ink, 16) +
          text(296, 186, '16×', c.muted, 16, 'end')
      ) +
      mark(
        'output',
        'output stops',
        text(
          160,
          219,
          (r.output > 0 ? '+' : '') + f(r.output) + (Math.abs(r.output) === 1 ? ' stop' : ' stops'),
          c.gold,
          23
        )
      ) +
      mark('intermediate', 'base', text(160, 246, 'Each stop doubles the light', c.muted, 16));
    return {
      title: 'Exposure in doubling stops',
      body,
      height: 265,
      caption:
        'Bar length measures the light ratio on a fixed scale. The pictures give a rough impression of brightness.'
    };
  }

  function motion(p, r, h) {
    if (p.preset !== 'cubic' || p.h !== 0.1 || p.a < 0 || p.a > 3) return null;
    const { c, f, n, mark, text, line, rect, circle, path, gradient } = h;
    const x = 25 + r.fa * 9,
      next = 25 + r.fah * 9,
      speedEnd = 25 + r.analytic * 10;
    const head = Math.min(7, speedEnd - 25);
    function cart(cx, ghost) {
      const border = outline(ghost ? c.muted : c.cyan);
      return (
        rect(cx - 17, 64, 34, 17, ghost ? 'none' : gradient, 'rx="4" ' + border) +
        [-10, 10].map(delta => circle(cx + delta, 85, 5, c.deep, border)).join('')
      );
    }
    const body =
      mark('input', 'a', text(21, 30, 'At ' + f(p.a) + ' s', c.cyan, 17, 'start')) +
      mark(
        'reference',
        'h',
        text(299, 30, 'Next +' + f(p.h) + ' s', c.muted, 16, 'end') +
          line(25, 92, 295, 92, c.muted, 2)
      ) +
      mark('intermediate', 'fah', cart(next, true), 'opacity=".6"') +
      mark(
        'intermediate',
        'fa position',
        cart(x, false),
        `data-role="motion-cart" data-position="${r.fa}"`
      ) +
      mark(
        'intermediate',
        'output h',
        line(x, 54, next, 54, c.violet, 3, role('interval-distance', 'rise', r.fah - r.fa)) +
          line(x, 50, x, 58, c.violet, 2) +
          line(next, 50, next, 58, c.violet, 2) +
          text(160, 169, 'Average over ' + f(p.h) + ' s   ' + f(r.output) + ' m/s', c.ink, 16)
      ) +
      mark(
        'intermediate',
        'fa position',
        bracket(h, 25, 106, x, c.violet, false, 'intermediate') +
          text(160, 137, 'Position  ' + f(r.fa) + ' m', c.violet, 19)
      ) +
      line(25, 200, 295, 200, c.grid, 3) +
      mark(
        'output',
        'analytic speed',
        path(
          `M25 200L${n(speedEnd)} 200`,
          c.gold,
          3,
          'none',
          role('speed-arrow', 'analytic speed', r.analytic)
        ) +
          path(
            `M${n(speedEnd - head)} ${n(200 - head)}L${n(speedEnd)} 200L${n(speedEnd - head)} ${n(200 + head)}`,
            c.gold,
            3,
            'none',
            `opacity="${head > 0 ? 1 : 0}"`
          ) +
          text(160, 235, 'Speed now  ' + f(r.analytic) + ' m/s', c.gold, 21)
      );
    return {
      title: 'Position and speed of the cart',
      body,
      height: 254,
      caption:
        'The faint cart shows the next position. The gold arrow grows with the speed of the solid cart.'
    };
  }

  function calibration(p, r, h) {
    if (p.a !== 2 || p.b !== 1 || p.x < 0 || p.x > 4) return null;
    const { c, f, mark, line, text, rect, circle } = h;
    const x = 40 + p.x * 63,
      y = 155 - 12 * r.output;
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const tick = 40 + i * 63;
      grid += line(tick, 47, tick, 155) + text(tick, 178, i, c.muted, 16);
    }
    for (let i = 0; i <= 9; i += 3) {
      const tick = 155 - i * 12;
      grid += line(40, tick, 292, tick) + text(20, tick + 5, i, c.muted, 16);
    }
    const body =
      grid +
      mark('reference', 'a b', line(40, 143, 292, 47, c.ink, 2)) +
      mark(
        'input',
        'x input',
        text(75, 26, 'Raw  ' + f(p.x), c.cyan, 18) +
          line(x, 155, x, y, c.cyan, 2, dash) +
          circle(x, 155, 4, c.cyan)
      ) +
      mark(
        'output',
        'output',
        text(227, 26, 'Display  ' + f(r.output), c.mint, 18) +
          line(40, y, x, y, c.mint, 2, dash) +
          circle(x, y, 6, c.mint, outline(c.deep))
      ) +
      mark(
        'intermediate',
        'a scaled',
        text(85, 213, 'Gain  ' + f(r.scaled), c.gold, 17) + rect(40, 228, r.scaled * 28, 14, c.gold)
      ) +
      mark(
        'reference',
        'b',
        text(238, 213, 'Offset  +' + f(p.b), c.mint, 17) +
          rect(40 + r.scaled * 28, 228, p.b * 28, 14, c.mint)
      ) +
      mark('output', 'output', bracket(h, 40, 254, 40 + r.output * 28, c.mint));
    return {
      title: 'Calibrating the sensor',
      body,
      height: 273,
      caption:
        'Follow the raw reading up to the line. The bar below separates the gain contribution from the fixed offset.'
    };
  }

  function poster(p, r, h) {
    if (p.base !== 2 || p.exponent < -3 || p.exponent > 4) return null;
    const { c, f, mark, text, rect, gradient } = h;
    // Area doubles at each level. The side length scales by its square root.
    const side = 42 * Math.sqrt(r.output);
    const body =
      mark('input', 'exponent', text(76, 29, 'Level  ' + f(p.exponent), c.cyan, 18)) +
      mark(
        'reference',
        'base',
        text(232, 29, '×' + f(p.base) + ' per level', c.ink, 17) +
          rect(34, 174, 42, 42, c.grid, outline(c.ink)) +
          text(55, 243, '1×', c.ink, 19)
      ) +
      mark(
        'output',
        'output',
        rect(204 - side / 2, 216 - side, side, side, gradient, outline(c.mint)) +
          text(204, 243, f(r.output) + '× area', c.mint, 20)
      ) +
      mark(
        'intermediate',
        'reciprocal',
        text(160, 276, 'At the opposite level  ' + f(r.reciprocal) + '×', c.gold, 16)
      );
    return {
      title: 'Poster area compared with one reference panel',
      body,
      height: 295,
      caption:
        'Compare the filled areas. The left square stays fixed while the right square changes with the level.'
    };
  }

  function junction(p, r, h) {
    if (p.a !== 1 || p.mode !== 'removable' || p.h <= 0 || p.h > 1) return null;
    const { c, f, line, text, circle, mark } = h;
    function probe(side, key, color, column) {
      const u = r[key + 'X'],
        v = r[key + 'Value'],
        x = 38 + 122 * u,
        y = 218 - 56 * v;
      return (
        mark(
          'input',
          'h ' + key + 'X',
          text(column, 26, side + ' x  ' + f(u), color, 17) + line(x, 170, x, y, color, 2, dash)
        ) +
        mark(
          'intermediate',
          key + 'Value',
          circle(x, y, 5, color) + text(column, 201, 'Signal  ' + f(v), color, 17)
        )
      );
    }
    const body =
      line(38, 170, 282, 170) +
      line(38, 162, 282, 50, c.ink, 2) +
      mark(
        'output',
        'leftLimit rightLimit output',
        line(24, 106, 296, 106, c.mint, 2, dash) +
          text(160, 239, 'Shared limit  ' + f(r.output), c.mint, 21)
      ) +
      probe('Left', 'left', c.cyan, 80) +
      probe('Right', 'right', c.gold, 240) +
      mark(
        'reference',
        'a functionAtPoint',
        circle(160, 106, 6, c.deep, outline(c.ink)) +
          text(160, 266, 'At x = ' + f(p.a) + ' the reading is missing', c.muted, 16)
      );
    return {
      title: 'Approaching a missing point',
      body,
      height: 285,
      caption:
        'As both probes move toward the open point, compare their readings with the dashed line.'
    };
  }

  function journey(p, r, h) {
    if (p.initial !== 2 || p.rate !== -1 || p.time < 0 || p.time > 6) return null;
    const { c, f, n, text, line, mark, path, rect, circle } = h;
    const x = t => n(48 + 40 * t),
      y = v => n(87 - 20 * v);
    const end = x(p.time),
      top = y(r.velocity),
      turn = x(2);
    const pos = Math.min(end, turn),
      neg = Math.max(end, turn);
    let bars = '';
    for (let i = 0; i < r.partitionCount; i++) {
      const t = i * r.step,
        v = p.initial + p.rate * t;
      bars += rect(
        x(t),
        Math.min(y(v), 87),
        r.step * 40,
        Math.abs(v) * 20,
        'none',
        `stroke="${c.muted}" stroke-opacity=".7"`
      );
    }
    const body =
      mark(
        'intermediate',
        'positiveArea',
        path(`M48 87V47L${pos} ${Math.min(top, 87)}V87Z`, 'none', 0, c.mint, 'fill-opacity=".5"') +
          text(78, 230, 'Out  ' + f(r.positiveArea) + ' m', c.mint, 16)
      ) +
      mark(
        'intermediate',
        'negativeArea signedNegativeArea',
        path(
          `M${turn} 87L${neg} ${Math.max(top, 87)}V87Z`,
          'none',
          0,
          c.orange,
          'fill-opacity=".5"'
        ) + text(238, 230, 'Back  ' + f(r.negativeArea) + ' m', c.orange, 16)
      ) +
      mark('intermediate', 'partitionCount leftSum', bars) +
      mark(
        'reference',
        'initial rate',
        line(48, 47, 288, 167, c.ink, 2) +
          line(48, 87, 288, 87, c.muted, 2) +
          [2, 0, -4].map(v => text(29, y(v) + 5, f(v), c.muted, 16)).join('') +
          [0, 2, 4, 6].map(t => text(x(t), 197, t + ' s', c.muted, 16)).join('')
      ) +
      mark(
        'input',
        'time',
        text(77, 26, 'Time  ' + f(p.time) + ' s', c.cyan, 17) + line(end, 41, end, 174, c.cyan, 2)
      ) +
      mark(
        'intermediate',
        'velocity finalVelocity',
        text(238, 26, f(r.velocity) + ' m/s', c.ink, 17) + circle(end, top, 5, c.cyan)
      ) +
      mark(
        'output',
        'output netDisplacement',
        text(78, 262, 'Net  ' + f(r.output) + ' m', c.ink, 17)
      ) +
      mark('output', 'distance', text(238, 262, 'Total  ' + f(r.distance) + ' m', c.ink, 17));
    return {
      title: 'Signed velocity area over time',
      body,
      height: 282,
      caption:
        'Subtract the backward area for net displacement. Add both areas for distance. The outlines show the left endpoint estimate.'
    };
  }

  return Object.freeze({
    'ratio-scale': recipe,
    'linear-model': tank,
    'exponential-change': resize,
    'function-composition': patio,
    'real-logarithm': exposure,
    derivative: motion,
    function: calibration,
    exponentiation: poster,
    limit: junction,
    'signed-accumulation': journey
  });
});
