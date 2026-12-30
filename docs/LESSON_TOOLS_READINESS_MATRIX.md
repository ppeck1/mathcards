# Lesson tools, reflow and repeatable review

Local follow-up on 2026-12-24 to the
[accessibility readiness review](ACCESSIBILITY_READINESS_MATRIX.md).
Latest local candidate: [recovery, routing and public packaging](RECOVERY_READINESS_MATRIX.md).
The results below retain their original artifact scope.
The current 367-card library, model defaults and storage formats are retained.
The live site and portfolio are unchanged.

| Finding | Change | Qualification |
|---|---|---|
| Enlarged text overflowed the shared header | Header navigation and search wrap within the viewport | Actual 400% reflow-equivalent and synthetic 200% text states |
| A tall sticky Story panel stranded Play outside the viewport | Desktop panels scroll their own controls when needed, with clearance for focus outlines; mobile panels retain ordinary page flow | Native Tab/Shift+Tab and point hit checks, without injected CSS |
| Reveal removed its own focused button | Focus moves to the revealed Connections section only when Reveal owned focus. Unrelated programmatic activation retains its focus and scroll | Lifecycle regressions and six-card native checks |
| Lost pointer capture left a drag active | Shared scene input ends once, drops queued uncommitted movement and preserves the last committed mathematical value. Normal pointer release still commits its exact position | Native lost-capture event, outside release, hover and lifecycle regressions |
| Save feedback could intercept or obscure a control | Passive notifications do not intercept pointer input and dismiss on the next pointer/keyboard intent. Programmatic focus preserves newly displayed fallback explanations | Short-viewport, enlarged-text and route-fallback checks |
| Browser release checks lived in temporary scripts | Added an optional [repository harness](BROWSER_REVIEW.md) that uses an existing driver and fresh synthetic profiles, checks the preview's identity/hash and retains each run's receipt | Pure CLI/identity/startup-summary tests plus native browser execution |

## Validation

Application source is frozen. Candidate version remains **0.34.0**. Earlier
readiness receipts retain their own artifact scope.

| Gate | Result | Evidence |
|---|---|---|
| Complete JavaScript suite | **1,980 tests pass**: 1,979 functional checks plus the unchanged 1,500ms startup gate. Bootstrap CPU **596.9ms** | `node tools/run_tests.cjs`; includes browser-harness contracts, notification focus, Reveal handoff and pointer-capture regressions |
| Pipeline | **56 distinct checks validated**; 55 passed in the full run, and deterministic assembly passed on its frozen-source rerun | `python tools/check.py`; `python -m unittest discover -s tests -p pipeline_test.py -k standalone_build_determinism -v`. The initial deterministic comparison crossed the final notification edit; the frozen rerun is byte-identical |
| Content and notation | 6,861 numeric/navigation contracts pass; all 167,030 public notation occurrences resolve | Pipeline output; canonical definitions remain unchanged |
| Source and format | 320 authored source files pass syntax/whitespace; scoped Prettier and diff-whitespace checks pass | `tools/check_source.py`, `npm run check:format`, `git diff --check` |
| Built reflow | **32/32 states pass**, with no whole-page overflow, obscured focused controls or runtime/network errors | [Reflow receipt](REFLOW_BROWSER_REVIEW.json), [baseline](REFLOW_BEFORE_REVIEW.json). 400% equivalent uses 320×225 CSS pixels at DPR4; text enlargement doubles computed HTML-element sizes, not native browser zoom |
| Lesson tools | **90/90 native checks pass** across six noncryptographic lessons and preserved-version Notebook records | [Lesson-tool receipt](LESSON_TOOLS_BROWSER.json); presets preserve independent Story/view/pin settings, grammar/definition Back works, exports preserve records, Reveal retains focus |
| Motion and pointer lifecycle | **26/26 native checks pass** with no runtime/network errors | [Final receipt](MOTION_TOOLS_BROWSER.json), [before](MOTION_TOOLS_BEFORE.json); Story, Chaos, Fractal, Atlas and actual lost-capture/outside-release/hover checks |
| Repository browser harness | **28 smoke checks pass**, including programmatic fallback focus and native notice dismissal | [Harness receipt](REPOSITORY_BROWSER_REVIEW.json); see [repeatable command](BROWSER_REVIEW.md) |
| Cold startup | **All nine predetermined fresh launches pass**, with no failed or discarded attempts. Native second-frame callbacks **813–1,073ms** | Same harness receipt, loopback delivery on the recorded host while validation ran; no slow-network or phone guarantee |
| Firefox | **24/24 checks pass** on isolated patched Firefox 155, with no application or outside-request errors | [Firefox receipt](TOOLS_FIREFOX_BROWSER_REVIEW.json); physical Safari and spoken output remain separate |
| Artifact integrity | Offline parity and current/retained web hashes match | `python tools/check_generated.py --integrity-only`; [asset manifest](LESSON_TOOLS_ARTIFACT.json) |

The optional harness adds no application runtime dependency and installs no
browser. It requires an existing driver, refuses non-loopback or stale previews,
uses synthetic data in fresh profiles and writes a separate timestamped receipt
for every review run. Its command is available as `npm run review:browser`.

Offline/standalone SHA-256:
`f571651ca70de00aa2035ebd07abd34a8d6e388acf9b6b2f5bd866efb045f7c0`.

Web entry SHA-256:
`7fdd272552c88ec813cf2649dd6f03ec8bb4c49c359d0509adc91ab3199c2ff6`.

Canonical content SHA-256 remains:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

## Remaining reviews

| Review | Status |
|---|---|
| Physical phone and actual Safari | Open; the loopback preview is not directly reachable from a phone |
| Screen-reader speech | Open; native accessibility-tree and keyboard checks do not replace NVDA/VoiceOver listening |
| Real OS blur/visibility transitions | Open; the headless probe did not emit actual window blur/visibility events |
| Independent mathematical and learner review | Open; implementation-team checks are not independent review or evidence of learning outcomes |
| Publication | Intentionally not performed; all changes remain local |

Use the [hands-on guide](REVIEW_GUIDE.md) for those reviews and
[browser-review instructions](BROWSER_REVIEW.md) for repeatable local automation.
