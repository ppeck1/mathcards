---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:independence:case-5", "id": "math:example:independence:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:independence", "example_id": "math:example:independence:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3eb40dec50eefa9fc1b3add309bd1aecbf0bd502ed8e3b3ce536fccc23f7d408"}, "purpose": "Does learning one event change the probability of another?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3eb40dec50eefa9fc1b3add309bd1aecbf0bd502ed8e3b3ce536fccc23f7d408", "status": "draft", "title": "Zero conditioning probability", "topics": ["mathematics", "probability", "independence"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Zero conditioning probability

Parent card: math:concept:independence; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:independence; revision 0.1.0-draft. Setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins. Expression: $P(A\cap B)=P(A)P(B),\qquad P(A\mid B)=P(A)\quad(P(B)>0)$. Conditions required for a defined value (a case may test their violation): The product identity defines pairwise event independence. The conditional expression requires positive P(B). Separate marginal probabilities do not determine the intersection. Scope: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.

Case unit math:example:independence:case-5. Setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins. Inputs: {"description": "P(B)=0 and P(A)=0.6 in an otherwise valid model."}. Result: {"conclusion": "Product independence holds, while this elementary conditional probability is undefined."}. Limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.

## Complete worked case

- id: math:example:independence:case-5
- title: Zero conditioning probability
- role: original_guided_example
- question: Zero conditioning probability
- setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
- assumptions:
  - Use exactly the stated case givens: P(B)=0 and P(A)=0.6 in an otherwise valid model.
- inputs:
  - description: P(B)=0 and P(A)=0.6 in an otherwise valid model.
- steps:
  - Item:
    - index: 1
    - expression: P(A\cap B)=0=P(A)P(B)
    - reason: The null event satisfies the product definition with every A.
  - Item:
    - index: 2
    - expression: P(A\mid B)=0/0\quad\text{is undefined here}
    - reason: The elementary conditional formula cannot divide by a zero event probability.
- result:
  - conclusion: Product independence holds, while this elementary conditional probability is undefined.
- interpretation: The positive-conditioning assumption matters even when the product definition is valid.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Product independence holds, while this elementary conditional probability is undefined.
- limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The product identity defines pairwise event independence.
  - The conditional expression requires positive P(B).
  - Separate marginal probabilities do not determine the intersection.

## Written exploration recipe

- component id: component:independence
- renderer id: independence-visual-model
- renderer version: 1
- model id: independence-visual-model
- model revision: 1
- expression id: ast:independence:expression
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
      - case-1: An independent table entry
      - case-2: An associated table entry
      - case-3: Positive disjoint events
      - case-4: Recover a required joint entry
      - case-5: Zero conditioning probability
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
  - The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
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

- Source ID: source:local-completion:independence. [Original offline authoring: Independence](). Locator: content/planning/local-physical-preparation-completion.json · independence. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
