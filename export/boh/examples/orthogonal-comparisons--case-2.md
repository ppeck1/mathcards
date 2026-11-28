---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:orthogonal-comparisons:case-2", "id": "math:example:orthogonal-comparisons:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:orthogonal-comparisons", "example_id": "math:example:orthogonal-comparisons:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "89738534bb351bb2f112be09b72dff5e98d8a7a39a95d2e0b280eab7ceee194e"}, "purpose": "Can comparisons target distinct directions in the group means?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "89738534bb351bb2f112be09b72dff5e98d8a7a39a95d2e0b280eab7ceee194e", "status": "draft", "title": "Group means 10, 14, 10", "topics": ["mathematics", "experimental-design", "orthogonal comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Group means 10, 14, 10

Parent card: math:concept:orthogonal-comparisons; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:orthogonal-comparisons; revision 0.1.0-draft. Setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average. Expression: $L_c=\sum_i c_i\bar y_i,\quad \sum_i c_i=0,\qquad \sum_i c_id_i=0\ \text{(equal group sizes)}$. Conditions required for a defined value (a case may test their violation): Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion. For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0. Contrasts are prespecified; inferential tests require their own error model. Scope: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.

Case unit math:example:orthogonal-comparisons:case-2. Setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average. Inputs: {"description": "Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 14, 10)."}. Result: {"conclusion": "Endpoint contrast 0; curvature contrast -8 outcome units."}. Limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.

## Complete worked case

- id: math:example:orthogonal-comparisons:case-2
- title: Group means 10, 14, 10
- role: original_guided_example
- question: Group means 10, 14, 10
- setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
- assumptions:
  - Use exactly the stated case givens: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 14, 10).
- inputs:
  - description: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 14, 10).
- steps:
  - Item:
    - index: 1
    - expression: c\cdot d=(-1)(1)+0(-2)+(1)(1)=0
    - reason: Check coefficient orthogonality for the balanced design.
  - Item:
    - index: 2
    - expression: L_c=-10+10=0;\quad L_d=10-2(14)+10=-8
    - reason: Evaluate the endpoint contrast and curvature contrast separately.
- result:
  - conclusion: Endpoint contrast 0; curvature contrast -8 outcome units.
- interpretation: The contrasts target distinct mean patterns. Orthogonality becomes independence of estimated contrasts only under additional suitable normal-error assumptions.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Endpoint contrast 0; curvature contrast -8 outcome units.
- limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
  - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
  - Contrasts are prespecified; inferential tests require their own error model.

## Written exploration recipe

- component id: component:orthogonal-comparisons
- renderer id: orthogonal-comparisons-visual-model
- renderer version: 1
- model id: orthogonal-comparisons-visual-model
- model revision: 1
- expression id: ast:orthogonal-comparisons:expression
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
      - case-1: Group means 10, 12, 14
      - case-2: Group means 10, 14, 10
      - case-3: Group means 8, 8, 8
      - case-4: Unequal sizes change orthogonality
      - case-5: A common shift leaves contrasts fixed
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
  - Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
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

- Source ID: source:local-completion:orthogonal-comparisons. [Original offline authoring: Orthogonal comparisons](). Locator: content/planning/local-physical-completion.json · orthogonal-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
