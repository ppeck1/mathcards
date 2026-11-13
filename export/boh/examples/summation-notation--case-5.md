---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:summation-notation:case-5", "id": "math:example:summation-notation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:summation-notation", "example_id": "math:example:summation-notation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "749f795d4b1fda30798f1294d66e8c312ca48efd2c51becd3683f1547cea9e5c"}, "purpose": "How does a compact sum specify every term that must be added?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "749f795d4b1fda30798f1294d66e8c312ca48efd2c51becd3683f1547cea9e5c", "status": "draft", "title": "No selected terms", "topics": ["mathematics", "mathematical-language", "summation notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# No selected terms

Parent card: math:concept:summation-notation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:summation-notation; revision 0.1.0-draft. Setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day. Expression: $\sum_{k=1}^{n}a_k=a_1+a_2+\cdots+a_n$. Conditions required for a defined value (a case may test their violation): Bounds are integers and finite in these examples. An indexed term must be defined at every included index. An empty finite sum is defined as zero. Scope: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.

Case unit math:example:summation-notation:case-5. Setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day. Inputs: {"description": "The integer range from 3 through 2 is empty."}. Result: {"conclusion": "\\sum_{k=3}^{2}a_k=0"}. Limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.

## Complete worked case

- id: math:example:summation-notation:case-5
- title: No selected terms
- role: original_guided_example
- question: No selected terms
- setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
- assumptions:
  - Use exactly the stated case givens: The integer range from 3 through 2 is empty.
- inputs:
  - description: The integer range from 3 through 2 is empty.
- steps:
  - Item:
    - index: 1
    - expression: \{k\in\mathbb Z:3\le k\le2\}=\varnothing
    - reason: Check that no integer satisfies the bounds.
  - Item:
    - index: 2
    - expression: \sum_{k=3}^{2}a_k=0
    - reason: Zero is the additive identity and the standard empty-sum value.
- result:
  - conclusion: \sum_{k=3}^{2}a_k=0
- interpretation: Zero is the additive identity and the standard empty-sum value.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \sum_{k=3}^{2}a_k=0
- limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Bounds are integers and finite in these examples.
  - An indexed term must be defined at every included index.
  - An empty finite sum is defined as zero.

## Written exploration recipe

- component id: component:summation-notation
- renderer id: summation-notation-visual-model
- renderer version: 1
- model id: summation-notation-visual-model
- model revision: 1
- expression id: ast:summation-notation:expression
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
      - case-1: Daily totals
      - case-2: Squares of indices
      - case-3: A shifted range
      - case-4: A repeated constant
      - case-5: No selected terms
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
  - An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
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

- Source ID: source:local-completion:summation-notation. [Original offline authoring: Summation notation](). Locator: content/planning/local-math-completion.json · summation-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
