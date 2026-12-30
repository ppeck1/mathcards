# Phase 6 · Finding a first lesson

December 28, 2026 · Local 0.34.0 candidate · [Previous matrix](PHASE_5_READINESS_MATRIX.md)

The [Phase 7 matrix](PHASE_7_READINESS_MATRIX.md) tracks the newer local
candidate, including constrained delivery and recovery.

The library still contains 367 draft lessons. This pass changes how readers
find and enter them. The portfolio and live site are unchanged.

## Discovery and onboarding

| Entry point | What a newcomer can do | Local evidence |
|---|---|---|
| Explore | Choose **Try a 30-second lesson** or move the recipe slider first. Each bowl represents one portion. | The link fits on the opening 320 × 568 screen. Moving from four to six fills two more bowls. The amount goes from 300 g to 450 g, with 75 g per portion. |
| Ratio & scale | Enter the Story with the preview quantity and compare the two jars. | A first visit carried six portions into the Story. A later preview at one portion preserved the previous Story at twelve. The lesson still accepts fractional portions. |
| Learning paths | Choose a question at `#explore/paths`. Start immediately or reveal the later steps. Return through **All learning paths** on a participating lesson. | All six first links were visible together in the open chooser at laptop width. All 25 links opened their intended lessons. The heading receives keyboard focus. |
| Search | Try `beginner math`, `first lesson`, `math basics` or `servings`. Empty results offer a way back to the paths. | Explore and global search returned the same six starting lessons. Global search can show the whole set through **See all 6 lessons**. Exact notation and ordinary subject queries retain their existing lookup. |
| Subjects | Choose one of 18 subject areas for an available introduction. Filter by book, availability or text. | The default and all 18 areas produced working links. The suggestion comes from the filtered introductions. Selected subjects, empty results and preparation-only matches do not add an unrelated suggestion. |
| Workbench and Notebook | Leave an unfinished comparison, try a lesson and return. | The active module, title, edited value and quantity link survived. The preview uses only tab memory. No new storage keys or backup format changes. |

## Validation

[Browser results](PHASE_6_BROWSER.json) · [Repeatable checks](BROWSER_REVIEW.md)

| Check | Result |
|---|---|
| Phone, tablet and laptop layouts | Tested 320 × 568, 390 × 844, 768 × 1024 and 1365 × 768, plus 320 × 740 with doubled root text. Expanded paths and subject suggestions fit without page overflow. The paths and suggestions led to 38 distinct destinations. |
| Accessibility | Chrome and Edge each passed 30 checks. Playwright Firefox and WebKit each passed 24. Checks included named slider values, touch activation, focus, keyboard collapse and re-entry, and enlarged text. |
| Offline | Opened `START_HERE.html` with networking disabled at 320 pixels. Twelve portions showed 900 g and opened the Story at twelve. Both standalone files match. |
| Functional and delivery tests | 2,080 functional tests, 12 delivery tests and six preview tests passed. The separate JavaScript bootstrap check measured 705.9 ms against 1,500 ms. Authored source, formatting and artifact integrity checks passed. |
| Packaged application | All 66 checks passed, including 175 quantitative stories, 192 guides and 2,880 guided stages. All 53 compact diagrams passed at 320, 375, 390 and 430 CSS pixels. No runtime errors, failed requests or outside requests were recorded. |

### Local cold launches

Three fresh Chrome launches per route measured the second animation frame
after the app became ready. Both preview servers served the same build.
Each trial had to finish in under 1,500 ms.

| Preview server | Explore, Ratio & scale and Workbench | Range |
|---|---:|---:|
| Original, first run | 5/9 | 1,156.5–2,052.9 ms |
| Original, repeat | 5/9 | 1,053.7–1,839.6 ms |
| Fast gzip, first run | 9/9 | 582.9–926.9 ms |
| Fast gzip, repeat | 9/9 | 587.7–752.8 ms |

The original server compressed the catalog and index on every cold request.
Using gzip level 1 reduced CPU work and increased the bytes sent over loopback.
The change takes effect on starting a new local preview. The existing server
and open tabs were left running. These timings describe this PC and include
local delivery. They do not predict hosted or phone performance.

## Still open

| Review | Evidence needed |
|---|---|
| Independent learners | Follow the [first-visit protocol](REVIEW_GUIDE.md#independent-learner-review). Observe the first choice before offering any hints. Check whether learners can explain the difference between the extra 150 g and the total 450 g. The 30-second invitation refers to trying the interaction. Completion time remains unmeasured. |
| Devices and assistive technology | Test physical touch, software keyboard clearance, Safari on an Apple device and spoken output with NVDA and VoiceOver. The local browser runs used synthetic data, simulated touch and emulated viewports. |
| Release | Independent mathematics review and startup measurements on target hardware and constrained networks remain open. Publication is a separate decision. |

Open the local candidate in a separate tab for review. An unsaved comparison
remains in its existing tab until reload or close.
