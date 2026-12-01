# Explore recovery and lesson navigation matrix

Date: 2026-11-28. Local branch: `codex/local-roadmap-completion`.
This checkpoint follows `4729dad4`. Work stays local; nothing is pushed or deployed.

This pass fixes dead-end searches and makes lesson section navigation work the
same way when a lesson is opened from Explore, the index, the atlas or a direct
link. The catalog remains 359 cards, 1,799 examples and 725 declared views,
including 192 guided introductions. No mathematical content or index meanings
are added.

| Feature | Current status | Remaining review |
|---|---|---|
| Global empty search | Pass: controller regression restores the whole-atlas list with one clear action | Actual browser review |
| Scoped empty search | Pass: broadening retains the query and clears section/topic scope; subsequent clear restores the list | Actual browser review |
| Recovery controls | Pass: scope-specific labels and a single clear action in an empty result | Narrow layout and screen-reader wording |
| Direct lesson navigation | Pass: actual handler regressions reveal/focus sections and examples independently of Explore context | Actual direct/index/atlas entry and keyboard review |
| Reopening the current section | Pass: existing DOM/studio and edited values remain; no remount or extra history entry | Actual browser disclosure and focus behavior |
| Definitions disclosure | Pass: the known vocabulary fold opens; unrelated folds remain untouched | Browser and screen-reader disclosure flow |
| Invalid lesson links | Pass: malformed encoding, unknown targets and empty leaves fall back to a visible card heading in route/viewport boundary tests | Actual address-bar entry and scrolling |
| Collection return and native links | Pass: context, modified/middle/download/other-target links and history regressions | Actual modified clicks, history and long sessions |
| Module ownership | Pass: pure target resolution plus per-card reveal/focus, alive guard and teardown | Actual browser lifecycle and long sessions |
| Automated interface checks | Pass: 92 broader checks and 67 final focused checks (overlapping), 282 authored files and formatting | Final results and exact scope recorded in validation |
| Build and offline delivery | Pass: current standalone/resource parity and final ZIP CRC/current-source/private-boundary audit | Actual physical-device transfer, memory and full-page paint |
| Startup qualification | Open: two of three pass; maximum 1,503.7 ms exceeds the unchanged 1,500 ms limit | More startup headroom and physical-device timing; failed attempt retained |
| Browser/phone/assistive technology | Open | Browser-control calls did not dispatch this session; physical phone, touch, screen reader and full keyboard review remain open |
| Publishing | Excluded | Requires a future explicit instruction |

The [validation record](EXPLORE_RECOVERY_VALIDATION.md) records the exact scope
of checks. The [earlier accessibility matrix](EXPLORE_ACCESSIBILITY_MATRIX.md)
and [validation](EXPLORE_ACCESSIBILITY_VALIDATION.md) retain the results for
`4729dad4`; their screenshots and full-suite results are historical evidence.

The fixes use [explore-browser.js](../src/explore-browser.js),
[lesson-navigation.js](../src/lesson-navigation.js) and [app.js](../src/app.js).
The shared mathematical models, story clocks and saved configurations keep
their existing ownership. The pre-existing `.local/` directory is untouched.
