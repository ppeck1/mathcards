# Local release review

Date: 2026-11-29. Parent: `b00f85dc`.
Branch: `codex/local-roadmap-completion`. No push, PR update or deployment.

Next checkpoint: the [atlas depth expansion](ATLAS_DEPTH_MATRIX.md) and its
[validation](ATLAS_DEPTH_VALIDATION.md). The figures and observations below
remain evidence for this preceding release-review artifact.

The library remains 363 draft cards: 171 quantitative experiments and 192
guided introductions, with 1,819 examples and 733 declared views. This review
changes runtime preparation and presentation, not mathematical content.

| Workstream | Result | Remaining work |
|---|---|---|
| Startup | Pass: 3/3 | 1,140.2 / 742.8 / 769.2 ms; unchanged 1,500 ms limit; Node/V8 bootstrap proxy |
| Module routing and loading | Pass: 141 module/host/workspace cases | Only requested modules initialize; Workbench listing remains complete and ordered; validation precedes exposure |
| Registry metadata | Pass | Reuse only fully verified immutable branches; parameter isolation and eager validation preserved |
| Reference and card search | Pass | Full text prepared once on first relevant search; first-character next-frame diagnostics: 98.8 ms desktop / 90.9 ms mobile-width Chrome |
| Compact story controls | Fixed | Automatic desktop rows replace overlapping controls; final browser checks pass at desktop, 390 and 320 px |
| Current numerical result | Fixed | Thermal results remain visible beside the diagram; compact stories expose a paced text alternative |
| Legacy story metadata | Fixed | Explicit story references/conditions take precedence; missing fields use canonical card values; no inferred attribution |
| Narrow formula layout | Fixed | Long property derivations scroll locally without shrinking or cropping mathematics |
| Functional regression | Pass across broad run and follow-ups | 1,619/1,620 broad cases passed; corrected accessibility guard and all 20 final presentation/mounted cases pass |
| Every-card browser smoke | Pass: 726/726 | All 363 initial stories at desktop and 390 px; no runtime errors or page-wide overflow; not every variable or view |
| Story and navigation flows | Pass | 54 story checks, 168 Explore/index assertions and three native keyboard/highlight checks |
| Browser mathematics/accessibility tree | Pass in bounded flows | Native MathML, current-result text, focus and local scrollers checked; physical devices and speech remain separate |
| Offline package and artifact | Pass | Final fingerprints and standalone parity; 3,592 ZIP entries, CRC, every archived source byte and private exclusions verified |
| Physical phone and assistive technology | Open | Real touch, screen-reader speech, full keyboard order, representative delivery/paint |
| Independent mathematical/teaching review | Open | All lessons remain drafts; exact-edition book evidence and whole-theory qualification remain incomplete |
| Publication | Excluded | Live remains 0.33.0; this work stays local |

The [validation record](LOCAL_RELEASE_REVIEW_VALIDATION.md) contains exact
artifacts, observations and limits. The preceding [library expansion
matrix](DYNAMICS_LIBRARY_MATRIX.md) and [validation](DYNAMICS_LIBRARY_VALIDATION.md)
retain their original checkpoint's results, including its failed startup run.
