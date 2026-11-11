---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:decimal-notation:case-5", "id": "math:example:decimal-notation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:decimal-notation", "example_id": "math:example:decimal-notation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b565bc35cfe5c0dba858927031dd11232a15590720557505eef57f52c738df65"}, "purpose": "How does a digit acquire its size from its position?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b565bc35cfe5c0dba858927031dd11232a15590720557505eef57f52c738df65", "status": "draft", "title": "Repeating nines", "topics": ["mathematics", "mathematical-language", "decimal notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Repeating nines

Parent card: math:concept:decimal-notation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:decimal-notation; revision 0.1.0-draft. Setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display. Expression: $12.375=1\cdot10+2+3\cdot10^{-1}+7\cdot10^{-2}+5\cdot10^{-3}$. Conditions required for a defined value (a case may test their violation): Base ten is used throughout. Finite decimal readings and physical measurement accuracy are different issues. Repeating decimals denote limits. Scope: This card does not equate the number of printed digits with the accuracy of an instrument.

Case unit math:example:decimal-notation:case-5. Setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display. Inputs: {"description": "Let s_n be n nines after the decimal point."}. Result: {"conclusion": "0.999\\ldots=1"}. Limits: This card does not equate the number of printed digits with the accuracy of an instrument.

## Complete worked case

- id: math:example:decimal-notation:case-5
- title: Repeating nines
- role: original_guided_example
- question: Repeating nines
- setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
- assumptions:
  - Use exactly the stated case givens: Let s_n be n nines after the decimal point.
- inputs:
  - description: Let s_n be n nines after the decimal point.
- steps:
  - Item:
    - index: 1
    - expression: s_n=1-10^{-n},\quad10^{-n}\to0
    - reason: Take the limit of the exact truncation formula.
  - Item:
    - index: 2
    - expression: 0.999\ldots=1
    - reason: The infinite decimal is a limit, with no last digit to alter.
- result:
  - conclusion: 0.999\ldots=1
- interpretation: The infinite decimal is a limit, with no last digit to alter.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 0.999\ldots=1
- limits: This card does not equate the number of printed digits with the accuracy of an instrument.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Base ten is used throughout.
  - Finite decimal readings and physical measurement accuracy are different issues.
  - Repeating decimals denote limits.

## Written exploration recipe

- component id: component:decimal-notation
- renderer id: decimal-notation-visual-model
- renderer version: 1
- model id: decimal-notation-visual-model
- model revision: 1
- expression id: ast:decimal-notation:expression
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
      - case-1: A fraction of a unit
      - case-2: A trailing zero
      - case-3: Leading fractional zeros
      - case-4: A rounded third
      - case-5: Repeating nines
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
  - This card does not equate the number of printed digits with the accuracy of an instrument.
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

- Source ID: source:local-completion:decimal-notation. [Original offline authoring: Decimal notation](). Locator: content/planning/local-math-completion.json · decimal-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
