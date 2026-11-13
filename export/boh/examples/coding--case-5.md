---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:coding:case-5", "id": "math:example:coding:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:coding", "example_id": "math:example:coding:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "54a9fecbf05d3ea3eb35669a300f32f8dfb93e416b7fe5b24fa09f6955beb295"}, "purpose": "What does an extra parity position detect, and what can it miss?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "54a9fecbf05d3ea3eb35669a300f32f8dfb93e416b7fe5b24fa09f6955beb295", "status": "draft", "title": "Why detection is not correction", "topics": ["mathematics", "information", "coding"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Why detection is not correction

Parent card: math:concept:coding; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:coding; revision 0.1.0-draft. Setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks. Expression: $C(a,b)=(a,b,(a+b)\bmod2)$. Conditions required for a defined value (a case may test their violation): The source message contains exactly two bits and the transmitted block three bits. The code uses even total parity. The receiver knows the block boundary and the code; timing errors are omitted. Scope: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.

Case unit math:example:coding:case-5. Setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks. Inputs: {"description": "Receive001; assume at most one changed position."}. Result: {"conclusion": "The original block is not unique."}. Limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.

## Complete worked case

- id: math:example:coding:case-5
- title: Why detection is not correction
- role: original_guided_example
- question: Why detection is not correction
- setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
- assumptions:
  - Use exactly the stated case givens: Receive001; assume at most one changed position.
- inputs:
  - description: Receive001; assume at most one changed position.
- steps:
  - Item:
    - index: 1
    - expression: 000 and011 each differ from001 in one position
    - reason: Two valid source codewords fit the same error bound.
  - Item:
    - index: 2
    - expression: 101 also differs from001 in one position
    - reason: A third valid candidate exists.
- result:
  - conclusion: The original block is not unique.
- interpretation: One parity check detects this inconsistency without supplying enough information for unique repair.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The original block is not unique.
- limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The source message contains exactly two bits and the transmitted block three bits.
  - The code uses even total parity.
  - The receiver knows the block boundary and the code; timing errors are omitted.

## Written exploration recipe

- component id: component:coding
- renderer id: coding-visual-model
- renderer version: 1
- model id: coding-visual-model
- model revision: 1
- expression id: ast:coding:expression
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
      - case-1: Encode status10
      - case-2: Encode status01
      - case-3: Detect a single flip
      - case-4: Two flips can pass
      - case-5: Why detection is not correction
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
  - This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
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

- Source ID: source:local-completion:coding. [Original offline authoring: Coding](). Locator: content/planning/local-systems-preparation-completion.json · coding. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
