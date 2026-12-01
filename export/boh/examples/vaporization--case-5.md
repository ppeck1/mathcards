---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:vaporization:case-5", "id": "math:example:vaporization:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vaporization", "example_id": "math:example:vaporization:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "dfc15c89c9975b4d7a23a09fb31872e07dfb8bf7bf00ca5da0ac7eed22c52ba9"}, "purpose": "How does a phase-change energy shape the vapor-pressure curve?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "dfc15c89c9975b4d7a23a09fb31872e07dfb8bf7bf00ca5da0ac7eed22c52ba9", "status": "draft", "title": "Identify an inadmissible inverse result", "topics": ["mathematics", "thermodynamics", "vaporization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Identify an inadmissible inverse result

Parent card: math:concept:vaporization; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:vaporization; revision 0.1.0-draft. Setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures. Expression: $\ln\frac{p_2}{p_1}\approx-\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)$. Conditions required for a defined value (a case may test their violation): Liquid-vapor equilibrium in a temperature range away from critical behavior. Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume. Vaporization enthalpy is treated as constant over the compared interval. Scope: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.

Case unit math:example:vaporization:case-5. Setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures. Inputs: {"description": "Apply the assigned constant ΔHvap/R=5000 K model from T₁=300 K to the enormous proposed ratio p₂/p₁=e²⁰."}. Result: {"conclusion": "No admissible positive-temperature solution in this approximation."}. Limits: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.

## Complete worked case

- id: math:example:vaporization:case-5
- title: Identify an inadmissible inverse result
- role: original_guided_example
- question: Identify an inadmissible inverse result
- setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures.
- assumptions:
  - Use exactly the stated case givens: Apply the assigned constant ΔHvap/R=5000 K model from T₁=300 K to the enormous proposed ratio p₂/p₁=e²⁰.
- inputs:
  - description: Apply the assigned constant ΔHvap/R=5000 K model from T₁=300 K to the enormous proposed ratio p₂/p₁=e²⁰.
- steps:
  - Item:
    - index: 1
    - expression: 1/T_2=1/300-20/5000=-1/1500
    - reason: The formal inversion produces a negative reciprocal temperature.
  - Item:
    - index: 2
    - expression: T_2=-1500\ \mathrm K
    - reason: The algebraic output violates the positive-temperature domain of this vaporization model.
- result:
  - conclusion: No admissible positive-temperature solution in this approximation.
- interpretation: A numerical extrapolation far beyond the model range cannot be interpreted as a real negative-temperature liquid-vapor state.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: No admissible positive-temperature solution in this approximation.
- limits: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Liquid-vapor equilibrium in a temperature range away from critical behavior.
  - Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume.
  - Vaporization enthalpy is treated as constant over the compared interval.

## Written exploration recipe

- component id: component:vaporization
- renderer id: vaporization-visual-model
- renderer version: 1
- model id: vaporization-visual-model
- model revision: 1
- expression id: ast:vaporization:expression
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
      - case-1: Vapor-pressure comparison at 280 K
      - case-2: Vapor-pressure comparison at 290 K
      - case-3: Vapor-pressure comparison at 300 K
      - case-4: Recover a model temperature from a pressure ratio
      - case-5: Identify an inadmissible inverse result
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
  - This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.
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

- Source ID: source:local-completion:vaporization. [Original offline authoring: Vaporization](). Locator: content/planning/local-physical-completion.json · vaporization. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
