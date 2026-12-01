# Shared Workbench accessibility validation

Date: 2026-11-30. Parent: `73365ce9`.
Local branch: `codex/local-roadmap-completion`.

The [matrix](WORKBENCH_ACCESSIBILITY_MATRIX.md) records the changed behavior and
remaining device review. The library remains 367 draft cards, 1,839 examples,
741 views and 3,613 searchable index entries. Canonical mathematics and model
defaults are unchanged. The preceding
[adapter qualification](GRAPH_ADAPTER_COMPLETION_VALIDATION.md) keeps its own
historical measurements and reports.

| Check | Final result / receipt |
|---|---|
| Functional regressions | 384 focused tests pass: workspace session/store/runtime/links/panel/library, graph input, keyboard/focus lifecycle, adapters, native visuals, games, recovery and startup contracts |
| Authored source | 306 JavaScript/CSS/Python files pass syntax/whitespace checks; pinned formatter and `git diff --check` pass |
| Built browser acceptance | [37 cases / 288 checks pass](BROWSER_WORKBENCH_ACCESSIBILITY.json), all bound to the final standalone SHA |
| Workbench keyboard/AX | 3 contexts / 51 checks at 1365, 390 and 320 px: normal 40-stop Tab tours, modal containment, visible names, focus handoffs, overlays, settings, disclosures and no page overflow |
| Expanded playground | 3 contexts / 36 checks: trusted Tab/Shift+Tab, Enter, Escape, closed-details descendants with layout boxes, hidden/disabled/inert fields, teardown, exact settings and paced scrubber names |
| Forced colors | Both light/dark themes at 1365/320: 4 contexts / 52 checks across 16 native/generic Graph scenarios, actual slider focus and redraw, visible text and exposed AX roles |
| Contrast | Sampled normal field text ≥7.48:1, labels ≥4.51:1 and field focus rings ≥4.31:1. Forced-color outer outline ≥15.95:1; present non-scaling rings ≥4.91:1 after opacity |
| Full default graph AX census | [350 rendered states / 175 graphs / 276 slider instances](WORKBENCH_GRAPH_ACCESSIBILITY_CENSUS.json), no issues in role/name/orientation/range/value/AX presence. Some read-only default graphs intentionally expose no SVG slider; HTML module controls remain available |
| Scene keyboard edits | 8 flows / 32 checks: native composition x, derivative h, generic expected-value input, and read-only repeated-games graphs; focus survives redraw and other module settings remain exact |
| Route continuity | 3 flows / 15 checks: exact independent fractal lens/compare and chaos trace, pins/views/cameras/inputs, active B and overlay preference survive Index navigation; Restore overrides unsaved route cache, focuses the selection and leaves one paused host. Only explicit Saves write storage |
| Shared-host regression | 16 cases / 102 checks: independent state, links in both directions, save/import/restore/recovery, shared axes, mounted-host cleanup and live-motion lifecycle |
| Startup | [3/3 pass](STARTUP_WORKBENCH_ACCESSIBILITY.json): 1,123 / 862.7 / 791.9 ms; max 1,123 ms against unchanged 1,500 ms Node/V8 proxy, source stable |
| Offline integrity | [Manifest/standalone/resource/document/provenance checks pass](ARTIFACT_WORKBENCH_ACCESSIBILITY.json); complete tracked-public-file ZIP audit also passes |
| Publication | Existing local branch only; no push, PR update or deployment |

Artifact SHA-256:
`4f440cd9f37d7275f3c0e33bb10e5e6cd4d09607148a72331fb08b66fd682f42`.
Canonical content SHA-256:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

The full compiler rebuilt prepared data and the standalone document. The final
one-line forced-color ring adjustment reused that full build only after exact
reconstruction proved all JavaScript, template, prepared data and other styles
unchanged; the browser receipt retains this guarded CSS assembly record. All
final browser suites were replayed against the new byte hash.

The three startup attempts were fixed in advance and run after our browser/build
jobs stopped; none were discarded or repeated to obtain a pass. The Node/V8
bootstrap proxy does not measure real phone download, paint or interaction time.

An interim forced-color functional check exposed a dark system Highlight against
the retained navy diagram (1.12:1). The final focused SVG outline and complementary
ring preserve their light color; HTML focus still follows system colors. The
outer outline has three computed SVG units and scales with the viewport. Present
complementary rings retain a non-scaling three-pixel stroke. This is tested in two
Chrome palettes, rather than certified across every operating-system theme.

One initial route-check invocation timed out before any application checks because
its sandbox could not access loopback. It was rerun with scoped local browser
permissions; the final receipt records successful checks against the exact bytes.
Those transport attempts and exploratory contrast probes are not counted as final
acceptance cases.

Physical-phone touch, Safari, browser zoom/reflow across every view, actual
NVDA/VoiceOver speech, complete Atlas/Index/Notebook keyboard tours and independent
learner/mathematics review remain open. This is a bounded Workbench qualification,
not an accessibility certification. [Selected visual proofs](workbench-accessibility-proofs)
include the final focused phone handle.
