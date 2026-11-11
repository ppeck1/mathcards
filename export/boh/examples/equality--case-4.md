---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:equality:case-4", "id": "math:example:equality:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:equality", "example_id": "math:example:equality:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "384009e55192f0ea10978a008837cb764a117899c50da9d2d1d5a1a926dedf40"}, "purpose": "What does it mean to keep both sides of an equation equal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "384009e55192f0ea10978a008837cb764a117899c50da9d2d1d5a1a926dedf40", "status": "draft", "title": "Squaring loses information", "topics": ["mathematics", "mathematical-language", "equality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Squaring loses information

Parent card: math:concept:equality; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:equality; revision 0.1.0-draft. Setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line. Expression: $a=b\implies a+c=b+c$. Conditions required for a defined value (a case may test their violation): All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed. Scope: Preserving truth in one direction does not automatically preserve the complete solution set.

Case unit math:example:equality:case-4. Setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line. Inputs: {"description": "Start with x = -2 and square."}. Result: {"conclusion": "x^2=4\\implies x\\in\\{-2,2\\}"}. Limits: Preserving truth in one direction does not automatically preserve the complete solution set.

## Complete worked case

- id: math:example:equality:case-4
- title: Squaring loses information
- role: original_guided_example
- question: Squaring loses information
- setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
- assumptions:
  - Use exactly the stated case givens: Start with x = -2 and square.
- inputs:
  - description: Start with x = -2 and square.
- steps:
  - Item:
    - index: 1
    - expression: x=-2\implies x^2=4
    - reason: Compare the solution sets before claiming equivalence.
  - Item:
    - index: 2
    - expression: x^2=4\implies x\in\{-2,2\}
    - reason: The reverse equation has an additional candidate.
- result:
  - conclusion: x^2=4\implies x\in\{-2,2\}
- interpretation: The reverse equation has an additional candidate.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: x^2=4\implies x\in\{-2,2\}
- limits: Preserving truth in one direction does not automatically preserve the complete solution set.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All expressions must be defined.
  - Division preserves equivalence only when the divisor is nonzero.
  - Squaring can introduce candidates when reversed.

## Written exploration recipe

- component id: component:equality
- renderer id: equality-visual-model
- renderer version: 1
- model id: equality-visual-model
- model revision: 1
- expression id: ast:equality:expression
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
      - case-1: Undo an addition
      - case-2: Undo a nonzero multiplier
      - case-3: A zero multiplier
      - case-4: Squaring loses information
      - case-5: Exact and rounded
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
  - Preserving truth in one direction does not automatically preserve the complete solution set.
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

- Source ID: source:local-completion:equality. [Original offline authoring: Equality](). Locator: content/planning/local-math-completion.json · equality. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
