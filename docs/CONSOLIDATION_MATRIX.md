# Local experiment and interaction consolidation

Date: 2026-12-21. Parent: `334289d3`. Presentation follow-up to 0.34.0.
Local review only; no push, pull request update, portfolio change or deployment.

Next local checkpoint: [prediction challenges and answer-specific feedback](PREDICTION_CHALLENGE_MATRIX.md).
The measurements below retain their original artifact and review scope.

Current product and release status: [release readiness matrix](RELEASE_READINESS_MATRIX.md).

The library remains 367 draft cards, 1,839 examples and 3,613 reference entries.
Mathematical models and portable storage schemas are unchanged.

| First-batch request | Result | Evidence and limit |
|---|---|---|
| Save and compare the visible experiment | Page actions use a small active-experience reader. Story and Playground remain independent; the save dialog names the source and previews its parameter values | Changing Sphere to r=5 saves and compares r=5 at all three reviewed widths; switching to Playground r=3 and back preserves both states |
| Complete playback honestly | Playback completion is independent of an authored target. Explorations explain the current values; target questions name the required settings | Sphere plays radius 1 to 2, retains the 0.25 to 5 slider domain and fixed geometric/volume scales; normal and reduced motion pass |
| Put inputs and visuals nearer the question | One primary input bar precedes the story scene. Long introductions remain in the assumptions disclosure. Compact module buttons/readouts precede the shared graph, with native selectors in Change modules below it | Story inputs are within the first 900px at desktop, 390px and 320px widths. Workbench graph starts at 660px on 390px, versus 873px in the original review; the whole graph may still require scrolling |
| Optional shared x | Same-module graph comparisons with compatible scalar x ports expose a native checkbox, default off. Either module can drive it; disabling restores each independent x | Both directions, invalid domains, reentry, link ownership, replacement, navigation and failed-release recovery are checked. Coefficients, views, camera and pins stay independent |
| Preserve settings | Story parameters are remembered separately from Playground state. Shared x keeps independent validated setups for release/recovery | Failed closing-view restoration retains the last valid independent setup; saved workspaces capture visible shared numbers and reopen with sharing off, using the existing schema |
| Keyboard and layout | Native checkbox, details, selects and buttons; existing focus styling remains. Primary controls are moved as nodes/markup rather than duplicated | 99 isolated Chrome checks across 1365/390/320px, normal and reduced motion; no page-wide overflow or runtime errors. Physical touch and actual assistive-technology speech remain open |

| Validation | Result |
|---|---|
| Functional regression | Broad run: 1,886/1,888 passed. Two assertions expecting the assumptions list immediately after its heading were updated for the relocated introduction; all 28 affected story tests passed on rerun. No application code changed after the broad run |
| Startup CPU gate | Passed: 666.3ms against the unchanged 1,500ms budget; storage, delivery and paint remain outside this proxy |
| Content/export pipeline | 38 Python tests passed; schema, notation and pinned static metadata checks passed |
| Source and formatting | Authored-source check passed across 311 files; full configured formatting check and new-module formatting checks passed |
| Browser | [99 checks passed](CONSOLIDATION_BROWSER.json), bound to the final rebuilt artifact; no runtime errors |
| Scene markup | 3,331 fragments and 1,482 two-slot pairs passed default-parameter SVG/reference checks |
| Offline artifact | Final manifest SHA-256 and standalone parity passed; generated-clean CI gate remains a publication/commit check |

| Remaining work from the full-stack review | State |
|---|---|
| Physical phone, Safari and screen-reader speech | Human/device review needed; emulated Chrome does not qualify these |
| Predict/change/explain/new-case challenges and answer-specific feedback | Next learning-design batch |
| Interactive-model versus worked-guide discovery; short learning paths | Next library-navigation batch |
| Progressively rendered Index results and card-use lists | Open |
| Online content chunks and a browser-ready startup budget including saved storage | Open; existing 1,500ms gate remains a bootstrap CPU proxy |
| Complete Notebook visual snapshots and atomic cross-tab persistence | Open; this batch fixes active parameters without changing snapshot schemas |
| Broader supporting-text contrast and type tokens | Open; this batch improves primary-control labels and local layout |
| Independent mathematical and learning-outcome review | Open across the draft library |

Canonical content SHA-256 remains
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

Local application SHA-256:
`ccfd5dbf4e2625590a5bb0dd4a561e7a91de8dd404e92a48dcad98182cadb181`.

Selected screenshots: [390px Sphere](consolidation-proofs/390-sphere.png),
[390px Workbench](consolidation-proofs/390-workbench.png),
[320px Workbench](consolidation-proofs/320-workbench.png).
