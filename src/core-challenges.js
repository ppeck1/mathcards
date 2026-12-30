/* Original core prediction paths, with answer-specific reasoning and scene cues. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasCoreChallenges = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DATA = {
    'function-composition': [
      {
        id: 'square-amplifier',
        title: 'Watch a square amplify',
        kicker: 'Small input. Bigger consequence.',
        question:
          'Move x from 1 to 3 through g(x) = 2x + 1, then square the result. How does the final area change?',
        prediction: [
          {
            id: 'more-than-triple',
            label: 'More than triples',
            feedback:
              'Yes. The inner machine changes 1 to 3 and 3 to 7; the outer square changes 9 to 49. Since 49 > 3 × 9, the final area grows more than threefold. Follow the intermediate frame into the larger output square.'
          },
          {
            id: 'triple',
            label: 'Exactly triples',
            feedback:
              'Tripling x would give 27 only if the final area were directly proportional to x. Here the shifted inner value is squared: (2 × 3 + 1)² = 49. Compare the output square with the pinned starting area 9.'
          },
          {
            id: 'less-than-triple',
            label: 'Less than triples',
            feedback:
              'The inner value grows by less than threefold, from 3 to 7, but it is then squared. The output grows from 9 to 49, which is more than triple. Follow the intermediate frame through the second transformation.'
          }
        ],
        answerId: 'more-than-triple',
        start: {
          a: 1,
          b: 0,
          c: 0,
          m: 2,
          n: 1,
          x: 1,
          order: 'f_after_g'
        },
        finish: {
          a: 1,
          b: 0,
          c: 0,
          m: 2,
          n: 1,
          x: 3,
          order: 'f_after_g'
        },
        sweep: {
          key: 'x',
          from: 1,
          to: 3,
          durationMs: 3600
        },
        view: 'geometry',
        explanation:
          'The intermediate value grows from 3 to 7. Squaring changes the output from 9 to 49: more than five times the original area, although x only triples. Watch the outer frame grow faster as x increases.',
        insight: 'A square measures area: doubling a side multiplies its area by four.',
        connection: {
          formula: 'f(g(x)) = (2x + 1)²; 9 → 49',
          focus: ['intermediate', 'output'],
          visual:
            'Follow the intermediate frame into the output square; the pin keeps the original area 9 visible.',
          transfer: {
            question:
              'If the intermediate side doubles from 3 to 6, what happens to its square area?',
            answer: 'The area changes from 9 to 36: four times as large, because (2 × 3)² = 4 × 3².'
          }
        }
      },
      {
        id: 'reverse-machines',
        title: 'Reverse the machines',
        kicker: 'Same ingredients. Different order.',
        question:
          'Keep x = 3 and swap the order of squaring and g(x) = 2x + 1. Does the final area grow, shrink, or stay the same?',
        prediction: [
          {
            id: 'shrink',
            label: 'It shrinks',
            feedback:
              'Yes, for this input. Applying g then f gives 49; applying f then g gives 19. Follow which operation encloses the +1 in each formula.'
          },
          {
            id: 'same',
            label: 'It stays the same',
            feedback:
              'Using the same two operations does not guarantee the same result. At x = 3, (2x + 1)² = 49 but 2x² + 1 = 19. The changed output frame records the effect of reversing the order.'
          },
          {
            id: 'grow',
            label: 'It grows',
            feedback:
              'For this example, reversing the order makes the result smaller: 49 becomes 19. Squaring first leaves the doubling and +1 outside the square. This direction of change is a fact about these functions and this input.'
          }
        ],
        answerId: 'shrink',
        start: {
          a: 1,
          b: 0,
          c: 0,
          m: 2,
          n: 1,
          x: 3,
          order: 'f_after_g'
        },
        finish: {
          a: 1,
          b: 0,
          c: 0,
          m: 2,
          n: 1,
          x: 3,
          order: 'g_after_f'
        },
        sweep: null,
        view: 'geometry',
        explanation:
          'Doing g first gives (2 × 3 + 1)² = 49. Squaring first gives 2 × 3² + 1 = 19. The output area shrinks from 49 to 19 because the +1 is no longer inside the square.',
        insight:
          'Composition preserves the order of the machines. Reversing them can change both the path and the result.',
        connection: {
          formula: 'f(g(3)) = 7² = 49; g(f(3)) = 2 × 9 + 1 = 19',
          focus: ['intermediate', 'output'],
          visual:
            'Follow the two machine stages and compare the output area with the starting pin.',
          transfer: {
            question: 'Do these two orders ever agree? Try x = 0 in both formulas.',
            answer:
              'Yes. Both give 1 at x = 0. Agreement at one input does not make the two functions equal everywhere.'
          }
        }
      },
      {
        id: 'sign-mirror',
        title: 'Two signs, one area',
        kicker: 'Shrink. Cross zero. Grow again.',
        question:
          'Move x from −2 to 1 through g(x) = 2x + 1, then square. How will the final area compare with its starting area?',
        prediction: [
          {
            id: 'same-area',
            label: 'Same final area',
            feedback:
              'Yes. The intermediate values −3 and +3 both square to 9. The shrinking and growing frame reveals the zero between these equal endpoints.'
          },
          {
            id: 'larger-area',
            label: 'Larger final area',
            feedback:
              'The input increases, but the intermediate value moves from −3 to +3. Their squares are equal: 9 and 9. Watch the frame shrink to zero at x = −0.5 before growing again.'
          },
          {
            id: 'negative-area',
            label: 'A negative final value',
            feedback:
              'The intermediate value starts negative, but squaring it gives a nonnegative output. Both (−3)² and 3² equal 9; the intermediate sign mark carries information the area cannot retain.'
          }
        ],
        answerId: 'same-area',
        start: {
          a: 1,
          b: 0,
          c: 0,
          m: 2,
          n: 1,
          x: -2,
          order: 'f_after_g'
        },
        finish: {
          a: 1,
          b: 0,
          c: 0,
          m: 2,
          n: 1,
          x: 1,
          order: 'f_after_g'
        },
        sweep: {
          key: 'x',
          from: -2,
          to: 1,
          durationMs: 4800
        },
        view: 'geometry',
        explanation:
          'The intermediate value moves from −3 to +3, and both square to 9. On the way, the output shrinks to zero at x = −0.5 and then grows again. Equal endpoint areas can hide a dramatic journey.',
        insight:
          'Squaring keeps magnitude but loses the sign. Follow the intermediate value to see what the final square hides.',
        connection: {
          formula: 'g(−2) = −3; g(1) = 3; (−3)² = 3² = 9',
          focus: ['x', 'intermediate', 'output'],
          visual:
            'The signed intermediate value crosses zero while the nonnegative output frame shrinks and regrows.',
          transfer: {
            question:
              'What input makes the intermediate value, and therefore the output area, exactly zero?',
            answer: 'x = −0.5, since 2 × (−0.5) + 1 = 0 and 0² = 0.'
          }
        }
      }
    ],
    'real-logarithm': [
      {
        id: 'doubling-step',
        title: 'Double it. Add one.',
        kicker: 'Multiplication becomes distance.',
        question: 'Double the argument from 8 to 16 with base 2. What happens to the exponent?',
        prediction: [
          {
            id: 'add-one',
            label: 'Adds 1: 3 → 4',
            feedback:
              'Yes. 2³ = 8 and 2⁴ = 16, so doubling the argument moves the exponent one step along the ruler.'
          },
          {
            id: 'double',
            label: 'Doubles: 3 → 6',
            feedback:
              'Doubling the argument does not double its logarithm. Doubling the exponent from 3 to 6 would give 2⁶ = 64. Here 16 = 2⁴, so the marker moves from 3 to 4.'
          },
          {
            id: 'unchanged',
            label: 'Stays at 3',
            feedback:
              'Keeping exponent 3 would keep the power at 8. The new argument 16 needs exponent 4, one step farther along the exponent ruler.'
          }
        ],
        answerId: 'add-one',
        start: {
          base: 2,
          argument: 8
        },
        finish: {
          base: 2,
          argument: 16
        },
        sweep: {
          key: 'argument',
          from: 8,
          to: 16,
          durationMs: 3600
        },
        view: 'geometry',
        explanation:
          '2³ = 8 and 2⁴ = 16. Doubling the argument adds exactly one to its base-2 logarithm: 3 becomes 4. Multiplying by the base always moves one exponent step.',
        insight:
          'On a logarithmic ruler, equal ratios produce equal distances. Equal additions to the argument do not.',
        connection: {
          formula: 'log₂(16) = log₂(8) + 1 = 4',
          focus: ['argument', 'output'],
          visual:
            'Match the argument marker at 16 to the exponent marker at 4, with the starting pin at 3.',
          transfer: {
            question: 'If the argument doubles once more to 32, where does the exponent marker go?',
            answer:
              'To 5, because 2⁵ = 32. Each multiplication by 2 adds one base-2 logarithm step.'
          }
        }
      },
      {
        id: 'backward-base',
        title: 'The ladder runs backward',
        kicker: 'A smaller base reverses direction.',
        question:
          'Use base 0.5 and double the argument from 8 to 16. Which way does the exponent move?',
        prediction: [
          {
            id: 'minus-one',
            label: 'Down by 1: −3 → −4',
            feedback:
              'Yes. (1/2)⁻³ = 8 and (1/2)⁻⁴ = 16. Moving one exponent step downward doubles the power for this base.'
          },
          {
            id: 'plus-one',
            label: 'Up by 1: −3 → −2',
            feedback:
              'With base 1/2, increasing the exponent halves the power. Exponent −2 would give 4, not 16. The required exponent moves from −3 down to −4.'
          },
          {
            id: 'positive',
            label: 'Becomes positive',
            feedback:
              'Positive powers of 1/2 are below 1. The arguments 8 and 16 are above 1, so their exponents are negative; the larger argument needs the more negative exponent.'
          }
        ],
        answerId: 'minus-one',
        start: {
          base: 0.5,
          argument: 8
        },
        finish: {
          base: 0.5,
          argument: 16
        },
        sweep: {
          key: 'argument',
          from: 8,
          to: 16,
          durationMs: 3600
        },
        view: 'geometry',
        explanation:
          '0.5⁻³ = 8 and 0.5⁻⁴ = 16. The argument grows, but the exponent decreases from −3 to −4. With a base between 0 and 1, increasing the exponent makes the power smaller.',
        insight:
          'The base controls the direction of the logarithm. A larger argument can require a smaller exponent.',
        connection: {
          formula: 'log₀.₅(8) = −3; log₀.₅(16) = −4',
          focus: ['base', 'argument', 'output'],
          visual:
            'Watch the argument grow while its exponent marker moves in the opposite direction.',
          transfer: {
            question: 'With the same base 1/2, what exponent gives argument 4?',
            answer:
              '−2, since (1/2)⁻² = 4. Halving the argument from 8 to 4 adds one to this exponent.'
          }
        }
      },
      {
        id: 'half-exponent',
        title: 'Find the half step',
        kicker: 'The spaces between powers matter.',
        question: 'Move the argument from 1 to √2 with base 2. How far does the exponent travel?',
        prediction: [
          {
            id: 'half',
            label: 'Half an exponent step',
            feedback:
              'Yes. 2^(1/2) = √2, so the exponent moves from 0 to 0.5. It is halfway between the power levels 1 and 2 in exponent space.'
          },
          {
            id: 'one',
            label: 'One exponent step',
            feedback:
              'A whole exponent step from 0 to 1 would make the argument 2. The argument √2 is only a half step, because (√2)² = 2.'
          },
          {
            id: 'two',
            label: 'Two exponent steps',
            feedback:
              'Two exponent steps from 0 would make the argument 4. The endpoint √2 is 2⁰·⁵, so the ruler moves only half a step.'
          }
        ],
        answerId: 'half',
        start: {
          base: 2,
          argument: 1
        },
        finish: {
          base: 2,
          argument: 1.4142135623730951
        },
        sweep: {
          key: 'argument',
          from: 1,
          to: 1.4142135623730951,
          durationMs: 3600
        },
        view: 'geometry',
        explanation:
          '2⁰ = 1 and 2⁰·⁵ = √2. The logarithm moves from 0 to 0.5. Halfway in exponent space is the geometric mean √(1 × 2), rather than the arithmetic midpoint 1.5.',
        insight:
          'Fractional exponents fill the ladder continuously. A half step means multiplying by √2.',
        connection: {
          formula: '2⁰ = 1; 2⁰·⁵ = √2; log₂(√2) = 0.5',
          focus: ['argument', 'output'],
          visual: 'The continuous exponent ruler places √2 halfway between exponents 0 and 1.',
          transfer: {
            question: 'Where is √8 on the same base-2 exponent ruler?',
            answer:
              'At 1.5, since √8 = √(2³) = 2¹·⁵. It lies halfway between the power levels 2 and 4 in exponent space.'
          }
        }
      }
    ],
    derivative: [
      {
        id: 'flatten-at-origin',
        title: 'Chase a vanishing slope',
        kicker: 'The triangle shrinks. Its direction settles.',
        question: 'For x³ at a = 0, shrink h from 1 to 0.01. Where does the secant slope head?',
        prediction: [
          {
            id: 'zero',
            label: 'Toward 0',
            feedback:
              'Yes. At a = 0 the finite secant is h³/h = h² for h ≠ 0. As the run shrinks, its slope approaches 0 and the secant aligns with the horizontal tangent.'
          },
          {
            id: 'one',
            label: 'It stays at 1',
            feedback:
              'The slope is 1 only at the starting h = 1. Shrinking h changes the quotient to h²; at h = 0.01 it is 0.0001. Compare the orange secant with the horizontal analytic tangent.'
          },
          {
            id: 'infinity',
            label: 'It keeps growing',
            feedback:
              'Both rise and run shrink, but their ratio does not grow here. The rise is h³ and the run is h, leaving h², which tends to 0.'
          }
        ],
        answerId: 'zero',
        start: {
          preset: 'cubic',
          a: 0,
          h: 1
        },
        finish: {
          preset: 'cubic',
          a: 0,
          h: 0.01
        },
        sweep: {
          key: 'h',
          from: 1,
          to: 0.01,
          durationMs: 4800
        },
        view: 'graph',
        explanation:
          'At the origin, the secant slope for x³ is h². Shrinking h from 1 to 0.01 changes the slope from 1 to 0.0001, approaching the tangent slope 0. Every step in this run keeps h nonzero, so the secant remains defined.',
        insight:
          'A derivative is a limiting slope. The direction of a shrinking rise/run triangle can settle even as both sides vanish.',
        connection: {
          formula: '[h³ − 0]/h = h² → 0 as h → 0, h ≠ 0',
          focus: ['h', 'rise', 'output', 'analytic'],
          visual:
            'Follow the finite rise/run triangle as the orange secant approaches the horizontal analytic tangent.',
          transfer: {
            question: 'What is the finite slope at h = −0.1, still with a = 0?',
            answer:
              '0.01: h² is positive on either side. The limiting slope is 0, although the finite quotient at h = 0 remains undefined.'
          }
        }
      },
      {
        id: 'climb-cubic',
        title: 'Climb into the steep part',
        kicker: 'Same step. A changing landscape.',
        question: 'On x³, keep h = 0.1 and move a from 1 to 2. What happens to the tangent slope?',
        prediction: [
          {
            id: 'quadruple',
            label: 'It quadruples',
            feedback:
              'Yes. The analytic tangent slope 3a² changes from 3 to 12 when a doubles from 1 to 2. The finite secant is shown separately and is not exactly that tangent.'
          },
          {
            id: 'double',
            label: 'It doubles',
            feedback:
              'Doubling the location does not merely double this tangent slope. Because a is squared in 3a², the tangent slope quadruples: 3 → 12.'
          },
          {
            id: 'same',
            label: 'It stays the same',
            feedback:
              'A fixed horizontal step h does not fix the slope on a curved graph. At a = 2, the same run produces a larger rise; the tangent slope is 12 instead of 3.'
          }
        ],
        answerId: 'quadruple',
        start: {
          preset: 'cubic',
          a: 1,
          h: 0.1
        },
        finish: {
          preset: 'cubic',
          a: 2,
          h: 0.1
        },
        sweep: {
          key: 'a',
          from: 1,
          to: 2,
          durationMs: 4200
        },
        view: 'graph',
        explanation:
          'The tangent slope is 3a²: it rises from 3 to 12, exactly four times as steep. With the same finite h = 0.1, the secant changes from 3.31 to 12.61. A finite secant and the tangent are related, but their values differ.',
        insight:
          'Changing the location changes the local steepness. Holding the horizontal step fixed makes that change visible in the rise.',
        connection: {
          formula: 'f′(a) = 3a²; f′(1) = 3; f′(2) = 12',
          focus: ['analytic', 'h', 'rise'],
          visual:
            'Compare the analytic tangent with the separate finite secant; the fixed run produces a larger rise higher on the cubic.',
          transfer: {
            question: 'If a becomes 3, what is the analytic tangent slope?',
            answer:
              '27, from 3 × 3². It is nine times the tangent slope at a = 1; a finite secant still depends on h.'
          }
        }
      },
      {
        id: 'corner-disagreement',
        title: 'A corner refuses to agree',
        kicker: 'Approach from the other side.',
        question:
          'For |x| at a = 0, switch from h = −0.1 to h = +0.1. Can the two sides share one tangent slope?',
        prediction: [
          {
            id: 'disagree',
            label: 'No: −1 and +1 disagree',
            feedback:
              'Yes. The left secant has slope −1 and the right secant has slope +1. Those one-sided limits disagree, so no ordinary two-sided derivative exists at the corner.'
          },
          {
            id: 'zero',
            label: 'Yes: their average is 0',
            feedback:
              'Averaging −1 and +1 gives 0, but a derivative requires both one-sided limits to agree. The graph has two directions at the corner; their average does not create a tangent.'
          },
          {
            id: 'one',
            label: 'Yes: both slopes are +1',
            feedback:
              'The right-hand slope is +1, while the left-hand slope is −1. Follow the secant on each side of the corner rather than assigning the right-hand value to both sides.'
          }
        ],
        answerId: 'disagree',
        start: {
          preset: 'absolute',
          a: 0,
          h: -0.1
        },
        finish: {
          preset: 'absolute',
          a: 0,
          h: 0.1
        },
        sweep: null,
        view: 'graph',
        explanation:
          'The left-hand secant slope is −1 and the right-hand slope is +1. These values persist however close each point comes to the corner. Their disagreement means |x| has no two-sided derivative at 0; averaging them does not create one.',
        insight:
          'A sharp corner can have two clear one-sided slopes and still have no single derivative.',
        connection: {
          formula: 'h < 0: |h|/h = −1; h > 0: |h|/h = +1',
          focus: ['h', 'output'],
          visual:
            'The secant jumps between the two valid sides; it never claims a finite quotient at h = 0.',
          transfer: {
            question: 'Does using h = −0.001 and +0.001 make the two slopes agree?',
            answer: 'No. They are still exactly −1 and +1. Smaller steps do not remove the corner.'
          }
        }
      }
    ],
    'ratio-scale': [
      {
        id: 'dinner-batch',
        title: 'Make room for two more',
        kicker: 'Equal portions. A larger batch.',
        question:
          'A recipe uses 300 g of flour for four equal portions. How much will six portions need?',
        prediction: [
          {
            id: '450-grams',
            label: '450 g: one and a half batches',
            feedback:
              'Yes. Six portions need 6 × 75 g = 450 g. Each equal portion keeps the same ingredient amount while the batch grows by 50%.'
          },
          {
            id: '600-grams',
            label: '600 g: two batches',
            feedback:
              '600 g would make eight equal portions at 75 g each. Going from four portions to six multiplies the batch by 6/4 = 1.5, rather than doubling it.'
          },
          {
            id: '300-grams',
            label: '300 g: the same batch',
            feedback:
              'Keeping 300 g while making six portions would reduce each portion to 50 g. To preserve the recipe at 75 g per portion, increase the batch to 450 g.'
          }
        ],
        answerId: '450-grams',
        start: {
          servings: 4,
          amount: 300,
          baseServings: 4
        },
        finish: {
          servings: 6,
          amount: 300,
          baseServings: 4
        },
        sweep: {
          key: 'servings',
          from: 4,
          to: 6,
          durationMs: 4200
        },
        view: 'geometry',
        explanation:
          'Six is 1.5 times four, so scale the flour by 1.5 too: 300 × (6/4) = 450 g. The amount per equal portion stays 75 g. Fractional inputs during the animation represent portion-equivalents, not fractions of people.',
        insight:
          'Direct proportion preserves the amount per unit. Increasing portions by 50% increases this ingredient amount by 50% under the recipe assumptions.',
        connection: {
          formula: '300 g × (6/4) = 450 g; 450 g / 6 = 75 g',
          focus: ['servings', 'output', 'perServing'],
          visual:
            'Compare the total ingredient bar with the equal portions; the amount per portion remains fixed.',
          transfer: {
            question:
              'How much flour would ten equal portions need under the same recipe assumptions?',
            answer:
              '750 g: ten portions × 75 g each. This uses direct proportion and unchanged portion size.'
          }
        }
      }
    ],
    'linear-model': [
      {
        id: 'five-minute-fill',
        title: 'Keep the starting water',
        kicker: 'What is there, plus what arrives.',
        question:
          'A tank starts with 20 L and gains 4 L each minute. With no outflow, how much is in it after five minutes?',
        prediction: [
          {
            id: '40-liters',
            label: '40 L in total',
            feedback:
              'Yes. The tap adds 4 × 5 = 20 L to the 20 L already in the tank. The two parts of the filled shape total 40 L.'
          },
          {
            id: '20-liters',
            label: '20 L in total',
            feedback:
              '20 L is the added water alone. The tank already contained another 20 L, so include both parts: 20 + 20 = 40 L.'
          },
          {
            id: '100-liters',
            label: '100 L in total',
            feedback:
              'Multiplying the starting 20 L by five would count that starting amount repeatedly. Only the rate is multiplied by time: 20 + 4 × 5 = 40 L.'
          }
        ],
        answerId: '40-liters',
        start: {
          initial: 20,
          rate: 4,
          time: 0
        },
        finish: {
          initial: 20,
          rate: 4,
          time: 5
        },
        sweep: {
          key: 'time',
          from: 0,
          to: 5,
          durationMs: 4800
        },
        view: 'geometry',
        explanation:
          'The tap contributes 4 × 5 = 20 L. Add the 20 L already present to get 40 L. The animation assumes a constant rate, no loss and enough tank capacity; it separates initial water from added water.',
        insight:
          'A constant rate preserves equal additions over equal time intervals. The starting amount is counted once, regardless of how long the tap runs.',
        connection: {
          formula: 'V(t) = 20 + 4t; V(5) = 40 L',
          focus: ['initial', 'increment', 'output'],
          visual: 'The starting-water part stays fixed; only the added-water part grows with time.',
          transfer: {
            question:
              'After eight minutes, how much water is present with the same rate and no loss?',
            answer:
              '52 L, from 20 + 4 × 8. This still assumes sufficient tank capacity and a constant inflow.'
          }
        }
      }
    ],
    'exponential-change': [
      {
        id: 'three-photo-passes',
        title: 'Keep 80%, three times',
        kicker: 'The same percentage. A new current size.',
        question:
          'A photo begins 1200 px wide. After three resizes, each keeping 80% of the current width, what is its ideal width before pixel rounding?',
        prediction: [
          {
            id: '614-point-4',
            label: '614.4 px',
            feedback:
              'Yes. Each pass multiplies the current width by 0.8: 1200 → 960 → 768 → 614.4 px before rounding.'
          },
          {
            id: '480',
            label: '480 px',
            feedback:
              '480 px subtracts 20% of the original width three times. Each pass instead removes 20% of the current width, so the reductions become smaller: 1200 × 0.8³ = 614.4 px.'
          },
          {
            id: '960',
            label: '960 px',
            feedback:
              '960 px is the width after the first pass. Apply the multiplier twice more to get 768 and then 614.4 px.'
          }
        ],
        answerId: '614-point-4',
        start: {
          initial: 1200,
          factor: 0.8,
          time: 0
        },
        finish: {
          initial: 1200,
          factor: 0.8,
          time: 3
        },
        sweep: {
          key: 'time',
          from: 0,
          to: 3,
          durationMs: 4800
        },
        view: 'geometry',
        explanation:
          'The ideal widths are 1200 → 960 → 768 → 614.4 px: 1200 × 0.8³. With final nearest-integer rounding, export at 614 px. Whole pass markers are completed resizes; the smooth fractional positions are geometric interpolation, not fractionally executed image operations.',
        insight:
          'A constant multiplier preserves ratios. Later 20% reductions remove fewer pixels because the current image is smaller; ideal width, actual pixel rounding and image quality are different quantities.',
        connection: {
          formula: 'W(n) = 1200 × 0.8ⁿ; W(3) = 614.4 px',
          focus: ['time', 'output', 'factor'],
          visual:
            'Use the whole pass markers to follow completed resizes; the pinned frame retains the original width.',
          transfer: {
            question: 'What is the ideal width after a fourth pass, before any pixel rounding?',
            answer:
              '491.52 px, from 614.4 × 0.8. Whole-pass values represent completed operations; fractional animation positions are geometric interpolation.'
          }
        }
      }
    ]
  };
  function freeze(value) {
    if (value && typeof value === 'object') {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  freeze(DATA);
  const EMPTY = Object.freeze([]),
    slugs = Object.freeze(Object.keys(DATA));
  return Object.freeze({
    slugs,
    forSlug(slug) {
      return Object.hasOwn(DATA, slug) ? DATA[slug] : EMPTY;
    }
  });
});
