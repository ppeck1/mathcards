---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:symbol-history:case-4", "id": "math:example:symbol-history:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:symbol-history", "example_id": "math:example:symbol-history:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3f003235272a81478847d823249384d5d3d16ccbfec0a5bbeb2c7976cfbe3257"}, "purpose": "Why must a reader ask what a mark means in this particular expression?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3f003235272a81478847d823249384d5d3d16ccbfec0a5bbeb2c7976cfbe3257", "status": "draft", "title": "A bar in a probability", "topics": ["mathematics", "mathematical-language", "symbol history"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A bar in a probability

Parent card: math:concept:symbol-history; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:symbol-history; revision 0.1.0-draft. Setting: A learner annotates two pages from different subjects. Before calculating, they replace each ambiguous mark with the meaning declared by its surrounding expression. Expression: $3\times 4=12,\qquad x+4=12$. Conditions required for a defined value (a case may test their violation): Read the local definition and operand types before applying a rule. A visual resemblance is not evidence of a shared mathematical meaning. Chronology and attribution require separate source review. Scope: These contextual examples do not establish a historical origin, a first use, or a complete history of any notation.

Case unit math:example:symbol-history:case-4. Setting: A learner annotates two pages from different subjects. Before calculating, they replace each ambiguous mark with the meaning declared by its surrounding expression. Inputs: {"description": "Among 10 rainy days, 7 had umbrellas; condition on a rainy day."}. Result: {"conclusion": "P(\\text{umbrella}\\mid\\text{rain})=0.7"}. Limits: These contextual examples do not establish a historical origin, a first use, or a complete history of any notation.

## Complete worked case

- id: math:example:symbol-history:case-4
- title: A bar in a probability
- role: original_guided_example
- question: A bar in a probability
- setting: A learner annotates two pages from different subjects. Before calculating, they replace each ambiguous mark with the meaning declared by its surrounding expression.
- assumptions:
  - Use exactly the stated case givens: Among 10 rainy days, 7 had umbrellas; condition on a rainy day.
- inputs:
  - description: Among 10 rainy days, 7 had umbrellas; condition on a rainy day.
- steps:
  - Item:
    - index: 1
    - expression: P(\text{umbrella}\mid\text{rain})=7/10
    - reason: Restrict the count to the stated group.
  - Item:
    - index: 2
    - expression: P(\text{umbrella}\mid\text{rain})=0.7
    - reason: Here the bar identifies the conditioning event.
- result:
  - conclusion: P(\text{umbrella}\mid\text{rain})=0.7
- interpretation: Here the bar identifies the conditioning event.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: P(\text{umbrella}\mid\text{rain})=0.7
- limits: These contextual examples do not establish a historical origin, a first use, or a complete history of any notation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Read the local definition and operand types before applying a rule.
  - A visual resemblance is not evidence of a shared mathematical meaning.
  - Chronology and attribution require separate source review.

## Written exploration recipe

- component id: component:symbol-history
- renderer id: symbol-history-visual-model
- renderer version: 1
- model id: symbol-history-visual-model
- model revision: 1
- expression id: ast:symbol-history:expression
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
      - case-1: A cross and a letter
      - case-2: Bars around a number
      - case-3: A bar between integers
      - case-4: A bar in a probability
      - case-5: Equality and approximation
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
  - These contextual examples do not establish a historical origin, a first use, or a complete history of any notation.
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

- Source ID: source:local-completion:symbol-history. [Original offline authoring: Symbol history](). Locator: content/planning/local-math-completion.json · symbol-history. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
