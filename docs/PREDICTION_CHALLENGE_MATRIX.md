# Local prediction and feedback expansion

Date: 2026-12-21. Local follow-up to the [interaction consolidation](CONSOLIDATION_MATRIX.md).
No push, pull request update, portfolio edit or deployment.

Current product and release status: [release readiness matrix](RELEASE_READINESS_MATRIX.md).

There are now **36 prediction challenges across 18 existing quantitative lessons**,
up from 12 challenges across six lessons. Each of the 108 answer choices has its
own explanation. The library remains 367 draft cards, 1,839 worked examples and
3,613 reference entries; challenge examples are counted separately from canonical
worked examples. Existing card definitions and vocabulary links remain available.

| Existing lesson | Challenges | Focus |
|---|---:|---|
| Function composition | 3 | Amplification, operation order, equal areas hiding a sign change |
| Real logarithm | 3 | Multiplicative steps, bases below one, fractional exponents |
| Derivative at a point | 3 | Secant convergence, changing location, one-sided disagreement |
| Ratio and scale | 1 | Equal recipe portions and fixed amount per portion |
| Linear models | 1 | Starting water plus accumulated inflow |
| Exponential change | 1 | Repeated percentages of the current image width |
| Sphere surface and volume | 2 | Capacity versus surface-area scaling |
| Regular polygons | 2 | Radius scaling versus whole-sided endpoint comparisons |
| Pythagorean theorem | 2 | Perpendicular crate dimensions and swapped legs |
| Similar triangles | 2 | Similar fabric dimensions and squared area factors |
| Quadratic optimization | 2 | Fixed-perimeter garden maximum and passing the optimum |
| Matrix linear maps | 2 | Shear, area and signed orientation |
| Probability distributions | 2 | Remaining probability and certainty |
| Expected value | 2 | Fractional averages and different outcomes with the same mean |
| Shannon entropy | 2 | Certainty, uncertainty and nonmonotonic intermediate mixtures |
| Bayes' theorem | 2 | Rare defects and the correct flagged-pool denominator |
| Binomial distribution | 2 | Independent packets and counting success positions |
| Sampling distributions | 2 | Sampling spread versus an unchanged population mean |

| Interaction principle | Implementation and verification |
|---|---|
| Connect story to prediction | Supported stories offer Make a prediction, opening the existing Playground's challenge deck without copying over its current values |
| Predict before seeing the answer | Selecting a choice changes only presentation. Feedback appears after the authored example completes; making a prediction is optional |
| Explain this particular answer | Each selected choice receives specific reasoning, followed by its connected formula and visual cue |
| Show the mathematical evidence | Run highlights real scene quantities. Show this in Geometry/Graph explicitly selects the authored layer and focuses its marks without changing parameters |
| Try another case | An optional reasoning prompt reveals its explanation without replacing the current experiment or pretending to grade an unobserved answer |
| Preserve the user's setup | Return restores prechallenge parameters, view, camera, pin, inspector, animation variable and speed. Further challenges retain the original return snapshot |
| Preserve progress while switching | Transient challenge state survives lesson navigation and one-host Workbench inspection; running playback reopens paused, with no second animation owner |
| Keep connected modules independent | Run and Return require releasing shared x or a directed quantity link first. A rejected action leaves both modules, connections and backups unchanged |
| Keep feedback honest | Manual mathematical edits hide the completed verdict; view-only changes preserve it. Discrete counts use legal whole states; categorical comparisons jump between valid endpoints |
| Keep portable formats stable | Challenge progress stays in session memory. Existing Notebook/workspace saves retain visible mathematical values and views; they do not export prediction progress or Return snapshots |

Content lives in three frozen providers: `core-challenges.js`,
`geometry-challenges.js` and `chance-challenges.js`. `experiments.js` assembles them;
`experiment-panel.js` presents escaped feedback; the existing Playground owns
parameters, playback and scene rendering. No new renderer, dependency or storage
schema is required.

To add a challenge, supply a unique ID, a concrete question, three choices with
distinct `feedback`, a correct answer ID, complete valid `start`/`finish` presets,
and an existing `view`. A continuous `sweep` changes one supported variable along
a legal path; use `null` for a categorical or endpoint-only comparison. The
`connection` supplies a readable formula, actual scene `focus` keys, a visual cue,
and a `transfer` question/answer. Content providers contain no clocks, DOM code,
model implementations or learner settings.

| Validation | Result |
|---|---|
| Focused model, feedback, host, keyboard and state checks | 111 passed; all 36 challenges and 108 answer-specific explanations qualified against existing models and scene marks |
| Browser interaction | [886 checks passed](PREDICTION_BROWSER.json) on the final artifact: all challenges at 390px, representative flows at 1365/320px, normal and reduced motion; no runtime errors or page-wide overflow in those flows |
| Source, formatting, scene markup | All 315 authored files passed syntax/whitespace; configured and new-file formatting passed; 3,331 scene fragments and 1,482 two-slot namespace pairs passed |
| Content/export pipeline and offline parity | 38 Python tests passed, along with canonical schema/numeric/reference/export/notation checks; manifest SHA-256 and standalone parity match |
| Startup | 577.5ms against the unchanged 1,500ms bootstrap CPU gate; delivery, storage and paint remain outside that proxy |

| Remaining work | Scope |
|---|---|
| Further quantitative coverage | 157 of the 175 quantitative cards still have no curated prediction challenge; the 192 guided introductions have a different learning contract |
| Learning paths and discovery | Challenge badges, search over question text and short prerequisite paths remain a separate navigation batch |
| Learner and independent mathematical review | Feedback and follow-on cases need real learner review; the cards remain bounded drafts |
| Device accessibility | Physical touch, Safari and actual screen-reader speech remain unqualified by emulated Chrome |
| Persistent learning progress | Scores, prediction history and cross-session Return snapshots are outside this batch |
| Publication | Excluded; the live application remains unchanged |

Canonical content SHA-256 remains
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

Local application SHA-256:
`7e6c78af120d2e23176acf10b0fa7176ae77961d5aad4913cadfda0c93c08801`.

Selected feedback views: [Sphere at 390px](prediction-proofs/390-sphere-feedback.png),
[Bayes at 390px](prediction-proofs/390-bayes-feedback.png),
[Entropy at 320px](prediction-proofs/320-entropy-feedback.png).

Validation is scoped to the stated model paths, default scene contracts and
browser flows. A complete new run of the broader JavaScript suite and the gated
publication workflow remain part of a future release; this is a local review
candidate rather than a publication receipt.
