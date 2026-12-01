# Subjects, global search and lesson tools keyboard matrix

Date: 2026-11-30. Parent: `dea1d265`.
Branch: `codex/local-roadmap-completion`. Local work only.

This pass extends the [reference navigation qualification](REFERENCE_KEYBOARD_MATRIX.md).
It changes presentation and navigation, with no new lessons, mathematical terms,
model defaults or saved-data schema. The library remains 367 draft cards.

| Area / principle | Implementation | Qualification |
|---|---|---|
| Subjects controls | Stable filter nodes and atomic count, Clear filters, query Enter/Escape, append-only batches and first-new-heading focus | 42 built checks at 1365/390/320 px, including final batch and first-new-heading focus |
| Subjects continuity | In-memory filters and batch size survive native subject links and Back; URL controls the selected concept | Native subject links, Return and Back retain query/book/status filters and a 24-card batch |
| Compact global search | Named search and controlled suggestions, arrow/endpoint/Escape navigation and native modified links | 36 built checks use actual Chrome AX name/controls/region/status evidence; unsupported searchbox expanded metadata removed |
| Full search | One result Tab entry, visible instructions, Clear search and stable input; kind restored only for the matching query | One result Tab entry; Clear/Escape, filter retention through Back and new-query reset pass |
| Header handoffs | New suggestion routes focus content; same-hash suggestions/Enter/See all focus the existing destination without remount | New-route content focus and same-hash existing-node focus pass for suggestions, Enter and See all |
| Story navigation | Endpoint Next/Back moves focus to the enabled step playback action; story sliders expose readable unit/progress values | 84 built story checks across four representative families; endpoint handoffs and readable range/progress metadata pass |
| Same-lesson continuity | Valid section/example/base routes and Back use the existing handoff, pausing clocks without rebuilding the lesson | Story and lab values, graph, camera, pin and actual controller/DOM node survive section/example routes and Back |
| Lesson scene tools | Fractal, chaos and duel endpoint/hide handoffs; What changed focuses its result; explicit chaos steps use committed inputs | 44 built tool checks include normal-animation rapid chaos [1,2,3,4,5], refinement and duel actions; both starts and peer settings remain exact |
| Compact guided text | Long textual quantity tokens wrap; numeric-story readings retain their existing non-wrapping/pacing behavior | Guided textual tokens wrap and no page-wide overflow occurs in tested phone layouts; numeric-story pacing is unchanged |
| Definitions | Small vocabulary text has stronger contrast and lookup links remain keyboard-reachable | Measured 12 px vocabulary text improved from 3.47:1 to at least 6.07:1; actual lookup links and open fold verified |
| Workbench records | Subjects/search/lesson visits preserve both full module records, active B, overlay preference and one paused host; no implicit writes | 3 built continuity cases / 15 grouped checks; six round-trips per width and only explicit Save writes |
| Modularity and startup | Existing views own UI events; app owns route handoffs and small in-memory view caches. Search remains lazy | Full compilation and guarded corrections audited; 3/3 startup runs pass, max 668.8 ms against 1,500 ms; offline/ZIP checks pass |
| Publication | Existing local branch only | No push, PR update or deployment |

| Remaining review | What is still needed |
|---|---|
| Physical devices and Safari | Native selects/file picker, touch/scroll, on-screen keyboard and SVG focus |
| Actual screen-reader speech | NVDA/VoiceOver wording, status pacing, diagram descriptions and focus announcements |
| Native browser shortcuts | Headless key dispatch does not qualify OS/browser accelerators or picker Escape |
| Exhaustive lesson states | These are representative story/tool families; every parameter combination and all lesson-specific content still need broader learner review |
| Contrast and zoom | Sampled controls do not certify every diagram pixel, territory color, theme or reflow setting |
| Startup headroom | Fixed three-run proxy max 668.8 ms leaves 831.2 ms under 1,500 ms; this does not measure real phone download/paint |

Final acceptance: **582 focused tests** (576 regressions plus six existing search
contracts) and **272 built-browser checks in 28 cases**, all browser receipts
bound to the final standalone hash.

See [validation](APPLICATION_KEYBOARD_VALIDATION.md) for final case counts,
artifact identity and limitations. Prior checkpoint reports remain historical.
