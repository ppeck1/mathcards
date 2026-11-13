---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:competitive-learning:case-1", "id": "math:example:competitive-learning:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:competitive-learning", "example_id": "math:example:competitive-learning:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b8e01a10024c25c3821360c7f57f873edf18ff89cba36261046ebabb86f13d51"}, "purpose": "What changes when only the nearest prototype learns?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b8e01a10024c25c3821360c7f57f873edf18ff89cba36261046ebabb86f13d51", "status": "draft", "title": "Move the left marker", "topics": ["mathematics", "computation", "competitive learning"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Move the left marker

Parent card: math:concept:competitive-learning; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:competitive-learning; revision 0.1.0-draft. Setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap. Expression: $j=\operatorname{argmin}_i\lVert x-w_i\rVert,\qquad w_j^{new}=w_j+\eta(x-w_j)$. Conditions required for a defined value (a case may test their violation): The examples use one-dimensional Euclidean distance. The learning fraction is between zero and one. Ties choose the smaller prototype index; all losing prototypes stay fixed. Scope: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.

Case unit math:example:competitive-learning:case-1. Setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap. Inputs: {"description": "Prototypes 0 and 4; input 1; learning fraction 0.5."}. Result: {"conclusion": "Prototypes become 0.5 and 4."}. Limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.

## Complete worked case

- id: math:example:competitive-learning:case-1
- title: Move the left marker
- role: original_guided_example
- question: Move the left marker
- setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
- assumptions:
  - Use exactly the stated case givens: Prototypes 0 and 4; input 1; learning fraction 0.5.
- inputs:
  - description: Prototypes 0 and 4; input 1; learning fraction 0.5.
- steps:
  - Item:
    - index: 1
    - expression: Distances are 1 and 3
    - reason: The marker at zero wins.
  - Item:
    - index: 2
    - expression: 0+0.5(1−0)=0.5
    - reason: Move halfway toward the input.
- result:
  - conclusion: Prototypes become 0.5 and 4.
- interpretation: One representative changes; the other does not.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Prototypes become 0.5 and 4.
- limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The examples use one-dimensional Euclidean distance.
  - The learning fraction is between zero and one.
  - Ties choose the smaller prototype index; all losing prototypes stay fixed.

## Written exploration recipe

- component id: component:competitive-learning
- renderer id: competitive-learning-visual-model
- renderer version: 1
- model id: competitive-learning-visual-model
- model revision: 1
- expression id: ast:competitive-learning:expression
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
      - case-1: Move the left marker
      - case-2: Move the right marker
      - case-3: Freeze learning
      - case-4: Copy the input
      - case-5: Resolve a tie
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
  - This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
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

- Source ID: source:local-completion:competitive-learning. [Original offline authoring: Competitive learning](). Locator: content/planning/local-systems-completion.json · competitive-learning. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
