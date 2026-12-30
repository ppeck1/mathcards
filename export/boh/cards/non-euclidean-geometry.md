---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:non-euclidean-geometry", "id": "math:concept:non-euclidean-geometry", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:non-euclidean-geometry", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "58e31d3f62355180b19d386d9cfbbf43904881c5b7bb06107b746694abcf0e6a"}, "purpose": "What changes when the shortest local paths lie on a sphere?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "58e31d3f62355180b19d386d9cfbbf43904881c5b7bb06107b746694abcf0e6a", "status": "draft", "title": "Non-Euclidean geometry", "topics": ["mathematics", "geometry", "non euclidean geometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Non-Euclidean geometry

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:non-euclidean-geometry; revision 0.1.0-draft. Setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole. Expression: $A=R^2(\alpha+\beta+\gamma-\pi)=R^2\theta$. Conditions required for a defined value (a case may test their violation): Angles are in radians. Use a sphere of radius R > 0 and longitude separation 0 < theta < pi. The edges are the shorter great-circle arcs in the stated construction. This is spherical geometry, not a model of all possible non-Euclidean geometries. Scope: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.

## Schema Version

0.1.0

## Id

math:concept:non-euclidean-geometry

## Slug

non-euclidean-geometry

## Type

concept

## Title

Non-Euclidean geometry

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- non euclidean geometry

## Branches

- geometry

## Expressive Job

- describe
- relate
- reason

## Purpose

What changes when the shortest local paths lie on a sphere?

## Meaning

A curved surface can have intrinsic geometry different from a flat plane. On a sphere, great-circle arcs are geodesics, and a suitable spherical triangle has angle sum greater than pi. For a triangle bounded by shorter great-circle arcs, its area equals the sphere radius squared times its angle excess.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:sphere-measurement
  - math:concept:triangle-measurement
- depth:
  []

## Definition

- setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole.
- formal latex: A=R^2(\alpha+\beta+\gamma-\pi)=R^2\theta
- signature:
  - R: positive sphere radius
  - \theta: longitude separation between zero and pi radians
  - A: spherical triangle area
- conditions:
  - Angles are in radians.
  - Use a sphere of radius R > 0 and longitude separation 0 < theta < pi.
  - The edges are the shorter great-circle arcs in the stated construction.
  - This is spherical geometry, not a model of all possible non-Euclidean geometries.
- domain notes: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:non-euclidean-geometry

## Grammar

- pronunciation: Non-Euclidean geometry
- expression latex: A=R^2(\alpha+\beta+\gamma-\pi)=R^2\theta
- formation rule: A curved surface can have intrinsic geometry different from a flat plane. On a sphere, great-circle arcs are geodesics, and a suitable spherical triangle has angle sum greater than pi. For a triangle bounded by shorter great-circle arcs, its area equals the sphere radius squared times its angle excess.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: R
    - role: positive sphere radius
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \theta
    - role: longitude separation between zero and pi radians
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: spherical triangle area
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:non-euclidean-geometry:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: A=R^2(\alpha+\beta+\gamma-\pi)=R^2\theta
      - scope ref: scope:non-euclidean-geometry
  - scopes:
    - Item:
      - id: scope:non-euclidean-geometry
      - kind: guidedConcept
      - domain condition: Angles are in radians. Use a sphere of radius R > 0 and longitude separation 0 < theta < pi. The edges are the shorter great-circle arcs in the stated construction. This is spherical geometry, not a model of all possible non-Euclidean geometries.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: The two meridians meet at the pole with angle theta.
  - status: author-derived guided explanation; review pending
  - conditions: Angles are in radians. Use a sphere of radius R > 0 and longitude separation 0 < theta < pi. The edges are the shorter great-circle arcs in the stated construction. This is spherical geometry, not a model of all possible non-Euclidean geometries.
  - derivation: \gamma=\theta
- Item:
  - claim: Each meridian meets the equator at a right angle.
  - status: author-derived guided explanation; review pending
  - conditions: Angles are in radians. Use a sphere of radius R > 0 and longitude separation 0 < theta < pi. The edges are the shorter great-circle arcs in the stated construction. This is spherical geometry, not a model of all possible non-Euclidean geometries.
  - derivation: \alpha=\beta=\pi/2
- Item:
  - claim: The angle sum exceeds pi by theta.
  - status: author-derived guided explanation; review pending
  - conditions: Angles are in radians. Use a sphere of radius R > 0 and longitude separation 0 < theta < pi. The edges are the shorter great-circle arcs in the stated construction. This is spherical geometry, not a model of all possible non-Euclidean geometries.
  - derivation: A=R^2(\pi/2+\pi/2+\theta-\pi)=R^2\theta

## Examples

- Item:
  - id: math:example:non-euclidean-geometry:case-1
  - title: An octant triangle
  - role: original_guided_example
  - question: An octant triangle
  - setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole.
  - assumptions:
    - Use exactly the stated case givens: R = 1, longitude separation pi/2.
  - inputs:
    - description: R = 1, longitude separation pi/2.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha+\beta+\gamma=3\pi/2
      - reason: Subtract pi and multiply by radius squared.
    - Item:
      - index: 2
      - expression: A=\pi/2
      - reason: The triangle has three right angles and occupies one eighth of the sphere.
  - result:
    - conclusion: A=\pi/2
  - interpretation: The triangle has three right angles and occupies one eighth of the sphere.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A=\pi/2
  - limits: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - Use a sphere of radius R > 0 and longitude separation 0 < theta < pi.
    - The edges are the shorter great-circle arcs in the stated construction.
    - This is spherical geometry, not a model of all possible non-Euclidean geometries.
- Item:
  - id: math:example:non-euclidean-geometry:case-2
  - title: A narrower wedge
  - role: original_guided_example
  - question: A narrower wedge
  - setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole.
  - assumptions:
    - Use exactly the stated case givens: R = 1, separation pi/3.
  - inputs:
    - description: R = 1, separation pi/3.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha+\beta+\gamma=4\pi/3
      - reason: Use the two fixed right angles.
    - Item:
      - index: 2
      - expression: A=\pi/3
      - reason: A smaller pole angle reduces both excess and area.
  - result:
    - conclusion: A=\pi/3
  - interpretation: A smaller pole angle reduces both excess and area.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A=\pi/3
  - limits: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - Use a sphere of radius R > 0 and longitude separation 0 < theta < pi.
    - The edges are the shorter great-circle arcs in the stated construction.
    - This is spherical geometry, not a model of all possible non-Euclidean geometries.
- Item:
  - id: math:example:non-euclidean-geometry:case-3
  - title: A still narrower wedge
  - role: original_guided_example
  - question: A still narrower wedge
  - setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole.
  - assumptions:
    - Use exactly the stated case givens: R = 1, separation pi/6.
  - inputs:
    - description: R = 1, separation pi/6.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha+\beta+\gamma=7\pi/6
      - reason: Subtract pi from the angle sum.
    - Item:
      - index: 2
      - expression: A=\pi/6
      - reason: The angle excess remains positive.
  - result:
    - conclusion: A=\pi/6
  - interpretation: The angle excess remains positive.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A=\pi/6
  - limits: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - Use a sphere of radius R > 0 and longitude separation 0 < theta < pi.
    - The edges are the shorter great-circle arcs in the stated construction.
    - This is spherical geometry, not a model of all possible non-Euclidean geometries.
- Item:
  - id: math:example:non-euclidean-geometry:case-4
  - title: Double the radius
  - role: original_guided_example
  - question: Double the radius
  - setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole.
  - assumptions:
    - Use exactly the stated case givens: R = 2, separation pi/2.
  - inputs:
    - description: R = 2, separation pi/2.
  - steps:
    - Item:
      - index: 1
      - expression: A=2^2(\pi/2)
      - reason: Apply the radius-squared factor.
    - Item:
      - index: 2
      - expression: A=2\pi
      - reason: Doubling radius multiplies area by four at fixed angles.
  - result:
    - conclusion: A=2\pi
  - interpretation: Doubling radius multiplies area by four at fixed angles.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A=2\pi
  - limits: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - Use a sphere of radius R > 0 and longitude separation 0 < theta < pi.
    - The edges are the shorter great-circle arcs in the stated construction.
    - This is spherical geometry, not a model of all possible non-Euclidean geometries.
- Item:
  - id: math:example:non-euclidean-geometry:case-5
  - title: A larger pole angle
  - role: original_guided_example
  - question: A larger pole angle
  - setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole.
  - assumptions:
    - Use exactly the stated case givens: R = 3, separation 2pi/3.
  - inputs:
    - description: R = 3, separation 2pi/3.
  - steps:
    - Item:
      - index: 1
      - expression: A=3^2(2\pi/3)
      - reason: Multiply the excess by nine.
    - Item:
      - index: 2
      - expression: A=6\pi
      - reason: The geometry couples angular excess to area on this specified sphere.
  - result:
    - conclusion: A=6\pi
  - interpretation: The geometry couples angular excess to area on this specified sphere.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A=6\pi
  - limits: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - Use a sphere of radius R > 0 and longitude separation 0 < theta < pi.
    - The edges are the shorter great-circle arcs in the stated construction.
    - This is spherical geometry, not a model of all possible non-Euclidean geometries.

## Glossary

- Item:
  - id: local-non-euclidean-geometry-geodesic
  - title: Geodesic
  - definition: A path locally minimizing distance on the given surface.
  - example: Short great-circle arcs are geodesics on a sphere.
  - symbols:
    []
- Item:
  - id: local-non-euclidean-geometry-great-circle
  - title: Great circle
  - definition: The intersection of a sphere with a plane through its center.
  - example: The equator is a great circle.
  - symbols:
    []
- Item:
  - id: local-non-euclidean-geometry-spherical-excess
  - title: Spherical excess
  - definition: A spherical triangle angle sum minus pi radians.
  - example: Three right angles have excess pi/2.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:sphere-measurement
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:triangle-measurement
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:non-euclidean-geometry
- renderer id: non-euclidean-geometry-visual-model
- renderer version: 1
- model id: non-euclidean-geometry-visual-model
- model revision: 1
- expression id: ast:non-euclidean-geometry:expression
- interaction status: implemented
- mode: guided
- description: Guided explanation and relationship map. Choose one of five worked examples and a reasoning stage. These controls do not numerically vary a mathematical quantity.
- controls:
  - Item:
    - id: stage
    - type: number
    - default: 1
    - min: 1
    - max: 3
    - step: 1
  - Item:
    - id: example
    - type: enum
    - default: case-1
    - values:
      - case-1
      - case-2
      - case-3
      - case-4
      - case-5
    - value labels:
      - case-1: An octant triangle
      - case-2: A narrower wedge
      - case-3: A still narrower wedge
      - case-4: Double the radius
      - case-5: A larger pole angle
- expected cases:
  - Item:
    - input:
      - stage: 1
      - example: case-1
    - status: valid
    - output: 1
  - Item:
    - input:
      - stage: 2
      - example: case-1
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 3
      - example: case-1
    - status: valid
    - output: 3
  - Item:
    - input:
      - stage: 2
      - example: case-2
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-3
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-4
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-5
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 0
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 4
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1.5
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: true
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: null
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: case-0
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: null
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: true
    - status: invalid_parameters
- invariants:
  - The three stages change emphasis without changing the mathematical claim.
  - Output is lesson progress, not a mathematical result.
- limits:
  - No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - Navigation fixtures do not independently verify the mathematics of worked examples.
- fallback: Read the story, formulas, five worked examples and labeled relationship list without animation.
- snapshot fields:
  - card_id
  - card_revision
  - component_id
  - model_revision
  - renderer_version
  - parameters
  - result_status
  - result
  - note

## Prompts

- Item:
  - prompt: What changes when the shortest local paths lie on a sphere?
  - answer: A curved surface can have intrinsic geometry different from a flat plane. On a sphere, great-circle arcs are geodesics, and a suitable spherical triangle has angle sum greater than pi. For a triangle bounded by shorter great-circle arcs, its area equals the sphere radius squared times its angle excess.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: An octant triangle
  - mapping: The triangle has three right angles and occupies one eighth of the sphere.
  - limitations: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - evidence kind: constructed_example
  - example ref: math:example:non-euclidean-geometry:case-1
- Item:
  - context: A narrower wedge
  - mapping: A smaller pole angle reduces both excess and area.
  - limitations: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.
  - evidence kind: constructed_example
  - example ref: math:example:non-euclidean-geometry:case-2

## Source Refs

- source:local-completion:non-euclidean-geometry

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:non-euclidean-geometry. [Original offline authoring: Non-Euclidean geometry](). Locator: content/planning/local-math-completion.json · non-euclidean-geometry. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
