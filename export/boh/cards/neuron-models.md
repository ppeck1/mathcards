---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:neuron-models", "id": "math:concept:neuron-models", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neuron-models", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a1d75ecf40761c15615b58c1eadcbe44a830a8f73888e3e0ad65071da29c7735"}, "purpose": "How do integration, leakage, and a reset create a toy spike event?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a1d75ecf40761c15615b58c1eadcbe44a830a8f73888e3e0ad65071da29c7735", "status": "draft", "title": "Neuron models", "topics": ["mathematics", "computational-neuroscience", "neuron models"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Neuron models

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:neuron-models; revision 0.1.0-draft. Setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero. Expression: $u_{t+1}=\alpha v_t+I_t,\quad s_{t+1}=\begin{cases}1&u_{t+1}\ge\theta\\0&u_{t+1}<\theta\end{cases},\quad v_{t+1}=(1-s_{t+1})u_{t+1}$. Conditions required for a defined value (a case may test their violation): The reset value is zero and threshold is positive. Retention lies between zero and one; the examples use nonnegative states and inputs. At equality with threshold the event occurs. At most one event is represented per update, regardless of overshoot. Scope: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.

## Schema Version

0.1.0

## Id

math:concept:neuron-models

## Slug

neuron-models

## Type

concept

## Title

Neuron models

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

- neuron models

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How do integration, leakage, and a reset create a toy spike event?

## Meaning

A neuron model selects which cell behaviors to describe. A discrete integrate-and-fire sketch carries a voltage-like state, adds an input, compares it with a threshold, and resets after a modeled event. Its threshold and update interval are declared mathematical choices rather than measured firing behavior.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
  - math:concept:artificial-neuron
- depth:
  []

## Definition

- setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
- formal latex: u_{t+1}=\alpha v_t+I_t,\quad s_{t+1}=\begin{cases}1&u_{t+1}\ge\theta\\0&u_{t+1}<\theta\end{cases},\quad v_{t+1}=(1-s_{t+1})u_{t+1}
- signature:
  - u {t+1}: proposed pre-reset state at the next update
  - v t: stored state before the update
  - I t: input added at this update
  - \alpha: state retention multiplier between zero and one
  - \theta: positive threshold
  - s {t+1}: zero-or-one modeled event indicator
- conditions:
  - The reset value is zero and threshold is positive.
  - Retention lies between zero and one; the examples use nonnegative states and inputs.
  - At equality with threshold the event occurs.
  - At most one event is represented per update, regardless of overshoot.
- domain notes: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:neuron-models

## Grammar

- pronunciation: Neuron models
- expression latex: u_{t+1}=\alpha v_t+I_t,\quad s_{t+1}=\begin{cases}1&u_{t+1}\ge\theta\\0&u_{t+1}<\theta\end{cases},\quad v_{t+1}=(1-s_{t+1})u_{t+1}
- formation rule: A neuron model selects which cell behaviors to describe. A discrete integrate-and-fire sketch carries a voltage-like state, adds an input, compares it with a threshold, and resets after a modeled event. Its threshold and update interval are declared mathematical choices rather than measured firing behavior.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: u_{t+1}
    - role: proposed pre-reset state at the next update
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: v_t
    - role: stored state before the update
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I_t
    - role: input added at this update
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \alpha
    - role: state retention multiplier between zero and one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \theta
    - role: positive threshold
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: s_{t+1}
    - role: zero-or-one modeled event indicator
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:neuron-models:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: u_{t+1}=\alpha v_t+I_t,\quad s_{t+1}=\begin{cases}1&u_{t+1}\ge\theta\\0&u_{t+1}<\theta\end{cases},\quad v_{t+1}=(1-s_{t+1})u_{t+1}
      - scope ref: scope:neuron-models
  - scopes:
    - Item:
      - id: scope:neuron-models
      - kind: guidedConcept
      - domain condition: The reset value is zero and threshold is positive. Retention lies between zero and one; the examples use nonnegative states and inputs. At equality with threshold the event occurs. At most one event is represented per update, regardless of overshoot.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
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
  - claim: Carry part of the previous state and add the new input.
  - status: author-derived guided explanation; review pending
  - conditions: The reset value is zero and threshold is positive. Retention lies between zero and one; the examples use nonnegative states and inputs. At equality with threshold the event occurs. At most one event is represented per update, regardless of overshoot.
  - derivation: u_{t+1}=\alpha v_t+I_t
- Item:
  - claim: The declared greater-than-or-equal rule selects the event.
  - status: author-derived guided explanation; review pending
  - conditions: The reset value is zero and threshold is positive. Retention lies between zero and one; the examples use nonnegative states and inputs. At equality with threshold the event occurs. At most one event is represented per update, regardless of overshoot.
  - derivation: s_{t+1}=1\quad\text{if }u_{t+1}\ge\theta
- Item:
  - claim: An event resets to zero; otherwise keep the proposed state.
  - status: author-derived guided explanation; review pending
  - conditions: The reset value is zero and threshold is positive. Retention lies between zero and one; the examples use nonnegative states and inputs. At equality with threshold the event occurs. At most one event is represented per update, regardless of overshoot.
  - derivation: v_{t+1}=(1-s_{t+1})u_{t+1}

## Examples

- Item:
  - id: math:example:neuron-models:case-1
  - title: No drive at rest
  - role: original_guided_example
  - question: No drive at rest
  - setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
  - assumptions:
    - Use exactly the stated case givens: State0,retention1,input0,threshold1.
  - inputs:
    - description: State0,retention1,input0,threshold1.
  - steps:
    - Item:
      - index: 1
      - expression: Proposed state=1×0+0=0
      - reason: Integrate the supplied values.
    - Item:
      - index: 2
      - expression: 0<1, so event0 and next state0
      - reason: No event is triggered.
  - result:
    - conclusion: No change.
  - interpretation: The zero state is stable for this declared zero-input case.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No change.
  - limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reset value is zero and threshold is positive.
    - Retention lies between zero and one; the examples use nonnegative states and inputs.
    - At equality with threshold the event occurs.
    - At most one event is represented per update, regardless of overshoot.
- Item:
  - id: math:example:neuron-models:case-2
  - title: Accumulate two pulses
  - role: original_guided_example
  - question: Accumulate two pulses
  - setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
  - assumptions:
    - Use exactly the stated case givens: Start0,retention1,threshold1; each input0.6.
  - inputs:
    - description: Start0,retention1,threshold1; each input0.6.
  - steps:
    - Item:
      - index: 1
      - expression: First proposal0.6 gives no event and state0.6
      - reason: The first pulse remains below threshold.
    - Item:
      - index: 2
      - expression: Second proposal1.2 gives event1 and resets state0
      - reason: The accumulated state crosses the threshold.
  - result:
    - conclusion: Event on the second update.
  - interpretation: A carried state lets two individually subthreshold inputs combine.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Event on the second update.
  - limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reset value is zero and threshold is positive.
    - Retention lies between zero and one; the examples use nonnegative states and inputs.
    - At equality with threshold the event occurs.
    - At most one event is represented per update, regardless of overshoot.
- Item:
  - id: math:example:neuron-models:case-3
  - title: Leak a stored state
  - role: original_guided_example
  - question: Leak a stored state
  - setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
  - assumptions:
    - Use exactly the stated case givens: State0.8,retention0.5,input0,threshold1.
  - inputs:
    - description: State0.8,retention0.5,input0,threshold1.
  - steps:
    - Item:
      - index: 1
      - expression: Proposal=0.5×0.8=0.4
      - reason: Retention reduces the previous state.
    - Item:
      - index: 2
      - expression: 0.4<1, so next state0.4 and event0
      - reason: The threshold is not reached.
  - result:
    - conclusion: The trace decays.
  - interpretation: Leakage is separate from the threshold reset.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The trace decays.
  - limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reset value is zero and threshold is positive.
    - Retention lies between zero and one; the examples use nonnegative states and inputs.
    - At equality with threshold the event occurs.
    - At most one event is represented per update, regardless of overshoot.
- Item:
  - id: math:example:neuron-models:case-4
  - title: Equality triggers the event
  - role: original_guided_example
  - question: Equality triggers the event
  - setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
  - assumptions:
    - Use exactly the stated case givens: State0,input1,retention1,threshold1.
  - inputs:
    - description: State0,input1,retention1,threshold1.
  - steps:
    - Item:
      - index: 1
      - expression: Proposal=1
      - reason: The input lands exactly on threshold.
    - Item:
      - index: 2
      - expression: 1≥1, so event1 and next state0
      - reason: Use the declared inclusive comparison.
  - result:
    - conclusion: An event occurs.
  - interpretation: Changing ≥ to > would change this boundary case.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: An event occurs.
  - limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reset value is zero and threshold is positive.
    - Retention lies between zero and one; the examples use nonnegative states and inputs.
    - At equality with threshold the event occurs.
    - At most one event is represented per update, regardless of overshoot.
- Item:
  - id: math:example:neuron-models:case-5
  - title: Large input does not count multiple events
  - role: original_guided_example
  - question: Large input does not count multiple events
  - setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
  - assumptions:
    - Use exactly the stated case givens: State0,input3,retention1,threshold1.
  - inputs:
    - description: State0,input3,retention1,threshold1.
  - steps:
    - Item:
      - index: 1
      - expression: Proposal3≥1
      - reason: The threshold condition is true.
    - Item:
      - index: 2
      - expression: The indicator is still1 and next state0
      - reason: The model stores one event and discards the overshoot.
  - result:
    - conclusion: One modeled event this update.
  - interpretation: This discrete rule cannot infer how many real spikes might occur within a physical time interval.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One modeled event this update.
  - limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reset value is zero and threshold is positive.
    - Retention lies between zero and one; the examples use nonnegative states and inputs.
    - At equality with threshold the event occurs.
    - At most one event is represented per update, regardless of overshoot.

## Glossary

- Item:
  - id: local-neuron-models-preparation-integrate-and-fire-sketch
  - title: Integrate-and-fire sketch
  - definition: A model combining input integration with a threshold event and reset.
  - example: Two pulses of0.6 cross threshold1 on the second update.
  - symbols:
    []
- Item:
  - id: local-neuron-models-preparation-leakage
  - title: Leakage
  - definition: Reduction of a carried state under a retention multiplier below one.
  - example: State0.8 becomes0.4 with retention0.5 and no input.
  - symbols:
    []
- Item:
  - id: local-neuron-models-preparation-reset-rule
  - title: Reset rule
  - definition: The specified state transition after an event.
  - example: This model resets to zero.
  - symbols:
    []
- Item:
  - id: local-neuron-models-preparation-event-indicator
  - title: Event indicator
  - definition: A binary variable recording whether the model’s event condition is met.
  - example: It remains one even when the threshold is exceeded by a large amount.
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
  - target: math:concept:recurrence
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

- component id: component:neuron-models
- renderer id: neuron-models-visual-model
- renderer version: 1
- model id: neuron-models-visual-model
- model revision: 1
- expression id: ast:neuron-models:expression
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
      - case-1: No drive at rest
      - case-2: Accumulate two pulses
      - case-3: Leak a stored state
      - case-4: Equality triggers the event
      - case-5: Large input does not count multiple events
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
  - This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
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
  - prompt: How do integration, leakage, and a reset create a toy spike event?
  - answer: A neuron model selects which cell behaviors to describe. A discrete integrate-and-fire sketch carries a voltage-like state, adds an input, compares it with a threshold, and resets after a modeled event. Its threshold and update interval are declared mathematical choices rather than measured firing behavior.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: No drive at rest
  - mapping: The zero state is stable for this declared zero-input case.
  - limitations: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - evidence kind: constructed_example
  - example ref: math:example:neuron-models:case-1
- Item:
  - context: Accumulate two pulses
  - mapping: A carried state lets two individually subthreshold inputs combine.
  - limitations: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
  - evidence kind: constructed_example
  - example ref: math:example:neuron-models:case-2

## Source Refs

- source:local-completion:neuron-models

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:neuron-models. [Original offline authoring: Neuron models](). Locator: content/planning/local-systems-preparation-completion.json · neuron-models. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
