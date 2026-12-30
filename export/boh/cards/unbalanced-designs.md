---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:unbalanced-designs", "id": "math:concept:unbalanced-designs", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:unbalanced-designs", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "98b3c02d315100998537dfaf2645f211e27508e7b587b01197aa597293740df6"}, "purpose": "What does a grand mean weigh when group sizes differ?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "98b3c02d315100998537dfaf2645f211e27508e7b587b01197aa597293740df6", "status": "draft", "title": "Unbalanced designs", "topics": ["mathematics", "experimental-design", "unbalanced designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Unbalanced designs

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:unbalanced-designs; revision 0.1.0-draft. Setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots. Expression: $\bar y=\frac{\sum_g n_g\bar y_g}{\sum_g n_g}$. Conditions required for a defined value (a case may test their violation): Group counts and means describe disjoint observations in a common outcome unit. The intended target here gives equal weight to each recorded observation. Scope: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.

## Schema Version

0.1.0

## Id

math:concept:unbalanced-designs

## Slug

unbalanced-designs

## Type

concept

## Title

Unbalanced designs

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

- unbalanced designs

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a grand mean weigh when group sizes differ?

## Meaning

An unbalanced design has unequal numbers of observations in its treatment combinations or groups. Even a grand mean then depends on the intended weighting: weighting each observation equally generally differs from weighting each group equally.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:one-way-anova
  - math:concept:linear-regression
- depth:
  []

## Definition

- setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots.
- formal latex: \bar y=\frac{\sum_g n_g\bar y_g}{\sum_g n_g}
- signature:
  - n g: number of observations in group g
  - \bar y g: mean of group g
  - \bar y: observation-weighted grand mean
  - T g: sum of outcomes within group g
  - T: combined outcome sum
  - N: combined observation count
- conditions:
  - Group counts and means describe disjoint observations in a common outcome unit.
  - The intended target here gives equal weight to each recorded observation.
- domain notes: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:unbalanced-designs

## Grammar

- pronunciation: Unbalanced designs
- expression latex: \bar y=\frac{\sum_g n_g\bar y_g}{\sum_g n_g}
- formation rule: An unbalanced design has unequal numbers of observations in its treatment combinations or groups. Even a grand mean then depends on the intended weighting: weighting each observation equally generally differs from weighting each group equally.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n_g
    - role: number of observations in group g
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar y_g
    - role: mean of group g
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar y
    - role: observation-weighted grand mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_g
    - role: sum of outcomes within group g
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: combined outcome sum
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N
    - role: combined observation count
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:unbalanced-designs:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \bar y=\frac{\sum_g n_g\bar y_g}{\sum_g n_g}
      - scope ref: scope:unbalanced-designs
  - scopes:
    - Item:
      - id: scope:unbalanced-designs
      - kind: guidedConcept
      - domain condition: Group counts and means describe disjoint observations in a common outcome unit. The intended target here gives equal weight to each recorded observation.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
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
  - claim: A group mean times its count recovers its outcome sum.
  - status: author-derived guided explanation; review pending
  - conditions: Group counts and means describe disjoint observations in a common outcome unit. The intended target here gives equal weight to each recorded observation.
  - derivation: T_g=n_g\bar y_g
- Item:
  - claim: Add the sums and counts across groups.
  - status: author-derived guided explanation; review pending
  - conditions: Group counts and means describe disjoint observations in a common outcome unit. The intended target here gives equal weight to each recorded observation.
  - derivation: T=\sum_gT_g,\quad N=\sum_gn_g
- Item:
  - claim: The observation-weighted mean divides total outcome by total count.
  - status: author-derived guided explanation; review pending
  - conditions: Group counts and means describe disjoint observations in a common outcome unit. The intended target here gives equal weight to each recorded observation.
  - derivation: \bar y=T/N

## Examples

- Item:
  - id: math:example:unbalanced-designs:case-1
  - title: Group sizes 1 and 1
  - role: original_guided_example
  - question: Group sizes 1 and 1
  - setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots.
  - assumptions:
    - Use exactly the stated case givens: Group A mean 10 with nA=1; group B mean 20 with nB=1.
  - inputs:
    - description: Group A mean 10 with nA=1; group B mean 20 with nB=1.
  - steps:
    - Item:
      - index: 1
      - expression: T=1(10)+1(20)=30
      - reason: Recover the combined sum using the group sizes.
    - Item:
      - index: 2
      - expression: \bar y=30/(1+1)=15
      - reason: Weight observations equally by dividing their total sum by total count.
  - result:
    - conclusion: Observation-weighted grand mean 15; equal-group average 15.
  - interpretation: The two summaries answer different weighting questions. Unequal sample counts do not justify silently treating the group means as equally weighted observations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observation-weighted grand mean 15; equal-group average 15.
  - limits: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Group counts and means describe disjoint observations in a common outcome unit.
    - The intended target here gives equal weight to each recorded observation.
- Item:
  - id: math:example:unbalanced-designs:case-2
  - title: Group sizes 3 and 1
  - role: original_guided_example
  - question: Group sizes 3 and 1
  - setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots.
  - assumptions:
    - Use exactly the stated case givens: Group A mean 10 with nA=3; group B mean 20 with nB=1.
  - inputs:
    - description: Group A mean 10 with nA=3; group B mean 20 with nB=1.
  - steps:
    - Item:
      - index: 1
      - expression: T=3(10)+1(20)=50
      - reason: Recover the combined sum using the group sizes.
    - Item:
      - index: 2
      - expression: \bar y=50/(3+1)=12.5
      - reason: Weight observations equally by dividing their total sum by total count.
  - result:
    - conclusion: Observation-weighted grand mean 12.5; equal-group average 15.
  - interpretation: The two summaries answer different weighting questions. Unequal sample counts do not justify silently treating the group means as equally weighted observations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observation-weighted grand mean 12.5; equal-group average 15.
  - limits: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Group counts and means describe disjoint observations in a common outcome unit.
    - The intended target here gives equal weight to each recorded observation.
- Item:
  - id: math:example:unbalanced-designs:case-3
  - title: Group sizes 1 and 3
  - role: original_guided_example
  - question: Group sizes 1 and 3
  - setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots.
  - assumptions:
    - Use exactly the stated case givens: Group A mean 10 with nA=1; group B mean 20 with nB=3.
  - inputs:
    - description: Group A mean 10 with nA=1; group B mean 20 with nB=3.
  - steps:
    - Item:
      - index: 1
      - expression: T=1(10)+3(20)=70
      - reason: Recover the combined sum using the group sizes.
    - Item:
      - index: 2
      - expression: \bar y=70/(1+3)=17.5
      - reason: Weight observations equally by dividing their total sum by total count.
  - result:
    - conclusion: Observation-weighted grand mean 17.5; equal-group average 15.
  - interpretation: The two summaries answer different weighting questions. Unequal sample counts do not justify silently treating the group means as equally weighted observations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observation-weighted grand mean 17.5; equal-group average 15.
  - limits: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Group counts and means describe disjoint observations in a common outcome unit.
    - The intended target here gives equal weight to each recorded observation.
- Item:
  - id: math:example:unbalanced-designs:case-4
  - title: Recover a missing group mean
  - role: original_guided_example
  - question: Recover a missing group mean
  - setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots.
  - assumptions:
    - Use exactly the stated case givens: Group A has three observations and mean 10; group B has one observation; combined observation mean is 12.5.
  - inputs:
    - description: Group A has three observations and mean 10; group B has one observation; combined observation mean is 12.5.
  - steps:
    - Item:
      - index: 1
      - expression: T=4(12.5)=50,\quad T_A=3(10)=30
      - reason: Recover total and known-group sums.
    - Item:
      - index: 2
      - expression: \bar y_B=(50-30)/1=20
      - reason: Allocate the remaining outcome total to the remaining group count.
  - result:
    - conclusion: Group B mean 20.
  - interpretation: The inverse calculation needs both group counts. A grand mean alone cannot recover a missing group mean.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Group B mean 20.
  - limits: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Group counts and means describe disjoint observations in a common outcome unit.
    - The intended target here gives equal weight to each recorded observation.
- Item:
  - id: math:example:unbalanced-designs:case-5
  - title: Two different target populations
  - role: original_guided_example
  - question: Two different target populations
  - setting: Two depots report their average delivery times and the number of deliveries. Compare the average across all deliveries with the average across the two depots.
  - assumptions:
    - Use exactly the stated case givens: Recorded group counts are nA=9, nB=1, means 10 and 20; an editorial comparison instead targets depots equally.
  - inputs:
    - description: Recorded group counts are nA=9, nB=1, means 10 and 20; an editorial comparison instead targets depots equally.
  - steps:
    - Item:
      - index: 1
      - expression: \bar y_{\mathrm{records}}=[9(10)+1(20)]/10=11
      - reason: Weight each recorded observation equally.
    - Item:
      - index: 2
      - expression: \bar y_{\mathrm{depots}}=(10+20)/2=15
      - reason: Give each depot half the target weight.
  - result:
    - conclusion: Record target 11; equal-depot target 15.
  - interpretation: Neither target is chosen by algebra alone. State the population or weighting question before reporting a combined result.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Record target 11; equal-depot target 15.
  - limits: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Group counts and means describe disjoint observations in a common outcome unit.
    - The intended target here gives equal weight to each recorded observation.

## Glossary

- Item:
  - id: local-unbalanced-designs-imbalance
  - title: Design imbalance
  - definition: Unequal observation counts across design groups or treatment combinations.
  - example: One depot contributes three records and another contributes one.
  - symbols:
    []
- Item:
  - id: local-unbalanced-designs-observation-weight
  - title: Observation weighting
  - definition: A summary that assigns equal influence to each individual recorded observation.
  - example: Three records at mean 10 contribute total 30.
  - symbols:
    []
- Item:
  - id: local-unbalanced-designs-equal-group-target
  - title: Equal-group target
  - definition: A summary that gives each group the same influence regardless of group size.
  - example: The equal-group average of means 10 and 20 is 15.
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
  - target: math:concept:one-way-anova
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

- component id: component:unbalanced-designs
- renderer id: unbalanced-designs-visual-model
- renderer version: 1
- model id: unbalanced-designs-visual-model
- model revision: 1
- expression id: ast:unbalanced-designs:expression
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
      - case-1: Group sizes 1 and 1
      - case-2: Group sizes 3 and 1
      - case-3: Group sizes 1 and 3
      - case-4: Recover a missing group mean
      - case-5: Two different target populations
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
  - Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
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
  - prompt: What does a grand mean weigh when group sizes differ?
  - answer: An unbalanced design has unequal numbers of observations in its treatment combinations or groups. Even a grand mean then depends on the intended weighting: weighting each observation equally generally differs from weighting each group equally.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Group sizes 1 and 1
  - mapping: The two summaries answer different weighting questions. Unequal sample counts do not justify silently treating the group means as equally weighted observations.
  - limitations: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - evidence kind: constructed_example
  - example ref: math:example:unbalanced-designs:case-1
- Item:
  - context: Group sizes 3 and 1
  - mapping: The two summaries answer different weighting questions. Unequal sample counts do not justify silently treating the group means as equally weighted observations.
  - limitations: Weighted descriptive means do not solve missing-data bias or specify the correct inferential sums of squares for a multifactor unbalanced design.
  - evidence kind: constructed_example
  - example ref: math:example:unbalanced-designs:case-2

## Source Refs

- source:local-completion:unbalanced-designs

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:unbalanced-designs. [Original offline authoring: Unbalanced designs](). Locator: content/planning/local-physical-completion.json · unbalanced-designs. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
