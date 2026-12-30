---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:randomness:case-2", "id": "math:example:randomness:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:randomness", "example_id": "math:example:randomness:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0dfab481837e17b75145206fcc1aad4c9385a5ad9f89f86bf1012625f48b680b"}, "purpose": "Can one observed pattern prove that its source was random?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0dfab481837e17b75145206fcc1aad4c9385a5ad9f89f86bf1012625f48b680b", "status": "draft", "title": "Another specified string", "topics": ["mathematics", "information", "randomness"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Another specified string

Parent card: math:concept:randomness; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:randomness; revision 0.1.0-draft. Setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule. Expression: $P(x_1,\ldots,x_n)=2^{-n}\quad\text{for independent fair bits}$. Conditions required for a defined value (a case may test their violation): The equal-probability expression assumes independent fair bits. All strings have the same stated fixed length. No statistical test can establish every property of an unknown source from four outcomes. Scope: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.

Case unit math:example:randomness:case-2. Setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule. Inputs: {"description": "Four independent fair bits are generated. Find the probability of the exact string 0000."}. Result: {"conclusion": "Probability 1/16."}. Limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.

## Complete worked case

- id: math:example:randomness:case-2
- title: Another specified string
- role: original_guided_example
- question: Another specified string
- setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
- assumptions:
  - Use exactly the stated case givens: Four independent fair bits are generated. Find the probability of the exact string 0000.
- inputs:
  - description: Four independent fair bits are generated. Find the probability of the exact string 0000.
- steps:
  - Item:
    - index: 1
    - expression: Each of the four required zeroes has probability1/2
    - reason: The bit values are different but equally likely.
  - Item:
    - index: 2
    - expression: (1/2)⁴=1/16
    - reason: Use the same independent product.
- result:
  - conclusion: Probability 1/16.
- interpretation: These two individual strings have equal model probability, though classes of patterns can differ.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Probability 1/16.
- limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The equal-probability expression assumes independent fair bits.
  - All strings have the same stated fixed length.
  - No statistical test can establish every property of an unknown source from four outcomes.

## Written exploration recipe

- component id: component:randomness
- renderer id: randomness-visual-model
- renderer version: 1
- model id: randomness-visual-model
- model revision: 1
- expression id: ast:randomness:expression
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
      - case-1: One specified string
      - case-2: Another specified string
      - case-3: Count a broader event
      - case-4: A deterministic balanced source
      - case-5: A fixed-seed algorithm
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
  - No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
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

- Source ID: source:local-completion:randomness. [Original offline authoring: Randomness](). Locator: content/planning/local-systems-completion.json · randomness. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
