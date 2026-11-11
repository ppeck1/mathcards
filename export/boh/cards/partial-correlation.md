---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:partial-correlation", "id": "math:concept:partial-correlation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:partial-correlation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5703751f0d08e2b5c47f7e5f52ff5ff1da7ee3bcef566c29f101601132554537"}, "purpose": "What association remains after linearly removing a third variable?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5703751f0d08e2b5c47f7e5f52ff5ff1da7ee3bcef566c29f101601132554537", "status": "draft", "title": "Partial correlation", "topics": ["mathematics", "experimental-design", "partial correlation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Partial correlation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:partial-correlation; revision 0.1.0-draft. Setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z. Expression: $r_{XY\cdot Z}=\frac{r_{XY}-r_{XZ}r_{YZ}}{\sqrt{(1-r_{XZ}^{2})(1-r_{YZ}^{2})}}$. Conditions required for a defined value (a case may test their violation): All coefficients must belong to a valid joint correlation matrix. The two residual variances must be positive; correlations with Z cannot have magnitude one. Finite nonzero variances and linear least-squares projections are assumed. Scope: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.

## Schema Version

0.1.0

## Id

math:concept:partial-correlation

## Slug

partial-correlation

## Type

concept

## Title

Partial correlation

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

- partial correlation

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

What association remains after linearly removing a third variable?

## Meaning

Partial correlation is the correlation between two residuals after each variable is linearly projected on the same control variable. It describes remaining linear association, rather than a general removal of every relationship or a guarantee of causality.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:correlation
  - math:concept:linear-regression
- depth:
  []

## Definition

- setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z.
- formal latex: r_{XY\cdot Z}=\frac{r_{XY}-r_{XZ}r_{YZ}}{\sqrt{(1-r_{XZ}^{2})(1-r_{YZ}^{2})}}
- signature:
  - r {XY}: correlation between X and Y
  - r {XZ},r {YZ}: correlations of each variable with Z
  - r {XY\cdot Z}: partial correlation after linear adjustment for Z
- conditions:
  - All coefficients must belong to a valid joint correlation matrix.
  - The two residual variances must be positive; correlations with Z cannot have magnitude one.
  - Finite nonzero variances and linear least-squares projections are assumed.
- domain notes: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:partial-correlation

## Grammar

- pronunciation: Partial correlation
- expression latex: r_{XY\cdot Z}=\frac{r_{XY}-r_{XZ}r_{YZ}}{\sqrt{(1-r_{XZ}^{2})(1-r_{YZ}^{2})}}
- formation rule: Partial correlation is the correlation between two residuals after each variable is linearly projected on the same control variable. It describes remaining linear association, rather than a general removal of every relationship or a guarantee of causality.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: r_{XY}
    - role: correlation between X and Y
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r_{XZ},r_{YZ}
    - role: correlations of each variable with Z
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r_{XY\cdot Z}
    - role: partial correlation after linear adjustment for Z
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:partial-correlation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: r_{XY\cdot Z}=\frac{r_{XY}-r_{XZ}r_{YZ}}{\sqrt{(1-r_{XZ}^{2})(1-r_{YZ}^{2})}}
      - scope ref: scope:partial-correlation
  - scopes:
    - Item:
      - id: scope:partial-correlation
      - kind: guidedConcept
      - domain condition: All coefficients must belong to a valid joint correlation matrix. The two residual variances must be positive; correlations with Z cannot have magnitude one. Finite nonzero variances and linear least-squares projections are assumed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.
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
  - claim: Describe the three pairwise standardized associations.
  - status: author-derived guided explanation; review pending
  - conditions: All coefficients must belong to a valid joint correlation matrix. The two residual variances must be positive; correlations with Z cannot have magnitude one. Finite nonzero variances and linear least-squares projections are assumed.
  - derivation: r_{XY},\ r_{XZ},\ r_{YZ}
- Item:
  - claim: Residual covariance is proportional to this numerator.
  - status: author-derived guided explanation; review pending
  - conditions: All coefficients must belong to a valid joint correlation matrix. The two residual variances must be positive; correlations with Z cannot have magnitude one. Finite nonzero variances and linear least-squares projections are assumed.
  - derivation: r_{XY}-r_{XZ}r_{YZ}
- Item:
  - claim: Divide by the residual standard-deviation product.
  - status: author-derived guided explanation; review pending
  - conditions: All coefficients must belong to a valid joint correlation matrix. The two residual variances must be positive; correlations with Z cannot have magnitude one. Finite nonzero variances and linear least-squares projections are assumed.
  - derivation: \sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)}

## Examples

- Item:
  - id: math:example:partial-correlation:case-1
  - title: Raw correlation -0.5
  - role: original_guided_example
  - question: Raw correlation -0.5
  - setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z.
  - assumptions:
    - Use exactly the stated case givens: Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=-0.5; endpoints allow a singular correlation matrix.
  - inputs:
    - description: Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=-0.5; endpoints allow a singular correlation matrix.
  - steps:
    - Item:
      - index: 1
      - expression: r_{XY}-r_{XZ}r_{YZ}=-0.5-0.25=-0.75
      - reason: Remove the component carried by the two linear associations with Z.
    - Item:
      - index: 2
      - expression: r_{XY\cdot Z}=-0.75/0.75=-1
      - reason: Normalize by the residual standard deviations; √[(1−0.25)(1−0.25)]=0.75.
  - result:
    - conclusion: Partial correlation -1.
  - interpretation: These values are correlation coefficients in a valid constructed family. Removing a linear association with Z does not prove that Z explains a causal mechanism.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Partial correlation -1.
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
- Item:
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
- Item:
  - id: math:example:partial-correlation:case-3
  - title: Raw correlation 0.25
  - role: original_guided_example
  - question: Raw correlation 0.25
  - setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z.
  - assumptions:
    - Use exactly the stated case givens: Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=0.25; endpoints allow a singular correlation matrix.
  - inputs:
    - description: Valid three-variable correlation model: rXZ=rYZ=0.5, rXY=0.25; endpoints allow a singular correlation matrix.
  - steps:
    - Item:
      - index: 1
      - expression: r_{XY}-r_{XZ}r_{YZ}=0.25-0.25=0
      - reason: Remove the component carried by the two linear associations with Z.
    - Item:
      - index: 2
      - expression: r_{XY\cdot Z}=0/0.75=0
      - reason: Normalize by the residual standard deviations; √[(1−0.25)(1−0.25)]=0.75.
  - result:
    - conclusion: Partial correlation 0.
  - interpretation: These values are correlation coefficients in a valid constructed family. Removing a linear association with Z does not prove that Z explains a causal mechanism.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Partial correlation 0.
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
- Item:
  - id: math:example:partial-correlation:case-4
  - title: Recover the raw correlation
  - role: original_guided_example
  - question: Recover the raw correlation
  - setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z.
  - assumptions:
    - Use exactly the stated case givens: Given rXZ=rYZ=0.5 and target partial correlation rXY·Z=0.4 in a valid joint model.
  - inputs:
    - description: Given rXZ=rYZ=0.5 and target partial correlation rXY·Z=0.4 in a valid joint model.
  - steps:
    - Item:
      - index: 1
      - expression: \sqrt{(1-0.5^2)(1-0.5^2)}=0.75
      - reason: Compute the residual normalization.
    - Item:
      - index: 2
      - expression: r_{XY}=0.4(0.75)+0.5(0.5)=0.55
      - reason: Invert the partial-correlation relation.
  - result:
    - conclusion: Required raw correlation 0.55; this constructed correlation matrix is valid.
  - interpretation: A remaining partial correlation of 0.4 can coexist with a raw correlation of 0.55; adjustment changes the question.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required raw correlation 0.55; this constructed correlation matrix is valid.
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
- Item:
  - id: math:example:partial-correlation:case-5
  - title: A perfect control relationship
  - role: original_guided_example
  - question: A perfect control relationship
  - setting: A fictional archive records standardized dimensions X, Y and Z. A supplied valid correlation model lets the reader calculate the association between X and Y after linear adjustment for Z.
  - assumptions:
    - Use exactly the stated case givens: Let rXZ=1, so X is exactly linearly determined by Z; other coefficients are compatible with this relationship.
  - inputs:
    - description: Let rXZ=1, so X is exactly linearly determined by Z; other coefficients are compatible with this relationship.
  - steps:
    - Item:
      - index: 1
      - expression: 1-r_{XZ}^2=1-1^2=0
      - reason: The residual variance of standardized X after linear adjustment is zero.
    - Item:
      - index: 2
      - expression: \sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)}=0
      - reason: The normalization denominator vanishes.
  - result:
    - conclusion: Partial correlation is undefined.
  - interpretation: A zero-variance residual cannot be correlated. Substituting a zero denominator is not a zero-correlation result.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Partial correlation is undefined.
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

## Glossary

- Item:
  - id: local-partial-correlation-linear-adjustment
  - title: Linear adjustment
  - definition: Removal of the best linear prediction from a variable.
  - example: Subtract the fitted linear prediction from Z before correlating residuals.
  - symbols:
    []
- Item:
  - id: local-partial-correlation-residual-correlation
  - title: Residual correlation
  - definition: Correlation computed after specified model components have been removed.
  - example: Partial correlation correlates the X and Y residuals.
  - symbols:
    []
- Item:
  - id: local-partial-correlation-correlation-validity
  - title: Correlation-matrix validity
  - definition: The requirement that supplied pairwise correlations can coexist in one joint model.
  - example: Three numbers between −1 and 1 are not automatically a valid correlation matrix.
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
  - target: math:concept:correlation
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

## Prompts

- Item:
  - prompt: What association remains after linearly removing a third variable?
  - answer: Partial correlation is the correlation between two residuals after each variable is linearly projected on the same control variable. It describes remaining linear association, rather than a general removal of every relationship or a guarantee of causality.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Raw correlation -0.5
  - mapping: These values are correlation coefficients in a valid constructed family. Removing a linear association with Z does not prove that Z explains a causal mechanism.
  - limitations: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.
  - evidence kind: constructed_example
  - example ref: math:example:partial-correlation:case-1
- Item:
  - context: Raw correlation -0.125
  - mapping: These values are correlation coefficients in a valid constructed family. Removing a linear association with Z does not prove that Z explains a causal mechanism.
  - limitations: Zero partial correlation excludes a remaining linear correlation in this adjustment, not every nonlinear dependence. A causal interpretation needs additional design and model assumptions.
  - evidence kind: constructed_example
  - example ref: math:example:partial-correlation:case-2

## Source Refs

- source:local-completion:partial-correlation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:partial-correlation. [Original offline authoring: Partial correlation](). Locator: content/planning/local-physical-completion.json · partial-correlation. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
