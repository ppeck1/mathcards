---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:entropy-and-probability:case-5", "id": "math:example:entropy-and-probability:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:entropy-and-probability", "example_id": "math:example:entropy-and-probability:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "85e77a45002dcf562affa554d099d525acf605fac5ce8f8b400e9d59ac9e9ab0"}, "purpose": "How do probabilities determine average information surprise?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "85e77a45002dcf562affa554d099d525acf605fac5ce8f8b400e9d59ac9e9ab0", "status": "draft", "title": "Relabeling preserves probabilities", "topics": ["mathematics", "probability", "entropy and probability"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Relabeling preserves probabilities

Parent card: math:concept:entropy-and-probability; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:entropy-and-probability; revision 0.1.0-draft. Setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions. Expression: $H(X)=-\sum_xp_x\log_2p_x,\qquad 0\log_20=0$. Conditions required for a defined value (a case may test their violation): A finite normalized discrete probability model. Logarithms use base two and entropy is measured in bits. Zero-probability contributions use the continuous zero-product convention. Scope: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.

Case unit math:example:entropy-and-probability:case-5. Setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions. Inputs: {"description": "Labels red and blue have probabilities 1/4,3/4; rename them 17 and 99 without changing the source."}. Result: {"conclusion": "Entropy remains approximately 0.811278 bits."}. Limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.

## Complete worked case

- id: math:example:entropy-and-probability:case-5
- title: Relabeling preserves probabilities
- role: original_guided_example
- question: Relabeling preserves probabilities
- setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
- assumptions:
  - Use exactly the stated case givens: Labels red and blue have probabilities 1/4,3/4; rename them 17 and 99 without changing the source.
- inputs:
  - description: Labels red and blue have probabilities 1/4,3/4; rename them 17 and 99 without changing the source.
- steps:
  - Item:
    - index: 1
    - expression: \{p_x\}=\{1/4,3/4\}
    - reason: A one-to-one relabeling preserves the multiset of probabilities.
  - Item:
    - index: 2
    - expression: H=-(1/4)\log_2(1/4)-(3/4)\log_2(3/4)\approx0.811278
    - reason: The entropy depends on probabilities rather than numerical label magnitudes.
- result:
  - conclusion: Entropy remains approximately 0.811278 bits.
- interpretation: Treating category codes as quantities would change an arithmetic mean, but cannot change this model entropy.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Entropy remains approximately 0.811278 bits.
- limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A finite normalized discrete probability model.
  - Logarithms use base two and entropy is measured in bits.
  - Zero-probability contributions use the continuous zero-product convention.

## Written exploration recipe

- component id: component:entropy-and-probability
- renderer id: entropy-and-probability-visual-model
- renderer version: 1
- model id: entropy-and-probability-visual-model
- model revision: 1
- expression id: ast:entropy-and-probability:expression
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
      - case-1: Two equally likely labels
      - case-2: A biased source
      - case-3: A deterministic source
      - case-4: Infer the number of equal alternatives
      - case-5: Relabeling preserves probabilities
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
  - Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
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

- Source ID: source:local-completion:entropy-and-probability. [Original offline authoring: Entropy and probability](). Locator: content/planning/local-physical-preparation-completion.json · entropy-and-probability. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
