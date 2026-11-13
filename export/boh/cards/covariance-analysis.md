---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:covariance-analysis", "id": "math:concept:covariance-analysis", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:covariance-analysis", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f5be356e0c5356fdd39b8f5ec084dbcc909d4730cbf72cdf00f8d11d1170cd53"}, "purpose": "How can groups be compared at the same measured baseline?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f5be356e0c5356fdd39b8f5ec084dbcc909d4730cbf72cdf00f8d11d1170cd53", "status": "draft", "title": "Covariance analysis", "topics": ["mathematics", "experimental-design", "covariance analysis"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Covariance analysis

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:covariance-analysis; revision 0.1.0-draft. Setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting. Expression: $y_{\mathrm{adj}}=y-b\cdot(x-x_0)$. Conditions required for a defined value (a case may test their violation): Illustrative slope is assigned, not estimated from these five examples. A common linear covariate effect is assumed over the comparison range. Group causal effects require an appropriate assignment design and suitable pre-treatment covariates. Scope: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.

## Schema Version

0.1.0

## Id

math:concept:covariance-analysis

## Slug

covariance-analysis

## Type

concept

## Title

Covariance analysis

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

- covariance analysis

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

How can groups be compared at the same measured baseline?

## Meaning

Analysis of covariance combines group comparisons with a regression adjustment for a measured covariate. A common-slope model translates outcomes to a shared baseline; the fitted model and study design determine what that adjusted comparison can support.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-regression
  - math:concept:covariance
- depth:
  []

## Definition

- setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
- formal latex: y_{\mathrm{adj}}=y-b\cdot(x-x_0)
- signature:
  - y: observed outcome
  - x: measured baseline covariate
  - x 0: chosen common baseline
  - b: assigned common slope
  - y {\mathrm{adj}}: outcome adjusted to the reference baseline
- conditions:
  - Illustrative slope is assigned, not estimated from these five examples.
  - A common linear covariate effect is assumed over the comparison range.
  - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
- domain notes: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:covariance-analysis

## Grammar

- pronunciation: Covariance analysis
- expression latex: y_{\mathrm{adj}}=y-b\cdot(x-x_0)
- formation rule: Analysis of covariance combines group comparisons with a regression adjustment for a measured covariate. A common-slope model translates outcomes to a shared baseline; the fitted model and study design determine what that adjusted comparison can support.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: y
    - role: observed outcome
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: measured baseline covariate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_0
    - role: chosen common baseline
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: assigned common slope
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y_{\mathrm{adj}}
    - role: outcome adjusted to the reference baseline
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:covariance-analysis:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: y_{\mathrm{adj}}=y-b\cdot(x-x_0)
      - scope ref: scope:covariance-analysis
  - scopes:
    - Item:
      - id: scope:covariance-analysis
      - kind: guidedConcept
      - domain condition: Illustrative slope is assigned, not estimated from these five examples. A common linear covariate effect is assumed over the comparison range. Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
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
  - claim: Record a covariate before interpreting the group outcome.
  - status: author-derived guided explanation; review pending
  - conditions: Illustrative slope is assigned, not estimated from these five examples. A common linear covariate effect is assumed over the comparison range. Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
  - derivation: x-x_0
- Item:
  - claim: Translate the baseline difference into modeled outcome units.
  - status: author-derived guided explanation; review pending
  - conditions: Illustrative slope is assigned, not estimated from these five examples. A common linear covariate effect is assumed over the comparison range. Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
  - derivation: b\cdot(x-x_0)
- Item:
  - claim: Subtract the modeled baseline contribution.
  - status: author-derived guided explanation; review pending
  - conditions: Illustrative slope is assigned, not estimated from these five examples. A common linear covariate effect is assumed over the comparison range. Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
  - derivation: y_{\mathrm{adj}}=y-b\cdot(x-x_0)

## Examples

- Item:
  - id: math:example:covariance-analysis:case-1
  - title: Baseline 8, observed outcome 17
  - role: original_guided_example
  - question: Baseline 8, observed outcome 17
  - setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
  - assumptions:
    - Use exactly the stated case givens: Assigned common slope b=2 outcome-units/baseline-unit; reference baseline x₀=10; x=8, y=17.
  - inputs:
    - description: Assigned common slope b=2 outcome-units/baseline-unit; reference baseline x₀=10; x=8, y=17.
  - steps:
    - Item:
      - index: 1
      - expression: b\cdot(x-x_0)=2(8-10)=-4
      - reason: Estimate the modeled contribution of the baseline difference.
    - Item:
      - index: 2
      - expression: y_{\mathrm{adj}}=17-(-4)=21
      - reason: Move the observation to the shared reference baseline using the assigned slope.
  - result:
    - conclusion: Adjusted outcome 21 outcome units.
  - interpretation: This model-based adjustment holds the baseline comparison fixed. It does not remove unmeasured confounding or establish causation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Adjusted outcome 21 outcome units.
  - limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Illustrative slope is assigned, not estimated from these five examples.
    - A common linear covariate effect is assumed over the comparison range.
    - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
- Item:
  - id: math:example:covariance-analysis:case-2
  - title: Baseline 9, observed outcome 22
  - role: original_guided_example
  - question: Baseline 9, observed outcome 22
  - setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
  - assumptions:
    - Use exactly the stated case givens: Assigned common slope b=2 outcome-units/baseline-unit; reference baseline x₀=10; x=9, y=22.
  - inputs:
    - description: Assigned common slope b=2 outcome-units/baseline-unit; reference baseline x₀=10; x=9, y=22.
  - steps:
    - Item:
      - index: 1
      - expression: b\cdot(x-x_0)=2(9-10)=-2
      - reason: Estimate the modeled contribution of the baseline difference.
    - Item:
      - index: 2
      - expression: y_{\mathrm{adj}}=22-(-2)=24
      - reason: Move the observation to the shared reference baseline using the assigned slope.
  - result:
    - conclusion: Adjusted outcome 24 outcome units.
  - interpretation: This model-based adjustment holds the baseline comparison fixed. It does not remove unmeasured confounding or establish causation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Adjusted outcome 24 outcome units.
  - limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Illustrative slope is assigned, not estimated from these five examples.
    - A common linear covariate effect is assumed over the comparison range.
    - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
- Item:
  - id: math:example:covariance-analysis:case-3
  - title: Baseline 10, observed outcome 25
  - role: original_guided_example
  - question: Baseline 10, observed outcome 25
  - setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
  - assumptions:
    - Use exactly the stated case givens: Assigned common slope b=2 outcome-units/baseline-unit; reference baseline x₀=10; x=10, y=25.
  - inputs:
    - description: Assigned common slope b=2 outcome-units/baseline-unit; reference baseline x₀=10; x=10, y=25.
  - steps:
    - Item:
      - index: 1
      - expression: b\cdot(x-x_0)=2(10-10)=0
      - reason: Estimate the modeled contribution of the baseline difference.
    - Item:
      - index: 2
      - expression: y_{\mathrm{adj}}=25-(0)=25
      - reason: Move the observation to the shared reference baseline using the assigned slope.
  - result:
    - conclusion: Adjusted outcome 25 outcome units.
  - interpretation: This model-based adjustment holds the baseline comparison fixed. It does not remove unmeasured confounding or establish causation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Adjusted outcome 25 outcome units.
  - limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Illustrative slope is assigned, not estimated from these five examples.
    - A common linear covariate effect is assumed over the comparison range.
    - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
- Item:
  - id: math:example:covariance-analysis:case-4
  - title: Recover the observed outcome
  - role: original_guided_example
  - question: Recover the observed outcome
  - setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
  - assumptions:
    - Use exactly the stated case givens: Adjusted outcome 23, measured baseline x=12, reference x₀=10, assigned slope b=2.
  - inputs:
    - description: Adjusted outcome 23, measured baseline x=12, reference x₀=10, assigned slope b=2.
  - steps:
    - Item:
      - index: 1
      - expression: b\cdot(x-x_0)=2(12-10)=4
      - reason: Recover the baseline contribution removed by adjustment.
    - Item:
      - index: 2
      - expression: y=y_{\mathrm{adj}}+b\cdot(x-x_0)=23+4=27
      - reason: Invert the adjustment equation.
  - result:
    - conclusion: Observed outcome 27 outcome units.
  - interpretation: Adjustment is a model-based translation to the reference baseline, and the same stated slope makes that translation reversible.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observed outcome 27 outcome units.
  - limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Illustrative slope is assigned, not estimated from these five examples.
    - A common linear covariate effect is assumed over the comparison range.
    - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.
- Item:
  - id: math:example:covariance-analysis:case-5
  - title: Different slopes reveal the assumption
  - role: original_guided_example
  - question: Different slopes reveal the assumption
  - setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
  - assumptions:
    - Use exactly the stated case givens: Two fictional groups each have y=25 at x=12 and reference x₀=10, but assigned slopes are bA=1 and bB=3.
  - inputs:
    - description: Two fictional groups each have y=25 at x=12 and reference x₀=10, but assigned slopes are bA=1 and bB=3.
  - steps:
    - Item:
      - index: 1
      - expression: y_{A,\mathrm{adj}}=25-1(12-10)=23
      - reason: Apply group A’s own slope.
    - Item:
      - index: 2
      - expression: y_{B,\mathrm{adj}}=25-3(12-10)=19
      - reason: Apply group B’s different slope.
  - result:
    - conclusion: Adjusted outcomes 23 and 19 despite identical unadjusted outcomes.
  - interpretation: A single common-slope adjustment would conceal this model difference. A group-by-covariate interaction requires a different comparison model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Adjusted outcomes 23 and 19 despite identical unadjusted outcomes.
  - limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Illustrative slope is assigned, not estimated from these five examples.
    - A common linear covariate effect is assumed over the comparison range.
    - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.

## Glossary

- Item:
  - id: local-covariance-analysis-covariate
  - title: Covariate
  - definition: A measured explanatory variable included alongside the main comparison.
  - example: Initial crate mass can accompany a packing-method comparison.
  - symbols:
    []
- Item:
  - id: local-covariance-analysis-adjusted-outcome
  - title: Adjusted outcome
  - definition: An outcome translated to a specified covariate value under a model.
  - example: Subtract 2 units when baseline exceeds the reference by one unit at slope 2.
  - symbols:
    []
- Item:
  - id: local-covariance-analysis-common-slope
  - title: Common slope
  - definition: A model assumption that the covariate slope is the same across groups.
  - example: Both packing methods are assigned slope 2 in this illustration.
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
  - target: math:concept:covariance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:covariance-analysis
- renderer id: covariance-analysis-visual-model
- renderer version: 1
- model id: covariance-analysis-visual-model
- model revision: 1
- expression id: ast:covariance-analysis:expression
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
      - case-1: Baseline 8, observed outcome 17
      - case-2: Baseline 9, observed outcome 22
      - case-3: Baseline 10, observed outcome 25
      - case-4: Recover the observed outcome
      - case-5: Different slopes reveal the assumption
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
  - Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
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
  - prompt: How can groups be compared at the same measured baseline?
  - answer: Analysis of covariance combines group comparisons with a regression adjustment for a measured covariate. A common-slope model translates outcomes to a shared baseline; the fitted model and study design determine what that adjusted comparison can support.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Baseline 8, observed outcome 17
  - mapping: This model-based adjustment holds the baseline comparison fixed. It does not remove unmeasured confounding or establish causation.
  - limitations: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - evidence kind: constructed_example
  - example ref: math:example:covariance-analysis:case-1
- Item:
  - context: Baseline 9, observed outcome 22
  - mapping: This model-based adjustment holds the baseline comparison fixed. It does not remove unmeasured confounding or establish causation.
  - limitations: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
  - evidence kind: constructed_example
  - example ref: math:example:covariance-analysis:case-2

## Source Refs

- source:local-completion:covariance-analysis

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:covariance-analysis. [Original offline authoring: Covariance analysis](). Locator: content/planning/local-physical-completion.json · covariance-analysis. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
