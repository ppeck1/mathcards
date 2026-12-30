# Phase 13 · Device and accessibility review

For the subsequent local snapshot and startup measurements, see [Phase 14](PHASE_14_READINESS_MATRIX.md).

December 29, 2026 · **0.35.0-rc.1** · [Phase 12](PHASE_12_READINESS_MATRIX.md) · [Measurements and build hashes](PHASE_13_RESULTS.json)

**Hold public deployment.** The candidate is ready for hands-on review.
The app and portfolio remain unchanged. Existing tabs were left open.
This pass used disposable profiles, synthetic notes and loopback connections.

## What changed

In the expanded Workbench at 740 × 320 with doubled text, Shift+Tab from
Geometry placed focus on a disclosure 2,077 px from the top. The panel now
scrolls to the focused control when Tab wraps in either direction. Escape
returns to the original control and reveals the Focus button if needed.
An intermediate WebKit run caught the return issue. Both fixes are in
the package reviewed below.

## Browser evidence

| Local browser | Checks passed | Input and visibility |
|---|---:|---|
| Chrome | 38/38 | Common checks plus native accessibility tree, forced colors, touch cancellation, keyboard graph adjustment and reduced motion |
| Edge | 38/38 | Same checks as Chrome |
| Playwright Firefox | 32/32 | Common keyboard, touch and layout checks |
| Playwright WebKit on Windows | 32/32 | Common checks, including the corrected Escape behavior |

The [repeatable checks](BROWSER_REVIEW.md) cover 320 × 740 and 740 × 320
phone layouts plus 768 × 1,024 and 1,024 × 768 tablet layouts at 200% root
text. The capture field fit both the dialog and the viewport. The resumed
graph exposed the keyboard-edited value with B pinned and shared x active.
Turning off sharing restored A = 3 and B = 5. Visiting Index and returning
kept the independent inputs and the active module.

A separate Chrome sweep opened all 367 lessons at 320 × 740 with doubled
root text. No page had horizontal overflow. All 2,902 visible controls in
the sample were at least 44 CSS pixels tall and 24 wide. The sample covered
story inputs, choices, playback, actions, assumptions, worked steps and
card options. It did not measure every mark inside diagrams.

## Hands-on evidence still needed

| Check | Status | What to record |
|---|---|---|
| Physical phone and tablet | No touch display or test device available through the local tools | Finger drags, scrolling past handles, native zoom and system text, app switching, both orientations, keyboard clearance and startup over a real connection |
| Safari on an Apple device | Open | With the software keyboard, save an observation in landscape and follow its Stereo vision link. Repeat the first-tap pin, rotate and resume steps. |
| NVDA with a Windows browser | Open | Listen for quantity names and units, formulas, selected steps, focus changes and save feedback. Check for missing or repeated speech. |
| VoiceOver with Safari | Open | Check swipe order, graph adjustment, modal entry and exit, restore status and symbol reading. |
| Learner and mathematics review | Open | Observe a first visit without coaching. Record the independently reviewed lesson scope and any corrections. |

Use the [hands-on guide](REVIEW_GUIDE.md) and [offline file](../START_HERE.html)
where the browser runs local HTML. A PC loopback URL cannot serve a separate
phone on its own. Emulated viewports and a browser accessibility tree cannot
establish touch hardware behavior or what a screen reader actually speaks.

## Release evidence

| Check | Status for this build |
|---|---|
| Settings and notes | The offline check at 320 px kept an unfinished name, B selected, shared x = 4 and the hidden overlay through a Notebook visit. A synthetic saved note survived reload. |
| Automated validation | 202 focused tests, 49 delivery checks and 82 lesson checks passed. The sweep exercised 175 quantitative stories and all 2,880 guided stages across 960 examples. |
| Reproducible build | A local rebuild from the public source archive reproduced the web and offline hashes and all 25 current assets. The package integrity check passed. The 367 lessons and 1,839 examples have the same content hash as Phase 12. |
| Startup | **35/36** under 1,500 ms. All four batches passed 81 functional checks each. Phase 12 passed 36/36 on its own build. |
| Release snapshot | **Open.** The generated-file check reports differences against the committed version. Review and commit the intended public source, workflow and generated outputs together, excluding private local files. Run the complete [release workflow](DEPLOYMENT.md) against that clean revision. This pass did not stage, commit or publish anything. |

### Cold starts on the local preview

| Page | Under 1,500 ms | Median | Slowest |
|---|---:|---:|---:|
| Explore | 12/12 | 822.45 ms | 1,038 ms |
| Ratio & scale | 11/12 | 915.2 ms | 1,562.9 ms |
| Workbench | 12/12 | 1,032.1 ms | 1,250.3 ms |
| All pages | 35/36 | 914.2 ms | 1,562.9 ms |

The slowest Ratio launch reported ready at 1,303.1 ms and reached its first
frame at 1,306.4 ms. The second frame completed 62.9 ms over budget. The
cause remains unconfirmed. All trials are retained with unchanged timing
rules. The desktop loopback measurement does not predict physical phone
startup or the public site's performance.
