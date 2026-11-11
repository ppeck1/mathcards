---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:proof-completion-notation:case-5", "id": "math:example:proof-completion-notation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:proof-completion-notation", "example_id": "math:example:proof-completion-notation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "dac69fd7fa546a3e9ed7b6e77a4a5d003978175d550ccea100ef740f77bdd350"}, "purpose": "What does the box at the end of a proof certify?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "dac69fd7fa546a3e9ed7b6e77a4a5d003978175d550ccea100ef740f77bdd350", "status": "draft", "title": "A box cannot fix division by zero", "topics": ["mathematics", "mathematical-language", "proof completion notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A box cannot fix division by zero

Parent card: math:concept:proof-completion-notation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:proof-completion-notation; revision 0.1.0-draft. Setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved. Expression: $n=2k\implies n^2=4k^2=2(2k^2).\quad\square$. Conditions required for a defined value (a case may test their violation): A proof must state the domain and assumptions it uses. A final symbol cannot make an invalid inference valid. This box denotes proof completion rather than an unrelated square-shaped symbol. Scope: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.

Case unit math:example:proof-completion-notation:case-5. Setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved. Inputs: {"description": "An attempted proof cancels x in x squared = x at x = 0."}. Result: {"conclusion": "\\text{cancellation is invalid when }x=0"}. Limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.

## Complete worked case

- id: math:example:proof-completion-notation:case-5
- title: A box cannot fix division by zero
- role: original_guided_example
- question: A box cannot fix division by zero
- setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
- assumptions:
  - Use exactly the stated case givens: An attempted proof cancels x in x squared = x at x = 0.
- inputs:
  - description: An attempted proof cancels x in x squared = x at x = 0.
- steps:
  - Item:
    - index: 1
    - expression: x=0\implies x^2=x,\quad x\ne1
    - reason: Check the nonzero condition required for cancellation.
  - Item:
    - index: 2
    - expression: \text{cancellation is invalid when }x=0
    - reason: Writing a completion mark after x = 1 would not repair the excluded case.
- result:
  - conclusion: \text{cancellation is invalid when }x=0
- interpretation: Writing a completion mark after x = 1 would not repair the excluded case.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{cancellation is invalid when }x=0
- limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A proof must state the domain and assumptions it uses.
  - A final symbol cannot make an invalid inference valid.
  - This box denotes proof completion rather than an unrelated square-shaped symbol.

## Written exploration recipe

- component id: component:proof-completion-notation
- renderer id: proof-completion-notation-visual-model
- renderer version: 1
- model id: proof-completion-notation-visual-model
- model revision: 1
- expression id: ast:proof-completion-notation:expression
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
      - case-1: A sum of even integers
      - case-2: The square of an odd integer
      - case-3: A nonnegative square
      - case-4: A verified identity
      - case-5: A box cannot fix division by zero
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
  - The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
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

- Source ID: source:local-completion:proof-completion-notation. [Original offline authoring: Proof-completion notation](). Locator: content/planning/local-math-completion.json · proof-completion-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
