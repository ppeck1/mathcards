---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:real-gases:case-2", "id": "math:example:real-gases:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:real-gases", "example_id": "math:example:real-gases:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a493b32a34a39df434d424674ea8ff55ae9de40fc72c00f1c901079b3ee46bed"}, "purpose": "How can a declared correction reveal a departure from ideal-gas behavior?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a493b32a34a39df434d424674ea8ff55ae9de40fc72c00f1c901079b3ee46bed", "status": "draft", "title": "Assigned B=-0.02, molar volume 0.5", "topics": ["mathematics", "thermodynamics", "real gases"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Assigned B=-0.02, molar volume 0.5

Parent card: math:concept:real-gases; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:real-gases; revision 0.1.0-draft. Setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume. Expression: $Z=\frac{pV_m}{RT}\approx1+\frac{B(T)}{V_m}$. Conditions required for a defined value (a case may test their violation): One hypothetical gas temperature with supplied second virial coefficient in volume per mole. The retained correction and omitted higher-density terms must be sufficiently small in the stated range. No phase-boundary, material identity or validated equation of state is supplied. Scope: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.

Case unit math:example:real-gases:case-2. Setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume. Inputs: {"description": "Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=0.5 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible."}. Result: {"conclusion": "Approximate Z=0.96, p=4800 kPa."}. Limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.

## Complete worked case

- id: math:example:real-gases:case-2
- title: Assigned B=-0.02, molar volume 0.5
- role: original_guided_example
- question: Assigned B=-0.02, molar volume 0.5
- setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
- assumptions:
  - Use exactly the stated case givens: Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=0.5 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
- inputs:
  - description: Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=0.5 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
- steps:
  - Item:
    - index: 1
    - expression: Z\approx1+(-0.02)/(0.5)=0.96
    - reason: Compute the dimensionless leading nonideal correction.
  - Item:
    - index: 2
    - expression: p\approx ZRT/V_m=0.96(2500)/(0.5)=4800
    - reason: Recover pressure using compatible kPa and liter units.
- result:
  - conclusion: Approximate Z=0.96, p=4800 kPa.
- interpretation: The coefficient and neglected-term premise are stipulated; this is not a validated gas-property prediction.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Approximate Z=0.96, p=4800 kPa.
- limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
  - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
  - No phase-boundary, material identity or validated equation of state is supplied.

## Written exploration recipe

- component id: component:real-gases
- renderer id: real-gases-visual-model
- renderer version: 1
- model id: real-gases-visual-model
- model revision: 1
- expression id: ast:real-gases:expression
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
      - case-1: Assigned B=-0.02, molar volume 1
      - case-2: Assigned B=-0.02, molar volume 0.5
      - case-3: Assigned B=0.02, molar volume 1
      - case-4: Recover a local virial coefficient
      - case-5: A dense extrapolation fails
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
  - A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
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

- Source ID: source:local-completion:real-gases. [Original offline authoring: Real gases](). Locator: content/planning/local-physical-preparation-completion.json · real-gases. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
