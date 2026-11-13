---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:dilute-solutions", "id": "math:concept:dilute-solutions", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:dilute-solutions", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "bccb6db5f046fe0ce2007f34b9a3f33eb46f6581e85298806c5a1b8c2b52ebc8"}, "purpose": "Why can a solvent and a dilute solute use different reference laws?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "bccb6db5f046fe0ce2007f34b9a3f33eb46f6581e85298806c5a1b8c2b52ebc8", "status": "draft", "title": "Dilute solutions", "topics": ["mathematics", "thermodynamics", "dilute solutions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Dilute solutions

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:dilute-solutions; revision 0.1.0-draft. Setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants. Expression: $p_B=H_Bx_B,\qquad p_A=p_A^*(1-x_B)$. Conditions required for a defined value (a case may test their violation): Assigned ideal-dilute behavior over the small displayed composition range. Liquid-vapor equilibrium at one fixed temperature is assumed. This Henry convention has pressure units; other conventions must not be substituted silently. Scope: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.

## Schema Version

0.1.0

## Id

math:concept:dilute-solutions

## Slug

dilute-solutions

## Type

concept

## Title

Dilute solutions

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

- dilute solutions

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can a solvent and a dilute solute use different reference laws?

## Meaning

An ideal-dilute description uses a pure-solvent reference for the abundant component and a Henry-law reference for a sufficiently dilute solute. The definition and units of the Henry constant must be stated because alternative conventions exist.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:solutions
- depth:
  []

## Definition

- setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants.
- formal latex: p_B=H_Bx_B,\qquad p_A=p_A^*(1-x_B)
- signature:
  - p A,p B: component vapor partial pressures
  - H B: Henry constant in the declared pressure-per-mole-fraction convention
  - x B: dilute-solute mole fraction
  - p A^*: pure-solvent vapor pressure
  - x A: solvent mole fraction, equal to one minus the solute fraction
- conditions:
  - Assigned ideal-dilute behavior over the small displayed composition range.
  - Liquid-vapor equilibrium at one fixed temperature is assumed.
  - This Henry convention has pressure units; other conventions must not be substituted silently.
- domain notes: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:dilute-solutions

## Grammar

- pronunciation: Dilute solutions
- expression latex: p_B=H_Bx_B,\qquad p_A=p_A^*(1-x_B)
- formation rule: An ideal-dilute description uses a pure-solvent reference for the abundant component and a Henry-law reference for a sufficiently dilute solute. The definition and units of the Henry constant must be stated because alternative conventions exist.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: p_A,p_B
    - role: component vapor partial pressures
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H_B
    - role: Henry constant in the declared pressure-per-mole-fraction convention
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_B
    - role: dilute-solute mole fraction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_A^*
    - role: pure-solvent vapor pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_A
    - role: solvent mole fraction, equal to one minus the solute fraction
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:dilute-solutions:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: p_B=H_Bx_B,\qquad p_A=p_A^*(1-x_B)
      - scope ref: scope:dilute-solutions
  - scopes:
    - Item:
      - id: scope:dilute-solutions
      - kind: guidedConcept
      - domain condition: Assigned ideal-dilute behavior over the small displayed composition range. Liquid-vapor equilibrium at one fixed temperature is assumed. This Henry convention has pressure units; other conventions must not be substituted silently.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.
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
  - claim: The solute fraction is small and the solvent fraction is near one.
  - status: author-derived guided explanation; review pending
  - conditions: Assigned ideal-dilute behavior over the small displayed composition range. Liquid-vapor equilibrium at one fixed temperature is assumed. This Henry convention has pressure units; other conventions must not be substituted silently.
  - derivation: x_A=1-x_B
- Item:
  - claim: Henry constant maps solute mole fraction to partial pressure.
  - status: author-derived guided explanation; review pending
  - conditions: Assigned ideal-dilute behavior over the small displayed composition range. Liquid-vapor equilibrium at one fixed temperature is assumed. This Henry convention has pressure units; other conventions must not be substituted silently.
  - derivation: p_B=H_Bx_B
- Item:
  - claim: The ideal-solvent partial pressure follows its mole fraction.
  - status: author-derived guided explanation; review pending
  - conditions: Assigned ideal-dilute behavior over the small displayed composition range. Liquid-vapor equilibrium at one fixed temperature is assumed. This Henry convention has pressure units; other conventions must not be substituted silently.
  - derivation: p_A=p_A^*x_A

## Examples

- Item:
  - id: math:example:dilute-solutions:case-1
  - title: Solute mole fraction 0.001
  - role: original_guided_example
  - question: Solute mole fraction 0.001
  - setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants.
  - assumptions:
    - Use exactly the stated case givens: Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.001.
  - inputs:
    - description: Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.001.
  - steps:
    - Item:
      - index: 1
      - expression: p_B=100(0.001)=0.1
      - reason: Apply the stated Henry-law convention to the dilute solute.
    - Item:
      - index: 2
      - expression: p_A=10(1-0.001)=9.99
      - reason: Apply the ideal-solvent Raoult relation to the remaining mole fraction.
  - result:
    - conclusion: Partial vapor pressures pB=0.1 kPa and pA=9.99 kPa.
  - interpretation: The different reference laws describe dilute solute and near-pure solvent roles. These assigned constants are not measured data for a named fluid.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Partial vapor pressures pB=0.1 kPa and pA=9.99 kPa.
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
- Item:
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
- Item:
  - id: math:example:dilute-solutions:case-3
  - title: Solute mole fraction 0.005
  - role: original_guided_example
  - question: Solute mole fraction 0.005
  - setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants.
  - assumptions:
    - Use exactly the stated case givens: Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.005.
  - inputs:
    - description: Ideal-dilute model: Henry constant HB=100 kPa using pB=HBxB; solvent vapor pressure pA*=10 kPa; xB=0.005.
  - steps:
    - Item:
      - index: 1
      - expression: p_B=100(0.005)=0.5
      - reason: Apply the stated Henry-law convention to the dilute solute.
    - Item:
      - index: 2
      - expression: p_A=10(1-0.005)=9.95
      - reason: Apply the ideal-solvent Raoult relation to the remaining mole fraction.
  - result:
    - conclusion: Partial vapor pressures pB=0.5 kPa and pA=9.95 kPa.
  - interpretation: The different reference laws describe dilute solute and near-pure solvent roles. These assigned constants are not measured data for a named fluid.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Partial vapor pressures pB=0.5 kPa and pA=9.95 kPa.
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
- Item:
  - id: math:example:dilute-solutions:case-4
  - title: Recover a Henry constant
  - role: original_guided_example
  - question: Recover a Henry constant
  - setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants.
  - assumptions:
    - Use exactly the stated case givens: Assigned dilute equilibrium state has xB=0.004 and pB=0.4 kPa; use the convention pB=HBxB.
  - inputs:
    - description: Assigned dilute equilibrium state has xB=0.004 and pB=0.4 kPa; use the convention pB=HBxB.
  - steps:
    - Item:
      - index: 1
      - expression: H_B=p_B/x_B
      - reason: Invert the explicitly declared Henry convention.
    - Item:
      - index: 2
      - expression: H_B=0.4/0.004=100
      - reason: The quotient has units kPa because mole fraction is dimensionless.
  - result:
    - conclusion: Henry constant 100 kPa in this convention.
  - interpretation: A reciprocal or concentration-based Henry convention would report a different number and unit.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Henry constant 100 kPa in this convention.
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
- Item:
  - id: math:example:dilute-solutions:case-5
  - title: A concentrated-state extrapolation check
  - role: original_guided_example
  - question: A concentrated-state extrapolation check
  - setting: A hypothetical dilute binary liquid sits in equilibrium with a vapor. The model separately computes the solvent and solute partial pressures from their assigned reference constants.
  - assumptions:
    - Use exactly the stated case givens: Try xB=0.8 with the dilute-model constants HB=100 kPa and pA*=10 kPa; no concentrated-state model is supplied.
  - inputs:
    - description: Try xB=0.8 with the dilute-model constants HB=100 kPa and pA*=10 kPa; no concentrated-state model is supplied.
  - steps:
    - Item:
      - index: 1
      - expression: p_{B,\mathrm{formal}}=100(0.8)=80
      - reason: The arithmetic can still be performed beyond the stated model regime.
    - Item:
      - index: 2
      - expression: x_A=1-0.8=0.2
      - reason: The component called solvent is no longer near its pure-state dilute-solvent limit.
  - result:
    - conclusion: 80 kPa is an unvalidated extrapolation, not a supported prediction.
  - interpretation: An equation returning a number does not establish its applicability. A concentrated-state model or data would be required.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 80 kPa is an unvalidated extrapolation, not a supported prediction.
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

## Glossary

- Item:
  - id: local-dilute-solutions-henry-convention
  - title: Henry-law convention
  - definition: The explicitly stated equation and units used for a Henry constant.
  - example: In pB=HBxB, HB is measured in pressure units.
  - symbols:
    []
- Item:
  - id: local-dilute-solutions-dilute-solute
  - title: Dilute solute
  - definition: A component present at a sufficiently small amount for a stated dilute-limit model.
  - example: A mole fraction 0.001 is used within this assigned model range.
  - symbols:
    []
- Item:
  - id: local-dilute-solutions-solvent-reference
  - title: Solvent reference
  - definition: A reference description tied to the abundant component near its pure state.
  - example: The solvent relation uses its pure-component vapor pressure.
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
  - target: math:concept:solutions
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: Why can a solvent and a dilute solute use different reference laws?
  - answer: An ideal-dilute description uses a pure-solvent reference for the abundant component and a Henry-law reference for a sufficiently dilute solute. The definition and units of the Henry constant must be stated because alternative conventions exist.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Solute mole fraction 0.001
  - mapping: The different reference laws describe dilute solute and near-pure solvent roles. These assigned constants are not measured data for a named fluid.
  - limitations: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.
  - evidence kind: constructed_example
  - example ref: math:example:dilute-solutions:case-1
- Item:
  - context: Solute mole fraction 0.002
  - mapping: The different reference laws describe dilute solute and near-pure solvent roles. These assigned constants are not measured data for a named fluid.
  - limitations: A small mole fraction does not automatically validate these approximations for every real mixture; no solubility or safety claim is made.
  - evidence kind: constructed_example
  - example ref: math:example:dilute-solutions:case-2

## Source Refs

- source:local-completion:dilute-solutions

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:dilute-solutions. [Original offline authoring: Dilute solutions](). Locator: content/planning/local-physical-completion.json · dilute-solutions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
