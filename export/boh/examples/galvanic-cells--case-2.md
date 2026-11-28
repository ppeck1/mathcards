---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:galvanic-cells:case-2", "id": "math:example:galvanic-cells:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:galvanic-cells", "example_id": "math:example:galvanic-cells:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6a19f49f53531593d240969e28b37c08040c64fad26643c4f626aa0eb2b70dae"}, "purpose": "How do two relative electrode potentials become one reaction free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6a19f49f53531593d240969e28b37c08040c64fad26643c4f626aa0eb2b70dae", "status": "draft", "title": "Proposed reduction potentials 0.2 and 0.4 V", "topics": ["mathematics", "thermodynamics", "galvanic cells"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Proposed reduction potentials 0.2 and 0.4 V

Parent card: math:concept:galvanic-cells; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:galvanic-cells; revision 0.1.0-draft. Setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable. Expression: $E_{\mathrm{cell}}=E_{\mathrm{c,red}}-E_{\mathrm{a,red}},\qquad \Delta_rG=-nFE_{\mathrm{cell}}$. Conditions required for a defined value (a case may test their violation): Both half-reaction potentials use the same reference and compatible state conditions. The complete reaction is balanced with n electrons transferred. Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell. Scope: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.

Case unit math:example:galvanic-cells:case-2. Setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable. Inputs: {"description": "Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.2 V, opposing reduction Ea=0.4 V; n=1, rounded F=96.5 kC/mol."}. Result: {"conclusion": "Proposed Ecell=-0.2 V; ΔrG=19.3 kJ/mol."}. Limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.

## Complete worked case

- id: math:example:galvanic-cells:case-2
- title: Proposed reduction potentials 0.2 and 0.4 V
- role: original_guided_example
- question: Proposed reduction potentials 0.2 and 0.4 V
- setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
- assumptions:
  - Use exactly the stated case givens: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.2 V, opposing reduction Ea=0.4 V; n=1, rounded F=96.5 kC/mol.
- inputs:
  - description: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.2 V, opposing reduction Ea=0.4 V; n=1, rounded F=96.5 kC/mol.
- steps:
  - Item:
    - index: 1
    - expression: E_{\mathrm{cell}}=0.2-(0.4)=-0.2
    - reason: Subtract the opposing reduction potential; the opposing reaction runs in reverse in the proposed cell orientation.
  - Item:
    - index: 2
    - expression: \Delta_rG=-(1)(96.5)(-0.2)=19.3
    - reason: Convert volts times kilocoulombs per mole into kJ/mol of reaction as written.
- result:
  - conclusion: Proposed Ecell=-0.2 V; ΔrG=19.3 kJ/mol.
- interpretation: This proposed orientation is not galvanically favorable; the reverse orientation would have positive voltage.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Proposed Ecell=-0.2 V; ΔrG=19.3 kJ/mol.
- limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Both half-reaction potentials use the same reference and compatible state conditions.
  - The complete reaction is balanced with n electrons transferred.
  - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.

## Written exploration recipe

- component id: component:galvanic-cells
- renderer id: galvanic-cells-visual-model
- renderer version: 1
- model id: galvanic-cells-visual-model
- model revision: 1
- expression id: ast:galvanic-cells:expression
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
      - case-1: Proposed reduction potentials 0.5 and 0.1 V
      - case-2: Proposed reduction potentials 0.2 and 0.4 V
      - case-3: Proposed reduction potentials 0.3 and 0.3 V
      - case-4: Reverse the proposed reaction
      - case-5: Change the electrode reference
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
  - Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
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

- Source ID: source:local-completion:galvanic-cells. [Original offline authoring: Galvanic cells](). Locator: content/planning/local-physical-completion.json · galvanic-cells. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
