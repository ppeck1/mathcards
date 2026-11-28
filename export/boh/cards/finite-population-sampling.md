---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:finite-population-sampling", "id": "math:concept:finite-population-sampling", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:finite-population-sampling", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1c88e132a024c42f2aff5ac23b8399f3f8926857e95fd105efdcab3142d5365b"}, "purpose": "How does sampling without replacement change uncertainty?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1c88e132a024c42f2aff5ac23b8399f3f8926857e95fd105efdcab3142d5365b", "status": "draft", "title": "Finite-population sampling", "topics": ["mathematics", "statistics", "finite population sampling"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Finite-population sampling

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:finite-population-sampling; revision 0.1.0-draft. Setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected. Expression: $E[X]=nK/N,\qquad \operatorname{Var}(X)=n\frac KN\left(1-\frac KN\right)\frac{N-n}{N-1}$. Conditions required for a defined value (a case may test their violation): A uniform random subset of n distinct population units, with 0≤n≤N and N>1. The marked property is fixed for each population unit. Replacement sampling uses a different joint model. Scope: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.

## Schema Version

0.1.0

## Id

math:concept:finite-population-sampling

## Slug

finite-population-sampling

## Type

concept

## Title

Finite-population sampling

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

- finite population sampling

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does sampling without replacement change uncertainty?

## Meaning

A simple random sample without replacement is a uniformly selected subset of a finite population. Its marked-unit count has the hypergeometric mean and variance; sampling a large fraction of the population reduces uncertainty compared with independent replacement draws.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:observations
  - math:concept:probability
  - math:concept:sampling-distribution
- depth:
  []

## Definition

- setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
- formal latex: E[X]=nK/N,\qquad \operatorname{Var}(X)=n\frac KN\left(1-\frac KN\right)\frac{N-n}{N-1}
- signature:
  - N: finite population size, greater than one
  - K: number of marked population units
  - n: size of the simple random sample without replacement
  - X: number of marked units in the sample
  - E: expectation of its random-variable argument
  - \operatorname{Var}: variance of its random-variable argument
  - p: fixed marked-unit population fraction K/N
- conditions:
  - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
  - The marked property is fixed for each population unit.
  - Replacement sampling uses a different joint model.
- domain notes: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:finite-population-sampling

## Grammar

- pronunciation: Finite-population sampling
- expression latex: E[X]=nK/N,\qquad \operatorname{Var}(X)=n\frac KN\left(1-\frac KN\right)\frac{N-n}{N-1}
- formation rule: A simple random sample without replacement is a uniformly selected subset of a finite population. Its marked-unit count has the hypergeometric mean and variance; sampling a large fraction of the population reduces uncertainty compared with independent replacement draws.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: N
    - role: finite population size, greater than one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: K
    - role: number of marked population units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: size of the simple random sample without replacement
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: number of marked units in the sample
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E
    - role: expectation of its random-variable argument
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \operatorname{Var}
    - role: variance of its random-variable argument
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: fixed marked-unit population fraction K/N
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:finite-population-sampling:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: E[X]=nK/N,\qquad \operatorname{Var}(X)=n\frac KN\left(1-\frac KN\right)\frac{N-n}{N-1}
      - scope ref: scope:finite-population-sampling
  - scopes:
    - Item:
      - id: scope:finite-population-sampling
      - kind: guidedConcept
      - domain condition: A uniform random subset of n distinct population units, with 0≤n≤N and N>1. The marked property is fixed for each population unit. Replacement sampling uses a different joint model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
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
  - claim: Population size and marked count determine the population share.
  - status: author-derived guided explanation; review pending
  - conditions: A uniform random subset of n distinct population units, with 0≤n≤N and N>1. The marked property is fixed for each population unit. Replacement sampling uses a different joint model.
  - derivation: p=K/N
- Item:
  - claim: The expected sample count scales with n.
  - status: author-derived guided explanation; review pending
  - conditions: A uniform random subset of n distinct population units, with 0≤n≤N and N>1. The marked property is fixed for each population unit. Replacement sampling uses a different joint model.
  - derivation: E[X]=np
- Item:
  - claim: Without-replacement dependence contributes the finite-population factor.
  - status: author-derived guided explanation; review pending
  - conditions: A uniform random subset of n distinct population units, with 0≤n≤N and N>1. The marked property is fixed for each population unit. Replacement sampling uses a different joint model.
  - derivation: \operatorname{Var}(X)=n\cdot p\cdot(1-p)(N-n)/(N-1)

## Examples

- Item:
  - id: math:example:finite-population-sampling:case-1
  - title: Draw 2 without replacement
  - role: original_guided_example
  - question: Draw 2 without replacement
  - setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
  - assumptions:
    - Use exactly the stated case givens: Ten distinguishable population units contain four marked ones; a simple random subset of n=2 is drawn without replacement; X counts marked units.
  - inputs:
    - description: Ten distinguishable population units contain four marked ones; a simple random subset of n=2 is drawn without replacement; X counts marked units.
  - steps:
    - Item:
      - index: 1
      - expression: E[X]=2(4/10)=0.8
      - reason: The expected marked count equals sample size times the population marked fraction.
    - Item:
      - index: 2
      - expression: \operatorname{Var}(X)=2(0.4)(0.6)(10-2)/9=0.426667
      - reason: Include the finite-population correction in the count variance.
  - result:
    - conclusion: Expected marked count 0.8; count variance 0.426667.
  - interpretation: At a full census the marked count is fixed at four, so its sampling variance is zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Expected marked count 0.8; count variance 0.426667.
  - limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
    - The marked property is fixed for each population unit.
    - Replacement sampling uses a different joint model.
- Item:
  - id: math:example:finite-population-sampling:case-2
  - title: Draw 5 without replacement
  - role: original_guided_example
  - question: Draw 5 without replacement
  - setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
  - assumptions:
    - Use exactly the stated case givens: Ten distinguishable population units contain four marked ones; a simple random subset of n=5 is drawn without replacement; X counts marked units.
  - inputs:
    - description: Ten distinguishable population units contain four marked ones; a simple random subset of n=5 is drawn without replacement; X counts marked units.
  - steps:
    - Item:
      - index: 1
      - expression: E[X]=5(4/10)=2
      - reason: The expected marked count equals sample size times the population marked fraction.
    - Item:
      - index: 2
      - expression: \operatorname{Var}(X)=5(0.4)(0.6)(10-5)/9=0.666667
      - reason: Include the finite-population correction in the count variance.
  - result:
    - conclusion: Expected marked count 2; count variance 0.666667.
  - interpretation: At a full census the marked count is fixed at four, so its sampling variance is zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Expected marked count 2; count variance 0.666667.
  - limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
    - The marked property is fixed for each population unit.
    - Replacement sampling uses a different joint model.
- Item:
  - id: math:example:finite-population-sampling:case-3
  - title: Draw 10 without replacement
  - role: original_guided_example
  - question: Draw 10 without replacement
  - setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
  - assumptions:
    - Use exactly the stated case givens: Ten distinguishable population units contain four marked ones; a simple random subset of n=10 is drawn without replacement; X counts marked units.
  - inputs:
    - description: Ten distinguishable population units contain four marked ones; a simple random subset of n=10 is drawn without replacement; X counts marked units.
  - steps:
    - Item:
      - index: 1
      - expression: E[X]=10(4/10)=4
      - reason: The expected marked count equals sample size times the population marked fraction.
    - Item:
      - index: 2
      - expression: \operatorname{Var}(X)=10(0.4)(0.6)(10-10)/9=0
      - reason: Include the finite-population correction in the count variance.
  - result:
    - conclusion: Expected marked count 4; count variance 0.
  - interpretation: At a full census the marked count is fixed at four, so its sampling variance is zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Expected marked count 4; count variance 0.
  - limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
    - The marked property is fixed for each population unit.
    - Replacement sampling uses a different joint model.
- Item:
  - id: math:example:finite-population-sampling:case-4
  - title: Recover a sample size from an expected count
  - role: original_guided_example
  - question: Recover a sample size from an expected count
  - setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
  - assumptions:
    - Use exactly the stated case givens: Population size N=10 with K=4 marked units; simple random sampling without replacement targets expected marked count 2.
  - inputs:
    - description: Population size N=10 with K=4 marked units; simple random sampling without replacement targets expected marked count 2.
  - steps:
    - Item:
      - index: 1
      - expression: E[X]=n(4/10)=2
      - reason: Write the expected-count target.
    - Item:
      - index: 2
      - expression: n=2/0.4=5
      - reason: Recover a feasible integer sample size not exceeding the population.
  - result:
    - conclusion: Sample size five gives expected marked count two.
  - interpretation: An expectation is an average over possible samples, not a guarantee of two marked units in a particular sample.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Sample size five gives expected marked count two.
  - limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
    - The marked property is fixed for each population unit.
    - Replacement sampling uses a different joint model.
- Item:
  - id: math:example:finite-population-sampling:case-5
  - title: Replacement changes the variance
  - role: original_guided_example
  - question: Replacement changes the variance
  - setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
  - assumptions:
    - Use exactly the stated case givens: Compare five independent draws with replacement against a five-unit simple random subset without replacement; N=10, K=4.
  - inputs:
    - description: Compare five independent draws with replacement against a five-unit simple random subset without replacement; N=10, K=4.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(X_{\mathrm{replacement}})=5(0.4)(0.6)=1.2
      - reason: Independent replacement draws follow the binomial count variance.
    - Item:
      - index: 2
      - expression: \operatorname{Var}(X_{\mathrm{without}})=1.2(5/9)=2/3
      - reason: A finite subset has reduced count variance from the without-replacement design.
  - result:
    - conclusion: Variance 1.2 with replacement, versus 2/3 without.
  - interpretation: The sampling mechanism matters even when both expected counts equal two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Variance 1.2 with replacement, versus 2/3 without.
  - limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
    - The marked property is fixed for each population unit.
    - Replacement sampling uses a different joint model.

## Glossary

- Item:
  - id: local-prep-finite-population-sampling-simple-random-subset
  - title: Simple random subset
  - definition: A subset of a given size selected uniformly from all subsets of that size.
  - example: Every five-parcel subset of the ten-parcel tray has the same model probability.
  - symbols:
    []
- Item:
  - id: local-prep-finite-population-sampling-finite-correction
  - title: Finite-population correction
  - definition: A factor accounting for reduced sampling variation when a substantial population fraction is observed without replacement.
  - example: For count variance here the factor is (N−n)/(N−1).
  - symbols:
    []
- Item:
  - id: local-prep-finite-population-sampling-census
  - title: Census
  - definition: Observation of every member of the declared finite population.
  - example: Selecting all ten units fixes the marked count at four.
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
  - target: math:concept:probability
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

- component id: component:finite-population-sampling
- renderer id: finite-population-sampling-visual-model
- renderer version: 1
- model id: finite-population-sampling-visual-model
- model revision: 1
- expression id: ast:finite-population-sampling:expression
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
      - case-1: Draw 2 without replacement
      - case-2: Draw 5 without replacement
      - case-3: Draw 10 without replacement
      - case-4: Recover a sample size from an expected count
      - case-5: Replacement changes the variance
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
  - The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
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
  - prompt: How does sampling without replacement change uncertainty?
  - answer: A simple random sample without replacement is a uniformly selected subset of a finite population. Its marked-unit count has the hypergeometric mean and variance; sampling a large fraction of the population reduces uncertainty compared with independent replacement draws.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Draw 2 without replacement
  - mapping: At a full census the marked count is fixed at four, so its sampling variance is zero.
  - limitations: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - evidence kind: constructed_example
  - example ref: math:example:finite-population-sampling:case-1
- Item:
  - context: Draw 5 without replacement
  - mapping: At a full census the marked count is fixed at four, so its sampling variance is zero.
  - limitations: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
  - evidence kind: constructed_example
  - example ref: math:example:finite-population-sampling:case-2

## Source Refs

- source:local-completion:finite-population-sampling

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:finite-population-sampling. [Original offline authoring: Finite-population sampling](). Locator: content/planning/local-physical-preparation-completion.json · finite-population-sampling. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
