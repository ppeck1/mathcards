# Phase 5 · Device and accessibility review

December 28, 2026 · Local 0.34.0 candidate · [Previous matrix](PHASE_4_READINESS_MATRIX.md)

[Phase 6](PHASE_6_READINESS_MATRIX.md) covers first-lesson discovery and the
accessibility checks repeated on that build.

The packaged build passed the browser checks below. **Physical phone use and
screen-reader speech remain open.** Windows reported no touchscreen or attached
phone, and the existing Android debugging service reported zero devices. No
screen reader was running. All browser runs used isolated profiles and synthetic
data. The open Workbench tab, saved settings, live site and portfolio were left
alone.

## Findings and fixes

| Area | What changed | Local evidence |
|---|---|---|
| Enlarged text | Explore links wrap. Long expressions and terms wrap inside lesson properties. | At 320 CSS pixels with a doubled root font, Explore and three lessons had exceeded the page width. All 367 lesson openings now fit in Chrome, including Function composition, Real logarithm and Pseudocomplements. |
| Story controls | Story sliders, Play, lesson options, assumption summaries and actions have larger targets. Controls can wrap as text grows. | The 367-lesson sweep checked visible Story input, choice, Play, action, assumptions and card options targets. None measured under 44 CSS pixels tall. It did not measure every interactive mark inside diagrams. |
| Navigation | When a route reset leaves keyboard focus outside the viewport, the app reveals the existing target without moving focus again. | With 200% root text, the learning path reached the Ratio heading. The Notebook link reached Stereo Vision and header search reached its full results field in landscape. |
| Notebook | The capture form allows more room on short displays. When the observation field is clipped, opening the dialog brings it fully into view. | WebKit originally put the bottom of the field 34 pixels below the dialog edge. The named dialog, focused field, connection controls and save flow passed on all four browsers. |
| Rotation | The Story redraw waits for the resize callback to finish. Views, labels and module controls wrap at larger sizes. | The WebKit resize warning cleared. A 320 × 740 to 740 × 320 emulated rotation preserved the selected B, pin and shared input. |
| First tap after typing | The Pin button keeps its text node while a number finishes updating. | WebKit previously lost the first tap between the number field losing focus and the click. One tap now pins the comparison on all four browsers. |
| Resume and Focus | The resumed module has a focusable heading. Selected modules and views have extra cues in forced colors. | Tab stayed in the expanded playground and Escape returned to Focus. Compare and Resume retained B at x = 2. Turning off sharing brought back A = 3 and B = 5. |
| Graph input | The review checks touch cancellation, keyboard adjustment, forced colors, motion preference and the browser accessibility tree. | In Chrome and Edge, hover after cancellation left x unchanged. Arrow input kept focus and the accessible value matched the field. Enabling reduced motion during playback stopped further changes. |

## Browser coverage

| Local browser | Passed | Scope |
|---|---:|---|
| Chrome 159.0.8154.113 | 27/27 | Common flow plus six Chromium checks |
| Edge 159.0.4402.78 | 27/27 | Common flow plus six Chromium checks |
| Firefox 159.0 | 21/21 | Common flow using the Playwright build |
| WebKit 27.2 on Windows | 21/21 | Common flow using the matching Playwright driver |

The [browser receipt](PHASE_5_BROWSER.json) records the build hashes and
results. The [repeatable review](BROWSER_REVIEW.md) runs the same sequence
with touch emulation, keyboard events, 200% root text and reduced motion.
All four accessibility runs recorded zero runtime errors, failed requests
and outside requests. A Windows WebKit result is separate from Safari.

## Validation

- All 55 packaged browser checks passed. Nine cold launches reached the
  second frame in 841.5–1,081.6 ms, within the 1,500 ms budget on this PC.
  The lesson sweep covered 175 quantitative stories and 2,880 guided stages.
  All 53 compact diagrams passed at 320, 375, 390 and 430 CSS pixels.
- 2,075 functional JavaScript tests and the startup budget check passed.
  The JavaScript bootstrap measured 512.9 ms. The focused rerun covered 226
  playground, lesson, keyboard and Workbench tests after the WebKit fixes.
- Twelve delivery tests passed. The offline files match, the canonical content
  hash is unchanged and the source, formatting and whitespace checks passed.

## Hands-on checks still needed

| Environment | What to verify |
|---|---|
| Physical phone and tablet | Finger accuracy, scrolling beside a handle, interrupted drags, pinch zoom, rotation, software keyboard clearance and switching apps during playback. Repeat with system text enlargement. |
| Safari on an Apple device | Repeat the landscape save, first tap after editing, Notebook link and Resume flows. Check the effect of the browser bars and keyboard on the visible area. |
| NVDA and VoiceOver | Listen to the graph value, units, step changes, formula reading, dialog labels, save feedback and resumed module. Check for missed or repeated announcements. |
| Learners and delivery | Observe first-lesson discovery, review the mathematics independently and measure startup on target hardware and constrained networks before publication. |

Use the [hands-on guide](REVIEW_GUIDE.md) and a separate test session. The
[standalone build](../START_HERE.html) contains the candidate for offline use.
An unsaved comparison stays in its existing tab until reload or close. Save the
workspace before reloading a tab that contains work you want to keep.
