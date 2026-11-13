---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:information-and-entropy:case-4", "id": "math:example:information-and-entropy:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:information-and-entropy", "example_id": "math:example:information-and-entropy:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b2ca0ca8f0b35f52661aabbd0694240b680c4c867bee47aefbe8faa6c01a1d51"}, "purpose": "When do uncertainty in bits and physical entropy describe the same count?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b2ca0ca8f0b35f52661aabbd0694240b680c4c867bee47aefbe8faa6c01a1d51", "status": "draft", "title": "Merge outcomes", "topics": ["mathematics", "information", "information and entropy"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Merge outcomes

Parent card: math:concept:information-and-entropy; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:information-and-entropy; revision 0.1.0-draft. Setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels. Expression: $H=-\sum_i p_i\log_2p_i,\qquad S=k_{\mathrm B}\ln\Omega\ \text{for the stated equal-microstate model}$. Conditions required for a defined value (a case may test their violation): Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero. The physical relation is restricted to the declared equal-microstate counting model. Labels alone supply no physical energies, temperature, accessibility, or entropy measurement. Scope: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.

Case unit math:example:information-and-entropy:case-4. Setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels. Inputs: {"description": "Four uniform labels are grouped into two equally sized visible categories."}. Result: {"conclusion": "One bit remains in the coarse record."}. Limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.

## Complete worked case

- id: math:example:information-and-entropy:case-4
- title: Merge outcomes
- role: original_guided_example
- question: Merge outcomes
- setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
- assumptions:
  - Use exactly the stated case givens: Four uniform labels are grouped into two equally sized visible categories.
- inputs:
  - description: Four uniform labels are grouped into two equally sized visible categories.
- steps:
  - Item:
    - index: 1
    - expression: Each category has probability1/2
    - reason: Add the probabilities within a category.
  - Item:
    - index: 2
    - expression: H(category)=1 bit rather than2
    - reason: The readout discards which member of each pair occurred.
- result:
  - conclusion: One bit remains in the coarse record.
- interpretation: Changing the reported distinctions changes entropy.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: One bit remains in the coarse record.
- limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
  - The physical relation is restricted to the declared equal-microstate counting model.
  - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.

## Written exploration recipe

- component id: component:information-and-entropy
- renderer id: information-and-entropy-visual-model
- renderer version: 1
- model id: information-and-entropy-visual-model
- model revision: 1
- expression id: ast:information-and-entropy:expression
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
      - case-1: Four uniform labels
      - case-2: A biased choice
      - case-3: A certain label
      - case-4: Merge outcomes
      - case-5: Declare physical microstates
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
  - The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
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

- Source ID: source:local-completion:information-and-entropy. [Original offline authoring: Information and entropy](). Locator: content/planning/local-systems-preparation-completion.json · information-and-entropy. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
