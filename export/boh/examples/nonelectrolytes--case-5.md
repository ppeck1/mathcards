---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:nonelectrolytes:case-5", "id": "math:example:nonelectrolytes:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:nonelectrolytes", "example_id": "math:example:nonelectrolytes:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "37deb18051350797b699eb68262478e3d971fbe5bc710610c916bbae71953393"}, "purpose": "What does dissolved particle count predict in a simple nondissociating model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "37deb18051350797b699eb68262478e3d971fbe5bc710610c916bbae71953393", "status": "draft", "title": "Dissociation changes the model", "topics": ["mathematics", "thermodynamics", "nonelectrolytes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Dissociation changes the model

Parent card: math:concept:nonelectrolytes; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:nonelectrolytes; revision 0.1.0-draft. Setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed. Expression: $\Pi=icRT,\qquad i=1$. Conditions required for a defined value (a case may test their violation): Dilute ideal solution; nondissociating, nonassociating molecular solute. Equilibrium solvent-permeable, solute-impermeable membrane model. Concentration and gas-constant units are matched explicitly. Scope: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.

Case unit math:example:nonelectrolytes:case-5. Setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed. Inputs: {"description": "Compare assigned i=1 and ideal complete-dissociation i=2 states at c=0.01 mol/L and T=300 K."}. Result: {"conclusion": "The dissociating model gives twice the ideal osmotic pressure."}. Limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.

## Complete worked case

- id: math:example:nonelectrolytes:case-5
- title: Dissociation changes the model
- role: original_guided_example
- question: Dissociation changes the model
- setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
- assumptions:
  - Use exactly the stated case givens: Compare assigned i=1 and ideal complete-dissociation i=2 states at c=0.01 mol/L and T=300 K.
- inputs:
  - description: Compare assigned i=1 and ideal complete-dissociation i=2 states at c=0.01 mol/L and T=300 K.
- steps:
  - Item:
    - index: 1
    - expression: \Pi_{i=1}=0.01(8.314)(300)=24.942
    - reason: Calculate the nondissociating model result in kPa.
  - Item:
    - index: 2
    - expression: \Pi_{i=2}=2(24.942)=49.884
    - reason: Double the ideal particle count while holding formula-unit concentration fixed.
- result:
  - conclusion: The dissociating model gives twice the ideal osmotic pressure.
- interpretation: The second state is outside the nonelectrolyte premise. A real electrolyte still requires suitable dissociation and nonideality information.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The dissociating model gives twice the ideal osmotic pressure.
- limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Dilute ideal solution; nondissociating, nonassociating molecular solute.
  - Equilibrium solvent-permeable, solute-impermeable membrane model.
  - Concentration and gas-constant units are matched explicitly.

## Written exploration recipe

- component id: component:nonelectrolytes
- renderer id: nonelectrolytes-visual-model
- renderer version: 1
- model id: nonelectrolytes-visual-model
- model revision: 1
- expression id: ast:nonelectrolytes:expression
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
      - case-1: Concentration 0.01 mol/L
      - case-2: Concentration 0.02 mol/L
      - case-3: Concentration 0.03 mol/L
      - case-4: Infer a dilute concentration
      - case-5: Dissociation changes the model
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
  - Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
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

- Source ID: source:local-completion:nonelectrolytes. [Original offline authoring: Nonelectrolytes](). Locator: content/planning/local-physical-completion.json · nonelectrolytes. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
