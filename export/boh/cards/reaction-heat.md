---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:reaction-heat", "id": "math:concept:reaction-heat", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:reaction-heat", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "46ad07ae25ece9d89a1f18d036a6e36e5bc2f4d07eac1015b7af7baa30b0ecb7"}, "purpose": "Why can a heat change be assembled from intermediate steps?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "46ad07ae25ece9d89a1f18d036a6e36e5bc2f4d07eac1015b7af7baa30b0ecb7", "status": "draft", "title": "Reaction heat", "topics": ["mathematics", "thermodynamics", "reaction heat"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Reaction heat

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:reaction-heat; revision 0.1.0-draft. Setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form. Expression: $\Delta H_m=H_{m,\mathrm{final}}-H_{m,\mathrm{initial}},\qquad q_p=n\Delta H_m$. Conditions required for a defined value (a case may test their violation): All listed states share the same specified temperature, pressure and chemical composition. Only pressure-volume work is present for qₚ=ΔH. Numbers are hypothetical state values, not material data. Scope: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.

## Schema Version

0.1.0

## Id

math:concept:reaction-heat

## Slug

reaction-heat

## Type

concept

## Title

Reaction heat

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

- reaction heat

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can a heat change be assembled from intermediate steps?

## Meaning

Enthalpy is a state function. For a specified balanced transformation at a common temperature and pressure, its change depends on initial and final states; adding hypothetical intermediate state changes gives the same total. Constant-pressure heat equals the enthalpy change only under the stated work conditions.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form.
- formal latex: \Delta H_m=H_{m,\mathrm{final}}-H_{m,\mathrm{initial}},\qquad q_p=n\Delta H_m
- signature:
  - \Delta H m: molar enthalpy change
  - H m: molar enthalpy
  - q p: heat transferred into the system at constant pressure
  - n: converted amount in moles
- conditions:
  - All listed states share the same specified temperature, pressure and chemical composition.
  - Only pressure-volume work is present for qₚ=ΔH.
  - Numbers are hypothetical state values, not material data.
- domain notes: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:reaction-heat

## Grammar

- pronunciation: Reaction heat
- expression latex: \Delta H_m=H_{m,\mathrm{final}}-H_{m,\mathrm{initial}},\qquad q_p=n\Delta H_m
- formation rule: Enthalpy is a state function. For a specified balanced transformation at a common temperature and pressure, its change depends on initial and final states; adding hypothetical intermediate state changes gives the same total. Constant-pressure heat equals the enthalpy change only under the stated work conditions.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta H_m
    - role: molar enthalpy change
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H_m
    - role: molar enthalpy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: q_p
    - role: heat transferred into the system at constant pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: converted amount in moles
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:reaction-heat:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta H_m=H_{m,\mathrm{final}}-H_{m,\mathrm{initial}},\qquad q_p=n\Delta H_m
      - scope ref: scope:reaction-heat
  - scopes:
    - Item:
      - id: scope:reaction-heat
      - kind: guidedConcept
      - domain condition: All listed states share the same specified temperature, pressure and chemical composition. Only pressure-volume work is present for qₚ=ΔH. Numbers are hypothetical state values, not material data.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.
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
  - claim: Initial and final enthalpies use one common reference.
  - status: author-derived guided explanation; review pending
  - conditions: All listed states share the same specified temperature, pressure and chemical composition. Only pressure-volume work is present for qₚ=ΔH. Numbers are hypothetical state values, not material data.
  - derivation: H_{m,\mathrm{initial}},\ H_{m,\mathrm{final}}
- Item:
  - claim: Intermediate state contributions cancel when paths are added.
  - status: author-derived guided explanation; review pending
  - conditions: All listed states share the same specified temperature, pressure and chemical composition. Only pressure-volume work is present for qₚ=ΔH. Numbers are hypothetical state values, not material data.
  - derivation: (H_B-H_A)+(H_C-H_B)=H_C-H_A
- Item:
  - claim: Multiply the molar state change by the amount converted.
  - status: author-derived guided explanation; review pending
  - conditions: All listed states share the same specified temperature, pressure and chemical composition. Only pressure-volume work is present for qₚ=ΔH. Numbers are hypothetical state values, not material data.
  - derivation: q_p=n\Delta H_m

## Examples

- Item:
  - id: math:example:reaction-heat:case-1
  - title: A to B
  - role: original_guided_example
  - question: A to B
  - setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at 0 and ends at -20 kJ/mol, amount 1 mol.
  - inputs:
    - description: Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at 0 and ends at -20 kJ/mol, amount 1 mol.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta H_m=-20-(0)=-20
      - reason: Subtract initial molar enthalpy from final molar enthalpy.
    - Item:
      - index: 2
      - expression: q_p=1(-20)=-20
      - reason: At constant pressure with only pressure-volume work, scale the enthalpy change by the molar amount.
  - result:
    - conclusion: Heat into the system -20 kJ.
  - interpretation: Negative heat means this idealized conversion releases heat to the surroundings.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Heat into the system -20 kJ.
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
- Item:
  - id: math:example:reaction-heat:case-2
  - title: B to C
  - role: original_guided_example
  - question: B to C
  - setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at -20 and ends at -50 kJ/mol, amount 1 mol.
  - inputs:
    - description: Hypothetical same-composition forms A, B, C have molar enthalpies 0, −20, −50 kJ/mol at the same declared temperature and pressure; this path starts at -20 and ends at -50 kJ/mol, amount 1 mol.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta H_m=-50-(-20)=-30
      - reason: Subtract initial molar enthalpy from final molar enthalpy.
    - Item:
      - index: 2
      - expression: q_p=1(-30)=-30
      - reason: At constant pressure with only pressure-volume work, scale the enthalpy change by the molar amount.
  - result:
    - conclusion: Heat into the system -30 kJ.
  - interpretation: Negative heat means this idealized conversion releases heat to the surroundings.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Heat into the system -30 kJ.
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
- Item:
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
- Item:
  - id: math:example:reaction-heat:case-4
  - title: Add a two-step path
  - role: original_guided_example
  - question: Add a two-step path
  - setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form.
  - assumptions:
    - Use exactly the stated case givens: Same-composition hypothetical forms have Hₘ,A=0, Hₘ,B=−20 and Hₘ,C=−50 kJ/mol at common T and p.
  - inputs:
    - description: Same-composition hypothetical forms have Hₘ,A=0, Hₘ,B=−20 and Hₘ,C=−50 kJ/mol at common T and p.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta H_{A\to B}=-20,\quad\Delta H_{B\to C}=-50-(-20)=-30
      - reason: Subtract adjacent state values.
    - Item:
      - index: 2
      - expression: \Delta H_{A\to C}=-20+(-30)=-50
      - reason: Add the steps; the intermediate B reference cancels.
  - result:
    - conclusion: Direct and two-step molar changes both equal −50 kJ/mol.
  - interpretation: State-function addition compares the same endpoints; it does not assert identical rates or intermediate mechanisms.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Direct and two-step molar changes both equal −50 kJ/mol.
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
- Item:
  - id: math:example:reaction-heat:case-5
  - title: Infer a conversion amount
  - role: original_guided_example
  - question: Infer a conversion amount
  - setting: Three hypothetical forms of the same chemical composition occupy a state ledger. The reader compares a direct conversion with a route through the intermediate form.
  - assumptions:
    - Use exactly the stated case givens: A hypothetical A→C conversion has ΔHₘ=−50 kJ/mol; its constant-pressure heat ledger records qₚ=−125 kJ with only pressure-volume work.
  - inputs:
    - description: A hypothetical A→C conversion has ΔHₘ=−50 kJ/mol; its constant-pressure heat ledger records qₚ=−125 kJ with only pressure-volume work.
  - steps:
    - Item:
      - index: 1
      - expression: n=q_p/\Delta H_m
      - reason: Invert the heat-to-amount relation using consistent signs.
    - Item:
      - index: 2
      - expression: n=(-125)/(-50)=2.5
      - reason: The two negative energy changes produce a positive mole amount.
  - result:
    - conclusion: Converted amount 2.5 mol in the stated ledger.
  - interpretation: Heat can identify an amount only if the assigned state change and work convention actually apply.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Converted amount 2.5 mol in the stated ledger.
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

## Glossary

- Item:
  - id: local-reaction-heat-molar-enthalpy
  - title: Molar enthalpy
  - definition: Enthalpy per mole at a specified thermodynamic state.
  - example: A hypothetical form has Hₘ=−20 kJ/mol relative to a common reference.
  - symbols:
    []
- Item:
  - id: local-reaction-heat-hess-addition
  - title: Hess addition
  - definition: Addition of enthalpy changes for steps whose intermediate states cancel.
  - example: A→B at −20 and B→C at −30 kJ/mol sum to −50 kJ/mol.
  - symbols:
    []
- Item:
  - id: local-reaction-heat-heat-sign
  - title: Heat sign convention
  - definition: Heat is positive when transferred into the chosen system.
  - example: A value −50 kJ means 50 kJ leaves the system.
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

[]

## Interactive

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

## Prompts

- Item:
  - prompt: Why can a heat change be assembled from intermediate steps?
  - answer: Enthalpy is a state function. For a specified balanced transformation at a common temperature and pressure, its change depends on initial and final states; adding hypothetical intermediate state changes gives the same total. Constant-pressure heat equals the enthalpy change only under the stated work conditions.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A to B
  - mapping: Negative heat means this idealized conversion releases heat to the surroundings.
  - limitations: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.
  - evidence kind: constructed_example
  - example ref: math:example:reaction-heat:case-1
- Item:
  - context: B to C
  - mapping: Negative heat means this idealized conversion releases heat to the surroundings.
  - limitations: No reaction rate, ignition condition or experimental procedure follows from an enthalpy ledger. Actual reaction equations, phases and state conditions must be specified.
  - evidence kind: constructed_example
  - example ref: math:example:reaction-heat:case-2

## Source Refs

- source:local-completion:reaction-heat

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:reaction-heat. [Original offline authoring: Reaction heat](). Locator: content/planning/local-physical-completion.json · reaction-heat. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
