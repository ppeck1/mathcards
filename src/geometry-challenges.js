/* Curated comparisons for existing geometry and linear-map models. The host
   owns playback and settings; these complete presets contain no runtime code. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasGeometryChallenges = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const matrix = overrides => ({ x: 1, y: 1, a: 1, b: 0, c: 0, d: 1, ...overrides });
  const STORIES = {
    'sphere-measurement': [
      {
        id: 'tank-radius-capacity',
        title: 'A bigger rainwater tank',
        kicker: 'One radius, three different growth rules.',
        question:
          'A full spherical rainwater tank grows from radius 1 m to 2 m. How many times as much water can the larger ideal tank hold?',
        prediction: [
          {
            id: 'eight',
            label: 'Eight times as much',
            feedback:
              'Capacity uses three length factors: (2/1)³ = 8. Follow r into r³ and the volume bar; the surface-area reading grows only fourfold.'
          },
          {
            id: 'two',
            label: 'Twice as much',
            feedback:
              'The diameter doubles, but capacity is a volume. In V = 4πr³/3 the radius occurs three times, so the volume bar grows by 2 × 2 × 2 = 8.'
          },
          {
            id: 'four',
            label: 'Four times as much',
            feedback:
              'Four is the surface-area factor, 2². Water occupies volume, so follow the separate cubic-metre bar: its factor is 2³ = 8.'
          }
        ],
        answerId: 'eight',
        start: { radius: 1 },
        finish: { radius: 2 },
        sweep: { key: 'radius', from: 1, to: 2, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'V(1) = 4π/3 ≈ 4.19 m³ and V(2) = 32π/3 ≈ 33.51 m³. The radius doubles while the ideal full-tank capacity becomes eight times as large.',
        insight:
          'A length factor k gives a volume factor k³. Keep length, surface area and capacity in their own units.',
        connection: {
          formula: 'V(2)/V(1) = (2/1)³ = 8',
          focus: ['radius', 'volume'],
          visual:
            'Follow the highlighted radius into the volume bar. The drawn circular cross-section is a length-and-area reference; the bar measures cubic metres.',
          transfer: {
            question: 'If radius grows from 1 m to 3 m, what is the capacity factor?',
            answer: '3³ = 27. The new ideal full tank holds 27 times the original volume.'
          }
        }
      },
      {
        id: 'tank-coating-half-radius',
        title: 'Order the tank coating',
        kicker: 'Cover the outside, rather than fill the inside.',
        question:
          'A supplier quotes coating by spherical surface area. If the tank radius changes from 2 m to 1 m, what fraction of the original surface needs coating?',
        prediction: [
          {
            id: 'quarter',
            label: 'One quarter',
            feedback:
              'Surface area contains r²: (1/2)² = 1/4. Watch the square-metre surface reading change from 16π to 4π while the volume follows its separate cubic law.'
          },
          {
            id: 'half',
            label: 'One half',
            feedback:
              'Halving the radius halves each length, including diameter. The coating covers an area, so both length factors halve: 1/2 × 1/2 = 1/4.'
          },
          {
            id: 'eighth',
            label: 'One eighth',
            feedback:
              'One eighth is the capacity factor from r³. Coating is priced by square metres of spherical surface, whose r² factor gives one quarter.'
          }
        ],
        answerId: 'quarter',
        start: { radius: 2 },
        finish: { radius: 1 },
        sweep: { key: 'radius', from: 2, to: 1, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'The surface changes from 4π × 2² = 16π m² to 4π × 1² = 4π m². With equal coating coverage per square metre, the required amount is one quarter.',
        insight:
          'Choose the quantity before choosing the growth rule: coating uses surface area, while water storage uses volume.',
        connection: {
          formula: 'A(1)/A(2) = (1/2)² = 1/4',
          focus: ['radius', 'surfaceArea'],
          visual:
            'Read the highlighted spherical surface area in m². The central disk and cubic-metre capacity bar name different quantities.',
          transfer: {
            question: 'If radius grows from 2 m to 3 m, what is the coating-area factor?',
            answer: '(3/2)² = 9/4 = 2.25, assuming the same coating coverage per square metre.'
          }
        }
      }
    ],
    'regular-polygon': [
      {
        id: 'pavilion-radius-double',
        title: 'Enlarge a hexagonal pavilion',
        kicker: 'The six center triangles enlarge together.',
        question:
          'A regular hexagonal floor keeps six corners while its center-to-corner radius grows from 1 m to 2 m. How does its floor area change?',
        prediction: [
          {
            id: 'four',
            label: 'Becomes four times as large',
            feedback:
              'Each triangle doubles in both base and height. Its area grows by 2² = 4, and adding the same six triangles preserves that factor.'
          },
          {
            id: 'two',
            label: 'Doubles',
            feedback:
              'The side lengths and perimeter double. Floor area multiplies two lengths, so the highlighted triangles each have four times their original area.'
          },
          {
            id: 'six',
            label: 'Becomes six times as large',
            feedback:
              'There are six triangles before and after the change. Their count does not supply the growth factor; the doubled radius supplies 2² = 4.'
          }
        ],
        answerId: 'four',
        start: { radius: 1, sides: 6 },
        finish: { radius: 2, sides: 6 },
        sweep: { key: 'radius', from: 1, to: 2, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'For six sides, A = 3R² sin(π/3). Increasing R from 1 to 2 multiplies R² by four, changing the floor area from about 2.60 m² to 10.39 m².',
        insight:
          'Uniform enlargement keeps the shape and multiplies every planar area by the square of the length scale.',
        connection: {
          formula: 'A = 3R² sin(π/3); A(2)/A(1) = 4',
          focus: ['radius', 'triangleArea', 'area'],
          visual:
            'Watch the same six filled center triangles enlarge. Their bases and perpendicular heights both change with R.',
          transfer: {
            question: 'At the same six corners, how does R = 3 m compare with R = 1 m?',
            answer: 'The floor area is nine times as large because 3² = 9.'
          }
        }
      },
      {
        id: 'pavilion-more-corners',
        title: 'Fit more corners inside the circle',
        kicker: 'The radius stays fixed; the footprint changes.',
        question:
          'Keep a pavilion’s corner radius at 2 m. Compare a regular square floor with a regular hexagonal floor inside that same circle. Which encloses more area?',
        prediction: [
          {
            id: 'hexagon',
            label: 'The hexagon encloses more',
            feedback:
              'At R = 2, the square encloses 8 m² and the hexagon encloses 6√3 ≈ 10.39 m². Its new edges leave less unused space inside the reference circle.'
          },
          {
            id: 'same',
            label: 'They enclose the same area',
            feedback:
              'The shared radius fixes the reference circle, not the polygon area. Follow the changed corner count into nR² sin(2π/n)/2 and the different filled footprints.'
          },
          {
            id: 'square',
            label: 'The square encloses more',
            feedback:
              'The hexagon uses more, narrower center triangles, whose total is larger here: about 10.39 m² versus 8 m². Counting triangles alone does not determine their summed area.'
          }
        ],
        answerId: 'hexagon',
        start: { radius: 2, sides: 4 },
        finish: { radius: 2, sides: 6 },
        sweep: null,
        view: 'geometry',
        explanation:
          'A = nR² sin(2π/n)/2 gives 8 m² for four sides and 6√3 m² for six sides at R = 2 m. The radius stays fixed while the corner count changes from four to six.',
        insight:
          'A circumcircle is a common reference. Distinct polygons inside it can have different enclosed areas.',
        connection: {
          formula: 'A₄ = 8; A₆ = 6√3 ≈ 10.39',
          focus: ['sides', 'vertices', 'area'],
          visual:
            'Compare the four-corner reference with the six-corner filled floor. The radius is held at 2 m in both cases.',
          transfer: {
            question: 'Would a regular 12-sided floor of radius 2 m fill the entire circle?',
            answer: 'No. Its area is 12 m², still less than the circle’s 4π ≈ 12.57 m².'
          }
        }
      }
    ],
    'pythagorean-theorem': [
      {
        id: 'crate-diagonal-wider',
        title: 'Brace a wider crate',
        kicker: 'A diagonal combines two perpendicular lengths.',
        question:
          'A rectangular crate floor has a 3 m width and 4 m depth, with a 5 m diagonal brace. If only the width grows to 6 m, how long must the new diagonal be?',
        prediction: [
          {
            id: 'root52',
            label: '√52 m, about 7.21 m',
            feedback:
              'The squared perpendicular lengths add: c² = 6² + 4² = 52. The highlighted diagonal square therefore has area 52, giving c = √52 m.'
          },
          {
            id: 'ten',
            label: '10 m',
            feedback:
              'Adding 6 + 4 gives a route along two edges, rather than the straight diagonal. Use the two highlighted square areas: 36 + 16 = 52, then take the square root.'
          },
          {
            id: 'eight',
            label: '8 m',
            feedback:
              'Adding the 3 m width increase directly to the old 5 m diagonal treats diagonal length as a linear sum. Its squared value changes from 25 to 52, so the new length is about 7.21 m.'
          }
        ],
        answerId: 'root52',
        start: { a: 3, b: 4 },
        finish: { a: 6, b: 4 },
        sweep: { key: 'a', from: 3, to: 6, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'The old brace satisfies 3² + 4² = 25 = 5². The new crate needs c = √(6² + 4²) = √52 ≈ 7.21 m. The depth stays fixed while the width square grows.',
        insight:
          'The Pythagorean theorem adds squared perpendicular lengths; it does not add the lengths themselves.',
        connection: {
          formula: 'c = √(6² + 4²) = √52 ≈ 7.21 m',
          focus: ['aSquared', 'bSquared', 'cSquared'],
          visual:
            'Follow the changing horizontal-leg square into the diagonal’s square. The vertical-leg square stays at 16 m².',
          transfer: {
            question: 'For a 6 m by 6 m crate floor, is its diagonal 12 m?',
            answer: 'No. Its diagonal is √72 = 6√2 ≈ 8.49 m; 12 m is the two-edge route.'
          }
        }
      },
      {
        id: 'panel-diagonal-swap',
        title: 'Rehang the same panel',
        kicker: 'Swap width and height; compare the brace.',
        question:
          'Compare a 3 m wide, 4 m high rectangular panel with the same panel rehung 4 m wide and 3 m high. Does its diagonal brace need a different length?',
        prediction: [
          {
            id: 'same',
            label: 'No: it is still 5 m',
            feedback:
              'The two squared legs exchange places: 3² + 4² = 4² + 3² = 25. Watch the colored leg squares swap their areas while the diagonal square remains 25 m².'
          },
          {
            id: 'longer',
            label: 'Yes: it becomes longer',
            feedback:
              'The width increases by 1 m, but the height decreases by 1 m. Their squared contributions swap from 9 + 16 to 16 + 9, leaving the 5 m diagonal unchanged.'
          },
          {
            id: 'shorter',
            label: 'Yes: it becomes shorter',
            feedback:
              'The lower height does not act alone: the width becomes larger. Both squared contributions exchange places, so their sum stays 25 and the diagonal stays 5 m.'
          }
        ],
        answerId: 'same',
        start: { a: 3, b: 4 },
        finish: { a: 4, b: 3 },
        sweep: null,
        view: 'geometry',
        explanation:
          'The two installations have c² = 3² + 4² = 4² + 3² = 25. Rehanging exchanges which leg is called width; it does not change the panel or its diagonal.',
        insight:
          'Exchanging the perpendicular legs preserves their squared sum and the hypotenuse length.',
        connection: {
          formula: '3² + 4² = 4² + 3² = 25; c = 5 m',
          focus: ['aSquared', 'bSquared', 'cSquared'],
          visual:
            'The leg squares exchange their 9 m² and 16 m² areas. The square on the diagonal retains area 25 m².',
          transfer: {
            question: 'Do 2 m by 5 m and 5 m by 2 m panels also share a diagonal?',
            answer: 'Yes. Each diagonal is √(2² + 5²) = √29 m.'
          }
        }
      }
    ],
    'similar-triangles': [
      {
        id: 'shade-panel-double',
        title: 'Buy fabric for a larger shade',
        kicker: 'Two lengths enlarge, so area gains two factors.',
        question:
          'A triangular shade has a 3 m base, 4 m height and 6 m² area. A similar shade doubles every length. How much fabric does its flat triangular face need?',
        prediction: [
          {
            id: '24',
            label: '24 m²',
            feedback:
              'The new base is 6 m and the height is 8 m, so A = 6 × 8 / 2 = 24 m². The highlighted filled triangle has four times the reference area.'
          },
          {
            id: '12',
            label: '12 m²',
            feedback:
              'Doubling only one of base or height would double area. Similarity doubles both: 2 × 2 = 4, giving 6 × 4 = 24 m².'
          },
          {
            id: '18',
            label: '18 m²',
            feedback:
              'There are three edges, but the area law uses two perpendicular lengths. Follow k into k²: 6 × 2² = 24 m², rather than three times the original area.'
          }
        ],
        answerId: '24',
        start: { scale: 1 },
        finish: { scale: 2 },
        sweep: { key: 'scale', from: 1, to: 2, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'The reference area is 3 × 4 / 2 = 6 m². Uniform scale k = 2 gives A = 6k² = 24 m². The enlarged triangle keeps its angles while every edge doubles.',
        insight:
          'Similarity preserves shape. The length multiplier and area multiplier answer different questions.',
        connection: {
          formula: 'A = (3k)(4k)/2 = 6k²; A(2) = 24 m²',
          focus: ['scale', 'base', 'height', 'area'],
          visual:
            'Compare the enlarged filled triangle with the fixed reference outline. Both its horizontal base and perpendicular height grow.',
          transfer: {
            question: 'What is the area at length scale k = 1.5?',
            answer: '6 × 1.5² = 13.5 m². The length factor 1.5 gives area factor 2.25.'
          }
        }
      },
      {
        id: 'shade-template-half',
        title: 'Cut a half-size template',
        kicker: 'Half the edges does not mean half the fabric.',
        question:
          'A 6 m² triangular fabric pattern is reduced to half of every original length. What area does the smaller similar pattern cover?',
        prediction: [
          {
            id: '1-point-5',
            label: '1.5 m²',
            feedback:
              'Both base and height halve, giving area factor (1/2)² = 1/4. The filled triangle ends at one quarter of the reference area: 6/4 = 1.5 m².'
          },
          {
            id: '3',
            label: '3 m²',
            feedback:
              'Half the area would follow from halving just one dimension. Here both perpendicular dimensions halve, so the fabric area falls to 1.5 m².'
          },
          {
            id: '0-point-75',
            label: '0.75 m²',
            feedback:
              'One eighth is the result of three halved length factors in a volume. This flat pattern has two area factors, so it covers one quarter of 6 m².'
          }
        ],
        answerId: '1-point-5',
        start: { scale: 1 },
        finish: { scale: 0.5 },
        sweep: { key: 'scale', from: 1, to: 0.5, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'At k = 0.5 the base is 1.5 m and the height is 2 m. Their triangular area is 1.5 × 2 / 2 = 1.5 m², a quarter of the original 6 m².',
        insight: 'Reducing a planar shape uniformly applies the length factor twice in its area.',
        connection: {
          formula: 'A(0.5) = 6 × (0.5)² = 1.5 m²',
          focus: ['scale', 'areaFactor', 'area'],
          visual:
            'Watch the filled triangle shrink inside its unchanged reference. The scale-factor and area-factor readings separate one half from one quarter.',
          transfer: {
            question: 'What area remains at one quarter of each original length?',
            answer: '6 × (1/4)² = 6/16 = 0.375 m².'
          }
        }
      }
    ],
    'quadratic-optimization': [
      {
        id: 'garden-square-fence',
        title: 'Use the same fence more effectively',
        kicker: 'A fixed boundary can surround different areas.',
        question:
          'A rectangular garden has 20 m of fence. Change its width from 2 m to 5 m while keeping that perimeter. What area does the final garden enclose?',
        prediction: [
          {
            id: '25',
            label: '25 m²',
            feedback:
              'Half the perimeter is w + ℓ = 10 m. At width 5 m, the other side is also 5 m, so the highlighted square encloses 25 m².'
          },
          {
            id: '16',
            label: '16 m², unchanged',
            feedback:
              'The fence length stays 20 m, but the shape changes from 2 × 8 to 5 × 5. The area rises from 16 to 25 m² as the graph reaches its peak.'
          },
          {
            id: '50',
            label: '50 m²',
            feedback:
              'Multiplying 5 by the half-perimeter 10 counts too long a second side. The other side is 10 − 5 = 5 m, so area is 5 × 5 = 25 m².'
          }
        ],
        answerId: '25',
        start: { width: 2, perimeter: 20 },
        finish: { width: 5, perimeter: 20 },
        sweep: { key: 'width', from: 2, to: 5, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'The constraint gives ℓ = P/2 − w = 10 − w. The area changes from 2 × 8 = 16 m² to 5 × 5 = 25 m²; the square is the maximum for this rectangular, fixed-perimeter model.',
        insight:
          'A constraint connects variables. Increasing width makes the other side shorter; their product determines area.',
        connection: {
          formula: 'A(w) = w(10 − w); A(5) = 25 m²',
          focus: ['width', 'otherSide', 'area'],
          visual:
            'Follow width and the shrinking other side into the rectangle’s filled area and the parabola’s peak.',
          transfer: {
            question: 'With 24 m of fence, which rectangular dimensions maximize area?',
            answer: '6 m by 6 m, giving 36 m². Each square side is P/4.'
          }
        }
      },
      {
        id: 'garden-past-the-peak',
        title: 'Keep widening past the best shape',
        kicker: 'Matching endpoints can hide a rise and fall.',
        question:
          'Keep 20 m of fence and widen a garden from 3 m to 7 m. What happens to its area along that change?',
        prediction: [
          {
            id: 'rise-fall',
            label: 'Rises, then falls; ends at 21 m²',
            feedback:
              'The area is 3 × 7 = 21 m² at the start, peaks at 5 × 5 = 25 m², and ends at 7 × 3 = 21 m². Follow the point over the parabola’s crest.'
          },
          {
            id: 'always-rises',
            label: 'Keeps rising throughout',
            feedback:
              'After width 5 m, losing the other side outweighs gaining width. The highlighted rectangle narrows in the other direction, and its area falls from the 25 m² maximum.'
          },
          {
            id: 'always-same',
            label: 'Stays at 21 m² throughout',
            feedback:
              'The endpoints exchange their 3 m and 7 m sides, so their areas match. Between them, the 5 m square encloses 25 m²: equal endpoints do not make a flat path.'
          }
        ],
        answerId: 'rise-fall',
        start: { width: 3, perimeter: 20 },
        finish: { width: 7, perimeter: 20 },
        sweep: { key: 'width', from: 3, to: 7, durationMs: 4800 },
        view: 'geometry',
        explanation:
          'A(w) = w(10 − w) gives 21 m² at both w = 3 and w = 7, with maximum 25 m² at w = 5. The changing rectangle and the graph show the same constrained product.',
        insight:
          'Compare the path as well as the endpoints. An input can keep increasing while its output changes direction.',
        connection: {
          formula: 'A(3) = 21; A(5) = 25; A(7) = 21 m²',
          focus: ['width', 'area', 'optimumWidth', 'function:area'],
          visual:
            'Track the area point toward and then away from the maximum. The pinned graph marker keeps the starting width and area available for comparison.',
          transfer: {
            question: 'Do widths 4 m and 6 m give the same area with 20 m of fence?',
            answer: 'Yes. They give 4 × 6 = 6 × 4 = 24 m², on opposite sides of the maximum.'
          }
        }
      }
    ],
    'matrix-linear-map': [
      {
        id: 'grid-shear-area',
        title: 'Slant a printed grid',
        kicker: 'A point moves farther right without doubling the tile.',
        question:
          'A digital tile uses (x′, y′) = (x + by, y). Increase the shear b from 0 to 1. The point (1,1) moves to (2,1); what happens to the unit-square tile’s area?',
        prediction: [
          {
            id: 'same',
            label: 'It stays one square unit',
            feedback:
              'The top edge slides sideways while base and perpendicular height stay 1. The determinant is 1 × 1 − b × 0 = 1, so the highlighted parallelogram keeps area one.'
          },
          {
            id: 'double',
            label: 'It doubles',
            feedback:
              'The mapped x coordinate of this point doubles, but a coordinate is not an area factor. Read the tile and determinant: its base and perpendicular height still give area one.'
          },
          {
            id: 'zero',
            label: 'It collapses to zero',
            feedback:
              'The two mapped basis arrows are still independent. Their parallelogram has determinant one; a slanted tile has not collapsed into a line.'
          }
        ],
        answerId: 'same',
        start: matrix({ b: 0 }),
        finish: matrix({ b: 1 }),
        sweep: { key: 'b', from: 0, to: 1, durationMs: 4200 },
        view: 'geometry',
        explanation:
          'The map [[1,b],[0,1]] has determinant 1 for every b. The point’s horizontal coordinate changes from 1 to 2, while the unit square shears into a parallelogram of the same area.',
        insight:
          'Track which quantity the question asks for. A point coordinate, a vector length and an area factor can change differently under one map.',
        connection: {
          formula: 'det([[1,b],[0,1]]) = 1; (1,1) ↦ (1+b,1)',
          focus: ['b', 'determinant', 'area', 'mappedX'],
          visual:
            'Compare the sliding second basis arrow and mapped point with the filled unit-square image. Its perpendicular height stays fixed.',
          transfer: {
            question: 'If b becomes 2 instead, does this shear double the tile area?',
            answer:
              'No. The point (1,1) reaches (3,1), while the determinant and area factor remain one.'
          }
        }
      },
      {
        id: 'stamp-reflection-area',
        title: 'Flip a unit-square stamp',
        kicker: 'Signed orientation and unsigned area tell different stories.',
        question:
          'A stamp is mapped by (x′, y′) = (x, dy). Change d from 1 to −1. What is the final unsigned area of its unit-square image?',
        prediction: [
          {
            id: 'one-flipped',
            label: 'One square unit, with orientation reversed',
            feedback:
              'At d = −1, det A = −1 but unsigned area is |det A| = 1. The image passes through a line at d = 0, then opens on the other side with its orientation reversed.'
          },
          {
            id: 'negative',
            label: 'Negative one square unit',
            feedback:
              'The negative determinant records reversed orientation. Physical area uses its magnitude: |−1| = 1, so the final filled tile still has one square unit.'
          },
          {
            id: 'two',
            label: 'Two square units',
            feedback:
              'Traveling from d = 1 to d = −1 covers two units of parameter change, not an area factor of two. The final vertical scale has magnitude one, giving area one.'
          }
        ],
        answerId: 'one-flipped',
        start: matrix({ d: 1 }),
        finish: matrix({ d: -1 }),
        sweep: { key: 'd', from: 1, to: -1, durationMs: 4800 },
        view: 'geometry',
        explanation:
          'The diagonal map has determinant d and unsigned area factor |d|. Its area falls from 1 to 0 as d approaches 0, then returns to 1 at d = −1 with reversed orientation.',
        insight:
          'A negative determinant changes orientation. A zero determinant collapses area; a negative one does not make physical area negative.',
        connection: {
          formula: 'det A = d; area factor = |d|; |−1| = 1',
          focus: ['d', 'determinant', 'area', 'mappedY'],
          visual:
            'Follow the vertical basis arrow through zero. The filled parallelogram collapses and reopens on the opposite side; its color and determinant distinguish orientation.',
          transfer: {
            question: 'At d = −0.5, what are the area factor and orientation?',
            answer:
              'The area factor is 0.5 and orientation is reversed, because det A = −0.5 and |det A| = 0.5.'
          }
        }
      }
    ]
  };
  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  freeze(STORIES);
  const slugs = Object.freeze(Object.keys(STORIES)),
    EMPTY = Object.freeze([]);
  return Object.freeze({
    slugs,
    forSlug: slug =>
      typeof slug === 'string' && Object.hasOwn(STORIES, slug) ? STORIES[slug] : EMPTY
  });
});
