# Phase 15 · Local release review

December 29, 2026 · 0.35.0-rc.1 · Local commit `82152ff1` · [Build and timing evidence](PHASE_14_READINESS_MATRIX.md)

**Hold the existing web ZIP.** Its default comparison computes the right
answer but can display the wrong formula. A fresh Story can also keep
playing after reduced motion is requested. The separate offline trial
corrected both in focused checks. The reviewed commit and its archives
remain unchanged.

## Findings and decisions

| Area | Locked candidate | Separate trial |
|---|---|---|
| **Blocker · expanded calculations** | In Workbench, select B at x = 3 and open **Inspect the numbers & tables**. The panel shows f(g(x)) alongside 19, which belongs to g(f(x)). Composition, Real logarithm and Derivative also show an undefined image height. The generic display in `src/app.js` takes precedence over three dedicated displays. | The dedicated displays show A as 3 → 7 → 49, B as 3 → 9 → 19, log₂(8) = 3 and the cubic's secant 12.61 versus derivative 12. Ratio, Linear models and Exponential change retained their own units and secondary readings. |
| **Blocker · reduced motion** | During the first playback on a fresh page in Chrome and Edge, switching the emulated preference to reduce could leave Ratio or Sphere running. Subsequent switches could pass. Workbench paused in Chrome. Firefox paused all three stories sampled. | Checking the preference before advancing a Story frame paused both stories in Chrome and Edge. The values stayed fixed, a reduced-motion replay reached the end and ordinary playback could be restarted. |
| Edited backup | Changing only a reverse-order Graph note's viewport to Story at x = 2 allowed the garden lesson to display (2 × 2 + 1)² = 9 m². Its scene warned about the setting, but the calculation still appeared. Ordinary saves reopened correctly. | The mismatched note opens in the Playground with g(f(2)) = 9 and an explanation. Re-export preserved the note. The ordinary garden Story still shows 25 m². The check accepted 3,206 valid settings across 367 stories and routed five out-of-story cases away from the Story. |
| Mathematical wording | A rounded vector length used equality. The triangle caption mentioned only constant height. | The vector shows √17 ≈ 4.12311 m. The triangle identifies both fixed base and height. |

## Review coverage

The review used the SHA-256-verified web archive served under `/mathcards/`
on loopback, the local 0.34.0 baseline at `334289d3` and synthetic data in
disposable profiles. Browser interactions and visual inspection were done
on Windows 11 with Chrome 159 and Edge 159. Firefox 159 supplied an additional
motion check. Phone interactions used emulated touch and viewport sizes.
No personal tab, Notebook or backup was used.

| Area | Result |
|---|---|
| First lesson | At 375 px, dragging from four to six portions showed two extra bowls, 150 g more flour and 450 g total. The lesson retained six portions. Back twice from Linear models returned to the open path list. |
| Diagrams | Changing the sphere radius changed the capacity. Changing the camera preserved the selected radius. Moving the top anchor with base 4 m and height 2 m changed the perimeter and kept the area at 4 m². |
| Index and discovery | At 360 px, selecting δ under Greek letters opened Small delta with eight lesson links. An unavailable definition recovered through a delta search. The entropy search route retained its query. |
| Upgrade | An existing note and a saved A = 3, B = 5 pair reopened from the older version without rewriting the stored records. The earlier tab kept its draft title and B = 7. New and earlier notes appeared together on a fresh candidate visit. |
| Unsaved comparisons | After rotation and a Notebook visit, B remained selected and pinned, x stayed shared at 2, the draft name survived and the page had one playground. Unsharing restored A = 3 and B = 5. The trial also opened the linked Stereo vision heading in view. |
| Accessibility | The capture dialog had an accessible name and Escape returned focus to its opener. Chrome exposed the slider name “Portions to make” and a numeric value. Its inspected value did not repeat the unit from the HTML value text. Actual speech remains unverified. |
| Mathematical sampling | An additional programmatic check covered 5,911 model and scene readings across the six path starters and 162 composition curve points. The expanded calculation defect illustrates why correct model results alone cannot qualify the display. |
| Startup | The locked candidate previously passed its last 72 launches, with 135 of 144 under 1,500 ms overall. The slowest passing launch left 12.3 ms. Those timings apply only to the locked candidate. |

## What remains

1. Incorporate the corrections into a fresh candidate. Repeat the [release workflow](DEPLOYMENT.md), cold starts and [expanded calculation checks](REVIEW_GUIDE.md#check-the-expanded-calculations). Verify both ZIPs and the exact build under the deployment path. The offline trial has only targeted validation.
2. Check a physical phone and tablet, Apple Safari, the software keyboard, rotation, native zoom and switching apps. This computer exposed zero touch points and no mobile test endpoint.
3. Listen with NVDA and VoiceOver. Check units, formula grouping, step changes, focus and save feedback. No listening session or independent learner or subject-expert review took place.
4. Retain a compatible Notebook reader for rollback. The [earlier reader check](PHASE_7_READINESS_MATRIX.md#rollback-and-remaining-review) found that 0.34.0 cannot open some newer Story and Graph records. A still-open tab retaining edits does not guarantee survival of unsaved work through reload.

Hosted CI and production delivery remain untested in this local review.
Neither GitHub nor the public site or portfolio was changed.
