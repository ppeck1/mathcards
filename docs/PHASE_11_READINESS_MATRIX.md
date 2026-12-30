# Phase 11 · Five screens and two ways to save

The [Phase 12 startup check](PHASE_12_READINESS_MATRIX.md) covers the updated build.

December 29, 2026 · **0.35.0-rc.1** · [Phase 10](PHASE_10_READINESS_MATRIX.md) · [Local measurements](PHASE_11_RESULTS.json)

This local revision keeps the same 367 lessons and 1,839 examples. The five
screens below use the existing lesson, comparison and Notebook data.

## Phone layouts

Positions are CSS pixels from the top of a 390 × 844 viewport. The earlier
measurements come from the original screen captures in the five-screen review.
The new measurements use a fresh browser profile with reduced motion enabled.

| Screen | Earlier | This build | What to try |
|---|---|---|---|
| Navigation | 238 px on Explore after visiting an empty Notebook | 111 px | Open Search from the wordmark row. Escape closes suggestions first, then returns to Search. A zero count stays hidden. The six links form two rows at 320 px. |
| Explore | Recipe slider at 818 px | 516 px | Move from four to six portions before opening the lesson. The lesson button fits within 320 × 568. |
| Story | The first control came before the question | Ratio question at 364 px, controls at 424 px | Read the amounts and question above the slider. Chaos begins with generation. Guided stories put their case selector before the worked steps in keyboard order. |
| Workbench | Graph at 723 px, two identical module labels | 526 px, first function named on each button | Compare both orders at x = 3. The two values are 49 and 19. Swap the active module or hide its comparison without rebuilding the pair. |
| Index | Absolute value at 1,307 px | 390 px | Open a direct term link. Results returns to the selected row, query and scroll position. Filters collapse, the symbol catalog stays available and desktop retains both columns. |
| Notebook | First activity at 638 px | 260 px | Try Ratio & scale from an empty Notebook. Import stays visible and exports have one disclosure. Saved entries show a readable date and retain their technical details. |

## Saving and continuity

| Action | What it keeps |
|---|---|
| Save A or B to Notebook | One active module and its observation. The dialog names the module. The next note starts as an Observation even after cancelling a different category. |
| Save pair | Moves focus to the existing workspace name without changing it. Saving there records both modules, their settings, views, pins and any quantity link. A shared x is recorded as two current values. Restoring the pair gives each module its own x control. |
| Visit another screen | An in-progress comparison stays in the current tab. Keep the tab open or save the pair before reloading. Browser storage is specific to the preview origin, including its port. |

## Local verification

| Check | Evidence |
|---|---|
| Layout | Ten routes at 320, 390, 768 and 1,366 px. All 40 fit the viewport width. At 320 × 568 the Workbench graph starts at 570 px, so a short scroll is still needed. |
| Continuity | The offline copy at 320 px retained a draft title, active B, shared x = 4 and the hidden overlay through a Notebook visit. A separate test observation survived a reload with networking disabled. |
| Recovery | The failed-load screen now hides the navigation and removes the minimum page height. Retry and offline download fit at 320 × 568. The delivery suite passed 49 checks including delayed loading and retry. |
| Story order | The first sweep caught a collision between Stability graph samples and story step buttons. Navigation now uses only the buttons. The corrected lesson reached the expected final error of 1/256 cm. |
| Full library | The final browser run passed 86 checks. All 367 lessons opened at 320 and 390 px. The sweep checked 53 compact diagrams at four widths, 175 quantitative lessons and 2,880 stages across 960 examples in 192 guides. No playback issues or unexpected requests were recorded. |
| Keyboard and touch | The fresh-profile Chromium rerun passed 30 checks. The first attempt stopped before the first assertion when the browser reported ERR_NO_BUFFER_SPACE loading a local script. Both attempts are in the results. |
| Browser interactions | Each startup batch passed 81 functional checks including phone Index focus and scroll restoration, search, comparison recovery, saving and backups. Timing is reported separately below. |
| Automated checks | 348 focused Node checks passed. After the Stability fix, all 56 checks in the affected story subset passed again. The Python web suite passed 25 checks. Formatting, source syntax and package integrity passed. The canonical content hash matches Phase 10. |

### Cold starts

The same [startup test](BROWSER_REVIEW.md) as Phase 10 measured 36 fresh
Chrome processes on one loopback server. Each observation ends on the second
animation frame after the requested route reports ready. All 36 had the
expected content at readiness. **35 of 36** met the strict 1,500 ms target.
The median was 957.3 ms and the 95th percentile was 1,276.5 ms.

| Screen | Under 1,500 ms | Median | Slowest |
|---|---:|---:|---:|
| Explore | 12/12 | 976 ms | 1,264.5 ms |
| Ratio & scale | 11/12 | 971 ms | 1,611.8 ms |
| Workbench | 12/12 | 875.95 ms | 1,276.5 ms |

The first Ratio launch in batch three reported ready at 1,312.1 ms. Its first
frame arrived at 1,317.1 ms and its second at 1,611.8 ms. The initial transfer
grew by 3,890 compressed bytes from Phase 10 to 1,825,005 bytes. The single
miss does not establish its cause. Keep the 36/36 target open for release.

The separate Node bootstrap check took 2,195.4 and 3,662.6 ms in two earlier
suite runs. Isolated checks took 704.5 ms on the earlier build and 1,040 ms
on the final build. These measure script initialization without browser paint.

## Remaining review

Use the [hands-on guide](REVIEW_GUIDE.md) for physical phone and tablet
layouts, Safari, spoken NVDA and VoiceOver feedback, a first-time learner
and independent mathematics review. Check the complete local diff and run
the clean-source workflow on the chosen release before publishing.
The public app and portfolio are unchanged.
