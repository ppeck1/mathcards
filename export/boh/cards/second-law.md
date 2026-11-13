---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:second-law", "id": "math:concept:second-law", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:second-law", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "97e00b3d3215791d7cd1fae072ee0af0710f406fb5e61615be951532ac203be3"}, "purpose": "Which energy-balanced heat transfers satisfy total entropy accounting?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "97e00b3d3215791d7cd1fae072ee0af0710f406fb5e61615be951532ac203be3", "status": "draft", "title": "Second law", "topics": ["mathematics", "thermodynamics", "second law"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Second law

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:second-law; revision 0.1.0-draft. Setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model. Expression: $\Delta S_{\mathrm{total}}=Q\left(\frac1{T_c}-\frac1{T_h}\right)\geq0\quad(T_h>T_c,\ Q\geq0)$. Conditions required for a defined value (a case may test their violation): The combined reservoirs form the isolated system for this heat-only transfer illustration. Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted. Thermodynamic entropy has physical units and is distinct from Shannon information in bits. Scope: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.

## Schema Version

0.1.0

## Id

math:concept:second-law

## Slug

second-law

## Type

concept

## Title

Second law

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

- second law

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Which energy-balanced heat transfers satisfy total entropy accounting?

## Meaning

The second law constrains processes in addition to energy conservation. For an isolated combined system, total thermodynamic entropy change is nonnegative; transferring heat between fixed-temperature reservoirs gives a simple physical-unit example of that condition.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:heat-and-work
  - math:concept:state-functions
- depth:
  []

## Definition

- setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
- formal latex: \Delta S_{\mathrm{total}}=Q\left(\frac1{T_c}-\frac1{T_h}\right)\geq0\quad(T_h>T_c,\ Q\geq0)
- signature:
  - \Delta S {\mathrm{total}}: combined thermodynamic entropy change in J/K
  - Q: positive heat amount transferred from hot reservoir to cold reservoir
  - T h: positive fixed hot-reservoir absolute temperature
  - T c: positive fixed cold-reservoir absolute temperature
- conditions:
  - The combined reservoirs form the isolated system for this heat-only transfer illustration.
  - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
  - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
- domain notes: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:second-law

## Grammar

- pronunciation: Second law
- expression latex: \Delta S_{\mathrm{total}}=Q\left(\frac1{T_c}-\frac1{T_h}\right)\geq0\quad(T_h>T_c,\ Q\geq0)
- formation rule: The second law constrains processes in addition to energy conservation. For an isolated combined system, total thermodynamic entropy change is nonnegative; transferring heat between fixed-temperature reservoirs gives a simple physical-unit example of that condition.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta S_{\mathrm{total}}
    - role: combined thermodynamic entropy change in J/K
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q
    - role: positive heat amount transferred from hot reservoir to cold reservoir
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_h
    - role: positive fixed hot-reservoir absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_c
    - role: positive fixed cold-reservoir absolute temperature
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:second-law:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta S_{\mathrm{total}}=Q\left(\frac1{T_c}-\frac1{T_h}\right)\geq0\quad(T_h>T_c,\ Q\geq0)
      - scope ref: scope:second-law
  - scopes:
    - Item:
      - id: scope:second-law
      - kind: guidedConcept
      - domain condition: The combined reservoirs form the isolated system for this heat-only transfer illustration. Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted. Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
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
  - claim: Losing heat reduces its entropy by Q divided by its temperature.
  - status: author-derived guided explanation; review pending
  - conditions: The combined reservoirs form the isolated system for this heat-only transfer illustration. Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted. Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
  - derivation: \Delta S_h=-Q/T_h
- Item:
  - claim: Receiving the same heat increases its entropy.
  - status: author-derived guided explanation; review pending
  - conditions: The combined reservoirs form the isolated system for this heat-only transfer illustration. Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted. Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
  - derivation: \Delta S_c=Q/T_c
- Item:
  - claim: The isolated pair must have nonnegative total entropy change.
  - status: author-derived guided explanation; review pending
  - conditions: The combined reservoirs form the isolated system for this heat-only transfer illustration. Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted. Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
  - derivation: \Delta S_{\mathrm{total}}=\Delta S_h+\Delta S_c\geq0

## Examples

- Item:
  - id: math:example:second-law:case-1
  - title: Heat descends a temperature gradient
  - role: original_guided_example
  - question: Heat descends a temperature gradient
  - setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
  - assumptions:
    - Use exactly the stated case givens: Q=100 J moves from Th=400 K to Tc=200 K.
  - inputs:
    - description: Q=100 J moves from Th=400 K to Tc=200 K.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta S_h=-100/400=-0.25,\quad\Delta S_c=100/200=0.5
      - reason: Compute the two reservoir entropy changes in J/K.
    - Item:
      - index: 2
      - expression: \Delta S_{\mathrm{total}}=-0.25+0.5=0.25\ \mathrm{J/K}
      - reason: Add both sides instead of inspecting only one reservoir.
  - result:
    - conclusion: Total entropy rises by 0.25 J/K.
  - interpretation: The hot reservoir can lose entropy while the isolated pair gains it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Total entropy rises by 0.25 J/K.
  - limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The combined reservoirs form the isolated system for this heat-only transfer illustration.
    - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
    - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
- Item:
  - id: math:example:second-law:case-2
  - title: A smaller heat transfer
  - role: original_guided_example
  - question: A smaller heat transfer
  - setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
  - assumptions:
    - Use exactly the stated case givens: Q=80 J moves from 400 K to 200 K.
  - inputs:
    - description: Q=80 J moves from 400 K to 200 K.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta S_h=-80/400=-0.2,\quad\Delta S_c=80/200=0.4
      - reason: Keep the common heat amount and separate temperatures.
    - Item:
      - index: 2
      - expression: \Delta S_{\mathrm{total}}=0.2\ \mathrm{J/K}
      - reason: Sum the signed changes.
  - result:
    - conclusion: Total entropy rise 0.2 J/K.
  - interpretation: In this fixed-reservoir model the total entropy change scales with the transferred heat amount.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Total entropy rise 0.2 J/K.
  - limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The combined reservoirs form the isolated system for this heat-only transfer illustration.
    - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
    - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
- Item:
  - id: math:example:second-law:case-3
  - title: No transfer in the ledger
  - role: original_guided_example
  - question: No transfer in the ledger
  - setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
  - assumptions:
    - Use exactly the stated case givens: The reservoirs remain at 400 K and 200 K but the considered heat amount is Q=0.
  - inputs:
    - description: The reservoirs remain at 400 K and 200 K but the considered heat amount is Q=0.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta S_h=0,\quad\Delta S_c=0
      - reason: No heat entry changes either ideal reservoir state in this ledger.
    - Item:
      - index: 2
      - expression: \Delta S_{\mathrm{total}}=0
      - reason: The combined entropy change is zero.
  - result:
    - conclusion: Zero entropy change for this no-transfer case.
  - interpretation: A temperature difference does not specify a transferred amount or a time evolution without a transport model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Zero entropy change for this no-transfer case.
  - limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The combined reservoirs form the isolated system for this heat-only transfer illustration.
    - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
    - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
- Item:
  - id: math:example:second-law:case-4
  - title: Recover a cold temperature
  - role: original_guided_example
  - question: Recover a cold temperature
  - setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
  - assumptions:
    - Use exactly the stated case givens: Heat Q=100 J leaves a 400 K reservoir; supplied total entropy gain is 0.25 J/K.
  - inputs:
    - description: Heat Q=100 J leaves a 400 K reservoir; supplied total entropy gain is 0.25 J/K.
  - steps:
    - Item:
      - index: 1
      - expression: 1/T_c=0.25/100+1/400=0.005
      - reason: Invert the two-reservoir entropy relation.
    - Item:
      - index: 2
      - expression: T_c=200\ \mathrm K
      - reason: Recover a positive cold temperature below the hot one.
  - result:
    - conclusion: Tc=200 K in the assigned reservoir model.
  - interpretation: This inverse result relies on the completeness of the heat-only isolated accounting.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Tc=200 K in the assigned reservoir model.
  - limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The combined reservoirs form the isolated system for this heat-only transfer illustration.
    - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
    - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.
- Item:
  - id: math:example:second-law:case-5
  - title: The reverse transfer without another channel
  - role: original_guided_example
  - question: The reverse transfer without another channel
  - setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
  - assumptions:
    - Use exactly the stated case givens: Propose moving 100 J from 200 K to 400 K in an isolated two-reservoir heat-only process.
  - inputs:
    - description: Propose moving 100 J from 200 K to 400 K in an isolated two-reservoir heat-only process.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta S_{\mathrm{cold}}=-100/200=-0.5,\quad\Delta S_{\mathrm{hot}}=100/400=0.25
      - reason: Use the actual proposed direction.
    - Item:
      - index: 2
      - expression: \Delta S_{\mathrm{total}}=-0.25\ \mathrm{J/K}<0
      - reason: The combined change violates the stated second-law condition.
  - result:
    - conclusion: The proposed isolated heat-only direction is inadmissible.
  - interpretation: A work-driven heat pump needs a different complete energy and entropy accounting; it is not described by this forbidden heat-only proposal.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The proposed isolated heat-only direction is inadmissible.
  - limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The combined reservoirs form the isolated system for this heat-only transfer illustration.
    - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
    - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.

## Glossary

- Item:
  - id: local-prep-second-law-thermodynamic-entropy
  - title: Thermodynamic entropy
  - definition: A physical state quantity whose reversible change is heat divided by absolute temperature along an appropriate reversible path.
  - example: For a fixed-temperature reservoir receiving Q, its entropy change is Q/T.
  - symbols:
    []
- Item:
  - id: local-prep-second-law-isolated-total
  - title: Isolated combined system
  - definition: A chosen total with no net energy or matter transfer across its outer boundary.
  - example: The hot and cold reservoirs together exchange heat internally.
  - symbols:
    []
- Item:
  - id: local-prep-second-law-entropy-generation
  - title: Entropy generation
  - definition: Nonnegative thermodynamic entropy produced by irreversibility in a complete isolated accounting.
  - example: A positive hot-to-cold heat transfer increases the pair’s total entropy.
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
  - target: math:concept:heat-and-work
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:state-functions
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:second-law
- renderer id: second-law-visual-model
- renderer version: 1
- model id: second-law-visual-model
- model revision: 1
- expression id: ast:second-law:expression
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
      - case-1: Heat descends a temperature gradient
      - case-2: A smaller heat transfer
      - case-3: No transfer in the ledger
      - case-4: Recover a cold temperature
      - case-5: The reverse transfer without another channel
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
  - The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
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
  - prompt: Which energy-balanced heat transfers satisfy total entropy accounting?
  - answer: The second law constrains processes in addition to energy conservation. For an isolated combined system, total thermodynamic entropy change is nonnegative; transferring heat between fixed-temperature reservoirs gives a simple physical-unit example of that condition.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Heat descends a temperature gradient
  - mapping: The hot reservoir can lose entropy while the isolated pair gains it.
  - limitations: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - evidence kind: constructed_example
  - example ref: math:example:second-law:case-1
- Item:
  - context: A smaller heat transfer
  - mapping: In this fixed-reservoir model the total entropy change scales with the transferred heat amount.
  - limitations: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
  - evidence kind: constructed_example
  - example ref: math:example:second-law:case-2

## Source Refs

- source:local-completion:second-law

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:second-law. [Original offline authoring: Second law](). Locator: content/planning/local-physical-preparation-completion.json · second-law. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
