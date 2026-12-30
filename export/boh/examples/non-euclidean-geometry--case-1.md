---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:non-euclidean-geometry:case-1", "id": "math:example:non-euclidean-geometry:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:non-euclidean-geometry", "example_id": "math:example:non-euclidean-geometry:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "58e31d3f62355180b19d386d9cfbbf43904881c5b7bb06107b746694abcf0e6a"}, "purpose": "What changes when the shortest local paths lie on a sphere?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "58e31d3f62355180b19d386d9cfbbf43904881c5b7bb06107b746694abcf0e6a", "status": "draft", "title": "An octant triangle", "topics": ["mathematics", "geometry", "non euclidean geometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An octant triangle

Parent card: math:concept:non-euclidean-geometry; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:non-euclidean-geometry; revision 0.1.0-draft. Setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole. Expression: $A=R^2(\alpha+\beta+\gamma-\pi)=R^2\theta$. Conditions required for a defined value (a case may test their violation): Angles are in radians. Use a sphere of radius R > 0 and longitude separation 0 < theta < pi. The edges are the shorter great-circle arcs in the stated construction. This is spherical geometry, not a model of all possible non-Euclidean geometries. Scope: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.

Case unit math:example:non-euclidean-geometry:case-1. Setting: Two routes run from the north pole to different points on the equator. The equator closes the triangle. Compare triangles with two right angles at the equator and different angles at the pole. Inputs: {"description": "R = 1, longitude separation pi/2."}. Result: {"conclusion": "A=\\pi/2"}. Limits: No claim is made that a sphere is a hyperbolic plane or that these ideal routes exactly model terrain on Earth.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:non-euclidean-geometry. [Original offline authoring: Non-Euclidean geometry](). Locator: content/planning/local-math-completion.json · non-euclidean-geometry. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
