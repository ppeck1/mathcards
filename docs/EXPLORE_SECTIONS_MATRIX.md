# Explore sections matrix

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This browsing checkpoint follows local commit `46eff107`. Nothing is pushed or
deployed; the live site is unchanged.

Explore now separates choosing a subject from browsing its cards. The overview
offers eight visual sections from the existing atlas, followed by six starter
cards. Choosing a section opens its lessons and three more specific topics.
All ideas remains available, and search can cover the whole collection or the
selected section and topic.

The catalog remains 359 cards, 1,799 examples and 725 declared playground views,
including 192 guided introductions. This change adds no cards, mathematical
models, terms or symbol meanings. The existing searchable index remains the
source of search matches.

## Browse structure

| Existing atlas section | Available cards | Existing topics |
|---|---:|---|
| Foundations | 45 | Mathematical language; Sets and proof; Function rules |
| Numbers | 28 | Real numbers and ratios; Powers and logarithms; Complex numbers |
| Algebra and structure | 52 | Algebraic rules; Linear algebra; Equations and optimization |
| Shape and space | 40 | Geometry and measurement; Vectors and transformations; Fractals and spaces |
| Change and motion | 37 | Limits and continuity; Calculus; Dynamical systems |
| Chance and inference | 65 | Probability; Bayesian inference; Statistics |
| Computation | 73 | Graphs and networks; Algorithms; Linear-time algorithms |
| Applied mathematics | 68 | Growth and scale; Optimization; Physical models |

All 359 canonical cards have an existing atlas membership. Section counts
overlap: 41 cards appear in more than one territory, producing 408 memberships.
Within a chosen collection each card appears once, in the established learner
order. Future cards without a map membership remain reachable through All ideas
and a More ideas section rather than disappearing.

## Feature and review matrix

| Feature | Current status | Remaining review |
|---|---|---|
| Eight-section visual directory | Pass: source contracts and actual desktop/narrow rendering | Physical-phone hierarchy, labels and spacing |
| Six starter cards | Pass: only six previews created on the overview | Confirm the opening path is useful to a new learner |
| Section and topic browsing | Pass: existing eight regions and 24 topics; desktop section/topic smoke check | Complete manual flow, physical input and empty-state review |
| All ideas and scoped search | Pass: shared matches, unique results and actual scoped browser query | Broader queries, symbols and complete zero-result recovery review |
| Twelve-card list pages | Pass: all 359 cards reached exactly once; focus tested on the first new card | Actual-browser final-page and load-more keyboard review |
| Direct browse/query routes | Pass: encoded round trips, malformed and foreign scope contracts | Actual-browser reload and back/forward review |
| Modular ownership | Pass: pure collection, separate browser controller and cleanup contracts | Complete browser lifecycle review |
| Controls and readable status | Pass: native controls, selected states and one live announcement region; search focus preserved in the browser | Keyboard, focus order and screen-reader announcements |
| Existing content and index | Pass: all 359 cards covered; no new content identities or definitions; canonical hash unchanged | Independent mathematical and teaching review remains separate |
| Automated checks | Pass: 1,524 JavaScript and 35 Python tests; 21 focused browse/navigation checks; 279 authored source files and formatting | Independent mathematical/teaching and complete manual review remain separate |
| Build, startup and offline delivery | Pass: deterministic standalone parity, three fixed startup attempts with maximum 940.7 ms under 1,500 ms, and final offline/ZIP audits | Real phone delivery, memory, layout and main-view timing |
| Local browser instance | Opened and preserved on the desktop directory; scoped section/topic/search and narrow collection checks pass | Complete browser flow remains separate |
| Phone and assistive technology | Open | Physical touch, real fonts, keyboard, motion preferences and screen-reader review |
| Publishing | Excluded | A future explicit instruction before any push or deployment |

## Source boundaries

[explore-collection.js](../src/explore-collection.js) projects learner-ordered
cards and existing atlas memberships into browse collections. It does not
create another mathematical classification or own browser state.

[explore-browser.js](../src/explore-browser.js) owns the directory, selection,
query, pagination and browse routes; [explore-browser.css](../src/explore-browser.css)
owns their presentation. [app.js](../src/app.js) supplies the existing atlas,
search service and card previews. The live hero and story/playground mechanics
retain their own lifecycles.

The [atlas regions](../src/atlas-regions.js) remain the shared classification.
The [story-stage matrix](STORY_STAGE_MATRIX.md) and vector-stage validation
remain evidence for the preceding story checkpoint; they do not qualify this
new Explore interface.

The [current validation](EXPLORE_SECTIONS_VALIDATION.md) records check results,
artifact boundaries and actual browser captures. The
[desktop directory](presentation-explore-sections/desktop-directory.jpg) and
[narrow directory](presentation-explore-sections/narrow-directory.jpg) are
screenshots of this local build.
