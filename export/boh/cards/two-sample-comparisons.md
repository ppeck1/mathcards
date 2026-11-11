---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:two-sample-comparisons", "id": "math:concept:two-sample-comparisons", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:two-sample-comparisons", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "627a35dcfadc6cff413c3f4331de21c9c0105c1b8fafe11bf6a0f2670948e2db"}, "purpose": "What does a difference of sample means compare, and how does its uncertainty combine?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "627a35dcfadc6cff413c3f4331de21c9c0105c1b8fafe11bf6a0f2670948e2db", "status": "draft", "title": "Two-sample comparisons", "topics": ["mathematics", "statistics", "two sample comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Two-sample comparisons

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:two-sample-comparisons; revision 0.1.0-draft. Setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error. Expression: $\hat\delta=\bar x_A-\bar x_B,\qquad \mathrm{SE}(\hat\delta)=\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}$. Conditions required for a defined value (a case may test their violation): Independent groups and independent readings within each group for the displayed reduced standard-error formula. Known population variances are supplied; this is not a fitted Welch test. Outcomes share one measurement unit and comparison direction. Scope: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.

## Schema Version

0.1.0

## Id

math:concept:two-sample-comparisons

## Slug

two-sample-comparisons

## Type

concept

## Title

Two-sample comparisons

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

- two sample comparisons

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a difference of sample means compare, and how does its uncertainty combine?

## Meaning

A two-sample mean comparison estimates a declared population difference using the difference of observed group means. Independent-group uncertainty adds mean variances; dependence introduces covariance and changes that calculation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:point-estimation
  - math:concept:normal-sampling
- depth:
  []

## Definition

- setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
- formal latex: \hat\delta=\bar x_A-\bar x_B,\qquad \mathrm{SE}(\hat\delta)=\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}
- signature:
  - \hat\delta: estimate of the population mean difference μA−μB
  - SE: standard error of the specified estimator
  - \operatorname{Var}: variance of the supplied statistic
  - \bar x A: observed mean for group A
  - \bar x B: observed mean for group B
  - \bar X A: random mean statistic for group A
  - \bar X B: random mean statistic for group B
  - \sigma A: known individual standard deviation for population A
  - \sigma B: known individual standard deviation for population B
  - n A: independent sample count in group A
  - n B: independent sample count in group B
  - \bar x: observed mean; its following subscript identifies the compared group
  - \bar X: random group-mean statistic; its following subscript selects group A or B
- conditions:
  - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
  - Known population variances are supplied; this is not a fitted Welch test.
  - Outcomes share one measurement unit and comparison direction.
- domain notes: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:two-sample-comparisons

## Grammar

- pronunciation: Two-sample comparisons
- expression latex: \hat\delta=\bar x_A-\bar x_B,\qquad \mathrm{SE}(\hat\delta)=\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}
- formation rule: A two-sample mean comparison estimates a declared population difference using the difference of observed group means. Independent-group uncertainty adds mean variances; dependence introduces covariance and changes that calculation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \hat\delta
    - role: estimate of the population mean difference μA−μB
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SE
    - role: standard error of the specified estimator
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \operatorname{Var}
    - role: variance of the supplied statistic
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar x_A
    - role: observed mean for group A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar x_B
    - role: observed mean for group B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X_A
    - role: random mean statistic for group A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X_B
    - role: random mean statistic for group B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma_A
    - role: known individual standard deviation for population A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma_B
    - role: known individual standard deviation for population B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_A
    - role: independent sample count in group A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_B
    - role: independent sample count in group B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar x
    - role: observed mean; its following subscript identifies the compared group
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X
    - role: random group-mean statistic; its following subscript selects group A or B
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:two-sample-comparisons:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \hat\delta=\bar x_A-\bar x_B,\qquad \mathrm{SE}(\hat\delta)=\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}
      - scope ref: scope:two-sample-comparisons
  - scopes:
    - Item:
      - id: scope:two-sample-comparisons
      - kind: guidedConcept
      - domain condition: Independent groups and independent readings within each group for the displayed reduced standard-error formula. Known population variances are supplied; this is not a fitted Welch test. Outcomes share one measurement unit and comparison direction.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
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
  - claim: Define which group is subtracted from which.
  - status: author-derived guided explanation; review pending
  - conditions: Independent groups and independent readings within each group for the displayed reduced standard-error formula. Known population variances are supplied; this is not a fitted Welch test. Outcomes share one measurement unit and comparison direction.
  - derivation: \delta=\mu_A-\mu_B
- Item:
  - claim: Observed means produce a point difference.
  - status: author-derived guided explanation; review pending
  - conditions: Independent groups and independent readings within each group for the displayed reduced standard-error formula. Known population variances are supplied; this is not a fitted Welch test. Outcomes share one measurement unit and comparison direction.
  - derivation: \hat\delta=\bar x_A-\bar x_B
- Item:
  - claim: Independent mean variances add before taking a square root.
  - status: author-derived guided explanation; review pending
  - conditions: Independent groups and independent readings within each group for the displayed reduced standard-error formula. Known population variances are supplied; this is not a fitted Welch test. Outcomes share one measurement unit and comparison direction.
  - derivation: \mathrm{SE}=\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}

## Examples

- Item:
  - id: math:example:two-sample-comparisons:case-1
  - title: Independent means 12 and 10
  - role: original_guided_example
  - question: Independent means 12 and 10
  - setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
  - assumptions:
    - Use exactly the stated case givens: Observed group means 12, 10; known individual σA=2, σB=3; independent groups with nA=4, nB=9.
  - inputs:
    - description: Observed group means 12, 10; known individual σA=2, σB=3; independent groups with nA=4, nB=9.
  - steps:
    - Item:
      - index: 1
      - expression: \hat\delta=12-10=2
      - reason: Subtract group B’s mean using a declared orientation.
    - Item:
      - index: 2
      - expression: \mathrm{SE}(\hat\delta)=\sqrt{1+1}=1.41421
      - reason: Add independent mean variances and take the square root.
  - result:
    - conclusion: Estimated mean difference 2; model standard error 1.41421, in outcome units.
  - interpretation: The contrast is descriptive; any interval or test would additionally require an appropriate sampling-distribution model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Estimated mean difference 2; model standard error 1.41421, in outcome units.
  - limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
    - Known population variances are supplied; this is not a fitted Welch test.
    - Outcomes share one measurement unit and comparison direction.
- Item:
  - id: math:example:two-sample-comparisons:case-2
  - title: Independent means 10 and 10
  - role: original_guided_example
  - question: Independent means 10 and 10
  - setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
  - assumptions:
    - Use exactly the stated case givens: Observed group means 10, 10; known individual σA=4, σB=4; independent groups with nA=16, nB=16.
  - inputs:
    - description: Observed group means 10, 10; known individual σA=4, σB=4; independent groups with nA=16, nB=16.
  - steps:
    - Item:
      - index: 1
      - expression: \hat\delta=10-10=0
      - reason: Subtract group B’s mean using a declared orientation.
    - Item:
      - index: 2
      - expression: \mathrm{SE}(\hat\delta)=\sqrt{1+1}=1.41421
      - reason: Add independent mean variances and take the square root.
  - result:
    - conclusion: Estimated mean difference 0; model standard error 1.41421, in outcome units.
  - interpretation: The contrast is descriptive; any interval or test would additionally require an appropriate sampling-distribution model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Estimated mean difference 0; model standard error 1.41421, in outcome units.
  - limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
    - Known population variances are supplied; this is not a fitted Welch test.
    - Outcomes share one measurement unit and comparison direction.
- Item:
  - id: math:example:two-sample-comparisons:case-3
  - title: Independent means 8 and 11
  - role: original_guided_example
  - question: Independent means 8 and 11
  - setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
  - assumptions:
    - Use exactly the stated case givens: Observed group means 8, 11; known individual σA=3, σB=2; independent groups with nA=9, nB=4.
  - inputs:
    - description: Observed group means 8, 11; known individual σA=3, σB=2; independent groups with nA=9, nB=4.
  - steps:
    - Item:
      - index: 1
      - expression: \hat\delta=8-11=-3
      - reason: Subtract group B’s mean using a declared orientation.
    - Item:
      - index: 2
      - expression: \mathrm{SE}(\hat\delta)=\sqrt{1+1}=1.41421
      - reason: Add independent mean variances and take the square root.
  - result:
    - conclusion: Estimated mean difference -3; model standard error 1.41421, in outcome units.
  - interpretation: The contrast is descriptive; any interval or test would additionally require an appropriate sampling-distribution model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Estimated mean difference -3; model standard error 1.41421, in outcome units.
  - limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
    - Known population variances are supplied; this is not a fitted Welch test.
    - Outcomes share one measurement unit and comparison direction.
- Item:
  - id: math:example:two-sample-comparisons:case-4
  - title: Recover one observed mean
  - role: original_guided_example
  - question: Recover one observed mean
  - setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
  - assumptions:
    - Use exactly the stated case givens: Observed difference A−B is 3 units and group B mean is 10.
  - inputs:
    - description: Observed difference A−B is 3 units and group B mean is 10.
  - steps:
    - Item:
      - index: 1
      - expression: \bar x_A=\hat\delta+\bar x_B
      - reason: Invert the declared difference orientation.
    - Item:
      - index: 2
      - expression: \bar x_A=3+10=13
      - reason: Recover group A’s mean.
  - result:
    - conclusion: Group A mean 13 units.
  - interpretation: Reversing the comparison direction would negate the reported difference, not change the underlying two means.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Group A mean 13 units.
  - limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
    - Known population variances are supplied; this is not a fitted Welch test.
    - Outcomes share one measurement unit and comparison direction.
- Item:
  - id: math:example:two-sample-comparisons:case-5
  - title: Dependence adds a covariance term
  - role: original_guided_example
  - question: Dependence adds a covariance term
  - setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
  - assumptions:
    - Use exactly the stated case givens: Two mean statistics each have variance 1 and covariance 0.5 in a supplied valid joint model.
  - inputs:
    - description: Two mean statistics each have variance 1 and covariance 0.5 in a supplied valid joint model.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar X_A-\bar X_B)=1+1-2(0.5)=1
      - reason: Use the full variance-of-difference identity.
    - Item:
      - index: 2
      - expression: \mathrm{SE}=\sqrt1=1\ne\sqrt2
      - reason: The independent-groups formula would omit the covariance.
  - result:
    - conclusion: Difference standard error 1 in this dependent model.
  - interpretation: Paired or shared-source observations need their joint structure; an independent two-sample calculation would answer the wrong uncertainty question.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Difference standard error 1 in this dependent model.
  - limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
    - Known population variances are supplied; this is not a fitted Welch test.
    - Outcomes share one measurement unit and comparison direction.

## Glossary

- Item:
  - id: local-prep-two-sample-comparisons-population-contrast
  - title: Population mean contrast
  - definition: A specified difference between two population means.
  - example: δ=μA−μB fixes A minus B as the comparison direction.
  - symbols:
    []
- Item:
  - id: local-prep-two-sample-comparisons-independent-groups
  - title: Independent groups
  - definition: Samples whose random sampling mechanisms have independent joint behavior.
  - example: Independent group means have covariance zero in the model.
  - symbols:
    []
- Item:
  - id: local-prep-two-sample-comparisons-covariance-term
  - title: Difference covariance term
  - definition: For two group-mean statistics with finite variances, twice their covariance is subtracted from the sum of their variances to obtain the variance of their difference. Under independence this covariance term is zero.
  - example: Var(X̄_A−X̄_B)=Var(X̄_A)+Var(X̄_B)−2Cov(X̄_A,X̄_B).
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
  - target: math:concept:point-estimation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:normal-sampling
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:two-sample-comparisons
- renderer id: two-sample-comparisons-visual-model
- renderer version: 1
- model id: two-sample-comparisons-visual-model
- model revision: 1
- expression id: ast:two-sample-comparisons:expression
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
      - case-1: Independent means 12 and 10
      - case-2: Independent means 10 and 10
      - case-3: Independent means 8 and 11
      - case-4: Recover one observed mean
      - case-5: Dependence adds a covariance term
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
  - No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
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
  - prompt: What does a difference of sample means compare, and how does its uncertainty combine?
  - answer: A two-sample mean comparison estimates a declared population difference using the difference of observed group means. Independent-group uncertainty adds mean variances; dependence introduces covariance and changes that calculation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Independent means 12 and 10
  - mapping: The contrast is descriptive; any interval or test would additionally require an appropriate sampling-distribution model.
  - limitations: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - evidence kind: constructed_example
  - example ref: math:example:two-sample-comparisons:case-1
- Item:
  - context: Independent means 10 and 10
  - mapping: The contrast is descriptive; any interval or test would additionally require an appropriate sampling-distribution model.
  - limitations: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
  - evidence kind: constructed_example
  - example ref: math:example:two-sample-comparisons:case-2

## Source Refs

- source:local-completion:two-sample-comparisons

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:two-sample-comparisons. [Original offline authoring: Two-sample comparisons](). Locator: content/planning/local-physical-preparation-completion.json · two-sample-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
