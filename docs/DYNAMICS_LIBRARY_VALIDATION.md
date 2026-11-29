# Heat and neural dynamics validation

Date: 2026-11-28. Parent: `93105234`.
Local branch: `codex/local-roadmap-completion`. No remote update or deployment.

The [matrix](DYNAMICS_LIBRARY_MATRIX.md) records the four-card scope. The current
catalog contains 363 cards, including 171 quantitative experiments and the
unchanged 192 guided introductions, with 1,819 examples and 733 declared views.
All 295 supplied subject identities and their attributed book evidence remain.

## Mathematical and visual boundaries

Conduction returns heat-transfer rate in watts, not surface flux or accumulated
heat. Its projected world dimensions and temperature scale have declared fixed
units. The engine uses an original fraction-of-Carnot parameter:
supplied heat equals nonnegative work plus rejected heat. Total
reservoir entropy production is per cycle, in joules per kelvin; the engine's
own state returns to its starting point after a cycle.

The passive model follows the exact relaxation solution toward a fixed rest.
The synaptic model keeps conductance nonnegative and uses the inward-positive
current convention already present in the guide. Its picoampere result follows
nanosiemens times millivolts. For positive conductance, the held driving
difference sets current direction; a positive current alone makes no claim about firing or excitation.

Geometry, Graph, story quantities, calculation placeholders and previews use
the same model output. Ordinary controls and animation remain owned by the
existing host. Precision limits and exact stationary/reversal states are
tested separately. Both renderers replace invalid or precision-failure results
with an unavailable state.

## Verification

| Check | Result | Scope |
|---|---|---|
| Family and integration tests | Pass: 37 tests | Pure models, independent oracles, story/formula marks, views, pins and registry isolation |
| JavaScript regression | Pass in broad run plus affected-file follow-ups | Broad run: 1,596/1,606 functional cases; ten failures corrected; 152 affected-file cases pass, including the new bounds guard. Its serial startup case passed at 884.2 ms; final three-attempt qualification below |
| Python and canonical validation | Pass: 38 tests across full run and stable determinism follow-up | 363 schemas, 6,494 contract cases, 2,182 BOH documents, nine negative mutations and guide preservation |
| Notation and index | Pass | 3,551 index entries; 164,456/164,456 notation occurrences resolve; zero unresolved/review flags; 1,469 symbol forms with 2,226 meanings |
| Authored source and formatting | Pass | 292 authored files; declared Prettier scope |
| Static visual proofs | Pass | 43 calculation bindings, 44 boundary previews and 352 scenes; raster outputs inspected; not browser screenshots |
| Build and offline ZIP | Pass | Source/artifact fingerprints, standalone parity, embedded-resource audit and 3,582 ZIP entries; CRC, every packaged source byte and private exclusions verified |
| Startup qualification | Open: 2/3 pass | Fixed attempts: 1692.9, 1190.9, 1144.9 ms; unchanged 1,500 ms Node/V8 proxy limit. Every attempt retained; no retry-until-pass |
| Local preview | Pass: identity | [Review heat conduction](http://127.0.0.1:55093/#card/heat-conduction); served SHA matches final build. Opening is queued in Codex; actual rendering not observed |
| Browser/phone/assistive technology | Open | Actual layout, touch, keyboard, native MathML, motion preferences and speech |
| Independent teaching and mathematical review | Open | Primary formula checks and finite cases do not qualify a whole theory |

The book crosswalk adds explicit quantitative extensions alongside frozen guide
rows. The compiler validates actual quantitative card identities and separate
scope notes, preserving the guide's base fields and all attributed evidence.
No keyword match promotes a book claim or changes a subject's status.

The prior [recovery qualification](EXPLORE_RECOVERY_VALIDATION.md) records one
failed startup attempt at 1,503.7 ms. It is not overwritten or used to qualify
this larger artifact. The current [fixed qualification report](STARTUP_DYNAMICS_LIBRARY.json)
is complete and source-stable but fails its aggregate acceptance: one of three
unchanged gate attempts exceeds 1,500 ms. Its median is 1,190.9 ms and maximum
1,692.9 ms. Separate built-inline probes all pass (median 996.218 ms); they do
not replace or override the failed acceptance attempt. Browser layout/paint
and physical-device startup are outside these Node/V8 measurements.

Current artifact SHA-256: `f0c75be5f532ff39721d0f439de478c3ea7600113c373e28abc48b42c94a17de`.

Canonical content SHA-256: `be7c6634aa6b091bc17f5bbc7b4f49a9927bbe62233f83c6063de16ecab9356f`.

Source and qualification-input fingerprints are retained in the report.
The 1,500 ms budget test and its acceptance conditions are unchanged.
Performance margin remains work before a release claim.

The broad regression run exposed two actual presentation/placement issues
(wall labels entering the caption band and new atlas refs changing its default
selection), incomplete classic-script fixtures, stale inventory/pagination
receipts and original-source metadata that lacked the required local locator.
These are corrected. The affected files retain the original guards and pass.
The Python full run also overlapped an active source edit during its two-build
determinism check. Repeating that isolated check against frozen inputs passes:
two independently written bundles and manifests are byte-identical.

The ZIP is assembled from the frozen measured build, using the existing
packager's file selection, private exclusions, fixed timestamps and compression.
It avoids rebuilding between the recorded measurements and bundling. The audit
checks all archived bytes against current sources, including the standalone
app, and excludes `.local/`, QA scratch files, repository metadata and secrets.
The static artifact audit checks 53 documents and 709 local targets, one inline
application script, no external resources and bundled vendor provenance.

Follow-up on 2026-11-29: the [local release review](LOCAL_RELEASE_REVIEW_MATRIX.md)
records later runtime, browser and presentation work. This document retains
its own checkpoint's original observations and artifact identity.
