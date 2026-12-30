---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:telegraphy:case-5", "id": "math:example:telegraphy:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:telegraphy", "example_id": "math:example:telegraphy:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b25caf547718d91343e3bc773fa05544ccf9baa7923beabb4a8f5a68ba7423b3"}, "purpose": "When can a stream of pulses be separated into messages?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b25caf547718d91343e3bc773fa05544ccf9baa7923beabb4a8f5a68ba7423b3", "status": "draft", "title": "Average code length", "topics": ["mathematics", "information", "telegraphy"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Average code length

Parent card: math:concept:telegraphy; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:telegraphy; revision 0.1.0-draft. Setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways. Expression: $L=\sum_i p_i\ell_i$. Conditions required for a defined value (a case may test their violation): The invented code is A=0,B=10,C=11. Received binary symbols have no errors in decoding examples. Binary code length is distinct from physical pulse duration and spacing. Scope: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.

Case unit math:example:telegraphy:case-5. Setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways. Inputs: {"description": "A is 0, B is 10 and C is 11. Their probabilities are 0.5, 0.25 and 0.25, respectively."}. Result: {"conclusion": "Expected length1.5 binary symbols per message symbol."}. Limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.

## Complete worked case

- id: math:example:telegraphy:case-5
- title: Average code length
- role: original_guided_example
- question: Average code length
- setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
- assumptions:
  - Use exactly the stated case givens: A is 0, B is 10 and C is 11. Their probabilities are 0.5, 0.25 and 0.25, respectively.
- inputs:
  - description: A is 0, B is 10 and C is 11. Their probabilities are 0.5, 0.25 and 0.25, respectively.
- steps:
  - Item:
    - index: 1
    - expression: Lengths are1,2,2
    - reason: Count binary symbols in each codeword.
  - Item:
    - index: 2
    - expression: L=0.5×1+0.25×2+0.25×2=1.5
    - reason: Weight by the declared distribution.
- result:
  - conclusion: Expected length1.5 binary symbols per message symbol.
- interpretation: Average efficiency depends on the message probabilities.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Expected length1.5 binary symbols per message symbol.
- limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The invented code is A=0,B=10,C=11.
  - Received binary symbols have no errors in decoding examples.
  - Binary code length is distinct from physical pulse duration and spacing.

## Written exploration recipe

- component id: component:telegraphy
- renderer id: telegraphy-visual-model
- renderer version: 1
- model id: telegraphy-visual-model
- model revision: 1
- expression id: ast:telegraphy:expression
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
      - case-1: Decode two symbols
      - case-2: Decode in another order
      - case-3: An ambiguous code
      - case-4: Use an explicit separator
      - case-5: Average code length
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
  - No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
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

- Source ID: source:local-completion:telegraphy. [Original offline authoring: Telegraphy](). Locator: content/planning/local-systems-completion.json · telegraphy. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
