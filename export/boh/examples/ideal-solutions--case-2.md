---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:ideal-solutions:case-2", "id": "math:example:ideal-solutions:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:ideal-solutions", "example_id": "math:example:ideal-solutions:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "910805abe01aecbc43040d544c99c18690ccfe8d941b4809a54de0b8ecb6ca5c"}, "purpose": "What makes an ideal mixture favor mixing?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "910805abe01aecbc43040d544c99c18690ccfe8d941b4809a54de0b8ecb6ca5c", "status": "draft", "title": "Composition xA=0.25", "topics": ["mathematics", "thermodynamics", "ideal solutions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Composition xA=0.25

Parent card: math:concept:ideal-solutions; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:ideal-solutions; revision 0.1.0-draft. Setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture. Expression: $\mu_i=\mu_i^*+RT\ln x_i,\qquad \Delta G_{\mathrm{mix}}=nRT\sum_i x_i\ln x_i$. Conditions required for a defined value (a case may test their violation): One homogeneous ideal solution with consistent pure-component standard states. Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints. No material identity or real mixture ideality is claimed. Scope: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.

Case unit math:example:ideal-solutions:case-2. Setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture. Inputs: {"description": "One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.25; compare with separated pure components at the same T and p."}. Result: {"conclusion": "Gibbs energy of mixing ≈-1.40584 kJ."}. Limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.

## Complete worked case

- id: math:example:ideal-solutions:case-2
- title: Composition xA=0.25
- role: original_guided_example
- question: Composition xA=0.25
- setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
- assumptions:
  - Use exactly the stated case givens: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.25; compare with separated pure components at the same T and p.
- inputs:
  - description: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.25; compare with separated pure components at the same T and p.
- steps:
  - Item:
    - index: 1
    - expression: B=0.25\ln(0.25)+0.75\ln(0.75)\approx-0.562335
    - reason: Evaluate the composition entropy factor using the continuous limit 0 ln 0=0.
  - Item:
    - index: 2
    - expression: \Delta G_{\mathrm{mix}}=1(2.5)(-0.562335)\approx-1.40584
    - reason: Scale the dimensionless composition factor by nRT.
- result:
  - conclusion: Gibbs energy of mixing ≈-1.40584 kJ.
- interpretation: The negative mixing contribution favors mixing in this ideal model; symmetric complementary compositions give the same value.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Gibbs energy of mixing ≈-1.40584 kJ.
- limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One homogeneous ideal solution with consistent pure-component standard states.
  - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
  - No material identity or real mixture ideality is claimed.

## Written exploration recipe

- component id: component:ideal-solutions
- renderer id: ideal-solutions-visual-model
- renderer version: 1
- model id: ideal-solutions-visual-model
- model revision: 1
- expression id: ast:ideal-solutions:expression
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
      - case-1: Composition xA=0
      - case-2: Composition xA=0.25
      - case-3: Composition xA=0.5
      - case-4: Recover the total amount from a mixing energy
      - case-5: An absent component and a finite mixing limit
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
  - Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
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

- Source ID: source:local-completion:ideal-solutions. [Original offline authoring: Ideal solutions](). Locator: content/planning/local-physical-completion.json · ideal-solutions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
