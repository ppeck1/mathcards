---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:real-gases", "id": "math:concept:real-gases", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:real-gases", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a493b32a34a39df434d424674ea8ff55ae9de40fc72c00f1c901079b3ee46bed"}, "purpose": "How can a declared correction reveal a departure from ideal-gas behavior?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a493b32a34a39df434d424674ea8ff55ae9de40fc72c00f1c901079b3ee46bed", "status": "draft", "title": "Real gases", "topics": ["mathematics", "thermodynamics", "real gases"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Real gases

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:real-gases; revision 0.1.0-draft. Setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume. Expression: $Z=\frac{pV_m}{RT}\approx1+\frac{B(T)}{V_m}$. Conditions required for a defined value (a case may test their violation): One hypothetical gas temperature with supplied second virial coefficient in volume per mole. The retained correction and omitted higher-density terms must be sufficiently small in the stated range. No phase-boundary, material identity or validated equation of state is supplied. Scope: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.

## Schema Version

0.1.0

## Id

math:concept:real-gases

## Slug

real-gases

## Type

concept

## Title

Real gases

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

- real gases

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a declared correction reveal a departure from ideal-gas behavior?

## Meaning

Real-gas models describe departures from the ideal relation using state information beyond temperature and molar volume alone. A low-density virial expansion represents one such departure; retaining only its first correction is an approximation whose neglected terms must remain small.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:first-law
  - math:concept:fugacity
  - math:concept:chemical-potential
- depth:
  []

## Definition

- setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
- formal latex: Z=\frac{pV_m}{RT}\approx1+\frac{B(T)}{V_m}
- signature:
  - Z: dimensionless compressibility factor
  - p: gas pressure
  - V m: positive molar volume
  - R: molar gas constant
  - T: positive absolute temperature
  - B: second virial coefficient as a function of temperature
- conditions:
  - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
  - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
  - No phase-boundary, material identity or validated equation of state is supplied.
- domain notes: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:real-gases

## Grammar

- pronunciation: Real gases
- expression latex: Z=\frac{pV_m}{RT}\approx1+\frac{B(T)}{V_m}
- formation rule: Real-gas models describe departures from the ideal relation using state information beyond temperature and molar volume alone. A low-density virial expansion represents one such departure; retaining only its first correction is an approximation whose neglected terms must remain small.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: Z
    - role: dimensionless compressibility factor
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: gas pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V_m
    - role: positive molar volume
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R
    - role: molar gas constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: positive absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second virial coefficient as a function of temperature
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:real-gases:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: Z=\frac{pV_m}{RT}\approx1+\frac{B(T)}{V_m}
      - scope ref: scope:real-gases
  - scopes:
    - Item:
      - id: scope:real-gases
      - kind: guidedConcept
      - domain condition: One hypothetical gas temperature with supplied second virial coefficient in volume per mole. The retained correction and omitted higher-density terms must be sufficiently small in the stated range. No phase-boundary, material identity or validated equation of state is supplied.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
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
  - claim: The ideal-gas value of the compressibility factor is one.
  - status: author-derived guided explanation; review pending
  - conditions: One hypothetical gas temperature with supplied second virial coefficient in volume per mole. The retained correction and omitted higher-density terms must be sufficiently small in the stated range. No phase-boundary, material identity or validated equation of state is supplied.
  - derivation: Z=pV_m/(RT)
- Item:
  - claim: A supplied coefficient gives the leading inverse-volume departure.
  - status: author-derived guided explanation; review pending
  - conditions: One hypothetical gas temperature with supplied second virial coefficient in volume per mole. The retained correction and omitted higher-density terms must be sufficiently small in the stated range. No phase-boundary, material identity or validated equation of state is supplied.
  - derivation: Z\approx1+B(T)/V_m
- Item:
  - claim: Translate the declared approximate Z into pressure.
  - status: author-derived guided explanation; review pending
  - conditions: One hypothetical gas temperature with supplied second virial coefficient in volume per mole. The retained correction and omitted higher-density terms must be sufficiently small in the stated range. No phase-boundary, material identity or validated equation of state is supplied.
  - derivation: p\approx ZRT/V_m

## Examples

- Item:
  - id: math:example:real-gases:case-1
  - title: Assigned B=-0.02, molar volume 1
  - role: original_guided_example
  - question: Assigned B=-0.02, molar volume 1
  - setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=1 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
  - inputs:
    - description: Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=1 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
  - steps:
    - Item:
      - index: 1
      - expression: Z\approx1+(-0.02)/(1)=0.98
      - reason: Compute the dimensionless leading nonideal correction.
    - Item:
      - index: 2
      - expression: p\approx ZRT/V_m=0.98(2500)/(1)=2450
      - reason: Recover pressure using compatible kPa and liter units.
  - result:
    - conclusion: Approximate Z=0.98, p=2450 kPa.
  - interpretation: The coefficient and neglected-term premise are stipulated; this is not a validated gas-property prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate Z=0.98, p=2450 kPa.
  - limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
    - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
    - No phase-boundary, material identity or validated equation of state is supplied.
- Item:
  - id: math:example:real-gases:case-2
  - title: Assigned B=-0.02, molar volume 0.5
  - role: original_guided_example
  - question: Assigned B=-0.02, molar volume 0.5
  - setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=0.5 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
  - inputs:
    - description: Hypothetical second-virial approximation at fixed T: B=-0.02 L/mol, Vm=0.5 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
  - steps:
    - Item:
      - index: 1
      - expression: Z\approx1+(-0.02)/(0.5)=0.96
      - reason: Compute the dimensionless leading nonideal correction.
    - Item:
      - index: 2
      - expression: p\approx ZRT/V_m=0.96(2500)/(0.5)=4800
      - reason: Recover pressure using compatible kPa and liter units.
  - result:
    - conclusion: Approximate Z=0.96, p=4800 kPa.
  - interpretation: The coefficient and neglected-term premise are stipulated; this is not a validated gas-property prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate Z=0.96, p=4800 kPa.
  - limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
    - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
    - No phase-boundary, material identity or validated equation of state is supplied.
- Item:
  - id: math:example:real-gases:case-3
  - title: Assigned B=0.02, molar volume 1
  - role: original_guided_example
  - question: Assigned B=0.02, molar volume 1
  - setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical second-virial approximation at fixed T: B=0.02 L/mol, Vm=1 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
  - inputs:
    - description: Hypothetical second-virial approximation at fixed T: B=0.02 L/mol, Vm=1 L/mol, assigned RT=2500 kPa·L/mol; omitted terms assumed negligible.
  - steps:
    - Item:
      - index: 1
      - expression: Z\approx1+(0.02)/(1)=1.02
      - reason: Compute the dimensionless leading nonideal correction.
    - Item:
      - index: 2
      - expression: p\approx ZRT/V_m=1.02(2500)/(1)=2550
      - reason: Recover pressure using compatible kPa and liter units.
  - result:
    - conclusion: Approximate Z=1.02, p=2550 kPa.
  - interpretation: The coefficient and neglected-term premise are stipulated; this is not a validated gas-property prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Approximate Z=1.02, p=2550 kPa.
  - limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
    - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
    - No phase-boundary, material identity or validated equation of state is supplied.
- Item:
  - id: math:example:real-gases:case-4
  - title: Recover a local virial coefficient
  - role: original_guided_example
  - question: Recover a local virial coefficient
  - setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
  - assumptions:
    - Use exactly the stated case givens: Assigned approximate state has Z=0.95 and Vm=0.4 L/mol under the same one-correction model.
  - inputs:
    - description: Assigned approximate state has Z=0.95 and Vm=0.4 L/mol under the same one-correction model.
  - steps:
    - Item:
      - index: 1
      - expression: B\approx(Z-1)V_m
      - reason: Invert the truncated virial relation.
    - Item:
      - index: 2
      - expression: B\approx(0.95-1)(0.4)=-0.02\ \mathrm{L/mol}
      - reason: Recover the model coefficient at this temperature.
  - result:
    - conclusion: B≈−0.02 L/mol.
  - interpretation: One state determines a coefficient only within the declared truncation; higher terms may matter in an actual gas.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: B≈−0.02 L/mol.
  - limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
    - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
    - No phase-boundary, material identity or validated equation of state is supplied.
- Item:
  - id: math:example:real-gases:case-5
  - title: A dense extrapolation fails
  - role: original_guided_example
  - question: A dense extrapolation fails
  - setting: A fictional gas ledger supplies a second virial coefficient at one temperature. Molar volume feeds the compressibility factor and then pressure, with an explicit failed extrapolation at much smaller volume.
  - assumptions:
    - Use exactly the stated case givens: Try assigned B=−0.02 L/mol and Vm=0.01 L/mol in the first-correction expression.
  - inputs:
    - description: Try assigned B=−0.02 L/mol and Vm=0.01 L/mol in the first-correction expression.
  - steps:
    - Item:
      - index: 1
      - expression: B/V_m=-2,\quad Z_{\mathrm{formal}}=1-2=-1
      - reason: The correction is not small and the truncated expression turns negative.
    - Item:
      - index: 2
      - expression: p_{\mathrm{formal}}=ZRT/V_m<0\quad(RT>0)
      - reason: The output is outside the positive-pressure gas domain being modeled.
  - result:
    - conclusion: The low-density approximation is unsupported for this proposed state.
  - interpretation: An equation returning a negative pressure here diagnoses an invalid truncation, not a real-gas prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The low-density approximation is unsupported for this proposed state.
  - limits: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One hypothetical gas temperature with supplied second virial coefficient in volume per mole.
    - The retained correction and omitted higher-density terms must be sufficiently small in the stated range.
    - No phase-boundary, material identity or validated equation of state is supplied.

## Glossary

- Item:
  - id: local-prep-real-gases-compressibility-factor
  - title: Compressibility factor
  - definition: The dimensionless gas-state ratio pVm/(RT), equal to one for the ideal-gas model.
  - example: Z=0.98 is a two-percent departure of this ratio from one.
  - symbols:
    []
- Item:
  - id: local-prep-real-gases-second-virial
  - title: Second virial coefficient
  - definition: The temperature-dependent coefficient of the first inverse-molar-volume correction in the stated virial convention.
  - example: B has units L/mol when Vm is in L/mol.
  - symbols:
    []
- Item:
  - id: local-prep-real-gases-truncation
  - title: Series truncation
  - definition: Keeping selected expansion terms and omitting later ones under a declared approximation regime.
  - example: Z≈1+B/Vm neglects terms proportional to higher inverse powers of molar volume.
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
  - target: math:concept:first-law
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:fugacity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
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

- component id: component:real-gases
- renderer id: real-gases-visual-model
- renderer version: 1
- model id: real-gases-visual-model
- model revision: 1
- expression id: ast:real-gases:expression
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
      - case-1: Assigned B=-0.02, molar volume 1
      - case-2: Assigned B=-0.02, molar volume 0.5
      - case-3: Assigned B=0.02, molar volume 1
      - case-4: Recover a local virial coefficient
      - case-5: A dense extrapolation fails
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
  - A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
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
  - prompt: How can a declared correction reveal a departure from ideal-gas behavior?
  - answer: Real-gas models describe departures from the ideal relation using state information beyond temperature and molar volume alone. A low-density virial expansion represents one such departure; retaining only its first correction is an approximation whose neglected terms must remain small.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Assigned B=-0.02, molar volume 1
  - mapping: The coefficient and neglected-term premise are stipulated; this is not a validated gas-property prediction.
  - limitations: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - evidence kind: constructed_example
  - example ref: math:example:real-gases:case-1
- Item:
  - context: Assigned B=-0.02, molar volume 0.5
  - mapping: The coefficient and neglected-term premise are stipulated; this is not a validated gas-property prediction.
  - limitations: A small displayed correction alone does not independently bound all omitted terms. The supplied model is not an engineering correlation or source-verified material table.
  - evidence kind: constructed_example
  - example ref: math:example:real-gases:case-2

## Source Refs

- source:local-completion:real-gases

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:real-gases. [Original offline authoring: Real gases](). Locator: content/planning/local-physical-preparation-completion.json · real-gases. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
