---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:chemical-potential:case-4", "id": "math:example:chemical-potential:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:chemical-potential", "example_id": "math:example:chemical-potential:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "669457f516572717343379a9d7e16943dbbc87bb2b8099058a948ee44c3d08a8"}, "purpose": "What is the free-energy cost of adding a little more of one species?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "669457f516572717343379a9d7e16943dbbc87bb2b8099058a948ee44c3d08a8", "status": "draft", "title": "Double pressure from any reference state", "topics": ["mathematics", "thermodynamics", "chemical potential"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Double pressure from any reference state

Parent card: math:concept:chemical-potential; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:chemical-potential; revision 0.1.0-draft. Setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed. Expression: $\mu_i=\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_{j\ne i}},\qquad \mu=\mu^\circ+RT\ln(p/p^\circ)$. Conditions required for a defined value (a case may test their violation): Pressure-logarithm examples assume a single ideal-gas species at fixed temperature. The logarithm argument is dimensionless and positive. Partial derivatives hold the displayed state variables and other amounts fixed. Scope: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.

Case unit math:example:chemical-potential:case-4. Setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed. Inputs: {"description": "Ideal gas at fixed T, assigned RT=2.5 kJ/mol; compare p₂=2p₁, with both pressures positive."}. Result: {"conclusion": "Chemical potential increases by approximately 1.73287 kJ/mol."}. Limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.

## Complete worked case

- id: math:example:chemical-potential:case-4
- title: Double pressure from any reference state
- role: original_guided_example
- question: Double pressure from any reference state
- setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
- assumptions:
  - Use exactly the stated case givens: Ideal gas at fixed T, assigned RT=2.5 kJ/mol; compare p₂=2p₁, with both pressures positive.
- inputs:
  - description: Ideal gas at fixed T, assigned RT=2.5 kJ/mol; compare p₂=2p₁, with both pressures positive.
- steps:
  - Item:
    - index: 1
    - expression: \mu_2-\mu_1=RT\ln(p_2/p_1)
    - reason: Subtract two expressions using the same standard state.
  - Item:
    - index: 2
    - expression: \mu_2-\mu_1=2.5\ln2\approx1.73287
    - reason: Only the pressure ratio remains.
- result:
  - conclusion: Chemical potential increases by approximately 1.73287 kJ/mol.
- interpretation: The same ideal-gas pressure doubling gives the same shift at this temperature, whatever the common standard-state zero.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Chemical potential increases by approximately 1.73287 kJ/mol.
- limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
  - The logarithm argument is dimensionless and positive.
  - Partial derivatives hold the displayed state variables and other amounts fixed.

## Written exploration recipe

- component id: component:chemical-potential
- renderer id: chemical-potential-visual-model
- renderer version: 1
- model id: chemical-potential-visual-model
- model revision: 1
- expression id: ast:chemical-potential:expression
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
      - case-1: Pressure ratio e^-2
      - case-2: Pressure ratio e^-1
      - case-3: Pressure ratio e^0
      - case-4: Double pressure from any reference state
      - case-5: Recover a pressure ratio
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
  - The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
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

- Source ID: source:local-completion:chemical-potential. [Original offline authoring: Chemical potential](). Locator: content/planning/local-physical-completion.json · chemical-potential. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
