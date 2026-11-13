---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:chemical-potential", "id": "math:concept:chemical-potential", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:chemical-potential", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "669457f516572717343379a9d7e16943dbbc87bb2b8099058a948ee44c3d08a8"}, "purpose": "What is the free-energy cost of adding a little more of one species?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "669457f516572717343379a9d7e16943dbbc87bb2b8099058a948ee44c3d08a8", "status": "draft", "title": "Chemical potential", "topics": ["mathematics", "thermodynamics", "chemical potential"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Chemical potential

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:chemical-potential; revision 0.1.0-draft. Setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed. Expression: $\mu_i=\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_{j\ne i}},\qquad \mu=\mu^\circ+RT\ln(p/p^\circ)$. Conditions required for a defined value (a case may test their violation): Pressure-logarithm examples assume a single ideal-gas species at fixed temperature. The logarithm argument is dimensionless and positive. Partial derivatives hold the displayed state variables and other amounts fixed. Scope: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.

## Schema Version

0.1.0

## Id

math:concept:chemical-potential

## Slug

chemical-potential

## Type

concept

## Title

Chemical potential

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

- chemical potential

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

What is the free-energy cost of adding a little more of one species?

## Meaning

Chemical potential is the change of Gibbs energy with the amount of one component at fixed temperature, pressure and other component amounts. In the ideal-gas model, pressure changes that molar free-energy contribution logarithmically relative to a declared standard state.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
- formal latex: \mu_i=\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_{j\ne i}},\qquad \mu=\mu^\circ+RT\ln(p/p^\circ)
- signature:
  - \mu i: chemical potential of component i
  - G: Gibbs energy
  - n i: moles of component i
  - T: absolute temperature
  - p: pressure
  - p^\circ: standard-state pressure
  - R: molar gas constant
  - \mu^\circ: chemical potential of the declared standard state
- conditions:
  - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
  - The logarithm argument is dimensionless and positive.
  - Partial derivatives hold the displayed state variables and other amounts fixed.
- domain notes: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:chemical-potential

## Grammar

- pronunciation: Chemical potential
- expression latex: \mu_i=\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_{j\ne i}},\qquad \mu=\mu^\circ+RT\ln(p/p^\circ)
- formation rule: Chemical potential is the change of Gibbs energy with the amount of one component at fixed temperature, pressure and other component amounts. In the ideal-gas model, pressure changes that molar free-energy contribution logarithmically relative to a declared standard state.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mu_i
    - role: chemical potential of component i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: G
    - role: Gibbs energy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_i
    - role: moles of component i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p^\circ
    - role: standard-state pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R
    - role: molar gas constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu^\circ
    - role: chemical potential of the declared standard state
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:chemical-potential:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mu_i=\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_{j\ne i}},\qquad \mu=\mu^\circ+RT\ln(p/p^\circ)
      - scope ref: scope:chemical-potential
  - scopes:
    - Item:
      - id: scope:chemical-potential
      - kind: guidedConcept
      - domain condition: Pressure-logarithm examples assume a single ideal-gas species at fixed temperature. The logarithm argument is dimensionless and positive. Partial derivatives hold the displayed state variables and other amounts fixed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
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
  - claim: The Gibbs-energy derivative defines the molar contribution.
  - status: author-derived guided explanation; review pending
  - conditions: Pressure-logarithm examples assume a single ideal-gas species at fixed temperature. The logarithm argument is dimensionless and positive. Partial derivatives hold the displayed state variables and other amounts fixed.
  - derivation: \mu_i=(\partial G/\partial n_i)_{T,p,n_{j\ne i}}
- Item:
  - claim: Ideal-gas pressure enters as a dimensionless ratio.
  - status: author-derived guided explanation; review pending
  - conditions: Pressure-logarithm examples assume a single ideal-gas species at fixed temperature. The logarithm argument is dimensionless and positive. Partial derivatives hold the displayed state variables and other amounts fixed.
  - derivation: \ln(p/p^\circ)
- Item:
  - claim: RT scales the logarithmic difference.
  - status: author-derived guided explanation; review pending
  - conditions: Pressure-logarithm examples assume a single ideal-gas species at fixed temperature. The logarithm argument is dimensionless and positive. Partial derivatives hold the displayed state variables and other amounts fixed.
  - derivation: \mu-\mu^\circ=RT\ln(p/p^\circ)

## Examples

- Item:
  - id: math:example:chemical-potential:case-1
  - title: Pressure ratio e^-2
  - role: original_guided_example
  - question: Pressure ratio e^-2
  - setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
  - assumptions:
    - Use exactly the stated case givens: Ideal-gas species at fixed T; assigned RT=2.5 kJ/mol, μ°=0 in this ledger; p/p°=e^-2≈0.135335.
  - inputs:
    - description: Ideal-gas species at fixed T; assigned RT=2.5 kJ/mol, μ°=0 in this ledger; p/p°=e^-2≈0.135335.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p/p^\circ)=\ln(e^{-2})=-2
      - reason: Use the dimensionless pressure ratio relative to the declared standard state.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5(-2)=-5
      - reason: Multiply the logarithm by RT in molar energy units.
  - result:
    - conclusion: Chemical-potential shift -5 kJ/mol.
  - interpretation: Higher pressure raises this ideal-gas chemical potential at fixed temperature. The reference zero is a bookkeeping choice, not a claim of zero absolute energy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift -5 kJ/mol.
  - limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
    - The logarithm argument is dimensionless and positive.
    - Partial derivatives hold the displayed state variables and other amounts fixed.
- Item:
  - id: math:example:chemical-potential:case-2
  - title: Pressure ratio e^-1
  - role: original_guided_example
  - question: Pressure ratio e^-1
  - setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
  - assumptions:
    - Use exactly the stated case givens: Ideal-gas species at fixed T; assigned RT=2.5 kJ/mol, μ°=0 in this ledger; p/p°=e^-1≈0.367879.
  - inputs:
    - description: Ideal-gas species at fixed T; assigned RT=2.5 kJ/mol, μ°=0 in this ledger; p/p°=e^-1≈0.367879.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p/p^\circ)=\ln(e^{-1})=-1
      - reason: Use the dimensionless pressure ratio relative to the declared standard state.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5(-1)=-2.5
      - reason: Multiply the logarithm by RT in molar energy units.
  - result:
    - conclusion: Chemical-potential shift -2.5 kJ/mol.
  - interpretation: Higher pressure raises this ideal-gas chemical potential at fixed temperature. The reference zero is a bookkeeping choice, not a claim of zero absolute energy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift -2.5 kJ/mol.
  - limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
    - The logarithm argument is dimensionless and positive.
    - Partial derivatives hold the displayed state variables and other amounts fixed.
- Item:
  - id: math:example:chemical-potential:case-3
  - title: Pressure ratio e^0
  - role: original_guided_example
  - question: Pressure ratio e^0
  - setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
  - assumptions:
    - Use exactly the stated case givens: Ideal-gas species at fixed T; assigned RT=2.5 kJ/mol, μ°=0 in this ledger; p/p°=e^0≈1.
  - inputs:
    - description: Ideal-gas species at fixed T; assigned RT=2.5 kJ/mol, μ°=0 in this ledger; p/p°=e^0≈1.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p/p^\circ)=\ln(e^{0})=0
      - reason: Use the dimensionless pressure ratio relative to the declared standard state.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5(0)=0
      - reason: Multiply the logarithm by RT in molar energy units.
  - result:
    - conclusion: Chemical-potential shift 0 kJ/mol.
  - interpretation: Higher pressure raises this ideal-gas chemical potential at fixed temperature. The reference zero is a bookkeeping choice, not a claim of zero absolute energy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical-potential shift 0 kJ/mol.
  - limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
    - The logarithm argument is dimensionless and positive.
    - Partial derivatives hold the displayed state variables and other amounts fixed.
- Item:
  - id: math:example:chemical-potential:case-4
  - title: Double pressure from any reference state
  - role: original_guided_example
  - question: Double pressure from any reference state
  - setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
  - assumptions:
    - Use exactly the stated case givens: Ideal gas at fixed T, assigned RT=2.5 kJ/mol; compare p₂=2p₁, with both pressures positive.
  - inputs:
    - description: Ideal gas at fixed T, assigned RT=2.5 kJ/mol; compare p₂=2p₁, with both pressures positive.
  - steps:
    - Item:
      - index: 1
      - expression: \mu_2-\mu_1=RT\ln(p_2/p_1)
      - reason: Subtract two expressions using the same standard state.
    - Item:
      - index: 2
      - expression: \mu_2-\mu_1=2.5\ln2\approx1.73287
      - reason: Only the pressure ratio remains.
  - result:
    - conclusion: Chemical potential increases by approximately 1.73287 kJ/mol.
  - interpretation: The same ideal-gas pressure doubling gives the same shift at this temperature, whatever the common standard-state zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Chemical potential increases by approximately 1.73287 kJ/mol.
  - limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
    - The logarithm argument is dimensionless and positive.
    - Partial derivatives hold the displayed state variables and other amounts fixed.
- Item:
  - id: math:example:chemical-potential:case-5
  - title: Recover a pressure ratio
  - role: original_guided_example
  - question: Recover a pressure ratio
  - setting: A fictional ideal-gas state ledger compares the same species at several pressure ratios while temperature stays fixed.
  - assumptions:
    - Use exactly the stated case givens: Ideal gas at fixed T with RT=2.5 kJ/mol has supplied chemical-potential difference μ₂−μ₁=5 kJ/mol.
  - inputs:
    - description: Ideal gas at fixed T with RT=2.5 kJ/mol has supplied chemical-potential difference μ₂−μ₁=5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: \ln(p_2/p_1)=5/2.5=2
      - reason: Divide the molar-energy difference by RT.
    - Item:
      - index: 2
      - expression: p_2/p_1=e^2\approx7.38906
      - reason: Invert the logarithm.
  - result:
    - conclusion: Required ideal-gas pressure ratio approximately 7.38906.
  - interpretation: This inverse relation needs the same species, temperature and ideal-gas convention at both states.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required ideal-gas pressure ratio approximately 7.38906.
  - limits: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pressure-logarithm examples assume a single ideal-gas species at fixed temperature.
    - The logarithm argument is dimensionless and positive.
    - Partial derivatives hold the displayed state variables and other amounts fixed.

## Glossary

- Item:
  - id: local-chemical-potential-component
  - title: Thermodynamic component
  - definition: A chemically specified constituent whose amount can be tracked in the state model.
  - example: A gas-mixture ledger tracks the mole amount of each species.
  - symbols:
    []
- Item:
  - id: local-chemical-potential-standard-state
  - title: Standard state
  - definition: A declared reference state used to define a chemical-potential or activity comparison.
  - example: p° supplies the reference pressure in ln(p/p°).
  - symbols:
    []
- Item:
  - id: local-chemical-potential-partial-molar-gibbs
  - title: Partial molar Gibbs energy
  - definition: The Gibbs-energy derivative with respect to one component amount at fixed T, p and other amounts.
  - example: That derivative is the component chemical potential.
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

- component id: component:chemical-potential
- renderer id: chemical-potential-visual-model
- renderer version: 1
- model id: chemical-potential-visual-model
- model revision: 1
- expression id: ast:chemical-potential:expression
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
      - case-1: Pressure ratio e^-2
      - case-2: Pressure ratio e^-1
      - case-3: Pressure ratio e^0
      - case-4: Double pressure from any reference state
      - case-5: Recover a pressure ratio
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
  - The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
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
  - prompt: What is the free-energy cost of adding a little more of one species?
  - answer: Chemical potential is the change of Gibbs energy with the amount of one component at fixed temperature, pressure and other component amounts. In the ideal-gas model, pressure changes that molar free-energy contribution logarithmically relative to a declared standard state.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Pressure ratio e^-2
  - mapping: Higher pressure raises this ideal-gas chemical potential at fixed temperature. The reference zero is a bookkeeping choice, not a claim of zero absolute energy.
  - limitations: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - evidence kind: constructed_example
  - example ref: math:example:chemical-potential:case-1
- Item:
  - context: Pressure ratio e^-1
  - mapping: Higher pressure raises this ideal-gas chemical potential at fixed temperature. The reference zero is a bookkeeping choice, not a claim of zero absolute energy.
  - limitations: The ideal-gas logarithm is not a universal formula for all phases. Actual standard-state values and nonideality require independent thermodynamic information.
  - evidence kind: constructed_example
  - example ref: math:example:chemical-potential:case-2

## Source Refs

- source:local-completion:chemical-potential

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:chemical-potential. [Original offline authoring: Chemical potential](). Locator: content/planning/local-physical-completion.json · chemical-potential. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
