/* Original, pure SVG layer for the duel model. The shared host owns time. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasDuelVisuals = api;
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
  const pct = v => (Number.isFinite(v) ? Number((100 * v).toFixed(1)) + '%' : 'Unavailable');
  const f = v => (Number.isFinite(v) ? String(Number(v.toFixed(3))) : 'Unavailable');
  const text = (x, y, value, color = C.ink, size = 16, anchor = 'start', extra = '') =>
    `<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}" ${extra}>${esc(value)}</text>`;
  const rect = (x, y, w, h, color, extra = '') =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" fill="${color}" ${extra}/>`;
  const line = (x, y, u, v, color = C.grid, width = 2, extra = '') =>
    `<line x1="${n(x)}" y1="${n(y)}" x2="${n(u)}" y2="${n(v)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const circle = (x, y, r, color, extra = '') =>
    `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${color}" ${extra}/>`;
  const q = (key, value, body) => {
    const role = ['rA', 'rB', 'start', 'cursor', 'seed', 'turn'].includes(key)
      ? 'input'
      : ['output', 'aWin', 'bWin'].includes(key)
        ? 'output'
        : key === 'baselineOutput'
          ? 'reference'
          : 'intermediate';
    return `<g class="story-cue" data-story-part="${role}" data-quantity="${esc(key)}" data-value="${esc(value)}">${body}</g>`;
  };
  const scope = value =>
    'duel-' +
    Array.from(String(value || 'scene'))
      .map(c => (/[A-Za-z0-9-]/.test(c) ? c : '_' + c.codePointAt(0).toString(16) + '_'))
      .join('');
  const player = id => (id === 'a' ? 'A' : 'B');
  function ring(x, y, value, color) {
    const radius = 21,
      circumference = 2 * Math.PI * radius;
    return (
      circle(x, y, radius, 'none', `stroke="${C.grid}" stroke-width="6"`) +
      circle(
        x,
        y,
        radius,
        'none',
        `stroke="${color}" stroke-width="6" stroke-dasharray="${n(value * circumference)} ${n((1 - value) * circumference)}" transform="rotate(-90 ${x} ${y})"`
      )
    );
  }
  function avatar(x, y, color, spent = false, faceLeft = false) {
    return `<g class="duel-player" transform="translate(${n(x)} ${n(y)})"><g transform="scale(${faceLeft ? -1 : 1} 1)">${circle(0, -31, 8, color)}${rect(-9, -20, 18, 21, color, 'rx="6"')}${line(-4, 0, -8, 12, color, 4)}${line(4, 0, 8, 12, color, 4)}${line(6, -14, 18, -6, color, 4)}${spent ? '' : rect(14, -12, 12, 10, C.mint, 'rx="3" stroke="#183627" stroke-width="1"')}${circle(18, -9, 1.2, C.grid)}${spent ? '' : circle(23, -6, 1, C.grid)}</g></g>`;
  }
  function chanceTiles(p, r, w, top) {
    const xA = w * 0.25,
      xB = w * 0.75;
    return (
      q(
        'pA',
        r.pA,
        ring(xA, top, r.pA, C.a) + text(xA, top + 44, 'A throws: ' + pct(r.pA), C.a, 15, 'middle')
      ) +
      q(
        'pB',
        r.pB,
        ring(xB, top, r.pB, C.b) + text(xB, top + 44, 'B throws: ' + pct(r.pB), C.b, 15, 'middle')
      ) +
      q('rA', p.rA, text(xA, top + 66, 'Half-hit range ' + f(p.rA), C.muted, 13, 'middle')) +
      q('rB', p.rB, text(xB, top + 66, 'Half-hit range ' + f(p.rB), C.muted, 13, 'middle'))
    );
  }
  function payoffBar(x, y, w, label, value, color, key) {
    return q(
      key,
      value,
      text(x, y, label, C.ink, 15) +
        text(x + w, y, pct(value), color, 17, 'end') +
        rect(x, y + 12, w, 11, C.grid, 'rx="5"') +
        (Number.isFinite(value) ? rect(x, y + 12, w * value, 11, color, 'rx="5"') : '')
    );
  }
  function splitChances(x, y, w, r, baseline) {
    const pinned = baseline?.valid && Number.isFinite(baseline.aWin) ? baseline : null;
    return (
      text(x, y, 'A / B with best play', C.ink, 16) +
      q(
        'output',
        r.output,
        rect(x, y + 15, w, 15, C.b, 'rx="5"') + rect(x, y + 15, w * r.aWin, 15, C.a, 'rx="5"')
      ) +
      (pinned
        ? q(
            'baselineOutput',
            pinned.aWin,
            line(
              x + w * pinned.aWin,
              y + 10,
              x + w * pinned.aWin,
              y + 35,
              C.ink,
              2,
              'stroke-dasharray="3 2"'
            )
          )
        : '') +
      q('aWin', r.aWin, text(x, y + 52, 'A ' + pct(r.aWin), C.a, 16)) +
      q('bWin', r.bWin, text(x + w, y + 52, 'B ' + pct(r.bWin), C.b, 16, 'end')) +
      text(
        x,
        y + 76,
        pinned
          ? (r.terminal ? 'Pre-throw; pin A ' : 'Pinned A: ') + pct(pinned.aWin)
          : r.terminal
            ? 'Before the recorded throw'
            : 'At this decision; future best play',
        C.muted,
        13
      )
    );
  }
  function geometry(p, r, compact, showOdds = true, baseline) {
    const w = compact ? 360 : 760,
      h = compact ? (showOdds ? 760 : 460) : 540,
      left = compact ? 25 : 55,
      right = compact ? 335 : 445,
      laneY = compact ? 291 : 298,
      px = value => left + ((right - left) * value) / 12;
    const a = px(r.aPosition),
      b = px(r.bPosition);
    let body =
      text(24, 30, 'DUEL LAB', C.mint, 15) +
      q(
        'turn',
        r.turn,
        text(w - 24, 30, player(r.turn) + ' TO MOVE', r.turn === 'a' ? C.a : C.b, 15, 'end')
      );
    if (compact) {
      body += text(180, 62, 'When is it worth throwing?', C.ink, 20, 'middle');
      body += showOdds
        ? chanceTiles(p, r, 360, 111)
        : text(180, 140, 'Odds hidden — choose a move first.', C.muted, 15, 'middle');
    } else {
      body += text(24, 65, 'One sponge each. One choice at a time.', C.ink, 23);
      body += showOdds
        ? `<g transform="translate(24 0)">${chanceTiles(p, r, 450, 127)}</g>`
        : text(249, 145, 'Odds hidden — choose a move first.', C.muted, 16, 'middle');
    }
    body +=
      '<g class="story-cue" data-story-part="reference">' +
      line(left, laneY, right, laneY, C.grid, 3);
    for (let k = 0; k <= 12; k++)
      body += line(px(k), laneY - 5, px(k), laneY + 5, k % 6 ? C.grid : C.muted, k % 6 ? 1 : 2);
    for (const k of [0, 6, 12]) body += text(px(k), laneY + 27, k, C.muted, 13, 'middle');
    body += '</g>';
    const spentA = r.terminal && r.turn === 'a',
      spentB = r.terminal && r.turn === 'b';
    body += q(
      'aPosition',
      r.aPosition,
      avatar(a, compact ? 255 : 260, C.a, spentA) + circle(a, laneY, 5, C.a)
    );
    body += q(
      'bPosition',
      r.bPosition,
      avatar(b, compact ? 268 : 273, C.b, spentB, true) +
        circle(b, laneY, 7, 'none', `stroke="${C.b}" stroke-width="2"`)
    );
    if (r.terminal) {
      const from = r.turn === 'a' ? a : b,
        to = r.turn === 'a' ? b : a;
      body += `<path class="duel-shot-trail" d="M${n(from)} ${laneY - 45} Q${n((from + to) / 2)} ${laneY - 100} ${n(to)} ${r.hit ? laneY - 25 : laneY - 75}" fill="none" stroke="${r.turn === 'a' ? C.a : C.b}" stroke-width="3" stroke-dasharray="6 5"/>`;
    }
    const middle = (left + right) / 2;
    body += q(
      'gap',
      r.gap,
      line(a, laneY + 47, b, laneY + 47, C.mint, 3) +
        line(a, laneY + 42, a, laneY + 52, C.mint) +
        line(b, laneY + 42, b, laneY + 52, C.mint) +
        text(middle, laneY + 80, 'Gap d = ' + r.gap + ' board steps', C.mint, 18, 'middle')
    );
    body += q(
      'start',
      p.start,
      text(left, laneY + 105, 'Start: ' + p.start + ' steps', C.muted, 13)
    );
    body += q(
      'cursor',
      p.cursor,
      text(right, laneY + 105, 'Turn revealed: ' + p.cursor, C.muted, 13, 'end')
    );
    const ax = compact ? 25 : 505,
      ay = compact ? 440 : 118,
      aw = compact ? 310 : 230;
    if (!compact) body += rect(ax - 14, ay - 53, aw + 28, 297, C.panel, 'rx="14"');
    if (showOdds)
      body += text(ax, ay - 20, player(r.turn) + ' compares two actions', C.ink, compact ? 18 : 17);
    if (showOdds)
      body += payoffBar(ax, ay + 4, aw, 'Throw now', r.throwValue, C.mint, 'throwValue');
    if (showOdds)
      body += payoffBar(
        ax,
        ay + 67,
        aw,
        'Step, then best play',
        r.stepValue,
        C.violet,
        'stepValue'
      );
    if (showOdds)
      body += q(
        'moveValue',
        r.moveValue,
        text(
          ax,
          ay + 133,
          r.bothOptimal
            ? 'Equal values: ' + pct(r.moveValue)
            : 'Best: ' + r.bestAction + ' · ' + pct(r.moveValue),
          C.muted,
          compact ? 16 : 15
        )
      );
    const sy = compact ? 624 : 427;
    if (showOdds) body += splitChances(compact ? 25 : 505, sy, aw, r, baseline);
    const statusY = compact ? (showOdds ? 742 : 442) : 512;
    body += q('seed', p.seed, text(24, statusY, 'Trial ' + p.seed, C.muted, 13));
    body += text(
      compact ? w - 24 : 445,
      statusY,
      r.terminal
        ? r.hit
          ? player(r.winner) + ' hit the target'
          : 'Miss → ' + player(r.winner) + ' can close safely'
        : 'Play both sides, or ask for the best move',
      r.terminal ? C.mint : C.muted,
      13,
      'end'
    );
    return { w, h, body };
  }
  function graph(p, r, compact, baseline) {
    const w = compact ? 360 : 760,
      h = compact ? 610 : 570,
      l = compact ? 45 : 65,
      right = w - 30,
      top = 155,
      bottom = compact ? 350 : 310,
      px = d => l + ((right - l) * d) / 12,
      py = v => bottom - (bottom - top) * v;
    const rows = r.decisionTable?.[r.turn];
    if (!Array.isArray(rows) || rows.length !== 13)
      throw new Error('The duel graph needs both complete decision tables.');
    let body =
      text(24, 30, 'LOOK BACKWARD. THEN CHOOSE.', C.mint, 14) +
      text(24, 63, 'If ' + player(r.turn) + ' moves at gap d', C.ink, compact ? 19 : 24);
    body +=
      q('rA', p.rA, text(24, 86, 'A range ' + f(p.rA), C.a, 14)) +
      q('rB', p.rB, text(w - 24, 86, 'B range ' + f(p.rB), C.b, 14, 'end'));
    body +=
      q('pA', r.pA, text(24, 110, 'A hit here: ' + pct(r.pA), C.a, 14)) +
      q('pB', r.pB, text(w - 24, 110, 'B hit here: ' + pct(r.pB), C.b, 14, 'end'));
    body +=
      q('start', p.start, text(24, 132, 'Start ' + p.start, C.muted, 13)) +
      q('cursor', p.cursor, text(w / 2, 132, 'Turn ' + p.cursor, C.muted, 13, 'middle')) +
      q('seed', p.seed, text(w - 24, 132, 'Trial ' + p.seed, C.muted, 13, 'end'));
    for (const v of [0, 0.5, 1])
      body += line(l, py(v), right, py(v)) + text(l - 10, py(v) + 5, pct(v), C.muted, 13, 'end');
    body += line(l, bottom, right, bottom, C.muted);
    for (const d of [0, 6, 12]) body += text(px(d), bottom + 25, d, C.muted, 13, 'middle');
    body += text(
      (l + right) / 2,
      bottom + 51,
      'Decision gap d (whole board steps)',
      C.a,
      13,
      'middle'
    );
    for (const row of rows) {
      body += circle(px(row.gap) - 2, py(row.throwValue), 3.8, C.mint);
      if (Number.isFinite(row.stepValue))
        body += circle(px(row.gap) + 2, py(row.stepValue), 3.8, C.violet);
    }
    body += q(
      'gap',
      r.gap,
      line(px(r.gap), top, px(r.gap), bottom, C.a, 1, 'stroke-dasharray="4 5"')
    );
    body += q(
      'moveValue',
      r.moveValue,
      circle(px(r.gap), py(r.moveValue), 10, 'none', `stroke="${C.a}" stroke-width="1.5"`)
    );
    body += q(
      'throwValue',
      r.throwValue,
      circle(px(r.gap) - 2, py(r.throwValue), 7, 'none', `stroke="${C.mint}" stroke-width="2"`)
    );
    if (Number.isFinite(r.stepValue))
      body += q(
        'stepValue',
        r.stepValue,
        circle(px(r.gap) + 2, py(r.stepValue), 7, 'none', `stroke="${C.violet}" stroke-width="2"`)
      );
    const ly = bottom + 88;
    body +=
      circle(26, ly - 4, 5, C.mint) +
      text(40, ly, 'Throw now', C.ink, 14) +
      circle(compact ? 174 : 245, ly - 4, 5, C.violet) +
      text(compact ? 188 : 259, ly, 'Step, then best play', C.ink, 14);
    body += text(24, ly + 28, 'Separate choices, not shares of one total.', C.muted, 13);
    body += splitChances(25, ly + 72, compact ? 310 : 710, r, baseline);
    return { w, h, body };
  }
  function decisionData(r) {
    const rows = r.decisionTable[r.turn];
    return (
      '<details class="duel-decision-data" data-preserve-open><summary>Read the backward-induction table</summary><p>Each row asks what happens if ' +
      player(r.turn) +
      ' moves at that gap. Work from contact upward. These are alternative decision states, not a history of one round.</p><div class="table-wrap"><table><caption>Action values for player ' +
      player(r.turn) +
      '</caption><thead><tr><th scope="col">Gap</th><th scope="col">Throw</th><th scope="col">Step</th><th scope="col">Best value</th><th scope="col">Choice</th></tr></thead><tbody>' +
      rows
        .map(
          row =>
            '<tr><th scope="row">' +
            row.gap +
            '</th><td>' +
            pct(row.throwValue) +
            '</td><td>' +
            pct(row.stepValue) +
            '</td><td>' +
            pct(row.moveValue) +
            '</td><td>' +
            esc(row.bothOptimal ? 'Both' : row.bestAction) +
            '</td></tr>'
        )
        .join('') +
      '</tbody></table></div></details>'
    );
  }
  function render(slug, p, r, options = {}) {
    if (slug !== 'sponge-duel') throw new RangeError('Unknown duel visual.');
    if (!r?.valid)
      return '<div class="visual-fallback">Choose a valid round setup. Restart clears a recorded throw.</div>';
    const compact = !!options.compact,
      view = options.view === 'graph' ? 'graph' : 'geometry',
      s =
        view === 'graph'
          ? graph(p, r, compact, options.baselineResult)
          : geometry(p, r, compact, options.duel?.showOdds !== false, options.baselineResult),
      id = scope(options.id || slug) + '-' + view;
    return `<div class="duel-scene" data-duel-view="${view}" data-terminal="${r.terminal}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.w} ${s.h}" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">${view === 'graph' ? 'Duel action values by distance' : 'A sponge duel on a fixed distance ruler'}</title><desc id="${id}-desc">${esc('At a gap of ' + r.gap + ' board steps, ' + player(r.turn) + ' compares throwing now with stepping. A has ' + pct(r.aWin) + ' chance with best continuation. A recorded result is one separate trial.')}</desc>${rect(0, 0, s.w, s.h, C.bg, 'rx="16"')}<g font-family="system-ui,sans-serif">${s.body}</g></svg>${view === 'graph' ? decisionData(r) : ''}</div>`;
  }
  function preview(p, r) {
    const x = d => 35 + (290 * d) / 12,
      a = x(r.aPosition),
      b = x(r.bPosition);
    return (
      `<g data-preview-quantity="output" data-value="${esc(r.output)}">${text(180, 30, 'A with best play: ' + pct(r.output), C.mint, 23, 'middle')}</g>` +
      text(180, 59, player(r.turn) + ' moves at gap ' + r.gap, C.muted, 16, 'middle') +
      line(35, 139, 325, 139, C.grid, 3) +
      avatar(a, 112, C.a) +
      avatar(b, 123, C.b, false, true) +
      circle(a, 139, 4, C.a) +
      circle(b, 139, 6, 'none', `stroke="${C.b}" stroke-width="2"`) +
      line(a, 162, b, 162, C.mint, 3) +
      text(180, 182, 'Step, throw, or reason backward.', C.muted, 13, 'middle') +
      `<g data-preview-layer="caption">${text(180, 216, 'Your opponent changes the decision.', C.ink, 16, 'middle')}</g>`
    );
  }
  return Object.freeze({ render, preview });
});
