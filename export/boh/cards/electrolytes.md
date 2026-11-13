---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:electrolytes", "id": "math:concept:electrolytes", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electrolytes", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b250ed884a336535fb42e6eb1816ce4185a3c18765f04ede240b5d223c6ee184"}, "purpose": "Why does a doubly charged ion count more in ionic strength?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b250ed884a336535fb42e6eb1816ce4185a3c18765f04ede240b5d223c6ee184", "status": "draft", "title": "Electrolytes", "topics": ["mathematics", "thermodynamics", "electrolytes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Electrolytes

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:electrolytes; revision 0.1.0-draft. Setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength. Expression: $I=\tfrac12\sum_i c_i z_i^2,\qquad \sum_i c_i z_i=0$. Conditions required for a defined value (a case may test their violation): Complete dissociation and stated ion stoichiometry are assigned for these examples. The bulk solution is electrically neutral at the model scale. All cᵢ use the same concentration scale; no activity correction is inferred. Scope: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.

## Schema Version

0.1.0

## Id

math:concept:electrolytes

## Slug

electrolytes

## Type

concept

## Title

Electrolytes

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

- electrolytes

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why does a doubly charged ion count more in ionic strength?

## Meaning

Electrolyte solutions contain mobile ions. Ionic strength is a composition summary that weights each ionic concentration by squared charge number; electroneutrality instead weights by signed charge number, so these two sums answer different questions.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:solutions
- depth:
  []

## Definition

- setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength.
- formal latex: I=\tfrac12\sum_i c_i z_i^2,\qquad \sum_i c_i z_i=0
- signature:
  - I: ionic strength on the amount-concentration scale
  - c i: ion i amount concentration
  - z i: signed integer charge number of ion i
- conditions:
  - Complete dissociation and stated ion stoichiometry are assigned for these examples.
  - The bulk solution is electrically neutral at the model scale.
  - All cᵢ use the same concentration scale; no activity correction is inferred.
- domain notes: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:electrolytes

## Grammar

- pronunciation: Electrolytes
- expression latex: I=\tfrac12\sum_i c_i z_i^2,\qquad \sum_i c_i z_i=0
- formation rule: Electrolyte solutions contain mobile ions. Ionic strength is a composition summary that weights each ionic concentration by squared charge number; electroneutrality instead weights by signed charge number, so these two sums answer different questions.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: I
    - role: ionic strength on the amount-concentration scale
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c_i
    - role: ion i amount concentration
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z_i
    - role: signed integer charge number of ion i
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:electrolytes:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: I=\tfrac12\sum_i c_i z_i^2,\qquad \sum_i c_i z_i=0
      - scope ref: scope:electrolytes
  - scopes:
    - Item:
      - id: scope:electrolytes
      - kind: guidedConcept
      - domain condition: Complete dissociation and stated ion stoichiometry are assigned for these examples. The bulk solution is electrically neutral at the model scale. All cᵢ use the same concentration scale; no activity correction is inferred.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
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
  - claim: Stoichiometry determines each assigned ionic concentration.
  - status: author-derived guided explanation; review pending
  - conditions: Complete dissociation and stated ion stoichiometry are assigned for these examples. The bulk solution is electrically neutral at the model scale. All cᵢ use the same concentration scale; no activity correction is inferred.
  - derivation: c_i=\text{ion count}_i\,c_{\mathrm{formula}}
- Item:
  - claim: Positive and negative charge contributions cancel in the bulk.
  - status: author-derived guided explanation; review pending
  - conditions: Complete dissociation and stated ion stoichiometry are assigned for these examples. The bulk solution is electrically neutral at the model scale. All cᵢ use the same concentration scale; no activity correction is inferred.
  - derivation: \sum_i c_iz_i=0
- Item:
  - claim: Squaring charge makes both signs contribute positively to ionic strength.
  - status: author-derived guided explanation; review pending
  - conditions: Complete dissociation and stated ion stoichiometry are assigned for these examples. The bulk solution is electrically neutral at the model scale. All cᵢ use the same concentration scale; no activity correction is inferred.
  - derivation: I=\tfrac12\sum_i c_iz_i^2

## Examples

- Item:
  - id: math:example:electrolytes:case-1
  - title: Assigned NaCl bookkeeping state
  - role: original_guided_example
  - question: Assigned NaCl bookkeeping state
  - setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength.
  - assumptions:
    - Use exactly the stated case givens: Formula-unit concentration 0.1 mol/L, complete dissociation assigned; ion (stoichiometric count, charge number) pairs [(1, 1), (1, -1)].
  - inputs:
    - description: Formula-unit concentration 0.1 mol/L, complete dissociation assigned; ion (stoichiometric count, charge number) pairs [(1, 1), (1, -1)].
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i c_iz_i=0
      - reason: Check macroscopic electroneutrality from the ionic stoichiometry.
    - Item:
      - index: 2
      - expression: I=\tfrac12[0.1(1)^2+0.1(-1)^2]=0.1
      - reason: Weight each ionic concentration by the square of its charge number.
  - result:
    - conclusion: Ionic strength 0.1 mol/L.
  - interpretation: The idealized ion count is supplied for arithmetic. It does not establish complete dissociation or ideal activities in a real solution at this concentration.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ionic strength 0.1 mol/L.
  - limits: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Complete dissociation and stated ion stoichiometry are assigned for these examples.
    - The bulk solution is electrically neutral at the model scale.
    - All cᵢ use the same concentration scale; no activity correction is inferred.
- Item:
  - id: math:example:electrolytes:case-2
  - title: Assigned MgCl₂ bookkeeping state
  - role: original_guided_example
  - question: Assigned MgCl₂ bookkeeping state
  - setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength.
  - assumptions:
    - Use exactly the stated case givens: Formula-unit concentration 0.1 mol/L, complete dissociation assigned; ion (stoichiometric count, charge number) pairs [(1, 2), (2, -1)].
  - inputs:
    - description: Formula-unit concentration 0.1 mol/L, complete dissociation assigned; ion (stoichiometric count, charge number) pairs [(1, 2), (2, -1)].
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i c_iz_i=0
      - reason: Check macroscopic electroneutrality from the ionic stoichiometry.
    - Item:
      - index: 2
      - expression: I=\tfrac12[0.1(2)^2+0.2(-1)^2]=0.3
      - reason: Weight each ionic concentration by the square of its charge number.
  - result:
    - conclusion: Ionic strength 0.3 mol/L.
  - interpretation: The idealized ion count is supplied for arithmetic. It does not establish complete dissociation or ideal activities in a real solution at this concentration.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ionic strength 0.3 mol/L.
  - limits: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Complete dissociation and stated ion stoichiometry are assigned for these examples.
    - The bulk solution is electrically neutral at the model scale.
    - All cᵢ use the same concentration scale; no activity correction is inferred.
- Item:
  - id: math:example:electrolytes:case-3
  - title: Assigned CaCl₂ bookkeeping state
  - role: original_guided_example
  - question: Assigned CaCl₂ bookkeeping state
  - setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength.
  - assumptions:
    - Use exactly the stated case givens: Formula-unit concentration 0.05 mol/L, complete dissociation assigned; ion (stoichiometric count, charge number) pairs [(1, 2), (2, -1)].
  - inputs:
    - description: Formula-unit concentration 0.05 mol/L, complete dissociation assigned; ion (stoichiometric count, charge number) pairs [(1, 2), (2, -1)].
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i c_iz_i=0
      - reason: Check macroscopic electroneutrality from the ionic stoichiometry.
    - Item:
      - index: 2
      - expression: I=\tfrac12[0.05(2)^2+0.1(-1)^2]=0.15
      - reason: Weight each ionic concentration by the square of its charge number.
  - result:
    - conclusion: Ionic strength 0.15 mol/L.
  - interpretation: The idealized ion count is supplied for arithmetic. It does not establish complete dissociation or ideal activities in a real solution at this concentration.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ionic strength 0.15 mol/L.
  - limits: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Complete dissociation and stated ion stoichiometry are assigned for these examples.
    - The bulk solution is electrically neutral at the model scale.
    - All cᵢ use the same concentration scale; no activity correction is inferred.
- Item:
  - id: math:example:electrolytes:case-4
  - title: Combine two supplied salt ledgers
  - role: original_guided_example
  - question: Combine two supplied salt ledgers
  - setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength.
  - assumptions:
    - Use exactly the stated case givens: Assigned complete dissociation: NaCl formula concentration 0.10 mol/L plus MgCl₂ 0.05 mol/L in the final mixture volume.
  - inputs:
    - description: Assigned complete dissociation: NaCl formula concentration 0.10 mol/L plus MgCl₂ 0.05 mol/L in the final mixture volume.
  - steps:
    - Item:
      - index: 1
      - expression: c_{\mathrm{Na^+}}=0.10,\quad c_{\mathrm{Mg^{2+}}}=0.05,\quad c_{\mathrm{Cl^-}}=0.20
      - reason: Add chloride contributions from both supplied formula-unit concentrations.
    - Item:
      - index: 2
      - expression: I=\tfrac12[0.10(1)^2+0.05(2)^2+0.20(-1)^2]=0.25
      - reason: Apply the charge-squared weights to the combined final concentrations.
  - result:
    - conclusion: Ionic strength 0.25 mol/L; signed charge sum 0.10+0.10−0.20=0.
  - interpretation: Mix final ionic concentrations before calculating ionic strength; this is a stipulated dissociation ledger, not activity data.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ionic strength 0.25 mol/L; signed charge sum 0.10+0.10−0.20=0.
  - limits: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Complete dissociation and stated ion stoichiometry are assigned for these examples.
    - The bulk solution is electrically neutral at the model scale.
    - All cᵢ use the same concentration scale; no activity correction is inferred.
- Item:
  - id: math:example:electrolytes:case-5
  - title: Spot an incomplete neutral bulk ledger
  - role: original_guided_example
  - question: Spot an incomplete neutral bulk ledger
  - setting: A fictional solution ledger expands five supplied formula-unit concentrations into fully dissociated ion counts, then checks charge balance before calculating ionic strength.
  - assumptions:
    - Use exactly the stated case givens: Proposed bulk ledger lists only 0.10 mol/L Na⁺ and 0.05 mol/L Cl⁻, with no other ions or boundary-charge model.
  - inputs:
    - description: Proposed bulk ledger lists only 0.10 mol/L Na⁺ and 0.05 mol/L Cl⁻, with no other ions or boundary-charge model.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i c_iz_i=0.10(1)+0.05(-1)=0.05
      - reason: The listed bulk ionic charges do not cancel.
    - Item:
      - index: 2
      - expression: I_{\mathrm{listed}}=\tfrac12(0.10+0.05)=0.075
      - reason: A numerical ionic-strength sum is still computable for the incomplete list.
  - result:
    - conclusion: The proposed neutral bulk state is not supported by this ledger.
  - interpretation: Computable ionic strength does not repair a violated electroneutrality premise; missing ions or a different electrostatic model would have to be specified.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The proposed neutral bulk state is not supported by this ledger.
  - limits: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Complete dissociation and stated ion stoichiometry are assigned for these examples.
    - The bulk solution is electrically neutral at the model scale.
    - All cᵢ use the same concentration scale; no activity correction is inferred.

## Glossary

- Item:
  - id: local-electrolytes-electrolyte-model
  - title: Electrolyte solution model
  - definition: A solution description that tracks dissolved ionic species.
  - example: Assigned MgCl₂ dissociation gives one Mg²⁺ and two Cl⁻ per formula unit.
  - symbols:
    []
- Item:
  - id: local-electrolytes-ionic-strength
  - title: Ionic strength
  - definition: Half the sum of ionic concentrations multiplied by squared ionic charge numbers.
  - example: 0.1 mol/L fully dissociated MgCl₂ has I=0.3 mol/L in this bookkeeping model.
  - symbols:
    []
- Item:
  - id: local-electrolytes-electroneutrality
  - title: Bulk electroneutrality
  - definition: Zero total signed charge concentration in a bulk solution model.
  - example: One concentration unit of +2 charge balances two units of −1 charge.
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

- component id: component:electrolytes
- renderer id: electrolytes-visual-model
- renderer version: 1
- model id: electrolytes-visual-model
- model revision: 1
- expression id: ast:electrolytes:expression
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
      - case-1: Assigned NaCl bookkeeping state
      - case-2: Assigned MgCl₂ bookkeeping state
      - case-3: Assigned CaCl₂ bookkeeping state
      - case-4: Combine two supplied salt ledgers
      - case-5: Spot an incomplete neutral bulk ledger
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
  - Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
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
  - prompt: Why does a doubly charged ion count more in ionic strength?
  - answer: Electrolyte solutions contain mobile ions. Ionic strength is a composition summary that weights each ionic concentration by squared charge number; electroneutrality instead weights by signed charge number, so these two sums answer different questions.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Assigned NaCl bookkeeping state
  - mapping: The idealized ion count is supplied for arithmetic. It does not establish complete dissociation or ideal activities in a real solution at this concentration.
  - limitations: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - evidence kind: constructed_example
  - example ref: math:example:electrolytes:case-1
- Item:
  - context: Assigned MgCl₂ bookkeeping state
  - mapping: The idealized ion count is supplied for arithmetic. It does not establish complete dissociation or ideal activities in a real solution at this concentration.
  - limitations: Ionic strength is not itself an activity, conductivity or dissociation measurement. The card supplies no electrolyte-property correlation.
  - evidence kind: constructed_example
  - example ref: math:example:electrolytes:case-2

## Source Refs

- source:local-completion:electrolytes

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:electrolytes. [Original offline authoring: Electrolytes](). Locator: content/planning/local-physical-completion.json · electrolytes. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
