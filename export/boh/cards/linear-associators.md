---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:linear-associators", "id": "math:concept:linear-associators", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:linear-associators", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f462c08e32b7ce5d792ac7079f608476ec036b8b444c3594bbce8c72e8d19aff"}, "purpose": "How can a matrix turn a cue into an associated pattern?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f462c08e32b7ce5d792ac7079f608476ec036b8b444c3594bbce8c72e8d19aff", "status": "draft", "title": "Linear associators", "topics": ["mathematics", "computation", "linear associators"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Linear associators

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:linear-associators; revision 0.1.0-draft. Setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision. Expression: $\mathbf y=W\mathbf x,\qquad W=\sum_i\mathbf t_i\mathbf x_i^{\mathsf T}$. Conditions required for a defined value (a case may test their violation): Vectors have compatible dimensions and real entries. Outer-product retrieval is exact for the examples with orthonormal cues. No threshold or nonlinear classification rule is implicit. Scope: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.

## Schema Version

0.1.0

## Id

math:concept:linear-associators

## Slug

linear-associators

## Type

concept

## Title

Linear associators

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

- linear associators

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a matrix turn a cue into an associated pattern?

## Meaning

A linear associator stores input-output relationships in a matrix. Multiplying a cue by that matrix combines learned output patterns in proportion to cue overlaps. Orthogonal training cues separate cleanly in the simple outer-product construction; overlapping cues can interfere.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:matrix-linear-map
  - math:concept:inner-product
- depth:
  []

## Definition

- setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
- formal latex: \mathbf y=W\mathbf x,\qquad W=\sum_i\mathbf t_i\mathbf x_i^{\mathsf T}
- signature:
  - \mathbf x: input cue vector
  - W: association matrix
  - \mathbf y: retrieved output
  - \mathbf t i: stored target for cue i
- conditions:
  - Vectors have compatible dimensions and real entries.
  - Outer-product retrieval is exact for the examples with orthonormal cues.
  - No threshold or nonlinear classification rule is implicit.
- domain notes: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:linear-associators

## Grammar

- pronunciation: Linear associators
- expression latex: \mathbf y=W\mathbf x,\qquad W=\sum_i\mathbf t_i\mathbf x_i^{\mathsf T}
- formation rule: A linear associator stores input-output relationships in a matrix. Multiplying a cue by that matrix combines learned output patterns in proportion to cue overlaps. Orthogonal training cues separate cleanly in the simple outer-product construction; overlapping cues can interfere.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbf x
    - role: input cue vector
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W
    - role: association matrix
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf y
    - role: retrieved output
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf t_i
    - role: stored target for cue i
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:linear-associators:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathbf y=W\mathbf x,\qquad W=\sum_i\mathbf t_i\mathbf x_i^{\mathsf T}
      - scope ref: scope:linear-associators
  - scopes:
    - Item:
      - id: scope:linear-associators
      - kind: guidedConcept
      - domain condition: Vectors have compatible dimensions and real entries. Outer-product retrieval is exact for the examples with orthonormal cues. No threshold or nonlinear classification rule is implicit.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: The two switch readings form a column vector.
  - status: author-derived guided explanation; review pending
  - conditions: Vectors have compatible dimensions and real entries. Outer-product retrieval is exact for the examples with orthonormal cues. No threshold or nonlinear classification rule is implicit.
  - derivation: \mathbf x=(1,0)^{\mathsf T}
- Item:
  - claim: Each matrix column contributes its target multiplied by the corresponding cue value.
  - status: author-derived guided explanation; review pending
  - conditions: Vectors have compatible dimensions and real entries. Outer-product retrieval is exact for the examples with orthonormal cues. No threshold or nonlinear classification rule is implicit.
  - derivation: \mathbf y=W\mathbf x
- Item:
  - claim: Overlapping training cues add unwanted target contributions.
  - status: author-derived guided explanation; review pending
  - conditions: Vectors have compatible dimensions and real entries. Outer-product retrieval is exact for the examples with orthonormal cues. No threshold or nonlinear classification rule is implicit.
  - derivation: W\mathbf x_j=\sum_i(\mathbf x_i^{\mathsf T}\mathbf x_j)\,\mathbf t_i

## Examples

- Item:
  - id: math:example:linear-associators:case-1
  - title: Retrieve the first switch
  - role: original_guided_example
  - question: Retrieve the first switch
  - setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
  - assumptions:
    - Use exactly the stated case givens: W is the 2 by 2 identity; cue (1,0).
  - inputs:
    - description: W is the 2 by 2 identity; cue (1,0).
  - steps:
    - Item:
      - index: 1
      - expression: 1×1+0×0=1
      - reason: The first row selects the first coordinate.
    - Item:
      - index: 2
      - expression: 0×1+1×0=0
      - reason: The second row selects the second coordinate.
  - result:
    - conclusion: Output (1,0).
  - interpretation: The first independent cue retrieves only its own target.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output (1,0).
  - limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Vectors have compatible dimensions and real entries.
    - Outer-product retrieval is exact for the examples with orthonormal cues.
    - No threshold or nonlinear classification rule is implicit.
- Item:
  - id: math:example:linear-associators:case-2
  - title: Retrieve the second switch
  - role: original_guided_example
  - question: Retrieve the second switch
  - setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
  - assumptions:
    - Use exactly the stated case givens: W is identity; cue (0,1).
  - inputs:
    - description: W is identity; cue (0,1).
  - steps:
    - Item:
      - index: 1
      - expression: 1×0+0×1=0
      - reason: The first lamp receives no contribution.
    - Item:
      - index: 2
      - expression: 0×0+1×1=1
      - reason: The second cue activates the second target.
  - result:
    - conclusion: Output (0,1).
  - interpretation: Independent cue directions keep these two targets separate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output (0,1).
  - limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Vectors have compatible dimensions and real entries.
    - Outer-product retrieval is exact for the examples with orthonormal cues.
    - No threshold or nonlinear classification rule is implicit.
- Item:
  - id: math:example:linear-associators:case-3
  - title: Blend two cues
  - role: original_guided_example
  - question: Blend two cues
  - setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
  - assumptions:
    - Use exactly the stated case givens: W is identity; cue (0.25,0.75).
  - inputs:
    - description: W is identity; cue (0.25,0.75).
  - steps:
    - Item:
      - index: 1
      - expression: y1=0.25
      - reason: The first column receives weight 0.25.
    - Item:
      - index: 2
      - expression: y2=0.75
      - reason: The second column receives weight 0.75.
  - result:
    - conclusion: Output (0.25,0.75).
  - interpretation: Linearity preserves the mixture rather than selecting one target.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output (0.25,0.75).
  - limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Vectors have compatible dimensions and real entries.
    - Outer-product retrieval is exact for the examples with orthonormal cues.
    - No threshold or nonlinear classification rule is implicit.
- Item:
  - id: math:example:linear-associators:case-4
  - title: Scale a cue
  - role: original_guided_example
  - question: Scale a cue
  - setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
  - assumptions:
    - Use exactly the stated case givens: W has columns (2,1) and (0,3); cue (2,0).
  - inputs:
    - description: W has columns (2,1) and (0,3); cue (2,0).
  - steps:
    - Item:
      - index: 1
      - expression: y1=2×2+0×0=4
      - reason: Double the first cue doubles its first output component.
    - Item:
      - index: 2
      - expression: y2=1×2+3×0=2
      - reason: The same cue doubles the other component.
  - result:
    - conclusion: Output (4,2).
  - interpretation: Magnitude matters in this unnormalized model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output (4,2).
  - limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Vectors have compatible dimensions and real entries.
    - Outer-product retrieval is exact for the examples with orthonormal cues.
    - No threshold or nonlinear classification rule is implicit.
- Item:
  - id: math:example:linear-associators:case-5
  - title: Find cross-talk
  - role: original_guided_example
  - question: Find cross-talk
  - setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
  - assumptions:
    - Use exactly the stated case givens: Store x1=(1,0)→t1=(1,0), x2=(1,1)→t2=(0,1).
  - inputs:
    - description: Store x1=(1,0)→t1=(1,0), x2=(1,1)→t2=(0,1).
  - steps:
    - Item:
      - index: 1
      - expression: W=[[1,0],[1,1]]
      - reason: Add the two target-cue outer products.
    - Item:
      - index: 2
      - expression: W(1,0)=(1,1)
      - reason: The second training cue overlaps the first.
  - result:
    - conclusion: Retrieval differs from target (1,0).
  - interpretation: The simple storage rule does not separate nonorthogonal cues automatically.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Retrieval differs from target (1,0).
  - limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Vectors have compatible dimensions and real entries.
    - Outer-product retrieval is exact for the examples with orthonormal cues.
    - No threshold or nonlinear classification rule is implicit.

## Glossary

- Item:
  - id: local-linear-associators-associator
  - title: Associator
  - definition: A mapping intended to retrieve an associated output from a cue.
  - example: A switch pattern retrieves a lamp pattern.
  - symbols:
    []
- Item:
  - id: local-linear-associators-outer-product
  - title: Outer product
  - definition: A matrix formed by multiplying each component of one vector by each component of another.
  - example: (1,0) times (1,0) transposed gives [[1,0],[0,0]].
  - symbols:
    []
- Item:
  - id: local-linear-associators-cross-talk
  - title: Cross-talk
  - definition: Unwanted contributions from other stored associations during retrieval.
  - example: Overlapping cues can activate two targets.
  - symbols:
    []
- Item:
  - id: local-linear-associators-orthonormal-cues
  - title: Orthonormal cues
  - definition: Unit-length cue vectors with zero pairwise dot products.
  - example: (1,0) and (0,1) are orthonormal.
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
  - target: math:concept:matrix-linear-map
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:inner-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:linear-associators
- renderer id: linear-associators-visual-model
- renderer version: 1
- model id: linear-associators-visual-model
- model revision: 1
- expression id: ast:linear-associators:expression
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
      - case-1: Retrieve the first switch
      - case-2: Retrieve the second switch
      - case-3: Blend two cues
      - case-4: Scale a cue
      - case-5: Find cross-talk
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
  - This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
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
  - prompt: How can a matrix turn a cue into an associated pattern?
  - answer: A linear associator stores input-output relationships in a matrix. Multiplying a cue by that matrix combines learned output patterns in proportion to cue overlaps. Orthogonal training cues separate cleanly in the simple outer-product construction; overlapping cues can interfere.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Retrieve the first switch
  - mapping: The first independent cue retrieves only its own target.
  - limitations: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - evidence kind: constructed_example
  - example ref: math:example:linear-associators:case-1
- Item:
  - context: Retrieve the second switch
  - mapping: Independent cue directions keep these two targets separate.
  - limitations: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
  - evidence kind: constructed_example
  - example ref: math:example:linear-associators:case-2

## Source Refs

- source:local-completion:linear-associators

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:linear-associators. [Original offline authoring: Linear associators](). Locator: content/planning/local-systems-completion.json · linear-associators. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
