---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:neural-circuits", "id": "math:concept:neural-circuits", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neural-circuits", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6b531caf7b4fb82db7028b576a97072abe9537cd28d76ac4407a5dbb11aac779"}, "purpose": "How does a pathway’s arrangement change its combined effect?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6b531caf7b4fb82db7028b576a97072abe9537cd28d76ac4407a5dbb11aac779", "status": "draft", "title": "Neural circuits", "topics": ["mathematics", "computational-neuroscience", "neural circuits"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Neural circuits

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:neural-circuits; revision 0.1.0-draft. Setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel. Expression: $h=ax,\qquad y=bh+cx=(ab+c)x$. Conditions required for a defined value (a case may test their violation): Signals add linearly and there are no delays or saturation. Negative gains represent inhibitory influence in this abstract model. No parameter is claimed to be a measured synaptic strength. Scope: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.

## Schema Version

0.1.0

## Id

math:concept:neural-circuits

## Slug

neural-circuits

## Type

concept

## Title

Neural circuits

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

- neural circuits

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a pathway’s arrangement change its combined effect?

## Meaning

A circuit model specifies which units influence which other units and how those influences combine. In a simple linear feedforward circuit, gains multiply along a path and contributions add where paths meet. Signs and connectivity therefore matter even before more realistic nonlinear dynamics are introduced.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-model
  - math:concept:artificial-neuron
- depth:
  []

## Definition

- setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel.
- formal latex: h=ax,\qquad y=bh+cx=(ab+c)x
- signature:
  - x: input signal
  - h: intermediate signal
  - y: output signal
  - a: first pathway gain
  - b: second pathway gain
  - c: direct pathway gain
- conditions:
  - Signals add linearly and there are no delays or saturation.
  - Negative gains represent inhibitory influence in this abstract model.
  - No parameter is claimed to be a measured synaptic strength.
- domain notes: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:neural-circuits

## Grammar

- pronunciation: Neural circuits
- expression latex: h=ax,\qquad y=bh+cx=(ab+c)x
- formation rule: A circuit model specifies which units influence which other units and how those influences combine. In a simple linear feedforward circuit, gains multiply along a path and contributions add where paths meet. Signs and connectivity therefore matter even before more realistic nonlinear dynamics are introduced.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: input signal
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: intermediate signal
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: output signal
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: first pathway gain
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second pathway gain
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: direct pathway gain
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:neural-circuits:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h=ax,\qquad y=bh+cx=(ab+c)x
      - scope ref: scope:neural-circuits
  - scopes:
    - Item:
      - id: scope:neural-circuits
      - kind: guidedConcept
      - domain condition: Signals add linearly and there are no delays or saturation. Negative gains represent inhibitory influence in this abstract model. No parameter is claimed to be a measured synaptic strength.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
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
  - claim: Multiply the input by the first gain.
  - status: author-derived guided explanation; review pending
  - conditions: Signals add linearly and there are no delays or saturation. Negative gains represent inhibitory influence in this abstract model. No parameter is claimed to be a measured synaptic strength.
  - derivation: h=ax
- Item:
  - claim: A two-connection path multiplies both gains.
  - status: author-derived guided explanation; review pending
  - conditions: Signals add linearly and there are no delays or saturation. Negative gains represent inhibitory influence in this abstract model. No parameter is claimed to be a measured synaptic strength.
  - derivation: bh=abx
- Item:
  - claim: The output sums the indirect and direct contributions.
  - status: author-derived guided explanation; review pending
  - conditions: Signals add linearly and there are no delays or saturation. Negative gains represent inhibitory influence in this abstract model. No parameter is claimed to be a measured synaptic strength.
  - derivation: y=abx+cx

## Examples

- Item:
  - id: math:example:neural-circuits:case-1
  - title: Serial amplification
  - role: original_guided_example
  - question: Serial amplification
  - setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel.
  - assumptions:
    - Use exactly the stated case givens: x=1,a=2,b=3,c=0.
  - inputs:
    - description: x=1,a=2,b=3,c=0.
  - steps:
    - Item:
      - index: 1
      - expression: h=2×1=2
      - reason: Apply the first connection.
    - Item:
      - index: 2
      - expression: y=3×2=6
      - reason: Apply the second connection.
  - result:
    - conclusion: Output 6.
  - interpretation: Two serial gains multiply.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 6.
  - limits: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Signals add linearly and there are no delays or saturation.
    - Negative gains represent inhibitory influence in this abstract model.
    - No parameter is claimed to be a measured synaptic strength.
- Item:
  - id: math:example:neural-circuits:case-2
  - title: An inhibitory second stage
  - role: original_guided_example
  - question: An inhibitory second stage
  - setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel.
  - assumptions:
    - Use exactly the stated case givens: x=2,a=1,b=−1,c=0.
  - inputs:
    - description: x=2,a=1,b=−1,c=0.
  - steps:
    - Item:
      - index: 1
      - expression: h=1×2=2
      - reason: The first stage preserves the signal.
    - Item:
      - index: 2
      - expression: y=−1×2=−2
      - reason: The second stage reverses the sign.
  - result:
    - conclusion: Output−2.
  - interpretation: Pathway sign depends on all its connections.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output−2.
  - limits: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Signals add linearly and there are no delays or saturation.
    - Negative gains represent inhibitory influence in this abstract model.
    - No parameter is claimed to be a measured synaptic strength.
- Item:
  - id: math:example:neural-circuits:case-3
  - title: Parallel cancellation
  - role: original_guided_example
  - question: Parallel cancellation
  - setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel.
  - assumptions:
    - Use exactly the stated case givens: x=3,a=1,b=2,c=−2.
  - inputs:
    - description: x=3,a=1,b=2,c=−2.
  - steps:
    - Item:
      - index: 1
      - expression: Indirect contribution=1×2×3=6
      - reason: The two-stage path adds six.
    - Item:
      - index: 2
      - expression: Direct contribution=−2×3=−6; y=0
      - reason: The paths cancel exactly in this linear case.
  - result:
    - conclusion: Output 0.
  - interpretation: No output does not imply no internal activity.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 0.
  - limits: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Signals add linearly and there are no delays or saturation.
    - Negative gains represent inhibitory influence in this abstract model.
    - No parameter is claimed to be a measured synaptic strength.
- Item:
  - id: math:example:neural-circuits:case-4
  - title: Double inhibition
  - role: original_guided_example
  - question: Double inhibition
  - setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel.
  - assumptions:
    - Use exactly the stated case givens: x=1,a=−2,b=−3,c=0.
  - inputs:
    - description: x=1,a=−2,b=−3,c=0.
  - steps:
    - Item:
      - index: 1
      - expression: h=−2
      - reason: The intermediate signal is negative.
    - Item:
      - index: 2
      - expression: y=(−3)(−2)=6
      - reason: A second negative influence reverses it again.
  - result:
    - conclusion: Output 6.
  - interpretation: Two negative path gains have a positive product.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 6.
  - limits: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Signals add linearly and there are no delays or saturation.
    - Negative gains represent inhibitory influence in this abstract model.
    - No parameter is claimed to be a measured synaptic strength.
- Item:
  - id: math:example:neural-circuits:case-5
  - title: Remove one path
  - role: original_guided_example
  - question: Remove one path
  - setting: A laboratory sketch has a sensory input, an intermediate unit, and an output indicator. Trace one positive path and one negative path to see how the final signal can reinforce or cancel.
  - assumptions:
    - Use exactly the stated case givens: x=2,a=0,b=5,c=1.
  - inputs:
    - description: x=2,a=0,b=5,c=1.
  - steps:
    - Item:
      - index: 1
      - expression: h=0×2=0
      - reason: The indirect path is disconnected at its first gain.
    - Item:
      - index: 2
      - expression: y=5×0+1×2=2
      - reason: The direct path still contributes.
  - result:
    - conclusion: Output 2.
  - interpretation: Circuit arrangement determines which signals remain after a connection is removed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 2.
  - limits: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Signals add linearly and there are no delays or saturation.
    - Negative gains represent inhibitory influence in this abstract model.
    - No parameter is claimed to be a measured synaptic strength.

## Glossary

- Item:
  - id: local-neural-circuits-pathway
  - title: Pathway
  - definition: An ordered route through the connections of a model circuit.
  - example: Input to intermediate to output is one pathway.
  - symbols:
    []
- Item:
  - id: local-neural-circuits-feedforward
  - title: Feedforward
  - definition: An arrangement whose signals pass forward without a directed feedback cycle.
  - example: The output does not return to the input here.
  - symbols:
    []
- Item:
  - id: local-neural-circuits-inhibitory-influence
  - title: Inhibitory influence
  - definition: A negative contribution under a stated signal convention.
  - example: A gain of −1 subtracts the incoming signal.
  - symbols:
    []
- Item:
  - id: local-neural-circuits-parallel-paths
  - title: Parallel paths
  - definition: Distinct routes that connect a source to a common destination.
  - example: Direct and indirect paths both reach the output.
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
  - target: math:concept:linear-model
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

- component id: component:neural-circuits
- renderer id: neural-circuits-visual-model
- renderer version: 1
- model id: neural-circuits-visual-model
- model revision: 1
- expression id: ast:neural-circuits:expression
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
      - case-1: Serial amplification
      - case-2: An inhibitory second stage
      - case-3: Parallel cancellation
      - case-4: Double inhibition
      - case-5: Remove one path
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
  - Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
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
  - prompt: How does a pathway’s arrangement change its combined effect?
  - answer: A circuit model specifies which units influence which other units and how those influences combine. In a simple linear feedforward circuit, gains multiply along a path and contributions add where paths meet. Signs and connectivity therefore matter even before more realistic nonlinear dynamics are introduced.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Serial amplification
  - mapping: Two serial gains multiply.
  - limitations: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - evidence kind: constructed_example
  - example ref: math:example:neural-circuits:case-1
- Item:
  - context: An inhibitory second stage
  - mapping: Pathway sign depends on all its connections.
  - limitations: Real neural activity includes spiking, nonlinear responses, delays, and many cell types; this diagram establishes none of those details. Changing a model connection is not evidence that the same intervention in tissue would have the predicted effect.
  - evidence kind: constructed_example
  - example ref: math:example:neural-circuits:case-2

## Source Refs

- source:local-completion:neural-circuits

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:neural-circuits. [Original offline authoring: Neural circuits](). Locator: content/planning/local-systems-completion.json · neural-circuits. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
