---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:electrode-potentials", "id": "math:concept:electrode-potentials", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electrode-potentials", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5c3cde931cf8a59efd21fc2ce7a34b75a1eae5d89897a4543f043a10f7d3d76c"}, "purpose": "How does the reaction quotient shift a reduction potential?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5c3cde931cf8a59efd21fc2ce7a34b75a1eae5d89897a4543f043a10f7d3d76c", "status": "draft", "title": "Electrode potentials", "topics": ["mathematics", "thermodynamics", "electrode potentials"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Electrode potentials

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:electrode-potentials; revision 0.1.0-draft. Setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed. Expression: $E=E^\circ-\frac{RT}{nF}\ln Q$. Conditions required for a defined value (a case may test their violation): The half-reaction is written as a reduction; n is positive. Activities and reference conventions are consistent; Q is positive. A reversible equilibrium electrode model is assumed, without kinetic overpotential. Scope: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.

## Schema Version

0.1.0

## Id

math:concept:electrode-potentials

## Slug

electrode-potentials

## Type

concept

## Title

Electrode potentials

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

- electrode potentials

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does the reaction quotient shift a reduction potential?

## Meaning

An electrode potential is a relative electrical potential associated with a specified half-reaction and reference convention. The Nernst relation connects a reversible reduction potential to the dimensionless reaction quotient when the electron-transfer count and thermodynamic state are defined.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:activity
  - math:concept:equilibrium-constants
- depth:
  []

## Definition

- setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
- formal latex: E=E^\circ-\frac{RT}{nF}\ln Q
- signature:
  - E: reversible reduction potential versus a declared reference
  - E^\circ: standard-state reduction potential versus the same reference
  - R: molar gas constant
  - T: absolute temperature
  - n: electrons transferred per reaction as written
  - F: Faraday constant
  - Q: dimensionless reduction-reaction quotient
- conditions:
  - The half-reaction is written as a reduction; n is positive.
  - Activities and reference conventions are consistent; Q is positive.
  - A reversible equilibrium electrode model is assumed, without kinetic overpotential.
- domain notes: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:electrode-potentials

## Grammar

- pronunciation: Electrode potentials
- expression latex: E=E^\circ-\frac{RT}{nF}\ln Q
- formation rule: An electrode potential is a relative electrical potential associated with a specified half-reaction and reference convention. The Nernst relation connects a reversible reduction potential to the dimensionless reaction quotient when the electron-transfer count and thermodynamic state are defined.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: E
    - role: reversible reduction potential versus a declared reference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E^\circ
    - role: standard-state reduction potential versus the same reference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R
    - role: molar gas constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: electrons transferred per reaction as written
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: Faraday constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q
    - role: dimensionless reduction-reaction quotient
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:electrode-potentials:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: E=E^\circ-\frac{RT}{nF}\ln Q
      - scope ref: scope:electrode-potentials
  - scopes:
    - Item:
      - id: scope:electrode-potentials
      - kind: guidedConcept
      - domain condition: The half-reaction is written as a reduction; n is positive. Activities and reference conventions are consistent; Q is positive. A reversible equilibrium electrode model is assumed, without kinetic overpotential.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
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
  - claim: The written half-reaction determines n and Q.
  - status: author-derived guided explanation; review pending
  - conditions: The half-reaction is written as a reduction; n is positive. Activities and reference conventions are consistent; Q is positive. A reversible equilibrium electrode model is assumed, without kinetic overpotential.
  - derivation: \mathrm{Ox}+e^-\rightleftharpoons\mathrm{Red},\quad Q=a_{\mathrm{Red}}/a_{\mathrm{Ox}}
- Item:
  - claim: The quotient changes the potential relative to its standard value.
  - status: author-derived guided explanation; review pending
  - conditions: The half-reaction is written as a reduction; n is positive. Activities and reference conventions are consistent; Q is positive. A reversible equilibrium electrode model is assumed, without kinetic overpotential.
  - derivation: \frac{RT}{nF}\ln Q
- Item:
  - claim: The sign belongs to the reduction reaction as written.
  - status: author-derived guided explanation; review pending
  - conditions: The half-reaction is written as a reduction; n is positive. Activities and reference conventions are consistent; Q is positive. A reversible equilibrium electrode model is assumed, without kinetic overpotential.
  - derivation: E=E^\circ-\frac{RT}{nF}\ln Q

## Examples

- Item:
  - id: math:example:electrode-potentials:case-1
  - title: Reduction quotient e^-2
  - role: original_guided_example
  - question: Reduction quotient e^-2
  - setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-2≈0.135335, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
  - inputs:
    - description: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-2≈0.135335, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
  - steps:
    - Item:
      - index: 1
      - expression: \ln Q=-2
      - reason: Use the activity quotient for the reduction reaction as written.
    - Item:
      - index: 2
      - expression: E=0.5-0.025(-2)=0.55
      - reason: Subtract the Nernst correction for n=1 transferred electron.
  - result:
    - conclusion: Reduction potential 0.55 V versus the declared reference.
  - interpretation: Raising the reduced-to-oxidized activity ratio lowers this reduction potential under the assigned isothermal model. No absolute single-electrode potential is measured here.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reduction potential 0.55 V versus the declared reference.
  - limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The half-reaction is written as a reduction; n is positive.
    - Activities and reference conventions are consistent; Q is positive.
    - A reversible equilibrium electrode model is assumed, without kinetic overpotential.
- Item:
  - id: math:example:electrode-potentials:case-2
  - title: Reduction quotient e^-1
  - role: original_guided_example
  - question: Reduction quotient e^-1
  - setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-1≈0.367879, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
  - inputs:
    - description: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^-1≈0.367879, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
  - steps:
    - Item:
      - index: 1
      - expression: \ln Q=-1
      - reason: Use the activity quotient for the reduction reaction as written.
    - Item:
      - index: 2
      - expression: E=0.5-0.025(-1)=0.525
      - reason: Subtract the Nernst correction for n=1 transferred electron.
  - result:
    - conclusion: Reduction potential 0.525 V versus the declared reference.
  - interpretation: Raising the reduced-to-oxidized activity ratio lowers this reduction potential under the assigned isothermal model. No absolute single-electrode potential is measured here.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reduction potential 0.525 V versus the declared reference.
  - limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The half-reaction is written as a reduction; n is positive.
    - Activities and reference conventions are consistent; Q is positive.
    - A reversible equilibrium electrode model is assumed, without kinetic overpotential.
- Item:
  - id: math:example:electrode-potentials:case-3
  - title: Reduction quotient e^0
  - role: original_guided_example
  - question: Reduction quotient e^0
  - setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^0≈1, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
  - inputs:
    - description: Hypothetical one-electron reduction Ox+e⁻⇌Red; Q=aRed/aOx=e^0≈1, E°=0.5 V relative to a declared reference, assigned RT/F=0.025 V.
  - steps:
    - Item:
      - index: 1
      - expression: \ln Q=0
      - reason: Use the activity quotient for the reduction reaction as written.
    - Item:
      - index: 2
      - expression: E=0.5-0.025(0)=0.5
      - reason: Subtract the Nernst correction for n=1 transferred electron.
  - result:
    - conclusion: Reduction potential 0.5 V versus the declared reference.
  - interpretation: Raising the reduced-to-oxidized activity ratio lowers this reduction potential under the assigned isothermal model. No absolute single-electrode potential is measured here.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reduction potential 0.5 V versus the declared reference.
  - limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The half-reaction is written as a reduction; n is positive.
    - Activities and reference conventions are consistent; Q is positive.
    - A reversible equilibrium electrode model is assumed, without kinetic overpotential.
- Item:
  - id: math:example:electrode-potentials:case-4
  - title: Infer the reaction quotient
  - role: original_guided_example
  - question: Infer the reaction quotient
  - setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
  - assumptions:
    - Use exactly the stated case givens: One-electron reduction has E°=0.5 V, E=0.45 V and assigned RT/F=0.025 V at the same reference.
  - inputs:
    - description: One-electron reduction has E°=0.5 V, E=0.45 V and assigned RT/F=0.025 V at the same reference.
  - steps:
    - Item:
      - index: 1
      - expression: \ln Q=(0.5-0.45)/0.025=2
      - reason: Invert the Nernst correction.
    - Item:
      - index: 2
      - expression: Q=e^2\approx7.38906
      - reason: Recover the dimensionless reaction quotient.
  - result:
    - conclusion: Required quotient approximately 7.38906.
  - interpretation: An electrode potential and reference thermodynamic information can constrain an activity quotient, rather than individual component activities separately.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required quotient approximately 7.38906.
  - limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The half-reaction is written as a reduction; n is positive.
    - Activities and reference conventions are consistent; Q is positive.
    - A reversible equilibrium electrode model is assumed, without kinetic overpotential.
- Item:
  - id: math:example:electrode-potentials:case-5
  - title: Rewrite the half-reaction twice as large
  - role: original_guided_example
  - question: Rewrite the half-reaction twice as large
  - setting: A fictional half-cell ledger varies the activity ratio of Ox and Red while its one-electron reduction convention and temperature remain fixed.
  - assumptions:
    - Use exactly the stated case givens: Original Ox+e⁻⇌Red has Q=e², n=1, E°=0.5 V; rewrite as 2Ox+2e⁻⇌2Red, using RT/F=0.025 V.
  - inputs:
    - description: Original Ox+e⁻⇌Red has Q=e², n=1, E°=0.5 V; rewrite as 2Ox+2e⁻⇌2Red, using RT/F=0.025 V.
  - steps:
    - Item:
      - index: 1
      - expression: Q_{\mathrm{new}}=Q^2=e^4,\quad n_{\mathrm{new}}=2
      - reason: Stoichiometric scaling changes both quotient exponents and electron count.
    - Item:
      - index: 2
      - expression: E=0.5-(0.025/2)\ln(e^4)=0.45
      - reason: The changes cancel in the potential correction.
  - result:
    - conclusion: Reversible reduction potential remains 0.45 V.
  - interpretation: Potential is intensive. Scaling the written reaction does not double the electrode voltage.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reversible reduction potential remains 0.45 V.
  - limits: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The half-reaction is written as a reduction; n is positive.
    - Activities and reference conventions are consistent; Q is positive.
    - A reversible equilibrium electrode model is assumed, without kinetic overpotential.

## Glossary

- Item:
  - id: local-electrode-potentials-reduction-potential
  - title: Reduction potential
  - definition: An electrode-potential convention for a specified reduction half-reaction relative to a reference.
  - example: The toy Ox+e⁻⇌Red reduction has E°=0.5 V versus its declared reference.
  - symbols:
    []
- Item:
  - id: local-electrode-potentials-reaction-electron-count
  - title: Reaction electron count
  - definition: The number of transferred electrons in the half-reaction as written.
  - example: Ox+e⁻⇌Red has n=1.
  - symbols:
    []
- Item:
  - id: local-electrode-potentials-overpotential
  - title: Overpotential
  - definition: A departure from reversible electrode potential associated with driving a finite electrochemical process.
  - example: The equilibrium toy calculation omits kinetic overpotential.
  - symbols:
    []
- Item:
  - id: local-electrode-potentials-reversible-reaction-mark
  - title: Reversible reaction mark
  - definition: The paired opposing arrows mark a reaction that can be considered in both directions. They do not by themselves assert that a particular state is already at equilibrium or that the rates are known.
  - example: Ox + e⁻ ⇌ Red is the reduction convention for the displayed Nernst quotient.
  - symbols:
    - \rightleftharpoons
    - ⇌

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:activity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:equilibrium-constants
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:electrode-potentials
- renderer id: electrode-potentials-visual-model
- renderer version: 1
- model id: electrode-potentials-visual-model
- model revision: 1
- expression id: ast:electrode-potentials:expression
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
      - case-1: Reduction quotient e^-2
      - case-2: Reduction quotient e^-1
      - case-3: Reduction quotient e^0
      - case-4: Infer the reaction quotient
      - case-5: Rewrite the half-reaction twice as large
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
  - These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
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
  - prompt: How does the reaction quotient shift a reduction potential?
  - answer: An electrode potential is a relative electrical potential associated with a specified half-reaction and reference convention. The Nernst relation connects a reversible reduction potential to the dimensionless reaction quotient when the electron-transfer count and thermodynamic state are defined.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Reduction quotient e^-2
  - mapping: Raising the reduced-to-oxidized activity ratio lowers this reduction potential under the assigned isothermal model. No absolute single-electrode potential is measured here.
  - limitations: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - evidence kind: constructed_example
  - example ref: math:example:electrode-potentials:case-1
- Item:
  - context: Reduction quotient e^-1
  - mapping: Raising the reduced-to-oxidized activity ratio lowers this reduction potential under the assigned isothermal model. No absolute single-electrode potential is measured here.
  - limitations: These assigned reversible potentials are not construction instructions, operating voltages under load or real-material measurements.
  - evidence kind: constructed_example
  - example ref: math:example:electrode-potentials:case-2

## Source Refs

- source:local-completion:electrode-potentials

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:electrode-potentials. [Original offline authoring: Electrode potentials](). Locator: content/planning/local-physical-completion.json · electrode-potentials. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
