---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:fugacity", "id": "math:concept:fugacity", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:fugacity", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1b0944a9c69c16bad4c47acdf5fd66d0f6602fd3c554f43858acb15d3beb36ed"}, "purpose": "How can a pressure-like variable retain the chemical-potential logarithm for a nonideal gas?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1b0944a9c69c16bad4c47acdf5fd66d0f6602fd3c554f43858acb15d3beb36ed", "status": "draft", "title": "Fugacity", "topics": ["mathematics", "thermodynamics", "fugacity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Fugacity

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:fugacity; revision 0.1.0-draft. Setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift. Expression: $f=\phi p,\qquad \mu-\mu^\circ=RT\ln(f/p^\circ)$. Conditions required for a defined value (a case may test their violation): A standard state is fixed consistently across the comparison. Pressure and fugacity are positive; ϕ is supplied independently for each state. No equation of state or phase-stability calculation is inferred. Scope: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.

## Schema Version

0.1.0

## Id

math:concept:fugacity

## Slug

fugacity

## Type

concept

## Title

Fugacity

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

- fugacity

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a pressure-like variable retain the chemical-potential logarithm for a nonideal gas?

## Meaning

Fugacity replaces pressure in a gas chemical-potential expression so that deviations from ideal behavior can be represented by a fugacity coefficient. The coefficient must come from a suitable state model or data; it is not inferred just by looking at pressure.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:chemical-potential
- depth:
  []

## Definition

- setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
- formal latex: f=\phi p,\qquad \mu-\mu^\circ=RT\ln(f/p^\circ)
- signature:
  - f: fugacity in pressure units
  - \phi: dimensionless fugacity coefficient
  - p: gas pressure
  - p^\circ: reference pressure
  - \mu-\mu^\circ: chemical-potential difference
  - RT: molar thermal-energy factor
- conditions:
  - A standard state is fixed consistently across the comparison.
  - Pressure and fugacity are positive; ϕ is supplied independently for each state.
  - No equation of state or phase-stability calculation is inferred.
- domain notes: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:fugacity

## Grammar

- pronunciation: Fugacity
- expression latex: f=\phi p,\qquad \mu-\mu^\circ=RT\ln(f/p^\circ)
- formation rule: Fugacity replaces pressure in a gas chemical-potential expression so that deviations from ideal behavior can be represented by a fugacity coefficient. The coefficient must come from a suitable state model or data; it is not inferred just by looking at pressure.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: f
    - role: fugacity in pressure units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \phi
    - role: dimensionless fugacity coefficient
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: gas pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p^\circ
    - role: reference pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu-\mu^\circ
    - role: chemical-potential difference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: RT
    - role: molar thermal-energy factor
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:fugacity:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: f=\phi p,\qquad \mu-\mu^\circ=RT\ln(f/p^\circ)
      - scope ref: scope:fugacity
  - scopes:
    - Item:
      - id: scope:fugacity
      - kind: guidedConcept
      - domain condition: A standard state is fixed consistently across the comparison. Pressure and fugacity are positive; ϕ is supplied independently for each state. No equation of state or phase-stability calculation is inferred.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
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
  - claim: The supplied coefficient compares fugacity with pressure.
  - status: author-derived guided explanation; review pending
  - conditions: A standard state is fixed consistently across the comparison. Pressure and fugacity are positive; ϕ is supplied independently for each state. No equation of state or phase-stability calculation is inferred.
  - derivation: \phi=f/p
- Item:
  - claim: Pressure times the coefficient gives a pressure-like state quantity.
  - status: author-derived guided explanation; review pending
  - conditions: A standard state is fixed consistently across the comparison. Pressure and fugacity are positive; ϕ is supplied independently for each state. No equation of state or phase-stability calculation is inferred.
  - derivation: f=\phi p
- Item:
  - claim: The dimensionless fugacity ratio enters the logarithm.
  - status: author-derived guided explanation; review pending
  - conditions: A standard state is fixed consistently across the comparison. Pressure and fugacity are positive; ϕ is supplied independently for each state. No equation of state or phase-stability calculation is inferred.
  - derivation: \mu-\mu^\circ=RT\ln(f/p^\circ)

## Examples

- Item:
  - id: math:example:fugacity:case-1
  - title: Pressure ratio 1, coefficient 0.8
  - role: original_guided_example
  - question: Pressure ratio 1, coefficient 0.8
  - setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
  - assumptions:
    - Use exactly the stated case givens: Assigned real-gas state: p/p°=1, fugacity coefficient ϕ=0.8; RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned real-gas state: p/p°=1, fugacity coefficient ϕ=0.8; RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: f/p^\circ=0.8(1)=0.8
      - reason: Multiply pressure by the independently assigned fugacity coefficient.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln(0.8)\approx-0.557859
      - reason: Use fugacity relative to the same standard pressure in the chemical-potential logarithm.
  - result:
    - conclusion: f/p°=0.8; chemical-potential shift ≈-0.557859 kJ/mol.
  - interpretation: The coefficient describes this supplied state only. Fugacity has pressure units and is not the probability of escape.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: f/p°=0.8; chemical-potential shift ≈-0.557859 kJ/mol.
  - limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A standard state is fixed consistently across the comparison.
    - Pressure and fugacity are positive; ϕ is supplied independently for each state.
    - No equation of state or phase-stability calculation is inferred.
- Item:
  - id: math:example:fugacity:case-2
  - title: Pressure ratio 2, coefficient 0.9
  - role: original_guided_example
  - question: Pressure ratio 2, coefficient 0.9
  - setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
  - assumptions:
    - Use exactly the stated case givens: Assigned real-gas state: p/p°=2, fugacity coefficient ϕ=0.9; RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned real-gas state: p/p°=2, fugacity coefficient ϕ=0.9; RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: f/p^\circ=0.9(2)=1.8
      - reason: Multiply pressure by the independently assigned fugacity coefficient.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln(1.8)\approx1.46947
      - reason: Use fugacity relative to the same standard pressure in the chemical-potential logarithm.
  - result:
    - conclusion: f/p°=1.8; chemical-potential shift ≈1.46947 kJ/mol.
  - interpretation: The coefficient describes this supplied state only. Fugacity has pressure units and is not the probability of escape.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: f/p°=1.8; chemical-potential shift ≈1.46947 kJ/mol.
  - limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A standard state is fixed consistently across the comparison.
    - Pressure and fugacity are positive; ϕ is supplied independently for each state.
    - No equation of state or phase-stability calculation is inferred.
- Item:
  - id: math:example:fugacity:case-3
  - title: Pressure ratio 4, coefficient 1.1
  - role: original_guided_example
  - question: Pressure ratio 4, coefficient 1.1
  - setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
  - assumptions:
    - Use exactly the stated case givens: Assigned real-gas state: p/p°=4, fugacity coefficient ϕ=1.1; RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned real-gas state: p/p°=4, fugacity coefficient ϕ=1.1; RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: f/p^\circ=1.1(4)=4.4
      - reason: Multiply pressure by the independently assigned fugacity coefficient.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln(4.4)\approx3.70401
      - reason: Use fugacity relative to the same standard pressure in the chemical-potential logarithm.
  - result:
    - conclusion: f/p°=4.4; chemical-potential shift ≈3.70401 kJ/mol.
  - interpretation: The coefficient describes this supplied state only. Fugacity has pressure units and is not the probability of escape.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: f/p°=4.4; chemical-potential shift ≈3.70401 kJ/mol.
  - limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A standard state is fixed consistently across the comparison.
    - Pressure and fugacity are positive; ϕ is supplied independently for each state.
    - No equation of state or phase-stability calculation is inferred.
- Item:
  - id: math:example:fugacity:case-4
  - title: Infer a coefficient from a free-energy shift
  - role: original_guided_example
  - question: Infer a coefficient from a free-energy shift
  - setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
  - assumptions:
    - Use exactly the stated case givens: Supplied gas state has p/p°=2 and μ−μ°=0 at fixed T; the same standard state defines μ−μ°=RT ln(f/p°).
  - inputs:
    - description: Supplied gas state has p/p°=2 and μ−μ°=0 at fixed T; the same standard state defines μ−μ°=RT ln(f/p°).
  - steps:
    - Item:
      - index: 1
      - expression: \ln(f/p^\circ)=0\ \Rightarrow\ f/p^\circ=1
      - reason: An unchanged chemical potential fixes the fugacity ratio.
    - Item:
      - index: 2
      - expression: \phi=(f/p^\circ)/(p/p^\circ)=1/2=0.5
      - reason: Divide the inferred fugacity by mechanical pressure.
  - result:
    - conclusion: Required fugacity coefficient 0.5.
  - interpretation: The inverse calculation uses independently supplied free-energy information; pressure alone could not determine this coefficient.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required fugacity coefficient 0.5.
  - limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A standard state is fixed consistently across the comparison.
    - Pressure and fugacity are positive; ϕ is supplied independently for each state.
    - No equation of state or phase-stability calculation is inferred.
- Item:
  - id: math:example:fugacity:case-5
  - title: Check the ideal-gas limit
  - role: original_guided_example
  - question: Check the ideal-gas limit
  - setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
  - assumptions:
    - Use exactly the stated case givens: Assigned limiting coefficient ϕ=1 at pressure ratio p/p°=3 and RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned limiting coefficient ϕ=1 at pressure ratio p/p°=3 and RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: f/p^\circ=1(3)=3
      - reason: Fugacity equals pressure in this ideal limit.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln3\approx2.74653
      - reason: The fugacity expression reduces to the ideal-gas pressure expression.
  - result:
    - conclusion: Chemical-potential shift approximately 2.74653 kJ/mol.
  - interpretation: The ideal-limit check tests consistency of the representation, not ideality of every real gas state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift approximately 2.74653 kJ/mol.
  - limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A standard state is fixed consistently across the comparison.
    - Pressure and fugacity are positive; ϕ is supplied independently for each state.
    - No equation of state or phase-stability calculation is inferred.

## Glossary

- Item:
  - id: local-fugacity-fugacity-coefficient
  - title: Fugacity coefficient
  - definition: The dimensionless ratio of gas fugacity to pressure for a specified state.
  - example: ϕ=0.8 at p=1 pressure unit gives f=0.8 pressure units.
  - symbols:
    []
- Item:
  - id: local-fugacity-pressure-like
  - title: Pressure-like state quantity
  - definition: A state quantity carrying pressure dimensions while serving a thermodynamic role distinct from mechanical pressure.
  - example: Fugacity f and pressure p share units but need not have the same value.
  - symbols:
    []
- Item:
  - id: local-fugacity-gas-nonideality
  - title: Gas nonideality
  - definition: Departure of a gas state from the chosen ideal-gas model.
  - example: A fugacity coefficient different from one encodes one thermodynamic departure.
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

- component id: component:fugacity
- renderer id: fugacity-visual-model
- renderer version: 1
- model id: fugacity-visual-model
- model revision: 1
- expression id: ast:fugacity:expression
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
      - case-1: Pressure ratio 1, coefficient 0.8
      - case-2: Pressure ratio 2, coefficient 0.9
      - case-3: Pressure ratio 4, coefficient 1.1
      - case-4: Infer a coefficient from a free-energy shift
      - case-5: Check the ideal-gas limit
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
  - Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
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
  - prompt: How can a pressure-like variable retain the chemical-potential logarithm for a nonideal gas?
  - answer: Fugacity replaces pressure in a gas chemical-potential expression so that deviations from ideal behavior can be represented by a fugacity coefficient. The coefficient must come from a suitable state model or data; it is not inferred just by looking at pressure.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Pressure ratio 1, coefficient 0.8
  - mapping: The coefficient describes this supplied state only. Fugacity has pressure units and is not the probability of escape.
  - limitations: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - evidence kind: constructed_example
  - example ref: math:example:fugacity:case-1
- Item:
  - context: Pressure ratio 2, coefficient 0.9
  - mapping: The coefficient describes this supplied state only. Fugacity has pressure units and is not the probability of escape.
  - limitations: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
  - evidence kind: constructed_example
  - example ref: math:example:fugacity:case-2

## Source Refs

- source:local-completion:fugacity

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:fugacity. [Original offline authoring: Fugacity](). Locator: content/planning/local-physical-completion.json · fugacity. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
