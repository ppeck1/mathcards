---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:vector-coding:case-5", "id": "math:example:vector-coding:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vector-coding", "example_id": "math:example:vector-coding:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3f07fdfcdeb6f9febace176af5b2d561d96ccc26fe08d8b1b897514c671f0260"}, "purpose": "How do several directional responses combine into one vector?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3f07fdfcdeb6f9febace176af5b2d561d96ccc26fe08d8b1b897514c671f0260", "status": "draft", "title": "Two patterns, one vector", "topics": ["mathematics", "computational-neuroscience", "vector coding"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Two patterns, one vector

Parent card: math:concept:vector-coding; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:vector-coding; revision 0.1.0-draft. Setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels. Expression: $\mathbf v=\sum_i r_i\mathbf u_i=(r_E-r_W,\ r_N-r_S)$. Conditions required for a defined value (a case may test their violation): Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law. Scope: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.

Case unit math:example:vector-coding:case-5. Setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels. Inputs: {"description": "In east, north, west, south order, compare pattern A = (1, 0, 0, 0) with pattern B = (3, 0, 2, 0)."}. Result: {"conclusion": "Both produce (1,0)."}. Limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.

## Complete worked case

- id: math:example:vector-coding:case-5
- title: Two patterns, one vector
- role: original_guided_example
- question: Two patterns, one vector
- setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
- assumptions:
  - Use exactly the stated case givens: In east, north, west, south order, compare pattern A = (1, 0, 0, 0) with pattern B = (3, 0, 2, 0).
- inputs:
  - description: In east, north, west, south order, compare pattern A = (1, 0, 0, 0) with pattern B = (3, 0, 2, 0).
- steps:
  - Item:
    - index: 1
    - expression: A gives (1−0,0)=(1,0)
    - reason: The first pattern has one active direction.
  - Item:
    - index: 2
    - expression: B gives (3−2,0)=(1,0)
    - reason: Extra opposing activity cancels.
- result:
  - conclusion: Both produce (1,0).
- interpretation: The linear summary does not uniquely reconstruct the full population.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Both produce (1,0).
- limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Preferred directions are the four cardinal unit vectors.
  - Responses are nonnegative declared weights.
  - This is a chosen linear decoder, not a measured motor or sensory decoding law.

## Written exploration recipe

- component id: component:vector-coding
- renderer id: vector-coding-visual-model
- renderer version: 1
- model id: vector-coding-visual-model
- model revision: 1
- expression id: ast:vector-coding:expression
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
      - case-1: Mostly east
      - case-2: Opposing signals
      - case-3: A diagonal
      - case-4: Scale all responses
      - case-5: Two patterns, one vector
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
  - Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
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

- Source ID: source:local-completion:vector-coding. [Original offline authoring: Vector coding](). Locator: content/planning/local-systems-completion.json · vector-coding. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
