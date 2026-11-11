---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:matrix-regression", "id": "math:concept:matrix-regression", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:matrix-regression", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1926eb12aedc71f96874549f6a7fa7b009618e3b805c02579bd9da3235b57985"}, "purpose": "How can one pair of coefficients fit several measurements at once?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1926eb12aedc71f96874549f6a7fa7b009618e3b805c02579bd9da3235b57985", "status": "draft", "title": "Matrix regression", "topics": ["mathematics", "algebra", "matrix regression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Matrix regression

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:matrix-regression; revision 0.1.0-draft. Setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses. Expression: $X^T(y-X\widehat\beta)=0,\qquad \widehat\beta=(X^TX)^{-1}X^Ty$. Conditions required for a defined value (a case may test their violation): The inverse formula requires full column rank. Residual squares weight these observations equally. A fitted association does not establish causation or justify statistical inference. Scope: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.

## Schema Version

0.1.0

## Id

math:concept:matrix-regression

## Slug

matrix-regression

## Type

concept

## Title

Matrix regression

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

- matrix regression

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

How can one pair of coefficients fit several measurements at once?

## Meaning

A design matrix collects the predictors for every observation. Least squares chooses coefficients that minimize the sum of squared residuals. When its columns are linearly independent, the normal equations have a unique solution.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-regression
  - math:concept:matrix-product
- depth:
  []

## Definition

- setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
- formal latex: X^T(y-X\widehat\beta)=0,\qquad \widehat\beta=(X^TX)^{-1}X^Ty
- signature:
  - X: design matrix
  - y: observation vector
  - \widehat\beta: least-squares coefficient vector
  - T: matrix transpose superscript
- conditions:
  - The inverse formula requires full column rank.
  - Residual squares weight these observations equally.
  - A fitted association does not establish causation or justify statistical inference.
- domain notes: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:matrix-regression

## Grammar

- pronunciation: Matrix regression
- expression latex: X^T(y-X\widehat\beta)=0,\qquad \widehat\beta=(X^TX)^{-1}X^Ty
- formation rule: A design matrix collects the predictors for every observation. Least squares chooses coefficients that minimize the sum of squared residuals. When its columns are linearly independent, the normal equations have a unique solution.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: X
    - role: design matrix
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: observation vector
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \widehat\beta
    - role: least-squares coefficient vector
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: matrix transpose superscript
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:matrix-regression:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: X^T(y-X\widehat\beta)=0,\qquad \widehat\beta=(X^TX)^{-1}X^Ty
      - scope ref: scope:matrix-regression
  - scopes:
    - Item:
      - id: scope:matrix-regression
      - kind: guidedConcept
      - domain condition: The inverse formula requires full column rank. Residual squares weight these observations equally. A fitted association does not establish causation or justify statistical inference.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: For each setting x, use the row (1,x); the first column carries the baseline.
  - status: author-derived guided explanation; review pending
  - conditions: The inverse formula requires full column rank. Residual squares weight these observations equally. A fitted association does not establish causation or justify statistical inference.
  - derivation: X=\begin{pmatrix}1&-1\\1&0\\1&1\end{pmatrix}
- Item:
  - claim: Orthogonality of residuals to both columns gives the baseline and slope.
  - status: author-derived guided explanation; review pending
  - conditions: The inverse formula requires full column rank. Residual squares weight these observations equally. A fitted association does not establish causation or justify statistical inference.
  - derivation: \widehat\beta_0=(y_1+y_2+y_3)/3,\quad\widehat\beta_1=(y_3-y_1)/2
- Item:
  - claim: Compute fitted values and residuals; zero column-wise residual sums certify the least-squares condition.
  - status: author-derived guided explanation; review pending
  - conditions: The inverse formula requires full column rank. Residual squares weight these observations equally. A fitted association does not establish causation or justify statistical inference.
  - derivation: r=y-X\widehat\beta,\quad X^Tr=0

## Examples

- Item:
  - id: math:example:matrix-regression:case-1
  - title: An exact incline
  - role: original_guided_example
  - question: An exact incline
  - setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
  - assumptions:
    - Use exactly the stated case givens: Settings (-1,0,1), loads (1,2,3).
  - inputs:
    - description: Settings (-1,0,1), loads (1,2,3).
  - steps:
    - Item:
      - index: 1
      - expression: \widehat\beta_0=6/3=2,\quad\widehat\beta_1=(3-1)/2=1
      - reason: Insert the observations into the two normal-equation solutions.
    - Item:
      - index: 2
      - expression: X\widehat\beta=(1,2,3)^T
      - reason: All three residuals vanish.
  - result:
    - conclusion: X\widehat\beta=(1,2,3)^T
  - interpretation: All three residuals vanish.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: X\widehat\beta=(1,2,3)^T
  - limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The inverse formula requires full column rank.
    - Residual squares weight these observations equally.
    - A fitted association does not establish causation or justify statistical inference.
- Item:
  - id: math:example:matrix-regression:case-2
  - title: A level response
  - role: original_guided_example
  - question: A level response
  - setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
  - assumptions:
    - Use exactly the stated case givens: Settings (-1,0,1), loads (2,2,2).
  - inputs:
    - description: Settings (-1,0,1), loads (2,2,2).
  - steps:
    - Item:
      - index: 1
      - expression: \widehat\beta_0=6/3=2,\quad\widehat\beta_1=0
      - reason: The endpoint difference is zero.
    - Item:
      - index: 2
      - expression: X\widehat\beta=(2,2,2)^T
      - reason: The best slope is zero.
  - result:
    - conclusion: X\widehat\beta=(2,2,2)^T
  - interpretation: The best slope is zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: X\widehat\beta=(2,2,2)^T
  - limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The inverse formula requires full column rank.
    - Residual squares weight these observations equally.
    - A fitted association does not establish causation or justify statistical inference.
- Item:
  - id: math:example:matrix-regression:case-3
  - title: An imperfect middle
  - role: original_guided_example
  - question: An imperfect middle
  - setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
  - assumptions:
    - Use exactly the stated case givens: Settings (-1,0,1), loads (1,4,3).
  - inputs:
    - description: Settings (-1,0,1), loads (1,4,3).
  - steps:
    - Item:
      - index: 1
      - expression: \widehat\beta=(8/3,1)^T,\quad r=(-2/3,4/3,-2/3)^T
      - reason: Find the coefficients, subtract predictions, and sum residuals against each column.
    - Item:
      - index: 2
      - expression: X^Tr=(0,0)^T
      - reason: The middle discrepancy is balanced by the endpoint residuals.
  - result:
    - conclusion: X^Tr=(0,0)^T
  - interpretation: The middle discrepancy is balanced by the endpoint residuals.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: X^Tr=(0,0)^T
  - limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The inverse formula requires full column rank.
    - Residual squares weight these observations equally.
    - A fitted association does not establish causation or justify statistical inference.
- Item:
  - id: math:example:matrix-regression:case-4
  - title: A descending response
  - role: original_guided_example
  - question: A descending response
  - setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
  - assumptions:
    - Use exactly the stated case givens: Settings (-1,0,1), loads (3,2,1).
  - inputs:
    - description: Settings (-1,0,1), loads (3,2,1).
  - steps:
    - Item:
      - index: 1
      - expression: \widehat\beta_0=2,\quad\widehat\beta_1=(1-3)/2=-1
      - reason: Use the endpoint difference and the mean.
    - Item:
      - index: 2
      - expression: X\widehat\beta=(3,2,1)^T
      - reason: A negative coefficient expresses decreasing load.
  - result:
    - conclusion: X\widehat\beta=(3,2,1)^T
  - interpretation: A negative coefficient expresses decreasing load.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: X\widehat\beta=(3,2,1)^T
  - limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The inverse formula requires full column rank.
    - Residual squares weight these observations equally.
    - A fitted association does not establish causation or justify statistical inference.
- Item:
  - id: math:example:matrix-regression:case-5
  - title: Duplicate predictors
  - role: original_guided_example
  - question: Duplicate predictors
  - setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
  - assumptions:
    - Use exactly the stated case givens: Three rows (1,1), loads (1,2,3).
  - inputs:
    - description: Three rows (1,1), loads (1,2,3).
  - steps:
    - Item:
      - index: 1
      - expression: X\beta=(\beta_0+\beta_1)(1,1,1)^T
      - reason: Only the sum of the two identical-column coefficients affects predictions.
    - Item:
      - index: 2
      - expression: \beta_0+\beta_1=2
      - reason: Every coefficient pair with this sum has the same best predictions; the inverse formula is unavailable.
  - result:
    - conclusion: \beta_0+\beta_1=2
  - interpretation: Every coefficient pair with this sum has the same best predictions; the inverse formula is unavailable.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \beta_0+\beta_1=2
  - limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The inverse formula requires full column rank.
    - Residual squares weight these observations equally.
    - A fitted association does not establish causation or justify statistical inference.

## Glossary

- Item:
  - id: local-matrix-regression-design-matrix
  - title: Design matrix
  - definition: A matrix whose rows describe observations and whose columns describe predictors.
  - example: An intercept-and-slope row is (1,x).
  - symbols:
    []
- Item:
  - id: local-matrix-regression-residual
  - title: Residual
  - definition: An observed value minus its fitted value.
  - example: At the middle row, 4 - 8/3 = 4/3.
  - symbols:
    []
- Item:
  - id: local-matrix-regression-full-column-rank
  - title: Full column rank
  - definition: A condition that no nonzero linear combination of the columns is zero.
  - example: Identical predictor columns fail this condition.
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
  - target: math:concept:linear-regression
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:matrix-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:matrix-regression
- renderer id: matrix-regression-visual-model
- renderer version: 1
- model id: matrix-regression-visual-model
- model revision: 1
- expression id: ast:matrix-regression:expression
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
      - case-1: An exact incline
      - case-2: A level response
      - case-3: An imperfect middle
      - case-4: A descending response
      - case-5: Duplicate predictors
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
  - This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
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
  - prompt: How can one pair of coefficients fit several measurements at once?
  - answer: A design matrix collects the predictors for every observation. Least squares chooses coefficients that minimize the sum of squared residuals. When its columns are linearly independent, the normal equations have a unique solution.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: An exact incline
  - mapping: All three residuals vanish.
  - limitations: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - evidence kind: constructed_example
  - example ref: math:example:matrix-regression:case-1
- Item:
  - context: A level response
  - mapping: The best slope is zero.
  - limitations: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
  - evidence kind: constructed_example
  - example ref: math:example:matrix-regression:case-2

## Source Refs

- source:local-completion:matrix-regression

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:matrix-regression. [Original offline authoring: Matrix regression](). Locator: content/planning/local-math-completion.json · matrix-regression. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
