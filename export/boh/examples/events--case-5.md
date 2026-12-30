---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:events:case-5", "id": "math:example:events:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:events", "example_id": "math:example:events:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "010848a186c48f9d1d0a79c0f55a8e1c581be631e18fdab08f416d4151364d75"}, "purpose": "How do overlapping outcome sets combine?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "010848a186c48f9d1d0a79c0f55a8e1c581be631e18fdab08f416d4151364d75", "status": "draft", "title": "An impossible event ledger", "topics": ["mathematics", "probability", "events"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An impossible event ledger

Parent card: math:concept:events; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:events; revision 0.1.0-draft. Setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets. Expression: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Conditions required for a defined value (a case may test their violation): Both events belong to the same probability model. The numeric selector examples explicitly use six equally likely positions. Scope: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.

Case unit math:example:events:case-5. Setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets. Inputs: {"description": "Proposed P(A)=0.7, P(B)=0.6 and P(A∩B)=0.1."}. Result: {"conclusion": "The proposed ledger cannot be a probability model."}. Limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.

## Complete worked case

- id: math:example:events:case-5
- title: An impossible event ledger
- role: original_guided_example
- question: An impossible event ledger
- setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
- assumptions:
  - Use exactly the stated case givens: Proposed P(A)=0.7, P(B)=0.6 and P(A∩B)=0.1.
- inputs:
  - description: Proposed P(A)=0.7, P(B)=0.6 and P(A∩B)=0.1.
- steps:
  - Item:
    - index: 1
    - expression: P(A\cup B)=0.7+0.6-0.1=1.2
    - reason: The proposed entries force a union probability above one.
  - Item:
    - index: 2
    - expression: P(A\cap B)\geq0.7+0.6-1=0.3
    - reason: Normalization demands at least 0.3 overlap for these marginals.
- result:
  - conclusion: The proposed ledger cannot be a probability model.
- interpretation: A formula can diagnose inconsistent inputs rather than produce an admissible event probability.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The proposed ledger cannot be a probability model.
- limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Both events belong to the same probability model.
  - The numeric selector examples explicitly use six equally likely positions.

## Written exploration recipe

- component id: component:events
- renderer id: events-visual-model
- renderer version: 1
- model id: events-visual-model
- model revision: 1
- expression id: ast:events:expression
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
      - case-1: Even or high
      - case-2: Disjoint label groups
      - case-3: One event inside another
      - case-4: Recover the overlap
      - case-5: An impossible event ledger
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
  - The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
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

- Source ID: source:local-completion:events. [Original offline authoring: Events](). Locator: content/planning/local-physical-preparation-completion.json · events. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
