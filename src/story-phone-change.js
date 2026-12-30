/* Changing quantities drawn on fixed scales in the narrow Story frame. */
(function (root, factory) {
  'use strict';
  const node = typeof module === 'object' && module.exports;
  const api = factory(
    node ? require('./discovery.js') : root.AtlasDiscovery,
    node ? require('./fractal-lens.js') : root.AtlasFractalLens,
    node ? require('./chaos-trace.js') : root.AtlasChaosTrace,
    node ? require('./frontier.js') : root.AtlasFrontier
  );
  if (node) module.exports = api;
  root.AtlasPhoneChange = api;
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  function (Discovery, Lens, Trace, Frontier) {
    'use strict';
    const dash = 'stroke-dasharray="4 4"';
    const points = (pairs, n) => 'M' + pairs.map(([x, y]) => n(x) + ' ' + n(y)).join('L');
    const curve = (at, n, count = 96) =>
      points(
        Array.from({ length: count + 1 }, (_, i) => at(i / count)),
        n
      );

    function chain(p, r, { c, f, n, text, line, mark, rect, gradient }) {
      if (p.a !== 2 || p.b !== 1 || p.x < 0 || p.x > 2) return null;
      const side = 26 * r.innerValue,
        left = 85 - side / 2;
      let body = mark(
        'reference',
        'a b',
        rect(20, 48, 130, 130, 'none', `stroke="${c.grid}" ${dash}`) +
          text(85, 27, 'Side 2x + 1', c.muted)
      );
      body += mark('input', 'x', text(235, 27, 'Setting ' + f(p.x), c.cyan, 17));
      body += mark(
        'intermediate',
        'innerValue innerDerivative',
        line(left, 189, left + side, 189, c.violet, 2) +
          line(left, 185, left, 193, c.violet, 2) +
          line(left + side, 185, left + side, 193, c.violet, 2) +
          text(85, 215, f(r.innerValue) + ' m', c.violet, 18)
      );
      body += mark(
        'intermediate',
        'composedValue outerDerivative',
        rect(
          left,
          178 - side,
          side,
          side,
          gradient,
          `stroke="${c.mint}" data-area="${r.composedValue}"`
        ) +
          text(231, 86, 'Panel area', c.muted) +
          text(231, 115, f(r.composedValue) + ' m²', c.mint, 20)
      );
      body +=
        line(18, 231, 302, 231) +
        mark(
          'output',
          'chainDerivative output',
          text(
            160,
            257,
            `Rate   ${f(r.outerDerivative)} × ${f(r.innerDerivative)} = ${f(r.chainDerivative)}`,
            c.gold,
            19
          ) +
            rect(20, 271, 280, 7, c.grid) +
            rect(20, 271, n(14 * r.chainDerivative), 7, c.gold)
        );
      return {
        title: 'A panel grows as its side changes',
        body,
        height: 293,
        caption:
          'The square shows area. The gold bar measures how fast that area changes, in square metres per unit of the setting.'
      };
    }

    function integral(p, r, { c, f, n, text, line, mark, rect, circle, path, gradient }) {
      if (p.rate !== 2 || p.time > 6) return null;
      const x = 36 + 44 * p.time,
        y = 174 - 11 * r.velocity,
        cart = 36 + (264 * r.output) / 36;
      let body = mark(
        'reference',
        'rate',
        text(16, 23, 'Velocity (m/s)', c.ink, 15, 'start') +
          line(36, 174, 300, 42, c.muted, 2, dash)
      );
      for (const v of [0, 6, 12])
        body += line(36, 174 - v * 11, 300, 174 - v * 11) + text(19, 179 - v * 11, v, c.muted, 14);
      for (const t of [0, 2, 4, 6]) body += text(36 + t * 44, 195, t + ' s', c.muted, 14);
      body += mark(
        'intermediate',
        'velocity triangleArea',
        path(`M36 174 L${n(x)} ${n(y)}V174Z`, c.violet, 1.5, gradient) +
          text(300, 23, f(r.velocity) + ' m/s', c.violet, 17, 'end')
      );
      body += mark('input', 'time', line(x, y, x, 174, c.cyan, 2) + circle(x, y, 4, c.cyan));
      body += mark(
        'output',
        'distance output triangleArea',
        line(36, 251, 300, 251, c.grid, 2) +
          rect(cart - 13, 227, 26, 14, c.gold, 'rx="3"') +
          circle(cart - 8, 246, 5, c.gold) +
          circle(cart + 8, 246, 5, c.gold) +
          line(36, 260, cart, 260, c.gold, 2) +
          line(36, 256, 36, 264, c.gold, 2) +
          line(cart, 256, cart, 264, c.gold, 2) +
          text(160, 289, 'Distance  ' + f(r.output) + ' m', c.gold, 19)
      );
      return {
        title: 'From velocity to distance',
        body,
        height: 306,
        caption:
          'The shaded area equals the distance the cart has travelled. The full track spans 36 metres.'
      };
    }

    function plane(h, x, y, step) {
      const { c, line, text } = h;
      let body = '';
      for (let i = -6; i <= 6; i++) {
        const col = x + i * step,
          row = y + i * step;
        if (col >= 36 && col <= 282)
          body += line(col, 43, col, 226, i ? c.grid : c.muted, i ? 1 : 1.5);
        if (row >= 43 && row <= 226)
          body += line(36, row, 282, row, i ? c.grid : c.muted, i ? 1 : 1.5);
      }
      return body + text(299, y + 4, 'x', c.muted) + text(x - 14, 50, 'y', c.muted);
    }

    function complex(p, r, h) {
      if (p.real !== 1) return null;
      const { c, f, text, line, circle, mark } = h;
      const x = 128,
        y = 153,
        s = 20,
        tx = x + s * r.realPart,
        ty = y - s * r.imagPart;
      let body =
        plane(h, x, y, s) +
        mark(
          'reference',
          'z',
          line(x, y, x + 2 * s, y - s, c.ink, 3) +
            circle(x + 2 * s, y - s, 4, c.ink) +
            text(67, 25, 'z = 2 + i')
        );
      const sign = p.imag < 0 ? ' − ' : ' + ';
      body += mark(
        'input',
        'real imag multiplierModulus',
        line(x, y, x + s, y - p.imag * s, c.cyan, 3) +
          circle(x + s, y - p.imag * s, 4, c.cyan) +
          text(226, 25, 'w = 1' + sign + f(Math.abs(p.imag)) + 'i', c.cyan)
      );
      body += mark(
        'intermediate',
        'realPart imagPart',
        line(tx, y, tx, ty, c.violet, 2, dash) + line(x, ty, tx, ty, c.violet, 2, dash)
      );
      body += mark(
        'output',
        'output realPart imagPart modulus',
        line(x, y, tx, ty, c.gold, 2.5) +
          circle(tx, ty, 5, c.gold) +
          text(160, 256, `Product (${f(r.realPart)}, ${f(r.imagPart)})`, c.gold, 18) +
          text(160, 282, 'Length ' + f(r.modulus), c.ink, 16)
      );
      return {
        title: 'Multiply two points in the complex plane',
        body,
        height: 297,
        caption:
          'The cyan multiplier turns and scales the white vector. Read the gold tip across the real axis and up the imaginary axis.'
      };
    }

    function rotate(p, r, h) {
      const { c, f, n, text, line, path, circle, mark } = h;
      const x = 160,
        y = 138,
        s = 40,
        tx = x + r.x * s,
        ty = y - r.y * s;
      let body =
        plane(h, x, y, s) +
        mark(
          'reference',
          'radius',
          circle(x, y, p.radius * s, 'none', `stroke="${c.muted}" ${dash}`) +
            text(233, 25, 'Arm ' + f(p.radius) + ' m', c.ink)
        );
      // Two arcs preserve a complete turn when the endpoints coincide.
      const tip = t => n(x + 25 * Math.cos(t)) + ' ' + n(y - 25 * Math.sin(t));
      body += mark(
        'input',
        'angle radians',
        path(
          `M185 138A25 25 0 0 0 ${tip(r.radians / 2)}A25 25 0 0 0 ${tip(r.radians)}`,
          c.cyan,
          3
        ) + text(84, 25, 'Turn ' + f(p.angle) + '°', c.cyan, 17)
      );
      body += mark(
        'intermediate',
        'x y',
        line(tx, y, tx, ty, c.violet, 2, dash) + line(x, ty, tx, ty, c.violet, 2, dash)
      );
      body += mark(
        'output',
        'output x y',
        line(x, y, tx, ty, c.gold, 3) +
          circle(x, y, 5, c.ink) +
          circle(tx, ty, 6, c.gold) +
          text(160, 255, `Tip (${f(r.x)}, ${f(r.y)}) m`, c.gold, 18)
      );
      return {
        title: 'A rotating arm and its endpoint',
        body,
        height: 272,
        caption:
          'Read the tip horizontally for x and vertically for y. Each grid square spans one metre.'
      };
    }

    function waves(p, r, { c, f, n, text, line, circle, path, mark }) {
      const x = t => 20 + 280 * t,
        a = t => p.amplitude * Math.sin(2 * Math.PI * t),
        b = t => p.amplitude * Math.sin(2 * Math.PI * t + p.phase);
      const wave = (value, base, color) =>
        path(
          curve(t => [x(t), base - 32 * value(t)], n),
          color,
          2.5
        );
      let body = line(20, 76, 300, 76) + line(20, 212, 300, 212);
      body += mark(
        'reference',
        'amplitude',
        text(20, 23, 'Fixed', c.ink, 16, 'start') + wave(a, 76, c.ink)
      );
      body += mark(
        'input',
        'phase',
        text(300, 23, 'Shift ' + f(p.phase) + ' rad', c.cyan, 16, 'end') + wave(b, 76, c.cyan)
      );
      body += mark(
        'output',
        'resultantAmplitude output',
        wave(t => a(t) + b(t), 212, c.gold) +
          text(160, 305, 'Amplitude  ' + f(r.output), c.gold, 19)
      );
      body += mark(
        'intermediate',
        'probeX componentA componentB probeValue',
        line(90, 36, 90, 114, c.violet, 1.5, dash) +
          line(90, 149, 90, 278, c.violet, 1.5, dash) +
          circle(90, 76 - 32 * r.componentA, 4, c.ink) +
          circle(90, 76 - 32 * r.componentB, 4, c.cyan) +
          circle(90, 212 - 32 * r.probeValue, 5, c.violet) +
          text(160, 138, 'Sum at π/2 = ' + f(r.probeValue), c.violet, 16)
      );
      return {
        title: 'Superposition of two tones',
        body,
        height: 322,
        caption:
          'The gold wave adds both heights at each point. The violet probe samples one point. Amplitude measures the tallest peak.'
      };
    }

    let responseCurve;
    function resonance(p, r, { c, f, n, text, line, circle, path, mark }) {
      if (p.damping !== 0.2) return null;
      const x = w => 36 + (w - 0.2) * 144,
        y = a => 190 - 52 * a;
      let body = text(36, 23, 'Relative amplitude', c.ink, 15, 'start');
      for (const a of [0, 1, 2, 3])
        body += line(36, y(a), x(2), y(a)) + text(18, y(a) + 5, a, c.muted, 14);
      for (const w of [0.2, 0.5, 1, 1.5, 2]) body += text(x(w), 212, w, c.muted, 14);
      body += mark('reference', 'damping', line(x(1), 34, x(1), 190, c.muted, 1.5, dash));
      // Only the cursor moves in this story. Damping and the axes are fixed.
      responseCurve ??= curve(t => {
        const w = 0.2 + t * 1.8;
        return [x(w), y(Frontier.curveValue('resonance', p, w))];
      }, n);
      body += mark(
        'intermediate',
        'detuning dampingTerm denominator response',
        path(responseCurve, c.violet, 2.5)
      );
      body += mark(
        'input',
        'frequency',
        line(x(p.frequency), 190, x(p.frequency), y(r.output), c.cyan, 3) +
          text(160, 242, 'Frequency ratio  ' + f(p.frequency), c.cyan, 16)
      );
      body += mark(
        'output',
        'output amplitude',
        circle(x(p.frequency), y(r.output), 5, c.gold) +
          text(160, 272, 'Response  ' + f(r.output) + '×', c.gold, 20)
      );
      return {
        title: 'Steady response to a changing drive',
        body,
        height: 289,
        caption:
          'At the dashed line the drive matches the natural frequency. The gold dot shows the response at the selected ratio.'
      };
    }

    function chaos(p, r, { c, f, n, text, line, circle, path, mark, id, rect }, options) {
      const x = g => 34 + g * 7.25,
        y = v => 165 - 116 * v,
        gap = v => 302 - 63 * v,
        cursor = x(p.generation);
      let body = `<defs><clipPath id="${id}-past">${rect(32, 40, cursor - 32, 270, c.ink)}</clipPath></defs>`;
      for (const v of [0, 0.5, 1])
        body += line(34, y(v), 295, y(v)) + text(17, y(v) + 5, v, c.muted, 14);
      for (const g of [0, 12, 24, 36]) body += text(x(g), 187, g, c.muted, 14);
      body +=
        line(34, 302, 295, 302) +
        line(34, 239, 295, 239) +
        text(17, 244, 1, c.muted, 14) +
        text(17, 307, 0, c.muted, 14);
      const history = (pairs, color) => {
        const d = points(pairs, n);
        return (
          path(d, color, 1.5, 'none', 'stroke-opacity=".22"') +
          path(d, color, 2, 'none', `clip-path="url(#${id}-past)"`)
        );
      };
      const step = options.chaosTrace && Trace.snapshot(p, r);
      for (const [key, color, labelX] of [
        ['A', c.cyan, 82],
        ['B', c.violet, 235]
      ]) {
        const orbit = r['orbit' + key],
          current = r['population' + key];
        const keys = `population${key} stepInput${key} stepNext${key} rate`;
        body += mark(
          'reference input',
          `seed delta start${key} initialGap`,
          circle(x(0), y(orbit[0]), 4, color)
        );
        body += mark(
          'intermediate',
          keys,
          history(
            orbit.map((v, i) => [x(i), y(v)]),
            color
          ) +
            circle(cursor, y(current), 4, color) +
            text(labelX, 25, key + '  ' + Number(current.toPrecision(6)), color, 16)
        );
        if (step?.valid) {
          const row = step.rows.find(item => item.id === key);
          body += mark(
            'input intermediate output',
            keys,
            line(
              x(step.n),
              y(row.input),
              x(step.nextGeneration),
              y(row.output),
              color,
              4,
              `data-role="chaos-step-${key.toLowerCase()}"`
            ) +
              circle(
                x(step.nextGeneration),
                y(row.output),
                5,
                c.deep,
                `stroke="${color}" stroke-width="2"`
              )
          );
        }
      }
      body += mark(
        'input',
        'generation iteration nextIteration',
        line(cursor, 42, cursor, 169, c.cyan, 1, dash) +
          line(cursor, 239, cursor, 302, c.cyan, 1, dash)
      );
      body += mark(
        'output',
        'output separation amplification stepGapAfter',
        history(Discovery.gapHistory(r, x, gap), c.gold) +
          circle(cursor, gap(r.output), 4, c.gold) +
          line(
            cursor + 6,
            y(r.populationA),
            cursor + 6,
            y(r.populationB),
            c.gold,
            3,
            `data-role="orbit-separation" data-value="${r.output}"`
          ) +
          text(160, 222, 'Gap  ' + f(r.output), c.gold, 18)
      );
      return {
        title: 'Two population paths over 36 generations',
        body,
        height: 319,
        caption:
          'Each generation advances one step to the right. The gold plot shows the gap, even when the two rounded readings look alike.'
      };
    }

    function fractal(p, r, { id, c, f, text, mark }, options) {
      const { geometry, reused, geometryId } = Discovery.kochGeometry(r, id);
      const zoom = Lens.normalize(options.lens).zoom;
      // Fit the existing camera as a unit so the same world coordinates apply
      // to the live view, locator and three comparison windows after a resize.
      let body = `<defs><linearGradient id="${id}-fill" href="#${id}-wash"/><g id="${geometryId}">${geometry}</g></defs>`;
      body +=
        mark('input', 'depth', text(16, 25, 'Level ' + f(p.depth), c.cyan, 16, 'start')) +
        mark('reference', 'length', text(304, 25, 'Side ' + f(p.length) + ' m', c.ink, 16, 'end'));
      body += `<g transform="translate(-35 -18) scale(.75)">${Lens.wrap(reused, { id, zoom })}</g>`;
      body += mark(
        'output',
        'output perimeter',
        text(160, 271, 'Perimeter ' + f(r.output) + ' m', c.gold, 19)
      );
      body += mark(
        'intermediate',
        'completedDepth completedSegmentCount integerPerimeter',
        text(160, 297, `Level ${r.completedDepth} · ${r.completedSegmentCount} segments`, c.violet)
      );
      body +=
        `<g data-role="fractal-detail-overview" display="${zoom > 1 ? 'inline' : 'none'}">` +
        Lens.minimap(reused, {
          id,
          zoom,
          miniBox: { x: 14, y: 312, width: 108, height: 81 },
          stacked: true
        }) +
        text(220, 345, 'Gold window', c.gold) +
        text(220, 368, 'on the full outline', c.muted) +
        '</g>';
      body +=
        `<g data-role="fractal-reference-inset" display="${zoom > 1 ? 'none' : 'inline'}">` +
        `<g data-role="sierpinski-inset" transform="translate(-363 177) scale(.7)" fill="${c.mint}">${Discovery.sierpinskiInset}</g>` +
        text(220, 345, 'A different rule', c.muted) +
        text(220, 368, 'Sierpiński triangle', c.mint) +
        '</g>';
      const supplement =
        `<figure class="phone-figure fractal-comparison" data-role="fractal-comparison"${options.lens?.compare ? '' : ' hidden'}>` +
        Lens.comparison(reused, { id, depth: p.depth, stacked: true }) +
        '<figcaption>The same edge at three scales. Each window expands its section to the same width.</figcaption></figure>';
      return {
        title: 'Finite Koch snowflake',
        body,
        height: 410,
        supplement,
        caption:
          'The gold boundary grows as each edge gains a bump. Zoom in to follow one third of the edge without changing its length.'
      };
    }

    return Object.freeze({
      'chain-rule': chain,
      'integral-accumulation': integral,
      'complex-multiplication': complex,
      'vector-rotation': rotate,
      'wave-interference': waves,
      resonance,
      'chaos-theory': chaos,
      'fractal-geometry': fractal
    });
  }
);
