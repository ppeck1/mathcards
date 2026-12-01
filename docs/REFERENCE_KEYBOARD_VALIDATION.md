# Atlas, Index and Notebook keyboard validation

Date: 2026-11-30. Parent: `d2ed89d1`.
Local branch: `codex/local-roadmap-completion`.

This record belongs to the [reference navigation matrix](REFERENCE_KEYBOARD_MATRIX.md).
Canonical mathematics, model defaults and saved-data schemas are unchanged:
367 draft cards, 1,839 examples, 741 views and 3,613 reference entries. Earlier
[Workbench evidence](WORKBENCH_ACCESSIBILITY_VALIDATION.md) retains its own
measurements, screenshots and hash.

| Check | Final result / receipt |
|---|---|
| Functional regressions | 470 focused tests pass across 49 files, including 32 new Atlas/Index/Notebook/route cases plus existing workspace, graph, keyboard, storage, history, games, recovery and startup contracts |
| Existing Index UI contracts | Four additional existing contracts pass against the final implementation and production prebuilt data: stable mounted search, complete unique visual catalog, every catalog button's owners and catalog selection/filter behavior. Original test source is unchanged; its temporary ignored hydrated copy was removed |
| Authored source | 308 JavaScript/CSS/Python files pass syntax/whitespace checks; pinned formatting and `git diff --check` pass |
| Final browser bundle | [15 cases / 192 checks pass](BROWSER_REFERENCE_KEYBOARD.json), with exact served-byte SHA checks, fresh isolated profiles and blocked external network/service workers |
| Atlas | 3 contexts / 54 checks: map/search/reset/panel focus, keyboard camera, connection filters/shortcuts, link names, history, visible hints and responsive DOM order/focus retention |
| Index | 3 contexts / 30 checks: one result Tab entry, arrow/Home/End selection, Tab to definition links, stable query/filter, query Enter/Escape, empty/clear, all glyphs, palette/letters and coherent roving state |
| Notebook | 3 contexts / 42 checks: real capture/save, accessible current/preserved revisions, normal document Tab tour/disclosures, Delete→Undo, exact Undo, retained note nodes, JSON/Markdown export, chooser/import/errors, replay parameters, pending-read disposal, capture-route Back and skip link |
| Workbench continuity | 3 contexts / 15 grouped checks: each width makes six round-trips through Atlas/Index/Notebook, retaining exact fractal/chaos values, views, cameras, pins and inspectors, active B and overlay preference. Save/Restore override unsaved cache correctly; only explicit Saves write storage |
| Workbench keyboard regression | 3 contexts / 51 checks pass on the same final bundle: focus handoffs, modal containment/Escape, labels, controls, overlays, independent settings, route cleanup and no overflow |
| Sampled focus contrast | Atlas native outlines ≥3.44:1 against opaque computed surrounding backgrounds; two SVG focus strokes ≥8.23:1 against declared territory colors. Index focus rings ≥4.25:1 and sampled text ≥6.21:1. Atlas stroke figures do not qualify every shaded terrain pixel or palette |
| Startup | [3/3 pass](STARTUP_REFERENCE_KEYBOARD.json): 1,390.6 / 1,314.8 / 1,009.3 ms; max 1,390.6 ms against unchanged 1,500 ms Node/V8 bootstrap proxy; source stable |
| Offline artifact | [Resource/manifest/standalone/current-link/provenance audit passes](ARTIFACT_REFERENCE_KEYBOARD.json); tracked-public-file ZIP CRC, private-path exclusion and current-source parity also pass |
| Publication | Existing local branch only. No push, PR update or deployment |

Standalone SHA-256:
`2278df5dac36ba77d8e65be5fcfad4224f9100c6ba58250f0cb50ad19673e55e`.
Canonical content SHA-256:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

The full compiler rebuilt prepared data and the standalone document. No UI-only
assembly shortcut or data-content change is used in this checkpoint. The Index
legacy-contract receipt embedded in the browser record checks hashes of the final
implementation, CSS, prepared reference and original/new tests. An earlier full
38-test raw-reference run loaded Index before its final roving-state adjustment;
it is excluded from the final 474-test count.

The three startup runs were fixed in advance and executed after our browser/build
jobs stopped. None were repeated or discarded to obtain a pass. The measured
worst-case proxy margin is 109.4 ms; this is less headroom than the previous
checkpoint. It does not measure real phone download, paint or interaction time.

Headless Chrome did not dispatch native Alt+Left history navigation. The capture
route test records this tool boundary and uses the browser history API to prove
that an actual history traversal closes the modal, restores meaningful focus and
leaves saved notes unchanged. Native desktop browser accelerators and picker
Escape remain manual checks. Normal BODY focus at the document Tab boundary is
permitted; controls disappearing after an action must have a meaningful target.

Physical phones, Safari, NVDA/VoiceOver speech, every OS palette/zoom setting and
the complete Subjects/global-search/lesson-specific keyboard tour remain open.
This is bounded keyboard and AX-tree qualification, not accessibility
certification. [Selected visual proofs](reference-keyboard-proofs) use only fresh
fixture notes and canonical data, never private user records.
