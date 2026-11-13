---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:analytic-geometry:case-2", "id": "math:example:analytic-geometry:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:analytic-geometry", "example_id": "math:example:analytic-geometry:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6a555d139d03e1ae48e3f3af7af7f37d2ef1d64f11c9c13307151c3451f001ea"}, "purpose": "How can an equation specify a shape, and equations together locate an intersection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6a555d139d03e1ae48e3f3af7af7f37d2ef1d64f11c9c13307151c3451f001ea", "status": "draft", "title": "Circle and horizontal track", "topics": ["mathematics", "geometry", "analytic geometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Circle and horizontal track

Parent card: math:concept:analytic-geometry; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:analytic-geometry; revision 0.1.0-draft. Setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions. Expression: $x^2+y^2=25,\quad y=3\implies x=\pm4$. Conditions required for a defined value (a case may test their violation): The coordinate plane is Euclidean with perpendicular axes and equal scale. The line slope formula requires different horizontal coordinates. Intersections must satisfy all relevant equations. A circle radius is positive in the examples. Scope: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.

Case unit math:example:analytic-geometry:case-2. Setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions. Inputs: {"description": "Solve x squared + y squared = 25 together with y = 3."}. Result: {"conclusion": "(x,y)\\in\\{(-4,3),(4,3)\\}"}. Limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.

## Complete worked case

- id: math:example:analytic-geometry:case-2
- title: Circle and horizontal track
- role: original_guided_example
- question: Circle and horizontal track
- setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
- assumptions:
  - Use exactly the stated case givens: Solve x squared + y squared = 25 together with y = 3.
- inputs:
  - description: Solve x squared + y squared = 25 together with y = 3.
- steps:
  - Item:
    - index: 1
    - expression: x^2=25-3^2=16
    - reason: Substitute then solve both square-root signs.
  - Item:
    - index: 2
    - expression: (x,y)\in\{(-4,3),(4,3)\}
    - reason: The two intersections have the same height and opposite horizontal coordinates.
- result:
  - conclusion: (x,y)\in\{(-4,3),(4,3)\}
- interpretation: The two intersections have the same height and opposite horizontal coordinates.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: (x,y)\in\{(-4,3),(4,3)\}
- limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The coordinate plane is Euclidean with perpendicular axes and equal scale.
  - The line slope formula requires different horizontal coordinates.
  - Intersections must satisfy all relevant equations.
  - A circle radius is positive in the examples.

## Written exploration recipe

- component id: component:analytic-geometry
- renderer id: analytic-geometry-visual-model
- renderer version: 1
- model id: analytic-geometry-visual-model
- model revision: 1
- expression id: ast:analytic-geometry:expression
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
      - case-1: A line through two marks
      - case-2: Circle and horizontal track
      - case-3: A curved locus
      - case-4: Two line constraints
      - case-5: A shifted circle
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
  - A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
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

- Source ID: source:local-completion:analytic-geometry. [Original offline authoring: Analytic geometry](). Locator: content/planning/local-math-preparation-completion.json · analytic-geometry. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
