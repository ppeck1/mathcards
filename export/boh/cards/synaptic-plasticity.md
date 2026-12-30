---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:synaptic-plasticity", "id": "math:concept:synaptic-plasticity", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:synaptic-plasticity", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9c7213725fd7f7c436e4bc2f68f0ba9e6d4f8595264c466e6c769487dfaffd04"}, "purpose": "How does a bounded co-activity rule change a model connection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9c7213725fd7f7c436e4bc2f68f0ba9e6d4f8595264c466e6c769487dfaffd04", "status": "draft", "title": "Synaptic plasticity", "topics": ["mathematics", "computational-neuroscience", "synaptic plasticity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Synaptic plasticity

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:synaptic-plasticity; revision 0.1.0-draft. Setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit. Expression: $w'=\min(1,\max(0,w+\eta xy))$. Conditions required for a defined value (a case may test their violation): Weights are restricted to the closed interval from zero to one. Activities and update scale are nonnegative. For a sequence, apply the update to each pair in the stated order. The rule is a toy co-activity rule, not a calibrated physiological law. Scope: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.

## Schema Version

0.1.0

## Id

math:concept:synaptic-plasticity

## Slug

synaptic-plasticity

## Type

concept

## Title

Synaptic plasticity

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

- synaptic plasticity

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a bounded co-activity rule change a model connection?

## Meaning

Synaptic plasticity concerns changes in the efficacy or properties of synaptic interactions. A bounded co-activity rule gives one transparent mathematical exercise: add a term proportional to the product of pre- and postsynaptic activity, then keep the weight within a declared range. This rule permits strengthening only; real plasticity is not exhausted by it.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:hebbian-learning
  - math:concept:neural-summation
- depth:
  []

## Definition

- setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
- formal latex: w'=\min(1,\max(0,w+\eta xy))
- signature:
  - w: current model connection weight between zero and one
  - w': updated weight, not a derivative
  - \eta: nonnegative update scale
  - x: nonnegative presynaptic activity in the toy rule
  - y: nonnegative postsynaptic activity in the toy rule
  - c: the paired co-activity product xy
  - \tilde{}: accent marking the proposed unclipped weight in this guide
  - \tilde w: proposed weight before enforcing the zero-to-one bounds
- conditions:
  - Weights are restricted to the closed interval from zero to one.
  - Activities and update scale are nonnegative.
  - For a sequence, apply the update to each pair in the stated order.
  - The rule is a toy co-activity rule, not a calibrated physiological law.
- domain notes: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:synaptic-plasticity

## Grammar

- pronunciation: Synaptic plasticity
- expression latex: w'=\min(1,\max(0,w+\eta xy))
- formation rule: Synaptic plasticity concerns changes in the efficacy or properties of synaptic interactions. A bounded co-activity rule gives one transparent mathematical exercise: add a term proportional to the product of pre- and postsynaptic activity, then keep the weight within a declared range. This rule permits strengthening only; real plasticity is not exhausted by it.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: w
    - role: current model connection weight between zero and one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w'
    - role: updated weight, not a derivative
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \eta
    - role: nonnegative update scale
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: nonnegative presynaptic activity in the toy rule
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: nonnegative postsynaptic activity in the toy rule
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: the paired co-activity product xy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \tilde{}
    - role: accent marking the proposed unclipped weight in this guide
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \tilde w
    - role: proposed weight before enforcing the zero-to-one bounds
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:synaptic-plasticity:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: w'=\min(1,\max(0,w+\eta xy))
      - scope ref: scope:synaptic-plasticity
  - scopes:
    - Item:
      - id: scope:synaptic-plasticity
      - kind: guidedConcept
      - domain condition: Weights are restricted to the closed interval from zero to one. Activities and update scale are nonnegative. For a sequence, apply the update to each pair in the stated order. The rule is a toy co-activity rule, not a calibrated physiological law.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: A product uses both activities from the same update.
  - status: author-derived guided explanation; review pending
  - conditions: Weights are restricted to the closed interval from zero to one. Activities and update scale are nonnegative. For a sequence, apply the update to each pair in the stated order. The rule is a toy co-activity rule, not a calibrated physiological law.
  - derivation: c=xy
- Item:
  - claim: Scale co-activity and add it to the current weight.
  - status: author-derived guided explanation; review pending
  - conditions: Weights are restricted to the closed interval from zero to one. Activities and update scale are nonnegative. For a sequence, apply the update to each pair in the stated order. The rule is a toy co-activity rule, not a calibrated physiological law.
  - derivation: \tilde w=w+\eta c
- Item:
  - claim: Clipping keeps the result in the declared interval.
  - status: author-derived guided explanation; review pending
  - conditions: Weights are restricted to the closed interval from zero to one. Activities and update scale are nonnegative. For a sequence, apply the update to each pair in the stated order. The rule is a toy co-activity rule, not a calibrated physiological law.
  - derivation: w'=\min(1,\max(0,\tilde w))

## Examples

- Item:
  - id: math:example:synaptic-plasticity:case-1
  - title: A strengthening pair
  - role: original_guided_example
  - question: A strengthening pair
  - setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
  - assumptions:
    - Use exactly the stated case givens: w=0.2,update scale0.1,x=1,y=2.
  - inputs:
    - description: w=0.2,update scale0.1,x=1,y=2.
  - steps:
    - Item:
      - index: 1
      - expression: Product=1×2=2
      - reason: Both activities enter the same pair.
    - Item:
      - index: 2
      - expression: Proposed weight=0.2+0.1×2=0.4
      - reason: The value already lies within the allowed bounds.
  - result:
    - conclusion: Updated weight0.4.
  - interpretation: The change follows the declared product rule.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Updated weight0.4.
  - limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are restricted to the closed interval from zero to one.
    - Activities and update scale are nonnegative.
    - For a sequence, apply the update to each pair in the stated order.
    - The rule is a toy co-activity rule, not a calibrated physiological law.
- Item:
  - id: math:example:synaptic-plasticity:case-2
  - title: No presynaptic activity
  - role: original_guided_example
  - question: No presynaptic activity
  - setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
  - assumptions:
    - Use exactly the stated case givens: w=0.2,scale0.1,x=0,y=2.
  - inputs:
    - description: w=0.2,scale0.1,x=0,y=2.
  - steps:
    - Item:
      - index: 1
      - expression: Product=0×2=0
      - reason: One inactive member makes the product vanish.
    - Item:
      - index: 2
      - expression: New weight=0.2+0=0.2
      - reason: Clipping leaves the unchanged weight.
  - result:
    - conclusion: No update.
  - interpretation: Postsynaptic activity alone does not strengthen this rule.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No update.
  - limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are restricted to the closed interval from zero to one.
    - Activities and update scale are nonnegative.
    - For a sequence, apply the update to each pair in the stated order.
    - The rule is a toy co-activity rule, not a calibrated physiological law.
- Item:
  - id: math:example:synaptic-plasticity:case-3
  - title: Freeze the update scale
  - role: original_guided_example
  - question: Freeze the update scale
  - setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
  - assumptions:
    - Use exactly the stated case givens: w=0.2,scale0,x=1,y=2.
  - inputs:
    - description: w=0.2,scale0,x=1,y=2.
  - steps:
    - Item:
      - index: 1
      - expression: Scale times product=0×2=0
      - reason: The rule is explicitly disabled.
    - Item:
      - index: 2
      - expression: New weight=0.2
      - reason: The active pair changes nothing under a zero scale.
  - result:
    - conclusion: No update despite co-activity.
  - interpretation: Model activity and parameter change are separate conditions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No update despite co-activity.
  - limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are restricted to the closed interval from zero to one.
    - Activities and update scale are nonnegative.
    - For a sequence, apply the update to each pair in the stated order.
    - The rule is a toy co-activity rule, not a calibrated physiological law.
- Item:
  - id: math:example:synaptic-plasticity:case-4
  - title: Reach the upper bound
  - role: original_guided_example
  - question: Reach the upper bound
  - setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
  - assumptions:
    - Use exactly the stated case givens: w=0.9,scale0.2,x=1,y=2.
  - inputs:
    - description: w=0.9,scale0.2,x=1,y=2.
  - steps:
    - Item:
      - index: 1
      - expression: Proposed weight=0.9+0.2×2=1.3
      - reason: The unconstrained proposal exceeds one.
    - Item:
      - index: 2
      - expression: Clipped weight=min(1,1.3)=1
      - reason: Apply the declared boundary.
  - result:
    - conclusion: Updated weight1.
  - interpretation: The final change is smaller than the unbounded proposal.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Updated weight1.
  - limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are restricted to the closed interval from zero to one.
    - Activities and update scale are nonnegative.
    - For a sequence, apply the update to each pair in the stated order.
    - The rule is a toy co-activity rule, not a calibrated physiological law.
- Item:
  - id: math:example:synaptic-plasticity:case-5
  - title: Same averages, different pairing
  - role: original_guided_example
  - question: Same averages, different pairing
  - setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
  - assumptions:
    - Use exactly the stated case givens: Start w=0,scale0.1; compare pairs (1,0),(0,1) with pairs (1,1),(0,0).
  - inputs:
    - description: Start w=0,scale0.1; compare pairs (1,0),(0,1) with pairs (1,1),(0,0).
  - steps:
    - Item:
      - index: 1
      - expression: First sequence has products0,0 and final weight0
      - reason: No simultaneous co-activity occurs.
    - Item:
      - index: 2
      - expression: Second has products1,0 and final weight0.1
      - reason: One paired coincidence occurs; clipping is inactive.
  - result:
    - conclusion: Both sequences average0.5 in each activity, but updates differ.
  - interpretation: A product of paired values is not determined by their separate means.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both sequences average0.5 in each activity, but updates differ.
  - limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are restricted to the closed interval from zero to one.
    - Activities and update scale are nonnegative.
    - For a sequence, apply the update to each pair in the stated order.
    - The rule is a toy co-activity rule, not a calibrated physiological law.

## Glossary

- Item:
  - id: local-synaptic-plasticity-preparation-synaptic-efficacy
  - title: Synaptic efficacy
  - definition: The influence of a synaptic interaction under specified conditions.
  - example: A model weight is one simplified representation of efficacy.
  - symbols:
    []
- Item:
  - id: local-synaptic-plasticity-preparation-co-activity
  - title: Co-activity
  - definition: Activity values paired in the same declared observation or update.
  - example: The pair (1,1) has a nonzero product.
  - symbols:
    []
- Item:
  - id: local-synaptic-plasticity-preparation-clipping
  - title: Clipping
  - definition: Restricting a proposed value to a stated interval.
  - example: A proposed1.3 is clipped to1.
  - symbols:
    []
- Item:
  - id: local-synaptic-plasticity-preparation-potentiation-only-rule
  - title: Potentiation-only rule
  - definition: An update rule allowing increases or no change but no decreases under its conditions.
  - example: Nonnegative products cannot reduce this model’s weight.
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
  - target: math:concept:hebbian-learning
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:neural-summation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:synaptic-plasticity
- renderer id: synaptic-plasticity-visual-model
- renderer version: 1
- model id: synaptic-plasticity-visual-model
- model revision: 1
- expression id: ast:synaptic-plasticity:expression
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
      - case-1: A strengthening pair
      - case-2: No presynaptic activity
      - case-3: Freeze the update scale
      - case-4: Reach the upper bound
      - case-5: Same averages, different pairing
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
  - This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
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
  - prompt: How does a bounded co-activity rule change a model connection?
  - answer: Synaptic plasticity concerns changes in the efficacy or properties of synaptic interactions. A bounded co-activity rule gives one transparent mathematical exercise: add a term proportional to the product of pre- and postsynaptic activity, then keep the weight within a declared range. This rule permits strengthening only; real plasticity is not exhausted by it.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A strengthening pair
  - mapping: The change follows the declared product rule.
  - limitations: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - evidence kind: constructed_example
  - example ref: math:example:synaptic-plasticity:case-1
- Item:
  - context: No presynaptic activity
  - mapping: Postsynaptic activity alone does not strengthen this rule.
  - limitations: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
  - evidence kind: constructed_example
  - example ref: math:example:synaptic-plasticity:case-2

## Source Refs

- source:local-completion:synaptic-plasticity

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:synaptic-plasticity. [Original offline authoring: Synaptic plasticity](). Locator: content/planning/local-systems-preparation-completion.json · synaptic-plasticity. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
