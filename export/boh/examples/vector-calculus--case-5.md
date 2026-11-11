---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:vector-calculus:case-5", "id": "math:example:vector-calculus:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vector-calculus", "example_id": "math:example:vector-calculus:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "09d45c44db807e4069040fabcc1fe4f550a9dc69dfb06b222728992acbf2bc06"}, "purpose": "How do a field’s uphill direction, local expansion, and local turning differ?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "09d45c44db807e4069040fabcc1fe4f550a9dc69dfb06b222728992acbf2bc06", "status": "draft", "title": "Accumulate a potential gradient", "topics": ["mathematics", "analysis", "vector calculus"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Accumulate a potential gradient

Parent card: math:concept:vector-calculus; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:vector-calculus; revision 0.1.0-draft. Setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location. Expression: $\nabla\phi=(\partial\phi/\partial x,\partial\phi/\partial y),\quad\nabla\cdot F=\partial F_1/\partial x+\partial F_2/\partial y$. Conditions required for a defined value (a case may test their violation): Fields have continuous first partial derivatives on an open region containing the calculation points. The coordinates are Cartesian and the metric Euclidean. For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential. A scalar potential and an independently chosen flow field are different model inputs. Scope: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.

Case unit math:example:vector-calculus:case-5. Setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location. Inputs: {"description": "φ(x,y)=x+y; path C goes from (0,0) to (2,3)."}. Result: {"conclusion": "\\int_C\\nabla\\phi\\cdot dr=5"}. Limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.

## Complete worked case

- id: math:example:vector-calculus:case-5
- title: Accumulate a potential gradient
- role: original_guided_example
- question: Accumulate a potential gradient
- setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
- assumptions:
  - Use exactly the stated case givens: φ(x,y)=x+y; path C goes from (0,0) to (2,3).
- inputs:
  - description: φ(x,y)=x+y; path C goes from (0,0) to (2,3).
- steps:
  - Item:
    - index: 1
    - expression: \nabla\phi=(1,1),\quad\phi(2,3)-\phi(0,0)=5
    - reason: Apply the gradient line-integral theorem under the stated path conditions.
  - Item:
    - index: 2
    - expression: \int_C\nabla\phi\cdot dr=5
    - reason: For this continuously differentiable global potential, the line integral depends only on the endpoints.
- result:
  - conclusion: \int_C\nabla\phi\cdot dr=5
- interpretation: For this continuously differentiable global potential, the line integral depends only on the endpoints.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \int_C\nabla\phi\cdot dr=5
- limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Fields have continuous first partial derivatives on an open region containing the calculation points.
  - The coordinates are Cartesian and the metric Euclidean.
  - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
  - A scalar potential and an independently chosen flow field are different model inputs.

## Written exploration recipe

- component id: component:vector-calculus
- renderer id: vector-calculus-visual-model
- renderer version: 1
- model id: vector-calculus-visual-model
- model revision: 1
- expression id: ast:vector-calculus:expression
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
      - case-1: Find the uphill vector
      - case-2: An expanding field
      - case-3: A rotating field
      - case-4: Uniform translation
      - case-5: Accumulate a potential gradient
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
  - A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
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

- Source ID: source:local-completion:vector-calculus. [Original offline authoring: Vector calculus](). Locator: content/planning/local-math-preparation-completion.json · vector-calculus. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
