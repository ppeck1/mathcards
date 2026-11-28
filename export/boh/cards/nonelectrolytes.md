---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:nonelectrolytes", "id": "math:concept:nonelectrolytes", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:nonelectrolytes", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "37deb18051350797b699eb68262478e3d971fbe5bc710610c916bbae71953393"}, "purpose": "What does dissolved particle count predict in a simple nondissociating model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "37deb18051350797b699eb68262478e3d971fbe5bc710610c916bbae71953393", "status": "draft", "title": "Nonelectrolytes", "topics": ["mathematics", "thermodynamics", "nonelectrolytes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Nonelectrolytes

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:nonelectrolytes; revision 0.1.0-draft. Setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed. Expression: $\Pi=icRT,\qquad i=1$. Conditions required for a defined value (a case may test their violation): Dilute ideal solution; nondissociating, nonassociating molecular solute. Equilibrium solvent-permeable, solute-impermeable membrane model. Concentration and gas-constant units are matched explicitly. Scope: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.

## Schema Version

0.1.0

## Id

math:concept:nonelectrolytes

## Slug

nonelectrolytes

## Type

concept

## Title

Nonelectrolytes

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

- nonelectrolytes

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

What does dissolved particle count predict in a simple nondissociating model?

## Meaning

A nonelectrolyte does not form an appreciable population of free ions in the stated solution model. For an ideal dilute nondissociating solute, a van’t Hoff particle factor of one gives an osmotic pressure proportional to amount concentration and absolute temperature.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:dilute-solutions
- depth:
  []

## Definition

- setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
- formal latex: \Pi=icRT,\qquad i=1
- signature:
  - \Pi: osmotic pressure
  - i: ideal particle factor per dissolved formula unit
  - c: amount concentration in mol/L for these examples
  - R: molar gas constant in compatible pressure-volume units
  - T: absolute temperature
- conditions:
  - Dilute ideal solution; nondissociating, nonassociating molecular solute.
  - Equilibrium solvent-permeable, solute-impermeable membrane model.
  - Concentration and gas-constant units are matched explicitly.
- domain notes: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:nonelectrolytes

## Grammar

- pronunciation: Nonelectrolytes
- expression latex: \Pi=icRT,\qquad i=1
- formation rule: A nonelectrolyte does not form an appreciable population of free ions in the stated solution model. For an ideal dilute nondissociating solute, a van’t Hoff particle factor of one gives an osmotic pressure proportional to amount concentration and absolute temperature.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Pi
    - role: osmotic pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: i
    - role: ideal particle factor per dissolved formula unit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: amount concentration in mol/L for these examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R
    - role: molar gas constant in compatible pressure-volume units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: absolute temperature
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:nonelectrolytes:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Pi=icRT,\qquad i=1
      - scope ref: scope:nonelectrolytes
  - scopes:
    - Item:
      - id: scope:nonelectrolytes
      - kind: guidedConcept
      - domain condition: Dilute ideal solution; nondissociating, nonassociating molecular solute. Equilibrium solvent-permeable, solute-impermeable membrane model. Concentration and gas-constant units are matched explicitly.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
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
  - claim: The assigned solute neither dissociates nor associates.
  - status: author-derived guided explanation; review pending
  - conditions: Dilute ideal solution; nondissociating, nonassociating molecular solute. Equilibrium solvent-permeable, solute-impermeable membrane model. Concentration and gas-constant units are matched explicitly.
  - derivation: i=1
- Item:
  - claim: The ideal particle concentration equals the molecular amount concentration.
  - status: author-derived guided explanation; review pending
  - conditions: Dilute ideal solution; nondissociating, nonassociating molecular solute. Equilibrium solvent-permeable, solute-impermeable membrane model. Concentration and gas-constant units are matched explicitly.
  - derivation: ic=c
- Item:
  - claim: Temperature converts concentration into the model pressure difference.
  - status: author-derived guided explanation; review pending
  - conditions: Dilute ideal solution; nondissociating, nonassociating molecular solute. Equilibrium solvent-permeable, solute-impermeable membrane model. Concentration and gas-constant units are matched explicitly.
  - derivation: \Pi=cRT

## Examples

- Item:
  - id: math:example:nonelectrolytes:case-1
  - title: Concentration 0.01 mol/L
  - role: original_guided_example
  - question: Concentration 0.01 mol/L
  - setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical nondissociating ideal-dilute solute: particle factor i=1, c=0.01 mol/L, T=300 K; R=8.314 kPa·L/(mol·K).
  - inputs:
    - description: Hypothetical nondissociating ideal-dilute solute: particle factor i=1, c=0.01 mol/L, T=300 K; R=8.314 kPa·L/(mol·K).
  - steps:
    - Item:
      - index: 1
      - expression: ic=1(0.01)=0.01
      - reason: Nondissociation leaves one model solute particle per formula unit.
    - Item:
      - index: 2
      - expression: \Pi=1(0.01)(8.314)(300)=24.942
      - reason: Multiply particle concentration by RT using units that give kPa.
  - result:
    - conclusion: Ideal-model osmotic pressure 24.942 kPa.
  - interpretation: This is a fictional equilibrium model with a solvent-permeable membrane, not a prediction for a named biological or industrial fluid.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal-model osmotic pressure 24.942 kPa.
  - limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Dilute ideal solution; nondissociating, nonassociating molecular solute.
    - Equilibrium solvent-permeable, solute-impermeable membrane model.
    - Concentration and gas-constant units are matched explicitly.
- Item:
  - id: math:example:nonelectrolytes:case-2
  - title: Concentration 0.02 mol/L
  - role: original_guided_example
  - question: Concentration 0.02 mol/L
  - setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical nondissociating ideal-dilute solute: particle factor i=1, c=0.02 mol/L, T=300 K; R=8.314 kPa·L/(mol·K).
  - inputs:
    - description: Hypothetical nondissociating ideal-dilute solute: particle factor i=1, c=0.02 mol/L, T=300 K; R=8.314 kPa·L/(mol·K).
  - steps:
    - Item:
      - index: 1
      - expression: ic=1(0.02)=0.02
      - reason: Nondissociation leaves one model solute particle per formula unit.
    - Item:
      - index: 2
      - expression: \Pi=1(0.02)(8.314)(300)=49.884
      - reason: Multiply particle concentration by RT using units that give kPa.
  - result:
    - conclusion: Ideal-model osmotic pressure 49.884 kPa.
  - interpretation: This is a fictional equilibrium model with a solvent-permeable membrane, not a prediction for a named biological or industrial fluid.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal-model osmotic pressure 49.884 kPa.
  - limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Dilute ideal solution; nondissociating, nonassociating molecular solute.
    - Equilibrium solvent-permeable, solute-impermeable membrane model.
    - Concentration and gas-constant units are matched explicitly.
- Item:
  - id: math:example:nonelectrolytes:case-3
  - title: Concentration 0.03 mol/L
  - role: original_guided_example
  - question: Concentration 0.03 mol/L
  - setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical nondissociating ideal-dilute solute: particle factor i=1, c=0.03 mol/L, T=300 K; R=8.314 kPa·L/(mol·K).
  - inputs:
    - description: Hypothetical nondissociating ideal-dilute solute: particle factor i=1, c=0.03 mol/L, T=300 K; R=8.314 kPa·L/(mol·K).
  - steps:
    - Item:
      - index: 1
      - expression: ic=1(0.03)=0.03
      - reason: Nondissociation leaves one model solute particle per formula unit.
    - Item:
      - index: 2
      - expression: \Pi=1(0.03)(8.314)(300)=74.826
      - reason: Multiply particle concentration by RT using units that give kPa.
  - result:
    - conclusion: Ideal-model osmotic pressure 74.826 kPa.
  - interpretation: This is a fictional equilibrium model with a solvent-permeable membrane, not a prediction for a named biological or industrial fluid.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal-model osmotic pressure 74.826 kPa.
  - limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Dilute ideal solution; nondissociating, nonassociating molecular solute.
    - Equilibrium solvent-permeable, solute-impermeable membrane model.
    - Concentration and gas-constant units are matched explicitly.
- Item:
  - id: math:example:nonelectrolytes:case-4
  - title: Infer a dilute concentration
  - role: original_guided_example
  - question: Infer a dilute concentration
  - setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical ideal nondissociating solute at T=300 K has supplied Π=49.884 kPa; R=8.314 kPa·L/(mol·K), i=1.
  - inputs:
    - description: Hypothetical ideal nondissociating solute at T=300 K has supplied Π=49.884 kPa; R=8.314 kPa·L/(mol·K), i=1.
  - steps:
    - Item:
      - index: 1
      - expression: c=\Pi/(RT)
      - reason: Invert the i=1 osmotic relation.
    - Item:
      - index: 2
      - expression: c=49.884/(8.314\cdot300)=0.02
      - reason: Use compatible pressure-volume units.
  - result:
    - conclusion: Ideal-model concentration 0.02 mol/L.
  - interpretation: This inverse calculation depends on nondissociation and ideal dilution, not merely the measured pressure value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal-model concentration 0.02 mol/L.
  - limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Dilute ideal solution; nondissociating, nonassociating molecular solute.
    - Equilibrium solvent-permeable, solute-impermeable membrane model.
    - Concentration and gas-constant units are matched explicitly.
- Item:
  - id: math:example:nonelectrolytes:case-5
  - title: Dissociation changes the model
  - role: original_guided_example
  - question: Dissociation changes the model
  - setting: A hypothetical membrane cell compares several dilute concentrations of a fictional molecular solute while temperature remains fixed.
  - assumptions:
    - Use exactly the stated case givens: Compare assigned i=1 and ideal complete-dissociation i=2 states at c=0.01 mol/L and T=300 K.
  - inputs:
    - description: Compare assigned i=1 and ideal complete-dissociation i=2 states at c=0.01 mol/L and T=300 K.
  - steps:
    - Item:
      - index: 1
      - expression: \Pi_{i=1}=0.01(8.314)(300)=24.942
      - reason: Calculate the nondissociating model result in kPa.
    - Item:
      - index: 2
      - expression: \Pi_{i=2}=2(24.942)=49.884
      - reason: Double the ideal particle count while holding formula-unit concentration fixed.
  - result:
    - conclusion: The dissociating model gives twice the ideal osmotic pressure.
  - interpretation: The second state is outside the nonelectrolyte premise. A real electrolyte still requires suitable dissociation and nonideality information.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The dissociating model gives twice the ideal osmotic pressure.
  - limits: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Dilute ideal solution; nondissociating, nonassociating molecular solute.
    - Equilibrium solvent-permeable, solute-impermeable membrane model.
    - Concentration and gas-constant units are matched explicitly.

## Glossary

- Item:
  - id: local-nonelectrolytes-nonelectrolyte-model
  - title: Nonelectrolyte model
  - definition: A solution description in which the solute does not appreciably produce free ions.
  - example: The toy solute remains one molecule per dissolved formula unit.
  - symbols:
    []
- Item:
  - id: local-nonelectrolytes-osmotic-pressure
  - title: Osmotic pressure
  - definition: The pressure difference needed to oppose solvent transfer through an ideal selective membrane at equilibrium.
  - example: The ideal model gives Π=cRT for a nondissociating dilute solute.
  - symbols:
    []
- Item:
  - id: local-nonelectrolytes-particle-factor
  - title: Particle factor
  - definition: A factor comparing dissolved particle count with dissolved formula-unit count in a specified model.
  - example: The assigned nondissociating model uses i=1.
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
  - target: math:concept:dilute-solutions
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:nonelectrolytes
- renderer id: nonelectrolytes-visual-model
- renderer version: 1
- model id: nonelectrolytes-visual-model
- model revision: 1
- expression id: ast:nonelectrolytes:expression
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
      - case-1: Concentration 0.01 mol/L
      - case-2: Concentration 0.02 mol/L
      - case-3: Concentration 0.03 mol/L
      - case-4: Infer a dilute concentration
      - case-5: Dissociation changes the model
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
  - Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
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
  - prompt: What does dissolved particle count predict in a simple nondissociating model?
  - answer: A nonelectrolyte does not form an appreciable population of free ions in the stated solution model. For an ideal dilute nondissociating solute, a van’t Hoff particle factor of one gives an osmotic pressure proportional to amount concentration and absolute temperature.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Concentration 0.01 mol/L
  - mapping: This is a fictional equilibrium model with a solvent-permeable membrane, not a prediction for a named biological or industrial fluid.
  - limitations: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - evidence kind: constructed_example
  - example ref: math:example:nonelectrolytes:case-1
- Item:
  - context: Concentration 0.02 mol/L
  - mapping: This is a fictional equilibrium model with a solvent-permeable membrane, not a prediction for a named biological or industrial fluid.
  - limitations: Real solutes may associate, dissociate or show nonideal osmotic behavior. This introductory equilibrium arithmetic is not a membrane-design or health recommendation.
  - evidence kind: constructed_example
  - example ref: math:example:nonelectrolytes:case-2

## Source Refs

- source:local-completion:nonelectrolytes

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:nonelectrolytes. [Original offline authoring: Nonelectrolytes](). Locator: content/planning/local-physical-completion.json · nonelectrolytes. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
