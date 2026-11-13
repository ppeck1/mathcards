---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:degrees-of-freedom", "id": "math:concept:degrees-of-freedom", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:degrees-of-freedom", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "69e82d986c15263c0bce0aeb62dbff5a781783a7f5054d72400d92234e6d26f7"}, "purpose": "How many residuals can vary independently after fitting a mean?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "69e82d986c15263c0bce0aeb62dbff5a781783a7f5054d72400d92234e6d26f7", "status": "draft", "title": "Degrees of freedom", "topics": ["mathematics", "statistics", "degrees of freedom"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Degrees of freedom

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:degrees-of-freedom; revision 0.1.0-draft. Setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean. Expression: $\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad \nu=n-1$. Conditions required for a defined value (a case may test their violation): At least two observations; one fitted mean and no other fitted parameters. Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation. Scope: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.

## Schema Version

0.1.0

## Id

math:concept:degrees-of-freedom

## Slug

degrees-of-freedom

## Type

concept

## Title

Degrees of freedom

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

- degrees of freedom

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

How many residuals can vary independently after fitting a mean?

## Meaning

Degrees of freedom count independent directions remaining after constraints are imposed. Subtracting a fitted mean from n observations forces their residuals to sum to zero, leaving n−1 freely varying residual coordinates.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:population-sample
  - math:concept:variance
- depth:
  []

## Definition

- setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
- formal latex: \sum_{i=1}^{n}(x_i-\bar x)=0,\qquad \nu=n-1
- signature:
  - x i: observation i
  - \bar x: sample arithmetic mean
  - n: number of observations
  - \nu: residual degrees of freedom
  - p: number of independently fitted linear-model coefficients in the full-rank example
  - e i: residual relative to the stated fitted or external center
- conditions:
  - At least two observations; one fitted mean and no other fitted parameters.
  - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
- domain notes: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:degrees-of-freedom

## Grammar

- pronunciation: Degrees of freedom
- expression latex: \sum_{i=1}^{n}(x_i-\bar x)=0,\qquad \nu=n-1
- formation rule: Degrees of freedom count independent directions remaining after constraints are imposed. Subtracting a fitted mean from n observations forces their residuals to sum to zero, leaving n−1 freely varying residual coordinates.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x_i
    - role: observation i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar x
    - role: sample arithmetic mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: number of observations
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \nu
    - role: residual degrees of freedom
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: number of independently fitted linear-model coefficients in the full-rank example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: e_i
    - role: residual relative to the stated fitted or external center
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:degrees-of-freedom:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \sum_{i=1}^{n}(x_i-\bar x)=0,\qquad \nu=n-1
      - scope ref: scope:degrees-of-freedom
  - scopes:
    - Item:
      - id: scope:degrees-of-freedom
      - kind: guidedConcept
      - domain condition: At least two observations; one fitted mean and no other fitted parameters. Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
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
  - claim: The sample itself supplies one estimated location.
  - status: author-derived guided explanation; review pending
  - conditions: At least two observations; one fitted mean and no other fitted parameters. Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
  - derivation: \bar x=\frac1n\sum_i x_i
- Item:
  - claim: Centering makes the residual sum exactly zero.
  - status: author-derived guided explanation; review pending
  - conditions: At least two observations; one fitted mean and no other fitted parameters. Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
  - derivation: \sum_i(x_i-\bar x)=0
- Item:
  - claim: One independent linear constraint removes one direction.
  - status: author-derived guided explanation; review pending
  - conditions: At least two observations; one fitted mean and no other fitted parameters. Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
  - derivation: \nu=n-1

## Examples

- Item:
  - id: math:example:degrees-of-freedom:case-1
  - title: 2 readings, one fitted mean
  - role: original_guided_example
  - question: 2 readings, one fitted mean
  - setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
  - assumptions:
    - Use exactly the stated case givens: Readings [2, 4]; fit only their arithmetic mean.
  - inputs:
    - description: Readings [2, 4]; fit only their arithmetic mean.
  - steps:
    - Item:
      - index: 1
      - expression: \bar x=6/2=3
      - reason: Estimate one common location from these readings.
    - Item:
      - index: 2
      - expression: \sum_{i=1}^{2}(x_i-\bar x)=0;\quad \nu=2-1=1
      - reason: The residual-sum constraint determines the last residual once the others are set.
  - result:
    - conclusion: One residual degree of freedom; the second centered residual is fixed as the negative of the first.
  - interpretation: The residuals [-1.0, 1.0] have one linear constraint. This count alone does not guarantee an unbiased variance model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One residual degree of freedom; the second centered residual is fixed as the negative of the first.
  - limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - At least two observations; one fitted mean and no other fitted parameters.
    - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
- Item:
  - id: math:example:degrees-of-freedom:case-2
  - title: 3 readings, one fitted mean
  - role: original_guided_example
  - question: 3 readings, one fitted mean
  - setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
  - assumptions:
    - Use exactly the stated case givens: Readings [2, 4, 6]; fit only their arithmetic mean.
  - inputs:
    - description: Readings [2, 4, 6]; fit only their arithmetic mean.
  - steps:
    - Item:
      - index: 1
      - expression: \bar x=12/3=4
      - reason: Estimate one common location from these readings.
    - Item:
      - index: 2
      - expression: \sum_{i=1}^{3}(x_i-\bar x)=0;\quad \nu=3-1=2
      - reason: The residual-sum constraint determines the last residual once the others are set.
  - result:
    - conclusion: 2 residual degrees of freedom.
  - interpretation: The residuals [-2.0, 0.0, 2.0] have one linear constraint. This count alone does not guarantee an unbiased variance model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2 residual degrees of freedom.
  - limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - At least two observations; one fitted mean and no other fitted parameters.
    - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
- Item:
  - id: math:example:degrees-of-freedom:case-3
  - title: 4 readings, one fitted mean
  - role: original_guided_example
  - question: 4 readings, one fitted mean
  - setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
  - assumptions:
    - Use exactly the stated case givens: Readings [1, 3, 5, 7]; fit only their arithmetic mean.
  - inputs:
    - description: Readings [1, 3, 5, 7]; fit only their arithmetic mean.
  - steps:
    - Item:
      - index: 1
      - expression: \bar x=16/4=4
      - reason: Estimate one common location from these readings.
    - Item:
      - index: 2
      - expression: \sum_{i=1}^{4}(x_i-\bar x)=0;\quad \nu=4-1=3
      - reason: The residual-sum constraint determines the last residual once the others are set.
  - result:
    - conclusion: 3 residual degrees of freedom.
  - interpretation: The residuals [-3.0, -1.0, 1.0, 3.0] have one linear constraint. This count alone does not guarantee an unbiased variance model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 3 residual degrees of freedom.
  - limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - At least two observations; one fitted mean and no other fitted parameters.
    - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
- Item:
  - id: math:example:degrees-of-freedom:case-4
  - title: A center fixed before sampling
  - role: original_guided_example
  - question: A center fixed before sampling
  - setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
  - assumptions:
    - Use exactly the stated case givens: Four new readings are compared with an externally known reference 5; no parameter is estimated from these readings.
  - inputs:
    - description: Four new readings are compared with an externally known reference 5; no parameter is estimated from these readings.
  - steps:
    - Item:
      - index: 1
      - expression: e_i=x_i-5
      - reason: Subtract the fixed reference rather than the new sample mean.
    - Item:
      - index: 2
      - expression: \nu=4-0=4
      - reason: No fitted parameter imposes a residual-sum constraint on the four new readings.
  - result:
    - conclusion: Four independent residual coordinates under this known-center model.
  - interpretation: The n−1 rule changes because the center was not fitted from the new data; residuals need not sum to zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Four independent residual coordinates under this known-center model.
  - limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - At least two observations; one fitted mean and no other fitted parameters.
    - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.
- Item:
  - id: math:example:degrees-of-freedom:case-5
  - title: Fitting a full-rank line
  - role: original_guided_example
  - question: Fitting a full-rank line
  - setting: A fictional packing team measures several identical reference blocks, then centers the readings around their own mean.
  - assumptions:
    - Use exactly the stated case givens: Five observations are fitted by an intercept and one nonconstant predictor; the two design columns are linearly independent.
  - inputs:
    - description: Five observations are fitted by an intercept and one nonconstant predictor; the two design columns are linearly independent.
  - steps:
    - Item:
      - index: 1
      - expression: p=2
      - reason: Count the two independently fitted coefficients.
    - Item:
      - index: 2
      - expression: \nu=n-p=5-2=3
      - reason: For a full-rank linear least-squares fit, subtract design rank from observation count.
  - result:
    - conclusion: Three residual degrees of freedom.
  - interpretation: Counting fitted coefficients requires full rank; a constant predictor duplicating the intercept would not remove another independent direction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Three residual degrees of freedom.
  - limits: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - At least two observations; one fitted mean and no other fitted parameters.
    - Independent identically distributed observations with finite variance are needed for the usual unbiased sample-variance interpretation.

## Glossary

- Item:
  - id: local-degrees-of-freedom-residual
  - title: Residual
  - definition: An observed value minus the value predicted by a stated model.
  - example: A reading 7 around a fitted mean 5 has residual 2.
  - symbols:
    []
- Item:
  - id: local-degrees-of-freedom-constraint
  - title: Linear constraint
  - definition: An equation that restricts otherwise free coordinates.
  - example: Residuals around their fitted mean must sum to zero.
  - symbols:
    []
- Item:
  - id: local-degrees-of-freedom-residual-dimension
  - title: Residual dimension
  - definition: The number of independent coordinates left in the residual space.
  - example: Four observations around one fitted mean leave dimension three.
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
  - target: math:concept:population-sample
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:variance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:degrees-of-freedom
- renderer id: degrees-of-freedom-visual-model
- renderer version: 1
- model id: degrees-of-freedom-visual-model
- model revision: 1
- expression id: ast:degrees-of-freedom:expression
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
      - case-1: 2 readings, one fitted mean
      - case-2: 3 readings, one fitted mean
      - case-3: 4 readings, one fitted mean
      - case-4: A center fixed before sampling
      - case-5: Fitting a full-rank line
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
  - This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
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
  - prompt: How many residuals can vary independently after fitting a mean?
  - answer: Degrees of freedom count independent directions remaining after constraints are imposed. Subtracting a fitted mean from n observations forces their residuals to sum to zero, leaving n−1 freely varying residual coordinates.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 2 readings, one fitted mean
  - mapping: The residuals [-1.0, 1.0] have one linear constraint. This count alone does not guarantee an unbiased variance model.
  - limitations: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - evidence kind: constructed_example
  - example ref: math:example:degrees-of-freedom:case-1
- Item:
  - context: 3 readings, one fitted mean
  - mapping: The residuals [-2.0, 0.0, 2.0] have one linear constraint. This count alone does not guarantee an unbiased variance model.
  - limitations: This is a mean-only linear-algebra count, not a rule that every model loses exactly one degree of freedom.
  - evidence kind: constructed_example
  - example ref: math:example:degrees-of-freedom:case-2

## Source Refs

- source:local-completion:degrees-of-freedom

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:degrees-of-freedom. [Original offline authoring: Degrees of freedom](). Locator: content/planning/local-physical-completion.json · degrees-of-freedom. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
