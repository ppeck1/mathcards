# Phase 3 · Do the question, playback and conclusion agree?

This local 0.34.0 review follows the [phone readability pass](PHASE_2_READINESS_MATRIX.md).
It covers 175 quantitative stories and 192 guided introductions. The changes
use the existing controls, example IDs, Notebook format and saved settings.
The live site and portfolio remain unchanged.

## Start with [Stereo Vision](../START_HERE.html#card/stereo-vision)

Choose **Double disparity** and follow the three stages. The left and right
markers show the horizontal gap. The calculation divides the camera scale
by that gap. The gold bar then shows the answer against the same 0–12 ruler
in every case. The stage slider moves through the reasoning. Selecting a
case supplies a different set of measurements.

| Case | What the learner sees | Conclusion |
|---|---|---|
| A first depth | The matched positions differ by 1 image unit. | 2 × 3 ÷ 1 gives a depth of 6. |
| Double disparity | The gap doubles with the same cameras. | 2 × 3 ÷ 2 gives 3. The bar halves. |
| Wider baseline | Camera spacing doubles while the gap stays at 1. | 2 × 6 ÷ 1 gives 12. The bar doubles. |
| Zero disparity | The two points line up horizontally. | Division by zero has no finite result. The bar stays empty. |
| An incorrect match | A circle and square represent different markers. | The arithmetic gives 6, but the match cannot establish depth. The bar stays empty. |

## Library review

| Area | Change | What to check |
|---|---|---|
| Questions | A heading that already asks the question appears once. The camera examples each have a specific follow-up question. | Compare [Stereo Vision](../START_HERE.html#card/stereo-vision) and [Ideal Mixing Entropy](../START_HERE.html#card/ideal-mixing-entropy). |
| Named answers | 72 timelines finish on their stated target with the authored inputs. A changed condition can still yield guidance instead of a solved state. | Move the amount in Ideal Mixing Entropy, then play to equal fractions. At zero moles the player explains the tie. |
| Explorations | 103 lessons explore a relationship. Of these, 94 now use live values in the conclusion. The others explain a general relationship. | At radius 5 m, [Sphere Measurement](../START_HERE.html#card/sphere-measurement) reports about 523.599 m³. At 2 m it reports about 33.5103 m³. |
| Playback direction | [Numeral System](../START_HERE.html#card/numeral-system) changes the base while keeping the count. [Photon Energy](../START_HERE.html#card/photon-energy) shortens the wavelength. [Fold Bifurcation](../START_HERE.html#card/fold-bifurcation) lowers the parameter through zero. | Keep 37 items through bases 2–10. Halving the wavelength from 800 to 400 nm doubles the energy. Watch the two balance points merge and disappear. |
| Available choices | 13 open explorations reuse 14 selectors from their modules. The sandbox retains trial and replay controls. | Switch [Meet & Join](../START_HERE.html#card/meet-join) from shared to combined tools. Reverse the sweep in [Hysteresis](../START_HERE.html#card/hysteresis). Compare strategy pairs in [Repeated Games](../START_HERE.html#card/repeated-games). |
| Limits | Playback respects group size for [Ordered Selections](../START_HERE.html#card/permutation-count) and [Team Selection](../START_HERE.html#card/binomial-coefficient). The sphere path finishes clear of the omitted pole. | Set the available group to 2, then 0. Both play to valid outcomes. Choosing an impossible edge in [Paths and Cycles](../START_HERE.html#card/path-cycle) still explains why the route fails. |
| Guided introductions | The active expression or result now appears next to its reason. The selected example stays in place during playback. | Switch examples while reading the middle step. The givens, expression and explanation should all change together. |
| Guided edits | Reviewed 192 prompts and changed 88 guides. Edits include 50 settings, 7 main questions and 90 sets of givens. | [Paired Comparisons](../START_HERE.html#card/paired-comparisons) distinguishes variation across pairs from a constant change. [Flow Processes](../START_HERE.html#card/flow-processes) follows the actual direction of work and heat. |

## Local checks

| Check | Result |
|---|---|
| Packaged browser | All 41 checks passed in isolated Chrome. The 320 px review played all 175 quantitative stories and checked 2,880 stages across 960 guided examples. No unresolved displayed answers, mismatched cases or page overflows were detected. |
| Motion | At normal speed, Double disparity moved from the calibration product of 6 to the division by 2 and finally to a depth of 3. The depth bar filled one quarter of the ruler. Photon Energy moved from 800 through 650 to 400 nm. The whole-library pass used reduced motion. |
| Input boundaries | Of 7,956 sampled quantitative states, 7,941 had results and 15 had explanations for unavailable cases. The sweep covered 41 playback positions, both ends of every variable and three playback positions per choice option. |
| Phone layout | The [53 compact diagrams](PHASE_2_READINESS_MATRIX.md) had a minimum label size of 12 CSS pixels across 320, 375, 390 and 430 px screens. All 367 opening routes fit at 320 and 390 px. |
| Saved work | All six synthetic Notebook captures reopened with identical inputs, current step, explanation, active expression and question where present. Cases included stage two of Double disparity, Zero disparity, a reversed sweep, Join, a team of two and the number 37. |
| Offline | With networking disabled, the standalone file showed depths 6, 3 and 12 for the valid camera cases and withheld the unsupported results in the other two. Standalone and packaged offline bytes match. |
| Content integrity | All 192 guided identities, 960 example IDs and interaction definitions match the previous checkpoint. The index still has 3,613 entries. All 166,610 checked notation occurrences resolved. |
| Automated validation | All 2,061 JavaScript tests and 65 pipeline tests passed, with 6,861 numeric and navigation cases. The final build passed the 3,331-fragment scene check, source, formatting and artifact checks. |
| Startup | All nine cold launches reached the second frame in 760.3–888.7 ms against a 1,500 ms budget. The separate JavaScript bootstrap measurement was 472.4 ms. These are local desktop measurements. |

See the [browser evidence](PHASE_3_BROWSER.json) and [repeatable checks](BROWSER_REVIEW.md).
The tests compare the running player to the authored lessons. They cannot
independently establish every derivation or tell us whether the teaching sequence
makes sense to a first-time learner.

## Remaining review

| Area | Next check |
|---|---|
| Continuity | [Phase 4](PHASE_4_READINESS_MATRIX.md) covers the selected graph, unfinished pairs, Notebook connections and the limits of older backup readers. |
| Accessibility and devices | Check touch, landscape, enlarged text, Safari and actual VoiceOver and NVDA speech. |
| Discovery | Watch new learners find a first lesson in Explore and Subjects. |
| Independent review | Have learners explain the answers in their own words. Review the mathematics, assumptions and source gaps independently. |
| Delivery | Check constrained networks, repeat startup measurements on target hardware and choose a release version before publication. |
