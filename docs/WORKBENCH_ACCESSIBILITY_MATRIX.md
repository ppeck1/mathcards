# Shared Workbench accessibility matrix

Date: 2026-11-30. Parent: `73365ce9`.
Branch: `codex/local-roadmap-completion`. Local changes only.

This pass checks the one shared playground’s keyboard flow, accessible names,
focus visibility and module continuity. It adds no lessons or graph adapters;
the library remains 367 draft cards, including 175 quantitative cards with Graph
adapters and 192 guided introductions. The preceding
[adapter completion matrix](GRAPH_ADAPTER_COMPLETION_MATRIX.md) retains its
historical browser and touch qualification.

| Principle | Current implementation | Qualification |
|---|---|---|
| One shared visual space | One selected module owns the controls, animation and stage; compatible peer graphs remain inert | 37 built cases / 288 checks pass across bounded flows |
| Focus follows an explicit action | Restore focuses the current module heading; Connect/Disconnect focus the visible counterpart; Delete focuses Undo and Undo returns to the saved selector | Real built keyboard checks pass at 1365/390/320 px |
| Complete module continuity | Both modules retain inputs, view, camera, pin and inspector when switching or leaving and returning; the inspected slot and overlay preference also remain | Exact built fractal/chaos snapshots, active B and explicit saved Restore pass; writes occur only on Save |
| Expanded-view focus | Focus enters at Exit; Tab/Shift+Tab wrap across available controls; closed disclosures, disabled fields and inert/hidden controls are excluded; Escape returns focus | Lifecycle regressions and 36 real built keyboard checks pass at three widths |
| Native graph slider keys | Arrows and Home/End remain; Page Up/Down and Shift+Arrow move ten steps; endpoints do not rewrite settings or pause animation; browser and composition shortcuts are left available | Unit cases and 8 built keyboard flows / 32 checks pass; all 276 default SVG sliders pass the AX census |
| Names follow visible labels | Directional names include From A/Into B and change in reverse; Inspect names include the module title; saved selector uses its visible label | Built Chrome AX checks pass in both link directions; saved selector and Inspect names retain visible words |
| Readable focus and text | Stronger field focus rings and graph outlines; module labels and connection note have darker text; focused dark SVGs preserve a light outer outline and non-scaling ring in forced colors | Sampled label contrast ≥4.51:1 and field rings ≥4.31:1. Both forced palettes pass 52 checks: outer outline ≥15.95:1; present non-scaling rings ≥4.91:1 after opacity |
| Quiet changing numbers | Module output bands explicitly suppress live announcements; named scrubber values follow paced visible readings; saved status stays mounted and atomic | Built markup/lifecycle checks pass; actual screen-reader speech review remains open |
| Private save/import controls | The private file picker is excluded from Tab order; import success/error/cancel have safe focus targets without interrupting another focused control | 13 focused library regression tests pass; built Tab tour excludes the private picker and verifies Delete/Undo focus |
| Offline startup | No extra host, runtime dependency, schema or eager index work | 3/3 startup proxy runs pass; max 1,123 ms against unchanged 1,500 ms budget; standalone/resource/ZIP checks pass |
| Publication | Existing local branch only | No push, PR update or deployment |

| Remaining review | What is still needed |
|---|---|
| Physical phones and Safari | Touch scrolling, focus visibility with the on-screen keyboard, browser-specific SVG focus and layout |
| Screen-reader speech | NVDA/VoiceOver reading order, slider pronunciation, status pacing and expanded-view announcements; Chrome AX checks do not qualify actual speech |
| Full application keyboard tour | This pass targets the shared Workbench; Atlas, Index, Notebook and every lesson-specific tool still need a complete combined manual tour |
| Full contrast/zoom coverage | Sampled Workbench controls are covered; all visual labels, browser zoom/reflow combinations and operating-system themes are not exhaustively checked |
| Mathematics and teaching | Independent learner/lesson review and complete parameter products remain open |
| Cross-concept overlays | Separate semantic and unit verification is required before relaxing same-module compatibility |

See the [validation record](WORKBENCH_ACCESSIBILITY_VALIDATION.md) for exact
artifact hashes, check counts and bounded limitations. Nothing in this matrix
claims a full accessibility certification.
