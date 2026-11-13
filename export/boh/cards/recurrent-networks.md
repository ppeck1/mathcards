---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:recurrent-networks", "id": "math:concept:recurrent-networks", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:recurrent-networks", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b5c4774c48daf58272375e8c47210dad6013269d70bfa213cb92fb81a98f8a64"}, "purpose": "How does yesterday’s state change today’s output?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b5c4774c48daf58272375e8c47210dad6013269d70bfa213cb92fb81a98f8a64", "status": "draft", "title": "Recurrent networks", "topics": ["mathematics", "computation", "recurrent networks"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recurrent networks

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:recurrent-networks; revision 0.1.0-draft. Setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input. Expression: $h_{t+1}=a h_t+b x_t$. Conditions required for a defined value (a case may test their violation): The card uses a deterministic scalar linear recurrence. Inputs and initial state are explicitly supplied. Convergence examples assume the specified constant parameters for all steps. Scope: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.

## Schema Version

0.1.0

## Id

math:concept:recurrent-networks

## Slug

recurrent-networks

## Type

concept

## Title

Recurrent networks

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

- recurrent networks

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How does yesterday’s state change today’s output?

## Meaning

A recurrent model feeds its state into the next update. Even a scalar linear recurrence can retain, decay, alternate, or amplify an initial signal. The recurrence must specify both the starting state and the input sequence before a trajectory is determined.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
  - math:concept:linear-model
- depth:
  []

## Definition

- setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
- formal latex: h_{t+1}=a h_t+b x_t
- signature:
  - h t: state at step t
  - x t: input at step t
  - a: retained state multiplier
  - b: input multiplier
- conditions:
  - The card uses a deterministic scalar linear recurrence.
  - Inputs and initial state are explicitly supplied.
  - Convergence examples assume the specified constant parameters for all steps.
- domain notes: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:recurrent-networks

## Grammar

- pronunciation: Recurrent networks
- expression latex: h_{t+1}=a h_t+b x_t
- formation rule: A recurrent model feeds its state into the next update. Even a scalar linear recurrence can retain, decay, alternate, or amplify an initial signal. The recurrence must specify both the starting state and the input sequence before a trajectory is determined.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: h_t
    - role: state at step t
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_t
    - role: input at step t
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: retained state multiplier
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: input multiplier
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:recurrent-networks:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h_{t+1}=a h_t+b x_t
      - scope ref: scope:recurrent-networks
  - scopes:
    - Item:
      - id: scope:recurrent-networks
      - kind: guidedConcept
      - domain condition: The card uses a deterministic scalar linear recurrence. Inputs and initial state are explicitly supplied. Convergence examples assume the specified constant parameters for all steps.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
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
  - claim: A previous value supplies memory.
  - status: author-derived guided explanation; review pending
  - conditions: The card uses a deterministic scalar linear recurrence. Inputs and initial state are explicitly supplied. Convergence examples assume the specified constant parameters for all steps.
  - derivation: h_0=1
- Item:
  - claim: Scale the old state and the new input separately.
  - status: author-derived guided explanation; review pending
  - conditions: The card uses a deterministic scalar linear recurrence. Inputs and initial state are explicitly supplied. Convergence examples assume the specified constant parameters for all steps.
  - derivation: h_{t+1}=a h_t+b x_t
- Item:
  - claim: With zero input, repeated multiplication gives the whole path.
  - status: author-derived guided explanation; review pending
  - conditions: The card uses a deterministic scalar linear recurrence. Inputs and initial state are explicitly supplied. Convergence examples assume the specified constant parameters for all steps.
  - derivation: h_t=a^t h_0

## Examples

- Item:
  - id: math:example:recurrent-networks:case-1
  - title: Fading memory
  - role: original_guided_example
  - question: Fading memory
  - setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
  - assumptions:
    - Use exactly the stated case givens: h0=1; a=0.5; all inputs zero.
  - inputs:
    - description: h0=1; a=0.5; all inputs zero.
  - steps:
    - Item:
      - index: 1
      - expression: h1=0.5×1=0.5
      - reason: Keep half the old state.
    - Item:
      - index: 2
      - expression: h2=0.5×0.5=0.25
      - reason: Apply the same rule again.
  - result:
    - conclusion: States 1,0.5,0.25,…
  - interpretation: A multiplier with magnitude below one loses the initial pulse gradually.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: States 1,0.5,0.25,…
  - limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The card uses a deterministic scalar linear recurrence.
    - Inputs and initial state are explicitly supplied.
    - Convergence examples assume the specified constant parameters for all steps.
- Item:
  - id: math:example:recurrent-networks:case-2
  - title: Persistent memory
  - role: original_guided_example
  - question: Persistent memory
  - setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
  - assumptions:
    - Use exactly the stated case givens: h0=1; a=1; all inputs zero.
  - inputs:
    - description: h0=1; a=1; all inputs zero.
  - steps:
    - Item:
      - index: 1
      - expression: h1=1×1=1
      - reason: The retained fraction is the whole state.
    - Item:
      - index: 2
      - expression: h2=1×1=1
      - reason: No decay or input changes it.
  - result:
    - conclusion: State remains 1.
  - interpretation: This ideal recurrence retains the starting value exactly.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: State remains 1.
  - limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The card uses a deterministic scalar linear recurrence.
    - Inputs and initial state are explicitly supplied.
    - Convergence examples assume the specified constant parameters for all steps.
- Item:
  - id: math:example:recurrent-networks:case-3
  - title: Alternating sign
  - role: original_guided_example
  - question: Alternating sign
  - setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
  - assumptions:
    - Use exactly the stated case givens: h0=1; a=−1; all inputs zero.
  - inputs:
    - description: h0=1; a=−1; all inputs zero.
  - steps:
    - Item:
      - index: 1
      - expression: h1=−1
      - reason: One step reverses the sign.
    - Item:
      - index: 2
      - expression: h2=(−1)(−1)=1
      - reason: A second reversal restores it.
  - result:
    - conclusion: Sequence 1,−1,1,−1,…
  - interpretation: Bounded oscillation does not mean convergence to one value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Sequence 1,−1,1,−1,…
  - limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The card uses a deterministic scalar linear recurrence.
    - Inputs and initial state are explicitly supplied.
    - Convergence examples assume the specified constant parameters for all steps.
- Item:
  - id: math:example:recurrent-networks:case-4
  - title: Amplified perturbation
  - role: original_guided_example
  - question: Amplified perturbation
  - setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
  - assumptions:
    - Use exactly the stated case givens: h0=1; a=1.2; all inputs zero.
  - inputs:
    - description: h0=1; a=1.2; all inputs zero.
  - steps:
    - Item:
      - index: 1
      - expression: h1=1.2
      - reason: The state grows by twenty percent.
    - Item:
      - index: 2
      - expression: h2=1.44
      - reason: Growth compounds across recurrence steps.
  - result:
    - conclusion: The zero-input magnitude grows.
  - interpretation: A recurrent gain greater than one can amplify small initial differences.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The zero-input magnitude grows.
  - limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The card uses a deterministic scalar linear recurrence.
    - Inputs and initial state are explicitly supplied.
    - Convergence examples assume the specified constant parameters for all steps.
- Item:
  - id: math:example:recurrent-networks:case-5
  - title: A constant input
  - role: original_guided_example
  - question: A constant input
  - setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
  - assumptions:
    - Use exactly the stated case givens: h0=0; a=0.5; b=1; xt=1 each step.
  - inputs:
    - description: h0=0; a=0.5; b=1; xt=1 each step.
  - steps:
    - Item:
      - index: 1
      - expression: h1=1; h2=1.5
      - reason: Every step carries half the state and adds one.
    - Item:
      - index: 2
      - expression: h*=0.5h*+1 gives h*=2
      - reason: Solve for a possible fixed point.
  - result:
    - conclusion: States approach 2 in this model.
  - interpretation: Repeated input balances leakage; the first update is not the limiting state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: States approach 2 in this model.
  - limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The card uses a deterministic scalar linear recurrence.
    - Inputs and initial state are explicitly supplied.
    - Convergence examples assume the specified constant parameters for all steps.

## Glossary

- Item:
  - id: local-recurrent-networks-recurrent-state
  - title: Recurrent state
  - definition: A value reused as input to a later update.
  - example: The gauge keeps its previous reading.
  - symbols:
    []
- Item:
  - id: local-recurrent-networks-trajectory
  - title: Trajectory
  - definition: The ordered sequence of states produced by an update rule.
  - example: 1,0.5,0.25 is a fading trajectory.
  - symbols:
    []
- Item:
  - id: local-recurrent-networks-recurrent-gain
  - title: Recurrent gain
  - definition: The multiplier applied to the previous state in a linear recurrence.
  - example: A gain of −1 reverses the sign.
  - symbols:
    []
- Item:
  - id: local-recurrent-networks-fixed-state
  - title: Fixed state
  - definition: A state that reproduces itself under the same input and update.
  - example: Two reproduces itself when half is retained and one is added.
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
  - target: math:concept:linear-model
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:recurrent-networks
- renderer id: recurrent-networks-visual-model
- renderer version: 1
- model id: recurrent-networks-visual-model
- model revision: 1
- expression id: ast:recurrent-networks:expression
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
      - case-1: Fading memory
      - case-2: Persistent memory
      - case-3: Alternating sign
      - case-4: Amplified perturbation
      - case-5: A constant input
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
  - Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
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
  - prompt: How does yesterday’s state change today’s output?
  - answer: A recurrent model feeds its state into the next update. Even a scalar linear recurrence can retain, decay, alternate, or amplify an initial signal. The recurrence must specify both the starting state and the input sequence before a trajectory is determined.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Fading memory
  - mapping: A multiplier with magnitude below one loses the initial pulse gradually.
  - limitations: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - evidence kind: constructed_example
  - example ref: math:example:recurrent-networks:case-1
- Item:
  - context: Persistent memory
  - mapping: This ideal recurrence retains the starting value exactly.
  - limitations: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
  - evidence kind: constructed_example
  - example ref: math:example:recurrent-networks:case-2

## Source Refs

- source:local-completion:recurrent-networks

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:recurrent-networks. [Original offline authoring: Recurrent networks](). Locator: content/planning/local-systems-completion.json · recurrent-networks. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
