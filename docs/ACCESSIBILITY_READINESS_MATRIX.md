# Accessibility and lesson-consistency follow-up

Local follow-up on 2026-12-23 to the
[release readiness baseline](RELEASE_READINESS_MATRIX.md).
See [Phase 5](PHASE_5_READINESS_MATRIX.md) for the latest local accessibility
checks, including a successful Windows WebKit run with a matching driver.
The measurements below retain their original artifact scope.
The library remains 367 draft lessons; no new mathematical model or storage
format is introduced. The live site and portfolio are unchanged.

| Finding | Change | Qualification |
|---|---|---|
| Triangle playback did not demonstrate its own question | **Slide the upper anchor** varies sideways displacement at fixed base 4m and height 2m. The triangle outline and perimeter change while area stays 4m². The primary variable, formula cue and playback use the same displacement | Actual Story frames, model values and desktop/compact polygons are checked; browser playback reaches the declared endpoint |
| A running Playground continued after reduced motion was enabled | The preference change pauses the sweep at its current inputs, settles the display and retains view, camera, pin and playback settings. Disabling the preference does not resume motion automatically | Host lifecycle regression and native Chrome/Firefox media-preference checks |
| Paced values created extra live channels | Hero and timeline outputs explicitly disable live announcements. Values remain visible and readable, sliders keep their value text, and settled feedback retains its polite status | Actual Chrome accessibility-tree and mutation checks; this does not certify spoken output with assistive technology |
| Concurrent local preview windows lost asset connections | Raised the local server's connection queue so several browsers can request assets together; loopback binding and public-file allowlisting are retained | An 18-connection burst regression checks successful responses before worker acceptance; concurrent browser comparison is recorded below |
| Remaining human reviews lacked a concrete handoff | Added a [hands-on review guide](REVIEW_GUIDE.md) with device tasks, NVDA/VoiceOver listening checks, learner observation, per-card mathematical review and a finding template | Instructions only; no human review is marked complete |

## Candidate validation

The source is frozen. Current local candidate: **0.34.0**. Earlier receipts
retain their own artifact scope.

| Gate | Final result | Evidence |
|---|---|---|
| Full JavaScript suite | **1,967 tests pass**: 1,966 functional tests plus the unchanged 1,500ms startup gate. Bootstrap CPU: **491.8ms** | `node tools/run_tests.cjs`; includes the primary-variable integration contract and new motion/triangle regressions |
| Pipeline | **55 tests pass**, all 6,861 model/navigation contracts pass, and all 167,030 notation occurrences resolve | `python tools/check.py`; frozen application source |
| Preview-server follow-up | **19 delivery/preview tests pass**, including the new 18-connection queue regression; these overlap the pipeline's existing delivery tests | `web_delivery_test.py` (12), `web_preview_test.py` (6), `preview_test.py` (1). The next full pipeline invocation discovers 56 tests |
| Source, format and generated artifacts | **320 authored files** pass syntax/whitespace; scoped Prettier, diff whitespace, offline parity and web hash checks pass | `tools/check_source.py`, `npm run check:format`, `git diff --check`, `tools/check_generated.py --integrity-only` |
| Scene markup | **3,331 fragments / 1,482 slot pairs** pass | `tools/check_scene_markup.py` |
| Chrome semantics | **34 states pass** with no unnamed exposed controls/images, broken ARIA references, duplicate IDs, hidden focusable controls or runtime errors | [Accessibility receipt](ACCESSIBILITY_BROWSER.json) |
| Spoken-update preparation | Paced visible text still changes; hero/timeline outputs have live updates disabled. Settled status remains polite | [Native AX and mutation receipt](ACCESSIBILITY_LIVE_READINGS.json); actual speech review remains open |
| Interactive SVG access | Ratio and Composition graph handles expose named sliders before focus and retain focus/value behavior under native arrow keys | [Handle receipt](ACCESSIBILITY_SVG_HANDLES.json) |
| Triangle playback | **Seven browser checks pass** for the sideways endpoint, fixed base/height, changing polygon/perimeter, constant 4m² area and readable primary control | [Playback receipt](TRIANGLE_PLAYBACK_BROWSER.json) |
| Motion preference | Enabling reduced motion pauses at the current mathematical state; waiting does not change the value | [Chrome receipt](REDUCED_MOTION_BROWSER.json); Firefox also checks this behavior |
| Firefox | **24 checks pass**, zero runtime or outside-request errors, in isolated patched Firefox 155 | [Firefox receipt](FIREFOX_BROWSER_REVIEW.json); includes save/reopen/download, shared x, mobile reflow and both new lesson/motion behaviors |
| Preview connection resilience | The same three-context/nine-load test improved from **1/9 ready** at queue 5 to **9/9 ready**, with zero failed connections, at queue 64 | [Before](PREVIEW_CONCURRENCY_BEFORE.json), [after](PREVIEW_CONCURRENCY_AFTER.json); received script hashes were valid in both runs |
| Cold startup and layout | **Nine of nine** fresh Chrome starts pass the 1,500ms native-frame budget; **49 checks pass** including first input response and 1365/390/320px layouts | [Startup receipt](ACCESSIBILITY_STARTUP_BROWSER.json); native second-frame callbacks **777–899ms**, ready marks **682–797ms**, on the recorded local host without network throttling |

The preview server was updated at the existing `127.0.0.1:58617` address so its
browser storage origin is retained. Its file allowlist and loopback-only binding
are unchanged. Concurrency checks measure local delivery resilience rather than
performance on a physical phone or a remote host.

Offline/standalone SHA-256:
`4402716330332daafc74d43890a8d466da89572851ce41f78916d23a89a9c11e`.

Web entry SHA-256:
`a849144c41a9cfc40d7279c8da37114dde6ea242981fc352090aa0556c2e52dc`.

The [web manifest](ACCESSIBILITY_ARTIFACT.json) records each current/retained
asset. Canonical card content retains its baseline hash. Browser receipts are
bound to the candidate hashes; the earlier WebKit compatibility diagnostic is
[preserved separately](WEBKIT_AUTOMATION_LIMIT.json).

The [25-lesson consistency review](LESSON_CONSISTENCY_REVIEW.md) covers the six
suggested learning paths. It checks stories, given values, units, formulas and
scene quantities; 360 sampled valid states contain 7,851 defined finite template
substitutions. This is implementation-team verification, not independent
mathematical review or a learner study.

## Remaining reviews

| Item | Status |
|---|---|
| Physical phone and actual Safari | Open. The local preview binds to the PC's loopback address; see the guide for device-access limitations |
| Screen-reader speech | Open. DOM/AX checks cannot establish what NVDA or VoiceOver actually speaks |
| WebKit engine automation | Installed patched WebKit launches, but the available Playwright adapter fails before loading a page because its authentication protocol differs. No application failure or Safari pass is inferred |
| Independent mathematical and learner review | Open; the draft status is retained |
| Publication | Intentionally not performed; all changes remain local |
