/* Narrow story diagrams. Keep measurements on fixed scales during a drag. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasPhoneDiscovery = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function garden(p, r, { c, f, n, text, line, rect, path, mark }) {
    if (p.b !== 4 || p.a > 6) return null;
    const x = 124,
      y = 168,
      a = 13 * p.a,
      b = 13 * p.b;
    const corner = Math.min(9, a / 3);
    // The outward side of the third square is the diagonal rotated 90°.
    let body = mark(
      'input intermediate',
      'a aSquared',
      rect(
        x,
        y,
        a,
        a,
        c.cyan,
        `fill-opacity=".23" stroke="${c.cyan}" data-role="leg-square-a" data-area="${r.aSquared}"`
      ) + text(x + a + 18, y + Math.max(16, a / 2) + 5, 'a²', c.cyan, 17)
    );
    body += mark(
      'reference intermediate',
      'b bSquared',
      rect(
        x - b,
        y - b,
        b,
        b,
        c.violet,
        `fill-opacity=".23" stroke="${c.violet}" data-role="leg-square-b" data-area="${r.bSquared}"`
      ) + text(x - b / 2, y - b / 2 + 5, 'b²', c.violet, 17)
    );
    body += mark(
      'intermediate output',
      'cSquared',
      path(
        `M${n(x + a)} ${y}l${b} ${n(-a)}l${n(-a)} ${-b}l${-b} ${n(a)}Z`,
        c.gold,
        1.5,
        c.gold,
        `fill-opacity=".2" data-role="hypotenuse-square" data-area="${r.cSquared}"`
      ) + text(x + a + b + 16, y - a - 2, 'c²', c.gold, 17)
    );
    body += rect(
      x,
      y - b,
      a,
      b,
      'none',
      `stroke="${c.ink}" stroke-dasharray="4 4" stroke-opacity=".55" data-role="garden-rectangle"`
    );
    body += mark(
      'input',
      'a',
      line(x, y, x + a, y, c.cyan, 3, 'data-role="garden-width"') +
        text(55, 24, `a = ${f(p.a)} m`, c.cyan)
    );
    body += mark(
      'reference',
      'b',
      line(x, y, x, y - b, c.violet, 3, 'data-role="garden-length"') +
        path(`M${x} ${n(y - corner)}h${n(corner)}v${n(corner)}`, c.ink, 1.5) +
        text(160, 24, `b = ${f(p.b)} m`, c.violet)
    );
    body += mark(
      'output',
      'c output',
      line(x, y - b, x + a, y, c.gold, 3, 'data-role="garden-diagonal"') +
        text(263, 24, `c ${+f(r.output) === r.output ? '=' : '≈'} ${f(r.output)} m`, c.gold, 16)
    );
    const sum = +f(r.aSquared) + +f(r.bSquared);
    body +=
      mark('intermediate', 'aSquared', text(55, 276, `${f(r.aSquared)} m²`, c.cyan, 16)) +
      text(109, 276, '+', c.muted, 18) +
      mark('intermediate', 'bSquared', text(160, 276, `${f(r.bSquared)} m²`, c.violet, 16)) +
      text(211, 276, Math.abs(sum - +f(r.cSquared)) < 1e-9 ? '=' : '≈', c.muted, 18) +
      mark('intermediate output', 'cSquared', text(263, 276, `${f(r.cSquared)} m²`, c.gold, 16));
    return {
      title: 'A right triangle and its three squares',
      body,
      height: 294,
      caption:
        'The two smaller squares together cover the same area as the gold square on the diagonal.'
    };
  }

  function inspection(p, r, { c, f, text, rect, line, mark }) {
    const x = 16,
      w = 288;
    const track = y => rect(x, y, w, 18, c.grid);
    const left = (y, value, color) => text(x, y, value, color, 15, 'start');
    const right = (y, value, color) => text(x + w, y, value, color, 15, 'end');
    let body =
      track(35) +
      mark(
        'input',
        'prior',
        left(25, `Defective ${f(p.prior)}`, c.cyan) +
          right(25, `Good ${f(1 - p.prior)}`, c.ink) +
          rect(x, 35, w * p.prior, 18, c.cyan, 'data-role="defective-parts"')
      );
    body +=
      mark('reference', 'sensitivity', left(76, `${f(p.sensitivity)} flagged`, c.violet)) +
      mark('reference', 'falsePositive', right(76, `${f(p.falsePositive)} flagged`, c.orange));
    body +=
      line(16, 92, 304, 92) +
      track(126) +
      mark(
        'intermediate',
        'truePositive',
        left(117, `True flags ${f(r.truePositive)}`, c.violet) +
          rect(x, 126, w * r.truePositive, 18, c.violet, 'data-role="true-positive-bar"')
      ) +
      mark(
        'intermediate',
        'falseAlarm',
        right(117, `False flags ${f(r.falseAlarm)}`, c.orange) +
          rect(
            x + w * r.truePositive,
            126,
            w * r.falseAlarm,
            18,
            c.orange,
            'data-role="false-alarm-bar"'
          )
      ) +
      mark(
        'intermediate',
        'positiveRate',
        text(160, 166, `Flagged share of batch · ${f(r.positiveRate)}`, c.ink)
      );
    body +=
      line(16, 183, 304, 183) +
      track(222) +
      mark(
        'output',
        'posterior output',
        left(211, 'Defective among flags', c.ink) +
          text(304, 211, `${f(100 * r.posterior)}%`, c.gold, 20, 'end') +
          rect(x, 222, w * r.posterior, 18, c.gold, 'data-role="posterior-proportion"')
      );
    return {
      title: 'From the original batch to the flagged parts',
      body,
      height: 258,
      caption:
        'The first two bars use the whole batch. The gold bar zooms in on the flagged parts alone.'
    };
  }

  function pegs(p, r, { c, f, text, line, circle, rect, mark }) {
    if (p.operation !== 'intersection') return null;
    const x = u => 30 + u * 22;
    const row = (name, ids, y, color) =>
      text(21, y + 5, name, color, 17) +
      r.universeIDs
        .map(u => circle(x(u), y, ids.includes(u) ? 6.5 : 3.5, ids.includes(u) ? color : c.grid))
        .join('');
    let body = mark(
      'reference',
      'set:U universeSize',
      r.universeIDs.map(u => text(x(u), 58, u, c.ink)).join('')
    );
    body += mark(
      'input',
      'set:A maxSize',
      text(16, 25, `A · up to ${f(p.maxSize)} cm`, c.cyan, 15, 'start') +
        rect(x(0.5), 73, x(p.maxSize) - x(0.5), 28, c.cyan, 'fill-opacity=".16"') +
        line(x(p.maxSize), 69, x(p.maxSize), 105, c.cyan, 2)
    );
    body += mark(
      'reference',
      'set:B minSize',
      text(304, 25, `B · from ${f(p.minSize)} cm`, c.violet, 15, 'end') +
        rect(x(p.minSize), 113, x(12.5) - x(p.minSize), 28, c.violet, 'fill-opacity=".16"') +
        line(x(p.minSize), 109, x(p.minSize), 145, c.violet, 2)
    );
    body +=
      mark(
        'intermediate',
        'set:A countA',
        row('A', r.idsA, 87, c.cyan) + text(53, 210, `|A| = ${r.countA}`, c.cyan, 16)
      ) +
      mark(
        'intermediate',
        'set:B countB',
        row('B', r.idsB, 127, c.violet) + text(155, 210, `|B| = ${r.countB}`, c.violet, 16)
      ) +
      mark(
        'intermediate output',
        'set:R intersectionCount resultCount output',
        row('R', r.resultIDs, 167, c.gold) +
          text(264, 210, `|R| = ${r.resultCount}`, c.gold, 16) +
          text(
            160,
            243,
            `R = ${r.resultIDs.length ? '{' + r.resultIDs.join(', ') + '}' : '∅'}`,
            c.gold,
            18
          )
      );
    return {
      title: 'Which of the twelve pegs satisfy both rules?',
      body,
      height: 262,
      caption:
        'Each column is one peg height in centimetres. A gold dot in R means that both rows above it have a dot.'
    };
  }

  function walking(p, r, { c, f, text, line, path, circle, mark }) {
    const nodes = { A: [28, 94], B: [160, 28], C: [160, 160], D: [292, 94] };
    const edge = (a, b) => line(...nodes[a], ...nodes[b], c.muted, 2);
    const route = keys => 'M' + keys.map(key => nodes[key]).join('L');
    let body = mark(
      'reference',
      'directDistance',
      edge('A', 'B') +
        edge('B', 'D') +
        edge('A', 'C') +
        edge('C', 'D') +
        text(82, 49, '3') +
        text(238, 49, '7') +
        text(82, 148, '6') +
        text(238, 148, '2')
    );
    body += mark(
      'input intermediate',
      'bridge',
      line(...nodes.B, ...nodes.C, c.cyan, 5, 'data-role="variable-bridge"') +
        text(174, 99, `b = ${f(p.bridge)}`, c.cyan, 16, 'start')
    );
    body += mark(
      'output',
      'route tied tieCount shortestDistance output',
      path(
        route(r.bridgeDistance < r.directDistance ? ['A', 'B', 'C', 'D'] : ['A', 'C', 'D']),
        c.gold,
        3,
        'none',
        'data-role="shortest-route"'
      ) +
        path(
          route(['A', 'B', 'C', 'D']),
          c.gold,
          3,
          'none',
          `data-role="tied-route" stroke-dasharray="5 4" opacity="${r.tied ? 1 : 0}"`
        )
    );
    for (const [key, [x, y]] of Object.entries(nodes)) {
      body +=
        circle(x, y, 15, c.deep, `stroke="${c.ink}" stroke-width="1.5"`) +
        text(x, y + 5, key, c.ink, 16);
    }
    const candidate = (y, label, time) => {
      const color = time === r.output ? c.gold : c.muted;
      return (
        text(16, y, label, color, 15, 'start') +
        line(117, y - 5, 117 + 5 * time, y - 5, color, 6) +
        text(304, y, `${f(time)} min`, color, 15, 'end')
      );
    };
    body +=
      mark('reference', '', candidate(205, 'A–B–D', 10)) +
      mark('intermediate', 'directDistance', candidate(231, 'A–C–D', r.directDistance)) +
      mark('intermediate', 'bridgeDistance', candidate(257, 'A–B–C–D', r.bridgeDistance)) +
      mark(
        'output',
        'output shortestDistance tieCount',
        text(
          160,
          293,
          `${r.tied ? 'Two routes tie at' : 'Shortest walk'} ${f(r.output)} min`,
          c.gold,
          19
        )
      );
    return {
      title: 'Compare walking times from A to D',
      body,
      height: 312,
      caption:
        'Read each edge in minutes. Gold marks the fastest route, including both paths when they tie.'
    };
  }

  function scan(p, r, { c, f, text, rect, mark }, options) {
    const limit = r.doubledCount * (options?.controlBounds?.costPerItem?.max || 4);
    if (p.itemCount !== 12 || r.doubledTime > limit) return null;
    const tiles = (count, y, color) =>
      Array.from({ length: count }, (_, i) =>
        rect(
          18 + (i % 12) * 24,
          y + 16 * Math.floor(i / 12),
          20,
          12,
          color,
          'rx="2" fill-opacity=".7" data-role="work-tile"'
        )
      ).join('');
    const bar = (y, time, color, role) =>
      rect(16, y, 288, 13, c.grid) +
      rect(16, y, (288 * time) / limit, 13, color, `data-role="${role}" data-time="${time}"`);
    let body = mark(
      'input',
      'costPerItem',
      text(160, 27, `${f(p.costPerItem)} ms per record`, c.cyan, 18)
    );
    body +=
      mark(
        'reference',
        'itemCount operationCount',
        text(16, 63, `${r.operationCount} records`, c.ink, 16, 'start') +
          tiles(r.operationCount, 74, c.mint)
      ) +
      mark(
        'intermediate output',
        'totalTime output',
        text(304, 63, `${f(r.totalTime)} ms`, c.mint, 18, 'end') +
          bar(96, r.totalTime, c.mint, 'scan-time-bar')
      );
    body +=
      mark(
        'intermediate',
        'doubledCount',
        text(16, 148, `${r.doubledCount} records`, c.ink, 16, 'start') +
          tiles(r.doubledCount, 159, c.violet)
      ) +
      mark(
        'output',
        'doubledTime',
        text(304, 148, `${f(r.doubledTime)} ms`, c.violet, 18, 'end') +
          bar(197, r.doubledTime, c.violet, 'double-time-bar')
      );
    body +=
      text(16, 233, '0 ms', c.muted, 14, 'start') +
      text(160, 233, 'Scan time', c.muted, 14) +
      text(304, 233, `${limit} ms`, c.muted, 14, 'end');
    return {
      title: 'How long does a full scan take?',
      body,
      height: 249,
      caption:
        'Each tile represents one check. Both time bars use the same scale, so doubling the records doubles the length.'
    };
  }

  function tray(p, r, { c, f, text, rect, line, circle, mark, gradient }) {
    const x = k => 54 + k * 39;
    // Keep percentage readouts in a row. A nearly empty bar still has a label.
    const percent = value =>
      value > 0 && value < 0.001
        ? '<0.1'
        : value < 1 && value > 0.999
          ? '>99.9'
          : Number((value * 100).toFixed(1));
    let body =
      mark('input', 'chance', text(16, 25, `Chance p = ${f(p.chance)}`, c.cyan, 16, 'start')) +
      mark('reference', 'trials', text(304, 25, `${r.trials} seeds`, c.ink, 16, 'end'));
    for (const tick of [0, 0.5, 1]) {
      const y = 170 - tick * 117;
      body += line(35, y, 307, y) + text(29, y + 5, tick * 100, c.muted, 14, 'end');
    }
    body += text(19, 201, 'k', c.ink, 16) + text(19, 226, '%', c.muted);
    r.distribution.forEach((value, k) => {
      body +=
        mark('reference', 'trials', text(x(k), 201, k, c.ink, 16)) +
        mark(
          'intermediate',
          'distribution chance',
          rect(
            x(k) - 13,
            170 - 117 * value,
            26,
            117 * value,
            gradient,
            `data-role="probability-bar" data-successes="${k}" data-probability="${value}"`
          ) + text(x(k), 226, percent(value), c.muted, 14)
        );
    });
    body += mark(
      'output',
      'expected output',
      line(
        x(r.output),
        44,
        x(r.output),
        170,
        c.gold,
        2.5,
        'stroke-dasharray="5 4" data-role="expectation-marker"'
      ) +
        circle(x(r.output), 44, 4, c.gold) +
        text(
          160,
          263,
          `Mean · ${f(r.output)} ${r.output === 1 ? 'seedling' : 'seedlings'}`,
          c.gold,
          18
        )
    );
    return {
      title: 'Possible seedling totals',
      body,
      height: 282,
      caption:
        'Each bar gives the chance of k seedlings as a percentage. The gold line marks the average over many trays.'
    };
  }

  function fence(p, r, { c, f, text, rect, line, path, circle, mark }) {
    if (p.perimeter !== 20) return null;
    const w = p.width * 11,
      h = r.otherSide * 11,
      bottom = 157;
    const gx = width => 168 + width * 13,
      gy = area => bottom - area * 4;
    let body =
      mark('reference', 'perimeter', text(76, 25, `${f(p.perimeter)} m of fence`, c.ink, 16)) +
      mark(
        'intermediate output',
        'area output',
        rect(
          30,
          bottom - h,
          w,
          h,
          c.gold,
          `fill-opacity=".25" stroke="${c.gold}" data-role="garden-area"`
        )
      );
    body +=
      mark(
        'input',
        'width',
        line(30, bottom + 8, 30 + w, bottom + 8, c.cyan, 3, 'data-role="garden-width"') +
          text(76, 193, `Width ${f(p.width)} m`, c.cyan)
      ) +
      mark(
        'intermediate',
        'otherSide',
        line(22, bottom - h, 22, bottom, c.violet, 3, 'data-role="garden-other-side"') +
          text(76, 217, `Length ${f(r.otherSide)} m`, c.violet)
      );
    // A quadratic Bézier with the control point at twice the peak height.
    body += mark(
      'reference',
      'perimeter function:area',
      text(233, 25, 'Area (m²)', c.ink, 16) +
        line(168, 57, 298, 57) +
        line(168, bottom, 298, bottom) +
        path(
          `M168 ${bottom}Q233 ${gy(2 * r.maxArea)} 298 ${bottom}`,
          c.violet,
          2,
          'none',
          'data-role="area-parabola"'
        ) +
        [0, 5, 10].map(tick => text(gx(tick), 180, tick, c.muted, 14)).join('') +
        text(233, 207, 'Width (m)', c.muted)
    );
    body +=
      mark(
        'reference intermediate',
        'optimumWidth maxArea',
        circle(gx(r.optimumWidth), gy(r.maxArea), 8, c.mint, 'data-role="optimal-area"') +
          text(237, 259, `Max ${f(r.maxArea)} m²`, c.mint, 17)
      ) +
      mark(
        'input',
        'width',
        line(gx(p.width), bottom, gx(p.width), gy(r.area), c.cyan, 2, 'stroke-dasharray="4 4"')
      ) +
      mark(
        'intermediate output',
        'area output width',
        circle(gx(p.width), gy(r.area), 5, c.gold, `stroke="${c.deep}" data-role="current-area"`) +
          text(80, 259, `Area ${f(r.area)} m²`, c.gold, 17)
      );
    return {
      title: 'How wide should the garden be?',
      body,
      height: 278,
      caption:
        'The gold point tracks the rectangle’s area. It reaches the green peak when the garden is a square.'
    };
  }

  return Object.freeze({
    'pythagorean-theorem': garden,
    'bayes-theorem': inspection,
    set: pegs,
    'graph-theory': walking,
    'computational-complexity': scan,
    probability: tray,
    'quadratic-optimization': fence
  });
});
