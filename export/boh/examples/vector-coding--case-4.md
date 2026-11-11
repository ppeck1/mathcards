---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:vector-coding:case-4", "id": "math:example:vector-coding:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vector-coding", "example_id": "math:example:vector-coding:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "86a3ff287caab00383d73d45cf1243edc0294403fdb05226a225ad6375c522cf"}, "purpose": "How do several directional responses combine into one vector?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "86a3ff287caab00383d73d45cf1243edc0294403fdb05226a225ad6375c522cf", "status": "draft", "title": "Scale all responses", "topics": ["mathematics", "computational-neuroscience", "vector coding"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Scale all responses

Parent card: math:concept:vector-coding; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:vector-coding; revision 0.1.0-draft. Setting: Four ideal sensors point east, north, west, and south. Brighten one sensor at a time and follow its arrow into the resultant arrow. Expression: $\mathbf v=\sum_i r_i\mathbf u_i=(r_E-r_W,\ r_N-r_S)$. Conditions required for a defined value (a case may test their violation): Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law. Scope: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.

Case unit math:example:vector-coding:case-4. Setting: Four ideal sensors point east, north, west, and south. Brighten one sensor at a time and follow its arrow into the resultant arrow. Inputs: {"description": "Start (1,1,0,0); multiply every response by3."}. Result: {"conclusion": "Magnitude triples; direction stays northeast."}. Limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.

## Complete worked case

- id: math:example:vector-coding:case-4
- title: Scale all responses
- role: original_guided_example
- question: Scale all responses
- setting: Four ideal sensors point east, north, west, and south. Brighten one sensor at a time and follow its arrow into the resultant arrow.
- assumptions:
  - Use exactly the stated case givens: Start (1,1,0,0); multiply every response by3.
- inputs:
  - description: Start (1,1,0,0); multiply every response by3.
- steps:
  - Item:
    - index: 1
    - expression: Resultant changes from (1,1) to (3,3)
    - reason: Linearity scales both components equally.
  - Item:
    - index: 2
    - expression: 3/3=1/1
    - reason: The component ratio stays the same.
- result:
  - conclusion: Magnitude triples; direction stays northeast.
- interpretation: Magnitude and direction encode different aspects of the model output.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Magnitude triples; direction stays northeast.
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
