---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:orthogonal-comparisons", "id": "math:concept:orthogonal-comparisons", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:orthogonal-comparisons", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "89738534bb351bb2f112be09b72dff5e98d8a7a39a95d2e0b280eab7ceee194e"}, "purpose": "Can comparisons target distinct directions in the group means?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "89738534bb351bb2f112be09b72dff5e98d8a7a39a95d2e0b280eab7ceee194e", "status": "draft", "title": "Orthogonal comparisons", "topics": ["mathematics", "experimental-design", "orthogonal comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Orthogonal comparisons

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:orthogonal-comparisons; revision 0.1.0-draft. Setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average. Expression: $L_c=\sum_i c_i\bar y_i,\quad \sum_i c_i=0,\qquad \sum_i c_id_i=0\ \text{(equal group sizes)}$. Conditions required for a defined value (a case may test their violation): Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion. For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0. Contrasts are prespecified; inferential tests require their own error model. Scope: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.

## Schema Version

0.1.0

## Id

math:concept:orthogonal-comparisons

## Slug

orthogonal-comparisons

## Type

concept

## Title

Orthogonal comparisons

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

- orthogonal comparisons

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

Can comparisons target distinct directions in the group means?

## Meaning

A contrast is a weighted sum of group means whose coefficients sum to zero. In a balanced independent equal-variance design, zero dot product between two contrast coefficient vectors makes their estimates uncorrelated.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:inner-product
  - math:concept:one-way-anova
- depth:
  []

## Definition

- setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
- formal latex: L_c=\sum_i c_i\bar y_i,\quad \sum_i c_i=0,\qquad \sum_i c_id_i=0\ \text{(equal group sizes)}
- signature:
  - \bar y i: group i mean
  - c i,d i: two sets of contrast coefficients
  - L c: contrast of the group means
  - L d: contrast evaluated with coefficient vector d
  - \bar y: mean outcome; a following group subscript selects the corresponding group mean
- conditions:
  - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
  - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
  - Contrasts are prespecified; inferential tests require their own error model.
- domain notes: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:orthogonal-comparisons

## Grammar

- pronunciation: Orthogonal comparisons
- expression latex: L_c=\sum_i c_i\bar y_i,\quad \sum_i c_i=0,\qquad \sum_i c_id_i=0\ \text{(equal group sizes)}
- formation rule: A contrast is a weighted sum of group means whose coefficients sum to zero. In a balanced independent equal-variance design, zero dot product between two contrast coefficient vectors makes their estimates uncorrelated.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \bar y_i
    - role: group i mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c_i,d_i
    - role: two sets of contrast coefficients
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: L_c
    - role: contrast of the group means
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: L_d
    - role: contrast evaluated with coefficient vector d
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar y
    - role: mean outcome; a following group subscript selects the corresponding group mean
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:orthogonal-comparisons:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: L_c=\sum_i c_i\bar y_i,\quad \sum_i c_i=0,\qquad \sum_i c_id_i=0\ \text{(equal group sizes)}
      - scope ref: scope:orthogonal-comparisons
  - scopes:
    - Item:
      - id: scope:orthogonal-comparisons
      - kind: guidedConcept
      - domain condition: Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion. For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0. Contrasts are prespecified; inferential tests require their own error model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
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
  - claim: A contrast removes a common shift in every group mean.
  - status: author-derived guided explanation; review pending
  - conditions: Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion. For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0. Contrasts are prespecified; inferential tests require their own error model.
  - derivation: \sum_i c_i=\sum_i d_i=0
- Item:
  - claim: In this balanced design the coefficient dot product is zero.
  - status: author-derived guided explanation; review pending
  - conditions: Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion. For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0. Contrasts are prespecified; inferential tests require their own error model.
  - derivation: \sum_i c_id_i=0
- Item:
  - claim: Compute the two weighted mean comparisons.
  - status: author-derived guided explanation; review pending
  - conditions: Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion. For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0. Contrasts are prespecified; inferential tests require their own error model.
  - derivation: L_c=\sum_i c_i\bar y_i,\quad L_d=\sum_i d_i\bar y_i

## Examples

- Item:
  - id: math:example:orthogonal-comparisons:case-1
  - title: Group means 10, 12, 14
  - role: original_guided_example
  - question: Group means 10, 12, 14
  - setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
  - assumptions:
    - Use exactly the stated case givens: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 12, 14).
  - inputs:
    - description: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 12, 14).
  - steps:
    - Item:
      - index: 1
      - expression: c\cdot d=(-1)(1)+0(-2)+(1)(1)=0
      - reason: Check coefficient orthogonality for the balanced design.
    - Item:
      - index: 2
      - expression: L_c=-10+14=4;\quad L_d=10-2(12)+14=0
      - reason: Evaluate the endpoint contrast and curvature contrast separately.
  - result:
    - conclusion: Endpoint contrast 4; curvature contrast 0 outcome units.
  - interpretation: The contrasts target distinct mean patterns. Orthogonality becomes independence of estimated contrasts only under additional suitable normal-error assumptions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Endpoint contrast 4; curvature contrast 0 outcome units.
  - limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
    - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
    - Contrasts are prespecified; inferential tests require their own error model.
- Item:
  - id: math:example:orthogonal-comparisons:case-2
  - title: Group means 10, 14, 10
  - role: original_guided_example
  - question: Group means 10, 14, 10
  - setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
  - assumptions:
    - Use exactly the stated case givens: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 14, 10).
  - inputs:
    - description: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (10, 14, 10).
  - steps:
    - Item:
      - index: 1
      - expression: c\cdot d=(-1)(1)+0(-2)+(1)(1)=0
      - reason: Check coefficient orthogonality for the balanced design.
    - Item:
      - index: 2
      - expression: L_c=-10+10=0;\quad L_d=10-2(14)+10=-8
      - reason: Evaluate the endpoint contrast and curvature contrast separately.
  - result:
    - conclusion: Endpoint contrast 0; curvature contrast -8 outcome units.
  - interpretation: The contrasts target distinct mean patterns. Orthogonality becomes independence of estimated contrasts only under additional suitable normal-error assumptions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Endpoint contrast 0; curvature contrast -8 outcome units.
  - limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
    - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
    - Contrasts are prespecified; inferential tests require their own error model.
- Item:
  - id: math:example:orthogonal-comparisons:case-3
  - title: Group means 8, 8, 8
  - role: original_guided_example
  - question: Group means 8, 8, 8
  - setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
  - assumptions:
    - Use exactly the stated case givens: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (8, 8, 8).
  - inputs:
    - description: Three equally replicated independent groups; contrast c=(−1,0,1), d=(1,−2,1); means (8, 8, 8).
  - steps:
    - Item:
      - index: 1
      - expression: c\cdot d=(-1)(1)+0(-2)+(1)(1)=0
      - reason: Check coefficient orthogonality for the balanced design.
    - Item:
      - index: 2
      - expression: L_c=-8+8=0;\quad L_d=8-2(8)+8=0
      - reason: Evaluate the endpoint contrast and curvature contrast separately.
  - result:
    - conclusion: Endpoint contrast 0; curvature contrast 0 outcome units.
  - interpretation: The contrasts target distinct mean patterns. Orthogonality becomes independence of estimated contrasts only under additional suitable normal-error assumptions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Endpoint contrast 0; curvature contrast 0 outcome units.
  - limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
    - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
    - Contrasts are prespecified; inferential tests require their own error model.
- Item:
  - id: math:example:orthogonal-comparisons:case-4
  - title: Unequal sizes change orthogonality
  - role: original_guided_example
  - question: Unequal sizes change orthogonality
  - setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
  - assumptions:
    - Use exactly the stated case givens: Contrast vectors c=(−1,0,1), d=(1,−2,1); independent equal-variance groups now have sizes (1,2,4).
  - inputs:
    - description: Contrast vectors c=(−1,0,1), d=(1,−2,1); independent equal-variance groups now have sizes (1,2,4).
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i c_id_i=0
      - reason: The unweighted coefficient dot product is still zero.
    - Item:
      - index: 2
      - expression: \sum_i c_id_i/n_i=-1/1+0/2+1/4=-0.75
      - reason: Use the group-size-weighted covariance criterion.
  - result:
    - conclusion: These estimated contrasts are not uncorrelated under the unequal-size model.
  - interpretation: Balanced-design orthogonality cannot be transferred silently to unequal group sizes.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: These estimated contrasts are not uncorrelated under the unequal-size model.
  - limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
    - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
    - Contrasts are prespecified; inferential tests require their own error model.
- Item:
  - id: math:example:orthogonal-comparisons:case-5
  - title: A common shift leaves contrasts fixed
  - role: original_guided_example
  - question: A common shift leaves contrasts fixed
  - setting: Three fictional shelf layouts have equally replicated loading-time means. One contrast compares endpoints; another asks whether the middle departs from the endpoint average.
  - assumptions:
    - Use exactly the stated case givens: Means (10,12,14) become (15,17,19) after adding five to every group; c=(−1,0,1), d=(1,−2,1).
  - inputs:
    - description: Means (10,12,14) become (15,17,19) after adding five to every group; c=(−1,0,1), d=(1,−2,1).
  - steps:
    - Item:
      - index: 1
      - expression: L_c=-15+19=4
      - reason: Recalculate the endpoint comparison.
    - Item:
      - index: 2
      - expression: L_d=15-2(17)+19=0
      - reason: Recalculate the curvature comparison.
  - result:
    - conclusion: Both contrasts equal their original values 4 and 0.
  - interpretation: The common shift cancels because each coefficient vector sums to zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both contrasts equal their original values 4 and 0.
  - limits: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Groups are independent with equal error variance and equal sample counts for the simple dot-product criterion.
    - For unequal group sizes the relevant uncorrelatedness criterion is Σ cᵢdᵢ/nᵢ=0.
    - Contrasts are prespecified; inferential tests require their own error model.

## Glossary

- Item:
  - id: local-orthogonal-comparisons-contrast
  - title: Mean contrast
  - definition: A linear combination of means whose coefficients sum to zero.
  - example: The coefficients −1, 0, 1 compare two endpoint groups.
  - symbols:
    []
- Item:
  - id: local-orthogonal-comparisons-contrast-orthogonality
  - title: Contrast orthogonality
  - definition: A design-dependent condition making two estimated contrasts uncorrelated under the error model.
  - example: With equal group sizes, (−1,0,1) has zero dot product with (1,−2,1).
  - symbols:
    []
- Item:
  - id: local-orthogonal-comparisons-curvature-comparison
  - title: Curvature comparison
  - definition: A contrast detecting a middle mean’s departure from the average of two endpoints.
  - example: Means 10, 14, 10 give contrast 10−28+10=−8.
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
  - target: math:concept:inner-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:one-way-anova
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:orthogonal-comparisons
- renderer id: orthogonal-comparisons-visual-model
- renderer version: 1
- model id: orthogonal-comparisons-visual-model
- model revision: 1
- expression id: ast:orthogonal-comparisons:expression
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
      - case-1: Group means 10, 12, 14
      - case-2: Group means 10, 14, 10
      - case-3: Group means 8, 8, 8
      - case-4: Unequal sizes change orthogonality
      - case-5: A common shift leaves contrasts fixed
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
  - Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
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
  - prompt: Can comparisons target distinct directions in the group means?
  - answer: A contrast is a weighted sum of group means whose coefficients sum to zero. In a balanced independent equal-variance design, zero dot product between two contrast coefficient vectors makes their estimates uncorrelated.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Group means 10, 12, 14
  - mapping: The contrasts target distinct mean patterns. Orthogonality becomes independence of estimated contrasts only under additional suitable normal-error assumptions.
  - limitations: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - evidence kind: constructed_example
  - example ref: math:example:orthogonal-comparisons:case-1
- Item:
  - context: Group means 10, 14, 10
  - mapping: The contrasts target distinct mean patterns. Orthogonality becomes independence of estimated contrasts only under additional suitable normal-error assumptions.
  - limitations: Uncorrelated contrasts are not automatically independent for arbitrary error distributions, and post hoc selection changes the inferential problem.
  - evidence kind: constructed_example
  - example ref: math:example:orthogonal-comparisons:case-2

## Source Refs

- source:local-completion:orthogonal-comparisons

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:orthogonal-comparisons. [Original offline authoring: Orthogonal comparisons](). Locator: content/planning/local-physical-completion.json · orthogonal-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
