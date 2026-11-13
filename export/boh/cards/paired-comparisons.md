---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:paired-comparisons", "id": "math:concept:paired-comparisons", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:paired-comparisons", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "858501421f68d79e3ca04d82e056bca95e837257848d7a15aa3ee2b56dd887c4"}, "purpose": "Why should a matched comparison begin with within-unit differences?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "858501421f68d79e3ca04d82e056bca95e837257848d7a15aa3ee2b56dd887c4", "status": "draft", "title": "Paired comparisons", "topics": ["mathematics", "statistics", "paired comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Paired comparisons

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:paired-comparisons; revision 0.1.0-draft. Setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized. Expression: $d_i=y_{i,\mathrm{after}}-y_{i,\mathrm{before}},\quad \bar d=\frac1n\sum_i d_i,\quad \widehat{\mathrm{SE}}=s_d/\sqrt n$. Conditions required for a defined value (a case may test their violation): The matching is known and respected before differences are formed. Pairs are independent of one another for the displayed standard-error estimate. Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions. Scope: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.

## Schema Version

0.1.0

## Id

math:concept:paired-comparisons

## Slug

paired-comparisons

## Type

concept

## Title

Paired comparisons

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

- paired comparisons

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why should a matched comparison begin with within-unit differences?

## Meaning

Paired comparisons retain the link between measurements on the same unit or a deliberately matched pair. Analyzing each within-pair difference preserves that dependence; uncertainty is then estimated across independent pairs rather than by pretending every measurement is independent.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:observations
  - math:concept:point-estimation
  - math:concept:two-sample-comparisons
- depth:
  []

## Definition

- setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
- formal latex: d_i=y_{i,\mathrm{after}}-y_{i,\mathrm{before}},\quad \bar d=\frac1n\sum_i d_i,\quad \widehat{\mathrm{SE}}=s_d/\sqrt n
- signature:
  - d i: after-minus-before difference within matched unit i
  - \bar d: observed mean paired difference
  - s d: sample standard deviation of the paired differences
  - n: number of independent pairs, at least two
  - \widehat{\mathrm{SE}}: estimated standard error of the mean paired difference
  - y {i,\mathrm{after}}: after measurement for matched unit i
  - y {i,\mathrm{before}}: before measurement for matched unit i
  - SE: standard error of a statistic; a hat marks that the standard error is estimated
- conditions:
  - The matching is known and respected before differences are formed.
  - Pairs are independent of one another for the displayed standard-error estimate.
  - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
- domain notes: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:paired-comparisons

## Grammar

- pronunciation: Paired comparisons
- expression latex: d_i=y_{i,\mathrm{after}}-y_{i,\mathrm{before}},\quad \bar d=\frac1n\sum_i d_i,\quad \widehat{\mathrm{SE}}=s_d/\sqrt n
- formation rule: Paired comparisons retain the link between measurements on the same unit or a deliberately matched pair. Analyzing each within-pair difference preserves that dependence; uncertainty is then estimated across independent pairs rather than by pretending every measurement is independent.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: d_i
    - role: after-minus-before difference within matched unit i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar d
    - role: observed mean paired difference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: s_d
    - role: sample standard deviation of the paired differences
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: number of independent pairs, at least two
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \widehat{\mathrm{SE}}
    - role: estimated standard error of the mean paired difference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y_{i,\mathrm{after}}
    - role: after measurement for matched unit i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y_{i,\mathrm{before}}
    - role: before measurement for matched unit i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SE
    - role: standard error of a statistic; a hat marks that the standard error is estimated
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:paired-comparisons:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: d_i=y_{i,\mathrm{after}}-y_{i,\mathrm{before}},\quad \bar d=\frac1n\sum_i d_i,\quad \widehat{\mathrm{SE}}=s_d/\sqrt n
      - scope ref: scope:paired-comparisons
  - scopes:
    - Item:
      - id: scope:paired-comparisons
      - kind: guidedConcept
      - domain condition: The matching is known and respected before differences are formed. Pairs are independent of one another for the displayed standard-error estimate. Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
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
  - claim: Subtract readings belonging to the same declared unit.
  - status: author-derived guided explanation; review pending
  - conditions: The matching is known and respected before differences are formed. Pairs are independent of one another for the displayed standard-error estimate. Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
  - derivation: d_i=y_{i,\mathrm{after}}-y_{i,\mathrm{before}}
- Item:
  - claim: The independent units for this summary are the pairs.
  - status: author-derived guided explanation; review pending
  - conditions: The matching is known and respected before differences are formed. Pairs are independent of one another for the displayed standard-error estimate. Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
  - derivation: \bar d=\sum_i d_i/n
- Item:
  - claim: Estimate standard error from the spread of pair differences.
  - status: author-derived guided explanation; review pending
  - conditions: The matching is known and respected before differences are formed. Pairs are independent of one another for the displayed standard-error estimate. Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
  - derivation: \widehat{\mathrm{SE}}=s_d/\sqrt n

## Examples

- Item:
  - id: math:example:paired-comparisons:case-1
  - title: Within-unit changes 2,3,1
  - role: original_guided_example
  - question: Within-unit changes 2,3,1
  - setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
  - assumptions:
    - Use exactly the stated case givens: Declared after-minus-before changes for independently selected matched units: [2, 3, 1], in common outcome units.
  - inputs:
    - description: Declared after-minus-before changes for independently selected matched units: [2, 3, 1], in common outcome units.
  - steps:
    - Item:
      - index: 1
      - expression: \bar d=6/3=2,\quad s_d^2=2/(3-1)=1
      - reason: Summarize the observed within-unit differences, using n−1 for their sample variance.
    - Item:
      - index: 2
      - expression: \widehat{\mathrm{SE}}=s_d/\sqrt n=1/\sqrt{3}\approx0.57735
      - reason: Estimate uncertainty from variation of differences across independent pairs.
  - result:
    - conclusion: Observed mean change 2; estimated standard error 0.57735.
  - interpretation: Zero sample difference variance does not prove the population has no variation; the sample calculation is distinct from a complete inferential claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observed mean change 2; estimated standard error 0.57735.
  - limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The matching is known and respected before differences are formed.
    - Pairs are independent of one another for the displayed standard-error estimate.
    - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
- Item:
  - id: math:example:paired-comparisons:case-2
  - title: Within-unit changes 1,1,3,3
  - role: original_guided_example
  - question: Within-unit changes 1,1,3,3
  - setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
  - assumptions:
    - Use exactly the stated case givens: Declared after-minus-before changes for independently selected matched units: [1, 1, 3, 3], in common outcome units.
  - inputs:
    - description: Declared after-minus-before changes for independently selected matched units: [1, 1, 3, 3], in common outcome units.
  - steps:
    - Item:
      - index: 1
      - expression: \bar d=8/4=2,\quad s_d^2=4/(4-1)=1.33333
      - reason: Summarize the observed within-unit differences, using n−1 for their sample variance.
    - Item:
      - index: 2
      - expression: \widehat{\mathrm{SE}}=s_d/\sqrt n=1.1547/\sqrt{4}\approx0.57735
      - reason: Estimate uncertainty from variation of differences across independent pairs.
  - result:
    - conclusion: Observed mean change 2; estimated standard error 0.57735.
  - interpretation: Zero sample difference variance does not prove the population has no variation; the sample calculation is distinct from a complete inferential claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observed mean change 2; estimated standard error 0.57735.
  - limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The matching is known and respected before differences are formed.
    - Pairs are independent of one another for the displayed standard-error estimate.
    - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
- Item:
  - id: math:example:paired-comparisons:case-3
  - title: Within-unit changes 2,2,2
  - role: original_guided_example
  - question: Within-unit changes 2,2,2
  - setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
  - assumptions:
    - Use exactly the stated case givens: Declared after-minus-before changes for independently selected matched units: [2, 2, 2], in common outcome units.
  - inputs:
    - description: Declared after-minus-before changes for independently selected matched units: [2, 2, 2], in common outcome units.
  - steps:
    - Item:
      - index: 1
      - expression: \bar d=6/3=2,\quad s_d^2=0/(3-1)=0
      - reason: Summarize the observed within-unit differences, using n−1 for their sample variance.
    - Item:
      - index: 2
      - expression: \widehat{\mathrm{SE}}=s_d/\sqrt n=0/\sqrt{3}\approx0
      - reason: Estimate uncertainty from variation of differences across independent pairs.
  - result:
    - conclusion: Observed mean change 2; estimated standard error 0.
  - interpretation: Zero sample difference variance does not prove the population has no variation; the sample calculation is distinct from a complete inferential claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observed mean change 2; estimated standard error 0.
  - limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The matching is known and respected before differences are formed.
    - Pairs are independent of one another for the displayed standard-error estimate.
    - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
- Item:
  - id: math:example:paired-comparisons:case-4
  - title: Recover one paired difference
  - role: original_guided_example
  - question: Recover one paired difference
  - setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
  - assumptions:
    - Use exactly the stated case givens: Three matched units have mean change 2; two differences are 1 and 2.
  - inputs:
    - description: Three matched units have mean change 2; two differences are 1 and 2.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i d_i=3(2)=6
      - reason: Recover the total change implied by the mean.
    - Item:
      - index: 2
      - expression: d_3=6-1-2=3
      - reason: Subtract the known matched-unit contributions.
  - result:
    - conclusion: Third difference 3 outcome units.
  - interpretation: The unit-level pairing must already be known; this algebra does not reconstruct a lost matching map.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Third difference 3 outcome units.
  - limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The matching is known and respected before differences are formed.
    - Pairs are independent of one another for the displayed standard-error estimate.
    - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.
- Item:
  - id: math:example:paired-comparisons:case-5
  - title: Wrong matching changes uncertainty
  - role: original_guided_example
  - question: Wrong matching changes uncertainty
  - setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
  - assumptions:
    - Use exactly the stated case givens: True pairs are before (0,10), after (1,11). Compare the correct differences (1,1) with incorrectly swapped after-values giving (11,−9).
  - inputs:
    - description: True pairs are before (0,10), after (1,11). Compare the correct differences (1,1) with incorrectly swapped after-values giving (11,−9).
  - steps:
    - Item:
      - index: 1
      - expression: \bar d_{\mathrm{correct}}=\bar d_{\mathrm{wrong}}=1
      - reason: Both pairings preserve the overall difference of group means.
    - Item:
      - index: 2
      - expression: s^2_{d,\mathrm{correct}}=0,\quad s^2_{d,\mathrm{wrong}}=[10^2+(-10)^2]/1=200
      - reason: The incorrect pairing changes within-pair covariance and hence difference variability.
  - result:
    - conclusion: Mean change is unchanged, but estimated paired standard error changes from 0 to 10.
  - interpretation: Matching is part of the design. A preserved mean does not make arbitrary pairing legitimate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean change is unchanged, but estimated paired standard error changes from 0 to 10.
  - limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The matching is known and respected before differences are formed.
    - Pairs are independent of one another for the displayed standard-error estimate.
    - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.

## Glossary

- Item:
  - id: local-prep-paired-comparisons-matched-pair
  - title: Matched pair
  - definition: Two linked observations whose relationship is part of the measurement or study design.
  - example: A tagged object’s before and after readings form one pair.
  - symbols:
    []
- Item:
  - id: local-prep-paired-comparisons-difference-score
  - title: Difference score
  - definition: A signed within-pair subtraction in a declared orientation.
  - example: After 12 minus before 10 gives change +2.
  - symbols:
    []
- Item:
  - id: local-prep-paired-comparisons-independent-pairs
  - title: Independent pairs premise
  - definition: Independence across pair units while allowing dependence between the two measurements inside each pair.
  - example: Three distinct independently selected objects supply three pair-level changes.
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
  - target: math:concept:observations
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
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
  - target: math:concept:two-sample-comparisons
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:paired-comparisons
- renderer id: paired-comparisons-visual-model
- renderer version: 1
- model id: paired-comparisons-visual-model
- model revision: 1
- expression id: ast:paired-comparisons:expression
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
      - case-1: Within-unit changes 2,3,1
      - case-2: Within-unit changes 1,1,3,3
      - case-3: Within-unit changes 2,2,2
      - case-4: Recover one paired difference
      - case-5: Wrong matching changes uncertainty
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
  - Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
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
  - prompt: Why should a matched comparison begin with within-unit differences?
  - answer: Paired comparisons retain the link between measurements on the same unit or a deliberately matched pair. Analyzing each within-pair difference preserves that dependence; uncertainty is then estimated across independent pairs rather than by pretending every measurement is independent.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Within-unit changes 2,3,1
  - mapping: Zero sample difference variance does not prove the population has no variation; the sample calculation is distinct from a complete inferential claim.
  - limitations: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - evidence kind: constructed_example
  - example ref: math:example:paired-comparisons:case-1
- Item:
  - context: Within-unit changes 1,1,3,3
  - mapping: Zero sample difference variance does not prove the population has no variation; the sample calculation is distinct from a complete inferential claim.
  - limitations: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
  - evidence kind: constructed_example
  - example ref: math:example:paired-comparisons:case-2

## Source Refs

- source:local-completion:paired-comparisons

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:paired-comparisons. [Original offline authoring: Paired comparisons](). Locator: content/planning/local-physical-preparation-completion.json · paired-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
