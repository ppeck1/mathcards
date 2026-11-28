---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:statistical-quality-control", "id": "math:concept:statistical-quality-control", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:statistical-quality-control", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cc3af438e246ed0a1b5c95be8218368df9aa827f6cee369621705cc7378c6fcc"}, "purpose": "When does a running average depart from a stable reference model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cc3af438e246ed0a1b5c95be8218368df9aa827f6cee369621705cc7378c6fcc", "status": "draft", "title": "Statistical quality control", "topics": ["mathematics", "statistics", "statistical quality control"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Statistical quality control

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:statistical-quality-control; revision 0.1.0-draft. Setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions. Expression: $\mathrm{LCL}=\mu-3\sigma/\sqrt n,\qquad \mathrm{UCL}=\mu+3\sigma/\sqrt n$. Conditions required for a defined value (a case may test their violation): The numerical illustration assumes independent normal observations and known stable reference parameters. Subgroups and reference parameters are specified before examining the plotted result. Estimated parameters, serial dependence and nonnormal data need an appropriate chart model. Scope: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.

## Schema Version

0.1.0

## Id

math:concept:statistical-quality-control

## Slug

statistical-quality-control

## Type

concept

## Title

Statistical quality control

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

- statistical quality control

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

When does a running average depart from a stable reference model?

## Meaning

A control chart compares a process summary against limits derived from a declared stable model. For independent normal measurements with known mean and standard deviation, a subgroup mean has standard error σ/√n, making its limits depend on subgroup size.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:normal-distribution
  - math:concept:sampling-distribution
- depth:
  []

## Definition

- setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
- formal latex: \mathrm{LCL}=\mu-3\sigma/\sqrt n,\qquad \mathrm{UCL}=\mu+3\sigma/\sqrt n
- signature:
  - \mu: known stable reference mean
  - \sigma: known individual standard deviation
  - n: independent observations per subgroup
  - \mathrm{LCL},\mathrm{UCL}: lower and upper reference control limits
  - \bar x: observed subgroup arithmetic mean
  - \bar X: random subgroup-mean statistic across repeated samples
  - X: single random reading copied four times in the dependence counterexample
  - SE: standard error: standard deviation of the subgroup mean under the declared sampling model
  - SD: standard deviation of the specified random variable or statistic
- conditions:
  - The numerical illustration assumes independent normal observations and known stable reference parameters.
  - Subgroups and reference parameters are specified before examining the plotted result.
  - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
- domain notes: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:statistical-quality-control

## Grammar

- pronunciation: Statistical quality control
- expression latex: \mathrm{LCL}=\mu-3\sigma/\sqrt n,\qquad \mathrm{UCL}=\mu+3\sigma/\sqrt n
- formation rule: A control chart compares a process summary against limits derived from a declared stable model. For independent normal measurements with known mean and standard deviation, a subgroup mean has standard error σ/√n, making its limits depend on subgroup size.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mu
    - role: known stable reference mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma
    - role: known individual standard deviation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: independent observations per subgroup
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathrm{LCL},\mathrm{UCL}
    - role: lower and upper reference control limits
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar x
    - role: observed subgroup arithmetic mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X
    - role: random subgroup-mean statistic across repeated samples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: single random reading copied four times in the dependence counterexample
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SE
    - role: standard error: standard deviation of the subgroup mean under the declared sampling model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SD
    - role: standard deviation of the specified random variable or statistic
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:statistical-quality-control:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathrm{LCL}=\mu-3\sigma/\sqrt n,\qquad \mathrm{UCL}=\mu+3\sigma/\sqrt n
      - scope ref: scope:statistical-quality-control
  - scopes:
    - Item:
      - id: scope:statistical-quality-control
      - kind: guidedConcept
      - domain condition: The numerical illustration assumes independent normal observations and known stable reference parameters. Subgroups and reference parameters are specified before examining the plotted result. Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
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
  - claim: State the stable model mean and individual variability.
  - status: author-derived guided explanation; review pending
  - conditions: The numerical illustration assumes independent normal observations and known stable reference parameters. Subgroups and reference parameters are specified before examining the plotted result. Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
  - derivation: \mu,\sigma
- Item:
  - claim: Independent averaging reduces the standard deviation.
  - status: author-derived guided explanation; review pending
  - conditions: The numerical illustration assumes independent normal observations and known stable reference parameters. Subgroups and reference parameters are specified before examining the plotted result. Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
  - derivation: \mathrm{SE}(\bar x)=\sigma/\sqrt n
- Item:
  - claim: Read the observed mean against the declared three-standard-error band.
  - status: author-derived guided explanation; review pending
  - conditions: The numerical illustration assumes independent normal observations and known stable reference parameters. Subgroups and reference parameters are specified before examining the plotted result. Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
  - derivation: \mu\pm3\sigma/\sqrt n

## Examples

- Item:
  - id: math:example:statistical-quality-control:case-1
  - title: Mean of 1 items
  - role: original_guided_example
  - question: Mean of 1 items
  - setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
  - assumptions:
    - Use exactly the stated case givens: Known stable reference μ=100 units, individual σ=6 units; independent normal observations; subgroup size 1, observed mean 110.
  - inputs:
    - description: Known stable reference μ=100 units, individual σ=6 units; independent normal observations; subgroup size 1, observed mean 110.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{SE}=6/\sqrt{1}=6
      - reason: Scale individual variation to the subgroup mean.
    - Item:
      - index: 2
      - expression: \mathrm{LCL}=100-3(6)=82,\quad \mathrm{UCL}=118
      - reason: Place three-standard-error limits around the declared reference mean.
  - result:
    - conclusion: Mean 110 is inside [82, 118].
  - interpretation: An outside point is a signal for investigation under the reference model, not a diagnosis of its cause. Control limits are not customer specification limits.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean 110 is inside [82, 118].
  - limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The numerical illustration assumes independent normal observations and known stable reference parameters.
    - Subgroups and reference parameters are specified before examining the plotted result.
    - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
- Item:
  - id: math:example:statistical-quality-control:case-2
  - title: Mean of 4 items
  - role: original_guided_example
  - question: Mean of 4 items
  - setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
  - assumptions:
    - Use exactly the stated case givens: Known stable reference μ=100 units, individual σ=6 units; independent normal observations; subgroup size 4, observed mean 111.
  - inputs:
    - description: Known stable reference μ=100 units, individual σ=6 units; independent normal observations; subgroup size 4, observed mean 111.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{SE}=6/\sqrt{4}=3
      - reason: Scale individual variation to the subgroup mean.
    - Item:
      - index: 2
      - expression: \mathrm{LCL}=100-3(3)=91,\quad \mathrm{UCL}=109
      - reason: Place three-standard-error limits around the declared reference mean.
  - result:
    - conclusion: Mean 111 is outside [91, 109].
  - interpretation: An outside point is a signal for investigation under the reference model, not a diagnosis of its cause. Control limits are not customer specification limits.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean 111 is outside [91, 109].
  - limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The numerical illustration assumes independent normal observations and known stable reference parameters.
    - Subgroups and reference parameters are specified before examining the plotted result.
    - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
- Item:
  - id: math:example:statistical-quality-control:case-3
  - title: Mean of 9 items
  - role: original_guided_example
  - question: Mean of 9 items
  - setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
  - assumptions:
    - Use exactly the stated case givens: Known stable reference μ=100 units, individual σ=6 units; independent normal observations; subgroup size 9, observed mean 95.
  - inputs:
    - description: Known stable reference μ=100 units, individual σ=6 units; independent normal observations; subgroup size 9, observed mean 95.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{SE}=6/\sqrt{9}=2
      - reason: Scale individual variation to the subgroup mean.
    - Item:
      - index: 2
      - expression: \mathrm{LCL}=100-3(2)=94,\quad \mathrm{UCL}=106
      - reason: Place three-standard-error limits around the declared reference mean.
  - result:
    - conclusion: Mean 95 is inside [94, 106].
  - interpretation: An outside point is a signal for investigation under the reference model, not a diagnosis of its cause. Control limits are not customer specification limits.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean 95 is inside [94, 106].
  - limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The numerical illustration assumes independent normal observations and known stable reference parameters.
    - Subgroups and reference parameters are specified before examining the plotted result.
    - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
- Item:
  - id: math:example:statistical-quality-control:case-4
  - title: Choose subgroup size from a limit width
  - role: original_guided_example
  - question: Choose subgroup size from a limit width
  - setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
  - assumptions:
    - Use exactly the stated case givens: Known independent normal reference μ=100, σ=6; require three-standard-error half-width 3 units.
  - inputs:
    - description: Known independent normal reference μ=100, σ=6; require three-standard-error half-width 3 units.
  - steps:
    - Item:
      - index: 1
      - expression: 3\sigma/\sqrt n=3\ \Rightarrow\ \sqrt n=6
      - reason: Invert the stated limit-width relation.
    - Item:
      - index: 2
      - expression: n=36,\quad[\mathrm{LCL},\mathrm{UCL}]=[97,103]
      - reason: Square the required root sample size and write the limits.
  - result:
    - conclusion: A subgroup size of 36 gives the requested theoretical width.
  - interpretation: The calculation presumes independent observations and known parameters; it is not a sampling-plan recommendation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A subgroup size of 36 gives the requested theoretical width.
  - limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The numerical illustration assumes independent normal observations and known stable reference parameters.
    - Subgroups and reference parameters are specified before examining the plotted result.
    - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.
- Item:
  - id: math:example:statistical-quality-control:case-5
  - title: Perfect dependence breaks √n scaling
  - role: original_guided_example
  - question: Perfect dependence breaks √n scaling
  - setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
  - assumptions:
    - Use exactly the stated case givens: Four measurements are exact copies of one normal reading with standard deviation 6, rather than four independent readings.
  - inputs:
    - description: Four measurements are exact copies of one normal reading with standard deviation 6, rather than four independent readings.
  - steps:
    - Item:
      - index: 1
      - expression: \bar X=(X+X+X+X)/4=X
      - reason: Averaging copies changes no random information.
    - Item:
      - index: 2
      - expression: \mathrm{SD}(\bar X)=6\ne6/\sqrt4=3
      - reason: The actual mean standard deviation remains the individual one.
  - result:
    - conclusion: Independent-data limits would be too narrow.
  - interpretation: Serial or shared-source dependence must be modeled; repeated copies do not provide independent averaging precision.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Independent-data limits would be too narrow.
  - limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The numerical illustration assumes independent normal observations and known stable reference parameters.
    - Subgroups and reference parameters are specified before examining the plotted result.
    - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.

## Glossary

- Item:
  - id: local-statistical-quality-control-control-limit
  - title: Control limit
  - definition: A reference boundary derived from a process-monitoring model.
  - example: For μ=100, σ=6 and n=4, the limits are 91 and 109.
  - symbols:
    []
- Item:
  - id: local-statistical-quality-control-subgroup
  - title: Rational subgroup
  - definition: A group of observations whose summary is monitored together under a stated sampling plan.
  - example: Four observations contribute one plotted mean.
  - symbols:
    []
- Item:
  - id: local-statistical-quality-control-special-cause-signal
  - title: Monitoring signal
  - definition: A result flagged as unusual under the declared stable model.
  - example: A mean 111 falls outside limits 91 to 109 without identifying why.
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

- component id: component:statistical-quality-control
- renderer id: statistical-quality-control-visual-model
- renderer version: 1
- model id: statistical-quality-control-visual-model
- model revision: 1
- expression id: ast:statistical-quality-control:expression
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
      - case-1: Mean of 1 items
      - case-2: Mean of 4 items
      - case-3: Mean of 9 items
      - case-4: Choose subgroup size from a limit width
      - case-5: Perfect dependence breaks √n scaling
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
  - These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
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
  - prompt: When does a running average depart from a stable reference model?
  - answer: A control chart compares a process summary against limits derived from a declared stable model. For independent normal measurements with known mean and standard deviation, a subgroup mean has standard error σ/√n, making its limits depend on subgroup size.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Mean of 1 items
  - mapping: An outside point is a signal for investigation under the reference model, not a diagnosis of its cause. Control limits are not customer specification limits.
  - limitations: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - evidence kind: constructed_example
  - example ref: math:example:statistical-quality-control:case-1
- Item:
  - context: Mean of 4 items
  - mapping: An outside point is a signal for investigation under the reference model, not a diagnosis of its cause. Control limits are not customer specification limits.
  - limitations: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
  - evidence kind: constructed_example
  - example ref: math:example:statistical-quality-control:case-2

## Source Refs

- source:local-completion:statistical-quality-control

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:statistical-quality-control. [Original offline authoring: Statistical quality control](). Locator: content/planning/local-physical-completion.json · statistical-quality-control. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
