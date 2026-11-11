---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:equilibrium-constants", "id": "math:concept:equilibrium-constants", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:equilibrium-constants", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e0356c4348ebd64f9ba74530a3f68d3419dd44bc0173b51add0d10358856bcca"}, "purpose": "How does a reaction quotient know which direction lowers free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e0356c4348ebd64f9ba74530a3f68d3419dd44bc0173b51add0d10358856bcca", "status": "draft", "title": "Equilibrium constants", "topics": ["mathematics", "thermodynamics", "equilibrium constants"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Equilibrium constants

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:equilibrium-constants; revision 0.1.0-draft. Setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature. Expression: $\Delta_rG=\Delta_rG^\circ+RT\ln Q,\qquad K=\exp[-\Delta_rG^\circ/(RT)]$. Conditions required for a defined value (a case may test their violation): Temperature, pressure and reaction stoichiometric convention remain fixed. Activities and their standard states are consistently defined. The examples use A⇌B so Q=aB/aA. Scope: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.

## Schema Version

0.1.0

## Id

math:concept:equilibrium-constants

## Slug

equilibrium-constants

## Type

concept

## Title

Equilibrium constants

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

- equilibrium constants

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a reaction quotient know which direction lowers free energy?

## Meaning

For a reaction written with a fixed stoichiometric convention, the reaction Gibbs-energy change equals a standard-state contribution plus RT times the logarithm of the activity quotient. At equilibrium this change is zero, defining a dimensionless equilibrium constant.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:chemical-potential
  - math:concept:activity
- depth:
  []

## Definition

- setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
- formal latex: \Delta_rG=\Delta_rG^\circ+RT\ln Q,\qquad K=\exp[-\Delta_rG^\circ/(RT)]
- signature:
  - \Delta rG: reaction Gibbs-energy change per mole of reaction as written
  - \Delta rG^\circ: standard-state reaction Gibbs-energy change
  - Q: dimensionless reaction activity quotient
  - K: dimensionless equilibrium constant
  - RT: molar thermal-energy factor
- conditions:
  - Temperature, pressure and reaction stoichiometric convention remain fixed.
  - Activities and their standard states are consistently defined.
  - The examples use A⇌B so Q=aB/aA.
- domain notes: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:equilibrium-constants

## Grammar

- pronunciation: Equilibrium constants
- expression latex: \Delta_rG=\Delta_rG^\circ+RT\ln Q,\qquad K=\exp[-\Delta_rG^\circ/(RT)]
- formation rule: For a reaction written with a fixed stoichiometric convention, the reaction Gibbs-energy change equals a standard-state contribution plus RT times the logarithm of the activity quotient. At equilibrium this change is zero, defining a dimensionless equilibrium constant.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta_rG
    - role: reaction Gibbs-energy change per mole of reaction as written
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta_rG^\circ
    - role: standard-state reaction Gibbs-energy change
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q
    - role: dimensionless reaction activity quotient
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: K
    - role: dimensionless equilibrium constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: RT
    - role: molar thermal-energy factor
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:equilibrium-constants:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta_rG=\Delta_rG^\circ+RT\ln Q,\qquad K=\exp[-\Delta_rG^\circ/(RT)]
      - scope ref: scope:equilibrium-constants
  - scopes:
    - Item:
      - id: scope:equilibrium-constants
      - kind: guidedConcept
      - domain condition: Temperature, pressure and reaction stoichiometric convention remain fixed. Activities and their standard states are consistently defined. The examples use A⇌B so Q=aB/aA.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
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
  - claim: Use activities rather than dimensioned concentrations without normalization.
  - status: author-derived guided explanation; review pending
  - conditions: Temperature, pressure and reaction stoichiometric convention remain fixed. Activities and their standard states are consistently defined. The examples use A⇌B so Q=aB/aA.
  - derivation: Q=a_B/a_A
- Item:
  - claim: The current quotient changes the reaction Gibbs-energy difference.
  - status: author-derived guided explanation; review pending
  - conditions: Temperature, pressure and reaction stoichiometric convention remain fixed. Activities and their standard states are consistently defined. The examples use A⇌B so Q=aB/aA.
  - derivation: \Delta_rG=\Delta_rG^\circ+RT\ln Q
- Item:
  - claim: Zero reaction free-energy change fixes the equilibrium quotient.
  - status: author-derived guided explanation; review pending
  - conditions: Temperature, pressure and reaction stoichiometric convention remain fixed. Activities and their standard states are consistently defined. The examples use A⇌B so Q=aB/aA.
  - derivation: \Delta_rG=0\ \Rightarrow\ Q=K

## Examples

- Item:
  - id: math:example:equilibrium-constants:case-1
  - title: Standard change -2.5, quotient 1
  - role: original_guided_example
  - question: Standard change -2.5, quotient 1
  - setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical A⇌B; Q=aB/aA=1; ΔrG°=-2.5 kJ/mol, RT=2.5 kJ/mol at fixed T and p.
  - inputs:
    - description: Hypothetical A⇌B; Q=aB/aA=1; ΔrG°=-2.5 kJ/mol, RT=2.5 kJ/mol at fixed T and p.
  - steps:
    - Item:
      - index: 1
      - expression: K=\exp(-(-2.5)/2.5)\approx2.71828
      - reason: Determine the dimensionless equilibrium activity ratio.
    - Item:
      - index: 2
      - expression: \Delta_rG=-2.5+2.5\ln(1)\approx-2.5
      - reason: Evaluate the reaction Gibbs-energy change at the supplied state.
  - result:
    - conclusion: K≈2.71828; ΔrG≈-2.5 kJ/mol.
  - interpretation: The forward reaction direction lowers Gibbs energy under the stated conditions. This sign does not specify a reaction rate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: K≈2.71828; ΔrG≈-2.5 kJ/mol.
  - limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Temperature, pressure and reaction stoichiometric convention remain fixed.
    - Activities and their standard states are consistently defined.
    - The examples use A⇌B so Q=aB/aA.
- Item:
  - id: math:example:equilibrium-constants:case-2
  - title: Standard change 2.5, quotient 1
  - role: original_guided_example
  - question: Standard change 2.5, quotient 1
  - setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical A⇌B; Q=aB/aA=1; ΔrG°=2.5 kJ/mol, RT=2.5 kJ/mol at fixed T and p.
  - inputs:
    - description: Hypothetical A⇌B; Q=aB/aA=1; ΔrG°=2.5 kJ/mol, RT=2.5 kJ/mol at fixed T and p.
  - steps:
    - Item:
      - index: 1
      - expression: K=\exp(-(2.5)/2.5)\approx0.367879
      - reason: Determine the dimensionless equilibrium activity ratio.
    - Item:
      - index: 2
      - expression: \Delta_rG=2.5+2.5\ln(1)\approx2.5
      - reason: Evaluate the reaction Gibbs-energy change at the supplied state.
  - result:
    - conclusion: K≈0.367879; ΔrG≈2.5 kJ/mol.
  - interpretation: The reverse reaction direction lowers Gibbs energy under the stated conditions. This sign does not specify a reaction rate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: K≈0.367879; ΔrG≈2.5 kJ/mol.
  - limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Temperature, pressure and reaction stoichiometric convention remain fixed.
    - Activities and their standard states are consistently defined.
    - The examples use A⇌B so Q=aB/aA.
- Item:
  - id: math:example:equilibrium-constants:case-3
  - title: Standard change 0, quotient 1
  - role: original_guided_example
  - question: Standard change 0, quotient 1
  - setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical A⇌B; Q=aB/aA=1; ΔrG°=0 kJ/mol, RT=2.5 kJ/mol at fixed T and p.
  - inputs:
    - description: Hypothetical A⇌B; Q=aB/aA=1; ΔrG°=0 kJ/mol, RT=2.5 kJ/mol at fixed T and p.
  - steps:
    - Item:
      - index: 1
      - expression: K=\exp(-(0)/2.5)\approx1
      - reason: Determine the dimensionless equilibrium activity ratio.
    - Item:
      - index: 2
      - expression: \Delta_rG=0+2.5\ln(1)\approx0
      - reason: Evaluate the reaction Gibbs-energy change at the supplied state.
  - result:
    - conclusion: K≈1; ΔrG≈0 kJ/mol.
  - interpretation: The supplied state is at equilibrium for this reaction coordinate. This sign does not specify a reaction rate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: K≈1; ΔrG≈0 kJ/mol.
  - limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Temperature, pressure and reaction stoichiometric convention remain fixed.
    - Activities and their standard states are consistently defined.
    - The examples use A⇌B so Q=aB/aA.
- Item:
  - id: math:example:equilibrium-constants:case-4
  - title: Recover the standard free energy
  - role: original_guided_example
  - question: Recover the standard free energy
  - setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
  - assumptions:
    - Use exactly the stated case givens: For a specified reaction and temperature, supplied dimensionless K=4 and RT=2.5 kJ/mol.
  - inputs:
    - description: For a specified reaction and temperature, supplied dimensionless K=4 and RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta_rG^\circ=-RT\ln K
      - reason: Invert the equilibrium-constant relation.
    - Item:
      - index: 2
      - expression: \Delta_rG^\circ=-2.5\ln4\approx-3.46574
      - reason: Use the dimensionless constant inside the logarithm.
  - result:
    - conclusion: Standard reaction Gibbs-energy change approximately −3.46574 kJ/mol of reaction.
  - interpretation: A favorable standard-state change does not determine the sign at every actual composition; Q still matters.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Standard reaction Gibbs-energy change approximately −3.46574 kJ/mol of reaction.
  - limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Temperature, pressure and reaction stoichiometric convention remain fixed.
    - Activities and their standard states are consistently defined.
    - The examples use A⇌B so Q=aB/aA.
- Item:
  - id: math:example:equilibrium-constants:case-5
  - title: Rewrite the same reaction twice as large
  - role: original_guided_example
  - question: Rewrite the same reaction twice as large
  - setting: A fictional single-step conversion A⇌B compares its supplied activity ratio with the ratio favored at the stated temperature.
  - assumptions:
    - Use exactly the stated case givens: Original A⇌B has K=3; rewrite it as 2A⇌2B at the same temperature.
  - inputs:
    - description: Original A⇌B has K=3; rewrite it as 2A⇌2B at the same temperature.
  - steps:
    - Item:
      - index: 1
      - expression: Q_{\mathrm{new}}=(a_B/a_A)^2=Q_{\mathrm{old}}^2
      - reason: Doubling stoichiometric coefficients doubles all quotient exponents.
    - Item:
      - index: 2
      - expression: K_{\mathrm{new}}=3^2=9
      - reason: Evaluate the rewritten quotient at the same equilibrium state.
  - result:
    - conclusion: The rewritten reaction has K=9.
  - interpretation: The physical equilibrium state is unchanged; the numerical constant depends on how the reaction is written.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The rewritten reaction has K=9.
  - limits: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Temperature, pressure and reaction stoichiometric convention remain fixed.
    - Activities and their standard states are consistently defined.
    - The examples use A⇌B so Q=aB/aA.

## Glossary

- Item:
  - id: local-equilibrium-constants-reaction-quotient
  - title: Reaction quotient
  - definition: The dimensionless product of activities raised to reaction stoichiometric powers.
  - example: For A⇌B, Q=aB/aA.
  - symbols:
    []
- Item:
  - id: local-equilibrium-constants-equilibrium-constant
  - title: Thermodynamic equilibrium constant
  - definition: The value of the reaction activity quotient at equilibrium for a specified temperature and reaction convention.
  - example: If ΔrG°=0, then K=1.
  - symbols:
    []
- Item:
  - id: local-equilibrium-constants-reaction-direction
  - title: Free-energy direction
  - definition: The sign-based direction in which the stated reaction lowers Gibbs energy under specified conditions.
  - example: Negative ΔrG favors forward progress thermodynamically without giving its speed.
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
- Item:
  - target: math:concept:activity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:equilibrium-constants
- renderer id: equilibrium-constants-visual-model
- renderer version: 1
- model id: equilibrium-constants-visual-model
- model revision: 1
- expression id: ast:equilibrium-constants:expression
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
      - case-1: Standard change -2.5, quotient 1
      - case-2: Standard change 2.5, quotient 1
      - case-3: Standard change 0, quotient 1
      - case-4: Recover the standard free energy
      - case-5: Rewrite the same reaction twice as large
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
  - An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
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
  - prompt: How does a reaction quotient know which direction lowers free energy?
  - answer: For a reaction written with a fixed stoichiometric convention, the reaction Gibbs-energy change equals a standard-state contribution plus RT times the logarithm of the activity quotient. At equilibrium this change is zero, defining a dimensionless equilibrium constant.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Standard change -2.5, quotient 1
  - mapping: The forward reaction direction lowers Gibbs energy under the stated conditions. This sign does not specify a reaction rate.
  - limitations: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - evidence kind: constructed_example
  - example ref: math:example:equilibrium-constants:case-1
- Item:
  - context: Standard change 2.5, quotient 1
  - mapping: The reverse reaction direction lowers Gibbs energy under the stated conditions. This sign does not specify a reaction rate.
  - limitations: An equilibrium constant is temperature dependent in general. This card neither computes kinetics nor assumes equilibrium is reached instantly.
  - evidence kind: constructed_example
  - example ref: math:example:equilibrium-constants:case-2

## Source Refs

- source:local-completion:equilibrium-constants

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:equilibrium-constants. [Original offline authoring: Equilibrium constants](). Locator: content/planning/local-physical-completion.json · equilibrium-constants. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
