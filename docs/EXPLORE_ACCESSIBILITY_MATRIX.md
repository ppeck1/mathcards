# Explore keyboard and accessibility matrix

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This local checkpoint follows `e7cade3b`. Nothing is pushed or deployed;
the live site is unchanged.

Explore now gives each lesson action a distinct accessible name and a labelled
card. A persistent Jump to results button provides a short path past the browse
controls. Search describes both the selected section and topic, while result
announcements wait for a pause in typing. Lesson navigation marks the selected
section rather than always presenting Story as current.

The catalog remains 359 cards, 1,799 examples and 725 declared playground views,
including 192 bounded guided introductions. The eight atlas sections and 24
topics retain their existing identities. No mathematical models, terms or
notation meanings are added.

## Behavior and review matrix

| Feature | Current status | Remaining review |
|---|---|---|
| Distinct lesson links and labelled cards | Pass: all 359 card identity/escaping contracts and actual named Fractal geometry link | Screen-reader links-list interpretation and broader keyboard flow |
| Jump to results | Pass: native Tab/Enter targets the results heading; state/history/query invariants tested | Other collection states and physical input |
| Section and topic search scope | Pass: source contracts, selected-topic deep link and actual desktop/narrow scope display | Broader direct URLs, topic changes, query clearing and reload |
| Polite result announcements | Implemented: typing updates are coalesced for 300 ms and duplicate messages are suppressed; visual results remain immediate; focused contracts pass | Announcement timing, actual screen-reader behavior and long queries |
| Announcement cancellation | Implemented: deliberate actions cancel queued typing messages, and teardown cancels pending work; focused contracts pass | Action races, late callbacks and listener/timer cleanup |
| Current lesson section | Pass: all-card markup contracts and actual Story→Playground→Examples/deep-example markers | Broader defaults and long-session browser behavior |
| Story-to-playground handoff | Pass: corrected shared focus ownership; Enter focuses #lab and selects Playground in the actual browser | Broader story controls and physical-device flow |
| Visible focus and action targets | Pass: declared 44 px tile actions and scoped focus styles; desktop/narrow layout captures | Physical input, full keyboard sequence and broader contrast/clipping review |
| Modular ownership | Pure card and lesson-navigation renderers remain separate from the browse controller and application wiring; focused contracts pass | Broader browser lifecycle and long-session behavior |
| Existing navigation and content | Previous collection return, history and pagination remain in place; catalog/index parity and regressions pass | Broader browser history flows beyond the tested routes |
| Prepared data loading | Pass: eager JSON.parse projections retain canonical data, negative zero, inertness and compiler parity; reference objects remain frozen | Actual phone parsing and transfer; standalone payload increases are recorded in validation |
| Startup test isolation | Pass: both fixed stages run once; serial startup 920.2 ms; the timing case is excluded from functional execution; original test body and 1,500 ms threshold unchanged | Earlier timing and filter failures are retained; the corrected protocol and optimized artifact now pass; external machine load remains outside orchestration |
| Automated checks | Pass: 1,562 JavaScript cases, 36 Python tests, 59 focused checks, 282 authored files and formatting | None for this checkpoint |
| Build, startup and offline delivery | Pass: deterministic parity, offline/ZIP checks and three fixed startup attempts; maximum 989.8 ms under 1,500 ms | Physical-device startup, transfer and full main-view paint |
| Local browser instance | Opened and preserved with topic-scoped query and Jump button; bounded desktop/narrow checks pass | Physical phone, screen reader and complete manual flow |
| Physical phone, screen reader and complete keyboard order | Open | Physical touch, real fonts, full tab sequence, announcements and motion preferences; no certification is claimed |
| Publishing | Excluded | A future explicit instruction before any push or deployment |

The native button, link and select controls retain their usual keyboard
behavior. Jump to results is a focus action, not a new route. Announcement
pacing belongs to the browse controller: it delays speech-region updates while
leaving the visible collection responsive. It does not add a mathematical
animation clock or alter a calculation.

Current-section styling follows the declared route or the programmatic
story-to-playground handoff. It does not claim to track every manual page scroll.
Automated markup and timing checks cannot certify screen-reader output,
physical-phone interaction or the complete keyboard order.

## Source boundaries

[explore-card.js](../src/explore-card.js) renders an existing card with its
heading association and named lesson link. Card content is escaped; the preview
is trusted generated markup from the existing preview renderer.

[lesson-navigation.js](../src/lesson-navigation.js) determines the current
lesson section and produces its navigation markup. It owns neither model values
nor story timing. [app.js](../src/app.js) supplies the card context and connects
programmatic navigation to that display state.

[explore-browser.js](../src/explore-browser.js) owns scope descriptions, the
results jump, announcement pacing and cancellation. Presentation remains in
[explore-browser.css](../src/explore-browser.css) and the existing experience
stylesheet. The shared collection, history helper and mathematical providers
retain their established responsibilities.

The [continuity matrix](EXPLORE_CONTINUITY_MATRIX.md) and
[continuity validation](EXPLORE_CONTINUITY_VALIDATION.md) preserve qualification
of the preceding `e7cade3b` artifact. Their startup and browser observations do
not qualify this new accessibility build.

The [current validation](EXPLORE_ACCESSIBILITY_VALIDATION.md) records results,
browser evidence and the [retained timing failure](STARTUP_TEST_ISOLATION.json).
The fixed-stage [test runner](../tools/run_tests.cjs) changes scheduling, not the
startup test body or its 1,500 ms threshold.
