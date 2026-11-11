---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:reaction-heat:case-3", "id": "math:example:reaction-heat:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:reaction-heat", "example_id": "math:example:reaction-heat:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "46ad07ae25ece9d89a1f18d036a6e36e5bc2f4d07eac1015b7af7baa30b0ecb7"}, "purpose": "Why can a heat change be assembled from intermediate steps?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "46ad07ae25ece9d89a1f18d036a6e36e5bc2f4d07eac1015b7af7baa30b0ecb7", "status": "draft", "title": "A to C directly", "topics": ["mathematics", "thermodynamics", "reaction heat"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A to C directly

Parent card: math:concept:reaction-heat; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:reaction-heat; revision 0.1.0-draft. Setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form. Expression: $\Delta H_m=H_{m,\mathrm{final}}-H_{m,\mathrm{initial}},\qquad q_p=n\Delta H_m$. Conditions required for a defined value (a case may test their violation): All listed states share the same specified temperature, pressure and chemical composition. Only pressure-volume work is present for qₚ=ΔH. Numbers are hypothetical state values, not material data. Scope: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.

Case unit math:example:reaction-heat:case-3. Setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form. Inputs: {"description": "Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at 0 and ends at -50 kJ/mol, amount 1 mol."}. Result: {"conclusion": "Heat into the system -50 kJ."}. Limits: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.

## Complete worked case

- id: math:example:reaction-heat:case-3
- title: A to C directly
- role: original_guided_example
- question: A to C directly
- setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form.
- assumptions:
  - Use exactly the stated case givens: Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at 0 and ends at -50 kJ/mol, amount 1 mol.
- inputs:
  - description: Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at 0 and ends at -50 kJ/mol, amount 1 mol.
- steps:
  - Item:
    - index: 1
    - expression: \Delta H_m=-50-(0)=-50
    - reason: Subtract initial molar enthalpy from final molar enthalpy.
  - Item:
    - index: 2
    - expression: q_p=1(-50)=-50
    - reason: At constant pressure with only pressure-volume work, scale the enthalpy change by the molar amount.
- result:
  - conclusion: Heat into the system -50 kJ.
- interpretation: Negative heat means this idealized conversion releases heat to the surroundings.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Heat into the system -50 kJ.
- limits: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All listed states share the same specified temperature, pressure and chemical composition.
  - Only pressure-volume work is present for qₚ=ΔH.
  - Numbers are hypothetical state values, not material data.

## Written exploration recipe

- component id: component:reaction-heat
- renderer id: reaction-heat-visual-model
- renderer version: 1
- model id: reaction-heat-visual-model
- model revision: 1
- expression id: ast:reaction-heat:expression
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
      - case-1: A to B
      - case-2: B to C
      - case-3: A to C directly
      - case-4: Add a two-step path
      - case-5: Infer a conversion amount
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
  - No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.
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

- Source ID: source:local-completion:reaction-heat. [Original offline authoring: Reaction heat](). Locator: content/planning/local-physical-completion.json · reaction-heat. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
