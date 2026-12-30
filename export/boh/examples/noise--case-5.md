---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:noise:case-5", "id": "math:example:noise:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:noise", "example_id": "math:example:noise:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3835c84389a2bc386cdb078c6ae32a7e395b555b6c53be760e0e038a47a021a1"}, "purpose": "Can a predictable change carry less uncertainty than an occasional error?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3835c84389a2bc386cdb078c6ae32a7e395b555b6c53be760e0e038a47a021a1", "status": "draft", "title": "Independent and shared errors", "topics": ["mathematics", "information", "noise"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Independent and shared errors

Parent card: math:concept:noise; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:noise; revision 0.1.0-draft. Setting: A status wire sometimes flips a transmitted bit. Compare the expected numbers of errors for different flip probabilities, then consider how predictable a complete inversion would be. Expression: $P(Y\ne X)=\varepsilon,\qquad \mathbb E[K]=n\varepsilon$. Conditions required for a defined value (a case may test their violation): The bit flip probability is the same for both source values. Every transmission has the stated marginal flip probability. Independence is additionally assumed only where joint flip probabilities are multiplied. Scope: The model omits burst timing, analog noise, bit insertions, deletions, and actual device measurements. The expectation formula alone does not supply a binomial distribution or a decoding guarantee.

Case unit math:example:noise:case-5. Setting: A status wire sometimes flips a transmitted bit. Compare the expected numbers of errors for different flip probabilities, then consider how predictable a complete inversion would be. Inputs: {"description": "Two uses each have flip probability0.25."}. Result: {"conclusion": "Same marginal error rate, different joint behavior."}. Limits: The model omits burst timing, analog noise, bit insertions, deletions, and actual device measurements. The expectation formula alone does not supply a binomial distribution or a decoding guarantee.

## Complete worked case

- id: math:example:noise:case-5
- title: Independent and shared errors
- role: original_guided_example
- question: Independent and shared errors
- setting: A status wire sometimes flips a transmitted bit. Compare the expected numbers of errors for different flip probabilities, then consider how predictable a complete inversion would be.
- assumptions:
  - Use exactly the stated case givens: Two uses each have flip probability0.25.
- inputs:
  - description: Two uses each have flip probability0.25.
- steps:
  - Item:
    - index: 1
    - expression: Independent flips: P(both)=0.25²=0.0625
    - reason: Multiplication requires independence.
  - Item:
    - index: 2
    - expression: One shared flip event: P(both)=0.25
    - reason: Perfectly linked errors obey a different joint model.
- result:
  - conclusion: Same marginal error rate, different joint behavior.
- interpretation: A repeated-code analysis must state how errors across positions depend on one another.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Same marginal error rate, different joint behavior.
- limits: The model omits burst timing, analog noise, bit insertions, deletions, and actual device measurements. The expectation formula alone does not supply a binomial distribution or a decoding guarantee.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The bit flip probability is the same for both source values.
  - Every transmission has the stated marginal flip probability.
  - Independence is additionally assumed only where joint flip probabilities are multiplied.

## Written exploration recipe

- component id: component:noise
- renderer id: noise-visual-model
- renderer version: 1
- model id: noise-visual-model
- model revision: 1
- expression id: ast:noise:expression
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
      - case-1: No flips
      - case-2: Occasional flips
      - case-3: A fair random flip
      - case-4: Always invert
      - case-5: Independent and shared errors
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
  - The model omits burst timing, analog noise, bit insertions, deletions, and actual device measurements. The expectation formula alone does not supply a binomial distribution or a decoding guarantee.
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

- Source ID: source:local-completion:noise. [Original offline authoring: Noise](). Locator: content/planning/local-systems-preparation-completion.json · noise. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
