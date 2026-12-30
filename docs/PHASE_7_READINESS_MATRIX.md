# Phase 7 · Release readiness

December 28, 2026 · **0.35.0-rc.1** · [Previous matrix](PHASE_6_READINESS_MATRIX.md) · [Local check results](PHASE_7_RESULTS.json)

See [Phase 8](PHASE_8_READINESS_MATRIX.md) for the newer web build and the
comparison on the same simulated connection.

**Local review only.** This is the 367-lesson candidate. Its release number
distinguishes it from the earlier 0.34.0 builds. The published application
and portfolio are unchanged. Open a separate tab for the candidate. A reload
or closed tab still discards an unfinished comparison.

## Release checks

| Area | Result | Evidence and limits |
|---|---|---|
| Functional suite | 2,090 passed | 2,089 functional tests and the separately scheduled bootstrap test passed on the final run. Node 24.11.1 and Python 3.11.9 were available locally. Hosted CI was not run. |
| Lesson mathematics | Six starting lessons checked | Eight [calculation tests](../tests/starter-math.test.mjs) check the six endpoints, path membership and triangle edge cases. The sail height can lie on a side. Opposite, equal shifts preserve the perimeter as well as the area. The Story and Index explain this. |
| Content, models and export | Passed | 66 pipeline tests, 3,981 numeric cases and 2,880 guided navigation cases. The export contains 2,206 documents. The [notation audit](NOTATION_COVERAGE_0_35_0-rc_1.json) resolved 166,610 occurrences across 3,613 reference entries. Changing only the catalog version back to 0.34.0 in memory reproduced the prior canonical hash. |
| Scene markup | Passed | 3,331 fragments including 367 card previews, plus 1,482 pairs of module slots. No invalid SVG references or identifier collisions. |
| Packaged browser review | 76 checks passed | Chrome opened all 367 lessons at 320 and 390 px. Playback and answer checks covered 175 quantitative stories and 2,880 stages in 192 guides. All 53 compact drawings passed at 320, 375, 390 and 430 px. No runtime errors, failed requests or outside requests were recorded. |
| Notebook and Workbench | Passed in isolated Chrome | Ten [backup checks](../tools/review_backup.cjs) exercised real downloads, a second tab, import, duplicate detection, conflicts and recovery. Reopening retained the unsaved title, active B, edited value, overlay preference and working quantity link. Conflicts leave existing notes intact and no longer direct readers to an absent replace action. |
| Offline | Passed in isolated Chrome | With networking disabled at 320 px, the file opened Ratio at six portions. A synthetic note survived reload. A separate unfinished comparison kept B at x = 4 after a trip to the learning paths. No personal records were used. |
| Accessibility | Automated checks passed | Chrome and Edge each passed 30 checks. Playwright Firefox and WebKit each passed 24. The [browser guide](BROWSER_REVIEW.md) describes simulated touch, keyboard, focus, text enlargement and motion checks. |
| Delivery failure | Passed | The first interrupted stylesheet exposed an unreadable page and missing retry. The corrected entry detects inaccessible styles and provides its own minimal layout. A missing stylesheet and a missing app script each showed **Try again** and the offline download, with actions at least 44 px tall at 320 × 568. Keyboard retry restored the requested lesson. The recovery download matched the offline hash. |
| Cached pages | Passed | HTML-only edits retain the preceding distinct asset set. The current manifest has 17 active and six retained assets. Earlier tabs can continue using that preceding set. |
| Source and artifacts | Passed | Formatting, syntax, whitespace, offline parity and asset integrity checks passed. A [temporary ZIP rebuild](../tools/check_archive.py) without packaged output reproduced the version, web and offline hashes and all 17 current asset records. Local path prefixes in 16 historical QA receipts were replaced with placeholders. |
| Publication | Pending by design | The integrity-only check passes. The separate clean-Git check reports uncommitted files. No staging, commit, push or deployment occurred. |

## Cold and constrained delivery

The normal budget measures the second browser frame after the app reports
readiness on loopback. The separate JavaScript check measures bootstrap work
without layout. Neither is a target-device measurement.

The first JavaScript bootstrap test took **3,332.6 ms** during a concurrent
content rebuild and failed its 1,500 ms limit. The complete suite passed on
rerun. Bootstrap took **515.8 ms** with the other build work finished.
The limit and the test were unchanged.

All nine cold Chrome launches passed the 1,500 ms local limit using a
fresh preview process. The existing preview serves the same build. No
browser profiles or open tabs were reused for testing.

| Entry | Passing launches | Second frame range |
|---|---:|---:|
| Explore | 3/3 | 781.7–812.8 ms |
| Ratio & scale | 3/3 | 761.6–960.7 ms |
| Workbench | 3/3 | 960.4–1,076.8 ms |

### Simulated connection

One fresh 390 × 844 Chrome context per route, with **10 Mbps down, 2 Mbps
up and 80 ms latency** on loopback. Each transferred 4,608,233 compressed
asset bytes. Loading progress counts completed components. It disappears
when the application takes over.

| Entry | Progress visible | App ready | Second frame |
|---|---:|---:|---:|
| Explore | 2,084 ms | 4,295 ms | 4,476 ms |
| Ratio & scale | 2,037 ms | 4,383 ms | 4,403 ms |
| Workbench | 1,973 ms | 4,506 ms | 4,678 ms |

All 17 [delivery checks](../tools/review_delivery.cjs) passed. At this rate,
the asset bytes alone take about 3.7 seconds. The 1.5-second loopback budget
does not describe this connection. The main remaining performance opportunity
is to reduce the data required before the first lesson becomes interactive.

## Rollback and remaining review

The local reader comparison used synthetic data and the earlier reader code
at `334289d3`. A workspace backup round-tripped through both readers, as did
a note with a numeric viewport. The earlier Notebook reader refused mixed
backups containing named Graph or Story views. Existing notes were unchanged.
**Keep the original backup and use the current reader for those views.**
The backup schemas and storage keys are unchanged.

| Open item | Evidence still needed |
|---|---|
| Phone, tablet and Safari | Physical touch, rotation, app switching, browser bars, software keyboard clearance and a cold start on target hardware. No connected Android device or Windows touchscreen was available. Windows WebKit does not establish Safari behavior. |
| Spoken feedback | Listen with NVDA on Windows and VoiceOver on an Apple device. Check loading, error recovery, formula reading, changing quantities and save feedback. No active screen reader was available. |
| Independent learner | Observe a first visit without hints. Ask the learner to explain the extra 150 g versus 450 g total and to distinguish a saved observation from a saved comparison. |
| Independent mathematics | Review the assumptions, sources, endpoints and edge cases with a subject reviewer. The internal calculations and automated lesson sweeps cover bounded examples. Human review remains open. |
| Release decision | Review the local changes, including generated files, before authorizing a commit or publication. Test the hosted candidate on its target network when publication is authorized. |

Use the [hands-on protocol](REVIEW_GUIDE.md) for the remaining observations.
