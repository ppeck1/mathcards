# Current library release readiness

**[0.35.0 public beta](RELEASE_0_35_0.md).** On December 30, 2026, the same
367-card build passed 102/108, 107/108 and 108/108 cold starts in three
complete runs. The lower-load run reached a maximum of 788.1 ms.
[Phase 18](PHASE_18_READINESS_MATRIX.md) records all results and the
outstanding reviews. The [review guide](REVIEW_GUIDE.md) covers devices,
spoken feedback, independent learners and mathematics. These hands-on checks follow publication. The release runs the
[hosted checks](https://github.com/ppeck1/mathcards/actions/workflows/pages.yml)
before deployment.

See [RC3 performance](PHASE_17_READINESS_MATRIX.md),
[RC2 corrections](PHASE_16_READINESS_MATRIX.md) and the
[previous hands-on review](PHASE_15_READINESS_MATRIX.md).

See [Phase 14 for the clean local snapshot and startup results](PHASE_14_READINESS_MATRIX.md),
[Phase 13 for device and accessibility checks](PHASE_13_READINESS_MATRIX.md),
[Phase 12 for startup](PHASE_12_READINESS_MATRIX.md),
[Phase 11 for UI polish and saving](PHASE_11_READINESS_MATRIX.md),
[Phase 10 for startup consistency](PHASE_10_READINESS_MATRIX.md),
[Phase 9 for the five earlier misses](PHASE_9_READINESS_MATRIX.md),
[Phase 8 for slower connections](PHASE_8_READINESS_MATRIX.md),
[Phase 7 for local release candidate 0.35.0-rc.1](PHASE_7_READINESS_MATRIX.md),
[Phase 6 for discovery and onboarding](PHASE_6_READINESS_MATRIX.md)
and the [earlier accessibility and lesson review](ACCESSIBILITY_READINESS_MATRIX.md).
The baseline results and hashes below retain their original artifact scope.

This supersedes the open product items in the
[consolidation matrix](CONSOLIDATION_MATRIX.md) and
[prediction challenge matrix](PREDICTION_CHALLENGE_MATRIX.md).
Their earlier measurements retain their original artifact scope.

| Area | Current implementation | Release qualification |
|---|---|---|
| Discovery | Six optional learning paths; filters distinguish interactive models, worked guides and prediction challenges; question text is searchable | Final browser and test receipts are recorded below |
| Connected learning | 36 prediction challenges on 18 existing models, with answer-specific explanations, matching formulas, scene highlights and follow-up reasoning | Authored endpoints and scene bindings are tested; settings can be restored after a run |
| Shared playground | One canvas, compatible graph overlays, optional shared x and independent module settings | Keyboard, linking guards, navigation and saved restoration are regression checked |
| Readability | Supporting text starts at 12px; touch controls keep 44px targets; viewing actions share the header | Desktop, 390px and 320px layouts are checked; physical touch review remains separate |
| Reference | 60 definition rows per page; 12 linked lessons per page; lazy symbol groups with 48 forms per page | All 3,613 entries and 1,475 symbol forms remain reachable; keyboard paging preserves logical selection |
| Private experiments | Captures retain the active Story or Playground, including viewing state; legacy snapshots remain readable | Story and Playground settings remain independent on reopen |
| Saving | Current async writers cooperate through Web Locks; external changes have explicit reload; pending saves can be cancelled | Unsupported locking retains conservative stale-write checks; this is not a guarantee for older synchronous clients |
| Large personal libraries | Notebook pages 30 records; stores and closed saved-workspace UI initialize on intent | Large-store and cross-tab checks use synthetic data, never the user's browser profile |
| Delivery | One ordered source manifest builds both the self-contained offline file and a small HTTP entry with hashed deferred assets | Offline parity, public-file allowlisting, asset hashes and previous-build retention are checked |
| Startup | Optional reference/store initialization stays outside startup; 1,500ms bootstrap gate retained | Cold browser measurements include delivery, parsing, first render and two animation frames on loopback; they do not predict slow-network performance |
| Recovery | Invalid inputs, unavailable revisions, storage errors and corrupt backups retain explicit recovery paths | Automated edge cases and isolated browser checks qualify supported paths |

## Local release candidate · 0.35.0-rc.3

Use the [current validation matrix](PHASE_17_READINESS_MATRIX.md) and
[individual launch measurements](PHASE_17_RESULTS.json) for the release decision.
The local snapshot is separate from the working branch. The device, speech
and independent reviews below remain open.

## Earlier validation · 0.34.0

| Gate | Result | Evidence |
|---|---|---|
| Complete JavaScript suite | 1,964 functional tests and the startup test pass: **1,965 total**, zero failures | `node tools/run_tests.cjs`; bootstrap CPU 501.4ms against the unchanged 1,500ms limit |
| Content/export pipeline | **55 tests pass**, including deterministic repeated builds, shared source order, HTTP negotiation, asset containment and retained-asset recovery | `python tools/check.py`; 6,861 model/navigation contract cases; all 167,030 notation occurrences resolve |
| Source and formatting | Source syntax/whitespace and scoped Prettier gates pass | `python tools/check_source.py`; `npm run check:format`; `git diff --check` |
| Scene validity | **3,331 fragments**, including 367 previews, and **1,482 slot pairs** pass | `python tools/check_scene_markup.py`; no malformed or colliding SVG references |
| Interaction consolidation | **99 browser checks pass** at 1365/390/320px | [Interaction receipt](RELEASE_INTERACTION_BROWSER.json); Story/Playground capture, shared x, independent inputs and completion |
| Prediction challenges | **886 browser checks pass** with no errors | [Prediction receipt](RELEASE_PREDICTION_BROWSER.json); all 36 challenges, answer-specific feedback, visual links, Return and connection guards |
| Discovery and reflow | **32 browser checks pass** | [Discovery receipt](RELEASE_DISCOVERY_BROWSER.json); fast native path links, Next/Back, disclosure state, filters, question search and 200% reflow equivalent |
| Complete reference | **45 browser checks pass** | [Index receipt](RELEASE_INDEX_BROWSER.json); all 3,613 definitions, 1,475 forms and 239 Addition links traversed through their bounded pages |
| Saving and recovery | **12 browser groups plus two standalone-file cases pass** | [Cross-tab/storage receipt](RELEASE_PRIVATE_STORAGE_BROWSER.json), [standalone receipt](RELEASE_STANDALONE_BROWSER.json); exact replay, Web Locks, cancellation, Undo, external reload and unsupported-lock fallback |
| Web delivery failure | **Three checks pass** | [Recovery receipt](RELEASE_DELIVERY_RECOVERY.json); missing required script gives a clear message and valid offline download; clean reload recovers |
| Cold browser startup | **Nine of nine predetermined native-frame measurements pass** | [Startup receipt](RELEASE_STARTUP_BROWSER.json); Explore, Ratio & Scale and Workbench each receive three fresh Chrome launches |
| Artifact integrity | Offline parity and current/retained web hashes pass | `python tools/check_generated.py --integrity-only`; [reviewed artifact manifest](RELEASE_REVIEW_ARTIFACT.json) |

Cold startup on the recorded Windows/Ryzen 5 4600G host reaches the app's ready
mark in **674–802ms** and the second native animation-frame callback in
**772–912ms**, including loopback delivery and parsing. The compressed entry is
3,686 bytes; current assets transfer 3,387,561 compressed bytes. These are local
Chrome measurements without network throttling, not a phone or slow-network
performance guarantee.

With 2,000 valid synthetic notes and 200 saved workspaces, the app ready mark is
**693–819ms** across the same three routes, with **zero private-store reads or
factories** before intent. Opening Notebook reads once and renders 30 records.

An earlier diagnostic timed a subsequent automation call rather than the native
frame callback. It stopped after a **1,563ms** driver-observed reading during the
concurrent full suite; the app ready mark in that trial was **1,057ms**. That
[unmodified diagnostic](RELEASE_STARTUP_AUTOMATION_DIAGNOSTIC.json) is retained.
The final measurement records native frame timing inside the page and reports
driver-observed time separately; all nine final trials are included.

Offline/standalone SHA-256:
`c36e46c0192b97d8d5032527317311cbdf8c0065257073dcef477b5e1de34734`.

Web entry SHA-256:
`3f524eabefe9848b2e4969298845273e2c9ab4ef2c718336fd040cb71f767b2f`.

Canonical content SHA-256 remains:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

Browser receipts use isolated Chrome profiles and synthetic private records.
The 200% checks use a 683 CSS-pixel viewport at device scale 2, explicitly a
reflow equivalent rather than native browser zoom. They do not certify Safari,
physical touch or screen-reader speech. This earlier review left the generated-file
check open. Phase 14 records the result in the isolated local Git copy.

## Remaining reviews

| Review | Status and limit |
|---|---|
| Calculation details and Story playback | Rebuild with the reviewed corrections, then run the [release checks](DEPLOYMENT.md) and [review scenarios](REVIEW_GUIDE.md) on that exact package |
| Restoring edited backups | Verify that settings outside a Story's assumptions open in the Playground with the original note intact |
| Physical phone and Safari | Open. Chrome viewport and pointer emulation do not qualify real touch or another browser engine |
| Screen-reader speech | Open. Keyboard behavior and accessible labels do not substitute for listening with assistive technology |
| Independent mathematical review | Open. The 367 lessons remain bounded teaching drafts; passing executable examples is not independent subject review |
| Independent learner review | Open. Learning paths and feedback have not established learning outcomes |
| Publication | Intentionally not performed. Local review is authorized; the live site and portfolio are unchanged |

See [architecture](ARCHITECTURE.md) and [deployment](DEPLOYMENT.md) for the
two delivery formats and the publication gates.
