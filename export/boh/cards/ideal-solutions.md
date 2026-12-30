---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:ideal-solutions", "id": "math:concept:ideal-solutions", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:ideal-solutions", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "910805abe01aecbc43040d544c99c18690ccfe8d941b4809a54de0b8ecb6ca5c"}, "purpose": "What makes an ideal mixture favor mixing?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "910805abe01aecbc43040d544c99c18690ccfe8d941b4809a54de0b8ecb6ca5c", "status": "draft", "title": "Ideal solutions", "topics": ["mathematics", "thermodynamics", "ideal solutions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Ideal solutions

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:ideal-solutions; revision 0.1.0-draft. Setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture. Expression: $\mu_i=\mu_i^*+RT\ln x_i,\qquad \Delta G_{\mathrm{mix}}=nRT\sum_i x_i\ln x_i$. Conditions required for a defined value (a case may test their violation): One homogeneous ideal solution with consistent pure-component standard states. Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints. No material identity or real mixture ideality is claimed. Scope: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.

## Schema Version

0.1.0

## Id

math:concept:ideal-solutions

## Slug

ideal-solutions

## Type

concept

## Title

Ideal solutions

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

- ideal solutions

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

What makes an ideal mixture favor mixing?

## Meaning

An ideal solution assigns each component activity equal to its mole fraction under the pure-component standard-state convention. Its Gibbs energy of mixing has a logarithmic composition form; this ideal model has no enthalpy of mixing when that ideality is maintained over the temperature range.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:solutions
  - math:concept:chemical-potential
- depth:
  []

## Definition

- setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
- formal latex: \mu_i=\mu_i^*+RT\ln x_i,\qquad \Delta G_{\mathrm{mix}}=nRT\sum_i x_i\ln x_i
- signature:
  - \mu i: component chemical potential
  - \mu i^*: pure-component standard chemical potential
  - x i: component mole fraction
  - n: total moles
  - RT: molar thermal-energy factor
  - \Delta G {\mathrm{mix}}: Gibbs energy change on mixing
  - a i: component i activity in the declared ideal-solution convention
- conditions:
  - One homogeneous ideal solution with consistent pure-component standard states.
  - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
  - No material identity or real mixture ideality is claimed.
- domain notes: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:ideal-solutions

## Grammar

- pronunciation: Ideal solutions
- expression latex: \mu_i=\mu_i^*+RT\ln x_i,\qquad \Delta G_{\mathrm{mix}}=nRT\sum_i x_i\ln x_i
- formation rule: An ideal solution assigns each component activity equal to its mole fraction under the pure-component standard-state convention. Its Gibbs energy of mixing has a logarithmic composition form; this ideal model has no enthalpy of mixing when that ideality is maintained over the temperature range.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mu_i
    - role: component chemical potential
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu_i^*
    - role: pure-component standard chemical potential
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_i
    - role: component mole fraction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: total moles
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: RT
    - role: molar thermal-energy factor
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta G_{\mathrm{mix}}
    - role: Gibbs energy change on mixing
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a_i
    - role: component i activity in the declared ideal-solution convention
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:ideal-solutions:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mu_i=\mu_i^*+RT\ln x_i,\qquad \Delta G_{\mathrm{mix}}=nRT\sum_i x_i\ln x_i
      - scope ref: scope:ideal-solutions
  - scopes:
    - Item:
      - id: scope:ideal-solutions
      - kind: guidedConcept
      - domain condition: One homogeneous ideal solution with consistent pure-component standard states. Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints. No material identity or real mixture ideality is claimed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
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
  - claim: Ideal activity equals mole fraction under this convention.
  - status: author-derived guided explanation; review pending
  - conditions: One homogeneous ideal solution with consistent pure-component standard states. Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints. No material identity or real mixture ideality is claimed.
  - derivation: a_i=x_i
- Item:
  - claim: Each component contributes its share times its logarithm.
  - status: author-derived guided explanation; review pending
  - conditions: One homogeneous ideal solution with consistent pure-component standard states. Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints. No material identity or real mixture ideality is claimed.
  - derivation: \sum_i x_i\ln x_i
- Item:
  - claim: Multiplication by nRT restores total energy units.
  - status: author-derived guided explanation; review pending
  - conditions: One homogeneous ideal solution with consistent pure-component standard states. Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints. No material identity or real mixture ideality is claimed.
  - derivation: \Delta G_{\mathrm{mix}}=nRT\sum_i x_i\ln x_i

## Examples

- Item:
  - id: math:example:ideal-solutions:case-1
  - title: Composition xA=0
  - role: original_guided_example
  - question: Composition xA=0
  - setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
  - assumptions:
    - Use exactly the stated case givens: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0; compare with separated pure components at the same T and p.
  - inputs:
    - description: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0; compare with separated pure components at the same T and p.
  - steps:
    - Item:
      - index: 1
      - expression: B=0\approx0
      - reason: Evaluate the composition entropy factor using the continuous limit 0 ln 0=0.
    - Item:
      - index: 2
      - expression: \Delta G_{\mathrm{mix}}=1(2.5)(0)\approx0
      - reason: Scale the dimensionless composition factor by nRT.
  - result:
    - conclusion: Gibbs energy of mixing ≈0 kJ.
  - interpretation: A pure endpoint has no mixing contribution.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Gibbs energy of mixing ≈0 kJ.
  - limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One homogeneous ideal solution with consistent pure-component standard states.
    - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
    - No material identity or real mixture ideality is claimed.
- Item:
  - id: math:example:ideal-solutions:case-2
  - title: Composition xA=0.25
  - role: original_guided_example
  - question: Composition xA=0.25
  - setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
  - assumptions:
    - Use exactly the stated case givens: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.25; compare with separated pure components at the same T and p.
  - inputs:
    - description: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.25; compare with separated pure components at the same T and p.
  - steps:
    - Item:
      - index: 1
      - expression: B=0.25\ln(0.25)+0.75\ln(0.75)\approx-0.562335
      - reason: Evaluate the composition entropy factor using the continuous limit 0 ln 0=0.
    - Item:
      - index: 2
      - expression: \Delta G_{\mathrm{mix}}=1(2.5)(-0.562335)\approx-1.40584
      - reason: Scale the dimensionless composition factor by nRT.
  - result:
    - conclusion: Gibbs energy of mixing ≈-1.40584 kJ.
  - interpretation: The negative mixing contribution favors mixing in this ideal model; symmetric complementary compositions give the same value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Gibbs energy of mixing ≈-1.40584 kJ.
  - limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One homogeneous ideal solution with consistent pure-component standard states.
    - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
    - No material identity or real mixture ideality is claimed.
- Item:
  - id: math:example:ideal-solutions:case-3
  - title: Composition xA=0.5
  - role: original_guided_example
  - question: Composition xA=0.5
  - setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
  - assumptions:
    - Use exactly the stated case givens: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.5; compare with separated pure components at the same T and p.
  - inputs:
    - description: One mole of a hypothetical ideal binary solution, RT=2.5 kJ/mol, xA=0.5; compare with separated pure components at the same T and p.
  - steps:
    - Item:
      - index: 1
      - expression: B=0.5\ln(0.5)+0.5\ln(0.5)\approx-0.693147
      - reason: Evaluate the composition entropy factor using the continuous limit 0 ln 0=0.
    - Item:
      - index: 2
      - expression: \Delta G_{\mathrm{mix}}=1(2.5)(-0.693147)\approx-1.73287
      - reason: Scale the dimensionless composition factor by nRT.
  - result:
    - conclusion: Gibbs energy of mixing ≈-1.73287 kJ.
  - interpretation: The negative mixing contribution favors mixing in this ideal model; symmetric complementary compositions give the same value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Gibbs energy of mixing ≈-1.73287 kJ.
  - limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One homogeneous ideal solution with consistent pure-component standard states.
    - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
    - No material identity or real mixture ideality is claimed.
- Item:
  - id: math:example:ideal-solutions:case-4
  - title: Recover the total amount from a mixing energy
  - role: original_guided_example
  - question: Recover the total amount from a mixing energy
  - setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
  - assumptions:
    - Use exactly the stated case givens: Ideal equimolar binary mixture at RT=2.5 kJ/mol has supplied ΔGmix=−5 ln 2 kJ.
  - inputs:
    - description: Ideal equimolar binary mixture at RT=2.5 kJ/mol has supplied ΔGmix=−5 ln 2 kJ.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_i x_i\ln x_i=-\ln2
      - reason: Use the equal-composition dimensionless factor.
    - Item:
      - index: 2
      - expression: n=(-5\ln2)/[-2.5\ln2]=2
      - reason: Invert ΔGmix=nRT times the factor.
  - result:
    - conclusion: Total amount 2 mol under the ideal model.
  - interpretation: The molar composition fixes the intensive factor while total amount scales the extensive mixing energy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Total amount 2 mol under the ideal model.
  - limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One homogeneous ideal solution with consistent pure-component standard states.
    - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
    - No material identity or real mixture ideality is claimed.
- Item:
  - id: math:example:ideal-solutions:case-5
  - title: An absent component and a finite mixing limit
  - role: original_guided_example
  - question: An absent component and a finite mixing limit
  - setting: Two liquids can stay separate or form an ideal solution. Compare the free energy of mixing at different compositions, including a pure liquid and an equal mixture.
  - assumptions:
    - Use exactly the stated case givens: Approach a pure A endpoint, xB→0⁺, with ideal component expression μB=μB*+RT ln xB.
  - inputs:
    - description: Approach a pure A endpoint, xB→0⁺, with ideal component expression μB=μB*+RT ln xB.
  - steps:
    - Item:
      - index: 1
      - expression: \ln x_B\to-\infty
      - reason: The absent-component chemical-potential logarithm has no finite endpoint value.
    - Item:
      - index: 2
      - expression: x_B\ln x_B\to0
      - reason: Its weighted contribution to the mixing energy has a finite zero limit.
  - result:
    - conclusion: Pure-endpoint ΔGmix is zero, while the absent-component ideal μB is not finite.
  - interpretation: Do not replace ln 0 with zero. The finite mixing limit comes from the product x ln x.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Pure-endpoint ΔGmix is zero, while the absent-component ideal μB is not finite.
  - limits: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One homogeneous ideal solution with consistent pure-component standard states.
    - Positive fractions for individual chemical-potential logarithms; mixing energy uses the continuous 0 ln 0 limit at pure endpoints.
    - No material identity or real mixture ideality is claimed.

## Glossary

- Item:
  - id: local-ideal-solutions-ideal-solution-model
  - title: Ideal-solution model
  - definition: A solution model with component activities equal to mole fractions relative to pure-component standard states.
  - example: At xA=0.25 this model uses aA=0.25.
  - symbols:
    []
- Item:
  - id: local-ideal-solutions-mixing-gibbs
  - title: Gibbs energy of mixing
  - definition: The Gibbs-energy difference between a mixture and its specified separated-component reference.
  - example: A one-mole ideal equal mixture has ΔGmix=−RT ln 2.
  - symbols:
    []
- Item:
  - id: local-ideal-solutions-pure-reference
  - title: Pure-component reference
  - definition: A component standard state based on the pure substance at the declared conditions.
  - example: μᵢ* is compared with μᵢ inside the mixture.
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

- component id: component:ideal-solutions
- renderer id: ideal-solutions-visual-model
- renderer version: 1
- model id: ideal-solutions-visual-model
- model revision: 1
- expression id: ast:ideal-solutions:expression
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
      - case-1: Composition xA=0
      - case-2: Composition xA=0.25
      - case-3: Composition xA=0.5
      - case-4: Recover the total amount from a mixing energy
      - case-5: An absent component and a finite mixing limit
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
  - Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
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
  - prompt: What makes an ideal mixture favor mixing?
  - answer: An ideal solution assigns each component activity equal to its mole fraction under the pure-component standard-state convention. Its Gibbs energy of mixing has a logarithmic composition form; this ideal model has no enthalpy of mixing when that ideality is maintained over the temperature range.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Composition xA=0
  - mapping: A pure endpoint has no mixing contribution.
  - limitations: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - evidence kind: constructed_example
  - example ref: math:example:ideal-solutions:case-1
- Item:
  - context: Composition xA=0.25
  - mapping: The negative mixing contribution favors mixing in this ideal model; symmetric complementary compositions give the same value.
  - limitations: Real solutions can exhibit nonzero enthalpy of mixing and nonideal activities. Pure-endpoint component chemical potentials are not evaluated by taking ln 0 as a finite value.
  - evidence kind: constructed_example
  - example ref: math:example:ideal-solutions:case-2

## Source Refs

- source:local-completion:ideal-solutions

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:ideal-solutions. [Original offline authoring: Ideal solutions](). Locator: content/planning/local-physical-completion.json · ideal-solutions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
