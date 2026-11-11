---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:descriptive-statistics", "id": "math:concept:descriptive-statistics", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:descriptive-statistics", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "185351e1a886f14990c2b5cf11a038e271ba9ac2020761e917aa1e2436a27ac2"}, "purpose": "What does a compact summary preserve, and what can it hide?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "185351e1a886f14990c2b5cf11a038e271ba9ac2020761e917aa1e2436a27ac2", "status": "draft", "title": "Descriptive statistics", "topics": ["mathematics", "statistics", "descriptive statistics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Descriptive statistics

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:descriptive-statistics; revision 0.1.0-draft. Setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans. Expression: $\bar x=\frac1n\sum_{i=1}^n x_i,\qquad R=\max_i x_i-\min_i x_i$. Conditions required for a defined value (a case may test their violation): Measurements use a common quantitative scale. The mean and range require a nonempty list. The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention. Scope: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.

## Schema Version

0.1.0

## Id

math:concept:descriptive-statistics

## Slug

descriptive-statistics

## Type

concept

## Title

Descriptive statistics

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

- descriptive statistics

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a compact summary preserve, and what can it hide?

## Meaning

Descriptive statistics summarize the records actually present. A mean, median and range describe different features of a data list; none alone reconstructs the original distribution or establishes a population claim.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:observations
  - math:concept:variance
- depth:
  []

## Definition

- setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
- formal latex: \bar x=\frac1n\sum_{i=1}^n x_i,\qquad R=\max_i x_i-\min_i x_i
- signature:
  - \bar x: observed arithmetic mean
  - n: positive observed-value count
  - x i: observed value i
  - R: observed range
  - \operatorname{median}: middle ordered value for the odd-sized lists used here
- conditions:
  - Measurements use a common quantitative scale.
  - The mean and range require a nonempty list.
  - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
- domain notes: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:descriptive-statistics

## Grammar

- pronunciation: Descriptive statistics
- expression latex: \bar x=\frac1n\sum_{i=1}^n x_i,\qquad R=\max_i x_i-\min_i x_i
- formation rule: Descriptive statistics summarize the records actually present. A mean, median and range describe different features of a data list; none alone reconstructs the original distribution or establishes a population claim.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \bar x
    - role: observed arithmetic mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: positive observed-value count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_i
    - role: observed value i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R
    - role: observed range
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \operatorname{median}
    - role: middle ordered value for the odd-sized lists used here
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:descriptive-statistics:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \bar x=\frac1n\sum_{i=1}^n x_i,\qquad R=\max_i x_i-\min_i x_i
      - scope ref: scope:descriptive-statistics
  - scopes:
    - Item:
      - id: scope:descriptive-statistics
      - kind: guidedConcept
      - domain condition: Measurements use a common quantitative scale. The mean and range require a nonempty list. The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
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
  - claim: A summary starts with the actual ordered or unordered measurements.
  - status: author-derived guided explanation; review pending
  - conditions: Measurements use a common quantitative scale. The mean and range require a nonempty list. The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
  - derivation: x_1,\ldots,x_n
- Item:
  - claim: The arithmetic mean divides total by observed count.
  - status: author-derived guided explanation; review pending
  - conditions: Measurements use a common quantitative scale. The mean and range require a nonempty list. The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
  - derivation: \bar x=\sum_i x_i/n
- Item:
  - claim: The range keeps an endpoint difference that the mean discards.
  - status: author-derived guided explanation; review pending
  - conditions: Measurements use a common quantitative scale. The mean and range require a nonempty list. The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
  - derivation: R=\max_i x_i-\min_i x_i

## Examples

- Item:
  - id: math:example:descriptive-statistics:case-1
  - title: Recorded values 2,4,6
  - role: original_guided_example
  - question: Recorded values 2,4,6
  - setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
  - assumptions:
    - Use exactly the stated case givens: Three recorded durations in minutes: [2, 4, 6].
  - inputs:
    - description: Three recorded durations in minutes: [2, 4, 6].
  - steps:
    - Item:
      - index: 1
      - expression: \bar x=(2+4+6)/3=4
      - reason: The arithmetic mean shares the total equally over the observed count.
    - Item:
      - index: 2
      - expression: \operatorname{median}(2, 4, 6)=4,\quad R=6-2=4
      - reason: Read the ordered middle value and endpoint range.
  - result:
    - conclusion: Mean 4, median 4, range 4 minutes.
  - interpretation: Different lists can share a mean while differing in ordered center and spread.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean 4, median 4, range 4 minutes.
  - limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Measurements use a common quantitative scale.
    - The mean and range require a nonempty list.
    - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
- Item:
  - id: math:example:descriptive-statistics:case-2
  - title: Recorded values 2,2,8
  - role: original_guided_example
  - question: Recorded values 2,2,8
  - setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
  - assumptions:
    - Use exactly the stated case givens: Three recorded durations in minutes: [2, 2, 8].
  - inputs:
    - description: Three recorded durations in minutes: [2, 2, 8].
  - steps:
    - Item:
      - index: 1
      - expression: \bar x=(2+2+8)/3=4
      - reason: The arithmetic mean shares the total equally over the observed count.
    - Item:
      - index: 2
      - expression: \operatorname{median}(2, 2, 8)=2,\quad R=8-2=6
      - reason: Read the ordered middle value and endpoint range.
  - result:
    - conclusion: Mean 4, median 2, range 6 minutes.
  - interpretation: Different lists can share a mean while differing in ordered center and spread.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean 4, median 2, range 6 minutes.
  - limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Measurements use a common quantitative scale.
    - The mean and range require a nonempty list.
    - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
- Item:
  - id: math:example:descriptive-statistics:case-3
  - title: Recorded values 0,0,12
  - role: original_guided_example
  - question: Recorded values 0,0,12
  - setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
  - assumptions:
    - Use exactly the stated case givens: Three recorded durations in minutes: [0, 0, 12].
  - inputs:
    - description: Three recorded durations in minutes: [0, 0, 12].
  - steps:
    - Item:
      - index: 1
      - expression: \bar x=(0+0+12)/3=4
      - reason: The arithmetic mean shares the total equally over the observed count.
    - Item:
      - index: 2
      - expression: \operatorname{median}(0, 0, 12)=0,\quad R=12-0=12
      - reason: Read the ordered middle value and endpoint range.
  - result:
    - conclusion: Mean 4, median 0, range 12 minutes.
  - interpretation: Different lists can share a mean while differing in ordered center and spread.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean 4, median 0, range 12 minutes.
  - limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Measurements use a common quantitative scale.
    - The mean and range require a nonempty list.
    - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
- Item:
  - id: math:example:descriptive-statistics:case-4
  - title: Shift every reading
  - role: original_guided_example
  - question: Shift every reading
  - setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
  - assumptions:
    - Use exactly the stated case givens: Original list 2,4,6 minutes becomes 7,9,11 after adding five minutes to every value.
  - inputs:
    - description: Original list 2,4,6 minutes becomes 7,9,11 after adding five minutes to every value.
  - steps:
    - Item:
      - index: 1
      - expression: \bar x^\prime=(7+9+11)/3=9=4+5
      - reason: The mean shifts by the same additive amount.
    - Item:
      - index: 2
      - expression: R^\prime=11-7=4=6-2
      - reason: The range cancels a common shift.
  - result:
    - conclusion: Mean increases by five minutes; range stays four minutes.
  - interpretation: Location and spread respond differently to the same transformation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean increases by five minutes; range stays four minutes.
  - limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Measurements use a common quantitative scale.
    - The mean and range require a nonempty list.
    - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.
- Item:
  - id: math:example:descriptive-statistics:case-5
  - title: An empty list has no mean
  - role: original_guided_example
  - question: An empty list has no mean
  - setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
  - assumptions:
    - Use exactly the stated case givens: No duration values were recorded.
  - inputs:
    - description: No duration values were recorded.
  - steps:
    - Item:
      - index: 1
      - expression: n=0,\quad\sum_i x_i=0
      - reason: The empty sum convention does not create an observation.
    - Item:
      - index: 2
      - expression: \bar x=0/0\quad\text{is undefined}
      - reason: The arithmetic-mean formula requires a positive count.
  - result:
    - conclusion: No sample mean is defined.
  - interpretation: Reporting zero would confuse missing information with an actual zero-minute observation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No sample mean is defined.
  - limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Measurements use a common quantitative scale.
    - The mean and range require a nonempty list.
    - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.

## Glossary

- Item:
  - id: local-prep-descriptive-statistics-descriptive-summary
  - title: Descriptive summary
  - definition: A numerical account of the observations in hand, without an automatic population inference.
  - example: Three duration lists can each have mean four minutes.
  - symbols:
    []
- Item:
  - id: local-prep-descriptive-statistics-sample-median
  - title: Sample median
  - definition: A middle ordered observation, with a convention needed for an even-sized list.
  - example: The ordered list 2,2,8 has median 2.
  - symbols:
    []
- Item:
  - id: local-prep-descriptive-statistics-observed-range
  - title: Observed range
  - definition: The maximum recorded value minus the minimum recorded value.
  - example: The range of 0,0,12 is twelve minutes.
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
  - target: math:concept:variance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:descriptive-statistics
- renderer id: descriptive-statistics-visual-model
- renderer version: 1
- model id: descriptive-statistics-visual-model
- model revision: 1
- expression id: ast:descriptive-statistics:expression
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
      - case-1: Recorded values 2,4,6
      - case-2: Recorded values 2,2,8
      - case-3: Recorded values 0,0,12
      - case-4: Shift every reading
      - case-5: An empty list has no mean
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
  - These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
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
  - prompt: What does a compact summary preserve, and what can it hide?
  - answer: Descriptive statistics summarize the records actually present. A mean, median and range describe different features of a data list; none alone reconstructs the original distribution or establishes a population claim.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Recorded values 2,4,6
  - mapping: Different lists can share a mean while differing in ordered center and spread.
  - limitations: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - evidence kind: constructed_example
  - example ref: math:example:descriptive-statistics:case-1
- Item:
  - context: Recorded values 2,2,8
  - mapping: Different lists can share a mean while differing in ordered center and spread.
  - limitations: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
  - evidence kind: constructed_example
  - example ref: math:example:descriptive-statistics:case-2

## Source Refs

- source:local-completion:descriptive-statistics

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:descriptive-statistics. [Original offline authoring: Descriptive statistics](). Locator: content/planning/local-physical-preparation-completion.json · descriptive-statistics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
