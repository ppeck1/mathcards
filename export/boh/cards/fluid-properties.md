---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:fluid-properties", "id": "math:concept:fluid-properties", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:fluid-properties", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cb9fc70554b69bf124c300e1dcc54dca5eaed42e7b6647de3d1cd72d24c27ee9"}, "purpose": "How does one local fluid property connect pressure to volume change?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cb9fc70554b69bf124c300e1dcc54dca5eaed42e7b6647de3d1cd72d24c27ee9", "status": "draft", "title": "Fluid properties", "topics": ["mathematics", "thermodynamics", "fluid properties"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Fluid properties

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:fluid-properties; revision 0.1.0-draft. Setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift. Expression: $\kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T,\qquad V\approx V_0\cdot(1-\kappa_T\Delta p)$. Conditions required for a defined value (a case may test their violation): Fixed temperature, one phase and a sufficiently small pressure change. Compressibility is treated as locally constant in the first-order approximation. The assigned positive coefficient is hypothetical property information. Scope: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.

## Schema Version

0.1.0

## Id

math:concept:fluid-properties

## Slug

fluid-properties

## Type

concept

## Title

Fluid properties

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

- fluid properties

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does one local fluid property connect pressure to volume change?

## Meaning

Fluid properties describe a state and its responses to controlled changes. Isothermal compressibility measures the fractional volume response to pressure at fixed temperature; a first-order expansion gives a local small-compression model rather than a complete equation of state.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:ideal-gas
  - math:concept:derivative
- depth:
  []

## Definition

- setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift.
- formal latex: \kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T,\qquad V\approx V_0\cdot(1-\kappa_T\Delta p)
- signature:
  - \kappa T: local isothermal compressibility
  - V: volume after the small pressure change
  - V 0: reference volume
  - p: pressure
  - \Delta p: pressure increment
  - T: fixed absolute temperature
- conditions:
  - Fixed temperature, one phase and a sufficiently small pressure change.
  - Compressibility is treated as locally constant in the first-order approximation.
  - The assigned positive coefficient is hypothetical property information.
- domain notes: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:fluid-properties

## Grammar

- pronunciation: Fluid properties
- expression latex: \kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T,\qquad V\approx V_0\cdot(1-\kappa_T\Delta p)
- formation rule: Fluid properties describe a state and its responses to controlled changes. Isothermal compressibility measures the fractional volume response to pressure at fixed temperature; a first-order expansion gives a local small-compression model rather than a complete equation of state.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \kappa_T
    - role: local isothermal compressibility
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: volume after the small pressure change
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V_0
    - role: reference volume
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta p
    - role: pressure increment
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: fixed absolute temperature
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:fluid-properties:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T,\qquad V\approx V_0\cdot(1-\kappa_T\Delta p)
      - scope ref: scope:fluid-properties
  - scopes:
    - Item:
      - id: scope:fluid-properties
      - kind: guidedConcept
      - domain condition: Fixed temperature, one phase and a sufficiently small pressure change. Compressibility is treated as locally constant in the first-order approximation. The assigned positive coefficient is hypothetical property information.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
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
  - claim: The derivative holds temperature constant.
  - status: author-derived guided explanation; review pending
  - conditions: Fixed temperature, one phase and a sufficiently small pressure change. Compressibility is treated as locally constant in the first-order approximation. The assigned positive coefficient is hypothetical property information.
  - derivation: (\partial V/\partial p)_T
- Item:
  - claim: Compressibility gives a dimensionless local fractional change.
  - status: author-derived guided explanation; review pending
  - conditions: Fixed temperature, one phase and a sufficiently small pressure change. Compressibility is treated as locally constant in the first-order approximation. The assigned positive coefficient is hypothetical property information.
  - derivation: \Delta V/V_0\approx-\kappa_T\Delta p
- Item:
  - claim: Add the small volume change to the reference state.
  - status: author-derived guided explanation; review pending
  - conditions: Fixed temperature, one phase and a sufficiently small pressure change. Compressibility is treated as locally constant in the first-order approximation. The assigned positive coefficient is hypothetical property information.
  - derivation: V\approx V_0\cdot(1-\kappa_T\Delta p)

## Examples

- Item:
  - id: math:example:fluid-properties:case-1
  - title: Pressure increase 0 MPa
  - role: original_guided_example
  - question: Pressure increase 0 MPa
  - setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical small-compression isothermal model V≈V₀·(1−κₜΔp), V₀=1 L, κₜ=0.0005 MPa⁻¹, Δp=0 MPa.
  - inputs:
    - description: Hypothetical small-compression isothermal model V≈V₀·(1−κₜΔp), V₀=1 L, κₜ=0.0005 MPa⁻¹, Δp=0 MPa.
  - steps:
    - Item:
      - index: 1
      - expression: \kappa_T\Delta p=0.0005(0)=0
      - reason: Form the small dimensionless fractional compression.
    - Item:
      - index: 2
      - expression: V\approx1(1-0)=1
      - reason: Apply the first-order volume change using the reference volume in liters.
  - result:
    - conclusion: Approximate volume 1 L.
  - interpretation: Positive compressibility produces decreasing volume as pressure rises. The approximation is declared only while the fractional change remains small.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate volume 1 L.
  - limits: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed temperature, one phase and a sufficiently small pressure change.
    - Compressibility is treated as locally constant in the first-order approximation.
    - The assigned positive coefficient is hypothetical property information.
- Item:
  - id: math:example:fluid-properties:case-2
  - title: Pressure increase 10 MPa
  - role: original_guided_example
  - question: Pressure increase 10 MPa
  - setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical small-compression isothermal model V≈V₀·(1−κₜΔp), V₀=1 L, κₜ=0.0005 MPa⁻¹, Δp=10 MPa.
  - inputs:
    - description: Hypothetical small-compression isothermal model V≈V₀·(1−κₜΔp), V₀=1 L, κₜ=0.0005 MPa⁻¹, Δp=10 MPa.
  - steps:
    - Item:
      - index: 1
      - expression: \kappa_T\Delta p=0.0005(10)=0.005
      - reason: Form the small dimensionless fractional compression.
    - Item:
      - index: 2
      - expression: V\approx1(1-0.005)=0.995
      - reason: Apply the first-order volume change using the reference volume in liters.
  - result:
    - conclusion: Approximate volume 0.995 L.
  - interpretation: Positive compressibility produces decreasing volume as pressure rises. The approximation is declared only while the fractional change remains small.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate volume 0.995 L.
  - limits: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed temperature, one phase and a sufficiently small pressure change.
    - Compressibility is treated as locally constant in the first-order approximation.
    - The assigned positive coefficient is hypothetical property information.
- Item:
  - id: math:example:fluid-properties:case-3
  - title: Pressure increase 20 MPa
  - role: original_guided_example
  - question: Pressure increase 20 MPa
  - setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical small-compression isothermal model V≈V₀·(1−κₜΔp), V₀=1 L, κₜ=0.0005 MPa⁻¹, Δp=20 MPa.
  - inputs:
    - description: Hypothetical small-compression isothermal model V≈V₀·(1−κₜΔp), V₀=1 L, κₜ=0.0005 MPa⁻¹, Δp=20 MPa.
  - steps:
    - Item:
      - index: 1
      - expression: \kappa_T\Delta p=0.0005(20)=0.01
      - reason: Form the small dimensionless fractional compression.
    - Item:
      - index: 2
      - expression: V\approx1(1-0.01)=0.99
      - reason: Apply the first-order volume change using the reference volume in liters.
  - result:
    - conclusion: Approximate volume 0.99 L.
  - interpretation: Positive compressibility produces decreasing volume as pressure rises. The approximation is declared only while the fractional change remains small.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate volume 0.99 L.
  - limits: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed temperature, one phase and a sufficiently small pressure change.
    - Compressibility is treated as locally constant in the first-order approximation.
    - The assigned positive coefficient is hypothetical property information.
- Item:
  - id: math:example:fluid-properties:case-4
  - title: Infer a small pressure increment
  - role: original_guided_example
  - question: Infer a small pressure increment
  - setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift.
  - assumptions:
    - Use exactly the stated case givens: Assigned isothermal model has V₀=1 L, V=0.99 L, κₜ=0.0005 MPa⁻¹.
  - inputs:
    - description: Assigned isothermal model has V₀=1 L, V=0.99 L, κₜ=0.0005 MPa⁻¹.
  - steps:
    - Item:
      - index: 1
      - expression: 1-V/V_0=1-0.99=0.01
      - reason: Recover the small dimensionless compression.
    - Item:
      - index: 2
      - expression: \Delta p\approx0.01/0.0005=20
      - reason: Invert the local first-order relation.
  - result:
    - conclusion: Approximate pressure increase 20 MPa in the assigned model.
  - interpretation: The inferred compression is one percent; this arithmetic inherits the locally constant compressibility assumption.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate pressure increase 20 MPa in the assigned model.
  - limits: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed temperature, one phase and a sufficiently small pressure change.
    - Compressibility is treated as locally constant in the first-order approximation.
    - The assigned positive coefficient is hypothetical property information.
- Item:
  - id: math:example:fluid-properties:case-5
  - title: A large extrapolation breaks the volume model
  - role: original_guided_example
  - question: A large extrapolation breaks the volume model
  - setting: A fictional one-liter fluid state has a supplied local compressibility. The reader converts a pressure increment into a dimensionless compression and then a volume shift.
  - assumptions:
    - Use exactly the stated case givens: Try the first-order expression with V₀=1 L, κₜ=0.0005 MPa⁻¹ and Δp=3000 MPa, far beyond its small-change premise.
  - inputs:
    - description: Try the first-order expression with V₀=1 L, κₜ=0.0005 MPa⁻¹ and Δp=3000 MPa, far beyond its small-change premise.
  - steps:
    - Item:
      - index: 1
      - expression: \kappa_T\Delta p=0.0005(3000)=1.5
      - reason: The supposed small correction is larger than one.
    - Item:
      - index: 2
      - expression: V_{\mathrm{formal}}=1(1-1.5)=-0.5\ \mathrm L
      - reason: The extrapolated expression even produces an impossible volume.
  - result:
    - conclusion: The first-order approximation is invalid for this proposed increment.
  - interpretation: An algebraic negative volume is a failed model extrapolation, not an exotic fluid property.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The first-order approximation is invalid for this proposed increment.
  - limits: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fixed temperature, one phase and a sufficiently small pressure change.
    - Compressibility is treated as locally constant in the first-order approximation.
    - The assigned positive coefficient is hypothetical property information.

## Glossary

- Item:
  - id: local-fluid-properties-isothermal-compressibility
  - title: Isothermal compressibility
  - definition: The negative fractional volume derivative with respect to pressure at fixed temperature.
  - example: A coefficient 0.0005 MPa⁻¹ gives an approximate 0.5% compression for a 10 MPa increase.
  - symbols:
    []
- Item:
  - id: local-fluid-properties-local-property
  - title: Local response property
  - definition: A derivative describing response around a specified thermodynamic state.
  - example: One compressibility value is not a full fluid equation of state.
  - symbols:
    []
- Item:
  - id: local-fluid-properties-first-order-volume
  - title: First-order volume approximation
  - definition: A linearized volume change retaining only the term proportional to a small pressure increment.
  - example: V≈V₀·(1−κₜΔp) is used only for small κₜΔp.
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
  - target: math:concept:ideal-gas
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:derivative
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:fluid-properties
- renderer id: fluid-properties-visual-model
- renderer version: 1
- model id: fluid-properties-visual-model
- model revision: 1
- expression id: ast:fluid-properties:expression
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
      - case-1: Pressure increase 0 MPa
      - case-2: Pressure increase 10 MPa
      - case-3: Pressure increase 20 MPa
      - case-4: Infer a small pressure increment
      - case-5: A large extrapolation breaks the volume model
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
  - The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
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
  - prompt: How does one local fluid property connect pressure to volume change?
  - answer: Fluid properties describe a state and its responses to controlled changes. Isothermal compressibility measures the fractional volume response to pressure at fixed temperature; a first-order expansion gives a local small-compression model rather than a complete equation of state.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Pressure increase 0 MPa
  - mapping: Positive compressibility produces decreasing volume as pressure rises. The approximation is declared only while the fractional change remains small.
  - limitations: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - evidence kind: constructed_example
  - example ref: math:example:fluid-properties:case-1
- Item:
  - context: Pressure increase 10 MPa
  - mapping: Positive compressibility produces decreasing volume as pressure rises. The approximation is declared only while the fractional change remains small.
  - limitations: The model does not establish a valid high-pressure equation of state, phase stability or actual vessel behavior.
  - evidence kind: constructed_example
  - example ref: math:example:fluid-properties:case-2

## Source Refs

- source:local-completion:fluid-properties

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:fluid-properties. [Original offline authoring: Fluid properties](). Locator: content/planning/local-physical-completion.json · fluid-properties. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
