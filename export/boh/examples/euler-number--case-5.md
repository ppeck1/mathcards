---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:euler-number:case-5", "id": "math:example:euler-number:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:euler-number", "example_id": "math:example:euler-number:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ee05bd2855cea8330c0280929cb6d9aa7ee0787ba2057618867b8115bc470ad1"}, "purpose": "What value appears as compounding is divided into finer and finer intervals?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ee05bd2855cea8330c0280929cb6d9aa7ee0787ba2057618867b8115bc470ad1", "status": "draft", "title": "A different starting amount", "topics": ["mathematics", "number-theory", "euler number"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A different starting amount

Parent card: math:concept:euler-number; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:euler-number; revision 0.1.0-draft. Setting: A savings model starts with one unit and a nominal annual rate of one. Increasing the number of equal compounding periods makes a sequence of end-of-year balances. Expression: $e=\lim_{n\to\infty}(1+1/n)^n\approx2.718281828$. Conditions required for a defined value (a case may test their violation): This is an idealized constant-rate model with no fees or withdrawals. n is a positive integer in the compounding sequence. Displayed decimal values are approximations when the expansion is truncated. Scope: The examples calculate selected terms; they do not prove convergence, irrationality, or transcendence of e.

Case unit math:example:euler-number:case-5. Setting: A savings model starts with one unit and a nominal annual rate of one. Increasing the number of equal compounding periods makes a sequence of end-of-year balances. Inputs: {"description": "Start with 3 units and compound continuously for one year at a nominal annual rate of 1."}. Result: {"conclusion": "B\\approx8.154845485"}. Limits: The examples calculate selected terms; they do not prove convergence, irrationality, or transcendence of e.

## Complete worked case

- id: math:example:euler-number:case-5
- title: A different starting amount
- role: original_guided_example
- question: A different starting amount
- setting: A savings model starts with one unit and a nominal annual rate of one. Increasing the number of equal compounding periods makes a sequence of end-of-year balances.
- assumptions:
  - Use exactly the stated case givens: Start with 3 units and compound continuously for one year at a nominal annual rate of 1.
- inputs:
  - description: Start with 3 units and compound continuously for one year at a nominal annual rate of 1.
- steps:
  - Item:
    - index: 1
    - expression: B=3\lim_{n\to\infty}(1+1/n)^n=3e
    - reason: Multiply the unit-balance limit by the initial amount.
  - Item:
    - index: 2
    - expression: B\approx8.154845485
    - reason: The initial amount scales the limiting balance.
- result:
  - conclusion: B\approx8.154845485
- interpretation: The initial amount scales the limiting balance.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: B\approx8.154845485
- limits: The examples calculate selected terms; they do not prove convergence, irrationality, or transcendence of e.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - This is an idealized constant-rate model with no fees or withdrawals.
  - n is a positive integer in the compounding sequence.
  - Displayed decimal values are approximations when the expansion is truncated.

## Written exploration recipe

- component id: component:euler-number
- renderer id: euler-number-visual-model
- renderer version: 1
- model id: euler-number-visual-model
- model revision: 1
- expression id: ast:euler-number:expression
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
      - case-1: One annual period
      - case-2: Two equal periods
      - case-3: Four equal periods
      - case-4: Ten equal periods
      - case-5: A different starting amount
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
  - The examples calculate selected terms; they do not prove convergence, irrationality, or transcendence of e.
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

- Source ID: source:local-completion:euler-number. [Original offline authoring: Euler number](). Locator: content/planning/local-math-completion.json · euler-number. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
