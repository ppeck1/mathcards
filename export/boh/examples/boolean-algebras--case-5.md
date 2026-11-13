---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:boolean-algebras:case-5", "id": "math:example:boolean-algebras:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:boolean-algebras", "example_id": "math:example:boolean-algebras:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a472434953ed483bf2f746ac59e9c753725a82f613f55b9b406856dcb8efc8e0"}, "purpose": "When do combination, common part, and complement form one complete system?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a472434953ed483bf2f746ac59e9c753725a82f613f55b9b406856dcb8efc8e0", "status": "draft", "title": "A distributive lattice that is not Boolean", "topics": ["mathematics", "logic", "boolean algebras"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A distributive lattice that is not Boolean

Parent card: math:concept:boolean-algebras; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:boolean-algebras; revision 0.1.0-draft. Setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu. Expression: $a\wedge\neg a=0,\qquad a\vee\neg a=1$. Conditions required for a defined value (a case may test their violation): The universe used for complement remains fixed. The lattice is bounded and distributive. Every element must have a complement, not merely be disjoint from some element. Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities. Scope: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.

Case unit math:example:boolean-algebras:case-5. Setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu. Inputs: {"description": "Use the three-element chain 0 < a < 1."}. Result: {"conclusion": "a\\vee x\\ne1\\text{ for its only disjoint candidate}"}. Limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.

## Complete worked case

- id: math:example:boolean-algebras:case-5
- title: A distributive lattice that is not Boolean
- role: original_guided_example
- question: A distributive lattice that is not Boolean
- setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
- assumptions:
  - Use exactly the stated case givens: Use the three-element chain 0 < a < 1.
- inputs:
  - description: Use the three-element chain 0 < a < 1.
- steps:
  - Item:
    - index: 1
    - expression: a\wedge x=0\implies x=0,\quad a\vee0=a
    - reason: Check the three possible chain elements.
  - Item:
    - index: 2
    - expression: a\vee x\ne1\text{ for its only disjoint candidate}
    - reason: The middle element has no complement, so the chain is not Boolean.
- result:
  - conclusion: a\vee x\ne1\text{ for its only disjoint candidate}
- interpretation: The middle element has no complement, so the chain is not Boolean.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: a\vee x\ne1\text{ for its only disjoint candidate}
- limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The universe used for complement remains fixed.
  - The lattice is bounded and distributive.
  - Every element must have a complement, not merely be disjoint from some element.
  - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.

## Written exploration recipe

- component id: component:boolean-algebras
- renderer id: boolean-algebras-visual-model
- renderer version: 1
- model id: boolean-algebras-visual-model
- model revision: 1
- expression id: ast:boolean-algebras:expression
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
      - case-1: Require both feature lists
      - case-2: Allow either feature list
      - case-3: Complement one option
      - case-4: A De Morgan calculation
      - case-5: A distributive lattice that is not Boolean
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
  - A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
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

- Source ID: source:local-completion:boolean-algebras. [Original offline authoring: Boolean algebras](). Locator: content/planning/local-math-preparation-completion.json · boolean-algebras. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
