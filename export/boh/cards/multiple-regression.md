---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:multiple-regression", "id": "math:concept:multiple-regression", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiple-regression", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f5586fdab3e7c12d642ab7f83ef91619259e305ddaf88cb570700e38164711b7"}, "purpose": "How do two measured inputs contribute to one prediction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f5586fdab3e7c12d642ab7f83ef91619259e305ddaf88cb570700e38164711b7", "status": "draft", "title": "Multiple regression", "topics": ["mathematics", "experimental-design", "multiple regression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Multiple regression

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:multiple-regression; revision 0.1.0-draft. Setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time. Expression: $\hat y=b_0+b_1x_1+b_2x_2$. Conditions required for a defined value (a case may test their violation): Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference. Scope: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.

## Schema Version

0.1.0

## Id

math:concept:multiple-regression

## Slug

multiple-regression

## Type

concept

## Title

Multiple regression

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- multiple regression

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

How do two measured inputs contribute to one prediction?

## Meaning

Multiple linear regression describes an outcome using several predictors together. Each coefficient measures the model’s change for one predictor while the other predictors are held fixed; fitting and validating such coefficients requires more than plugging numbers into an equation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:matrix-regression
  - math:concept:linear-regression
- depth:
  []

## Definition

- setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
- formal latex: \hat y=b_0+b_1x_1+b_2x_2
- signature:
  - \hat y: model prediction
  - b 0: intercept
  - b 1,b 2: coefficients in outcome units per predictor unit
  - x 1,x 2: two predictor values
- conditions:
  - Coefficients are assigned only to illustrate the additive model.
  - The input range and outcome units are declared.
  - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
- domain notes: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:multiple-regression

## Grammar

- pronunciation: Multiple regression
- expression latex: \hat y=b_0+b_1x_1+b_2x_2
- formation rule: Multiple linear regression describes an outcome using several predictors together. Each coefficient measures the model’s change for one predictor while the other predictors are held fixed; fitting and validating such coefficients requires more than plugging numbers into an equation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \hat y
    - role: model prediction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b_0
    - role: intercept
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b_1,b_2
    - role: coefficients in outcome units per predictor unit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_1,x_2
    - role: two predictor values
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:multiple-regression:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \hat y=b_0+b_1x_1+b_2x_2
      - scope ref: scope:multiple-regression
  - scopes:
    - Item:
      - id: scope:multiple-regression
      - kind: guidedConcept
      - domain condition: Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: Assign each measured input its own model coordinate.
  - status: author-derived guided explanation; review pending
  - conditions: Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
  - derivation: (x_1,x_2)
- Item:
  - claim: Scale each coordinate using its associated coefficient.
  - status: author-derived guided explanation; review pending
  - conditions: Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
  - derivation: b_1x_1+b_2x_2
- Item:
  - claim: The prediction combines the baseline with both contributions.
  - status: author-derived guided explanation; review pending
  - conditions: Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
  - derivation: \hat y=b_0+b_1x_1+b_2x_2

## Examples

- Item:
  - id: math:example:multiple-regression:case-1
  - title: Inputs (0, 0)
  - role: original_guided_example
  - question: Inputs (0, 0)
  - setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
  - assumptions:
    - Use exactly the stated case givens: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=0.
  - inputs:
    - description: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=0.
  - steps:
    - Item:
      - index: 1
      - expression: 2x_1+3x_2=2(0)+3(0)=0
      - reason: Compute each input contribution while retaining its own coefficient.
    - Item:
      - index: 2
      - expression: \hat y=5+0=5
      - reason: Add the intercept once.
  - result:
    - conclusion: Predicted duration 5 minutes.
  - interpretation: One extra panel changes this model prediction by 2 minutes when joint count stays fixed. Coefficients here are assigned illustrations, not estimated causal effects.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Predicted duration 5 minutes.
  - limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Coefficients are assigned only to illustrate the additive model.
    - The input range and outcome units are declared.
    - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
- Item:
  - id: math:example:multiple-regression:case-2
  - title: Inputs (1, 0)
  - role: original_guided_example
  - question: Inputs (1, 0)
  - setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
  - assumptions:
    - Use exactly the stated case givens: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=1, x₂=0.
  - inputs:
    - description: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=1, x₂=0.
  - steps:
    - Item:
      - index: 1
      - expression: 2x_1+3x_2=2(1)+3(0)=2
      - reason: Compute each input contribution while retaining its own coefficient.
    - Item:
      - index: 2
      - expression: \hat y=5+2=7
      - reason: Add the intercept once.
  - result:
    - conclusion: Predicted duration 7 minutes.
  - interpretation: One extra panel changes this model prediction by 2 minutes when joint count stays fixed. Coefficients here are assigned illustrations, not estimated causal effects.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Predicted duration 7 minutes.
  - limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Coefficients are assigned only to illustrate the additive model.
    - The input range and outcome units are declared.
    - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
- Item:
  - id: math:example:multiple-regression:case-3
  - title: Inputs (0, 1)
  - role: original_guided_example
  - question: Inputs (0, 1)
  - setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
  - assumptions:
    - Use exactly the stated case givens: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=1.
  - inputs:
    - description: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=1.
  - steps:
    - Item:
      - index: 1
      - expression: 2x_1+3x_2=2(0)+3(1)=3
      - reason: Compute each input contribution while retaining its own coefficient.
    - Item:
      - index: 2
      - expression: \hat y=5+3=8
      - reason: Add the intercept once.
  - result:
    - conclusion: Predicted duration 8 minutes.
  - interpretation: One extra panel changes this model prediction by 2 minutes when joint count stays fixed. Coefficients here are assigned illustrations, not estimated causal effects.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Predicted duration 8 minutes.
  - limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Coefficients are assigned only to illustrate the additive model.
    - The input range and outcome units are declared.
    - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
- Item:
  - id: math:example:multiple-regression:case-4
  - title: Infer an input from a target prediction
  - role: original_guided_example
  - question: Infer an input from a target prediction
  - setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
  - assumptions:
    - Use exactly the stated case givens: Assigned model ŷ=5+2x₁+3x₂; hold x₂=1 and target ŷ=12.
  - inputs:
    - description: Assigned model ŷ=5+2x₁+3x₂; hold x₂=1 and target ŷ=12.
  - steps:
    - Item:
      - index: 1
      - expression: 12=5+2x_1+3(1)
      - reason: Substitute the fixed predictor and target.
    - Item:
      - index: 2
      - expression: x_1=(12-5-3)/2=2
      - reason: Solve the remaining one-variable linear equation.
  - result:
    - conclusion: The target requires x₁=2 in the assigned model.
  - interpretation: This inverse model calculation is not evidence that setting the input will causally produce the predicted outcome.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The target requires x₁=2 in the assigned model.
  - limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Coefficients are assigned only to illustrate the additive model.
    - The input range and outcome units are declared.
    - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.
- Item:
  - id: math:example:multiple-regression:case-5
  - title: A coefficient cannot be separated
  - role: original_guided_example
  - question: A coefficient cannot be separated
  - setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
  - assumptions:
    - Use exactly the stated case givens: A proposed fitted model includes an intercept plus x₂=2x₁ for every observed row.
  - inputs:
    - description: A proposed fitted model includes an intercept plus x₂=2x₁ for every observed row.
  - steps:
    - Item:
      - index: 1
      - expression: b_1x_1+b_2x_2=(b_1+2b_2)x_1
      - reason: Substitute the exact dependence between predictors.
    - Item:
      - index: 2
      - expression: (b_1,b_2)=(2,3)\ \text{or}\ (4,2)\ \Rightarrow\ b_1+2b_2=8
      - reason: Exhibit two different coefficient pairs with identical predictions on this design.
  - result:
    - conclusion: Separate b₁ and b₂ are not identifiable from these rows.
  - interpretation: The full-rank assumption matters even if predictions along the observed line are uniquely specified.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Separate b₁ and b₂ are not identifiable from these rows.
  - limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Coefficients are assigned only to illustrate the additive model.
    - The input range and outcome units are declared.
    - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.

## Glossary

- Item:
  - id: local-multiple-regression-predictor
  - title: Predictor
  - definition: A model input used to explain or predict an outcome.
  - example: Panel count is one input to an assembly-duration model.
  - symbols:
    []
- Item:
  - id: local-multiple-regression-partial-slope
  - title: Partial slope
  - definition: The linear model change for one predictor with the others held fixed.
  - example: At fixed joint count, one panel adds 2 modeled minutes.
  - symbols:
    []
- Item:
  - id: local-multiple-regression-design-rank
  - title: Design rank
  - definition: The number of independent predictor columns available to identify coefficients.
  - example: A predictor exactly twice another cannot identify their two separate unrestricted slopes.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:matrix-regression
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:linear-regression
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:multiple-regression
- renderer id: multiple-regression-visual-model
- renderer version: 1
- model id: multiple-regression-visual-model
- model revision: 1
- expression id: ast:multiple-regression:expression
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
      - case-1: Inputs (0, 0)
      - case-2: Inputs (1, 0)
      - case-3: Inputs (0, 1)
      - case-4: Infer an input from a target prediction
      - case-5: A coefficient cannot be separated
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
  - This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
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

## Prompts

- Item:
  - prompt: How do two measured inputs contribute to one prediction?
  - answer: Multiple linear regression describes an outcome using several predictors together. Each coefficient measures the model’s change for one predictor while the other predictors are held fixed; fitting and validating such coefficients requires more than plugging numbers into an equation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Inputs (0, 0)
  - mapping: One extra panel changes this model prediction by 2 minutes when joint count stays fixed. Coefficients here are assigned illustrations, not estimated causal effects.
  - limitations: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - evidence kind: constructed_example
  - example ref: math:example:multiple-regression:case-1
- Item:
  - context: Inputs (1, 0)
  - mapping: One extra panel changes this model prediction by 2 minutes when joint count stays fixed. Coefficients here are assigned illustrations, not estimated causal effects.
  - limitations: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
  - evidence kind: constructed_example
  - example ref: math:example:multiple-regression:case-2

## Source Refs

- source:local-completion:multiple-regression

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:multiple-regression. [Original offline authoring: Multiple regression](). Locator: content/planning/local-physical-completion.json · multiple-regression. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
