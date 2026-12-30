---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:solid-liquid-equilibria", "id": "math:concept:solid-liquid-equilibria", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:solid-liquid-equilibria", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ff18f1470fef8f3379ce2f926380e20a35012e18b0568b1ded3b591d3d534a8a"}, "purpose": "Where do a solid and a liquid have equal chemical potential?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ff18f1470fef8f3379ce2f926380e20a35012e18b0568b1ded3b591d3d534a8a", "status": "draft", "title": "Solid-liquid equilibria", "topics": ["mathematics", "thermodynamics", "solid liquid equilibria"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Solid-liquid equilibria

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:solid-liquid-equilibria; revision 0.1.0-draft. Setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation. Expression: $\mu_{\mathrm{liq}}=\mu_{\mathrm{sol}}\ \text{at coexistence},\qquad \Delta G_{\mathrm{fus}}\approx\Delta H_{\mathrm{fus}}(1-T/T_m)$. Conditions required for a defined value (a case may test their violation): Pure substance at fixed pressure near its assigned melting point. Fusion enthalpy is treated as constant; heat-capacity differences are neglected. Phase kinetic barriers and metastability are outside this equilibrium comparison. Scope: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.

## Schema Version

0.1.0

## Id

math:concept:solid-liquid-equilibria

## Slug

solid-liquid-equilibria

## Type

concept

## Title

Solid-liquid equilibria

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

- solid liquid equilibria

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Where do a solid and a liquid have equal chemical potential?

## Meaning

A pure substance can have equilibrium solid-liquid coexistence when the two phase chemical potentials agree. Near an assigned melting point, a constant fusion-enthalpy approximation gives a simple signed comparison between liquid and solid Gibbs energy.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:chemical-potential
- depth:
  []

## Definition

- setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
- formal latex: \mu_{\mathrm{liq}}=\mu_{\mathrm{sol}}\ \text{at coexistence},\qquad \Delta G_{\mathrm{fus}}\approx\Delta H_{\mathrm{fus}}(1-T/T_m)
- signature:
  - \mu {\mathrm{liq}},\mu {\mathrm{sol}}: liquid and solid chemical potentials
  - \Delta G {\mathrm{fus}}: molar Gibbs energy of liquid minus solid
  - \Delta H {\mathrm{fus}}: assigned molar fusion enthalpy
  - T: absolute temperature
  - T m: assigned melting temperature at the fixed pressure
- conditions:
  - Pure substance at fixed pressure near its assigned melting point.
  - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
  - Phase kinetic barriers and metastability are outside this equilibrium comparison.
- domain notes: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:solid-liquid-equilibria

## Grammar

- pronunciation: Solid-liquid equilibria
- expression latex: \mu_{\mathrm{liq}}=\mu_{\mathrm{sol}}\ \text{at coexistence},\qquad \Delta G_{\mathrm{fus}}\approx\Delta H_{\mathrm{fus}}(1-T/T_m)
- formation rule: A pure substance can have equilibrium solid-liquid coexistence when the two phase chemical potentials agree. Near an assigned melting point, a constant fusion-enthalpy approximation gives a simple signed comparison between liquid and solid Gibbs energy.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mu_{\mathrm{liq}},\mu_{\mathrm{sol}}
    - role: liquid and solid chemical potentials
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta G_{\mathrm{fus}}
    - role: molar Gibbs energy of liquid minus solid
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta H_{\mathrm{fus}}
    - role: assigned molar fusion enthalpy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_m
    - role: assigned melting temperature at the fixed pressure
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:solid-liquid-equilibria:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mu_{\mathrm{liq}}=\mu_{\mathrm{sol}}\ \text{at coexistence},\qquad \Delta G_{\mathrm{fus}}\approx\Delta H_{\mathrm{fus}}(1-T/T_m)
      - scope ref: scope:solid-liquid-equilibria
  - scopes:
    - Item:
      - id: scope:solid-liquid-equilibria
      - kind: guidedConcept
      - domain condition: Pure substance at fixed pressure near its assigned melting point. Fusion enthalpy is treated as constant; heat-capacity differences are neglected. Phase kinetic barriers and metastability are outside this equilibrium comparison.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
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
  - claim: At the melting point the phase chemical potentials coincide.
  - status: author-derived guided explanation; review pending
  - conditions: Pure substance at fixed pressure near its assigned melting point. Fusion enthalpy is treated as constant; heat-capacity differences are neglected. Phase kinetic barriers and metastability are outside this equilibrium comparison.
  - derivation: \Delta G_{\mathrm{fus}}(T_m)=0
- Item:
  - claim: The approximation compares T with Tm.
  - status: author-derived guided explanation; review pending
  - conditions: Pure substance at fixed pressure near its assigned melting point. Fusion enthalpy is treated as constant; heat-capacity differences are neglected. Phase kinetic barriers and metastability are outside this equilibrium comparison.
  - derivation: 1-T/T_m
- Item:
  - claim: The sign says which phase has lower molar Gibbs energy.
  - status: author-derived guided explanation; review pending
  - conditions: Pure substance at fixed pressure near its assigned melting point. Fusion enthalpy is treated as constant; heat-capacity differences are neglected. Phase kinetic barriers and metastability are outside this equilibrium comparison.
  - derivation: \Delta G_{\mathrm{fus}}=\mu_{\mathrm{liq}}-\mu_{\mathrm{sol}}

## Examples

- Item:
  - id: math:example:solid-liquid-equilibria:case-1
  - title: Hypothetical phase comparison at 270 K
  - role: original_guided_example
  - question: Hypothetical phase comparison at 270 K
  - setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
  - assumptions:
    - Use exactly the stated case givens: Assigned melting point Tm=300 K, ΔHfus=6 kJ/mol, constant-enthalpy approximation neglecting ΔCp; T=270 K.
  - inputs:
    - description: Assigned melting point Tm=300 K, ΔHfus=6 kJ/mol, constant-enthalpy approximation neglecting ΔCp; T=270 K.
  - steps:
    - Item:
      - index: 1
      - expression: 1-T/T_m=1-270/300=0.1
      - reason: Compare absolute temperature with the assigned melting temperature.
    - Item:
      - index: 2
      - expression: \Delta G_{\mathrm{fus}}=6(0.1)=0.6
      - reason: Evaluate the approximate liquid-minus-solid molar Gibbs-energy difference.
  - result:
    - conclusion: Fusion Gibbs-energy change ≈0.6 kJ/mol.
  - interpretation: The solid has lower Gibbs energy in this toy comparison.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Fusion Gibbs-energy change ≈0.6 kJ/mol.
  - limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pure substance at fixed pressure near its assigned melting point.
    - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
    - Phase kinetic barriers and metastability are outside this equilibrium comparison.
- Item:
  - id: math:example:solid-liquid-equilibria:case-2
  - title: Hypothetical phase comparison at 285 K
  - role: original_guided_example
  - question: Hypothetical phase comparison at 285 K
  - setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
  - assumptions:
    - Use exactly the stated case givens: Assigned melting point Tm=300 K, ΔHfus=6 kJ/mol, constant-enthalpy approximation neglecting ΔCp; T=285 K.
  - inputs:
    - description: Assigned melting point Tm=300 K, ΔHfus=6 kJ/mol, constant-enthalpy approximation neglecting ΔCp; T=285 K.
  - steps:
    - Item:
      - index: 1
      - expression: 1-T/T_m=1-285/300=0.05
      - reason: Compare absolute temperature with the assigned melting temperature.
    - Item:
      - index: 2
      - expression: \Delta G_{\mathrm{fus}}=6(0.05)=0.3
      - reason: Evaluate the approximate liquid-minus-solid molar Gibbs-energy difference.
  - result:
    - conclusion: Fusion Gibbs-energy change ≈0.3 kJ/mol.
  - interpretation: The solid has lower Gibbs energy in this toy comparison.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Fusion Gibbs-energy change ≈0.3 kJ/mol.
  - limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pure substance at fixed pressure near its assigned melting point.
    - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
    - Phase kinetic barriers and metastability are outside this equilibrium comparison.
- Item:
  - id: math:example:solid-liquid-equilibria:case-3
  - title: Hypothetical phase comparison at 300 K
  - role: original_guided_example
  - question: Hypothetical phase comparison at 300 K
  - setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
  - assumptions:
    - Use exactly the stated case givens: Assigned melting point Tm=300 K, ΔHfus=6 kJ/mol, constant-enthalpy approximation neglecting ΔCp; T=300 K.
  - inputs:
    - description: Assigned melting point Tm=300 K, ΔHfus=6 kJ/mol, constant-enthalpy approximation neglecting ΔCp; T=300 K.
  - steps:
    - Item:
      - index: 1
      - expression: 1-T/T_m=1-300/300=0
      - reason: Compare absolute temperature with the assigned melting temperature.
    - Item:
      - index: 2
      - expression: \Delta G_{\mathrm{fus}}=6(0)=0
      - reason: Evaluate the approximate liquid-minus-solid molar Gibbs-energy difference.
  - result:
    - conclusion: Fusion Gibbs-energy change ≈0 kJ/mol.
  - interpretation: The two phases have equal chemical potential in this model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Fusion Gibbs-energy change ≈0 kJ/mol.
  - limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pure substance at fixed pressure near its assigned melting point.
    - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
    - Phase kinetic barriers and metastability are outside this equilibrium comparison.
- Item:
  - id: math:example:solid-liquid-equilibria:case-4
  - title: Recover the model melting temperature
  - role: original_guided_example
  - question: Recover the model melting temperature
  - setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical constant-enthalpy approximation: ΔHfus=6 kJ/mol and supplied ΔGfus=0.6 kJ/mol at T=270 K.
  - inputs:
    - description: Hypothetical constant-enthalpy approximation: ΔHfus=6 kJ/mol and supplied ΔGfus=0.6 kJ/mol at T=270 K.
  - steps:
    - Item:
      - index: 1
      - expression: 1-T/T_m=0.6/6=0.1
      - reason: Recover the dimensionless phase-energy factor.
    - Item:
      - index: 2
      - expression: T_m=270/(1-0.1)=300
      - reason: Invert the approximate relation using kelvin.
  - result:
    - conclusion: Assigned-model melting temperature 300 K.
  - interpretation: This inverse number inherits the neglect of heat-capacity differences and is not a measured phase boundary.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Assigned-model melting temperature 300 K.
  - limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pure substance at fixed pressure near its assigned melting point.
    - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
    - Phase kinetic barriers and metastability are outside this equilibrium comparison.
- Item:
  - id: math:example:solid-liquid-equilibria:case-5
  - title: A warmer phase comparison
  - role: original_guided_example
  - question: A warmer phase comparison
  - setting: A fictional substance has an assigned 300 K melting temperature and fusion enthalpy. The reader follows temperature into a phase free-energy difference without modeling nucleation.
  - assumptions:
    - Use exactly the stated case givens: Use a melting temperature of 300 K and a molar fusion enthalpy of 6 kJ/mol. Compare the phases at 330 K.
  - inputs:
    - description: Use a melting temperature of 300 K and a molar fusion enthalpy of 6 kJ/mol. Compare the phases at 330 K.
  - steps:
    - Item:
      - index: 1
      - expression: 1-330/300=-0.1
      - reason: The temperature lies above the assigned melting point.
    - Item:
      - index: 2
      - expression: \mu_{\mathrm{liq}}-\mu_{\mathrm{sol}}\approx6(-0.1)=-0.6
      - reason: The sign now favors the liquid equilibrium phase.
  - result:
    - conclusion: Liquid lower by approximately 0.6 kJ/mol.
  - interpretation: This sign reversal complements the colder examples. It gives a thermodynamic preference without a melting rate or nucleation prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Liquid lower by approximately 0.6 kJ/mol.
  - limits: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pure substance at fixed pressure near its assigned melting point.
    - Fusion enthalpy is treated as constant; heat-capacity differences are neglected.
    - Phase kinetic barriers and metastability are outside this equilibrium comparison.

## Glossary

- Item:
  - id: local-solid-liquid-equilibria-fusion
  - title: Fusion
  - definition: The solid-to-liquid phase change for the stated substance and conditions.
  - example: The hypothetical fusion enthalpy is positive 6 kJ/mol.
  - symbols:
    []
- Item:
  - id: local-solid-liquid-equilibria-phase-coexistence
  - title: Phase coexistence
  - definition: Equilibrium presence of phases whose relevant chemical potentials agree.
  - example: The toy liquid and solid match at 300 K.
  - symbols:
    []
- Item:
  - id: local-solid-liquid-equilibria-metastability
  - title: Metastability
  - definition: Persistence of a state that is not the lowest free-energy state because a transformation barrier intervenes.
  - example: A free-energy sign alone does not determine when freezing occurs.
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

- component id: component:solid-liquid-equilibria
- renderer id: solid-liquid-equilibria-visual-model
- renderer version: 1
- model id: solid-liquid-equilibria-visual-model
- model revision: 1
- expression id: ast:solid-liquid-equilibria:expression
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
      - case-1: Hypothetical phase comparison at 270 K
      - case-2: Hypothetical phase comparison at 285 K
      - case-3: Hypothetical phase comparison at 300 K
      - case-4: Recover the model melting temperature
      - case-5: A warmer phase comparison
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
  - The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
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
  - prompt: Where do a solid and a liquid have equal chemical potential?
  - answer: A pure substance can have equilibrium solid-liquid coexistence when the two phase chemical potentials agree. Near an assigned melting point, a constant fusion-enthalpy approximation gives a simple signed comparison between liquid and solid Gibbs energy.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Hypothetical phase comparison at 270 K
  - mapping: The solid has lower Gibbs energy in this toy comparison.
  - limitations: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - evidence kind: constructed_example
  - example ref: math:example:solid-liquid-equilibria:case-1
- Item:
  - context: Hypothetical phase comparison at 285 K
  - mapping: The solid has lower Gibbs energy in this toy comparison.
  - limitations: The approximate free-energy curve is not a measured phase diagram or a prediction of freezing time, crystal structure or supercooling.
  - evidence kind: constructed_example
  - example ref: math:example:solid-liquid-equilibria:case-2

## Source Refs

- source:local-completion:solid-liquid-equilibria

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:solid-liquid-equilibria. [Original offline authoring: Solid-liquid equilibria](). Locator: content/planning/local-physical-completion.json · solid-liquid-equilibria. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
