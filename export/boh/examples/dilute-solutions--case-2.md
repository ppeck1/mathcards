---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:dilute-solutions:case-2", "id": "math:example:dilute-solutions:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:dilute-solutions", "example_id": "math:example:dilute-solutions:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "bccb6db5f046fe0ce2007f34b9a3f33eb46f6581e85298806c5a1b8c2b52ebc8"}, "purpose": "Why can a solvent and a dilute solute use different reference laws?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "bccb6db5f046fe0ce2007f34b9a3f33eb46f6581e85298806c5a1b8c2b52ebc8", "status": "draft", "title": "Solute mole fraction 0.002", "topics": ["mathematics", "thermodynamics", "dilute solutions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Solute mole fraction 0.002

Parent card: math:concept:dilute-solutions; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:dilute-solutions; revision 0.1.0-draft. Setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants. Expression: $p_B=H_Bx_B,\qquad p_A=p_A^*(1-x_B)$. Conditions required for a defined value (a case may test their violation): Assigned ideal-dilute behavior over the small displayed composition range. Liquid-vapor equilibrium at one fixed temperature is assumed. This Henry convention has pressure units; other conventions must not be substituted silently. Scope: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.

Case unit math:example:dilute-solutions:case-2. Setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants. Inputs: {"description": "Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.002."}. Result: {"conclusion": "Partial vapor pressures pB=0.2 kPa and pA=9.98 kPa."}. Limits: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.

## Complete worked case

- id: math:example:dilute-solutions:case-2
- title: Solute mole fraction 0.002
- role: original_guided_example
- question: Solute mole fraction 0.002
- setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants.
- assumptions:
  - Use exactly the stated case givens: Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.002.
- inputs:
  - description: Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.002.
- steps:
  - Item:
    - index: 1
    - expression: p_B=100(0.002)=0.2
    - reason: Apply the stated Henry-law convention to the dilute solute.
  - Item:
    - index: 2
    - expression: p_A=10(1-0.002)=9.98
    - reason: Apply the ideal-solvent Raoult relation to the remaining mole fraction.
- result:
  - conclusion: Partial vapor pressures pB=0.2 kPa and pA=9.98 kPa.
- interpretation: The different reference laws describe dilute solute and near-pure solvent roles. These assigned constants are not measured data for a named fluid.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Partial vapor pressures pB=0.2 kPa and pA=9.98 kPa.
- limits: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Assigned ideal-dilute behavior over the small displayed composition range.
  - Liquid-vapor equilibrium at one fixed temperature is assumed.
  - This Henry convention has pressure units; other conventions must not be substituted silently.

## Written exploration recipe

- component id: component:dilute-solutions
- renderer id: dilute-solutions-visual-model
- renderer version: 1
- model id: dilute-solutions-visual-model
- model revision: 1
- expression id: ast:dilute-solutions:expression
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
      - case-1: Solute mole fraction 0.001
      - case-2: Solute mole fraction 0.002
      - case-3: Solute mole fraction 0.005
      - case-4: Recover a Henry constant
      - case-5: A concentrated-state extrapolation check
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
  - A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.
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

- Source ID: source:local-completion:dilute-solutions. [Original offline authoring: Dilute solutions](). Locator: content/planning/local-physical-completion.json · dilute-solutions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
