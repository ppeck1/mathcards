---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:negative-numbers:case-1", "id": "math:example:negative-numbers:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:negative-numbers", "example_id": "math:example:negative-numbers:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "33cfb971e89f914e8ed1a378ad10cf50154ea58db60ca0ffc49edfd37b0d8282"}, "purpose": "How can a signed quantity record direction or a deficit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "33cfb971e89f914e8ed1a378ad10cf50154ea58db60ca0ffc49edfd37b0d8282", "status": "draft", "title": "A warming reading", "topics": ["mathematics", "number-theory", "negative numbers"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A warming reading

Parent card: math:concept:negative-numbers; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:negative-numbers; revision 0.1.0-draft. Setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle. Expression: $x+(-x)=0,\qquad(-a)(-b)=ab$. Conditions required for a defined value (a case may test their violation): Choose the reference zero, unit, and positive direction before interpreting a sign. All products follow ordinary real-number laws. A negative balance is a modeled deficit, not a negative number of physical objects present. Scope: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.

Case unit math:example:negative-numbers:case-1. Setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle. Inputs: {"description": "Temperature changes from -3 degrees by +5 degrees in the same scale."}. Result: {"conclusion": "\\text{final reading}=2"}. Limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.

## Complete worked case

- id: math:example:negative-numbers:case-1
- title: A warming reading
- role: original_guided_example
- question: A warming reading
- setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
- assumptions:
  - Use exactly the stated case givens: Temperature changes from -3 degrees by +5 degrees in the same scale.
- inputs:
  - description: Temperature changes from -3 degrees by +5 degrees in the same scale.
- steps:
  - Item:
    - index: 1
    - expression: -3+5=2
    - reason: Add the signed change.
  - Item:
    - index: 2
    - expression: \text{final reading}=2
    - reason: A positive change can cross the reference zero.
- result:
  - conclusion: \text{final reading}=2
- interpretation: A positive change can cross the reference zero.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{final reading}=2
- limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Choose the reference zero, unit, and positive direction before interpreting a sign.
  - All products follow ordinary real-number laws.
  - A negative balance is a modeled deficit, not a negative number of physical objects present.

## Written exploration recipe

- component id: component:negative-numbers
- renderer id: negative-numbers-visual-model
- renderer version: 1
- model id: negative-numbers-visual-model
- model revision: 1
- expression id: ast:negative-numbers:expression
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
      - case-1: A warming reading
      - case-2: A ledger deficit
      - case-3: Directed motion
      - case-4: Repeated negative change
      - case-5: Why two negatives give a positive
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
  - The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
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

- Source ID: source:local-completion:negative-numbers. [Original offline authoring: Negative numbers](). Locator: content/planning/local-math-preparation-completion.json · negative-numbers. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
