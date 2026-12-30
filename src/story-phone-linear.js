/* Fixed, equal-unit axes keep lengths and areas comparable through a Story sweep. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasPhoneLinear = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const dashed = 'stroke-dasharray="5 4"';

  // Leave two bands outside the drawing for numbers. They never travel with the tips.
  function plane(h, ox, oy, scale) {
    const { c, f, n, line, path, mark, text } = h;
    const point = (x, y) => [n(ox + x * scale), n(oy - y * scale)];
    let grid = '';
    for (let x = ox % scale; x <= 306; x += scale)
      if (x >= 14) grid += line(x, 44, x, 224, c.grid, x === ox ? 2.5 : 1);
    for (let y = oy % scale; y <= 224; y += scale)
      if (y >= 44) grid += line(14, y, 306, y, c.grid, y === oy ? 2.5 : 1);

    function arrow(x, y, color, fromX = 0, fromY = 0, dash = '', width = 3) {
      const [a, b] = point(fromX, fromY),
        [u, v] = point(x, y);
      const length = Math.hypot(u - a, v - b);
      const size = n(Math.min(10, length * 0.65));
      const angle = n((Math.atan2(v - b, u - a) * 180) / Math.PI);
      return (
        line(a, b, u, v, color, width, dash) +
        path(
          `M0 0 L-${size} -${size / 2} V${size / 2} Z`,
          color,
          0,
          color,
          `transform="translate(${u} ${v}) rotate(${angle})"`
        )
      );
    }

    const quad = (a, b, x, y, color) =>
      path(
        `M${ox} ${oy} L${point(a, b)} L${point(a + x, b + y)} L${point(x, y)} Z`,
        color,
        1.5,
        color,
        'fill-opacity=".17"'
      );
    const pair = (x, y) => `(${f(x)}, ${f(y)})`;
    const label = (part, keys, value, color, x = 160, y = 25, size = 15) =>
      mark(part, keys, text(x, y, value, color, size));
    const scene = (title, content, caption) => ({
      title,
      caption,
      height: 296,
      body: mark('reference', '', grid) + content + h.circle(ox, oy, 3, c.ink)
    });
    return { arrow, point, quad, pair, label, scene };
  }

  function vector(p, r, h) {
    if (p.y !== 4 || p.x < 0 || p.x > 5) return null;
    const { c, f, line, mark } = h;
    const { point, arrow, label, scene } = plane(h, 60, 214, 40);
    const foot = point(p.x, 0);
    return scene(
      'The robot’s shortcut',
      label('input', 'x', `East ${f(p.x)} m`, c.cyan, 80) +
        label('reference', 'y', `North ${f(p.y)} m`, c.gold, 240) +
        mark(
          'input',
          'x xSquared',
          line(...point(0, 0), ...foot, c.cyan, 4) + h.circle(...foot, 5, c.cyan)
        ) +
        mark('intermediate', 'y ySquared', line(...foot, ...point(p.x, p.y), c.gold, 4)) +
        mark('output', 'norm output', arrow(p.x, p.y, c.mint)) +
        label(
          'intermediate',
          'xSquared ySquared',
          `x² + y² = ${f(r.xSquared)} + ${f(r.ySquared)}`,
          c.ink,
          160,
          249
        ) +
        label('output', 'norm output', `Direct distance ${f(r.norm)} m`, c.mint, 160, 279, 19),
      'Each grid square is one metre across. The diagonal connects the start and destination.'
    );
  }

  function combination(p, r, h) {
    const { c, f, mark } = h;
    const { firstX: x, firstY: y, secondX: u, secondY: v, combinedX: a, combinedY: b } = r;
    if (p.ux !== 2 || p.uy !== 1 || p.vx !== -1 || p.vy !== 2 || p.s !== 1 || p.r < -1.5 || p.r > 2)
      return null;
    const { arrow, quad, pair, label, scene } = plane(h, 160, 166, 30);
    return scene(
      'Two drawing guides',
      mark(
        'reference',
        'ux uy vx vy',
        arrow(p.ux, p.uy, c.violet, 0, 0, dashed, 2) + arrow(p.vx, p.vy, c.gold, 0, 0, dashed, 2)
      ) +
        mark('intermediate', 'firstX firstY secondX secondY', quad(x, y, u, v, c.mint)) +
        mark('input', 'r ux uy firstX firstY', arrow(x, y, c.violet)) +
        mark('intermediate', 's vx vy secondX secondY', arrow(a, b, c.gold, x, y)) +
        mark('output', 'output combinedX combinedY norm', arrow(a, b, c.mint)) +
        label('input', 'r firstX firstY', 'ru = ' + pair(x, y) + ' cm', c.violet) +
        label('intermediate', 's secondX secondY', 'sv = ' + pair(u, v) + ' cm', c.gold, 76, 249) +
        label('output', 'norm', 'Length ' + f(r.norm) + ' cm', c.ink, 232, 249) +
        label(
          'output',
          'output combinedX combinedY',
          'Sum = ' + pair(a, b) + ' cm',
          c.mint,
          160,
          278,
          18
        ),
      'Dashed arrows show the original guides. Follow violet, then gold, to reach the tip of the mint arrow.'
    );
  }

  function shear(p, r, h) {
    if (p.a !== 1 || p.d !== 1 || p.c !== 0 || p.x !== 1 || p.y !== 1 || Math.abs(p.b) > 1.5)
      return null;
    const { c, f, line, mark } = h;
    const { arrow, point, quad, pair, label, scene } = plane(h, 130, 163, 60);
    let sheared = '';
    for (let i = -5; i <= 5; i++)
      sheared += line(
        ...point(i - p.b, -1),
        ...point(i + 2 * p.b, 2),
        c.cyan,
        1,
        'stroke-opacity=".34"'
      );
    const clip = h.id + '-shear';
    return scene(
      'Shear a one-unit square',
      label('reference', 'x y', 'Input ' + pair(p.x, p.y), c.cyan, 80) +
        label('input', 'b d', 'Shear ' + f(p.b), c.gold, 240) +
        `<defs><clipPath id="${clip}">${h.rect(14, 44, 292, 180, c.ink)}</clipPath></defs>` +
        mark('input', 'b', sheared, `clip-path="url(#${clip})"`) +
        mark(
          'reference',
          'x y',
          h.rect(...point(0, 1), 60, 60, 'none', `stroke="${c.cyan}" ${dashed}`) +
            arrow(p.x, p.y, c.cyan, 0, 0, dashed)
        ) +
        mark('output', 'determinant signedArea area', quad(p.a, p.c, p.b, p.d, c.mint)) +
        mark('reference', 'a c xTerm', arrow(p.a, p.c, c.violet)) +
        mark('input intermediate', 'b d yTerm', arrow(p.b, p.d, c.gold)) +
        mark('output', 'mappedX mappedY output', arrow(r.mappedX, r.mappedY, c.mint)) +
        label(
          'intermediate',
          'xTerm yTerm mappedX',
          `x′ = ${f(r.xTerm)} + (${f(r.yTerm)}) = ${f(r.mappedX)}`,
          c.ink,
          160,
          248
        ) +
        label(
          'output',
          'mappedX mappedY output',
          'Image ' + pair(r.mappedX, r.mappedY),
          c.mint,
          160,
          278,
          18
        ),
      'The dashed square shears into the shaded parallelogram. Its area stays one square unit.'
    );
  }

  function determinant(p, r, h) {
    if (p.a !== 1 || p.b !== 0 || p.c !== 0 || Math.abs(p.d) > 3) return null;
    const { c, f, mark } = h;
    const { arrow, point, quad, label, scene } = plane(h, 202, 134, 28);
    const color = r.orientation < 0 ? c.orange : c.mint;
    const orientation = r.orientation < 0 ? 'Flipped' : r.orientation > 0 ? 'Upright' : 'Collapsed';
    return scene(
      'Signed scale and tile area',
      label('reference', 'a b c', 'Unit tile', c.cyan, 76) +
        label('input', 'd', 'd = ' + f(p.d), c.gold, 216) +
        mark(
          'reference',
          'a b c',
          h.rect(...point(-5, 1), 28, 28, 'none', `stroke="${c.cyan}" stroke-width="2" ${dashed}`)
        ) +
        mark(
          'output',
          'determinant signedArea area orientation output',
          quad(p.a, p.c, p.b, p.d, color)
        ) +
        mark('reference', 'a c', arrow(p.a, p.c, c.violet)) +
        mark('input', 'b d', arrow(p.b, p.d, c.gold)) +
        label(
          'intermediate',
          'termAD termBC determinant output',
          `det(A) = ${f(r.termAD)} − ${f(r.termBC)} = ${f(r.determinant)}`,
          c.ink,
          160,
          249
        ) +
        label(
          'output',
          'orientation area signedArea output',
          `${orientation} · Area ${f(r.area)}`,
          color,
          160,
          278,
          18
        ),
      'Compare the dashed unit tile with its image on the right. A negative scale flips the tile below the axis.'
    );
  }

  function basis(p, r, h) {
    if (
      !r.unique ||
      p.a !== 1 ||
      p.c !== 0 ||
      p.b !== 1 ||
      p.d !== 1 ||
      p.y !== 2 ||
      p.x < -1 ||
      p.x > 3
    )
      return null;
    const { c, f, mark } = h;
    const { arrow, pair, label, scene } = plane(h, 160, 176, 42);
    const x = r.r * p.a,
      y = r.r * p.c;
    return scene(
      'Coordinates on a skew grid',
      label('reference', 'a c', 'u = ' + pair(p.a, p.c), c.violet, 80) +
        label('reference', 'b d', 'v = ' + pair(p.b, p.d), c.gold, 240) +
        mark('reference', 'a c', arrow(p.a, p.c, c.violet)) +
        mark('reference', 'b d', arrow(p.b, p.d, c.gold)) +
        mark(
          'intermediate',
          'r termDX termBY numeratorR determinant',
          arrow(x, y, c.violet, 0, 0, dashed)
        ) +
        mark(
          'intermediate',
          's termAY termCX numeratorS determinant',
          arrow(p.x, p.y, c.gold, x, y, dashed)
        ) +
        mark('input output', 'x y reconstructedX reconstructedY', arrow(p.x, p.y, c.cyan)) +
        label('input', 'x y', 'Target ' + pair(p.x, p.y) + ' m', c.cyan, 160, 249) +
        label('output', 'r s output', `r = ${f(r.r)} · s = ${f(r.s)}`, c.mint, 160, 278, 19),
      'The weighted violet and gold steps reach the same target as the cyan arrow.'
    );
  }

  function product(p, r, h) {
    if (p.order !== 'B_then_A' || p.b !== 1 || p.x !== 1 || p.y !== 1 || Math.abs(p.a) > 1.5)
      return null;
    const { c, line, mark } = h;
    const { arrow, point, quad, pair, label, scene } = plane(h, 116, 204, 42);
    const {
      intermediateX: x,
      intermediateY: y,
      finalX: a,
      finalY: b,
      otherFinalX: u,
      otherFinalY: v
    } = r;
    return scene(
      'Compare the two shear orders',
      label('reference', 'x y', 'v = ' + pair(p.x, p.y), c.cyan, 80) +
        label('input', 'b intermediateX intermediateY', 'Bv = ' + pair(x, y), c.gold, 240) +
        mark(
          'reference',
          'productA productB productC productD determinant product:AB',
          quad(r.productA, r.productC, r.productB, r.productD, c.mint)
        ) +
        mark('reference', 'x y', arrow(p.x, p.y, c.cyan, 0, 0, dashed)) +
        mark(
          'input',
          'b intermediateX intermediateY',
          arrow(x, y, c.gold) + line(...point(p.x, p.y), ...point(x, y), c.gold, 2, dashed)
        ) +
        mark(
          'intermediate output',
          'a order finalX finalY output product:AB',
          arrow(a, b, c.mint) + line(...point(x, y), ...point(a, b), c.mint, 2, dashed)
        ) +
        mark(
          'output',
          'otherFinalX otherFinalY differenceX differenceY product:BA',
          arrow(u, v, c.violet, 0, 0, dashed, 2)
        ) +
        label(
          'intermediate output',
          'finalX finalY output product:AB',
          'B then A → ' + pair(a, b),
          c.mint,
          160,
          249,
          18
        ) +
        label(
          'output',
          'otherFinalX otherFinalY product:BA',
          'A then B → ' + pair(u, v),
          c.violet,
          160,
          278,
          18
        ),
      'Gold follows the first shear. Compare the mint result with dashed violet for the reverse order.'
    );
  }

  function inner(p, r, h) {
    if (p.ux !== 3 || p.uy !== 0 || p.vy !== 2 || Math.abs(p.vx) > 3) return null;
    const { c, f, line, mark } = h;
    const { arrow, point, pair, label, scene } = plane(h, 160, 182, 42);
    return scene(
      'Alignment and projection',
      label('reference', 'ux uy', 'u = ' + pair(p.ux, p.uy), c.violet, 80) +
        label('input', 'vx vy', 'v = ' + pair(p.vx, p.vy), c.cyan, 240) +
        mark('reference', 'ux uy uNorm', arrow(p.ux, p.uy, c.violet, 0, 0, '', 7)) +
        mark('input', 'vx vy vNorm', arrow(p.vx, p.vy, c.cyan)) +
        mark(
          'intermediate output',
          'projection projectionX projectionY projectionFactor',
          line(...point(p.vx, p.vy), ...point(r.projectionX, r.projectionY), c.gold, 2, dashed) +
            arrow(r.projectionX, r.projectionY, c.gold)
        ) +
        label('intermediate', 'projection', 'Projection ' + f(r.projection), c.gold, 98, 249) +
        label(
          'output',
          'angleDegrees cosine',
          'Angle ' + f(r.angleDegrees) + '°',
          c.ink,
          254,
          249
        ) +
        label(
          'intermediate output',
          'xProduct yProduct dot output',
          `u · v = ${f(r.xProduct)} + ${f(r.yProduct)} = ${f(r.dot)}`,
          c.mint,
          160,
          278,
          18
        ),
      'The gold projection measures how far the cyan candidate points along the violet reference direction.'
    );
  }

  return Object.freeze({
    vector,
    'linear-combination': combination,
    'matrix-linear-map': shear,
    determinant,
    basis,
    'matrix-product': product,
    'inner-product': inner
  });
});
