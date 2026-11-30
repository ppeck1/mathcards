---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:euclidean-geometry:case-5", "id": "math:example:euclidean-geometry:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:euclidean-geometry", "example_id": "math:example:euclidean-geometry:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7f98b5d34d7caa0f293bea7970c3cb6700b843bd59ae301ee7d58bb72d489c51"}, "purpose": "Which measurements and constructions describe an ideal flat plane?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7f98b5d34d7caa0f293bea7970c3cb6700b843bd59ae301ee7d58bb72d489c51", "status": "draft", "title": "A scale drawing", "topics": ["mathematics", "geometry", "euclidean geometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A scale drawing

Parent card: math:concept:euclidean-geometry; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:euclidean-geometry; revision 0.1.0-draft. Setting: A workshop planner lays out a rectangular floor area, places a midpoint marker, and extends a path parallel to one wall. Each construction uses the same flat-plane assumptions. Expression: $d(P,Q)=\sqrt{(x_Q-x_P)^2+(y_Q-y_P)^2}$. Conditions required for a defined value (a case may test their violation): Use an ideal Euclidean plane and a single length unit. Angles are measured in radians. Distinct parallel lines are coplanar straight lines with no intersection. Physical floors only approximate the ideal model. Scope: The coordinate calculations do not derive all Euclidean axioms or apply their angle-sum and parallel rules to curved surfaces.

Case unit math:example:euclidean-geometry:case-5. Setting: A workshop planner lays out a rectangular floor area, places a midpoint marker, and extends a path parallel to one wall. Each construction uses the same flat-plane assumptions. Inputs: {"description": "Scale a 3-4-5 triangle by factor two."}. Result: {"conclusion": "(6,8,10)\\text{ is a similar right triangle}"}. Limits: The coordinate calculations do not derive all Euclidean axioms or apply their angle-sum and parallel rules to curved surfaces.

## Complete worked case

- id: math:example:euclidean-geometry:case-5
- title: A scale drawing
- role: original_guided_example
- question: A scale drawing
- setting: A workshop planner lays out a rectangular floor area, places a midpoint marker, and extends a path parallel to one wall. Each construction uses the same flat-plane assumptions.
- assumptions:
  - Use exactly the stated case givens: Scale a 3-4-5 triangle by factor two.
- inputs:
  - description: Scale a 3-4-5 triangle by factor two.
- steps:
  - Item:
    - index: 1
    - expression: (2\cdot3)^2+(2\cdot4)^2=36+64=100
    - reason: Scale every side by the same positive factor.
  - Item:
    - index: 2
    - expression: (6,8,10)\text{ is a similar right triangle}
    - reason: All lengths double and the angles remain the same.
- result:
  - conclusion: (6,8,10)\text{ is a similar right triangle}
- interpretation: All lengths double and the angles remain the same.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: (6,8,10)\text{ is a similar right triangle}
- limits: The coordinate calculations do not derive all Euclidean axioms or apply their angle-sum and parallel rules to curved surfaces.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Use an ideal Euclidean plane and a single length unit.
  - Angles are measured in radians.
  - Distinct parallel lines are coplanar straight lines with no intersection.
  - Physical floors only approximate the ideal model.

## Written exploration recipe

- component id: component:euclidean-geometry
- renderer id: euclidean-geometry-visual-model
- renderer version: 1
- model id: euclidean-geometry-visual-model
- model revision: 1
- expression id: ast:euclidean-geometry:expression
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
      - case-1: A floor diagonal
      - case-2: A midpoint marker
      - case-3: A parallel path
      - case-4: An angle sum
      - case-5: A scale drawing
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
  - The coordinate calculations do not derive all Euclidean axioms or apply their angle-sum and parallel rules to curved surfaces.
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

- Source ID: source:local-completion:euclidean-geometry. [Original offline authoring: Euclidean geometry](). Locator: content/planning/local-math-preparation-completion.json · euclidean-geometry. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
