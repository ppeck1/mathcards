---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:pseudocomplements:case-1", "id": "math:example:pseudocomplements:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:pseudocomplements", "example_id": "math:example:pseudocomplements:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d7c2a014e4e5b03242f31ba9fccf80fb2e8fa0a8ff291302d0cf45da83630762"}, "purpose": "What is the greatest element disjoint from a chosen lattice element?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d7c2a014e4e5b03242f31ba9fccf80fb2e8fa0a8ff291302d0cf45da83630762", "status": "draft", "title": "Pseudocomplement of zero", "topics": ["mathematics", "order-theory", "pseudocomplements"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Pseudocomplement of zero

Parent card: math:concept:pseudocomplements; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:pseudocomplements; revision 0.1.0-draft. Setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all. Expression: $a\wedge x=0\iff x\le a^*$. Conditions required for a defined value (a case may test their violation): The lattice has a least element zero. The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element. The star is a unary lattice operation here, not multiplication. Scope: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.

Case unit math:example:pseudocomplements:case-1. Setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all. Inputs: {"description": "Use any bounded lattice where the indicated pseudocomplement is sought."}. Result: {"conclusion": "0^*=1"}. Limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.

## Complete worked case

- id: math:example:pseudocomplements:case-1
- title: Pseudocomplement of zero
- role: original_guided_example
- question: Pseudocomplement of zero
- setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
- assumptions:
  - Use exactly the stated case givens: Use any bounded lattice where the indicated pseudocomplement is sought.
- inputs:
  - description: Use any bounded lattice where the indicated pseudocomplement is sought.
- steps:
  - Item:
    - index: 1
    - expression: 0\wedge x=0\text{ for every }x
    - reason: Use the defining greatest-candidate property.
  - Item:
    - index: 2
    - expression: 0^*=1
    - reason: The greatest available disjoint element is the top.
- result:
  - conclusion: 0^*=1
- interpretation: The greatest available disjoint element is the top.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 0^*=1
- limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The lattice has a least element zero.
  - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
  - The star is a unary lattice operation here, not multiplication.

## Written exploration recipe

- component id: component:pseudocomplements
- renderer id: pseudocomplements-visual-model
- renderer version: 1
- model id: pseudocomplements-visual-model
- model revision: 1
- expression id: ast:pseudocomplements:expression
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
      - case-1: Pseudocomplement of zero
      - case-2: Pseudocomplement of one
      - case-3: A middle chain element
      - case-4: A set pseudocomplement
      - case-5: A pseudocomplement may fail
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
  - Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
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

- Source ID: source:local-completion:pseudocomplements. [Original offline authoring: Pseudocomplements](). Locator: content/planning/local-math-completion.json · pseudocomplements. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
