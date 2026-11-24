# Explore sections validation

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This checkpoint follows `46eff107`. Nothing is pushed or deployed.

The [matrix](EXPLORE_SECTIONS_MATRIX.md) records the eight atlas territories,
their 24 subtopics and the remaining review. All 359 cards retain access through
All ideas, scoped browsing and shared search. Territory counts overlap; results
within each collection are unique and retain the existing learner order.

## Ownership and boundaries

The pure collection module projects the existing atlas data, without another
classification. Its future-card fallback keeps unmapped lessons discoverable.
The browser controller owns selection, query, pagination, focus and cleanup.
The application supplies the shared search service and existing card renderer.
Filtering replaces only the collection content, preserving the search input and
live hero. Only six starter previews render on the overview; lists start with
12. Further previews are created when requested.

Browse paths retain section, full topic identity and query. A section change
resets its topic and page length while retaining the query. Clear search keeps
the current section. All sections returns to the directory. Native buttons,
selects, selected-state attributes and one live announcement region describe
these changes. Search-result counts are also visible.

No cards, model values, mathematical terms, notation meanings or declared
playground views change. The catalog remains 359 cards, 1,799 examples and 725
views, including 192 bounded guided introductions. The pre-existing untracked
`.local/` directory remains untouched and excluded from the offline package.

## Verification

| Check | Result | Scope |
|---|---|---|
| Focused browse and navigation | Pass: 21 tests | Collection membership, all-card pagination, scoped query/topic intersections, routes, input identity, focus, escaping, cleanup and existing learner/map navigation |
| Full JavaScript suite | Pass: 1,524 tests, zero failures/skips | Complete application regressions |
| Python pipeline and notation | Pass: 35 tests; 161,112 resolved notation occurrences, zero unresolved/review items | Existing content, independent references, deterministic generation and private boundaries |
| Authored source and formatting | Pass: 279 authored files; declared Prettier scope | Syntax and whitespace |
| Build and canonical parity | Pass | Existing catalog SHA-256 unchanged |
| Startup | Pass: three of three; median 925 ms, maximum 940.7 ms | Three predeclared attempts against the existing 1,500 ms Node/V8 proxy gate |
| Offline package | Pass: standalone parity, one embedded script, zero external resources; final ZIP CRC/source/private-boundary audit | Final ZIP CRC, source-byte parity, standalone parity and private exclusions |
| Desktop browser | Pass: directory, section, topic and scoped search | Shape and space: 40 lessons; Fractals and spaces: 12; “fractal”: one matching lesson. Search remains focused. Returning to All sections restores the directory. |
| Narrow browser | Pass: directory and selected collection layout | Actual narrow-browser captures retained; this is not physical-phone qualification. |
| Physical phone and accessibility | Open | Complete manual flow, touch, real fonts, keyboard, focus order, motion preference and screen-reader review |

The fresh review instance is `http://127.0.0.1:50579/#explore`. The tab is
preserved on the desktop directory. Temporary narrow viewport sizing was reset.
The loopback helper serves only the built app and identity endpoint.

Browser evidence:

- [Desktop section directory](presentation-explore-sections/desktop-directory.jpg)
- [Narrow section directory](presentation-explore-sections/narrow-directory.jpg)
- [Narrow selected collection](presentation-explore-sections/narrow-collection.jpg)

The narrow captures are 375 pixels wide. They demonstrate the responsive layout
in this browser, not physical touch, assistive technology or all device fonts.
Complete browser back/forward, reload and keyboard review remain open.

## Startup identity and limits

Report: [STARTUP_EXPLORE_SECTIONS.json](STARTUP_EXPLORE_SECTIONS.json).

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `9f8a89f70214cddca2a0e334965c427c47702d3304853be26b3f06796e420c7f` |
| Canonical catalog | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `3b7cd31295bc4fbbd354305d96fdfff69bbe197bbe6a5ab2310f49cd89666e25` |
| Measured qualification inputs | `57cb8d9cab0a57716da301c7182e32cfcaaded1388b47af876e046d17ffe1076` |

All three fixed attempts are retained. Gate times: 940.7, 925, 922.2 ms.
The separate built-inline diagnostic measured median 860.123 ms and maximum 865.627 ms; it does not replace the gate.
The standalone artifact is 24,849,272 bytes. Its local gzip-level-6 estimate of 3,176,305 bytes is not a production transfer measurement.


The acceptance gate is a Node/V8 proxy. It excludes disk/network delivery,
HTML/CSS parsing, layout, paint, storage restoration, main-view mounting, native
MathML, physical phone input and assistive technology. Source strings are read
before the timer and operating-system caches are not flushed. Every predeclared
attempt is retained. A separate built-inline diagnostic does not replace the
gate. Earlier story-stage reports qualify their recorded artifacts.
