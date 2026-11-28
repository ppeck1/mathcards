---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:electrode-potentials:case-2", "id": "math:example:electrode-potentials:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electrode-potentials", "example_id": "math:example:electrode-potentials:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5c3cde931cf8a59efd21fc2ce7a34b75a1eae5d89897a4543f043a10f7d3d76c"}, "purpose": "How does the reaction quotient shift a reduction potential?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5c3cde931cf8a59efd21fc2ce7a34b75a1eae5d89897a4543f043a10f7d3d76c", "status": "draft", "title": "Reduction quotient e^-1", "topics": ["mathematics", "thermodynamics", "electrode potentials"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Reduction quotient e^-1

Parent card: math:concept:electrode-potentials; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:electrode-potentials; revision 0.1.0-draft. Setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed. Expression: $E=E^\circ-\frac{RT}{nF}\ln Q$. Conditions required for a defined value (a case may test their violation): The half-reaction is written as a reduction; n is positive. Activities and reference conventions are consistent; Q is positive. A reversible equilibrium electrode model is assumed, without kinetic overpotential. Scope: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.

Case unit math:example:electrode-potentials:case-2. Setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed. Inputs: {"description": "Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-1≈0.367879, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V."}. Result: {"conclusion": "Reduction potential 0.525 V versus the declared reference."}. Limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.

## Complete worked case

- id: math:example:electrode-potentials:case-2
- title: Reduction quotient e^-1
- role: original_guided_example
- question: Reduction quotient e^-1
- setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
- assumptions:
  - Use exactly the stated case givens: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-1≈0.367879, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
- inputs:
  - description: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-1≈0.367879, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
- steps:
  - Item:
    - index: 1
    - expression: \ln Q=-1
    - reason: Use the activity quotient for the reduction reaction as written.
  - Item:
    - index: 2
    - expression: E=0.5-0.025(-1)=0.525
    - reason: Subtract the Nernst correction for n=1 transferred electron.
- result:
  - conclusion: Reduction potential 0.525 V versus the declared reference.
- interpretation: Raising the reduced-to-oxidized activity ratio lowers this reduction potential under the assigned isothermal model. No absolute single-electrode potential is measured here.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Reduction potential 0.525 V versus the declared reference.
- limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The half-reaction is written as a reduction; n is positive.
  - Activities and reference conventions are consistent; Q is positive.
  - A reversible equilibrium electrode model is assumed, without kinetic overpotential.

## Written exploration recipe

- component id: component:electrode-potentials
- renderer id: electrode-potentials-visual-model
- renderer version: 1
- model id: electrode-potentials-visual-model
- model revision: 1
- expression id: ast:electrode-potentials:expression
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
      - case-1: Reduction quotient e^-2
      - case-2: Reduction quotient e^-1
      - case-3: Reduction quotient e^0
      - case-4: Infer the reaction quotient
      - case-5: Rewrite the half-reaction twice as large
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
  - These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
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

- Source ID: source:local-completion:electrode-potentials. [Original offline authoring: Electrode potentials](). Locator: content/planning/local-physical-completion.json · electrode-potentials. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
