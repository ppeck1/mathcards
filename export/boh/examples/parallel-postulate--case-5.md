---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:parallel-postulate:case-5", "id": "math:example:parallel-postulate:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:parallel-postulate", "example_id": "math:example:parallel-postulate:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "52e8fcb5f45087b0f9528398750365eef8143dcc6ac86cd8e8b5a2e906390d48"}, "purpose": "How does a plane’s geometry determine the line that stays parallel?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "52e8fcb5f45087b0f9528398750365eef8143dcc6ac86cd8e8b5a2e906390d48", "status": "draft", "title": "A translated problem", "topics": ["mathematics", "geometry", "parallel postulate"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A translated problem

Parent card: math:concept:parallel-postulate; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:parallel-postulate; revision 0.1.0-draft. Setting: On a flat plan, a new path must pass through a marker one unit above a horizontal road. Compare a horizontal path with tilted candidates and see which ones eventually cross the road. Expression: $\ell:y=0,\quad P=(0,1),\quad m:y=1$. Conditions required for a defined value (a case may test their violation): The model is the Euclidean coordinate plane. Parallel lines are distinct coplanar straight lines with no intersection. A line segment that misses another segment need not extend to a parallel line. Scope: The coordinate examples illustrate the Euclidean parallel rule; they do not derive it without Euclidean assumptions or classify non-Euclidean models.

Case unit math:example:parallel-postulate:case-5. Setting: On a flat plan, a new path must pass through a marker one unit above a horizontal road. Compare a horizontal path with tilted candidates and see which ones eventually cross the road. Inputs: {"description": "Given y = 2x and external point (0,3)."}. Result: {"conclusion": "y=2x+3\\parallel y=2x"}. Limits: The coordinate examples illustrate the Euclidean parallel rule; they do not derive it without Euclidean assumptions or classify non-Euclidean models.

## Complete worked case

- id: math:example:parallel-postulate:case-5
- title: A translated problem
- role: original_guided_example
- question: A translated problem
- setting: On a flat plan, a new path must pass through a marker one unit above a horizontal road. Compare a horizontal path with tilted candidates and see which ones eventually cross the road.
- assumptions:
  - Use exactly the stated case givens: Given y = 2x and external point (0,3).
- inputs:
  - description: Given y = 2x and external point (0,3).
- steps:
  - Item:
    - index: 1
    - expression: y=2x+3,\quad2x+3=2x\implies3=0
    - reason: Check that an intersection would require a contradiction.
  - Item:
    - index: 2
    - expression: y=2x+3\parallel y=2x
    - reason: Equal slopes and different intercepts give no intersection in this Euclidean model.
- result:
  - conclusion: y=2x+3\parallel y=2x
- interpretation: Equal slopes and different intercepts give no intersection in this Euclidean model.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: y=2x+3\parallel y=2x
- limits: The coordinate examples illustrate the Euclidean parallel rule; they do not derive it without Euclidean assumptions or classify non-Euclidean models.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The model is the Euclidean coordinate plane.
  - Parallel lines are distinct coplanar straight lines with no intersection.
  - A line segment that misses another segment need not extend to a parallel line.

## Written exploration recipe

- component id: component:parallel-postulate
- renderer id: parallel-postulate-visual-model
- renderer version: 1
- model id: parallel-postulate-visual-model
- model revision: 1
- expression id: ast:parallel-postulate:expression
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
      - case-1: The horizontal candidate
      - case-2: A positive tilt
      - case-3: A negative tilt
      - case-4: A vertical candidate
      - case-5: A translated problem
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
  - The coordinate examples illustrate the Euclidean parallel rule; they do not derive it without Euclidean assumptions or classify non-Euclidean models.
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

- Source ID: source:local-completion:parallel-postulate. [Original offline authoring: Parallel postulate](). Locator: content/planning/local-math-completion.json · parallel-postulate. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
