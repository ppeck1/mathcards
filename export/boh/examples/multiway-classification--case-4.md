---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:multiway-classification:case-4", "id": "math:example:multiway-classification:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiway-classification", "example_id": "math:example:multiway-classification:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8734da5645451036bf7d1cffc867fceaabada5631d8966639043196a957dbe61"}, "purpose": "How do crossed category labels become cells and margins?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8734da5645451036bf7d1cffc867fceaabada5631d8966639043196a957dbe61", "status": "draft", "title": "Recover a missing cell from a margin", "topics": ["mathematics", "experimental-design", "multiway classification"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover a missing cell from a margin

Parent card: math:concept:multiway-classification; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:multiway-classification; revision 0.1.0-draft. Setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation. Expression: $n_{i+}=\sum_jn_{ij},\qquad n_{+j}=\sum_in_{ij},\qquad n=\sum_i\sum_jn_{ij}$. Conditions required for a defined value (a case may test their violation): Each observed unit occupies one mutually exclusive row-column cell. Counts are nonnegative integers; proportions use a positive grand or relevant conditional total. Expected-count multiplication in the final example additionally assumes an independence reference model. Scope: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.

Case unit math:example:multiway-classification:case-4. Setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation. Inputs: {"description": "Shelf A total is four; its class-1 and class-2 counts are two and one."}. Result: {"conclusion": "The missing cell count is one."}. Limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.

## Complete worked case

- id: math:example:multiway-classification:case-4
- title: Recover a missing cell from a margin
- role: original_guided_example
- question: Recover a missing cell from a margin
- setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
- assumptions:
  - Use exactly the stated case givens: Shelf A total is four; its class-1 and class-2 counts are two and one.
- inputs:
  - description: Shelf A total is four; its class-1 and class-2 counts are two and one.
- steps:
  - Item:
    - index: 1
    - expression: n_{A3}=n_{A+}-n_{A1}-n_{A2}
    - reason: Invert the row-sum equation.
  - Item:
    - index: 2
    - expression: n_{A3}=4-2-1=1
    - reason: Recover the remaining nonnegative integer cell.
- result:
  - conclusion: The missing cell count is one.
- interpretation: One compatible margin plus the other row cells determines this cell; margins alone generally leave many possible tables.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The missing cell count is one.
- limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Each observed unit occupies one mutually exclusive row-column cell.
  - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
  - Expected-count multiplication in the final example additionally assumes an independence reference model.

## Written exploration recipe

- component id: component:multiway-classification
- renderer id: multiway-classification-visual-model
- renderer version: 1
- model id: multiway-classification-visual-model
- model revision: 1
- expression id: ast:multiway-classification:expression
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
      - case-1: Read a row margin
      - case-2: Read a column margin
      - case-3: Keep a joint cell
      - case-4: Recover a missing cell from a margin
      - case-5: Add an independence reference model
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
  - Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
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

- Source ID: source:local-completion:multiway-classification. [Original offline authoring: Multiway classification](). Locator: content/planning/local-physical-preparation-completion.json · multiway-classification. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
