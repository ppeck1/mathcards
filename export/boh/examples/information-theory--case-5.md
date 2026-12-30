---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:information-theory:case-5", "id": "math:example:information-theory:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:information-theory", "example_id": "math:example:information-theory:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "088cf1f332bfa96a2e3d34f6f032fa6edbce64efa0a7303630ce7a15f0b4c2b8"}, "purpose": "How much does a received signal tell us about the source?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "088cf1f332bfa96a2e3d34f6f032fa6edbce64efa0a7303630ce7a15f0b4c2b8", "status": "draft", "title": "An explicit erasure", "topics": ["mathematics", "information", "information theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An explicit erasure

Parent card: math:concept:information-theory; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:information-theory; revision 0.1.0-draft. Setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty. Expression: $I(X;Y)=H(X)-H(X\mid Y)$. Conditions required for a defined value (a case may test their violation): The examples use a uniformly distributed binary source unless specified otherwise. The complete channel rule is declared; entropy uses base-two logarithms. Conditional entropy averages over received outcomes, including any erasure symbol. Scope: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.

Case unit math:example:information-theory:case-5. Setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty. Inputs: {"description": "A fair bit X is erased independently with probability 0.25. The receiver sees either an erasure mark or the exact bit."}. Result: {"conclusion": "Mutual information0.75 bit per use."}. Limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.

## Complete worked case

- id: math:example:information-theory:case-5
- title: An explicit erasure
- role: original_guided_example
- question: An explicit erasure
- setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
- assumptions:
  - Use exactly the stated case givens: A fair bit X is erased independently with probability 0.25. The receiver sees either an erasure mark or the exact bit.
- inputs:
  - description: A fair bit X is erased independently with probability 0.25. The receiver sees either an erasure mark or the exact bit.
- steps:
  - Item:
    - index: 1
    - expression: Remaining uncertainty=0.25×1+0.75×0=0.25 bit
    - reason: Only erased outputs leave the source unresolved.
  - Item:
    - index: 2
    - expression: I=1−0.25=0.75 bit
    - reason: Average over the channel outcomes.
- result:
  - conclusion: Mutual information0.75 bit per use.
- interpretation: The visible erasure marker and the declared independence assumption matter.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Mutual information0.75 bit per use.
- limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The examples use a uniformly distributed binary source unless specified otherwise.
  - The complete channel rule is declared; entropy uses base-two logarithms.
  - Conditional entropy averages over received outcomes, including any erasure symbol.

## Written exploration recipe

- component id: component:information-theory
- renderer id: information-theory-visual-model
- renderer version: 1
- model id: information-theory-visual-model
- model revision: 1
- expression id: ast:information-theory:expression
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
      - case-1: A noiseless status
      - case-2: A constant output
      - case-3: A fully random replacement
      - case-4: Always invert the bit
      - case-5: An explicit erasure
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
  - These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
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

- Source ID: source:local-completion:information-theory. [Original offline authoring: Information theory](). Locator: content/planning/local-systems-preparation-completion.json · information-theory. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
