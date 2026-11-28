---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:galvanic-cells", "id": "math:concept:galvanic-cells", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:galvanic-cells", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6a19f49f53531593d240969e28b37c08040c64fad26643c4f626aa0eb2b70dae"}, "purpose": "How do two relative electrode potentials become one reaction free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6a19f49f53531593d240969e28b37c08040c64fad26643c4f626aa0eb2b70dae", "status": "draft", "title": "Galvanic cells", "topics": ["mathematics", "thermodynamics", "galvanic cells"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Galvanic cells

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:galvanic-cells; revision 0.1.0-draft. Setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable. Expression: $E_{\mathrm{cell}}=E_{\mathrm{c,red}}-E_{\mathrm{a,red}},\qquad \Delta_rG=-nFE_{\mathrm{cell}}$. Conditions required for a defined value (a case may test their violation): Both half-reaction potentials use the same reference and compatible state conditions. The complete reaction is balanced with n electrons transferred. Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell. Scope: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.

## Schema Version

0.1.0

## Id

math:concept:galvanic-cells

## Slug

galvanic-cells

## Type

concept

## Title

Galvanic cells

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

- galvanic cells

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How do two relative electrode potentials become one reaction free energy?

## Meaning

A reversible cell potential is the difference between the reduction potentials associated with the two proposed electrode roles. A positive potential corresponds to negative Gibbs-energy change for that complete reaction as written; reversing the reaction reverses both signs.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:electrode-potentials
- depth:
  []

## Definition

- setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
- formal latex: E_{\mathrm{cell}}=E_{\mathrm{c,red}}-E_{\mathrm{a,red}},\qquad \Delta_rG=-nFE_{\mathrm{cell}}
- signature:
  - E {\mathrm{cell}}: reversible potential for the proposed complete reaction
  - E {\mathrm{c,red}}: reduction potential at the proposed cathodic role
  - E {\mathrm{a,red}}: reduction potential for the reaction reversed at the proposed anodic role
  - n: balanced electrons transferred per reaction
  - F: Faraday constant
  - \Delta rG: Gibbs-energy change per mole of complete reaction
- conditions:
  - Both half-reaction potentials use the same reference and compatible state conditions.
  - The complete reaction is balanced with n electrons transferred.
  - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
- domain notes: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:galvanic-cells

## Grammar

- pronunciation: Galvanic cells
- expression latex: E_{\mathrm{cell}}=E_{\mathrm{c,red}}-E_{\mathrm{a,red}},\qquad \Delta_rG=-nFE_{\mathrm{cell}}
- formation rule: A reversible cell potential is the difference between the reduction potentials associated with the two proposed electrode roles. A positive potential corresponds to negative Gibbs-energy change for that complete reaction as written; reversing the reaction reverses both signs.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: E_{\mathrm{cell}}
    - role: reversible potential for the proposed complete reaction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E_{\mathrm{c,red}}
    - role: reduction potential at the proposed cathodic role
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E_{\mathrm{a,red}}
    - role: reduction potential for the reaction reversed at the proposed anodic role
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: balanced electrons transferred per reaction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: Faraday constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta_rG
    - role: Gibbs-energy change per mole of complete reaction
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:galvanic-cells:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: E_{\mathrm{cell}}=E_{\mathrm{c,red}}-E_{\mathrm{a,red}},\qquad \Delta_rG=-nFE_{\mathrm{cell}}
      - scope ref: scope:galvanic-cells
  - scopes:
    - Item:
      - id: scope:galvanic-cells
      - kind: guidedConcept
      - domain condition: Both half-reaction potentials use the same reference and compatible state conditions. The complete reaction is balanced with n electrons transferred. Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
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
  - claim: One half-reaction is reduced and the other is reversed.
  - status: author-derived guided explanation; review pending
  - conditions: Both half-reaction potentials use the same reference and compatible state conditions. The complete reaction is balanced with n electrons transferred. Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
  - derivation: E_{\mathrm{c,red}},\ E_{\mathrm{a,red}}
- Item:
  - claim: A shared reference cancels in the potential difference.
  - status: author-derived guided explanation; review pending
  - conditions: Both half-reaction potentials use the same reference and compatible state conditions. The complete reaction is balanced with n electrons transferred. Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
  - derivation: E_{\mathrm{cell}}=E_{\mathrm{c,red}}-E_{\mathrm{a,red}}
- Item:
  - claim: Positive reversible cell potential means negative reaction free energy.
  - status: author-derived guided explanation; review pending
  - conditions: Both half-reaction potentials use the same reference and compatible state conditions. The complete reaction is balanced with n electrons transferred. Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
  - derivation: \Delta_rG=-nFE_{\mathrm{cell}}

## Examples

- Item:
  - id: math:example:galvanic-cells:case-1
  - title: Proposed reduction potentials 0.5 and 0.1 V
  - role: original_guided_example
  - question: Proposed reduction potentials 0.5 and 0.1 V
  - setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
  - assumptions:
    - Use exactly the stated case givens: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.5 V, opposing reduction Ea=0.1 V; n=1, rounded F=96.5 kC/mol.
  - inputs:
    - description: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.5 V, opposing reduction Ea=0.1 V; n=1, rounded F=96.5 kC/mol.
  - steps:
    - Item:
      - index: 1
      - expression: E_{\mathrm{cell}}=0.5-(0.1)=0.4
      - reason: Subtract the opposing reduction potential; the opposing reaction runs in reverse in the proposed cell orientation.
    - Item:
      - index: 2
      - expression: \Delta_rG=-(1)(96.5)(0.4)=-38.6
      - reason: Convert volts times kilocoulombs per mole into kJ/mol of reaction as written.
  - result:
    - conclusion: Proposed Ecell=0.4 V; ΔrG=-38.6 kJ/mol.
  - interpretation: This orientation is thermodynamically galvanic in the reversible model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Proposed Ecell=0.4 V; ΔrG=-38.6 kJ/mol.
  - limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both half-reaction potentials use the same reference and compatible state conditions.
    - The complete reaction is balanced with n electrons transferred.
    - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
- Item:
  - id: math:example:galvanic-cells:case-2
  - title: Proposed reduction potentials 0.2 and 0.4 V
  - role: original_guided_example
  - question: Proposed reduction potentials 0.2 and 0.4 V
  - setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
  - assumptions:
    - Use exactly the stated case givens: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.2 V, opposing reduction Ea=0.4 V; n=1, rounded F=96.5 kC/mol.
  - inputs:
    - description: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.2 V, opposing reduction Ea=0.4 V; n=1, rounded F=96.5 kC/mol.
  - steps:
    - Item:
      - index: 1
      - expression: E_{\mathrm{cell}}=0.2-(0.4)=-0.2
      - reason: Subtract the opposing reduction potential; the opposing reaction runs in reverse in the proposed cell orientation.
    - Item:
      - index: 2
      - expression: \Delta_rG=-(1)(96.5)(-0.2)=19.3
      - reason: Convert volts times kilocoulombs per mole into kJ/mol of reaction as written.
  - result:
    - conclusion: Proposed Ecell=-0.2 V; ΔrG=19.3 kJ/mol.
  - interpretation: This proposed orientation is not galvanically favorable; the reverse orientation would have positive voltage.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Proposed Ecell=-0.2 V; ΔrG=19.3 kJ/mol.
  - limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both half-reaction potentials use the same reference and compatible state conditions.
    - The complete reaction is balanced with n electrons transferred.
    - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
- Item:
  - id: math:example:galvanic-cells:case-3
  - title: Proposed reduction potentials 0.3 and 0.3 V
  - role: original_guided_example
  - question: Proposed reduction potentials 0.3 and 0.3 V
  - setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
  - assumptions:
    - Use exactly the stated case givens: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.3 V, opposing reduction Ea=0.3 V; n=1, rounded F=96.5 kC/mol.
  - inputs:
    - description: Both assigned values use the same reduction-potential reference: proposed cathodic reduction Ec=0.3 V, opposing reduction Ea=0.3 V; n=1, rounded F=96.5 kC/mol.
  - steps:
    - Item:
      - index: 1
      - expression: E_{\mathrm{cell}}=0.3-(0.3)=0
      - reason: Subtract the opposing reduction potential; the opposing reaction runs in reverse in the proposed cell orientation.
    - Item:
      - index: 2
      - expression: \Delta_rG=-(1)(96.5)(0)=-0
      - reason: Convert volts times kilocoulombs per mole into kJ/mol of reaction as written.
  - result:
    - conclusion: Proposed Ecell=0 V; ΔrG=-0 kJ/mol.
  - interpretation: This idealized proposed orientation has zero reaction driving force.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Proposed Ecell=0 V; ΔrG=-0 kJ/mol.
  - limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both half-reaction potentials use the same reference and compatible state conditions.
    - The complete reaction is balanced with n electrons transferred.
    - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
- Item:
  - id: math:example:galvanic-cells:case-4
  - title: Reverse the proposed reaction
  - role: original_guided_example
  - question: Reverse the proposed reaction
  - setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
  - assumptions:
    - Use exactly the stated case givens: One-electron complete reaction has assigned reversible E=0.4 V, with rounded F=96.5 kC/mol.
  - inputs:
    - description: One-electron complete reaction has assigned reversible E=0.4 V, with rounded F=96.5 kC/mol.
  - steps:
    - Item:
      - index: 1
      - expression: E_{\mathrm{reverse}}=-0.4
      - reason: Reversing the complete reaction reverses the reversible voltage.
    - Item:
      - index: 2
      - expression: \Delta_rG_{\mathrm{reverse}}=-(1)(96.5)(-0.4)=38.6
      - reason: Apply the same positive electron-count convention to the reversed reaction.
  - result:
    - conclusion: Reversed proposed reaction has ΔrG=+38.6 kJ/mol.
  - interpretation: The reverse orientation is not galvanically favorable at this supplied state; this sign is not a prediction under electrical forcing.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reversed proposed reaction has ΔrG=+38.6 kJ/mol.
  - limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both half-reaction potentials use the same reference and compatible state conditions.
    - The complete reaction is balanced with n electrons transferred.
    - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.
- Item:
  - id: math:example:galvanic-cells:case-5
  - title: Change the electrode reference
  - role: original_guided_example
  - question: Change the electrode reference
  - setting: Two fictional half-reaction ledgers share one reference. The reader proposes one reduction and one oxidation, then checks whether that orientation is galvanically favorable.
  - assumptions:
    - Use exactly the stated case givens: Compatible reduction values 0.5 and 0.1 V are both shifted upward by 0.2 V after a consistent reference change.
  - inputs:
    - description: Compatible reduction values 0.5 and 0.1 V are both shifted upward by 0.2 V after a consistent reference change.
  - steps:
    - Item:
      - index: 1
      - expression: E_{\mathrm{old}}=0.5-0.1=0.4
      - reason: Compute the original difference.
    - Item:
      - index: 2
      - expression: E_{\mathrm{new}}=0.7-0.3=0.4
      - reason: The common reference shift cancels.
  - result:
    - conclusion: The cell voltage stays 0.4 V.
  - interpretation: Single-electrode numerical values depend on reference; a compatible cell difference does not.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The cell voltage stays 0.4 V.
  - limits: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both half-reaction potentials use the same reference and compatible state conditions.
    - The complete reaction is balanced with n electrons transferred.
    - Negative computed voltage rejects the proposed galvanic orientation; it does not define operating cathode and anode roles for a spontaneous cell.

## Glossary

- Item:
  - id: local-galvanic-cells-cell-orientation
  - title: Proposed cell orientation
  - definition: A specified choice of which half-reaction is reduced and which is oxidized.
  - example: Reversing a proposed complete reaction changes the voltage sign.
  - symbols:
    []
- Item:
  - id: local-galvanic-cells-galvanic-driving-force
  - title: Galvanic driving force
  - definition: A positive reversible potential for the complete reaction in its spontaneous orientation.
  - example: A 0.4 V proposed reaction has negative ΔrG.
  - symbols:
    []
- Item:
  - id: local-galvanic-cells-reference-cancellation
  - title: Electrode-reference cancellation
  - definition: Removal of a common electrode reference when compatible reduction potentials are subtracted.
  - example: Two values versus the same reference yield a reference-independent cell difference.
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
  - target: math:concept:electrode-potentials
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:galvanic-cells
- renderer id: galvanic-cells-visual-model
- renderer version: 1
- model id: galvanic-cells-visual-model
- model revision: 1
- expression id: ast:galvanic-cells:expression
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
      - case-1: Proposed reduction potentials 0.5 and 0.1 V
      - case-2: Proposed reduction potentials 0.2 and 0.4 V
      - case-3: Proposed reduction potentials 0.3 and 0.3 V
      - case-4: Reverse the proposed reaction
      - case-5: Change the electrode reference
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
  - Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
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
  - prompt: How do two relative electrode potentials become one reaction free energy?
  - answer: A reversible cell potential is the difference between the reduction potentials associated with the two proposed electrode roles. A positive potential corresponds to negative Gibbs-energy change for that complete reaction as written; reversing the reaction reverses both signs.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Proposed reduction potentials 0.5 and 0.1 V
  - mapping: This orientation is thermodynamically galvanic in the reversible model.
  - limitations: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - evidence kind: constructed_example
  - example ref: math:example:galvanic-cells:case-1
- Item:
  - context: Proposed reduction potentials 0.2 and 0.4 V
  - mapping: This proposed orientation is not galvanically favorable; the reverse orientation would have positive voltage.
  - limitations: Real cells under load include resistance, transport losses and kinetic overpotentials. These hypothetical values are equilibrium energy bookkeeping, not hardware guidance.
  - evidence kind: constructed_example
  - example ref: math:example:galvanic-cells:case-2

## Source Refs

- source:local-completion:galvanic-cells

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:galvanic-cells. [Original offline authoring: Galvanic cells](). Locator: content/planning/local-physical-completion.json · galvanic-cells. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
