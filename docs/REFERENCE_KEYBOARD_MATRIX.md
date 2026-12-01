# Atlas, Index and Notebook keyboard matrix

Date: 2026-11-30. Parent: `d2ed89d1`.
Branch: `codex/local-roadmap-completion`. Local work only.

This pass extends the [shared Workbench qualification](WORKBENCH_ACCESSIBILITY_MATRIX.md)
to the reference and private-note views. It adds no cards, mathematical terms,
model defaults or saved-data schemas. The library remains 367 draft cards,
including 175 quantitative lessons and 192 guided introductions.

| Area / principle | Current work | Qualification |
|---|---|---|
| Atlas map keyboard | Keep selection focus through redraw, preserve a persistent reset target, provide keyboard search and leave modified browser shortcuts available | Real built Atlas flows pass at 1365/390/320 px; reset, selection, search, empty/clear and modifiers are checked |
| Concept connections | Shorten the long shortcut list to one Tab entry with visible arrow/Home/End guidance; keep selection focus and mobile order predictable | One shortcut Tab entry, visible hints, filter/selection focus and resize continuity pass; mobile reading order follows the graph-first layout |
| Index results | One result in the Tab sequence; arrows/Home/End browse current matches; Tab continues to definition links | One of 3,613 results in the Tab sequence; arrow/endpoint, query Enter, details links and empty/recovery flows pass |
| Complete symbols and alphabet | Preserve all forms; one Tab entry per group, arrow/Home/End browsing, visible instructions and Escape to close the palette | All notation forms retained; glyph selection, group/letter arrows, Escape and roving reset/mouse synchronization pass |
| Stable search/filter controls | Keep the current input and expose short atomic results; meaningful empty/clear and direct-link behavior | Stable search/filter nodes and short atomic statuses pass in three widths; Index phone order follows its DOM |
| Notebook presentation module | Small view module owns DOM and events; existing notebook storage/replay contracts remain separate | New notebook-view.js and scoped CSS use the existing validated storage; 11 focused view regressions pass |
| Notebook focus | Delete→Undo; Undo/import→meaningful note heading; unchanged notes retain their nodes and disclosure state | Real Delete/Undo/import and keyed node/disclosure retention pass in three widths |
| Private backup actions | Exclude private file picker from Tab, validate before import, return focus without interrupting another control, cancel pending reads on disposal | Filechooser/empty/malformed import and disposal checks pass; native OS picker Escape remains manual |
| Cross-page focus | Preserve explicit lesson/Explore handoffs and connected navigation controls; supply a visible heading when the old focused content is removed | 8 route-focus unit cases and real built navigation pass |
| Capture and history | Close capture before a route removes its opener; retain correct history and safe direct entry | Atlas Back/Forward and capture-close history traversals pass; real browser accelerators remain manual |
| Independent module settings | Visits to Atlas, Index and Notebook retain both Workbench records, inspected module, pins, cameras, inspectors and overlay preference without autosaving | 3 built flows / 15 grouped checks verify six round-trips per width, exact snapshots and no implicit writes |
| Offline and startup | Embed the small Notebook view without new runtime dependencies or eager reference work | Full build and offline/ZIP audits pass; 3/3 startup proxy runs pass, max 1,390.6 ms against 1,500 ms |
| Publication | Existing local branch only | No push, PR update or deployment |

| Remaining review | What is still needed |
|---|---|
| Physical phones and Safari | Native select and file-picker behavior, on-screen keyboard, touch/scroll and SVG focus across devices |
| Actual screen-reader speech | NVDA/VoiceOver announcements, diagram descriptions, definition browsing, status pacing and private-file dialogs |
| Complete application tour | Subject inventory, global search and every lesson-specific tool are outside the bounded three-view flow set |
| Exhaustive contrast and reflow | Sampled controls do not qualify every territory fill, card thumbnail, zoom level or operating-system palette |
| Startup margin | Worst of the fixed three proxy runs leaves 109.4 ms under budget; monitor before adding startup work. This is not phone load/paint timing |
| Mathematics and teaching | Independent learner review and full parameter-product verification remain open |

Final acceptance: **474 focused tests** (470 regressions plus four existing Index
UI contracts against production prepared data) and **192 built browser checks**
in 15 bounded cases. All browser cases share one standalone hash.

See [validation](REFERENCE_KEYBOARD_VALIDATION.md) for final counts and artifact
identity. Historical Workbench, Explore and adapter reports are retained unchanged.
