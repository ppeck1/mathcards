/* Pure representations of declared games. The common host owns state and time. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasStrategyVisuals = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const C = {
    bg: '#101e2b',
    panel: '#192d3b',
    grid: '#345260',
    ink: '#eef8f3',
    muted: '#a5bec8',
    a: '#77d8e8',
    b: '#f5cf78',
    mint: '#c6f276',
    violet: '#baa5ff'
  };
  const esc = v =>
    String(v ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const n = v => (Number.isFinite(v) ? Number(v.toFixed(5)) : 0);
  const f = v => (Number.isFinite(v) ? String(Number(v.toFixed(3))) : 'Unavailable');
  const pct = v => (Number.isFinite(v) ? Number((100 * v).toFixed(1)) + '%' : 'Unavailable');
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'start') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${esc(value)}</text>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" fill="${color}" ${extra}/>`;
  const line = (x, y, u, v, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(u)}" y2="${n(v)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const dot = (x, y, r, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${color}" ${extra}/>`;
  const input = new Set([
    'p',
    'q',
    'left',
    'right',
    'rounds',
    'discount',
    'mistakeAt',
    'strategyA',
    'strategyB'
  ]);
  function q(key, value, body) {
    const role = input.has(key)
      ? 'input'
      : ['output', 'discountedB'].includes(key)
        ? 'output'
        : key === 'baselineOutput'
          ? 'reference'
          : 'intermediate';
    return `<g class="story-cue" data-story-part="${role}" data-quantity="${esc(key)}" data-value="${esc(value)}">${body}</g>`;
  }
  function bar(x, y, w, label, value, max, color, key) {
    return q(
      key,
      value,
      text(x, y, label, C.ink, 14) +
        text(x + w, y, f(value), color, 16, 'end') +
        rect(x, y + 9, w, 9, C.grid, 'rx="4"') +
        rect(x, y + 9, (w * value) / max, 9, color, 'rx="4"')
    );
  }
  const strategyName = value =>
    ({
      cooperate: 'Always cooperate',
      defect: 'Always defect',
      'tit-for-tat': 'Tit for tat',
      'grim-trigger': 'Grim: opponent trigger'
    })[value] || value;
  function pin(x, y, w, max, baseline) {
    return baseline?.valid
      ? q(
          'baselineOutput',
          baseline.output,
          line(
            x + (w * baseline.output) / max,
            y - 4,
            x + (w * baseline.output) / max,
            y + 22,
            C.ink,
            2,
            'stroke-dasharray="3 2"'
          )
        )
      : '';
  }
  function mixedGeometry(p, r, compact, baseline) {
    const w = compact ? 360 : 760,
      h = compact ? 910 : 610,
      x = compact ? 35 : 55,
      y = 185,
      gw = compact ? 290 : 330,
      gh = 220;
    let body =
      text(24, 30, 'MIX THE CHOICE.', C.mint, 16) +
      q('output', r.output, text(24, 69, 'A expected score ≈ ' + f(r.output), C.ink, 23));
    body += q(
      'output',
      r.output,
      rect(25, 83, compact ? 310 : 360, 9, C.grid, 'rx="4"') +
        rect(25, 83, ((compact ? 310 : 360) * r.output) / 4, 9, C.a, 'rx="4"')
    );
    if (baseline?.valid) body += pin(25, 83, compact ? 310 : 360, 4, baseline);
    const ix = compact ? 25 : 445,
      iy = compact ? 130 : 125;
    body += q('p', p.p, text(ix, iy, 'A chooses Left: ' + pct(p.p), C.a, 16));
    body += q('q', p.q, text(ix, iy + 27, 'B chooses Left: ' + pct(p.q), C.b, 16));
    body += text(x, y - 13, 'A Left above · B Left to the left', C.muted, 13);
    const cw = gw * p.q,
      rh = gh * p.p;
    body += q('wLL', r.wLL, rect(x, y, cw, rh, C.panel));
    body += q('wLR', r.wLR, rect(x + cw, y, gw - cw, rh, C.a));
    body += q('wRL', r.wRL, rect(x, y + rh, cw, gh - rh, C.b));
    body += q('wRR', r.wRR, rect(x + cw, y + rh, gw - cw, gh - rh, C.panel));
    body += q('q', p.q, line(x + cw, y, x + cw, y + gh, C.ink, 2));
    body += q('p', p.p, line(x, y + rh, x + gw, y + rh, C.ink, 2));
    body += `<rect x="${x}" y="${y}" width="${gw}" height="${gh}" fill="none" stroke="${C.muted}"/>`;
    body += text(x, y + gh + 25, 'Area = probability of that pair of choices.', C.muted, 13);
    const rows = [
      ['Left / Left', 'wLL', 0, 0, C.muted],
      ['Left / Right', 'wLR', p.left, r.cLR, C.a],
      ['Right / Left', 'wRL', p.right, r.cRL, C.b],
      ['Right / Right', 'wRR', 0, 0, C.muted]
    ];
    for (let i = 0; i < 4; i++) {
      const yy = compact ? 467 + i * 28 : 472 + i * 28;
      const [label, key, reward, contribution, color] = rows[i];
      body +=
        text(25, yy, label, color, 14) +
        q(key, r[key], text(198, yy, pct(r[key]), color, 14, 'end'));
      body +=
        i === 1
          ? q('left', p.left, text(246, yy, '× ' + f(reward), color, 14, 'end'))
          : i === 2
            ? q('right', p.right, text(246, yy, '× ' + f(reward), color, 14, 'end'))
            : text(246, yy, '× 0', color, 14, 'end');
      body +=
        i === 1
          ? q('cLR', r.cLR, text(335, yy, '≈ ' + f(contribution), color, 14, 'end'))
          : i === 2
            ? q('cRL', r.cRL, text(335, yy, '≈ ' + f(contribution), color, 14, 'end'))
            : text(335, yy, '= 0', color, 14, 'end');
    }
    const sx = compact ? 25 : 445,
      sy = compact ? 600 : 225,
      sw = compact ? 310 : 275;
    body += text(sx, sy, 'The equilibrium mix', C.ink, 19);
    body += q(
      'equilibriumP',
      r.equilibriumP,
      text(sx, sy + 30, 'A Left: ' + pct(r.equilibriumP), C.a, 16)
    );
    body += q(
      'equilibriumQ',
      r.equilibriumQ,
      text(sx, sy + 58, 'B Left: ' + pct(r.equilibriumQ), C.b, 16)
    );
    body += q(
      'gameValue',
      r.gameValue,
      text(sx, sy + 86, 'Game value: ' + f(r.gameValue) + ' points', C.mint, 16)
    );
    body += bar(sx, sy + 136, sw, 'A gain from a best response', r.regretA, 4, C.a, 'regretA');
    body += bar(sx, sy + 186, sw, 'B gain from a best response', r.regretB, 4, C.b, 'regretB');
    body += bar(
      sx,
      sy + 236,
      sw,
      'A guaranteed worst-case score',
      r.worstCase,
      4,
      C.mint,
      'worstCase'
    );
    if (baseline?.valid)
      body += text(sx, h - 43, 'Pinned A score: ' + f(baseline.output), C.muted, 13);
    body += text(24, h - 22, 'Scores are points; areas are probabilities.', C.muted, 13);
    return { w, h, body };
  }
  function mixedGraph(p, r, compact, baseline) {
    const w = compact ? 360 : 760,
      h = compact ? 740 : 620,
      l = 55,
      right = w - 30,
      top = 185,
      bottom = compact ? 390 : 365,
      px = v => l + (right - l) * v,
      py = v => bottom - ((bottom - top) * v) / 4;
    let body = text(24, 30, 'MAKE BOTH CHOICES EQUALLY GOOD.', C.mint, compact ? 14 : 18);
    body += q('p', p.p, text(24, 65, 'Current A Left mix: ' + pct(p.p), C.a, 16));
    body += q('q', p.q, text(24, 93, 'Current B Left mix: ' + pct(p.q), C.b, 16));
    body +=
      q('left', p.left, text(24, 121, 'Left reward ' + f(p.left), C.muted, 14)) +
      q('right', p.right, text(w - 24, 121, 'Right reward ' + f(p.right), C.muted, 14, 'end'));
    body += text(24, 153, 'A points against B’s possible mixes', C.ink, 16);
    for (const v of [0, 2, 4])
      body += line(l, py(v), right, py(v)) + text(l - 10, py(v) + 5, v, C.muted, 13, 'end');
    for (const v of [0, 0.5, 1]) body += text(px(v), bottom + 25, pct(v), C.muted, 13, 'middle');
    body += text((l + right) / 2, bottom + 50, 'B Left probability q', C.b, 14, 'middle');
    body +=
      line(px(0), py(p.left), px(1), py(0), C.mint, 3) +
      line(px(0), py(0), px(1), py(p.right), C.violet, 3);
    body += line(
      px(0),
      py(p.p * p.left),
      px(1),
      py((1 - p.p) * p.right),
      C.a,
      2,
      'stroke-dasharray="7 4"'
    );
    body += q(
      'equilibriumQ',
      r.equilibriumQ,
      line(
        px(r.equilibriumQ),
        top,
        px(r.equilibriumQ),
        bottom,
        C.muted,
        1,
        'stroke-dasharray="3 4"'
      )
    );
    body += q('gameValue', r.gameValue, dot(px(r.equilibriumQ), py(r.gameValue), 6, C.ink));
    body +=
      q('aLeft', r.aLeft, dot(px(p.q), py(r.aLeft), 5, C.mint)) +
      q('aRight', r.aRight, dot(px(p.q), py(r.aRight), 5, C.violet));
    body += q(
      'output',
      r.output,
      dot(px(p.q), py(r.output), 9, 'none', `stroke="${C.a}" stroke-width="2"`)
    );
    if (baseline?.valid)
      body += q(
        'baselineOutput',
        baseline.output,
        dot(
          px(baseline.parameters.q),
          py(baseline.output),
          6,
          'none',
          `stroke="${C.ink}" stroke-width="2"`
        )
      );
    const ly = bottom + 87;
    body += line(25, ly - 5, 42, ly - 5, C.mint, 3) + text(50, ly, 'A always Left', C.ink, 14);
    body +=
      line(compact ? 183 : 250, ly - 5, compact ? 200 : 267, ly - 5, C.violet, 3) +
      text(compact ? 208 : 275, ly, 'A always Right', C.ink, 14);
    body +=
      line(25, ly + 24, 42, ly + 24, C.a, 2, 'stroke-dasharray="4 3"') +
      text(50, ly + 29, 'A current mix', C.a, 14);
    if (baseline?.valid) body += text(25, ly + 54, 'White marker: pinned setup', C.muted, 13);
    const sy = ly + 76;
    body += q(
      'equilibriumP',
      r.equilibriumP,
      text(25, sy, 'Equilibrium A Left: ' + pct(r.equilibriumP), C.a, 15)
    );
    body += q(
      'equilibriumQ',
      r.equilibriumQ,
      text(25, sy + 27, 'Equilibrium B Left: ' + pct(r.equilibriumQ), C.b, 15)
    );
    body += q(
      'gameValue',
      r.gameValue,
      text(25, sy + 54, 'Value: ' + f(r.gameValue) + ' points', C.mint, 15)
    );
    body += bar(
      compact ? 25 : 420,
      compact ? sy + 98 : ly + 76,
      compact ? 310 : 300,
      'A best-response gain',
      r.regretA,
      4,
      C.a,
      'regretA'
    );
    body += bar(
      compact ? 25 : 420,
      compact ? sy + 148 : ly + 126,
      compact ? 310 : 300,
      'B best-response gain',
      r.regretB,
      4,
      C.b,
      'regretB'
    );
    return { w, h, body };
  }
  function repeatedHeader(p, r, compact) {
    const w = compact ? 360 : 760;
    return (
      text(24, 30, 'A MOVE LEAVES A MEMORY.', C.mint, compact ? 17 : 21) +
      q('output', r.output, text(24, 72, 'A ≈ ' + f(r.output), C.a, 24)) +
      q('discountedB', r.discountedB, text(w - 24, 72, 'B ≈ ' + f(r.discountedB), C.b, 24, 'end')) +
      text(24, 98, 'Discounted cumulative points', C.muted, 14) +
      q('strategyA', p.strategyA, text(24, 132, 'A · ' + strategyName(p.strategyA), C.a, 15)) +
      q('strategyB', p.strategyB, text(24, 158, 'B · ' + strategyName(p.strategyB), C.b, 15)) +
      q('rounds', p.rounds, text(24, 187, 'Observed rounds: ' + p.rounds, C.ink, 15)) +
      q('discount', p.discount, text(w - 24, 187, 'δ = ' + f(p.discount), C.mint, 15, 'end'))
    );
  }
  function repeatedGeometry(p, r, compact, baseline) {
    const w = compact ? 360 : 760,
      h = compact ? 785 : 590,
      x = compact ? 49 : 55,
      gw = compact ? 284 : 350,
      dx = gw / 23,
      ay = 250,
      by = 291;
    let body = repeatedHeader(p, r, compact);
    body += q(
      'mistakeAt',
      p.mistakeAt,
      text(24, 214, p.mistakeAt ? 'One A flip: round ' + p.mistakeAt : 'A flip: off', C.muted, 14)
    );
    body += text(24, ay + 5, 'A', C.a, 16) + text(24, by + 5, 'B', C.b, 16);
    for (let i = 1; i <= 24; i++)
      body += dot(x + (i - 1) * dx, ay, 4, C.grid) + dot(x + (i - 1) * dx, by, 4, C.grid);
    for (const row of r.history) {
      const xx = x + (row.round - 1) * dx;
      body +=
        `<g><title>${esc('Round ' + row.round + ': A ' + row.actionA + ', B ' + row.actionB)}</title>` +
        dot(xx, ay, 5, row.actionA === 'C' ? C.mint : C.violet) +
        dot(xx, by, 5, row.actionB === 'C' ? C.mint : C.violet) +
        '</g>';
      if (row.mistake)
        body += q(
          'mistakeAt',
          p.mistakeAt,
          line(xx, ay - 15, xx, by + 12, C.b, 1, 'stroke-dasharray="3 3"')
        );
    }
    for (const i of [1, 6, 12, 18, 24])
      body += text(x + (i - 1) * dx, by + 28, i, C.muted, 13, 'middle');
    const lastX = x + (p.rounds - 1) * dx;
    body += q(
      'rounds',
      p.rounds,
      dot(lastX, ay, 9, 'none', `stroke="${C.a}" stroke-width="1.5"`) +
        dot(lastX, by, 9, 'none', `stroke="${C.b}" stroke-width="1.5"`)
    );
    body +=
      dot(30, by + 57, 5, C.mint) +
      text(43, by + 62, 'Cooperate', C.ink, 14) +
      dot(190, by + 57, 5, C.violet) +
      text(203, by + 62, 'Defect', C.ink, 14);
    const cx = compact ? 25 : 445,
      cy = compact ? 400 : 245,
      cw = compact ? 310 : 275;
    body += text(
      cx,
      cy,
      'Round ' + p.rounds + ' · A ' + r.lastActionA + ' / B ' + r.lastActionB,
      C.ink,
      18
    );
    body += bar(cx, cy + 38, cw, 'A payoff this round', r.lastPayoffA, 5, C.a, 'lastPayoffA');
    body += bar(cx, cy + 87, cw, 'B payoff this round', r.lastPayoffB, 5, C.b, 'lastPayoffB');
    body += q(
      'lastWeight',
      r.lastWeight,
      text(cx, cy + 142, 'Weight δ^(N−1) ≈ ' + f(r.lastWeight), C.mint, 16) +
        rect(cx, cy + 154, cw, 9, C.grid, 'rx="4"') +
        rect(cx, cy + 154, cw * r.lastWeight, 9, C.mint, 'rx="4"')
    );
    body += bar(
      cx,
      cy + 198,
      cw,
      'A weighted contribution',
      r.lastWeightedA,
      5,
      C.a,
      'lastWeightedA'
    );
    body += bar(
      cx,
      cy + 247,
      cw,
      'B weighted contribution',
      r.lastWeightedB,
      5,
      C.b,
      'lastWeightedB'
    );
    const sx = 25,
      sy = compact ? 735 : 411,
      sw = compact ? 310 : 350;
    if (!compact) {
      body += bar(sx, sy, sw, 'A discounted total · scale 0–80', r.output, 80, C.a, 'output');
      body += bar(
        sx,
        sy + 60,
        sw,
        'B discounted total · scale 0–80',
        r.discountedB,
        80,
        C.b,
        'discountedB'
      );
      if (baseline?.valid) body += pin(sx, sy + 9, sw, 80, baseline);
      if (baseline?.valid)
        body += text(sx, h - 43, 'Pinned A total: ' + f(baseline.output), C.muted, 13);
    } else if (baseline?.valid)
      body += q(
        'baselineOutput',
        baseline.output,
        text(25, sy, 'Pinned A total: ' + f(baseline.output), C.muted, 14)
      );
    body += text(24, h - 20, 'Strategies respond to earlier actual moves.', C.muted, 13);
    return { w, h, body };
  }
  function repeatedGraph(p, r, compact, baseline) {
    const w = compact ? 360 : 760,
      h = compact ? 650 : 630,
      l = 55,
      right = w - 30,
      top = 245,
      bottom = compact ? 440 : 440,
      px = t => l + ((right - l) * (t - 1)) / 23,
      py = v => bottom - ((bottom - top) * v) / 80;
    let body = repeatedHeader(p, r, compact);
    body += q(
      'mistakeAt',
      p.mistakeAt,
      text(24, 214, p.mistakeAt ? 'One A flip: round ' + p.mistakeAt : 'A flip: off', C.muted, 14)
    );
    for (const v of [0, 40, 80])
      body += line(l, py(v), right, py(v)) + text(l - 10, py(v) + 5, v, C.muted, 13, 'end');
    for (const v of [1, 6, 12, 18, 24]) body += text(px(v), bottom + 26, v, C.muted, 13, 'middle');
    body += text(
      (l + right) / 2,
      bottom + 52,
      'Observed round · future moves stay hidden',
      C.muted,
      13,
      'middle'
    );
    for (const [key, color, dash] of [
      ['totalA', C.a, ''],
      ['totalB', C.b, 'stroke-dasharray="6 4"']
    ]) {
      const points = r.history.map(row => `${n(px(row.round))},${n(py(row[key]))}`).join(' ');
      body += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" ${dash}/>`;
    }
    body += q('output', r.output, dot(px(p.rounds), py(r.output), 6, C.a));
    body += q(
      'discountedB',
      r.discountedB,
      dot(px(p.rounds), py(r.discountedB), 9, 'none', `stroke="${C.b}" stroke-width="2"`)
    );
    if (baseline?.valid)
      body += q(
        'baselineOutput',
        baseline.output,
        dot(
          px(baseline.parameters.rounds),
          py(baseline.output),
          6,
          'none',
          `stroke="${C.ink}" stroke-width="2"`
        )
      );
    body +=
      text(25, 535, 'A total ' + f(r.output), C.a, 16) +
      text(w - 25, 535, 'B total ' + f(r.discountedB), C.b, 16, 'end');
    body += q(
      'lastWeight',
      r.lastWeight,
      text(25, 566, 'Current round weight: ' + f(r.lastWeight), C.mint, 15)
    );
    if (baseline?.valid)
      body += text(
        25,
        595,
        'Pin: A ' + f(baseline.output) + ' at round ' + baseline.parameters.rounds,
        C.muted,
        14
      );
    return { w, h, body };
  }
  function dataTable(id, r) {
    if (id === 'mixed-strategies')
      return (
        '<details class="strategy-data" data-preserve-open><summary>Read the expected-score calculation</summary><div class="table-wrap"><table><caption>Independent choices; A scores points and B receives their negative.</caption><thead><tr><th>A / B choice</th><th>Probability</th><th>A reward</th><th>A contribution</th></tr></thead><tbody>' +
        [
          ['Left / Left', r.wLL, 0, 0],
          ['Left / Right', r.wLR, r.parameters.left, r.cLR],
          ['Right / Left', r.wRL, r.parameters.right, r.cRL],
          ['Right / Right', r.wRR, 0, 0]
        ]
          .map(
            row =>
              '<tr><th scope="row">' +
              row[0] +
              '</th>' +
              row
                .slice(1)
                .map(v => '<td>' + f(v) + '</td>')
                .join('') +
              '</tr>'
          )
          .join('') +
        '</tbody></table></div></details>'
      );
    return (
      '<details class="strategy-data" data-preserve-open><summary>Read the revealed rounds</summary><div class="table-wrap"><table><caption>Both choices use earlier history; weight multiplies this round’s payoff.</caption><thead><tr><th>Round</th><th>A</th><th>B</th><th>A payoff</th><th>B payoff</th><th>Weight</th><th>A total</th><th>B total</th></tr></thead><tbody>' +
      r.history
        .map(
          row =>
            '<tr><th scope="row">' +
            row.round +
            '</th><td>' +
            esc(row.actionA) +
            '</td><td>' +
            esc(row.actionB) +
            '</td>' +
            [row.payoffA, row.payoffB, row.weight, row.totalA, row.totalB]
              .map(v => '<td>' + f(v) + '</td>')
              .join('') +
            '</tr>'
        )
        .join('') +
      '</tbody></table></div></details>'
    );
  }
  function render(id, p, r, options = {}) {
    if (!['mixed-strategies', 'repeated-games'].includes(id))
      throw new RangeError('Unknown strategy visual.');
    if (!r?.valid)
      return '<div class="visual-fallback">Choose inputs within this game’s declared ranges.</div>';
    const compact = !!options.compact,
      graph = options.view === 'graph',
      baseline = options.baselineResult,
      s =
        id === 'mixed-strategies'
          ? graph
            ? mixedGraph(p, r, compact, baseline)
            : mixedGeometry(p, r, compact, baseline)
          : graph
            ? repeatedGraph(p, r, compact, baseline)
            : repeatedGeometry(p, r, compact, baseline);
    const scope =
      'strategy-' +
      Array.from(String(options.id || id))
        .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
        .join('') +
      '-' +
      (graph ? 'graph' : 'geometry');
    const title =
      id === 'mixed-strategies'
        ? graph
          ? 'Expected score and indifference curves'
          : 'Independent choice probabilities as areas'
        : graph
          ? 'Discounted scores over revealed rounds'
          : 'Actions, memory and weighted round payoffs';
    return `<div class="strategy-scene"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.w} ${s.h}" role="img" aria-labelledby="${scope}-title ${scope}-desc"><title id="${scope}-title">${title}</title><desc id="${scope}-desc">${esc(id === 'mixed-strategies' ? 'A expected score is ' + f(r.output) + ' points. Areas show probabilities, not scores.' : 'A discounted total is ' + f(r.output) + ' points over ' + p.rounds + ' revealed rounds. The two histories use simultaneous decisions.')}</desc>${rect(0, 0, s.w, s.h, C.bg, 'rx="16"')}<g font-family="system-ui,sans-serif">${s.body}</g></svg>${dataTable(id, r)}</div>`;
  }
  return Object.freeze({ render });
});
