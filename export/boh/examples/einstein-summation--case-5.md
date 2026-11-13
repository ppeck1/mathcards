---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:einstein-summation:case-5", "id": "math:example:einstein-summation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:einstein-summation", "example_id": "math:example:einstein-summation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1ce001dfe2db0147bded77e49949921d67055ad1bd6546ffacb1bd87d70018a4"}, "purpose": "When does a repeated index silently tell me to add?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1ce001dfe2db0147bded77e49949921d67055ad1bd6546ffacb1bd87d70018a4", "status": "draft", "title": "An invalid shorthand", "topics": ["mathematics", "mathematical-language", "einstein summation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An invalid shorthand

Parent card: math:concept:einstein-summation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:einstein-summation; revision 0.1.0-draft. Setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute. Expression: $a_i b_i=\sum_{i=1}^{2}a_i b_i=a_1b_1+a_2b_2$. Conditions required for a defined value (a case may test their violation): All repeated indices range over 1 and 2 in these examples. A dummy index occurs exactly twice per term in this convention. Free indices must match on both sides of a component equation. This simplified Euclidean convention does not replace upper/lower-index tensor rules. Scope: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.

Case unit math:example:einstein-summation:case-5. Setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute. Inputs: {"description": "A term writes a_i b_i c_i under the exactly-twice rule."}. Result: {"conclusion": "\\sum_{i=1}^{2}a_ib_ic_i\\text{ must be written explicitly}"}. Limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.

## Complete worked case

- id: math:example:einstein-summation:case-5
- title: An invalid shorthand
- role: original_guided_example
- question: An invalid shorthand
- setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
- assumptions:
  - Use exactly the stated case givens: A term writes a_i b_i c_i under the exactly-twice rule.
- inputs:
  - description: A term writes a_i b_i c_i under the exactly-twice rule.
- steps:
  - Item:
    - index: 1
    - expression: i\text{ occurs three times in }a_ib_ic_i
    - reason: Count the occurrences before applying the convention.
  - Item:
    - index: 2
    - expression: \sum_{i=1}^{2}a_ib_ic_i\text{ must be written explicitly}
    - reason: The explicit sum is unambiguous; the attempted implicit shorthand breaks the declared grammar.
- result:
  - conclusion: \sum_{i=1}^{2}a_ib_ic_i\text{ must be written explicitly}
- interpretation: The explicit sum is unambiguous; the attempted implicit shorthand breaks the declared grammar.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \sum_{i=1}^{2}a_ib_ic_i\text{ must be written explicitly}
- limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All repeated indices range over 1 and 2 in these examples.
  - A dummy index occurs exactly twice per term in this convention.
  - Free indices must match on both sides of a component equation.
  - This simplified Euclidean convention does not replace upper/lower-index tensor rules.

## Written exploration recipe

- component id: component:einstein-summation
- renderer id: einstein-summation-visual-model
- renderer version: 1
- model id: einstein-summation-visual-model
- model revision: 1
- expression id: ast:einstein-summation:expression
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
      - case-1: A two-axis weighted total
      - case-2: A matrix acting on a vector
      - case-3: Rename a dummy
      - case-4: Two free indices
      - case-5: An invalid shorthand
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
  - No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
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

- Source ID: source:local-completion:einstein-summation. [Original offline authoring: Einstein summation](). Locator: content/planning/local-math-completion.json · einstein-summation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
