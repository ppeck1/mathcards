# Spatial story expansion validation

Date: 2026-11-15. Local branch: `codex/local-roadmap-completion`.
This checkpoint follows `da32094d`; nothing is pushed or deployed.

The [matrix](STORY_STAGE_MATRIX.md) and [design](STORY_STAGE_DESIGN.md) describe
the six-story presentation. This checkpoint adds partial derivative, gradient
descent and gradient flow to the three original hill stories. It adds no cards,
mathematical models or declared playground views. The canonical catalog remains
359 cards and 1,799 examples, with 725 declared views and 192 guided introductions.

## Implementation and mathematical scope

`src/story-stage-tools.js` owns pure layout, projection and scoped SVG drawing.
`src/story-stage.js` retains the authored hill adapter and routes the two cost
stories to `src/story-cost-stage.js`. The existing host owns mathematical inputs,
animation, readable-number pacing, semantic focus and cleanup. The camera never
changes parameters or starts a clock. General playground providers remain the
fallback outside each adapter's explicit story setting and control window.
The opt-in is a story presentation, not an additional registered model view:
story defaults retain their provider-declared view and the host selects the
spatial stage separately.

The partial-derivative scene holds the north coordinate fixed. Its curve uses
actual field values; its tangent and signed rise use the evaluated eastward
partial derivative over a half-metre run. A tangent rise is distinct from the
finite height change on the curved surface.

Descent lifts each of four complete algorithm updates onto the actual quadratic
score surface. Straight joins connect discrete endpoints; they do not claim a
continuous gradient-flow trajectory. The next update is separate. Varying the
learning rate recomputes the whole sequence at the same whole update count.

Continuous flow evaluates the exact response from initial errors (2,1) at the
selected time and rates. The sampled path ends at that exact time. Its local
tangent uses the evaluated correction velocity and vertical cost derivative
`dV/dt = −‖∇V‖²`, multiplied by a declared 0.2 time-unit display factor. The
tangent endpoint is not a future solution state. All three mathematical inputs
remain available: time and the two return rates.

Both cost stories use normalized setting coordinates and a fixed vertical range
0–8, in score units for descent and cost units for flow. The displayed vertical
scale is 0.45 projection units per cost/score unit; it is not a metre scale or a
claim that horizontal settings and cost have the same physical unit. Surface
vertices carry actual model cost, and color follows the same fixed 0–8 range.

## Current checks

| Check | Result | Scope |
|---|---|---|
| Focused story, geometry and host regressions | Pass: 31 tests, including 18 stage tests | Authoritative values, signed tangent rates, exact/discrete paths, camera isolation, provider-view contracts, controls, fallback and lifecycle |
| JavaScript suite | Pass: 1,496 tests, zero failures or skips | Application regression contracts, including the corrected view boundary |
| Python pipeline and public notation | Pass: 34 tests; 161,064 notation occurrences resolve, zero unresolved/review entries | Deterministic source, independent references, 6,390 contract cases and declared notation coverage |
| Source and formatting | Pass: 273 authored files; declared Prettier scope passes | Authored syntax and whitespace |
| Shared SVG markup | Pass: 3,259 fragments, 8,361 IDs, 7,810 references and 1,450 slot pairs | Existing views, scoped resources and independent slots |
| Source-generated scene proofs | Pass: 372 scenes, 3,767 labels, zero glyph issues | Widths 300/360/500/760, three camera positions, inputs and flow-control corners |
| Startup | Pass: three of three; median 1088.8 ms, maximum 1125.6 ms | Unchanged 1,500 ms Node/V8 proxy gate; every fixed attempt retained |
| Offline artifact and package | Pass: standalone parity, one embedded script, zero external resources, ZIP CRC and source parity | Hashes, local links, bundled notices and private-path exclusions; final package audit repeated after recording these results |
| Browser, phone and accessibility | Open | Actual layout, touch, focus, motion preference, frame rate and assistive technology |

Source-generated proofs come from the actual model and renderer; they do not
qualify HTML/CSS composition or physical-device behavior. Browser review remains
open after the prior local-file opening was rejected by the browser URL security
policy. It is not retried through another surface in this checkpoint.

The [overview](presentation-story-stage-expansion/overview.png) presents the
three additions. Their [partial-derivative](presentation-story-stage-expansion/partial-derivative-desktop.png),
[descent](presentation-story-stage-expansion/gradient-descent-desktop.png) and
[flow](presentation-story-stage-expansion/gradient-flow-desktop.png) desktop
proofs accompany compact versions. The [glyph audit](presentation-story-stage-expansion/glyph-audit.json)
retains all 12 default scenes and 360 boundary scenes. The three original
compact scene PNGs are byte-identical after the shared-tool extraction.
Visual inspection covers the overview and the new desktop scenes. Short
fixed-scale tangents near convergence still need a real phone readability check.

The initial full JavaScript run passed 1,495 of 1,496 tests and caught a declared
view mismatch in the new cost stories. The host now selects the optional stage
without changing those stories' provider-declared view. The 31-test focused
run includes an explicit regression for that boundary; final full-run results
are recorded above when complete.

## Identity and startup limits

The retained [startup report](STARTUP_STORY_STAGE_EXPANSION.json) identifies the
exact artifact, measured source and qualification inputs. All three attempts are retained; failed attempts are
not discarded. This Node/V8 proxy excludes delivery, HTML/CSS parsing, layout,
paint, storage restoration, main-view mounting and native MathML. Source strings
are read before its timer, and operating-system caches are not flushed. It is
not a phone loading guarantee.

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `667f2e25e981c56ce5ef8b916f314aac590a0d80220bf27f562e328667a14845` |
| Canonical catalog | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `9161ea992405c0f3c6944b1876da1cf8c02502aa8ef14162ce8fbc7805300918` |
| Measured qualification inputs | `5d75d1430215473bf5f8328dc23710bcd9ecdb4d30826652aab013f96485cb68` |

The [earlier validation](STORY_STAGE_VALIDATION.md), startup report and source
proofs remain historical evidence for `da32094d`; their results are not reused
as measurements of this expansion. Independent mathematical and teaching review
also remains open.

The three fixed gate attempts took 1072.4, 1125.6, 1088.8 ms. A separate built-inline-script
diagnostic measured median 1257.212 ms and maximum
1499.37 ms; it does not replace the gate. The
standalone file is 24,786,723 bytes; local gzip-level-6
estimate 3,161,158 bytes is not a production transfer measurement.
