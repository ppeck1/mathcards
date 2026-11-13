---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:partial-correlation:case-2", "id": "math:example:partial-correlation:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:partial-correlation", "example_id": "math:example:partial-correlation:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5703751f0d08e2b5c47f7e5f52ff5ff1da7ee3bcef566c29f101601132554537"}, "purpose": "What association remains after linearly removing a third variable?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5703751f0d08e2b5c47f7e5f52ff5ff1da7ee3bcef566c29f101601132554537", "status": "draft", "title": "Raw correlation -0.125", "topics": ["mathematics", "experimental-design", "partial correlation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Raw correlation -0.125

Parent card: math:concept:partial-correlation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:partial-correlation; revision 0.1.0-draft. Setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z. Expression: $r_{XY\cdot Z}=\frac{r_{XY}-r_{XZ}r_{YZ}}{\sqrt{(1-r_{XZ}^{2})(1-r_{YZ}^{2})}}$. Conditions required for a defined value (a case may test their violation): All coefficients must belong to a valid joint correlation matrix. The two residual variances must be positive; correlations with Z cannot have magnitude one. Finite nonzero variances and linear least-squares projections are assumed. Scope: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.

Case unit math:example:partial-correlation:case-2. Setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z. Inputs: {"description": "Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=-0.125; endpoints allow a singular correlation matrix."}. Result: {"conclusion": "Partial correlation -0.5."}. Limits: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.

## Complete worked case

- id: math:example:partial-correlation:case-2
- title: Raw correlation -0.125
- role: original_guided_example
- question: Raw correlation -0.125
- setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z.
- assumptions:
  - Use exactly the stated case givens: Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=-0.125; endpoints allow a singular correlation matrix.
- inputs:
  - description: Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=-0.125; endpoints allow a singular correlation matrix.
- steps:
  - Item:
    - index: 1
    - expression: r_{XY}-r_{XZ}r_{YZ}=-0.125-0.25=-0.375
    - reason: Remove the component carried by the two linear associations with Z.
  - Item:
    - index: 2
    - expression: r_{XY\cdot Z}=-0.375/0.75=-0.5
    - reason: Normalize by the residual standard deviations; √[(1−0.25)(1−0.25)]=0.75.
- result:
  - conclusion: Partial correlation -0.5.
- interpretation: These values are correlation coefficients in a valid constructed family. Removing a linear association with Z does not prove that Z explains a causal mechanism.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Partial correlation -0.5.
- limits: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All coefficients must belong to a valid joint correlation matrix.
  - The two residual variances must be positive; correlations with Z cannot have magnitude one.
  - Finite nonzero variances and linear least-squares projections are assumed.

## Written exploration recipe

- component id: component:partial-correlation
- renderer id: partial-correlation-visual-model
- renderer version: 1
- model id: partial-correlation-visual-model
- model revision: 1
- expression id: ast:partial-correlation:expression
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
      - case-1: Raw correlation -0.5
      - case-2: Raw correlation -0.125
      - case-3: Raw correlation 0.25
      - case-4: Recover the raw correlation
      - case-5: A perfect control relationship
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
  - Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.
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

- Source ID: source:local-completion:partial-correlation. [Original offline authoring: Partial correlation](). Locator: content/planning/local-physical-completion.json · partial-correlation. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
