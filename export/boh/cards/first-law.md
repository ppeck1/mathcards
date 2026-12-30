---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:first-law", "id": "math:concept:first-law", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:first-law", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e957a89f2356250171c9f361ce918fcff7d4acdc0bf98c5653c1aa1c58bb2712"}, "purpose": "How does a signed transfer ledger account for the change in stored energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e957a89f2356250171c9f361ce918fcff7d4acdc0bf98c5653c1aa1c58bb2712", "status": "draft", "title": "First law", "topics": ["mathematics", "thermodynamics", "first law"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# First law

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:first-law; revision 0.1.0-draft. Setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total. Expression: $\Delta U=Q-W_{\mathrm{out}}$. Conditions required for a defined value (a case may test their violation): Closed system with no mass crossing the boundary. Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger. All relevant work modes are included in Wout. Scope: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.

## Schema Version

0.1.0

## Id

math:concept:first-law

## Slug

first-law

## Type

concept

## Title

First law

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

- first law

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a signed transfer ledger account for the change in stored energy?

## Meaning

The first law expresses energy conservation for a declared system boundary. For the closed-system convention used here, internal-energy change equals heat entering minus work delivered outward; omitted transfer modes or inconsistent boundaries make the ledger incomplete.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:state-functions
  - math:concept:heat-and-work
- depth:
  []

## Definition

- setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
- formal latex: \Delta U=Q-W_{\mathrm{out}}
- signature:
  - \Delta U: final-minus-initial internal-energy change
  - Q: net heat positive into the closed system
  - W {\mathrm{out}}: net work positive delivered out of the closed system
- conditions:
  - Closed system with no mass crossing the boundary.
  - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
  - All relevant work modes are included in Wout.
- domain notes: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:first-law

## Grammar

- pronunciation: First law
- expression latex: \Delta U=Q-W_{\mathrm{out}}
- formation rule: The first law expresses energy conservation for a declared system boundary. For the closed-system convention used here, internal-energy change equals heat entering minus work delivered outward; omitted transfer modes or inconsistent boundaries make the ledger incomplete.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta U
    - role: final-minus-initial internal-energy change
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q
    - role: net heat positive into the closed system
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W_{\mathrm{out}}
    - role: net work positive delivered out of the closed system
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:first-law:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta U=Q-W_{\mathrm{out}}
      - scope ref: scope:first-law
  - scopes:
    - Item:
      - id: scope:first-law
      - kind: guidedConcept
      - domain condition: Closed system with no mass crossing the boundary. Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger. All relevant work modes are included in Wout.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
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
  - claim: Heat into and work out of the system use positive signs.
  - status: author-derived guided explanation; review pending
  - conditions: Closed system with no mass crossing the boundary. Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger. All relevant work modes are included in Wout.
  - derivation: Q>0,\quad W_{\mathrm{out}}>0
- Item:
  - claim: Subtract energy delivered outward from heat supplied inward.
  - status: author-derived guided explanation; review pending
  - conditions: Closed system with no mass crossing the boundary. Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger. All relevant work modes are included in Wout.
  - derivation: Q-W_{\mathrm{out}}
- Item:
  - claim: The net transfer must equal the state-function change.
  - status: author-derived guided explanation; review pending
  - conditions: Closed system with no mass crossing the boundary. Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger. All relevant work modes are included in Wout.
  - derivation: \Delta U=Q-W_{\mathrm{out}}

## Examples

- Item:
  - id: math:example:first-law:case-1
  - title: Heat in and work out
  - role: original_guided_example
  - question: Heat in and work out
  - setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
  - assumptions:
    - Use exactly the stated case givens: Closed-system Q=50 J, Wout=20 J.
  - inputs:
    - description: Closed-system Q=50 J, Wout=20 J.
  - steps:
    - Item:
      - index: 1
      - expression: Q-W_{\mathrm{out}}=50-20=30
      - reason: Calculate the signed net energy transfer.
    - Item:
      - index: 2
      - expression: \Delta U=30\ \mathrm J
      - reason: Match it to the internal-energy state change.
  - result:
    - conclusion: Internal energy increases 30 J.
  - interpretation: Only the unexported portion of the supplied heat increases stored internal energy in this reduced ledger.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal energy increases 30 J.
  - limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system with no mass crossing the boundary.
    - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
    - All relevant work modes are included in Wout.
- Item:
  - id: math:example:first-law:case-2
  - title: Heat leaves while work is delivered
  - role: original_guided_example
  - question: Heat leaves while work is delivered
  - setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
  - assumptions:
    - Use exactly the stated case givens: Q=−20 J and Wout=10 J.
  - inputs:
    - description: Q=−20 J and Wout=10 J.
  - steps:
    - Item:
      - index: 1
      - expression: Q-W_{\mathrm{out}}=-20-10=-30
      - reason: Both entries remove energy from the system.
    - Item:
      - index: 2
      - expression: U_{\mathrm{final}}=U_{\mathrm{initial}}-30\ \mathrm J
      - reason: Express the resulting endpoint relation.
  - result:
    - conclusion: Internal energy falls 30 J.
  - interpretation: A negative heat entry means heat leaves; it is not an arithmetic error.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal energy falls 30 J.
  - limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system with no mass crossing the boundary.
    - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
    - All relevant work modes are included in Wout.
- Item:
  - id: math:example:first-law:case-3
  - title: Work input without heat
  - role: original_guided_example
  - question: Work input without heat
  - setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
  - assumptions:
    - Use exactly the stated case givens: Q=0, Wout=−15 J.
  - inputs:
    - description: Q=0, Wout=−15 J.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U=0-(-15)=15\ \mathrm J
      - reason: Subtracting negative outward work adds supplied energy.
    - Item:
      - index: 2
      - expression: W_{\mathrm{in}}=15\ \mathrm J
      - reason: Describe the same transfer using a positive inward magnitude.
  - result:
    - conclusion: Internal energy increases 15 J.
  - interpretation: An adiabatic ledger can still change internal energy through work.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal energy increases 15 J.
  - limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system with no mass crossing the boundary.
    - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
    - All relevant work modes are included in Wout.
- Item:
  - id: math:example:first-law:case-4
  - title: Recover required heat
  - role: original_guided_example
  - question: Recover required heat
  - setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
  - assumptions:
    - Use exactly the stated case givens: Supplied ΔU=10 J and Wout=5 J.
  - inputs:
    - description: Supplied ΔU=10 J and Wout=5 J.
  - steps:
    - Item:
      - index: 1
      - expression: Q=\Delta U+W_{\mathrm{out}}
      - reason: Invert the first-law balance.
    - Item:
      - index: 2
      - expression: Q=10+5=15\ \mathrm J
      - reason: Heat input must supply both storage and delivered work.
  - result:
    - conclusion: Required heat input 15 J.
  - interpretation: No temperature is inferred without additional state and material information.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required heat input 15 J.
  - limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system with no mass crossing the boundary.
    - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
    - All relevant work modes are included in Wout.
- Item:
  - id: math:example:first-law:case-5
  - title: Reject an inconsistent ledger
  - role: original_guided_example
  - question: Reject an inconsistent ledger
  - setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
  - assumptions:
    - Use exactly the stated case givens: A closed system takes in 30 J of heat, does 10 J of work and reports ΔU = 25 J. Neglect kinetic and potential energy changes.
  - inputs:
    - description: A closed system takes in 30 J of heat, does 10 J of work and reports ΔU = 25 J. Neglect kinetic and potential energy changes.
  - steps:
    - Item:
      - index: 1
      - expression: Q-W_{\mathrm{out}}=30-10=20\ \mathrm J
      - reason: Compute the change required by the recorded transfers.
    - Item:
      - index: 2
      - expression: 25\ne20
      - reason: The proposed stored-energy change does not match the transfers.
  - result:
    - conclusion: The ledger is incomplete or inconsistent by 5 J.
  - interpretation: A missing transfer, boundary mismatch or incorrect measurement must be resolved before interpreting the model; energy conservation is not optional.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The ledger is incomplete or inconsistent by 5 J.
  - limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system with no mass crossing the boundary.
    - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
    - All relevant work modes are included in Wout.

## Glossary

- Item:
  - id: local-prep-first-law-closed-system
  - title: Closed system
  - definition: A system whose boundary admits energy transfer but no mass transfer in the declared model.
  - example: Heat can enter a sealed modeled system without adding material.
  - symbols:
    []
- Item:
  - id: local-prep-first-law-internal-energy-change
  - title: Internal-energy change
  - definition: The difference of a system internal-energy state function between final and initial states.
  - example: A +30 J change means final internal energy is 30 J greater.
  - symbols:
    []
- Item:
  - id: local-prep-first-law-energy-ledger
  - title: Energy ledger
  - definition: A consistent accounting of stored-energy changes and boundary energy transfers.
  - example: Q=50 J and Wout=20 J require ΔU=30 J.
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
  - target: math:concept:state-functions
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:heat-and-work
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:first-law
- renderer id: first-law-visual-model
- renderer version: 1
- model id: first-law-visual-model
- model revision: 1
- expression id: ast:first-law:expression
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
      - case-1: Heat in and work out
      - case-2: Heat leaves while work is delivered
      - case-3: Work input without heat
      - case-4: Recover required heat
      - case-5: Reject an inconsistent ledger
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
  - An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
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
  - prompt: How does a signed transfer ledger account for the change in stored energy?
  - answer: The first law expresses energy conservation for a declared system boundary. For the closed-system convention used here, internal-energy change equals heat entering minus work delivered outward; omitted transfer modes or inconsistent boundaries make the ledger incomplete.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Heat in and work out
  - mapping: Only the unexported portion of the supplied heat increases stored internal energy in this reduced ledger.
  - limitations: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - evidence kind: constructed_example
  - example ref: math:example:first-law:case-1
- Item:
  - context: Heat leaves while work is delivered
  - mapping: A negative heat entry means heat leaves; it is not an arithmetic error.
  - limitations: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
  - evidence kind: constructed_example
  - example ref: math:example:first-law:case-2

## Source Refs

- source:local-completion:first-law

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:first-law. [Original offline authoring: First law](). Locator: content/planning/local-physical-preparation-completion.json · first-law. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
