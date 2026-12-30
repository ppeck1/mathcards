# Phase 2 · Mobile Story readability

This local 0.34.0 candidate covers **53 Story diagrams**. The
[Phase 1 review](PHASE_1_READINESS_MATRIX.md) identified 32, including 14
on the suggested paths. The [320 px follow-up](#follow-up-at-320-px)
addresses the other 21. The live site and portfolio are unchanged.

## What changed

The player picks a narrow drawing when the Story panel is under 480 CSS pixels.
The same evaluated values feed the drawing, the calculation and the selected
story step. There is one slider per variable above the drawing. The diagram
shows the result and the full reading remains available to assistive technology.
Fixed scales keep a change in length, area or position visible during a drag.
Wide scenes, Workbench and storage formats keep their existing contracts.

[Ratio & Scale](../START_HERE.html#card/ratio-scale) compares two batches on one
scale. At six portions the second jar holds 450 g, one and a half times the
original 300 g. In [Fractal geometry](../START_HERE.html#card/fractal-geometry),
choose **Refine to level 5**, zoom twice and choose **Compare repeating edges**.
The original, one third and one ninth now stack vertically at the same width.

## First pass across 32 lessons

Measurements use CSS pixels after the SVG screen transform. The before column
uses the original whole-library review of opening scenes at 390 px. The phone
sweep checks more states, including the ends of each slider, two intermediate
positions, playback, a chaos step and 9× fractal comparisons.

| Opening Story at 390 px | Lessons | Labels below 8 px before → now | Smallest label before → now |
|---|---:|---:|---:|
| Suggested paths | 14 | 154 → 0 | 4.62 → 16.45 px |
| Other flagged lessons | 18 | 294 → 0 | 3.69 → 15.36 px |
| Combined | 32 | 448 → 0 | 3.69 → 15.36 px |

All 367 opening routes fit the page at 320 and 390 px. At 390 px the count
of Story labels below 10 px fell from 485 to zero. The compact scenes had
no detected text overlaps or labels outside the diagram in 808 sampled
states across the four widths.

| Viewport | Opening routes | Compact states | Compact labels measured | Smallest compact label |
|---|---:|---:|---:|---:|
| 320 px | 367 | 202 | 1,689 | 12.60 px |
| 375 px | 32 | 202 | 1,689 | 14.77 px |
| 390 px | 367 | 202 | 1,689 | 15.36 px |
| 430 px | 32 | 202 | 1,689 | 16.93 px |

## Suggested paths first

The 390 px columns compare opening scenes. The last size column includes all
sampled states at 320 px. All sizes are CSS pixels.

| Lesson | Below 8 px before | Before at 390 | Now at 390 | Minimum at 320 | What to look for |
|---|---:|---:|---:|---:|---|
| [Ratio & scale](../START_HERE.html#card/ratio-scale) | 8 | 4.62 | 17.55 | 14.40 | Paired jars share a mass scale |
| [Linear models](../START_HERE.html#card/linear-model) | 12 | 4.62 | 17.55 | 14.40 | Starting level, water added and total beside the tank |
| [Exponential change](../START_HERE.html#card/exponential-change) | 10 | 4.62 | 17.55 | 14.40 | Original frame, moving edge and export width |
| [Real logarithm](../START_HERE.html#card/real-logarithm) | 8 | 4.62 | 17.55 | 14.40 | Photographs and a linear light scale with a 1× tick |
| [Function](../START_HERE.html#card/function) | 3 | 6.93 | 17.55 | 14.40 | Raw input and display value above the calibration line |
| [Function composition](../START_HERE.html#card/function-composition) | 9 | 5.08 | 17.55 | 14.40 | Grid, border and area with one side bracket |
| [Derivative at a point](../START_HERE.html#card/derivative) | 16 | 5.08 | 17.55 | 14.40 | Position and average speed separated from instantaneous speed |
| [The Pythagorean theorem](../START_HERE.html#card/pythagorean-theorem) | 7 | 4.62 | 16.45 | 13.50 | Three squares and a color-matched area sum |
| [Bayes’ theorem](../START_HERE.html#card/bayes-theorem) | 12 | 5.08 | 16.45 | 13.50 | Whole batch and flagged group on separate scales |
| [Vectors](../START_HERE.html#card/vector) | 13 | 5.08 | 16.45 | 13.50 | Component steps and diagonal on an equal-unit grid |
| [Linear combinations](../START_HERE.html#card/linear-combination) | 13 | 5.08 | 16.45 | 13.50 | Weighted arrows and a separate result line |
| [Matrix linear maps](../START_HERE.html#card/matrix-linear-map) | 10 | 5.08 | 16.45 | 13.50 | Sheared grid and coordinates outside the plot |
| [Determinant](../START_HERE.html#card/determinant) | 10 | 5.08 | 16.45 | 13.50 | Reference and transformed tiles with orientation and area |
| [Sets and membership](../START_HERE.html#card/set) | 23 | 5.54 | 16.45 | 13.50 | Peg columns align A, B and their intersection |

## Other flagged lessons

| Lesson | Below 8 px before | Before at 390 | Now at 390 | Minimum at 320 | What to look for |
|---|---:|---:|---:|---:|---|
| [Bases and coordinates](../START_HERE.html#card/basis) | 14 | 5.08 | 16.45 | 13.50 | Target vector and weights on separate lines |
| [Chain rule](../START_HERE.html#card/chain-rule) | 15 | 5.08 | 16.45 | 13.50 | Panel area and a separate bar for its rate of change |
| [Chaos theory](../START_HERE.html#card/chaos-theory) | 21 | 4.62 | 15.36 | 12.60 | Two paths and gap history with a shared cursor |
| [Complex numbers & transformations](../START_HERE.html#card/complex-multiplication) | 23 | 4.16 | 16.45 | 13.50 | Multiplier, product and projection guides |
| [Computational complexity: a linear scan](../START_HERE.html#card/computational-complexity) | 46 | 3.69 | 15.36 | 12.60 | Record tiles with two time bars on one scale |
| [Exponentiation](../START_HERE.html#card/exponentiation) | 2 | 6.93 | 17.55 | 14.40 | Squares compare areas at different levels |
| [Fractal geometry](../START_HERE.html#card/fractal-geometry) | 9 | 4.62 | 16.45 | 13.50 | Zoom locator with vertically stacked edge comparisons |
| [Graph theory & shortest paths](../START_HERE.html#card/graph-theory) | 17 | 4.62 | 16.45 | 13.50 | Route times below the network, including ties |
| [Dot product](../START_HERE.html#card/inner-product) | 12 | 5.08 | 16.45 | 13.50 | Projection and angle below the vectors |
| [Integrals & accumulation](../START_HERE.html#card/integral-accumulation) | 21 | 4.16 | 15.36 | 12.60 | Velocity area and cart on one time-controlled display |
| [Limit](../START_HERE.html#card/limit) | 2 | 6.93 | 17.55 | 14.40 | Two probes with the missing point centered |
| [Matrix products and order](../START_HERE.html#card/matrix-product) | 12 | 5.08 | 16.45 | 13.50 | Both multiplication orders under the drawing |
| [Probability & expectation](../START_HERE.html#card/probability) | 25 | 4.62 | 15.36 | 12.60 | Seven bars, percentages and an expectation marker |
| [Quadratics & optimization](../START_HERE.html#card/quadratic-optimization) | 17 | 4.16 | 15.36 | 12.60 | Garden beside its area curve |
| [Resonance & driven motion](../START_HERE.html#card/resonance) | 20 | 4.62 | 15.36 | 12.60 | Drive ratio and response below a fixed curve |
| [Signed accumulation](../START_HERE.html#card/signed-accumulation) | 2 | 6.93 | 17.55 | 14.40 | Positive and negative areas with net and total distance |
| [Vectors & rotation](../START_HERE.html#card/vector-rotation) | 21 | 4.16 | 16.45 | 13.50 | Fixed-radius arm with endpoint coordinates below |
| [Wave interference](../START_HERE.html#card/wave-interference) | 15 | 4.62 | 17.55 | 14.40 | Components above their sum and a shared probe |

## First pass interaction and delivery

| Check | Result |
|---|---|
| Resize without losing work | All 32 kept the same inputs, result, current step and inspector settings through 390 → 1366 → 390 px. |
| Notebook | Three synthetic captures reopened identically. Ratio & Scale returned to 5.95 portions and 446.25 g. Chaos kept its expanded calculation at generation 17. Fractal geometry kept level 5, 9× zoom and the comparison. |
| Upper limit | The Wave Interference slider now stays in range at 2π even if Chrome rounds the input string slightly upward. |
| Text wrapping | The first packaged check caught overflow in five lessons. Long equations in the Meaning and Grammar paragraphs now wrap. Both library-wide sweeps passed on the rebuilt package. |
| Offline | All 32 opened from the standalone file at 320 px with networking disabled. Offline bytes match the local build manifest. |
| Local browser | 40 checks passed. All nine fresh launches of Explore, Ratio & Scale and Workbench met the 1,500 ms second-frame budget, at 784.8–919.5 ms on loopback. |
| Automated validation | The full pass had 2,033 JavaScript and 65 pipeline tests, 6,861 numeric and navigation cases, and zero unresolved notation occurrences. After the layout refinements and two additional geometry tests, 94 focused tests passed. The final JavaScript bootstrap measurement was 557.2 ms. |
| Scope | Local builds only. The 367 cards, 3,613 index entries, canonical content hash, settings and backup schema versions are unchanged. |

See the [browser evidence](PHASE_2_BROWSER.json) and the
[repeatable checks](BROWSER_REVIEW.md). Startup timings are local desktop
measurements. They exclude mobile network delays.

## Follow-up at 320 px

**All 21 additional lessons now pass.** At 320 px the number of opening
Story labels under 10 px fell from 104 to zero across all 367 lessons.
The 21 use their existing compact drawings. Each has at least 12 px type
in the sampled states. At phone widths, a long control label can wrap
while its value stays clear of the keyboard focus ring.

Try [Expected value](../START_HERE.html#card/expected-value). Set the
two-book share to 0.45. The three bars read 27.5%, 50% and 22.5%.
The balance point moves to 0.95 books because 0 + 0.5 + 0.45 = 0.95.
The percentage scale stays between the first two bars.

The baseline counts and sizes come from the previous opening scenes.
The new minima include slider changes and playback. All sizes are CSS pixels.

| Lesson | Below 10 px before | Before at 320 | Minimum now at 320 | What to look for |
|---|---:|---:|---:|---|
| [Countability and enumeration](../START_HERE.html#card/countability) | 26 | 8.80 | 12.00 | Larger numbers inside each ticket and shelf position |
| [Stability of an equilibrium](../START_HERE.html#card/stability) | 11 | 9.60 | 12.80 | Step numbers and displacement scale stay readable on either side of zero |
| [Open sets and neighborhoods](../START_HERE.html#card/open-set) | 10 | 9.60 | 12.00 | Distances sit above the moving circles and point labels have a dark outline |
| [Joint probability distributions](../START_HERE.html#card/joint-distribution) | 8 | 8.80 | 12.00 | Larger cell values with row and column totals alongside the grid |
| [Variance and standard deviation](../START_HERE.html#card/variance) | 7 | 8.80 | 12.00 | Signed differences and squared areas occupy separate rows |
| [Boltzmann populations: a group and its microstates](../START_HERE.html#card/boltzmann-populations) | 5 | 9.60 | 12.00 | Energy levels and group probabilities have separate labels |
| [Expected value](../START_HERE.html#card/expected-value) | 5 | 8.80 | 12.00 | Percentage scale between bars and a separate balance marker |
| [Ideal mixing entropy and its free-energy change](../START_HERE.html#card/ideal-mixing-entropy) | 4 | 9.60 | 12.00 | Separate scales for amounts, temperature, entropy and free energy |
| [An artificial neuron](../START_HERE.html#card/artificial-neuron) | 3 | 9.60 | 12.00 | Each circle has its own value and caption |
| [Discrete entropy](../START_HERE.html#card/entropy) | 3 | 8.80 | 12.00 | Each row lines up probability, surprise and contribution |
| [Finite-state machines and configurations](../START_HERE.html#card/finite-state-machine) | 3 | 9.60 | 12.00 | Loop labels sit inside the diagram with room for the next symbol |
| [A Hebbian weight update](../START_HERE.html#card/hebbian-learning) | 3 | 9.60 | 12.00 | Activity, product and updated weight align with their circles |
| [Discrete probability distributions](../START_HERE.html#card/probability-distribution) | 3 | 8.80 | 12.00 | Percentage ticks clear the bars and each count has its own label |
| [Quantifier order and variable scope](../START_HERE.html#card/quantifier-scope) | 3 | 8.80 | 12.00 | The desk and station axes have distinct headers and larger coordinates |
| [Conditional probability](../START_HERE.html#card/conditional-probability) | 2 | 9.60 | 12.00 | Whole strip and selected window each name their own scale |
| [Universal and existential quantifiers](../START_HERE.html#card/quantifier) | 2 | 9.60 | 12.00 | Strip lengths line up with the threshold and axis endpoints |
| [Torque about a pivot](../START_HERE.html#card/torque) | 2 | 9.60 | 12.00 | Pivot label clears the arm and both scale keys have larger type |
| [Observed versus expected counts](../START_HERE.html#card/chi-square-association) | 1 | 9.60 | 12.00 | Desk and format labels surround the counts with the expected value below |
| [Two-factor interaction](../START_HERE.html#card/factorial-interaction) | 1 | 9.60 | 12.00 | The tool effects with and without a guide have separate lines |
| [Inference rules and counterexamples](../START_HERE.html#card/inference) | 1 | 9.60 | 12.00 | Premise headings and a larger key explain the counterexample table |
| [Predicates and relations](../START_HERE.html#card/relation) | 1 | 9.60 | 12.00 | The strip lengths sit above the moving requirement marker |

### Latest rendered checks across all 53 diagrams

| Viewport | Opening routes | Opening labels below 10 px | Compact states | Compact labels measured | Smallest compact label |
|---|---:|---:|---:|---:|---:|
| 320 px | 367 | 0 | 360 | 4,804 | 12.00 px |
| 375 px | 53 | 0 | 360 | 4,804 | 14.06 px |
| 390 px | 367 | 0 | 360 | 4,803 | 14.62 px |
| 430 px | 53 | 0 | 360 | 4,804 | 16.12 px |

The compact sweep found no text collisions, clipped labels or page overflow.
It also checked that the probability bars clear the scale labels. An additional
320 px sweep sampled 1,194 states of the 21 drawings, including values close
to the slider limits. See the [local browser results](PHASE_2_NARROW_BROWSER.json)
and [repeatable checks](BROWSER_REVIEW.md).

| Check | Result |
|---|---|
| Settings | All 21 kept the same variable values, result, step and story focus through 320 → 1366 → 320 px. |
| Notebook | Six synthetic experiments reopened identically, including the three inputs for Ideal Mixing Entropy and the negative angle for Torque. |
| Offline | All 21 opened at 320 px from the standalone file with networking disabled. The standalone and packaged offline files match. |
| Local browser | 40 checks passed. All nine fresh desktop launches reached the second frame in 882.8–1,415 ms on loopback, within the 1,500 ms budget. |
| Validation | 2,056 JavaScript tests, 65 pipeline tests, 6,861 numeric and navigation cases and 3,331 scene fragments passed. The focused rerun passed all 90 tests. All 167,026 notation occurrences resolved. |
| Scope | 367 cards and 3,613 index entries. The canonical content hash, saved settings and backup formats are unchanged. |

## Remaining review

| Area | Next check |
|---|---|
| Physical phones | Verify actual touch accuracy, portrait and landscape, large system text and Safari rendering. Check VoiceOver and NVDA speech with a person listening. |
| Lesson quality | See the [Phase 3 matrix](PHASE_3_READINESS_MATRIX.md) for the lesson review, including the five Stereo Vision cases. |
| Continuity | Carry the selected graph and unsaved pair through Compare. Preserve the selected connection in Notebook and test rollback to older readers. |
| Discovery | Review the first visit to Explore and Subjects with new learners. |
| Delivery | Review network-constrained loading and startup consistency. Assign a release version before publishing. |
| Independent review | Check the teaching sequence and mathematical explanations with learners and an independent reviewer. |

This pass measures Story diagrams. Other views, device fonts and overlays with
geometric marks still benefit from visual inspection. Automated label checks
compare text boxes to one another, the SVG edges and the book probability bars.
