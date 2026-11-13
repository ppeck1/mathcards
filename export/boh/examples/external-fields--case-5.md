---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:external-fields:case-5", "id": "math:example:external-fields:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:external-fields", "example_id": "math:example:external-fields:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "01d285ae61c6bbf17781ffcde03cdce19de6153e0d641df1b5468c2375536ed7"}, "purpose": "How does an external potential enter a chemical equilibrium condition?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "01d285ae61c6bbf17781ffcde03cdce19de6153e0d641df1b5468c2375536ed7", "status": "draft", "title": "Change the height reference", "topics": ["mathematics", "thermodynamics", "external fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Change the height reference

Parent card: math:concept:external-fields; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:external-fields; revision 0.1.0-draft. Setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance. Expression: $\mu(z)+Mgz=\text{constant}$. Conditions required for a defined value (a case may test their violation): Neutral species in a uniform gravitational field and equilibrium at common temperature. M is in kg/mol, so Mgz has molar-energy units. Electrostatic and magnetic contributions are absent in this example. Scope: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.

Case unit math:example:external-fields:case-5. Setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance. Inputs: {"description": "Original z=10 m and reference zero at the base; replace the coordinate by z′=z−5 m, with M=0.02 kg/mol and g=10 m/s²."}. Result: {"conclusion": "Total-potential equality is unaffected by the coordinate zero."}. Limits: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.

## Complete worked case

- id: math:example:external-fields:case-5
- title: Change the height reference
- role: original_guided_example
- question: Change the height reference
- setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance.
- assumptions:
  - Use exactly the stated case givens: Original z=10 m and reference zero at the base; replace the coordinate by z′=z−5 m, with M=0.02 kg/mol and g=10 m/s².
- inputs:
  - description: Original z=10 m and reference zero at the base; replace the coordinate by z′=z−5 m, with M=0.02 kg/mol and g=10 m/s².
- steps:
  - Item:
    - index: 1
    - expression: Mgz=2,\quad Mgz^\prime=1
    - reason: The numerical gravitational contribution shifts by 1 J/mol.
  - Item:
    - index: 2
    - expression: \Delta(Mgz)=Mg\Delta z=\Delta(Mgz^\prime)
    - reason: Potential differences do not change when both locations use the shifted zero.
- result:
  - conclusion: Total-potential equality is unaffected by the coordinate zero.
- interpretation: An additive reference change shifts the constant in the equilibrium relation rather than changing the physical gradient.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Total-potential equality is unaffected by the coordinate zero.
- limits: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Neutral species in a uniform gravitational field and equilibrium at common temperature.
  - M is in kg/mol, so Mgz has molar-energy units.
  - Electrostatic and magnetic contributions are absent in this example.

## Written exploration recipe

- component id: component:external-fields
- renderer id: external-fields-visual-model
- renderer version: 1
- model id: external-fields-visual-model
- model revision: 1
- expression id: ast:external-fields:expression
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
      - case-1: Height 0 m
      - case-2: Height 5 m
      - case-3: Height 10 m
      - case-4: Recover a height difference
      - case-5: Change the height reference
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
  - This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.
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

- Source ID: source:local-completion:external-fields. [Original offline authoring: External fields](). Locator: content/planning/local-physical-completion.json · external-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
