# Measurement and distance expansion matrix

Historical checkpoint: local commit `b1bb38b` (2026-11-13). The subsequent
[Duel Lab matrix](DUEL_LAB_MATRIX.md) records the current extension.

Local expansion. The live site remains unchanged. This document describes six new quantitative draft lessons, separate from the earlier eight-book checkpoint. The completed build passes the automated checks below; independent and device review remain separate.

| Lesson | Connected story and mathematical scope | What the visuals must measure | Conditions and limits | Build status |
|---|---|---|---|---|
| [Euclidean distance](../START_HERE.html#card/euclidean-distance) | Compare two positions using the signed coordinate differences, then their nonnegative straight-line distance. | Coordinate axes share one physical length scale; the segment and orthogonal components use the same evaluated points. | Coordinate units agree. Coincident points have distance zero. Squared distance is a different quantity. | Implemented; family tests pass. Browser and phone review pending. |
| [Metric space](../START_HERE.html#card/metric-space) | Compare declared distance rules on the same points without identifying their numerical distances. | Metric balls and measured distances follow the chosen rule on fixed coordinates. | Equivalent norms can give the same topology while returning different distances. A finite sample is not a proof of all metric axioms. | Implemented; family tests pass. Browser and phone review pending. |
| [Polar coordinates](../START_HERE.html#card/polar-coordinate) | Follow radius and angle into Cartesian components and the corresponding point. | The chosen signed angle moves the point and its Cartesian projections continuously along the circle. No inverse principal-angle readout is computed. | Radius convention and angular units are explicit. Angle is not determined at the origin. Periodic angles can name the same point. | Implemented; family tests pass. Browser and phone review pending. |
| [Dimensional analysis](../START_HERE.html#card/dimensional-analysis) | Express one square's side in centimetres and metres, then square the conversion for its area. | At each selected side, centimetres and metres describe the same square. Dragging the side changes its actual size; both unit readings and the area graph follow that size. | One metre is one hundred centimetres; one square metre is ten thousand square centimetres. Equal dimensions alone do not establish a physical law. | Implemented; family tests pass. Browser and phone review pending. |
| [Measurement error](../START_HERE.html#card/measurement-error) | Compare a reading with a stipulated known reference, retaining the sign of their difference. | Two rail positions and their directed difference share one fixed length ruler. | This is a constructed reference comparison. Signed, absolute and relative errors differ; relative error is undefined at a zero reference. An error value is not itself an uncertainty estimate. | Implemented; family tests pass. Browser and phone review pending. |
| [Uncertainty propagation](../START_HERE.html#card/uncertainty-propagation) | Carry two bounded side-length intervals into an exact rectangular-area interval. | The outer rectangle minus the inner rectangle measures the full possible area span on one fixed length scale. | Every permitted pair of side lengths is allowed. The interval midpoint includes the product of the side bounds; it is generally not the nominal area. No probability, confidence or standard-deviation interpretation is asserted. | Implemented; family tests pass. Browser and phone review pending. |

| Release inventory | Verified result |
|---|---|
| Canonical draft lesson cards | 356 canonical records. |
| Quantitative lessons | 164 quantitative drafts. |
| Existing guided introductions | 192 guides; byte-for-byte checkpoint preservation passes. |
| Worked examples | 1,784 examples, including 30 in this expansion. |
| Independent numerical fixtures | 3,422 quantitative fixtures, including 175 new cases. The 2,880 guide cases check navigation; total contract cases: 6,302. |
| Declared views | 719 views. |
| Continuation metadata identities and installed families | 272 metadata identities across 26 families. |
| Searchable entries and visual symbol forms | 3,417 entries; 1,378 visible symbol forms carrying 2,130 meanings. |
| Portable export documents | 2,140 canonical cards and worked-example records; deterministic export and metadata checks pass. |

The earlier eight-book inventory keeps its 295 subject identities. These six lessons deepen foundational atlas gaps rather than adding new book-source claims. Within the separate reviewed set of 51 legacy regional references, Euclidean distance is the only new dedicated replacement in this expansion; the other five lessons do not enlarge that reviewed set.

| Release check | Required evidence | Current state |
|---|---|---|
| Full regression suites | Existing contracts and the new measurement regressions. | Pass: 1,411 JavaScript tests and 34 Python tests, with no skips. |
| Mathematical domains and boundaries | Independent numerical references, valid and invalid boundary fixtures, five distinct worked cases per lesson. | All 13 family tests pass; 175 new canonical numerical fixtures cover the stated models. Independent subject review remains pending. |
| Canonical structure | JSON Schema and the full package structural checks, including curried applications and exact fixture input keys. | Pass: full schema, package and deterministic projection checks. |
| Shared module host | Same inputs feed stories, formulas, model outputs, both views, previews and numeric data alternatives. Isolated instances preserve their own parameters and pins. | Pass: all eight shared-host integration tests, including the true polar horizontal-coordinate reader. |
| Search and notation | Real-use links, owned glossary definitions and all new symbols survive prepared-index compilation. | Pass: all six dedicated cards appear in the prepared index; glossary IDs retain explicit ownership and their declared symbols are selectable. |
| Mathematical types and units | Static semantic ports declare units; incompatible units or meanings cannot silently connect. | Pass: semantic type and unit mismatches are rejected without conversion. |
| Existing guides | All 192 earlier guide records retain their exact bytes, IDs and guided presentation. | Pass: all 192 canonical guide files match the pre-expansion SHA-256 checkpoint, with their guided presentation preserved. |
| Saved work | New notebook snapshots and two-view workspaces survive reload and backup, preserving model identities, parameters and pins; edited results are rejected. | Pass: portable snapshot and workspace roundtrips preserve values and pins; edited compatible results are rejected. Browser storage review remains pending. |
| Native formula display | Strict formula compilation includes definitions and worked mathematics. | Pass: the native formula cache compiles in the completed local build. |
| Startup performance | Prepared reference data remains outside eager authoring paths; runtime startup checks pass. | Pass: three retained Node proxy attempts, maximum 1288 ms against the unchanged 1,500 ms gate. Actual phone timing remains open. |
| Static visual layout | Fixed rulers, truthful quantitative marks, legible text and separate preview caption bands. | Pass: five static proof boards cover 495 fragments and 5,228 labels; measured labels have no overlap or overflow and use at least 13-pixel source text. |
| Browser and phone review | Actual touch, dragging, reduced motion, focus, label legibility and connected story behavior. | Open. Automatic opening of the local file was blocked by the browser URL security policy; no UI rendering or interaction was qualified. The checked standalone build is ready for direct user review. |
| Independent subject and source review | Mathematical and teaching review plus original reference and exact-edition checks. | Pending. All newly authored material remains an offline draft. |
| Publishing | Explicit future instruction to change the live site. | Not part of this local expansion. |

The lesson-specific sources remain original offline derivations. Numerical checks support the stated bounded models; they do not verify book editions, historical priority, external references or completeness of the wider subjects.

The retained startup maximum leaves 212 ms below the unchanged gate. Monitor
payload and startup headroom before the next expansion; these samples do not
establish a causal slowdown relative to a different measurement session.

The [validation record](MEASUREMENT_EXPANSION_VALIDATION.md) records the full
suite results, exact artifact identities, measured startup attempts and scope
limits for this checkpoint.
