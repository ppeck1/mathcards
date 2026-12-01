---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:powers-and-subscripts:case-3", "id": "math:example:powers-and-subscripts:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:powers-and-subscripts", "example_id": "math:example:powers-and-subscripts:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7e6bfee7ea81479db628282266b1f4833e54ddbf4b0522828d033a7763511b69"}, "purpose": "Which raised numbers multiply a value, and which lowered numbers label it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7e6bfee7ea81479db628282266b1f4833e54ddbf4b0522828d033a7763511b69", "status": "draft", "title": "Both marks together", "topics": ["mathematics", "mathematical-language", "powers and subscripts"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Both marks together

Parent card: math:concept:powers-and-subscripts; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:powers-and-subscripts; revision 0.1.0-draft. Setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected. Expression: $b^3=b\cdot b\cdot b,\qquad a_i=\text{reading at index }i$. Conditions required for a defined value (a case may test their violation): The reading list explicitly starts at index one. Position labels zero and one denote specified time roles rather than powers. A negative power requires b not equal to zero. A subscript has only its locally declared meaning. Scope: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.

Case unit math:example:powers-and-subscripts:case-3. Setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected. Inputs: {"description": "Use the same reading list and compute the square of its second entry."}. Result: {"conclusion": "(a_2)^2=25"}. Limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.

## Complete worked case

- id: math:example:powers-and-subscripts:case-3
- title: Both marks together
- role: original_guided_example
- question: Both marks together
- setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
- assumptions:
  - Use exactly the stated case givens: Use the same reading list and compute the square of its second entry.
- inputs:
  - description: Use the same reading list and compute the square of its second entry.
- steps:
  - Item:
    - index: 1
    - expression: (a_2)^2=5\cdot5
    - reason: Perform selection before exponentiation.
  - Item:
    - index: 2
    - expression: (a_2)^2=25
    - reason: The subscript selects; the exponent operates on the selected value.
- result:
  - conclusion: (a_2)^2=25
- interpretation: The subscript selects; the exponent operates on the selected value.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: (a_2)^2=25
- limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The reading list explicitly starts at index one.
  - Position labels zero and one denote specified time roles rather than powers.
  - A negative power requires b not equal to zero.
  - A subscript has only its locally declared meaning.

## Written exploration recipe

- component id: component:powers-and-subscripts
- renderer id: powers-and-subscripts-visual-model
- renderer version: 1
- model id: powers-and-subscripts-visual-model
- model revision: 1
- expression id: ast:powers-and-subscripts:expression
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
      - case-1: A positive exponent
      - case-2: An index selects
      - case-3: Both marks together
      - case-4: Role labels
      - case-5: A negative power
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
  - Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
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

- Source ID: source:local-completion:powers-and-subscripts. [Original offline authoring: Powers and subscripts](). Locator: content/planning/local-math-preparation-completion.json · powers-and-subscripts. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
