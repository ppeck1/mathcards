---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:solution-thermal-properties", "id": "math:concept:solution-thermal-properties", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:solution-thermal-properties", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "65a1495992bed36a424539b49f5a307d48616bd1b39eda6ec703ecf2d3a217fd"}, "purpose": "How does the composition of a two-liquid mixture affect its enthalpy of mixing?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "65a1495992bed36a424539b49f5a307d48616bd1b39eda6ec703ecf2d3a217fd", "status": "draft", "title": "Solution thermal properties", "topics": ["mathematics", "thermodynamics", "solution thermal properties"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Solution thermal properties

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:solution-thermal-properties; revision 0.1.0-draft. Setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat. Expression: $H^E=A\cdot n\cdot x\cdot(1-x)$. Conditions required for a defined value (a case may test their violation): A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned. The pure-component endpoints have zero mixing contribution in this reference. For heat interpretation only pressure-volume work is included at constant pressure. Scope: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.

## Schema Version

0.1.0

## Id

math:concept:solution-thermal-properties

## Slug

solution-thermal-properties

## Type

concept

## Title

Solution thermal properties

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

- solution thermal properties

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does the composition of a two-liquid mixture affect its enthalpy of mixing?

## Meaning

Thermal properties of solutions require information beyond their composition fractions. A declared excess-enthalpy function illustrates how a mixing contribution can be endothermic, exothermic or zero without changing the composition arithmetic.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:solutions
  - math:concept:reaction-heat
- depth:
  []

## Definition

- setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
- formal latex: H^E=A\cdot n\cdot x\cdot(1-x)
- signature:
  - H^E: total excess enthalpy relative to the stated ideal unmixed enthalpy reference
  - A: assigned enthalpy parameter in energy per mole
  - n: total moles
  - x: mole fraction of one component
- conditions:
  - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
  - The pure-component endpoints have zero mixing contribution in this reference.
  - For heat interpretation only pressure-volume work is included at constant pressure.
- domain notes: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:solution-thermal-properties

## Grammar

- pronunciation: Solution thermal properties
- expression latex: H^E=A\cdot n\cdot x\cdot(1-x)
- formation rule: Thermal properties of solutions require information beyond their composition fractions. A declared excess-enthalpy function illustrates how a mixing contribution can be endothermic, exothermic or zero without changing the composition arithmetic.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: H^E
    - role: total excess enthalpy relative to the stated ideal unmixed enthalpy reference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: assigned enthalpy parameter in energy per mole
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: total moles
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: mole fraction of one component
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:solution-thermal-properties:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: H^E=A\cdot n\cdot x\cdot(1-x)
      - scope ref: scope:solution-thermal-properties
  - scopes:
    - Item:
      - id: scope:solution-thermal-properties
      - kind: guidedConcept
      - domain condition: A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned. The pure-component endpoints have zero mixing contribution in this reference. For heat interpretation only pressure-volume work is included at constant pressure.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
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
  - claim: Complementary fractions are x and 1−x.
  - status: author-derived guided explanation; review pending
  - conditions: A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned. The pure-component endpoints have zero mixing contribution in this reference. For heat interpretation only pressure-volume work is included at constant pressure.
  - derivation: x,\ 1-x
- Item:
  - claim: The symmetric product vanishes at pure endpoints.
  - status: author-derived guided explanation; review pending
  - conditions: A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned. The pure-component endpoints have zero mixing contribution in this reference. For heat interpretation only pressure-volume work is included at constant pressure.
  - derivation: x\cdot(1-x)
- Item:
  - claim: The assigned parameter scales the total excess enthalpy.
  - status: author-derived guided explanation; review pending
  - conditions: A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned. The pure-component endpoints have zero mixing contribution in this reference. For heat interpretation only pressure-volume work is included at constant pressure.
  - derivation: H^E=A\cdot n\cdot x\cdot(1-x)

## Examples

- Item:
  - id: math:example:solution-thermal-properties:case-1
  - title: Composition 0.5, interaction parameter 4
  - role: original_guided_example
  - question: Composition 0.5, interaction parameter 4
  - setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.5; pure unmixed components are the reference.
  - inputs:
    - description: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.5; pure unmixed components are the reference.
  - steps:
    - Item:
      - index: 1
      - expression: x\cdot(1-x)=0.5(1-0.5)=0.25
      - reason: Calculate the symmetric composition factor.
    - Item:
      - index: 2
      - expression: H^E=(4)(1)(0.25)=1
      - reason: Apply the assigned excess-enthalpy parameter and molar amount.
  - result:
    - conclusion: Mixing enthalpy 1 kJ in this model.
  - interpretation: At equal fractions, the product of the two fractions reaches its maximum of one quarter. With this positive coefficient, mixing requires the most heat here at constant pressure with only pressure-volume work.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mixing enthalpy 1 kJ in this model.
  - limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
    - The pure-component endpoints have zero mixing contribution in this reference.
    - For heat interpretation only pressure-volume work is included at constant pressure.
- Item:
  - id: math:example:solution-thermal-properties:case-2
  - title: Composition 0.25, interaction parameter 4
  - role: original_guided_example
  - question: Composition 0.25, interaction parameter 4
  - setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.25; pure unmixed components are the reference.
  - inputs:
    - description: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.25; pure unmixed components are the reference.
  - steps:
    - Item:
      - index: 1
      - expression: x\cdot(1-x)=0.25(1-0.25)=0.1875
      - reason: Calculate the symmetric composition factor.
    - Item:
      - index: 2
      - expression: H^E=(4)(1)(0.1875)=0.75
      - reason: Apply the assigned excess-enthalpy parameter and molar amount.
  - result:
    - conclusion: Mixing enthalpy 0.75 kJ in this model.
  - interpretation: At a fraction of one quarter, the predicted enthalpy of mixing is three quarters of its value at equal fractions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mixing enthalpy 0.75 kJ in this model.
  - limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
    - The pure-component endpoints have zero mixing contribution in this reference.
    - For heat interpretation only pressure-volume work is included at constant pressure.
- Item:
  - id: math:example:solution-thermal-properties:case-3
  - title: Composition 0.75, interaction parameter 4
  - role: original_guided_example
  - question: Composition 0.75, interaction parameter 4
  - setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.75; pure unmixed components are the reference.
  - inputs:
    - description: Hypothetical binary excess-enthalpy model Hᴱ=A·n·x·(1−x), n=1 mol, A=4 kJ/mol, x=0.75; pure unmixed components are the reference.
  - steps:
    - Item:
      - index: 1
      - expression: x\cdot(1-x)=0.75(1-0.75)=0.1875
      - reason: Calculate the symmetric composition factor.
    - Item:
      - index: 2
      - expression: H^E=(4)(1)(0.1875)=0.75
      - reason: Apply the assigned excess-enthalpy parameter and molar amount.
  - result:
    - conclusion: Mixing enthalpy 0.75 kJ in this model.
  - interpretation: Exchanging the fractions leaves their product unchanged. The model gives the same enthalpy of mixing at one quarter and three quarters.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mixing enthalpy 0.75 kJ in this model.
  - limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
    - The pure-component endpoints have zero mixing contribution in this reference.
    - For heat interpretation only pressure-volume work is included at constant pressure.
- Item:
  - id: math:example:solution-thermal-properties:case-4
  - title: Infer the enthalpy parameter
  - role: original_guided_example
  - question: Infer the enthalpy parameter
  - setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
  - assumptions:
    - Use exactly the stated case givens: Assigned model Hᴱ=A·n·x·(1−x); supplied Hᴱ=1.5 kJ, n=2 mol, x=0.25.
  - inputs:
    - description: Assigned model Hᴱ=A·n·x·(1−x); supplied Hᴱ=1.5 kJ, n=2 mol, x=0.25.
  - steps:
    - Item:
      - index: 1
      - expression: n\cdot x\cdot(1-x)=2(0.25)(0.75)=0.375
      - reason: Compute the molar composition factor.
    - Item:
      - index: 2
      - expression: A=1.5/0.375=4
      - reason: Invert the model for the parameter in kJ/mol.
  - result:
    - conclusion: Required parameter A=4 kJ/mol.
  - interpretation: One fitted parameter under an assigned shape does not establish that the same shape fits a real solution at other states.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required parameter A=4 kJ/mol.
  - limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
    - The pure-component endpoints have zero mixing contribution in this reference.
    - For heat interpretation only pressure-volume work is included at constant pressure.
- Item:
  - id: math:example:solution-thermal-properties:case-5
  - title: Check a pure endpoint
  - role: original_guided_example
  - question: Check a pure endpoint
  - setting: A fictional binary-liquid model gives its excess enthalpy as a symmetric composition curve. The sign of an assigned interaction parameter changes whether the mixing ledger absorbs or releases heat.
  - assumptions:
    - Use exactly the stated case givens: Use the symmetric excess-enthalpy model with n = 2 mol, A = −4 kJ/mol and composition x = 1.
  - inputs:
    - description: Use the symmetric excess-enthalpy model with n = 2 mol, A = −4 kJ/mol and composition x = 1.
  - steps:
    - Item:
      - index: 1
      - expression: x\cdot(1-x)=1(0)=0
      - reason: There is only one component at the endpoint.
    - Item:
      - index: 2
      - expression: H^E=(-4)(2)(0)=0
      - reason: The mixing contribution vanishes regardless of the parameter sign.
  - result:
    - conclusion: Zero excess mixing enthalpy at this pure endpoint.
  - interpretation: Zero excess mixing enthalpy is a statement about the reference contribution, not zero total enthalpy of the substance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Zero excess mixing enthalpy at this pure endpoint.
  - limits: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A hypothetical fixed-temperature, fixed-pressure binary enthalpy model is explicitly assigned.
    - The pure-component endpoints have zero mixing contribution in this reference.
    - For heat interpretation only pressure-volume work is included at constant pressure.

## Glossary

- Item:
  - id: local-solution-thermal-properties-excess-enthalpy
  - title: Excess enthalpy
  - definition: An enthalpy departure from a declared ideal-solution reference at the same state.
  - example: The toy expression gives Hᴱ=1 kJ for A=4 kJ/mol, n=1 mol and x=0.5.
  - symbols:
    []
- Item:
  - id: local-solution-thermal-properties-endothermic-mixing
  - title: Endothermic mixing
  - definition: Mixing with a positive enthalpy change under the specified reference and conditions.
  - example: The positive-A toy model has positive mixing enthalpy between its endpoints.
  - symbols:
    []
- Item:
  - id: local-solution-thermal-properties-exothermic-mixing
  - title: Exothermic mixing
  - definition: Mixing with a negative enthalpy change under the specified reference and conditions.
  - example: The negative-A toy model releases constant-pressure heat under its stated work convention.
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
- Item:
  - target: math:concept:reaction-heat
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:solution-thermal-properties
- renderer id: solution-thermal-properties-visual-model
- renderer version: 1
- model id: solution-thermal-properties-visual-model
- model revision: 1
- expression id: ast:solution-thermal-properties:expression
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
      - case-1: Composition 0.5, interaction parameter 4
      - case-2: Composition 0.25, interaction parameter 4
      - case-3: Composition 0.75, interaction parameter 4
      - case-4: Infer the enthalpy parameter
      - case-5: Check a pure endpoint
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
  - This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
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
  - prompt: How does the composition of a two-liquid mixture affect its enthalpy of mixing?
  - answer: Thermal properties of solutions require information beyond their composition fractions. A declared excess-enthalpy function illustrates how a mixing contribution can be endothermic, exothermic or zero without changing the composition arithmetic.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Composition 0.5, interaction parameter 4
  - mapping: At equal fractions, the product of the two fractions reaches its maximum of one quarter. With this positive coefficient, mixing requires the most heat here at constant pressure with only pressure-volume work.
  - limitations: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - evidence kind: constructed_example
  - example ref: math:example:solution-thermal-properties:case-1
- Item:
  - context: Composition 0.25, interaction parameter 4
  - mapping: At a fraction of one quarter, the predicted enthalpy of mixing is three quarters of its value at equal fractions.
  - limitations: This enthalpy function alone cannot establish Gibbs-energy stability, activity coefficients or actual material temperatures during unregulated mixing.
  - evidence kind: constructed_example
  - example ref: math:example:solution-thermal-properties:case-2

## Source Refs

- source:local-completion:solution-thermal-properties

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:solution-thermal-properties. [Original offline authoring: Solution thermal properties](). Locator: content/planning/local-physical-completion.json · solution-thermal-properties. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
