# Explore continuity matrix

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This local browsing checkpoint follows `bca018bc`. Nothing is pushed or deployed;
the live site is unchanged.

Explore now keeps the path from a collection to a lesson and back. Section,
topic, query and expanded page count describe the collection. A lesson opened
from that collection can offer a contextual return link, with the collection's
name and the selected card available for focus restoration.

The catalog remains 359 cards, 1,799 examples and 725 declared playground views,
including 192 bounded guided introductions. The eight atlas sections and 24
topics retain their existing identities. This change adds no cards, mathematical
models, terms or notation meanings.

## Behavior and review matrix

| Feature | Current status | Remaining review |
|---|---|---|
| Section, topic and directory history | Pass: focused contracts, including duplicate-event handling; actual section and initial-directory Back/Forward | Broader topic and long-session browser review |
| Query and page changes | Pass: replace-entry contracts and actual expansion from 12 to 24 cards | Broader continuous-typing and history review |
| Expanded collection routes | Pass: bounded page contracts and actual restoration of 24 cards | Shared links, reload and physical-browser review through the final page |
| Contextual lesson return | Pass: matching-entry contracts; actual Playground, worked-example, reload and return flow | Broader unrelated-entry and long-session review |
| Returning to the chosen card | Pass: focus/scroll contracts; actual Enter opening and return to the exact later-page link | Complete keyboard flow and physical-device behavior |
| Native link behavior | Pass: modified/middle/direct-link contracts; actual keyboard activation | Actual Ctrl/Cmd, middle-click and new-tab review |
| Scoped search on initial load | Pass: initial scoped placeholder and route contracts | More direct section/topic URLs and reload cases |
| Context validation | Pass: version, exact entry/card, scope/query/visible-page and malformed/oversized-context contracts | Independent review of broader stale-context cases |
| Modular ownership | Pass: pure helpers, controller/application integration and cleanup contracts | Complete browser lifecycle review |
| Existing content and index | Pass: no added identities or definitions; canonical content hash unchanged | Independent mathematical and teaching review remains separate |
| Automated checks | Pass: 1,540 JavaScript and 35 Python tests; 37 focused browse/navigation checks; 280 authored source files and formatting | Independent mathematical/teaching and complete manual review remain separate |
| Build, startup and offline delivery | Pass: deterministic standalone parity, three fixed startup attempts with maximum 1048.5 ms under 1,500 ms, and final offline/ZIP audits | Real phone delivery, memory, layout and main-view timing |
| Local browser instance | Opened and preserved on Real logarithm with “Back to Numbers”; bounded history/example/keyboard flow passes | Complete browser and physical-device review |
| Physical phone and assistive technology | Open | Physical touch, real fonts, complete keyboard order, motion preferences and screen-reader behavior |
| Publishing | Excluded | A future explicit instruction before any push or deployment |

Section and topic choices create useful navigation stops. Typing and expanding
the same collection update that stop. The app does not create a history entry
for every character typed. The page count is bounded by available content.

Return context belongs to the exact lesson entry. A direct lesson link or a
lesson reached from another page uses the normal Explore navigation unless a
valid matching return context exists. Labels come from the canonical section
and topic data. Focus restoration applies to a card actually present in the
restored collection, with a collection heading available as the fallback.

## Source boundaries

[explore-navigation.js](../src/explore-navigation.js) owns pure normalization,
browse hashes and versioned `history.state.mathcardsExplore` records. Each entry
stores only the information needed to return to its collection and card. The
helper does not write browser storage or maintain an application visit log.

[explore-browser.js](../src/explore-browser.js) owns bounded page paths,
navigation intent, the mounted controls and card-focus lookup.
[explore-collection.js](../src/explore-collection.js) retains the existing atlas
membership and learner order. [app.js](../src/app.js) coordinates history, lesson
entry, contextual return, route events and view cleanup. Story and playground
models retain their existing state and animation ownership.

The [Explore sections matrix](EXPLORE_SECTIONS_MATRIX.md) and
[sections validation](EXPLORE_SECTIONS_VALIDATION.md) preserve qualification of
the preceding `bca018bc` interface. Their startup and browser results belong to
that artifact; current continuity checks are recorded separately here.

The [continuity validation](EXPLORE_CONTINUITY_VALIDATION.md) records exact
qualification and [desktop evidence](presentation-explore-continuity/lesson-return.jpg).
