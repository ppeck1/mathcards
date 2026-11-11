---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:network-learning:case-4", "id": "math:example:network-learning:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:network-learning", "example_id": "math:example:network-learning:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "11b18592df2311ee7b3ad865473b7ce952939a098b920f14a0241ce0dabd9ccf"}, "purpose": "How does an error change a connection weight in a tiny model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "11b18592df2311ee7b3ad865473b7ce952939a098b920f14a0241ce0dabd9ccf", "status": "draft", "title": "An exact step for this example", "topics": ["mathematics", "computation", "network learning"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An exact step for this example

Parent card: math:concept:network-learning; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:network-learning; revision 0.1.0-draft. Setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight. Expression: $\hat y=wx,\quad L=\tfrac12(\hat y-t)^2,\quad w'=w-\eta(\hat y-t)x$. Conditions required for a defined value (a case may test their violation): The model has one scalar weight and no bias term. The loss and gradient use one fixed input-target example. No population generalization or biological learning mechanism is inferred. Scope: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.

Case unit math:example:network-learning:case-4. Setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight. Inputs: {"description": "x=2,t=6,w=1,learning rate0.25."}. Result: {"conclusion": "New loss0."}. Limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.

## Complete worked case

- id: math:example:network-learning:case-4
- title: An exact step for this example
- role: original_guided_example
- question: An exact step for this example
- setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
- assumptions:
  - Use exactly the stated case givens: x=2,t=6,w=1,learning rate0.25.
- inputs:
  - description: x=2,t=6,w=1,learning rate0.25.
- steps:
  - Item:
    - index: 1
    - expression: Gradient=−8
    - reason: Use the same initial error.
  - Item:
    - index: 2
    - expression: New weight=1−0.25×(−8)=3; prediction6
    - reason: This step reaches the one-example optimum.
- result:
  - conclusion: New loss0.
- interpretation: The successful step size is specific to the supplied input scale and objective.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: New loss0.
- limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The model has one scalar weight and no bias term.
  - The loss and gradient use one fixed input-target example.
  - No population generalization or biological learning mechanism is inferred.

## Written exploration recipe

- component id: component:network-learning
- renderer id: network-learning-visual-model
- renderer version: 1
- model id: network-learning-visual-model
- model revision: 1
- expression id: ast:network-learning:expression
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
      - case-1: A moderate step
      - case-2: Already fitted
      - case-3: An uninformative zero input
      - case-4: An exact step for this example
      - case-5: Overshoot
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
  - A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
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

- Source ID: source:local-completion:network-learning. [Original offline authoring: Network learning](). Locator: content/planning/local-systems-preparation-completion.json · network-learning. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
