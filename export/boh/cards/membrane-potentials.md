---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:membrane-potentials", "id": "math:concept:membrane-potentials", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:membrane-potentials", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0c1ceb7d7226cb2ce52d0cdd827315cfa56d8366bb03eff954c4f99547a89b22"}, "purpose": "How does a passive voltage approach a resting level?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0c1ceb7d7226cb2ce52d0cdd827315cfa56d8366bb03eff954c4f99547a89b22", "status": "draft", "title": "Membrane potentials", "topics": ["mathematics", "computational-neuroscience", "membrane potentials"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Membrane potentials

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:membrane-potentials; revision 0.1.0-draft. Setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two. Expression: $V(t)=E+(V_0-E)\exp(-t/\tau)$. Conditions required for a defined value (a case may test their violation): A passive single compartment has constant equilibrium and positive time constant. Values are declared teaching parameters, not reference ranges for a cell type. Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent. Scope: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.

## Schema Version

0.1.0

## Id

math:concept:membrane-potentials

## Slug

membrane-potentials

## Type

concept

## Title

Membrane potentials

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

- membrane potentials

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a passive voltage approach a resting level?

## Meaning

A membrane potential is a voltage difference across a cell membrane. A passive single-compartment model describes one limited behavior: with constant parameters and no active channel dynamics, the voltage relaxes exponentially toward an equilibrium value. Its time constant sets the rate of that approach.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:exponential-change
  - math:concept:continuous-flow
- depth:
  []

## Definition

- setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
- formal latex: V(t)=E+(V_0-E)\exp(-t/\tau)
- signature:
  - V(t): model voltage at time t under the declared passive relaxation
  - E: constant equilibrium voltage
  - V 0: initial voltage
  - \tau: positive time constant
- conditions:
  - A passive single compartment has constant equilibrium and positive time constant.
  - Values are declared teaching parameters, not reference ranges for a cell type.
  - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
- domain notes: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:membrane-potentials

## Grammar

- pronunciation: Membrane potentials
- expression latex: V(t)=E+(V_0-E)\exp(-t/\tau)
- formation rule: A membrane potential is a voltage difference across a cell membrane. A passive single-compartment model describes one limited behavior: with constant parameters and no active channel dynamics, the voltage relaxes exponentially toward an equilibrium value. Its time constant sets the rate of that approach.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: V(t)
    - role: model voltage at time t under the declared passive relaxation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E
    - role: constant equilibrium voltage
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V_0
    - role: initial voltage
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \tau
    - role: positive time constant
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:membrane-potentials:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: V(t)=E+(V_0-E)\exp(-t/\tau)
      - scope ref: scope:membrane-potentials
  - scopes:
    - Item:
      - id: scope:membrane-potentials
      - kind: guidedConcept
      - domain condition: A passive single compartment has constant equilibrium and positive time constant. Values are declared teaching parameters, not reference ranges for a cell type. Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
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
  - claim: Subtract the equilibrium from the initial voltage.
  - status: author-derived guided explanation; review pending
  - conditions: A passive single compartment has constant equilibrium and positive time constant. Values are declared teaching parameters, not reference ranges for a cell type. Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
  - derivation: V_0-E=-20
- Item:
  - claim: After one time constant, the gap is multiplied by one over e.
  - status: author-derived guided explanation; review pending
  - conditions: A passive single compartment has constant equilibrium and positive time constant. Values are declared teaching parameters, not reference ranges for a cell type. Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
  - derivation: V(\tau)-E=(V_0-E)e^{-1}
- Item:
  - claim: Add the decayed difference back to the equilibrium.
  - status: author-derived guided explanation; review pending
  - conditions: A passive single compartment has constant equilibrium and positive time constant. Values are declared teaching parameters, not reference ranges for a cell type. Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
  - derivation: V(t)=E+(V_0-E)e^{-t/\tau}

## Examples

- Item:
  - id: math:example:membrane-potentials:case-1
  - title: At the starting moment
  - role: original_guided_example
  - question: At the starting moment
  - setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
  - assumptions:
    - Use exactly the stated case givens: E=−60,V0=−80,τ=10,t=0.
  - inputs:
    - description: E=−60,V0=−80,τ=10,t=0.
  - steps:
    - Item:
      - index: 1
      - expression: exp(0)=1
      - reason: No relaxation time has elapsed.
    - Item:
      - index: 2
      - expression: V=−60+(−20)×1=−80
      - reason: Restore the equilibrium offset.
  - result:
    - conclusion: Voltage starts at −80.
  - interpretation: The formula respects the supplied starting state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Voltage starts at −80.
  - limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A passive single compartment has constant equilibrium and positive time constant.
    - Values are declared teaching parameters, not reference ranges for a cell type.
    - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
- Item:
  - id: math:example:membrane-potentials:case-2
  - title: One time constant
  - role: original_guided_example
  - question: One time constant
  - setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
  - assumptions:
    - Use exactly the stated case givens: Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 10 in matching time units.
  - inputs:
    - description: Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 10 in matching time units.
  - steps:
    - Item:
      - index: 1
      - expression: t/τ=1; exp(−1)≈0.3679
      - reason: One time constant leaves about 36.8 percent of the gap.
    - Item:
      - index: 2
      - expression: V≈−60−20×0.3679=−67.36
      - reason: The negative gap remains negative.
  - result:
    - conclusion: Voltage is about −67.36.
  - interpretation: The model approaches equilibrium without reaching it in this finite step.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Voltage is about −67.36.
  - limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A passive single compartment has constant equilibrium and positive time constant.
    - Values are declared teaching parameters, not reference ranges for a cell type.
    - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
- Item:
  - id: math:example:membrane-potentials:case-3
  - title: Two time constants
  - role: original_guided_example
  - question: Two time constants
  - setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
  - assumptions:
    - Use exactly the stated case givens: Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 20 in matching time units.
  - inputs:
    - description: Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 20 in matching time units.
  - steps:
    - Item:
      - index: 1
      - expression: exp(−2)≈0.1353
      - reason: Another time constant shrinks the remaining gap.
    - Item:
      - index: 2
      - expression: V≈−60−20×0.1353=−62.71
      - reason: Apply the smaller difference.
  - result:
    - conclusion: Voltage is about −62.71.
  - interpretation: Equal time intervals shrink the gap by equal factors, not equal voltage increments.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Voltage is about −62.71.
  - limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A passive single compartment has constant equilibrium and positive time constant.
    - Values are declared teaching parameters, not reference ranges for a cell type.
    - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
- Item:
  - id: math:example:membrane-potentials:case-4
  - title: Start at equilibrium
  - role: original_guided_example
  - question: Start at equilibrium
  - setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
  - assumptions:
    - Use exactly the stated case givens: E=−60,V0=−60,τ=10.
  - inputs:
    - description: E=−60,V0=−60,τ=10.
  - steps:
    - Item:
      - index: 1
      - expression: V0−E=0
      - reason: There is no initial difference to decay.
    - Item:
      - index: 2
      - expression: V(t)=−60+0=−60
      - reason: The result holds at every nonnegative time.
  - result:
    - conclusion: Voltage stays −60.
  - interpretation: An equilibrium is an unchanged state under these fixed conditions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Voltage stays −60.
  - limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A passive single compartment has constant equilibrium and positive time constant.
    - Values are declared teaching parameters, not reference ranges for a cell type.
    - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.
- Item:
  - id: math:example:membrane-potentials:case-5
  - title: A slower membrane model
  - role: original_guided_example
  - question: A slower membrane model
  - setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
  - assumptions:
    - Use exactly the stated case givens: E=−60,V0=−80,t=10; increase τ from10 to20.
  - inputs:
    - description: E=−60,V0=−80,t=10; increase τ from10 to20.
  - steps:
    - Item:
      - index: 1
      - expression: t/τ=0.5; exp(−0.5)≈0.6065
      - reason: Less normalized time has elapsed.
    - Item:
      - index: 2
      - expression: V≈−60−20×0.6065=−72.13
      - reason: More of the initial gap remains.
  - result:
    - conclusion: Voltage is about −72.13.
  - interpretation: A larger time constant makes this passive approach slower.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Voltage is about −72.13.
  - limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A passive single compartment has constant equilibrium and positive time constant.
    - Values are declared teaching parameters, not reference ranges for a cell type.
    - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.

## Glossary

- Item:
  - id: local-membrane-potentials-membrane-potential
  - title: Membrane potential
  - definition: The electrical potential difference across a cell membrane.
  - example: The model represents inside-minus-outside voltage by V.
  - symbols:
    []
- Item:
  - id: local-membrane-potentials-passive-compartment
  - title: Passive compartment
  - definition: A model region without active voltage-dependent channel dynamics.
  - example: One ideal compartment has one voltage value.
  - symbols:
    []
- Item:
  - id: local-membrane-potentials-time-constant
  - title: Time constant
  - definition: The interval over which an exponential difference shrinks by a factor of e.
  - example: At t=τ the starting gap has fraction exp(−1).
  - symbols:
    []
- Item:
  - id: local-membrane-potentials-equilibrium-voltage
  - title: Equilibrium voltage
  - definition: The constant voltage approached under the fixed passive model.
  - example: The model target is −60, not an asserted clinical value.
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
  - target: math:concept:exponential-change
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:continuous-flow
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:membrane-potentials
- renderer id: membrane-potentials-visual-model
- renderer version: 1
- model id: membrane-potentials-visual-model
- model revision: 1
- expression id: ast:membrane-potentials:expression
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
      - case-1: At the starting moment
      - case-2: One time constant
      - case-3: Two time constants
      - case-4: Start at equilibrium
      - case-5: A slower membrane model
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
  - This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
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
  - prompt: How does a passive voltage approach a resting level?
  - answer: A membrane potential is a voltage difference across a cell membrane. A passive single-compartment model describes one limited behavior: with constant parameters and no active channel dynamics, the voltage relaxes exponentially toward an equilibrium value. Its time constant sets the rate of that approach.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: At the starting moment
  - mapping: The formula respects the supplied starting state.
  - limitations: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - evidence kind: constructed_example
  - example ref: math:example:membrane-potentials:case-1
- Item:
  - context: One time constant
  - mapping: The model approaches equilibrium without reaching it in this finite step.
  - limitations: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
  - evidence kind: constructed_example
  - example ref: math:example:membrane-potentials:case-2

## Source Refs

- source:local-completion:membrane-potentials

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:membrane-potentials. [Original offline authoring: Membrane potentials](). Locator: content/planning/local-systems-completion.json · membrane-potentials. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
