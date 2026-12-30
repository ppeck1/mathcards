# Lesson-state and edge-case matrix

See the [Phase 4 matrix](PHASE_4_READINESS_MATRIX.md) for moving between lessons,
Workbench and Notebook, the [Phase 3 matrix](PHASE_3_READINESS_MATRIX.md) for lesson alignment
and the [Phase 2 matrix](PHASE_2_READINESS_MATRIX.md) for phone readability.

Date: 2026-12-01. Parent: `542bd0ab`.
Branch: `codex/local-roadmap-completion`. Local work only.

This pass checks recovery and continuity after the
[application keyboard pass](APPLICATION_KEYBOARD_MATRIX.md). The library remains
367 draft cards, 175 quantitative and 192 guided, with 741 views, 1,839 examples
and 3,613 index entries. Mathematical content, defaults and saved-data schemas
are unchanged.

| Area / principle | Result | Qualification |
|---|---|---|
| Incomplete lesson and Workbench inputs | Fixed: leaving an unfinished number no longer prevents reopening. Valid module data and private editor drafts are kept separately | Blank input and exact correction pass at 1365/390/320 px; order, view, camera, pin and peer settings survive page visits |
| Explicit invalid actions | Invalid edits remain visible and correctable; new Pin, Capture and Compare reject unsupported input | Blank, typed incomplete exponent and out-of-range values tested; existing pin can be removed safely; no silent clamping |
| Per-card playground memory | Inputs and complete view settings survive leaving a lesson and browser Back | Composition reopens with exact nondefault parameters, graph, camera and pin; private blank/order draft can then be corrected |
| Companion-story folds | Fixed: collapsing pauses the existing story instead of destroying it | Duel, mixed-strategy and repeated-game stories keep their actual controller, DOM and edited values through collapse/reopen and same-lesson history |
| Animation lifecycle | Fixed: settling a pause also settles the module inspector | Pending fractal lens reaches its saved 3× target; rapid inputs, pause, chaos replay and switching stop further parameter writes |
| Detached controls | Fixed: removed playgrounds release native handlers and ignore delayed callbacks | Old numeric/Focus/details controls and a deliberately queued pointer frame cannot mutate the inactive slot or re-inert the page |
| Mobile readings | Fixed: long narrative equations wrap while numerical readings stay together | Duel equation fits at 390 and 320 px, including internal content bounds; selected 320 px proof visually reviewed |
| All-module boundary inventory | Passed bounded contract and markup checks across all 367 modules, 862 controls and 741 views | 5,054 unique parameter partitions, 40,768 ordinary/pinned/reference/peer render contexts and 4,229 malformed patch checks; all 125 dependency hashes verified current |
| Undefined mathematics | Finite supported inputs may intentionally produce undefined output | All 17 inventoried undefined cases retain bounded explanations; logarithm and derivative browser cases remain inspectable and pinnable |
| Guided and game states | Passed full declared guided example/stage combinations and bounded game partitions | 192 × 5 × 3 = 2,880 guided states; 244 mixed/repeated/duel partitions. Guided states are already included in the all-module inventory |
| Shared Workbench regression | One visual host, independent records and explicit saving remain intact | Route/filter/search/lesson round-trips and saved-state restore pass; 51 existing keyboard/state checks replayed on final bytes |
| Modular ownership | App caches transient editor/view state; existing controllers own pausing and teardown | No new renderer, mathematical model, dependency, storage format or background persistence |
| Startup and offline package | Passed | Final fixed three-run startup proxy max 774.1 ms against unchanged 1,500 ms; full build and offline/package audits pass |
| Publication | Local only | No push, PR update or deployment |

| Remaining review | What is still needed |
|---|---|
| Physical phone and Safari | Real touch/scroll, on-screen keyboard, native select/file picker and SVG focus |
| Spoken assistive technology | NVDA/VoiceOver wording, announcements, pacing and diagram descriptions |
| Arbitrary lesson combinations | Continuous parameter products, every preset combination, theme/zoom and independent mathematical/learner review; finite partitions do not prove all possible states |
| Private native number buffers | An unparseable browser buffer such as `1e` is safely rejected and correctable; its private characters are not preserved through page navigation |
| Story reading position across unrelated pages | Collapse and same-lesson sections preserve the mounted story. Leaving for an unrelated page destroys story playback; the per-card cache retains playground settings, not a serialized story reading position |
| Real-device startup | The Node/V8 budget excludes delivery, layout, paint and storage restoration; the offline HTML is about 27.5 MB before compression |

Final acceptance: **594 focused tests** and **172 built-browser checks in 27
cases**. [Validation](LESSON_STATE_VALIDATION.md) records final artifact identity,
coverage boundaries and evidence. Earlier checkpoint reports remain historical.
