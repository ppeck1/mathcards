---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:solution-thermal-properties:case-1", "id": "math:example:solution-thermal-properties:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:solution-thermal-properties", "example_id": "math:example:solution-thermal-properties:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "65a1495992bed36a424539b49f5a307d48616bd1b39eda6ec703ecf2d3a217fd"}, "purpose": "How does the composition of a two-liquid mixture affect its enthalpy of mixing?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "65a1495992bed36a424539b49f5a307d48616bd1b39eda6ec703ecf2d3a217fd", "status": "draft", "title": "Composition 0.5, interaction parameter 4", "topics": ["mathematics", "thermodynamics", "solution thermal properties"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Composition 0.5, interaction parameter 4

Parent card: math:concept:solution-thermal-properties; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:solution-thermal-properties; revision 0.1.0-draft. Setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat. Expression: $H^E=A\cdot n\cdot x\cdot(1-x)$. Conditions required for a defined value (a case may test their violation): A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned. The pure-component endpoints have zero mixing contribution in this reference. For heat interpretation only pressure-volume work is included at constant pressure. Scope: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.

Case unit math:example:solution-thermal-properties:case-1. Setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat. Inputs: {"description": "Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.5; pure unmixed components are the reference."}. Result: {"conclusion": "Mixing enthalpy 1 kJ in this model."}. Limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.

## Complete worked case

- id: math:example:solution-thermal-properties:case-1
- title: Composition 0.5, interaction parameter 4
- role: original_guided_example
- question: Composition 0.5, interaction parameter 4
- setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
- assumptions:
  - Use exactly the stated case givens: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.5; pure unmixed components are the reference.
- inputs:
  - description: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.5; pure unmixed components are the reference.
- steps:
  - Item:
    - index: 1
    - expression: x\cdot(1-x)=0.5(1-0.5)=0.25
    - reason: Calculate the symmetric composition factor.
  - Item:
    - index: 2
    - expression: H^E=(4)(1)(0.25)=1
    - reason: Apply the assigned excess-enthalpy parameter and molar amount.
- result:
  - conclusion: Mixing enthalpy 1 kJ in this model.
- interpretation: At equal fractions, the product of the two fractions reaches its maximum of one quarter. With this positive coefficient, mixing requires the most heat here at constant pressure with only pressure-volume work.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Mixing enthalpy 1 kJ in this model.
- limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
  - The pure-component endpoints have zero mixing contribution in this reference.
  - For heat interpretation only pressure-volume work is included at constant pressure.

## Written exploration recipe

- component id: component:solution-thermal-properties
- renderer id: solution-thermal-properties-visual-model
- renderer version: 1
- model id: solution-thermal-properties-visual-model
- model revision: 1
- expression id: ast:solution-thermal-properties:expression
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
      - case-1: Composition 0.5, interaction parameter 4
      - case-2: Composition 0.25, interaction parameter 4
      - case-3: Composition 0.75, interaction parameter 4
      - case-4: Infer the enthalpy parameter
      - case-5: Check a pure endpoint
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
  - This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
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

- Source ID: source:local-completion:solution-thermal-properties. [Original offline authoring: Solution thermal properties](). Locator: content/planning/local-physical-completion.json · solution-thermal-properties. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
