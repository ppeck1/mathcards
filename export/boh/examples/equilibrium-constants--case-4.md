---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:equilibrium-constants:case-4", "id": "math:example:equilibrium-constants:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:equilibrium-constants", "example_id": "math:example:equilibrium-constants:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e0356c4348ebd64f9ba74530a3f68d3419dd44bc0173b51add0d10358856bcca"}, "purpose": "How does a reaction quotient know which direction lowers free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e0356c4348ebd64f9ba74530a3f68d3419dd44bc0173b51add0d10358856bcca", "status": "draft", "title": "Recover the standard free energy", "topics": ["mathematics", "thermodynamics", "equilibrium constants"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover the standard free energy

Parent card: math:concept:equilibrium-constants; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:equilibrium-constants; revision 0.1.0-draft. Setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature. Expression: $\Delta_rG=\Delta_rG^\circ+RT\ln Q,\qquad K=\exp[-\Delta_rG^\circ/(RT)]$. Conditions required for a defined value (a case may test their violation): Temperature, pressure and reaction stoichiometric convention remain fixed. Activities and their standard states are consistently defined. The examples use A⇌B so Q=aB/aA. Scope: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.

Case unit math:example:equilibrium-constants:case-4. Setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature. Inputs: {"description": "For a specified reaction and temperature, supplied dimensionless K=4 and RT=2.5 kJ/mol."}. Result: {"conclusion": "Standard reaction Gibbs-energy change approximately −3.46574 kJ/mol of reaction."}. Limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.

## Complete worked case

- id: math:example:equilibrium-constants:case-4
- title: Recover the standard free energy
- role: original_guided_example
- question: Recover the standard free energy
- setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
- assumptions:
  - Use exactly the stated case givens: For a specified reaction and temperature, supplied dimensionless K=4 and RT=2.5 kJ/mol.
- inputs:
  - description: For a specified reaction and temperature, supplied dimensionless K=4 and RT=2.5 kJ/mol.
- steps:
  - Item:
    - index: 1
    - expression: \Delta_rG^\circ=-RT\ln K
    - reason: Invert the equilibrium-constant relation.
  - Item:
    - index: 2
    - expression: \Delta_rG^\circ=-2.5\ln4\approx-3.46574
    - reason: Use the dimensionless constant inside the logarithm.
- result:
  - conclusion: Standard reaction Gibbs-energy change approximately −3.46574 kJ/mol of reaction.
- interpretation: A favorable standard-state change does not determine the sign at every actual composition; Q still matters.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Standard reaction Gibbs-energy change approximately −3.46574 kJ/mol of reaction.
- limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Temperature, pressure and reaction stoichiometric convention remain fixed.
  - Activities and their standard states are consistently defined.
  - The examples use A⇌B so Q=aB/aA.

## Written exploration recipe

- component id: component:equilibrium-constants
- renderer id: equilibrium-constants-visual-model
- renderer version: 1
- model id: equilibrium-constants-visual-model
- model revision: 1
- expression id: ast:equilibrium-constants:expression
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
      - case-1: Standard change -2.5, quotient 1
      - case-2: Standard change 2.5, quotient 1
      - case-3: Standard change 0, quotient 1
      - case-4: Recover the standard free energy
      - case-5: Rewrite the same reaction twice as large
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
  - An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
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

- Source ID: source:local-completion:equilibrium-constants. [Original offline authoring: Equilibrium constants](). Locator: content/planning/local-physical-completion.json · equilibrium-constants. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
