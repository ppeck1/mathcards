---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:steady-states", "id": "math:concept:steady-states", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:steady-states", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "13b2c76fc8076a911f431b01e8e435d213705cddceac20785db505aafa69f1a7"}, "purpose": "Can a quantity stay constant while material keeps moving?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "13b2c76fc8076a911f431b01e8e435d213705cddceac20785db505aafa69f1a7", "status": "draft", "title": "Steady states", "topics": ["mathematics", "thermodynamics", "steady states"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Steady states

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:steady-states; revision 0.1.0-draft. Setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount. Expression: $\frac{dn}{dt}=a-kn,\qquad n_*=a/k\quad(k>0)$. Conditions required for a defined value (a case may test their violation): Fixed nonnegative inflow, positive k and a linear loss law. The inventory is described by one well-mixed state variable. No chemical reaction, energy balance or process-safety model is included. Scope: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.

## Schema Version

0.1.0

## Id

math:concept:steady-states

## Slug

steady-states

## Type

concept

## Title

Steady states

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

- steady states

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Can a quantity stay constant while material keeps moving?

## Meaning

A steady state has no time change in its chosen state variables. In an open system, that can result from equal nonzero inflow and outflow, which differs from thermodynamic equilibrium with no sustained driving throughput.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
  - math:concept:stability
- depth:
  []

## Definition

- setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
- formal latex: \frac{dn}{dt}=a-kn,\qquad n_*=a/k\quad(k>0)
- signature:
  - n: inventory amount in moles
  - t: time
  - a: constant inflow rate in moles per time
  - k: positive first-order loss coefficient
  - n *: steady inventory amount
- conditions:
  - Fixed nonnegative inflow, positive k and a linear loss law.
  - The inventory is described by one well-mixed state variable.
  - No chemical reaction, energy balance or process-safety model is included.
- domain notes: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:steady-states

## Grammar

- pronunciation: Steady states
- expression latex: \frac{dn}{dt}=a-kn,\qquad n_*=a/k\quad(k>0)
- formation rule: A steady state has no time change in its chosen state variables. In an open system, that can result from equal nonzero inflow and outflow, which differs from thermodynamic equilibrium with no sustained driving throughput.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: inventory amount in moles
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: t
    - role: time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: constant inflow rate in moles per time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: positive first-order loss coefficient
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_*
    - role: steady inventory amount
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:steady-states:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \frac{dn}{dt}=a-kn,\qquad n_*=a/k\quad(k>0)
      - scope ref: scope:steady-states
  - scopes:
    - Item:
      - id: scope:steady-states
      - kind: guidedConcept
      - domain condition: Fixed nonnegative inflow, positive k and a linear loss law. The inventory is described by one well-mixed state variable. No chemical reaction, energy balance or process-safety model is included.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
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
  - claim: Inflow minus outflow determines the time derivative.
  - status: author-derived guided explanation; review pending
  - conditions: Fixed nonnegative inflow, positive k and a linear loss law. The inventory is described by one well-mixed state variable. No chemical reaction, energy balance or process-safety model is included.
  - derivation: dn/dt=a-kn
- Item:
  - claim: A constant amount requires matching rates.
  - status: author-derived guided explanation; review pending
  - conditions: Fixed nonnegative inflow, positive k and a linear loss law. The inventory is described by one well-mixed state variable. No chemical reaction, energy balance or process-safety model is included.
  - derivation: a=kn_*
- Item:
  - claim: Steady amount is compatible with ongoing nonzero transfer.
  - status: author-derived guided explanation; review pending
  - conditions: Fixed nonnegative inflow, positive k and a linear loss law. The inventory is described by one well-mixed state variable. No chemical reaction, energy balance or process-safety model is included.
  - derivation: n_*=a/k

## Examples

- Item:
  - id: math:example:steady-states:case-1
  - title: Inflow 2, loss coefficient 1
  - role: original_guided_example
  - question: Inflow 2, loss coefficient 1
  - setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
  - assumptions:
    - Use exactly the stated case givens: Fictional inventory amount n in mol; fixed inflow a=2 mol/s and loss rate kn with k=1 s⁻¹.
  - inputs:
    - description: Fictional inventory amount n in mol; fixed inflow a=2 mol/s and loss rate kn with k=1 s⁻¹.
  - steps:
    - Item:
      - index: 1
      - expression: 0=2-1n_*
      - reason: A steady state has zero accumulation rate.
    - Item:
      - index: 2
      - expression: n_*=2/1=2,\quad kn_*=2
      - reason: Solve the linear balance and check that the outgoing rate matches inflow.
  - result:
    - conclusion: Steady amount 2 mol; throughput 2 mol/s.
  - interpretation: Nonzero throughput remains despite a constant inventory, so this steady state is not an equilibrium claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Steady amount 2 mol; throughput 2 mol/s.
  - limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed nonnegative inflow, positive k and a linear loss law.
    - The inventory is described by one well-mixed state variable.
    - No chemical reaction, energy balance or process-safety model is included.
- Item:
  - id: math:example:steady-states:case-2
  - title: Inflow 4, loss coefficient 2
  - role: original_guided_example
  - question: Inflow 4, loss coefficient 2
  - setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
  - assumptions:
    - Use exactly the stated case givens: Fictional inventory amount n in mol; fixed inflow a=4 mol/s and loss rate kn with k=2 s⁻¹.
  - inputs:
    - description: Fictional inventory amount n in mol; fixed inflow a=4 mol/s and loss rate kn with k=2 s⁻¹.
  - steps:
    - Item:
      - index: 1
      - expression: 0=4-2n_*
      - reason: A steady state has zero accumulation rate.
    - Item:
      - index: 2
      - expression: n_*=4/2=2,\quad kn_*=4
      - reason: Solve the linear balance and check that the outgoing rate matches inflow.
  - result:
    - conclusion: Steady amount 2 mol; throughput 4 mol/s.
  - interpretation: Nonzero throughput remains despite a constant inventory, so this steady state is not an equilibrium claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Steady amount 2 mol; throughput 4 mol/s.
  - limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed nonnegative inflow, positive k and a linear loss law.
    - The inventory is described by one well-mixed state variable.
    - No chemical reaction, energy balance or process-safety model is included.
- Item:
  - id: math:example:steady-states:case-3
  - title: Inflow 0, loss coefficient 1
  - role: original_guided_example
  - question: Inflow 0, loss coefficient 1
  - setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
  - assumptions:
    - Use exactly the stated case givens: Fictional inventory amount n in mol; fixed inflow a=0 mol/s and loss rate kn with k=1 s⁻¹.
  - inputs:
    - description: Fictional inventory amount n in mol; fixed inflow a=0 mol/s and loss rate kn with k=1 s⁻¹.
  - steps:
    - Item:
      - index: 1
      - expression: 0=0-1n_*
      - reason: A steady state has zero accumulation rate.
    - Item:
      - index: 2
      - expression: n_*=0/1=0,\quad kn_*=0
      - reason: Solve the linear balance and check that the outgoing rate matches inflow.
  - result:
    - conclusion: Steady amount 0 mol; throughput 0 mol/s.
  - interpretation: This zero-input state has no flow in the toy model; a zero accumulation rate alone still does not establish a complete thermodynamic equilibrium model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Steady amount 0 mol; throughput 0 mol/s.
  - limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed nonnegative inflow, positive k and a linear loss law.
    - The inventory is described by one well-mixed state variable.
    - No chemical reaction, energy balance or process-safety model is included.
- Item:
  - id: math:example:steady-states:case-4
  - title: Perturb the steady inventory
  - role: original_guided_example
  - question: Perturb the steady inventory
  - setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
  - assumptions:
    - Use exactly the stated case givens: Inflow a=2 mol/s and k=1 s⁻¹ give n*=2 mol; inspect a temporary amount n=3 mol.
  - inputs:
    - description: Inflow a=2 mol/s and k=1 s⁻¹ give n*=2 mol; inspect a temporary amount n=3 mol.
  - steps:
    - Item:
      - index: 1
      - expression: dn/dt=2-1(3)=-1
      - reason: At the elevated amount, outflow exceeds inflow by 1 mol/s.
    - Item:
      - index: 2
      - expression: \frac{d(n-n_*)}{dt}=-k\cdot(n-n_*)
      - reason: The deviation obeys a restoring linear law.
  - result:
    - conclusion: The positive deviation initially decreases at 1 mol/s.
  - interpretation: This checks local behavior around the steady amount, not merely the equality of steady rates.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The positive deviation initially decreases at 1 mol/s.
  - limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed nonnegative inflow, positive k and a linear loss law.
    - The inventory is described by one well-mixed state variable.
    - No chemical reaction, energy balance or process-safety model is included.
- Item:
  - id: math:example:steady-states:case-5
  - title: Zero loss has no finite positive-inflow steady state
  - role: original_guided_example
  - question: Zero loss has no finite positive-inflow steady state
  - setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
  - assumptions:
    - Use exactly the stated case givens: Set a=2 mol/s and k=0 in dn/dt=a−kn.
  - inputs:
    - description: Set a=2 mol/s and k=0 in dn/dt=a−kn.
  - steps:
    - Item:
      - index: 1
      - expression: dn/dt=2-0n=2
      - reason: Accumulation is positive at every finite amount.
    - Item:
      - index: 2
      - expression: 0=2\quad\text{has no solution}
      - reason: The steady-state equation is inconsistent.
  - result:
    - conclusion: No finite steady amount exists in this assigned zero-loss case.
  - interpretation: Dividing by k=0 is invalid. The condition k>0 is essential to the formula n*=a/k.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No finite steady amount exists in this assigned zero-loss case.
  - limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed nonnegative inflow, positive k and a linear loss law.
    - The inventory is described by one well-mixed state variable.
    - No chemical reaction, energy balance or process-safety model is included.

## Glossary

- Item:
  - id: local-steady-states-accumulation
  - title: Accumulation rate
  - definition: The time derivative of an amount stored within a chosen system.
  - example: For this ledger, accumulation equals a−kn.
  - symbols:
    []
- Item:
  - id: local-steady-states-throughput
  - title: Throughput
  - definition: An amount transferred through a system per unit time.
  - example: The steady model can pass 2 mol/s while holding n constant.
  - symbols:
    []
- Item:
  - id: local-steady-states-steady-versus-equilibrium
  - title: Steady state and equilibrium
  - definition: Steady means time-independent state variables; equilibrium additionally excludes sustained thermodynamic driving processes.
  - example: Matched nonzero input and output make a constant inventory without proving equilibrium.
  - symbols:
    []
- Item:
  - id: local-steady-states-time-differential
  - title: Time differential in a rate
  - definition: In Leibniz notation, dt is the time differential in the derivative dn/dt. The derivative denotes an instantaneous rate and is not automatically a quotient over a finite time interval.
  - example: dn/dt=2 mol/s states the instantaneous model accumulation rate.
  - symbols:
    - dt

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
  - target: math:concept:stability
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:steady-states
- renderer id: steady-states-visual-model
- renderer version: 1
- model id: steady-states-visual-model
- model revision: 1
- expression id: ast:steady-states:expression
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
      - case-1: Inflow 2, loss coefficient 1
      - case-2: Inflow 4, loss coefficient 2
      - case-3: Inflow 0, loss coefficient 1
      - case-4: Perturb the steady inventory
      - case-5: Zero loss has no finite positive-inflow steady state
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
  - This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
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
  - prompt: Can a quantity stay constant while material keeps moving?
  - answer: A steady state has no time change in its chosen state variables. In an open system, that can result from equal nonzero inflow and outflow, which differs from thermodynamic equilibrium with no sustained driving throughput.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Inflow 2, loss coefficient 1
  - mapping: Nonzero throughput remains despite a constant inventory, so this steady state is not an equilibrium claim.
  - limitations: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - evidence kind: constructed_example
  - example ref: math:example:steady-states:case-1
- Item:
  - context: Inflow 4, loss coefficient 2
  - mapping: Nonzero throughput remains despite a constant inventory, so this steady state is not an equilibrium claim.
  - limitations: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
  - evidence kind: constructed_example
  - example ref: math:example:steady-states:case-2

## Source Refs

- source:local-completion:steady-states

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:steady-states. [Original offline authoring: Steady states](). Locator: content/planning/local-physical-completion.json · steady-states. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
