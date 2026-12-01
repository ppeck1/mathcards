---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:activity-coefficients:case-3", "id": "math:example:activity-coefficients:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:activity-coefficients", "example_id": "math:example:activity-coefficients:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e3c4cdb15c29058b4d828f7899251f024a1d9bea6a73e843e92ac44657a91dc5"}, "purpose": "How large is the thermodynamic departure from an ideal composition model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e3c4cdb15c29058b4d828f7899251f024a1d9bea6a73e843e92ac44657a91dc5", "status": "draft", "title": "Composition 0.2, activity 0.1", "topics": ["mathematics", "thermodynamics", "activity coefficients"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Composition 0.2, activity 0.1

Parent card: math:concept:activity-coefficients; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:activity-coefficients; revision 0.1.0-draft. Setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution. Expression: $\gamma=a/x,\qquad \mu-\mu_{\mathrm{ideal}}=RT\ln\gamma$. Conditions required for a defined value (a case may test their violation): Activity and mole fraction refer to the same state and standard-state convention. Positive x and a are required for these ratios and logarithms. No complete composition-dependent coefficient curve is supplied. Scope: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.

Case unit math:example:activity-coefficients:case-3. Setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution. Inputs: {"description": "Same mole-fraction standard-state convention throughout; supplied x=0.2, a=0.1, RT=2.5 kJ/mol."}. Result: {"conclusion": "γ=0.5; departure ≈-1.73287 kJ/mol."}. Limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.

## Complete worked case

- id: math:example:activity-coefficients:case-3
- title: Composition 0.2, activity 0.1
- role: original_guided_example
- question: Composition 0.2, activity 0.1
- setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
- assumptions:
  - Use exactly the stated case givens: Same mole-fraction standard-state convention throughout; supplied x=0.2, a=0.1, RT=2.5 kJ/mol.
- inputs:
  - description: Same mole-fraction standard-state convention throughout; supplied x=0.2, a=0.1, RT=2.5 kJ/mol.
- steps:
  - Item:
    - index: 1
    - expression: \gamma=0.1/0.2=0.5
    - reason: Compare the supplied activity with its composition scale.
  - Item:
    - index: 2
    - expression: \mu-\mu_{\mathrm{ideal}}=2.5\ln(0.5)\approx-1.73287
    - reason: Measure the chemical-potential departure from the ideal activity x at the same composition.
- result:
  - conclusion: γ=0.5; departure ≈-1.73287 kJ/mol.
- interpretation: A coefficient above one raises this model chemical potential relative to its chosen ideal reference; below one lowers it. This does not by itself determine phase stability.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: γ=0.5; departure ≈-1.73287 kJ/mol.
- limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Activity and mole fraction refer to the same state and standard-state convention.
  - Positive x and a are required for these ratios and logarithms.
  - No complete composition-dependent coefficient curve is supplied.

## Written exploration recipe

- component id: component:activity-coefficients
- renderer id: activity-coefficients-visual-model
- renderer version: 1
- model id: activity-coefficients-visual-model
- model revision: 1
- expression id: ast:activity-coefficients:expression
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
      - case-1: Composition 0.1, activity 0.1
      - case-2: Composition 0.1, activity 0.2
      - case-3: Composition 0.2, activity 0.1
      - case-4: Recover composition from activity and coefficient
      - case-5: A coefficient of one at one state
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
  - Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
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

- Source ID: source:local-completion:activity-coefficients. [Original offline authoring: Activity coefficients](). Locator: content/planning/local-physical-completion.json · activity-coefficients. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
