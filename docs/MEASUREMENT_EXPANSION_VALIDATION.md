# Measurement expansion validation

Historical checkpoint: local commit `b1bb38b` (2026-11-13). Counts, hashes and
measurements below describe that measurement-only build. The subsequent
[Duel Lab validation](DUEL_LAB_VALIDATION.md) records the current extension.

Date: 2026-11-13. Local branch: `codex/local-roadmap-completion`.
This extension follows the ten essential lessons committed as `290e8d8`.
Authoring, generation and automated checks remain local. The user requested
opening the completed local build for review; that preview does not publish it.

## Scope

Six planned coverage rows gain quantitative draft lessons: Euclidean distance,
metric spaces, polar coordinates, dimensional analysis, measurement error and
uncertainty propagation. Two providers reuse the shared host, controls, paced
numbers, animation time, comparison pins and Geometry/Graph slots. Narrative,
models, previews, reference readers and canonical records remain separate.

The [measurement matrix](MEASUREMENT_EXPANSION_MATRIX.md) records each model's
inputs, mathematical quantities, visual encoding and limits. Each lesson adds
five original worked examples and an independent numerical reference. The
frozen 192 guided introductions and all 295 supplied book-subject mappings keep
their prior scope and source-evidence states.

Calibration error is a signed difference from a stipulated reference; it does
not identify an unknown real-world truth. Exact rectangle bounds assume the
declared full input rectangle and carry no automatic probability, standard
deviation or confidence level. Unit conversion changes the numerical reading
of a fixed quantity; dimensional consistency alone cannot validate a physical
law. The three metrics use different distance rules on the same plane, and a
polar angle at the origin cannot be inferred uniquely from its coordinates.

## Verification

The catalog now contains **356 draft cards: 164 quantitative lessons and 192
guided introductions**, with 1,784 worked examples and 719 declared views.
The prepared index contains 3,417 entries, 1,378 visual symbol forms and 2,130
meanings. There are 272 continuation identities across 26 installed families.
Within the separate original 51-label atlas scope, 11 labels now have dedicated
cards and 40 retain bounded introductory routes; none is a related-only gap.

| Check | Result | Scope |
|---|---|---|
| Full JavaScript suite | Pass: 1,411 tests, no skips | Existing application contracts plus the new model, story, notation and workspace regressions |
| Full Python pipeline | Pass: 34 tests | Schema, independent references, fixtures, deterministic exports and generated projections |
| Numerical and navigation cases | Pass: 6,302 cases | 3,422 numerical cases and 2,880 separately classified navigation cases; nine negative contract mutations |
| Written exports | Pass: 2,140 documents | Deterministic projection and pinned metadata lint; no remote ingestion/retrieval exercised |
| Frozen guides | Pass: all 192 unchanged | Canonical file fingerprints and original guided behavior preserved |
| Shared measurement integration | Pass: 8 tests | Real quantity readers/marks, independent slots, saved replay and semantic type/unit compatibility |
| Source and formatting | Pass | Declared formatting scope and 253 authored source files |
| Public notation | Pass: 157,675 resolved occurrences | Zero unresolved records or review items within the finite declared audit |
| Shared SVG markup | Pass | 3,232 fragments, 8,301 IDs, 7,753 references and 1,438 isolated slot pairs |
| Artifact and local links | Pass | Manifest/standalone parity, embedded resources, local targets and bundled notices/provenance |
| Fixed startup attempts | Pass: 3/3 | Unchanged 1,500 ms Node/V8 proxy gate; all predeclared attempts retained |

The full validator caught extra-key canonical test inputs; these became distinct
full-key invalid cases while focused API tests still check unknown keys. The
shared integration also caught the missing polar `x` story reader; its genuine
metre-valued coordinate meaning now accompanies the existing computed mark.
Neither fix relaxes the validation contract.

## Startup and artifact identity

The [retained startup report](STARTUP_MEASUREMENT.json) records 1288, 1046.5, 981.6 ms.
Median: 1046.5 ms; maximum: 1288 ms, 212 ms below the unchanged
1,500 ms gate. All three attempts passed with stable source identities and no
retries. The separate built-inline-script profile reached a
907.294 ms median and 929.974 ms
maximum; it does not replace the acceptance gate.

The Node/V8 proxy excludes delivery, HTML/CSS parsing, layout, paint, storage
restoration, main-view rendering, native MathML and physical touch. Source
strings are read before the timer, and OS caches are not flushed. These are
observations, not evidence of phone load time or a causal speedup over a prior
checkpoint.

The standalone page is 24,276,188 bytes. Its local gzip
estimate is 3,069,793 bytes; actual transfer compression
and phone memory remain unqualified.

| Artifact identity | SHA-256 |
|---|---|
| `dist/index.html` and `START_HERE.html` | `4d22b4380f4b5486ec3e39970614d37a089b798fba68bbd6f8f808f3bdec6afa` |
| Canonical catalog content | `2ff0b6347b5b4fa4515ded6856654441597f1cac40979a06b57057709cac73c7` |
| Measured source scripts | `c558ce157adcd430c7e68d191feda5bd94116ff5a2394199b0f387f8c42a9610` |
| Measured qualification inputs | `765877abb73a721bfac6cd9704a6072023d33281d78baa64c0c13e65a9e2506d` |

## Static visual evidence

The five [source-generated boards](presentation-measurement/overview.png) were
inspected through the all-six preview board and both complete scene boards:
[geometry](presentation-measurement/measurement-geometry-compact-scenes.png)
and [measurement](presentation-measurement/measurement-models-compact-scenes.png).
The [glyph audit](presentation-measurement/glyph-audit.json) covers 495 default
and boundary fragments and 5,228 labels, with zero measured text overlap,
overflow or source text below 13 pixels. A separate source check resolves all
45 scalar story-template bindings.
The [shared markup audit](presentation-measurement/markup-audit.json) separately
checks IDs, references and slot isolation for the whole catalog.

These font-outline and SVG-coordinate checks do not establish CSS layout or
physical device legibility. Proof-board resizing is not phone qualification.

## Local preview

The request to open `START_HERE.html#card/uncertainty-propagation` was blocked
by the browser URL security policy: this automation surface permits HTTP/HTTPS
and rejects the file protocol. No local application UI was rendered or inspected.
The checked [standalone file](../START_HERE.html#card/uncertainty-propagation) is
ready for the user to open directly. Browser, phone, touch and assistive-technology
review remain open; automated SVG and controller tests do not replace them.

## Remaining review

Independent human mathematical and teaching review and original-source or
exact-edition verification remain open. New content is explicitly original
offline authoring, without externally verified history or book-page claims.
Broader browser/phone/accessibility review remains open even if a local
desktop preview opens successfully. The Node startup proxy excludes delivery,
layout, paint, native MathML and physical touch behavior.

Other historical planned coverage rows and future connection endpoints remain
separate work. These six bounded models do not complete every mathematical
subject or convert the guided introductions into numerical simulations.
Nothing is pushed, deployed or changed on the live site.
