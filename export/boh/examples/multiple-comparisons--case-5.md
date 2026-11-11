---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:multiple-comparisons:case-5", "id": "math:example:multiple-comparisons:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiple-comparisons", "example_id": "math:example:multiple-comparisons:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b90cdc56d634fd4a4c6024849ad7265e8e9d9600c3e613888181413b5ce34d61"}, "purpose": "What changes when one study asks many questions?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b90cdc56d634fd4a4c6024849ad7265e8e9d9600c3e613888181413b5ce34d61", "status": "draft", "title": "Choose the family size from a threshold", "topics": ["mathematics", "experimental-design", "multiple comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Choose the family size from a threshold

Parent card: math:concept:multiple-comparisons; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:multiple-comparisons; revision 0.1.0-draft. Setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance. Expression: $P\!\left(\bigcup_{i=1}^{m}E_i\right)\leq\sum_{i=1}^{m}P(E_i)\leq\alpha,\qquad \alpha_i=\alpha/m$. Conditions required for a defined value (a case may test their violation): The family and decision rule are declared before the comparisons are selected. Each constituent test controls its own null rejection probability at its assigned allowance. Scope: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.

Case unit math:example:multiple-comparisons:case-5. Setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance. Inputs: {"description": "Equal allocation, total allowance 0.05, and a requirement that each allowance be at least 0.01."}. Result: {"conclusion": "At most five tests under this stated allocation requirement."}. Limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.

## Complete worked case

- id: math:example:multiple-comparisons:case-5
- title: Choose the family size from a threshold
- role: original_guided_example
- question: Choose the family size from a threshold
- setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
- assumptions:
  - Use exactly the stated case givens: Equal allocation, total allowance 0.05, and a requirement that each allowance be at least 0.01.
- inputs:
  - description: Equal allocation, total allowance 0.05, and a requirement that each allowance be at least 0.01.
- steps:
  - Item:
    - index: 1
    - expression: 0.05/m\geq0.01
    - reason: Express the desired minimum per-test allowance.
  - Item:
    - index: 2
    - expression: m\leq0.05/0.01=5
    - reason: Solve for the largest permitted integer family size.
- result:
  - conclusion: At most five tests under this stated allocation requirement.
- interpretation: This inverse calculation does not authorize dropping observed comparisons after looking at results; the inferential family remains prespecified.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: At most five tests under this stated allocation requirement.
- limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The family and decision rule are declared before the comparisons are selected.
  - Each constituent test controls its own null rejection probability at its assigned allowance.

## Written exploration recipe

- component id: component:multiple-comparisons
- renderer id: multiple-comparisons-visual-model
- renderer version: 1
- model id: multiple-comparisons-visual-model
- model revision: 1
- expression id: ast:multiple-comparisons:expression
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
      - case-1: Family of 1 comparisons
      - case-2: Family of 2 comparisons
      - case-3: Family of 5 comparisons
      - case-4: An unequal error allocation
      - case-5: Choose the family size from a threshold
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
  - This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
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

- Source ID: source:local-completion:multiple-comparisons. [Original offline authoring: Multiple comparisons](). Locator: content/planning/local-physical-completion.json · multiple-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
