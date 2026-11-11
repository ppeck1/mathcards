---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:external-fields", "id": "math:concept:external-fields", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:external-fields", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "01d285ae61c6bbf17781ffcde03cdce19de6153e0d641df1b5468c2375536ed7"}, "purpose": "How does an external potential enter a chemical equilibrium condition?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "01d285ae61c6bbf17781ffcde03cdce19de6153e0d641df1b5468c2375536ed7", "status": "draft", "title": "External fields", "topics": ["mathematics", "thermodynamics", "external fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# External fields

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:external-fields; revision 0.1.0-draft. Setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance. Expression: $\mu(z)+Mgz=\text{constant}$. Conditions required for a defined value (a case may test their violation): Neutral species in a uniform gravitational field and equilibrium at common temperature. M is in kg/mol, so Mgz has molar-energy units. Electrostatic and magnetic contributions are absent in this example. Scope: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.

## Schema Version

0.1.0

## Id

math:concept:external-fields

## Slug

external-fields

## Type

concept

## Title

External fields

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

- external fields

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does an external potential enter a chemical equilibrium condition?

## Meaning

Equilibrium in an external field concerns a total potential that includes both chemical and field contributions. For a neutral species in uniform gravity, the chemical potential plus molar gravitational potential is spatially constant in equilibrium.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:chemical-potential
- depth:
  []

## Definition

- setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance.
- formal latex: \mu(z)+Mgz=\text{constant}
- signature:
  - \mu(z): chemical potential at height z
  - M: molar mass
  - g: assigned gravitational acceleration
  - z: height relative to a declared reference
- conditions:
  - Neutral species in a uniform gravitational field and equilibrium at common temperature.
  - M is in kg/mol, so Mgz has molar-energy units.
  - Electrostatic and magnetic contributions are absent in this example.
- domain notes: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:external-fields

## Grammar

- pronunciation: External fields
- expression latex: \mu(z)+Mgz=\text{constant}
- formation rule: Equilibrium in an external field concerns a total potential that includes both chemical and field contributions. For a neutral species in uniform gravity, the chemical potential plus molar gravitational potential is spatially constant in equilibrium.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mu(z)
    - role: chemical potential at height z
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: M
    - role: molar mass
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: g
    - role: assigned gravitational acceleration
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z
    - role: height relative to a declared reference
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:external-fields:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mu(z)+Mgz=\text{constant}
      - scope ref: scope:external-fields
  - scopes:
    - Item:
      - id: scope:external-fields
      - kind: guidedConcept
      - domain condition: Neutral species in a uniform gravitational field and equilibrium at common temperature. M is in kg/mol, so Mgz has molar-energy units. Electrostatic and magnetic contributions are absent in this example.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.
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
  - claim: Height contributes gravitational energy per mole.
  - status: author-derived guided explanation; review pending
  - conditions: Neutral species in a uniform gravitational field and equilibrium at common temperature. M is in kg/mol, so Mgz has molar-energy units. Electrostatic and magnetic contributions are absent in this example.
  - derivation: \Phi_m(z)=Mgz
- Item:
  - claim: The total potential includes the field contribution.
  - status: author-derived guided explanation; review pending
  - conditions: Neutral species in a uniform gravitational field and equilibrium at common temperature. M is in kg/mol, so Mgz has molar-energy units. Electrostatic and magnetic contributions are absent in this example.
  - derivation: \mu(z)+\Phi_m(z)
- Item:
  - claim: The total potential is the same at all compared heights.
  - status: author-derived guided explanation; review pending
  - conditions: Neutral species in a uniform gravitational field and equilibrium at common temperature. M is in kg/mol, so Mgz has molar-energy units. Electrostatic and magnetic contributions are absent in this example.
  - derivation: \mu(z)-\mu(0)=-Mgz

## Examples

- Item:
  - id: math:example:external-fields:case-1
  - title: Height 0 m
  - role: original_guided_example
  - question: Height 0 m
  - setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance.
  - assumptions:
    - Use exactly the stated case givens: Neutral species at equilibrium in an assigned uniform field: molar mass M=0.02 kg/mol, g=10 m/s², height z=0 m above the reference.
  - inputs:
    - description: Neutral species at equilibrium in an assigned uniform field: molar mass M=0.02 kg/mol, g=10 m/s², height z=0 m above the reference.
  - steps:
    - Item:
      - index: 1
      - expression: Mgz=0.02(10)(0)=0
      - reason: Compute gravitational potential energy per mole in J/mol.
    - Item:
      - index: 2
      - expression: \mu(z)-\mu(0)=-Mgz=-0
      - reason: Require total molar chemical-plus-gravitational potential to remain constant.
  - result:
    - conclusion: Chemical-potential shift -0 J/mol.
  - interpretation: Chemical potential decreases with height in this equilibrium balance so it offsets the increasing gravitational contribution. The formula uses molar mass, not single-particle mass.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift -0 J/mol.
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
- Item:
  - id: math:example:external-fields:case-2
  - title: Height 5 m
  - role: original_guided_example
  - question: Height 5 m
  - setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance.
  - assumptions:
    - Use exactly the stated case givens: Neutral species at equilibrium in an assigned uniform field: molar mass M=0.02 kg/mol, g=10 m/s², height z=5 m above the reference.
  - inputs:
    - description: Neutral species at equilibrium in an assigned uniform field: molar mass M=0.02 kg/mol, g=10 m/s², height z=5 m above the reference.
  - steps:
    - Item:
      - index: 1
      - expression: Mgz=0.02(10)(5)=1
      - reason: Compute gravitational potential energy per mole in J/mol.
    - Item:
      - index: 2
      - expression: \mu(z)-\mu(0)=-Mgz=-1
      - reason: Require total molar chemical-plus-gravitational potential to remain constant.
  - result:
    - conclusion: Chemical-potential shift -1 J/mol.
  - interpretation: Chemical potential decreases with height in this equilibrium balance so it offsets the increasing gravitational contribution. The formula uses molar mass, not single-particle mass.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift -1 J/mol.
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
- Item:
  - id: math:example:external-fields:case-3
  - title: Height 10 m
  - role: original_guided_example
  - question: Height 10 m
  - setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance.
  - assumptions:
    - Use exactly the stated case givens: Neutral species at equilibrium in an assigned uniform field: molar mass M=0.02 kg/mol, g=10 m/s², height z=10 m above the reference.
  - inputs:
    - description: Neutral species at equilibrium in an assigned uniform field: molar mass M=0.02 kg/mol, g=10 m/s², height z=10 m above the reference.
  - steps:
    - Item:
      - index: 1
      - expression: Mgz=0.02(10)(10)=2
      - reason: Compute gravitational potential energy per mole in J/mol.
    - Item:
      - index: 2
      - expression: \mu(z)-\mu(0)=-Mgz=-2
      - reason: Require total molar chemical-plus-gravitational potential to remain constant.
  - result:
    - conclusion: Chemical-potential shift -2 J/mol.
  - interpretation: Chemical potential decreases with height in this equilibrium balance so it offsets the increasing gravitational contribution. The formula uses molar mass, not single-particle mass.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift -2 J/mol.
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
- Item:
  - id: math:example:external-fields:case-4
  - title: Recover a height difference
  - role: original_guided_example
  - question: Recover a height difference
  - setting: A hypothetical vertical equilibrium column tracks a neutral species. Its molar mass and the assigned gravity field let height feed into the total-potential balance.
  - assumptions:
    - Use exactly the stated case givens: Neutral equilibrium model gives μ₂−μ₁=−3 J/mol, with M=0.02 kg/mol and assigned g=10 m/s².
  - inputs:
    - description: Neutral equilibrium model gives μ₂−μ₁=−3 J/mol, with M=0.02 kg/mol and assigned g=10 m/s².
  - steps:
    - Item:
      - index: 1
      - expression: \Delta z=-(\mu_2-\mu_1)/(Mg)
      - reason: Invert the total-potential balance.
    - Item:
      - index: 2
      - expression: \Delta z=3/(0.02\cdot10)=15
      - reason: Molar-energy and molar-mass units yield meters.
  - result:
    - conclusion: Second location is 15 m higher in this model.
  - interpretation: The inference assumes equilibrium and the same neutral species; a chemical-potential difference alone does not determine height without a field model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Second location is 15 m higher in this model.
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
- Item:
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

## Glossary

- Item:
  - id: local-external-fields-field-contribution
  - title: Field potential contribution
  - definition: The energy assigned to a species by its location in a declared external field.
  - example: Uniform gravity contributes Mgz per mole.
  - symbols:
    []
- Item:
  - id: local-external-fields-total-potential-balance
  - title: Total-potential balance
  - definition: An equilibrium condition combining chemical and external-field contributions.
  - example: μ(z)+Mgz remains constant in this neutral-column model.
  - symbols:
    []
- Item:
  - id: local-external-fields-molar-mass
  - title: Molar mass
  - definition: Mass per mole of a chemical species.
  - example: M=0.02 kg/mol converts gravitational energy into J/mol.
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
  - target: math:concept:chemical-potential
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How does an external potential enter a chemical equilibrium condition?
  - answer: Equilibrium in an external field concerns a total potential that includes both chemical and field contributions. For a neutral species in uniform gravity, the chemical potential plus molar gravitational potential is spatially constant in equilibrium.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Height 0 m
  - mapping: Chemical potential decreases with height in this equilibrium balance so it offsets the increasing gravitational contribution. The formula uses molar mass, not single-particle mass.
  - limitations: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.
  - evidence kind: constructed_example
  - example ref: math:example:external-fields:case-1
- Item:
  - context: Height 5 m
  - mapping: Chemical potential decreases with height in this equilibrium balance so it offsets the increasing gravitational contribution. The formula uses molar mass, not single-particle mass.
  - limitations: This balance is not a full atmosphere model. Charged species require electrochemical contributions, and actual profiles require an equation of state.
  - evidence kind: constructed_example
  - example ref: math:example:external-fields:case-2

## Source Refs

- source:local-completion:external-fields

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:external-fields. [Original offline authoring: External fields](). Locator: content/planning/local-physical-completion.json · external-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
