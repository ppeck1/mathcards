---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:competitive-learning", "id": "math:concept:competitive-learning", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:competitive-learning", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b8e01a10024c25c3821360c7f57f873edf18ff89cba36261046ebabb86f13d51"}, "purpose": "What changes when only the nearest prototype learns?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b8e01a10024c25c3821360c7f57f873edf18ff89cba36261046ebabb86f13d51", "status": "draft", "title": "Competitive learning", "topics": ["mathematics", "computation", "competitive learning"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Competitive learning

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:competitive-learning; revision 0.1.0-draft. Setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap. Expression: $j=\operatorname{argmin}_i\lVert x-w_i\rVert,\qquad w_j^{new}=w_j+\eta(x-w_j)$. Conditions required for a defined value (a case may test their violation): The examples use one-dimensional Euclidean distance. The learning fraction is between zero and one. Ties choose the smaller prototype index; all losing prototypes stay fixed. Scope: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.

## Schema Version

0.1.0

## Id

math:concept:competitive-learning

## Slug

competitive-learning

## Type

concept

## Title

Competitive learning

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

- competitive learning

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

What changes when only the nearest prototype learns?

## Meaning

A simple competitive learning rule finds the prototype nearest an input and moves only that winner toward the input. It can adapt representative locations, but its outcome depends on initialization, input order, step size, and the tie rule.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:pythagorean-theorem
  - math:concept:artificial-neuron
- depth:
  []

## Definition

- setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
- formal latex: j=\operatorname{argmin}_i\lVert x-w_i\rVert,\qquad w_j^{new}=w_j+\eta(x-w_j)
- signature:
  - x: input measurement
  - w i: prototype i
  - j: chosen nearest prototype
  - \eta: learning fraction
- conditions:
  - The examples use one-dimensional Euclidean distance.
  - The learning fraction is between zero and one.
  - Ties choose the smaller prototype index; all losing prototypes stay fixed.
- domain notes: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:competitive-learning

## Grammar

- pronunciation: Competitive learning
- expression latex: j=\operatorname{argmin}_i\lVert x-w_i\rVert,\qquad w_j^{new}=w_j+\eta(x-w_j)
- formation rule: A simple competitive learning rule finds the prototype nearest an input and moves only that winner toward the input. It can adapt representative locations, but its outcome depends on initialization, input order, step size, and the tie rule.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: input measurement
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_i
    - role: prototype i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: j
    - role: chosen nearest prototype
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \eta
    - role: learning fraction
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:competitive-learning:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: j=\operatorname{argmin}_i\lVert x-w_i\rVert,\qquad w_j^{new}=w_j+\eta(x-w_j)
      - scope ref: scope:competitive-learning
  - scopes:
    - Item:
      - id: scope:competitive-learning
      - kind: guidedConcept
      - domain condition: The examples use one-dimensional Euclidean distance. The learning fraction is between zero and one. Ties choose the smaller prototype index; all losing prototypes stay fixed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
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
  - claim: Compare the input with each current prototype.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use one-dimensional Euclidean distance. The learning fraction is between zero and one. Ties choose the smaller prototype index; all losing prototypes stay fixed.
  - derivation: d_i=|x-w_i|
- Item:
  - claim: Pick the smallest distance using the declared tie rule.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use one-dimensional Euclidean distance. The learning fraction is between zero and one. Ties choose the smaller prototype index; all losing prototypes stay fixed.
  - derivation: j=\operatorname{argmin}_i d_i
- Item:
  - claim: Apply a fraction of the winner-to-input displacement.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use one-dimensional Euclidean distance. The learning fraction is between zero and one. Ties choose the smaller prototype index; all losing prototypes stay fixed.
  - derivation: \Delta w_j=\eta(x-w_j)

## Examples

- Item:
  - id: math:example:competitive-learning:case-1
  - title: Move the left marker
  - role: original_guided_example
  - question: Move the left marker
  - setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
  - assumptions:
    - Use exactly the stated case givens: Prototypes 0 and 4; input 1; learning fraction 0.5.
  - inputs:
    - description: Prototypes 0 and 4; input 1; learning fraction 0.5.
  - steps:
    - Item:
      - index: 1
      - expression: Distances are 1 and 3
      - reason: The marker at zero wins.
    - Item:
      - index: 2
      - expression: 0+0.5(1−0)=0.5
      - reason: Move halfway toward the input.
  - result:
    - conclusion: Prototypes become 0.5 and 4.
  - interpretation: One representative changes; the other does not.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Prototypes become 0.5 and 4.
  - limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use one-dimensional Euclidean distance.
    - The learning fraction is between zero and one.
    - Ties choose the smaller prototype index; all losing prototypes stay fixed.
- Item:
  - id: math:example:competitive-learning:case-2
  - title: Move the right marker
  - role: original_guided_example
  - question: Move the right marker
  - setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
  - assumptions:
    - Use exactly the stated case givens: Prototypes 0 and 4; input 3; fraction 0.5.
  - inputs:
    - description: Prototypes 0 and 4; input 3; fraction 0.5.
  - steps:
    - Item:
      - index: 1
      - expression: Distances are 3 and 1
      - reason: The right marker wins.
    - Item:
      - index: 2
      - expression: 4+0.5(3−4)=3.5
      - reason: Its displacement is negative.
  - result:
    - conclusion: Prototypes become 0 and 3.5.
  - interpretation: Learning can move a prototype in either direction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Prototypes become 0 and 3.5.
  - limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use one-dimensional Euclidean distance.
    - The learning fraction is between zero and one.
    - Ties choose the smaller prototype index; all losing prototypes stay fixed.
- Item:
  - id: math:example:competitive-learning:case-3
  - title: Freeze learning
  - role: original_guided_example
  - question: Freeze learning
  - setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
  - assumptions:
    - Use exactly the stated case givens: Prototypes 0 and 4; input 1; fraction 0.
  - inputs:
    - description: Prototypes 0 and 4; input 1; fraction 0.
  - steps:
    - Item:
      - index: 1
      - expression: Winner is the marker at zero
      - reason: Winner selection still occurs.
    - Item:
      - index: 2
      - expression: 0+0(1−0)=0
      - reason: A zero learning fraction changes nothing.
  - result:
    - conclusion: Prototypes stay 0 and 4.
  - interpretation: Selection and adaptation are separate operations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Prototypes stay 0 and 4.
  - limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use one-dimensional Euclidean distance.
    - The learning fraction is between zero and one.
    - Ties choose the smaller prototype index; all losing prototypes stay fixed.
- Item:
  - id: math:example:competitive-learning:case-4
  - title: Copy the input
  - role: original_guided_example
  - question: Copy the input
  - setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
  - assumptions:
    - Use exactly the stated case givens: Prototypes 0 and 4; input 3; fraction 1.
  - inputs:
    - description: Prototypes 0 and 4; input 3; fraction 1.
  - steps:
    - Item:
      - index: 1
      - expression: The marker at 4 wins
      - reason: Its distance is one.
    - Item:
      - index: 2
      - expression: 4+1(3−4)=3
      - reason: A full step places it at the input.
  - result:
    - conclusion: Prototypes become 0 and 3.
  - interpretation: A large step follows this observation completely.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Prototypes become 0 and 3.
  - limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use one-dimensional Euclidean distance.
    - The learning fraction is between zero and one.
    - Ties choose the smaller prototype index; all losing prototypes stay fixed.
- Item:
  - id: math:example:competitive-learning:case-5
  - title: Resolve a tie
  - role: original_guided_example
  - question: Resolve a tie
  - setting: A sorter has two movable reference markers on a ruler. Place a new parcel measurement on the ruler, highlight the closer marker, and move that marker part of the gap.
  - assumptions:
    - Use exactly the stated case givens: Prototypes 0 and 4; input 2; fraction 0.5.
  - inputs:
    - description: Prototypes 0 and 4; input 2; fraction 0.5.
  - steps:
    - Item:
      - index: 1
      - expression: Both distances equal 2
      - reason: Distance alone cannot identify a unique winner.
    - Item:
      - index: 2
      - expression: Choose index 1; 0+0.5(2−0)=1
      - reason: Apply the explicit index tie rule.
  - result:
    - conclusion: Prototypes become 1 and 4.
  - interpretation: The selected side reflects a convention, not stronger evidence.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Prototypes become 1 and 4.
  - limits: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use one-dimensional Euclidean distance.
    - The learning fraction is between zero and one.
    - Ties choose the smaller prototype index; all losing prototypes stay fixed.

## Glossary

- Item:
  - id: local-competitive-learning-prototype
  - title: Prototype
  - definition: A representative location used to compare inputs.
  - example: A sorter marker at 4 represents nearby measurements.
  - symbols:
    []
- Item:
  - id: local-competitive-learning-winner
  - title: Winner
  - definition: The selected unit under the stated competition rule.
  - example: The marker at zero wins for input one.
  - symbols:
    []
- Item:
  - id: local-competitive-learning-learning-fraction
  - title: Learning fraction
  - definition: The proportion of the input displacement applied in an update.
  - example: A fraction of 0.5 moves halfway.
  - symbols:
    []
- Item:
  - id: local-competitive-learning-initialization
  - title: Initialization
  - definition: The choice of model values before updates begin.
  - example: Starting markers at 0 and 4 can differ from starting both at 0.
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
  - target: math:concept:pythagorean-theorem
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:artificial-neuron
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:competitive-learning
- renderer id: competitive-learning-visual-model
- renderer version: 1
- model id: competitive-learning-visual-model
- model revision: 1
- expression id: ast:competitive-learning:expression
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
      - case-1: Move the left marker
      - case-2: Move the right marker
      - case-3: Freeze learning
      - case-4: Copy the input
      - case-5: Resolve a tie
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
  - This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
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
  - prompt: What changes when only the nearest prototype learns?
  - answer: A simple competitive learning rule finds the prototype nearest an input and moves only that winner toward the input. It can adapt representative locations, but its outcome depends on initialization, input order, step size, and the tie rule.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Move the left marker
  - mapping: One representative changes; the other does not.
  - limitations: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - evidence kind: constructed_example
  - example ref: math:example:competitive-learning:case-1
- Item:
  - context: Move the right marker
  - mapping: Learning can move a prototype in either direction.
  - limitations: This online rule does not guarantee an optimal clustering for arbitrary data or update schedules. A nearest prototype is not automatically a meaningful biological category.
  - evidence kind: constructed_example
  - example ref: math:example:competitive-learning:case-2

## Source Refs

- source:local-completion:competitive-learning

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:competitive-learning. [Original offline authoring: Competitive learning](). Locator: content/planning/local-systems-completion.json · competitive-learning. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
