---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:equality:case-3", "id": "math:example:equality:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:equality", "example_id": "math:example:equality:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "384009e55192f0ea10978a008837cb764a117899c50da9d2d1d5a1a926dedf40"}, "purpose": "What does it mean to keep both sides of an equation equal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "384009e55192f0ea10978a008837cb764a117899c50da9d2d1d5a1a926dedf40", "status": "draft", "title": "A zero multiplier", "topics": ["mathematics", "mathematical-language", "equality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A zero multiplier

Parent card: math:concept:equality; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:equality; revision 0.1.0-draft. Setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line. Expression: $a=b\implies a+c=b+c$. Conditions required for a defined value (a case may test their violation): All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed. Scope: Preserving truth in one direction does not automatically preserve the complete solution set.

Case unit math:example:equality:case-3. Setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line. Inputs: {"description": "Solve 0x = 0."}. Result: {"conclusion": "x\\in\\mathbb R"}. Limits: Preserving truth in one direction does not automatically preserve the complete solution set.

## Complete worked case

- id: math:example:equality:case-3
- title: A zero multiplier
- role: original_guided_example
- question: A zero multiplier
- setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
- assumptions:
  - Use exactly the stated case givens: Solve 0x = 0.
- inputs:
  - description: Solve 0x = 0.
- steps:
  - Item:
    - index: 1
    - expression: 0x=0\quad\text{for every real }x
    - reason: Do not divide either side by zero.
  - Item:
    - index: 2
    - expression: x\in\mathbb R
    - reason: The equation does not select one unknown value.
- result:
  - conclusion: x\in\mathbb R
- interpretation: The equation does not select one unknown value.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: x\in\mathbb R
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
