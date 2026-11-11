---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:flow-processes", "id": "math:concept:flow-processes", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:flow-processes", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "75b11af35c7687f8b8aa952d76bb45f7f84b98e456efab672f4e3c9aa150d3bc"}, "purpose": "Why does energy carried by a flowing stream use enthalpy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "75b11af35c7687f8b8aa952d76bb45f7f84b98e456efab672f4e3c9aa150d3bc", "status": "draft", "title": "Flow processes", "topics": ["mathematics", "physics", "flow processes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Flow processes

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:flow-processes; revision 0.1.0-draft. Setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value. Expression: $h_{\mathrm{out}}-h_{\mathrm{in}}=q-w_s$. Conditions required for a defined value (a case may test their violation): Steady operation, one inlet and one outlet with equal mass flow. Negligible kinetic and gravitational potential energy changes. No additional electrical or chemical energy-transfer terms are present in this reduced model. Scope: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.

## Schema Version

0.1.0

## Id

math:concept:flow-processes

## Slug

flow-processes

## Type

concept

## Title

Flow processes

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

- flow processes

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why does energy carried by a flowing stream use enthalpy?

## Meaning

A steady-flow energy balance accounts for energy transported by mass as well as heat and shaft work. Flow work combines with internal energy into enthalpy; neglecting kinetic and potential changes gives a compact per-unit-mass one-inlet/one-outlet relation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:thermodynamic-cycles
- depth:
  []

## Definition

- setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value.
- formal latex: h_{\mathrm{out}}-h_{\mathrm{in}}=q-w_s
- signature:
  - h {\mathrm{in}},h {\mathrm{out}}: inlet and outlet specific enthalpy
  - q: heat into the control volume per unit flowing mass
  - w s: shaft work out of the control volume per unit flowing mass
- conditions:
  - Steady operation, one inlet and one outlet with equal mass flow.
  - Negligible kinetic and gravitational potential energy changes.
  - No additional electrical or chemical energy-transfer terms are present in this reduced model.
- domain notes: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:flow-processes

## Grammar

- pronunciation: Flow processes
- expression latex: h_{\mathrm{out}}-h_{\mathrm{in}}=q-w_s
- formation rule: A steady-flow energy balance accounts for energy transported by mass as well as heat and shaft work. Flow work combines with internal energy into enthalpy; neglecting kinetic and potential changes gives a compact per-unit-mass one-inlet/one-outlet relation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: h_{\mathrm{in}},h_{\mathrm{out}}
    - role: inlet and outlet specific enthalpy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: q
    - role: heat into the control volume per unit flowing mass
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_s
    - role: shaft work out of the control volume per unit flowing mass
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:flow-processes:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h_{\mathrm{out}}-h_{\mathrm{in}}=q-w_s
      - scope ref: scope:flow-processes
  - scopes:
    - Item:
      - id: scope:flow-processes
      - kind: guidedConcept
      - domain condition: Steady operation, one inlet and one outlet with equal mass flow. Negligible kinetic and gravitational potential energy changes. No additional electrical or chemical energy-transfer terms are present in this reduced model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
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
  - claim: Use specific enthalpy for the inlet and outlet stream.
  - status: author-derived guided explanation; review pending
  - conditions: Steady operation, one inlet and one outlet with equal mass flow. Negligible kinetic and gravitational potential energy changes. No additional electrical or chemical energy-transfer terms are present in this reduced model.
  - derivation: h_{\mathrm{in}},\ h_{\mathrm{out}}
- Item:
  - claim: Heat in raises and shaft work out lowers the stream enthalpy.
  - status: author-derived guided explanation; review pending
  - conditions: Steady operation, one inlet and one outlet with equal mass flow. Negligible kinetic and gravitational potential energy changes. No additional electrical or chemical energy-transfer terms are present in this reduced model.
  - derivation: \Delta h=q-w_s
- Item:
  - claim: Add the net specific energy transfer.
  - status: author-derived guided explanation; review pending
  - conditions: Steady operation, one inlet and one outlet with equal mass flow. Negligible kinetic and gravitational potential energy changes. No additional electrical or chemical energy-transfer terms are present in this reduced model.
  - derivation: h_{\mathrm{out}}=h_{\mathrm{in}}+q-w_s

## Examples

- Item:
  - id: math:example:flow-processes:case-1
  - title: Heat 20, outward shaft work 30 kJ/kg
  - role: original_guided_example
  - question: Heat 20, outward shaft work 30 kJ/kg
  - setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=20 kJ/kg positive into stream, ws=30 kJ/kg positive outward; neglect kinetic and potential energy changes.
  - inputs:
    - description: Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=20 kJ/kg positive into stream, ws=30 kJ/kg positive outward; neglect kinetic and potential energy changes.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta h=q-w_s=20-(30)=-10
      - reason: Apply the stated positive-heat-in, positive-work-out convention per unit mass.
    - Item:
      - index: 2
      - expression: h_{\mathrm{out}}=100+(-10)=90
      - reason: Add the specific enthalpy change to inlet specific enthalpy.
  - result:
    - conclusion: Outlet specific enthalpy 90 kJ/kg.
  - interpretation: Negative shaft work means supplied work, so it raises outlet enthalpy when the stream is adiabatic. No actual device state or fluid identity is inferred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Outlet specific enthalpy 90 kJ/kg.
  - limits: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Steady operation, one inlet and one outlet with equal mass flow.
    - Negligible kinetic and gravitational potential energy changes.
    - No additional electrical or chemical energy-transfer terms are present in this reduced model.
- Item:
  - id: math:example:flow-processes:case-2
  - title: Heat 0, outward shaft work 25 kJ/kg
  - role: original_guided_example
  - question: Heat 0, outward shaft work 25 kJ/kg
  - setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=0 kJ/kg positive into stream, ws=25 kJ/kg positive outward; neglect kinetic and potential energy changes.
  - inputs:
    - description: Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=0 kJ/kg positive into stream, ws=25 kJ/kg positive outward; neglect kinetic and potential energy changes.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta h=q-w_s=0-(25)=-25
      - reason: Apply the stated positive-heat-in, positive-work-out convention per unit mass.
    - Item:
      - index: 2
      - expression: h_{\mathrm{out}}=100+(-25)=75
      - reason: Add the specific enthalpy change to inlet specific enthalpy.
  - result:
    - conclusion: Outlet specific enthalpy 75 kJ/kg.
  - interpretation: Negative shaft work means supplied work, so it raises outlet enthalpy when the stream is adiabatic. No actual device state or fluid identity is inferred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Outlet specific enthalpy 75 kJ/kg.
  - limits: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Steady operation, one inlet and one outlet with equal mass flow.
    - Negligible kinetic and gravitational potential energy changes.
    - No additional electrical or chemical energy-transfer terms are present in this reduced model.
- Item:
  - id: math:example:flow-processes:case-3
  - title: Heat 10, outward shaft work 0 kJ/kg
  - role: original_guided_example
  - question: Heat 10, outward shaft work 0 kJ/kg
  - setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=10 kJ/kg positive into stream, ws=0 kJ/kg positive outward; neglect kinetic and potential energy changes.
  - inputs:
    - description: Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=10 kJ/kg positive into stream, ws=0 kJ/kg positive outward; neglect kinetic and potential energy changes.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta h=q-w_s=10-(0)=10
      - reason: Apply the stated positive-heat-in, positive-work-out convention per unit mass.
    - Item:
      - index: 2
      - expression: h_{\mathrm{out}}=100+(10)=110
      - reason: Add the specific enthalpy change to inlet specific enthalpy.
  - result:
    - conclusion: Outlet specific enthalpy 110 kJ/kg.
  - interpretation: Negative shaft work means supplied work, so it raises outlet enthalpy when the stream is adiabatic. No actual device state or fluid identity is inferred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Outlet specific enthalpy 110 kJ/kg.
  - limits: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Steady operation, one inlet and one outlet with equal mass flow.
    - Negligible kinetic and gravitational potential energy changes.
    - No additional electrical or chemical energy-transfer terms are present in this reduced model.
- Item:
  - id: math:example:flow-processes:case-4
  - title: Recover required heat transfer
  - role: original_guided_example
  - question: Recover required heat transfer
  - setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value.
  - assumptions:
    - Use exactly the stated case givens: Reduced steady-flow model has hin=100, hout=115 and outward shaft work ws=5 kJ/kg, with negligible kinetic and potential changes.
  - inputs:
    - description: Reduced steady-flow model has hin=100, hout=115 and outward shaft work ws=5 kJ/kg, with negligible kinetic and potential changes.
  - steps:
    - Item:
      - index: 1
      - expression: q=(h_{\mathrm{out}}-h_{\mathrm{in}})+w_s
      - reason: Invert the specific-energy balance.
    - Item:
      - index: 2
      - expression: q=(115-100)+5=20
      - reason: Add enthalpy rise and delivered work.
  - result:
    - conclusion: Heat input 20 kJ/kg under the declared sign convention.
  - interpretation: The calculation gives a specific transfer, not a rate; a mass-flow rate would be needed to determine thermal power.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Heat input 20 kJ/kg under the declared sign convention.
  - limits: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Steady operation, one inlet and one outlet with equal mass flow.
    - Negligible kinetic and gravitational potential energy changes.
    - No additional electrical or chemical energy-transfer terms are present in this reduced model.
- Item:
  - id: math:example:flow-processes:case-5
  - title: Restore a missing kinetic-energy term
  - role: original_guided_example
  - question: Restore a missing kinetic-energy term
  - setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value.
  - assumptions:
    - Use exactly the stated case givens: Steady adiabatic stream with zero shaft work: speed rises from 0 to 100 m/s; potential-energy change is negligible.
  - inputs:
    - description: Steady adiabatic stream with zero shaft work: speed rises from 0 to 100 m/s; potential-energy change is negligible.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta(v^2/2)=(100^2-0)/2=5000\ \mathrm{J/kg}=5\ \mathrm{kJ/kg}
      - reason: Convert the kinetic-energy increase to the enthalpy units.
    - Item:
      - index: 2
      - expression: h_{\mathrm{out}}-h_{\mathrm{in}}=-5\ \mathrm{kJ/kg}
      - reason: The full steady-flow energy balance requires enthalpy to supply the kinetic increase.
  - result:
    - conclusion: Outlet enthalpy falls by 5 kJ/kg in this idealized balance.
  - interpretation: Ignoring kinetic energy would incorrectly predict no enthalpy change; the reduced card formula applies only when that term is negligible.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Outlet enthalpy falls by 5 kJ/kg in this idealized balance.
  - limits: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Steady operation, one inlet and one outlet with equal mass flow.
    - Negligible kinetic and gravitational potential energy changes.
    - No additional electrical or chemical energy-transfer terms are present in this reduced model.

## Glossary

- Item:
  - id: local-flow-processes-specific-enthalpy
  - title: Specific enthalpy
  - definition: Enthalpy per unit mass, including the pressure-volume contribution associated with flow work.
  - example: The inlet ledger assigns h=100 kJ/kg.
  - symbols:
    []
- Item:
  - id: local-flow-processes-control-volume
  - title: Control volume
  - definition: A chosen spatial region across whose boundary mass and energy can pass.
  - example: One steady inlet and one outlet cross the toy region.
  - symbols:
    []
- Item:
  - id: local-flow-processes-shaft-work
  - title: Shaft work
  - definition: Mechanical work transfer separated from the pressure-volume flow-work contribution in a flow balance.
  - example: Positive outward shaft work reduces the available stream enthalpy in the stated reduced balance.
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
  - target: math:concept:thermodynamic-cycles
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:flow-processes
- renderer id: flow-processes-visual-model
- renderer version: 1
- model id: flow-processes-visual-model
- model revision: 1
- expression id: ast:flow-processes:expression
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
      - case-1: Heat 20, outward shaft work 30 kJ/kg
      - case-2: Heat 0, outward shaft work 25 kJ/kg
      - case-3: Heat 10, outward shaft work 0 kJ/kg
      - case-4: Recover required heat transfer
      - case-5: Restore a missing kinetic-energy term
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
  - This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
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
  - prompt: Why does energy carried by a flowing stream use enthalpy?
  - answer: A steady-flow energy balance accounts for energy transported by mass as well as heat and shaft work. Flow work combines with internal energy into enthalpy; neglecting kinetic and potential changes gives a compact per-unit-mass one-inlet/one-outlet relation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Heat 20, outward shaft work 30 kJ/kg
  - mapping: Negative shaft work means supplied work, so it raises outlet enthalpy when the stream is adiabatic. No actual device state or fluid identity is inferred.
  - limitations: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - evidence kind: constructed_example
  - example ref: math:example:flow-processes:case-1
- Item:
  - context: Heat 0, outward shaft work 25 kJ/kg
  - mapping: Negative shaft work means supplied work, so it raises outlet enthalpy when the stream is adiabatic. No actual device state or fluid identity is inferred.
  - limitations: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.
  - evidence kind: constructed_example
  - example ref: math:example:flow-processes:case-2

## Source Refs

- source:local-completion:flow-processes

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:flow-processes. [Original offline authoring: Flow processes](). Locator: content/planning/local-physical-completion.json · flow-processes. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
