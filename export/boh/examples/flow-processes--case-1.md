---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:flow-processes:case-1", "id": "math:example:flow-processes:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:flow-processes", "example_id": "math:example:flow-processes:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "75b11af35c7687f8b8aa952d76bb45f7f84b98e456efab672f4e3c9aa150d3bc"}, "purpose": "Why does energy carried by a flowing stream use enthalpy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "75b11af35c7687f8b8aa952d76bb45f7f84b98e456efab672f4e3c9aa150d3bc", "status": "draft", "title": "Heat 20, outward shaft work 30 kJ/kg", "topics": ["mathematics", "physics", "flow processes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Heat 20, outward shaft work 30 kJ/kg

Parent card: math:concept:flow-processes; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:flow-processes; revision 0.1.0-draft. Setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value. Expression: $h_{\mathrm{out}}-h_{\mathrm{in}}=q-w_s$. Conditions required for a defined value (a case may test their violation): Steady operation, one inlet and one outlet with equal mass flow. Negligible kinetic and gravitational potential energy changes. No additional electrical or chemical energy-transfer terms are present in this reduced model. Scope: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.

Case unit math:example:flow-processes:case-1. Setting: A fictional steady stream ledger records its inlet specific enthalpy and signed heat and shaft-work transfers. The reader follows those transfers to the outlet value. Inputs: {"description": "Hypothetical steady one-inlet/one-outlet stream: hin=100 kJ/kg, q=20 kJ/kg positive into stream, ws=30 kJ/kg positive outward; neglect kinetic and potential energy changes."}. Result: {"conclusion": "Outlet specific enthalpy 90 kJ/kg."}. Limits: This reduced balance does not determine outlet temperature, phase, flow rate or device feasibility without additional properties and constraints.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:flow-processes. [Original offline authoring: Flow processes](). Locator: content/planning/local-physical-completion.json · flow-processes. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
