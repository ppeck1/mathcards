---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:variables:case-4", "id": "math:example:variables:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:variables", "example_id": "math:example:variables:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "01cf951e0a53034aebd84c170f956249119d035f34bf8a8196de0538c5d7119d"}, "purpose": "What changes when a letter stands for a quantity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "01cf951e0a53034aebd84c170f956249119d035f34bf8a8196de0538c5d7119d", "status": "draft", "title": "Reject a fractional count", "topics": ["mathematics", "mathematical-language", "variables"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Reject a fractional count

Parent card: math:concept:variables; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:variables; revision 0.1.0-draft. Setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given. Expression: $C=3+2n$. Conditions required for a defined value (a case may test their violation): The cup count is a nonnegative integer. The cost rule is an assumed model for this example. A bound index has no free value outside its binding expression. Scope: An algebraic answer must still satisfy the stated domain and assumptions of the model.

Case unit math:example:variables:case-4. Setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given. Inputs: {"description": "A café charges 3 for setup and 2 per cup. Can an order of whole cups cost exactly 10?"}. Result: {"conclusion": "3.5\\notin\\{0,1,2,\\ldots\\}"}. Limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.

## Complete worked case

- id: math:example:variables:case-4
- title: Reject a fractional count
- role: original_guided_example
- question: Reject a fractional count
- setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
- assumptions:
  - Use exactly the stated case givens: A café charges 3 for setup and 2 per cup. Can an order of whole cups cost exactly 10?
- inputs:
  - description: A café charges 3 for setup and 2 per cup. Can an order of whole cups cost exactly 10?
- steps:
  - Item:
    - index: 1
    - expression: 10=3+2n\implies n=3.5
    - reason: Check the candidate against the domain.
  - Item:
    - index: 2
    - expression: 3.5\notin\{0,1,2,\ldots\}
    - reason: The algebraic solution falls outside the declared input domain.
- result:
  - conclusion: 3.5\notin\{0,1,2,\ldots\}
- interpretation: The algebraic solution falls outside the declared input domain.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 3.5\notin\{0,1,2,\ldots\}
- limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The cup count is a nonnegative integer.
  - The cost rule is an assumed model for this example.
  - A bound index has no free value outside its binding expression.

## Written exploration recipe

- component id: component:variables
- renderer id: variables-visual-model
- renderer version: 1
- model id: variables-visual-model
- model revision: 1
- expression id: ast:variables:expression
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
      - case-1: Four cups
      - case-2: A fixed budget
      - case-3: Two permitted inputs
      - case-4: Reject a fractional count
      - case-5: A locally bound name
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
  - An algebraic answer must still satisfy the stated domain and assumptions of the model.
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

- Source ID: source:local-completion:variables. [Original offline authoring: Variables](). Locator: content/planning/local-math-completion.json · variables. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
