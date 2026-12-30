---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:solid-liquid-equilibria:case-5", "id": "math:example:solid-liquid-equilibria:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:solid-liquid-equilibria", "example_id": "math:example:solid-liquid-equilibria:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ff18f1470fef8f3379ce2f926380e20a35012e18b0568b1ded3b591d3d534a8a"}, "purpose": "Where do a solid and a liquid have equal chemical potential?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ff18f1470fef8f3379ce2f926380e20a35012e18b0568b1ded3b591d3d534a8a", "status": "draft", "title": "A warmer phase comparison", "topics": ["mathematics", "thermodynamics", "solid liquid equilibria"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A warmer phase comparison

Parent card: math:concept:solid-liquid-equilibria; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:solid-liquid-equilibria; revision 0.1.0-draft. Setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation. Expression: $\mu_{\mathrm{liq}}=\mu_{\mathrm{sol}}\ \text{at coexistence},\qquad \Delta G_{\mathrm{fus}}\approx\Delta H_{\mathrm{fus}}(1-T/T_m)$. Conditions required for a defined value (a case may test their violation): Pure substance at fixed pressure near its assigned melting point. Fusion enthalpy is treated as constant; heat-capacity differences are neglected. Phase kinetic barriers and metastability are outside this equilibrium comparison. Scope: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.

Case unit math:example:solid-liquid-equilibria:case-5. Setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation. Inputs: {"description": "Use a melting temperature of 300 K and a molar fusion enthalpy of 6 kJ/mol. Compare the phases at 330 K."}. Result: {"conclusion": "Liquid lower by approximately 0.6 kJ/mol."}. Limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.

## Complete worked case

- id: math:example:solid-liquid-equilibria:case-5
- title: A warmer phase comparison
- role: original_guided_example
- question: A warmer phase comparison
- setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
- assumptions:
  - Use exactly the stated case givens: Use a melting temperature of 300 K and a molar fusion enthalpy of 6 kJ/mol. Compare the phases at 330 K.
- inputs:
  - description: Use a melting temperature of 300 K and a molar fusion enthalpy of 6 kJ/mol. Compare the phases at 330 K.
- steps:
  - Item:
    - index: 1
    - expression: 1-330/300=-0.1
    - reason: The temperature lies above the assigned melting point.
  - Item:
    - index: 2
    - expression: \mu_{\mathrm{liq}}-\mu_{\mathrm{sol}}\approx6(-0.1)=-0.6
    - reason: The sign now favors the liquid equilibrium phase.
- result:
  - conclusion: Liquid lower by approximately 0.6 kJ/mol.
- interpretation: This sign reversal complements the colder examples. It gives a thermodynamic preference without a melting rate or nucleation prediction.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Liquid lower by approximately 0.6 kJ/mol.
- limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Pure substance at fixed pressure near its assigned melting point.
  - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
  - Phase kinetic barriers and metastability are outside this equilibrium comparison.

## Written exploration recipe

- component id: component:solid-liquid-equilibria
- renderer id: solid-liquid-equilibria-visual-model
- renderer version: 1
- model id: solid-liquid-equilibria-visual-model
- model revision: 1
- expression id: ast:solid-liquid-equilibria:expression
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
      - case-1: Hypothetical phase comparison at 270 K
      - case-2: Hypothetical phase comparison at 285 K
      - case-3: Hypothetical phase comparison at 300 K
      - case-4: Recover the model melting temperature
      - case-5: A warmer phase comparison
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
  - The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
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

- Source ID: source:local-completion:solid-liquid-equilibria. [Original offline authoring: Solid-liquid equilibria](). Locator: content/planning/local-physical-completion.json · solid-liquid-equilibria. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
