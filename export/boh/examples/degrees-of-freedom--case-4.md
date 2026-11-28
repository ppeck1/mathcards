---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:degrees-of-freedom:case-4", "id": "math:example:degrees-of-freedom:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:degrees-of-freedom", "example_id": "math:example:degrees-of-freedom:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "69e82d986c15263c0bce0aeb62dbff5a781783a7f5054d72400d92234e6d26f7"}, "purpose": "How many residuals can vary independently after fitting a mean?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "69e82d986c15263c0bce0aeb62dbff5a781783a7f5054d72400d92234e6d26f7", "status": "draft", "title": "A center fixed before sampling", "topics": ["mathematics", "statistics", "degrees of freedom"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A center fixed before sampling

Parent card: math:concept:degrees-of-freedom; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:degrees-of-freedom; revision 0.1.0-draft. Setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean. Expression: $\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad \nu=n-1$. Conditions required for a defined value (a case may test their violation): At least two observations; one fitted mean and no other fitted parameters. Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation. Scope: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.

Case unit math:example:degrees-of-freedom:case-4. Setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean. Inputs: {"description": "Four new readings are compared with an externally known reference 5; no parameter is estimated from these readings."}. Result: {"conclusion": "Four independent residual coordinates under this known-center model."}. Limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.

## Complete worked case

- id: math:example:degrees-of-freedom:case-4
- title: A center fixed before sampling
- role: original_guided_example
- question: A center fixed before sampling
- setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
- assumptions:
  - Use exactly the stated case givens: Four new readings are compared with an externally known reference 5; no parameter is estimated from these readings.
- inputs:
  - description: Four new readings are compared with an externally known reference 5; no parameter is estimated from these readings.
- steps:
  - Item:
    - index: 1
    - expression: e_i=x_i-5
    - reason: Subtract the fixed reference rather than the new sample mean.
  - Item:
    - index: 2
    - expression: \nu=4-0=4
    - reason: No fitted parameter imposes a residual-sum constraint on the four new readings.
- result:
  - conclusion: Four independent residual coordinates under this known-center model.
- interpretation: The n−1 rule changes because the center was not fitted from the new data; residuals need not sum to zero.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Four independent residual coordinates under this known-center model.
- limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - At least two observations; one fitted mean and no other fitted parameters.
  - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.

## Written exploration recipe

- component id: component:degrees-of-freedom
- renderer id: degrees-of-freedom-visual-model
- renderer version: 1
- model id: degrees-of-freedom-visual-model
- model revision: 1
- expression id: ast:degrees-of-freedom:expression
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
      - case-1: 2 readings, one fitted mean
      - case-2: 3 readings, one fitted mean
      - case-3: 4 readings, one fitted mean
      - case-4: A center fixed before sampling
      - case-5: Fitting a full-rank line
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
  - This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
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

- Source ID: source:local-completion:degrees-of-freedom. [Original offline authoring: Degrees of freedom](). Locator: content/planning/local-physical-completion.json · degrees-of-freedom. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
