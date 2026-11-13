---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:vaporization", "id": "math:concept:vaporization", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vaporization", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "dfc15c89c9975b4d7a23a09fb31872e07dfb8bf7bf00ca5da0ac7eed22c52ba9"}, "purpose": "How does a phase-change energy shape the vapor-pressure curve?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "dfc15c89c9975b4d7a23a09fb31872e07dfb8bf7bf00ca5da0ac7eed22c52ba9", "status": "draft", "title": "Vaporization", "topics": ["mathematics", "thermodynamics", "vaporization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Vaporization

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:vaporization; revision 0.1.0-draft. Setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures. Expression: $\ln\frac{p_2}{p_1}\approx-\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)$. Conditions required for a defined value (a case may test their violation): Liquid-vapor equilibrium in a temperature range away from critical behavior. Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume. Vaporization enthalpy is treated as constant over the compared interval. Scope: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.

## Schema Version

0.1.0

## Id

math:concept:vaporization

## Slug

vaporization

## Type

concept

## Title

Vaporization

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- vaporization

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a phase-change energy shape the vapor-pressure curve?

## Meaning

Liquid-vapor coexistence relates pressure and temperature through the phase enthalpy and volume differences. With ideal vapor, negligible liquid volume and approximately constant vaporization enthalpy, the integrated Clausius–Clapeyron approximation makes log saturation pressure linear in reciprocal absolute temperature.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:equilibrium-constants
- depth:
  []

## Definition

- setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures.
- formal latex: \ln\frac{p_2}{p_1}\approx-\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)
- signature:
  - p 1,p 2: equilibrium saturation pressures at the two temperatures
  - T 1,T 2: absolute temperatures
  - \Delta H {\mathrm{vap}}: assigned molar vaporization enthalpy
  - R: molar gas constant
- conditions:
  - Liquid-vapor equilibrium in a temperature range away from critical behavior.
  - Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume.
  - Vaporization enthalpy is treated as constant over the compared interval.
- domain notes: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:vaporization

## Grammar

- pronunciation: Vaporization
- expression latex: \ln\frac{p_2}{p_1}\approx-\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)
- formation rule: Liquid-vapor coexistence relates pressure and temperature through the phase enthalpy and volume differences. With ideal vapor, negligible liquid volume and approximately constant vaporization enthalpy, the integrated Clausius–Clapeyron approximation makes log saturation pressure linear in reciprocal absolute temperature.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: p_1,p_2
    - role: equilibrium saturation pressures at the two temperatures
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_1,T_2
    - role: absolute temperatures
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta H_{\mathrm{vap}}
    - role: assigned molar vaporization enthalpy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R
    - role: molar gas constant
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:vaporization:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \ln\frac{p_2}{p_1}\approx-\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)
      - scope ref: scope:vaporization
  - scopes:
    - Item:
      - id: scope:vaporization
      - kind: guidedConcept
      - domain condition: Liquid-vapor equilibrium in a temperature range away from critical behavior. Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume. Vaporization enthalpy is treated as constant over the compared interval.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: A known reference pair fixes the integration constant.
  - status: author-derived guided explanation; review pending
  - conditions: Liquid-vapor equilibrium in a temperature range away from critical behavior. Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume. Vaporization enthalpy is treated as constant over the compared interval.
  - derivation: (T_1,p_1)
- Item:
  - claim: The model determines a logarithmic pressure ratio.
  - status: author-derived guided explanation; review pending
  - conditions: Liquid-vapor equilibrium in a temperature range away from critical behavior. Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume. Vaporization enthalpy is treated as constant over the compared interval.
  - derivation: \ln(p_2/p_1)\approx-(\Delta H_{\mathrm{vap}}/R)(1/T_2-1/T_1)
- Item:
  - claim: Exponentiation maps the log change back to a positive pressure.
  - status: author-derived guided explanation; review pending
  - conditions: Liquid-vapor equilibrium in a temperature range away from critical behavior. Vapor is approximated as ideal; liquid molar volume is neglected against vapor molar volume. Vaporization enthalpy is treated as constant over the compared interval.
  - derivation: p_2/p_1=\exp[\ln(p_2/p_1)]

## Examples

- Item:
  - id: math:example:vaporization:case-1
  - title: Vapor-pressure comparison at 280 K
  - role: original_guided_example
  - question: Vapor-pressure comparison at 280 K
  - setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical coexistence model: T₁=300 K, p₁=1 pressure unit, assigned ΔHvap/R=5000 K, T₂=280 K.
  - inputs:
    - description: Hypothetical coexistence model: T₁=300 K, p₁=1 pressure unit, assigned ΔHvap/R=5000 K, T₂=280 K.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p_2/p_1)=-5000(1/280-1/300)\approx-1.19048
      - reason: Integrate the constant-enthalpy ideal-vapor approximation using reciprocal absolute temperature.
    - Item:
      - index: 2
      - expression: p_2/p_1=\exp(-1.19048)\approx0.304076
      - reason: Exponentiate the dimensionless logarithmic pressure ratio.
  - result:
    - conclusion: Predicted saturation-pressure ratio ≈0.304076.
  - interpretation: Cooling lowers saturation pressure in this assigned positive-vaporization-enthalpy model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Predicted saturation-pressure ratio ≈0.304076.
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
- Item:
  - id: math:example:vaporization:case-2
  - title: Vapor-pressure comparison at 290 K
  - role: original_guided_example
  - question: Vapor-pressure comparison at 290 K
  - setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical coexistence model: T₁=300 K, p₁=1 pressure unit, assigned ΔHvap/R=5000 K, T₂=290 K.
  - inputs:
    - description: Hypothetical coexistence model: T₁=300 K, p₁=1 pressure unit, assigned ΔHvap/R=5000 K, T₂=290 K.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p_2/p_1)=-5000(1/290-1/300)\approx-0.574713
      - reason: Integrate the constant-enthalpy ideal-vapor approximation using reciprocal absolute temperature.
    - Item:
      - index: 2
      - expression: p_2/p_1=\exp(-0.574713)\approx0.562867
      - reason: Exponentiate the dimensionless logarithmic pressure ratio.
  - result:
    - conclusion: Predicted saturation-pressure ratio ≈0.562867.
  - interpretation: Cooling lowers saturation pressure in this assigned positive-vaporization-enthalpy model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Predicted saturation-pressure ratio ≈0.562867.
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
- Item:
  - id: math:example:vaporization:case-3
  - title: Vapor-pressure comparison at 300 K
  - role: original_guided_example
  - question: Vapor-pressure comparison at 300 K
  - setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical coexistence model: T₁=300 K, p₁=1 pressure unit, assigned ΔHvap/R=5000 K, T₂=300 K.
  - inputs:
    - description: Hypothetical coexistence model: T₁=300 K, p₁=1 pressure unit, assigned ΔHvap/R=5000 K, T₂=300 K.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p_2/p_1)=-5000(1/300-1/300)\approx-0
      - reason: Integrate the constant-enthalpy ideal-vapor approximation using reciprocal absolute temperature.
    - Item:
      - index: 2
      - expression: p_2/p_1=\exp(-0)\approx1
      - reason: Exponentiate the dimensionless logarithmic pressure ratio.
  - result:
    - conclusion: Predicted saturation-pressure ratio ≈1.
  - interpretation: At the reference temperature the pressure ratio is one.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Predicted saturation-pressure ratio ≈1.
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
- Item:
  - id: math:example:vaporization:case-4
  - title: Recover a model temperature from a pressure ratio
  - role: original_guided_example
  - question: Recover a model temperature from a pressure ratio
  - setting: A fictional liquid has one reference saturation pressure and an assigned enthalpy-to-gas-constant ratio. The reader predicts pressure ratios at nearby temperatures.
  - assumptions:
    - Use exactly the stated case givens: Reference T₁=300 K; assigned ΔHvap/R=5000 K; supplied p₂/p₁=e^(5/6).
  - inputs:
    - description: Reference T₁=300 K; assigned ΔHvap/R=5000 K; supplied p₂/p₁=e^(5/6).
  - steps:
    - Item:
      - index: 1
      - expression: 1/T_2=1/300-(5/6)/5000
      - reason: Invert the integrated logarithmic pressure relation.
    - Item:
      - index: 2
      - expression: 1/T_2=19/6000\ \Rightarrow\ T_2=6000/19\approx315.789
      - reason: Solve for a positive absolute temperature.
  - result:
    - conclusion: Model temperature approximately 315.789 K.
  - interpretation: The inverse result uses the same constant-enthalpy approximation as the forward pressure prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Model temperature approximately 315.789 K.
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
- Item:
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

## Glossary

- Item:
  - id: local-vaporization-saturation-pressure
  - title: Saturation pressure
  - definition: The equilibrium vapor pressure associated with liquid-vapor coexistence at a specified temperature.
  - example: The hypothetical reference saturation pressure is one pressure unit at 300 K.
  - symbols:
    []
- Item:
  - id: local-vaporization-vaporization-enthalpy
  - title: Vaporization enthalpy
  - definition: The molar enthalpy change from liquid to vapor under the specified phase-change conditions.
  - example: The model supplies ΔHvap/R=5000 K.
  - symbols:
    []
- Item:
  - id: local-vaporization-reciprocal-temperature
  - title: Reciprocal temperature
  - definition: One divided by absolute temperature, a variable appearing naturally in many thermal exponential relations.
  - example: The integrated pressure law uses 1/T₂−1/T₁.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:equilibrium-constants
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How does a phase-change energy shape the vapor-pressure curve?
  - answer: Liquid-vapor coexistence relates pressure and temperature through the phase enthalpy and volume differences. With ideal vapor, negligible liquid volume and approximately constant vaporization enthalpy, the integrated Clausius–Clapeyron approximation makes log saturation pressure linear in reciprocal absolute temperature.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Vapor-pressure comparison at 280 K
  - mapping: Cooling lowers saturation pressure in this assigned positive-vaporization-enthalpy model.
  - limitations: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.
  - evidence kind: constructed_example
  - example ref: math:example:vaporization:case-1
- Item:
  - context: Vapor-pressure comparison at 290 K
  - mapping: Cooling lowers saturation pressure in this assigned positive-vaporization-enthalpy model.
  - limitations: This approximation supplies no evaporation rate, boiling-time prediction or validated property data for a named substance.
  - evidence kind: constructed_example
  - example ref: math:example:vaporization:case-2

## Source Refs

- source:local-completion:vaporization

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:vaporization. [Original offline authoring: Vaporization](). Locator: content/planning/local-physical-completion.json · vaporization. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
