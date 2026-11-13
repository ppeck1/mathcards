---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:normal-sampling", "id": "math:concept:normal-sampling", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:normal-sampling", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2be1234520e90474e9bf41c349ad1bbf27246b0b4ca38a54307fea3791e5528d"}, "purpose": "When is the sampling distribution of a mean exactly normal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2be1234520e90474e9bf41c349ad1bbf27246b0b4ca38a54307fea3791e5528d", "status": "draft", "title": "Normal sampling", "topics": ["mathematics", "statistics", "normal sampling"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Normal sampling

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:normal-sampling; revision 0.1.0-draft. Setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement. Expression: $X_i\sim N(\mu,\sigma^2)\ \text{iid}\quad\Rightarrow\quad \bar X\sim N(\mu,\sigma^2/n)$. Conditions required for a defined value (a case may test their violation): Independent identically distributed normal readings. N(μ,v) uses v as variance, not standard deviation. Known population parameters are supplied for the arithmetic examples. Scope: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.

## Schema Version

0.1.0

## Id

math:concept:normal-sampling

## Slug

normal-sampling

## Type

concept

## Title

Normal sampling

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

- normal sampling

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

When is the sampling distribution of a mean exactly normal?

## Meaning

If readings are independent and normally distributed with a common mean and variance, their arithmetic mean is exactly normal at every positive integer sample size. Its variance is the individual variance divided by n; this claim requires more than normal-looking individual values.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:observations
  - math:concept:normal-distribution
  - math:concept:sampling-distribution
- depth:
  []

## Definition

- setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
- formal latex: X_i\sim N(\mu,\sigma^2)\ \text{iid}\quad\Rightarrow\quad \bar X\sim N(\mu,\sigma^2/n)
- signature:
  - X i: random individual reading
  - \bar X: random sample-mean statistic
  - \mu: common population mean
  - \sigma^2: individual population variance
  - n: positive integer number of independent readings
  - N: normal distribution with mean and variance arguments
  - SE: standard error of the specified mean
  - \operatorname{Var}: variance of its random-variable argument
- conditions:
  - Independent identically distributed normal readings.
  - N(μ,v) uses v as variance, not standard deviation.
  - Known population parameters are supplied for the arithmetic examples.
- domain notes: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:normal-sampling

## Grammar

- pronunciation: Normal sampling
- expression latex: X_i\sim N(\mu,\sigma^2)\ \text{iid}\quad\Rightarrow\quad \bar X\sim N(\mu,\sigma^2/n)
- formation rule: If readings are independent and normally distributed with a common mean and variance, their arithmetic mean is exactly normal at every positive integer sample size. Its variance is the individual variance divided by n; this claim requires more than normal-looking individual values.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: X_i
    - role: random individual reading
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X
    - role: random sample-mean statistic
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu
    - role: common population mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma^2
    - role: individual population variance
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: positive integer number of independent readings
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N
    - role: normal distribution with mean and variance arguments
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SE
    - role: standard error of the specified mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \operatorname{Var}
    - role: variance of its random-variable argument
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:normal-sampling:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: X_i\sim N(\mu,\sigma^2)\ \text{iid}\quad\Rightarrow\quad \bar X\sim N(\mu,\sigma^2/n)
      - scope ref: scope:normal-sampling
  - scopes:
    - Item:
      - id: scope:normal-sampling
      - kind: guidedConcept
      - domain condition: Independent identically distributed normal readings. N(μ,v) uses v as variance, not standard deviation. Known population parameters are supplied for the arithmetic examples.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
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
  - claim: The readings share a specified normal mean and variance.
  - status: author-derived guided explanation; review pending
  - conditions: Independent identically distributed normal readings. N(μ,v) uses v as variance, not standard deviation. Known population parameters are supplied for the arithmetic examples.
  - derivation: X_i\sim N(\mu,\sigma^2)
- Item:
  - claim: The variance of a mean is the variance sum divided by n².
  - status: author-derived guided explanation; review pending
  - conditions: Independent identically distributed normal readings. N(μ,v) uses v as variance, not standard deviation. Known population parameters are supplied for the arithmetic examples.
  - derivation: \operatorname{Var}(\bar X)=n\sigma^2/n^2
- Item:
  - claim: Closure of independent normal sums gives the finite-sample distribution.
  - status: author-derived guided explanation; review pending
  - conditions: Independent identically distributed normal readings. N(μ,v) uses v as variance, not standard deviation. Known population parameters are supplied for the arithmetic examples.
  - derivation: \bar X\sim N(\mu,\sigma^2/n)

## Examples

- Item:
  - id: math:example:normal-sampling:case-1
  - title: Known normal model, n=4
  - role: original_guided_example
  - question: Known normal model, n=4
  - setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
  - assumptions:
    - Use exactly the stated case givens: Independent normal readings with population mean μ=10, individual σ=2, subgroup n=4.
  - inputs:
    - description: Independent normal readings with population mean μ=10, individual σ=2, subgroup n=4.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar X)=2^2/4=1
      - reason: Independent averaging divides individual variance by n.
    - Item:
      - index: 2
      - expression: \bar X\sim N(10,1),\quad\mathrm{SE}=\sqrt{1}=1
      - reason: The mean is exactly normal here; the second N parameter is variance.
  - result:
    - conclusion: Exact mean distribution N(10, 1); standard error 1.
  - interpretation: Exact finite-sample normality comes from the normal population assumption, rather than the central limit theorem alone.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Exact mean distribution N(10, 1); standard error 1.
  - limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed normal readings.
    - N(μ,v) uses v as variance, not standard deviation.
    - Known population parameters are supplied for the arithmetic examples.
- Item:
  - id: math:example:normal-sampling:case-2
  - title: Known normal model, n=16
  - role: original_guided_example
  - question: Known normal model, n=16
  - setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
  - assumptions:
    - Use exactly the stated case givens: Independent normal readings with population mean μ=10, individual σ=2, subgroup n=16.
  - inputs:
    - description: Independent normal readings with population mean μ=10, individual σ=2, subgroup n=16.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar X)=2^2/16=0.25
      - reason: Independent averaging divides individual variance by n.
    - Item:
      - index: 2
      - expression: \bar X\sim N(10,0.25),\quad\mathrm{SE}=\sqrt{0.25}=0.5
      - reason: The mean is exactly normal here; the second N parameter is variance.
  - result:
    - conclusion: Exact mean distribution N(10, 0.25); standard error 0.5.
  - interpretation: Exact finite-sample normality comes from the normal population assumption, rather than the central limit theorem alone.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Exact mean distribution N(10, 0.25); standard error 0.5.
  - limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed normal readings.
    - N(μ,v) uses v as variance, not standard deviation.
    - Known population parameters are supplied for the arithmetic examples.
- Item:
  - id: math:example:normal-sampling:case-3
  - title: Known normal model, n=1
  - role: original_guided_example
  - question: Known normal model, n=1
  - setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
  - assumptions:
    - Use exactly the stated case givens: Independent normal readings with population mean μ=0, individual σ=3, subgroup n=1.
  - inputs:
    - description: Independent normal readings with population mean μ=0, individual σ=3, subgroup n=1.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar X)=3^2/1=9
      - reason: Independent averaging divides individual variance by n.
    - Item:
      - index: 2
      - expression: \bar X\sim N(0,9),\quad\mathrm{SE}=\sqrt{9}=3
      - reason: The mean is exactly normal here; the second N parameter is variance.
  - result:
    - conclusion: Exact mean distribution N(0, 9); standard error 3.
  - interpretation: Exact finite-sample normality comes from the normal population assumption, rather than the central limit theorem alone.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Exact mean distribution N(0, 9); standard error 3.
  - limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed normal readings.
    - N(μ,v) uses v as variance, not standard deviation.
    - Known population parameters are supplied for the arithmetic examples.
- Item:
  - id: math:example:normal-sampling:case-4
  - title: Find a subgroup size
  - role: original_guided_example
  - question: Find a subgroup size
  - setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
  - assumptions:
    - Use exactly the stated case givens: Known independent normal readings have σ=2; target mean standard error 0.5.
  - inputs:
    - description: Known independent normal readings have σ=2; target mean standard error 0.5.
  - steps:
    - Item:
      - index: 1
      - expression: 2/\sqrt n=0.5\ \Rightarrow\ \sqrt n=4
      - reason: Invert the standard-error requirement.
    - Item:
      - index: 2
      - expression: n=16
      - reason: Square the root count.
  - result:
    - conclusion: Sixteen independent readings give the stated theoretical standard error.
  - interpretation: This precision result presumes the supplied σ; estimating an unknown σ changes inferential quantities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Sixteen independent readings give the stated theoretical standard error.
  - limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed normal readings.
    - N(μ,v) uses v as variance, not standard deviation.
    - Known population parameters are supplied for the arithmetic examples.
- Item:
  - id: math:example:normal-sampling:case-5
  - title: Normal copies are not independent
  - role: original_guided_example
  - question: Normal copies are not independent
  - setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
  - assumptions:
    - Use exactly the stated case givens: Four recorded values are identical copies of one X∼N(10,4), where 4 denotes variance.
  - inputs:
    - description: Four recorded values are identical copies of one X∼N(10,4), where 4 denotes variance.
  - steps:
    - Item:
      - index: 1
      - expression: \bar X=(X+X+X+X)/4=X
      - reason: Averaging copies preserves the original random variable.
    - Item:
      - index: 2
      - expression: \operatorname{Var}(\bar X)=4\ne4/4
      - reason: The independent-reading variance reduction is unavailable.
  - result:
    - conclusion: The copied mean still has distribution N(10,4).
  - interpretation: Normality by itself does not supply independence or additional information from duplicate records.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The copied mean still has distribution N(10,4).
  - limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed normal readings.
    - N(μ,v) uses v as variance, not standard deviation.
    - Known population parameters are supplied for the arithmetic examples.

## Glossary

- Item:
  - id: local-prep-normal-sampling-normal-sample
  - title: Normal random sample
  - definition: Independent observations with a common normal distribution.
  - example: Four independent N(10,4) readings have an N(10,1) mean.
  - symbols:
    []
- Item:
  - id: local-prep-normal-sampling-sampling-variance
  - title: Sampling variance
  - definition: Variance of a statistic across repetitions of a declared sampling process.
  - example: The mean variance is σ²/n for the stated iid model.
  - symbols:
    []
- Item:
  - id: local-prep-normal-sampling-normal-parameter-convention
  - title: Normal parameter convention
  - definition: An explicit choice of what the distribution parameters represent.
  - example: In N(10,4) here, 4 is variance and the standard deviation is 2.
  - symbols:
    []
- Item:
  - id: local-prep-normal-sampling-distribution-mark
  - title: Distributed-as relation
  - definition: The relation X∼N(μ,v) states the probability law of X, with mean μ and variance v under this guide’s convention. Here ∼ does not mean numerical approximation or asymptotic equivalence.
  - example: The normal sample mean has X̄∼N(μ,σ²/n) exactly under the declared iid normal model.
  - symbols:
    - \sim
    - ∼

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:observations
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:normal-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:sampling-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:normal-sampling
- renderer id: normal-sampling-visual-model
- renderer version: 1
- model id: normal-sampling-visual-model
- model revision: 1
- expression id: ast:normal-sampling:expression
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
      - case-1: Known normal model, n=4
      - case-2: Known normal model, n=16
      - case-3: Known normal model, n=1
      - case-4: Find a subgroup size
      - case-5: Normal copies are not independent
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
  - The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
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
  - prompt: When is the sampling distribution of a mean exactly normal?
  - answer: If readings are independent and normally distributed with a common mean and variance, their arithmetic mean is exactly normal at every positive integer sample size. Its variance is the individual variance divided by n; this claim requires more than normal-looking individual values.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Known normal model, n=4
  - mapping: Exact finite-sample normality comes from the normal population assumption, rather than the central limit theorem alone.
  - limitations: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - evidence kind: constructed_example
  - example ref: math:example:normal-sampling:case-1
- Item:
  - context: Known normal model, n=16
  - mapping: Exact finite-sample normality comes from the normal population assumption, rather than the central limit theorem alone.
  - limitations: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
  - evidence kind: constructed_example
  - example ref: math:example:normal-sampling:case-2

## Source Refs

- source:local-completion:normal-sampling

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:normal-sampling. [Original offline authoring: Normal sampling](). Locator: content/planning/local-physical-preparation-completion.json · normal-sampling. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
