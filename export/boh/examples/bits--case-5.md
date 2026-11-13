---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:bits:case-5", "id": "math:example:bits:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:bits", "example_id": "math:example:bits:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b163284ac5fc1ec0f3184dd777004ed088fc4d75fe7206413d7474209e9b72ee"}, "purpose": "Is a stored binary digit always one bit of uncertainty?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b163284ac5fc1ec0f3184dd777004ed088fc4d75fe7206413d7474209e9b72ee", "status": "draft", "title": "One biased position", "topics": ["mathematics", "information", "bits"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One biased position

Parent card: math:concept:bits; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:bits; revision 0.1.0-draft. Setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position. Expression: $M=2^n,\qquad n_{\min}=\lceil\log_2 M\rceil\ \text{for fixed-length binary labels}$. Conditions required for a defined value (a case may test their violation): M is a positive integer and n is a nonnegative integer. Capacity counts allow every zero-or-one pattern. The fixed-length bound assumes distinct labels must receive distinct patterns. Entropy examples state the joint probability model separately from register size. Scope: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.

Case unit math:example:bits:case-5. Setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position. Inputs: {"description": "A binary digit is1 with probability0.9 and0 with probability0.1."}. Result: {"conclusion": "Capacity one binary position; uncertainty about0.469 bit."}. Limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.

## Complete worked case

- id: math:example:bits:case-5
- title: One biased position
- role: original_guided_example
- question: One biased position
- setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
- assumptions:
  - Use exactly the stated case givens: A binary digit is1 with probability0.9 and0 with probability0.1.
- inputs:
  - description: A binary digit is1 with probability0.9 and0 with probability0.1.
- steps:
  - Item:
    - index: 1
    - expression: H=−0.9 log2(0.9)−0.1 log2(0.1)
    - reason: Use the declared probabilities, not just alphabet size.
  - Item:
    - index: 2
    - expression: H≈0.469 bit
    - reason: Add the weighted contributions.
- result:
  - conclusion: Capacity one binary position; uncertainty about0.469 bit.
- interpretation: A bit-valued variable need not have one full bit of entropy.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Capacity one binary position; uncertainty about0.469 bit.
- limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - M is a positive integer and n is a nonnegative integer.
  - Capacity counts allow every zero-or-one pattern.
  - The fixed-length bound assumes distinct labels must receive distinct patterns.
  - Entropy examples state the joint probability model separately from register size.

## Written exploration recipe

- component id: component:bits
- renderer id: bits-visual-model
- renderer version: 1
- model id: bits-visual-model
- model revision: 1
- expression id: ast:bits:expression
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
      - case-1: Three positions
      - case-2: Eight distinct lockers
      - case-3: Ten distinct lockers
      - case-4: Two copied positions
      - case-5: One biased position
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
  - The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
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

- Source ID: source:local-completion:bits. [Original offline authoring: Bits](). Locator: content/planning/local-systems-preparation-completion.json · bits. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
