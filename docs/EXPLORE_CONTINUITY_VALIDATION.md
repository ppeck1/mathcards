# Explore continuity validation

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This checkpoint follows `bca018bc`; nothing is pushed or deployed.

The [matrix](EXPLORE_CONTINUITY_MATRIX.md) records current navigation behavior
and remaining review. The catalog remains 359 cards, 1,799 examples and 725
declared views, with 192 guided introductions. No mathematical models, terms,
notation meanings or atlas classifications are added.

## Navigation contract

The pure navigation helper validates bounded Explore paths and per-entry
`history.state.mathcardsExplore` context. It uses canonical atlas identities
and shared search results to check that a return card belongs to the saved
visible collection. Labels are derived from the atlas, never stored as HTML.
These records write no local storage and contain no mathematical model state.

Section, topic and directory choices push history entries. Search, pagination
and clearing a query replace the current entry. The initial directory is tagged
before the first deliberate transition, without changing its initial focus.
Expanded page counts appear before the search query in the URL. Query text can
contain literal “page”, “search”, slashes and mathematical symbols without
changing how the path is parsed. Oversized or malformed paths cannot request
unbounded previews.

Opening a visible card stores its collection and focus target in the browse
entry, then creates a matching lesson entry. A normal same-card outline/example
link preserves valid lesson context. A contextual return link restores the
collection, its page depth and the chosen card's focus. Browser Back/Forward
uses the same data. A valid browse entry without a visible focus target focuses
the collection heading. Modified clicks and links without context retain native
behavior. Direct or unrelated lesson entries do not acquire a global return path.

The application separates differing-hash traversal from same-hash popstate
restoration to avoid duplicate route mounts. Browse repainting retains the
existing live hero; route teardown removes collection and lesson listeners.

## Verification

| Check | Result | Scope |
|---|---|---|
| Focused navigation and host | Pass: 37 tests | Paths, membership, page/query bounds, actual app history handlers, focus, native links and cleanup |
| Full JavaScript suite | Pass: 1,540 tests, zero failures/skips | Complete application regressions |
| Python pipeline and notation | Pass: 35 tests; 161,112 resolved notation occurrences, zero unresolved/review items | Independent references, content/index parity, generation and private boundaries |
| Authored source and formatting | Pass: 280 authored files; declared Prettier scope passes | Authored syntax and whitespace |
| Offline build and package | Pass: standalone parity, one embedded script, zero external resources; final ZIP CRC/source/private-boundary audit | Standalone identity, CRC, current source-byte parity and exclusions |
| Startup | Pass: three of three; median 938.5 ms, maximum 1048.5 ms | Three fixed attempts against the existing 1,500 ms Node/V8 proxy gate |
| Desktop browser | Pass: section Back/Forward, expanded page, keyboard lesson entry, outline and example navigation, reload and focused return | Numbers 12→24 of 28; Real logarithm opens from the later page; Playground and the explicit worked-example link preserve “Back to Numbers”; reloading the example and returning restores 24 cards and the exact story-link focus. |
| Physical phone and accessibility | Open | Physical touch, complete keyboard order, real fonts, motion preferences and screen readers |

The new local review is open at `http://127.0.0.1:49378/`, on the Real logarithm
lesson with a validated “Back to Numbers” link. Browser evidence:

- [Lesson with collection return](presentation-explore-continuity/lesson-return.jpg)
- [Restored later-page card](presentation-explore-continuity/returned-card.jpg)

The actual directory Back/Forward path focuses its replacement heading. Opening
the card by Enter focuses the lesson heading. Playground and worked-example
links focus their selected content. These checks qualify this bounded desktop
flow, not full keyboard order, screen-reader announcements, physical phones or
every query, section and modified-click combination.

## Startup identity and limits

Report: [STARTUP_EXPLORE_CONTINUITY.json](STARTUP_EXPLORE_CONTINUITY.json).

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `c58e0ece41c91726b1602524b2ff570046b7e184a949b07c53d81a851fc41164` |
| Canonical catalog | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `23ee4e5e8d2eaa0c77c5a1911a84f24177518f37ce48890e2845d172405cd67e` |
| Measured qualification inputs | `be6574a083c3fd06bd4fae174d9862c5fcb0fc39b2897013702f12c42a14ee8e` |

All three fixed attempts are retained. Gate times: 1048.5, 938.5, 917.8 ms.
The separate built-inline diagnostic measured median 843.66 ms and maximum 901.195 ms; it does not replace the gate.
The standalone artifact is 24,860,752 bytes. Its local gzip-level-6 estimate of 3,179,123 bytes is not a production transfer measurement.


The acceptance gate is a Node/V8 proxy, excluding disk/network delivery,
HTML/CSS parsing, layout, paint, storage restoration, main-view mounting,
native MathML, physical input and assistive technology. Source strings are read
before the timer and operating-system caches are not flushed. Every predeclared
attempt is retained. A separate built-inline diagnostic does not replace the
gate. Previous section and story reports qualify their own recorded artifacts.

The pre-existing untracked `.local/` directory is untouched and excluded from
the archive. The preview helper serves only the built app and identity endpoint
on loopback, without exposing the workspace directory.
