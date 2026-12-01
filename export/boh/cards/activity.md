---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:activity", "id": "math:concept:activity", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:activity", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5a9096959aa1d871410a28fec807d5f463b02a32adde005d1290b1fe4bbaea6e"}, "purpose": "Why is a composition fraction sometimes insufficient for free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5a9096959aa1d871410a28fec807d5f463b02a32adde005d1290b1fe4bbaea6e", "status": "draft", "title": "Activity", "topics": ["mathematics", "thermodynamics", "activity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Activity

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:activity; revision 0.1.0-draft. Setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change. Expression: $a=\gamma x,\qquad \mu-\mu^\circ=RT\ln a$. Conditions required for a defined value (a case may test their violation): The standard state and composition scale are fixed. Activity is positive wherever its logarithm is evaluated. Coefficients are assigned state data, not inferred from composition alone. Scope: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.

## Schema Version

0.1.0

## Id

math:concept:activity

## Slug

activity

## Type

concept

## Title

Activity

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

- activity

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why is a composition fraction sometimes insufficient for free energy?

## Meaning

Activity is a dimensionless thermodynamic quantity defined through a chosen chemical-potential reference. A mole-fraction activity coefficient represents the difference between activity and the composition fraction; the standard-state convention must remain consistent.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:solutions
  - math:concept:chemical-potential
- depth:
  []

## Definition

- setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
- formal latex: a=\gamma x,\qquad \mu-\mu^\circ=RT\ln a
- signature:
  - a: dimensionless activity
  - \gamma: activity coefficient for the stated convention
  - x: component mole fraction
  - \mu-\mu^\circ: chemical-potential difference
  - RT: molar thermal-energy factor
- conditions:
  - The standard state and composition scale are fixed.
  - Activity is positive wherever its logarithm is evaluated.
  - Coefficients are assigned state data, not inferred from composition alone.
- domain notes: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:activity

## Grammar

- pronunciation: Activity
- expression latex: a=\gamma x,\qquad \mu-\mu^\circ=RT\ln a
- formation rule: Activity is a dimensionless thermodynamic quantity defined through a chosen chemical-potential reference. A mole-fraction activity coefficient represents the difference between activity and the composition fraction; the standard-state convention must remain consistent.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: a
    - role: dimensionless activity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \gamma
    - role: activity coefficient for the stated convention
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: component mole fraction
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
  - id: ast:activity:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a=\gamma x,\qquad \mu-\mu^\circ=RT\ln a
      - scope ref: scope:activity
  - scopes:
    - Item:
      - id: scope:activity
      - kind: guidedConcept
      - domain condition: The standard state and composition scale are fixed. Activity is positive wherever its logarithm is evaluated. Coefficients are assigned state data, not inferred from composition alone.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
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
  - claim: Mole fraction supplies one component share.
  - status: author-derived guided explanation; review pending
  - conditions: The standard state and composition scale are fixed. Activity is positive wherever its logarithm is evaluated. Coefficients are assigned state data, not inferred from composition alone.
  - derivation: x
- Item:
  - claim: The coefficient converts composition into activity.
  - status: author-derived guided explanation; review pending
  - conditions: The standard state and composition scale are fixed. Activity is positive wherever its logarithm is evaluated. Coefficients are assigned state data, not inferred from composition alone.
  - derivation: a=\gamma x
- Item:
  - claim: Activity enters a dimensionless logarithm.
  - status: author-derived guided explanation; review pending
  - conditions: The standard state and composition scale are fixed. Activity is positive wherever its logarithm is evaluated. Coefficients are assigned state data, not inferred from composition alone.
  - derivation: \mu-\mu^\circ=RT\ln a

## Examples

- Item:
  - id: math:example:activity:case-1
  - title: x=0.1, γ=1
  - role: original_guided_example
  - question: x=0.1, γ=1
  - setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
  - assumptions:
    - Use exactly the stated case givens: Assigned solution state under one mole-fraction standard-state convention: x=0.1, γ=1, RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned solution state under one mole-fraction standard-state convention: x=0.1, γ=1, RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: a=1(0.1)=0.1
      - reason: Combine the composition scale with its state-specific nonideality coefficient.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln(0.1)\approx-5.75646
      - reason: Use dimensionless activity in the chemical-potential logarithm.
  - result:
    - conclusion: Activity 0.1; chemical-potential shift ≈-5.75646 kJ/mol.
  - interpretation: Activity is a thermodynamic comparison, so it need not lie between zero and one. The supplied coefficient belongs only to this assigned state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Activity 0.1; chemical-potential shift ≈-5.75646 kJ/mol.
  - limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The standard state and composition scale are fixed.
    - Activity is positive wherever its logarithm is evaluated.
    - Coefficients are assigned state data, not inferred from composition alone.
- Item:
  - id: math:example:activity:case-2
  - title: x=0.1, γ=2
  - role: original_guided_example
  - question: x=0.1, γ=2
  - setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
  - assumptions:
    - Use exactly the stated case givens: Assigned solution state under one mole-fraction standard-state convention: x=0.1, γ=2, RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned solution state under one mole-fraction standard-state convention: x=0.1, γ=2, RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: a=2(0.1)=0.2
      - reason: Combine the composition scale with its state-specific nonideality coefficient.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln(0.2)\approx-4.02359
      - reason: Use dimensionless activity in the chemical-potential logarithm.
  - result:
    - conclusion: Activity 0.2; chemical-potential shift ≈-4.02359 kJ/mol.
  - interpretation: Activity is a thermodynamic comparison, so it need not lie between zero and one. The supplied coefficient belongs only to this assigned state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Activity 0.2; chemical-potential shift ≈-4.02359 kJ/mol.
  - limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The standard state and composition scale are fixed.
    - Activity is positive wherever its logarithm is evaluated.
    - Coefficients are assigned state data, not inferred from composition alone.
- Item:
  - id: math:example:activity:case-3
  - title: x=0.2, γ=0.5
  - role: original_guided_example
  - question: x=0.2, γ=0.5
  - setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
  - assumptions:
    - Use exactly the stated case givens: Assigned solution state under one mole-fraction standard-state convention: x=0.2, γ=0.5, RT=2.5 kJ/mol.
  - inputs:
    - description: Assigned solution state under one mole-fraction standard-state convention: x=0.2, γ=0.5, RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: a=0.5(0.2)=0.1
      - reason: Combine the composition scale with its state-specific nonideality coefficient.
    - Item:
      - index: 2
      - expression: \mu-\mu^\circ=2.5\ln(0.1)\approx-5.75646
      - reason: Use dimensionless activity in the chemical-potential logarithm.
  - result:
    - conclusion: Activity 0.1; chemical-potential shift ≈-5.75646 kJ/mol.
  - interpretation: Activity is a thermodynamic comparison, so it need not lie between zero and one. The supplied coefficient belongs only to this assigned state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Activity 0.1; chemical-potential shift ≈-5.75646 kJ/mol.
  - limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The standard state and composition scale are fixed.
    - Activity is positive wherever its logarithm is evaluated.
    - Coefficients are assigned state data, not inferred from composition alone.
- Item:
  - id: math:example:activity:case-4
  - title: Recover a coefficient from zero potential shift
  - role: original_guided_example
  - question: Recover a coefficient from zero potential shift
  - setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
  - assumptions:
    - Use exactly the stated case givens: Same standard-state convention, positive x=0.2 and supplied μ−μ°=0 at fixed positive RT.
  - inputs:
    - description: Same standard-state convention, positive x=0.2 and supplied μ−μ°=0 at fixed positive RT.
  - steps:
    - Item:
      - index: 1
      - expression: \ln a=0\ \Rightarrow\ a=1
      - reason: Invert the chemical-potential definition of activity.
    - Item:
      - index: 2
      - expression: \gamma=a/x=1/0.2=5
      - reason: Combine the inferred activity with the supplied composition.
  - result:
    - conclusion: Required activity coefficient 5 for this assigned state.
  - interpretation: Activity one does not require a pure component; it means chemical potential equals the declared standard-state value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required activity coefficient 5 for this assigned state.
  - limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The standard state and composition scale are fixed.
    - Activity is positive wherever its logarithm is evaluated.
    - Coefficients are assigned state data, not inferred from composition alone.
- Item:
  - id: math:example:activity:case-5
  - title: Change the standard-state reference consistently
  - role: original_guided_example
  - question: Change the standard-state reference consistently
  - setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
  - assumptions:
    - Use exactly the stated case givens: Original a=0.4 and μ=μ°+RT ln a; choose a new reference μ°′=μ°+RT ln 2.
  - inputs:
    - description: Original a=0.4 and μ=μ°+RT ln a; choose a new reference μ°′=μ°+RT ln 2.
  - steps:
    - Item:
      - index: 1
      - expression: a^\prime=a/2=0.2
      - reason: Changing reference divides the numerical activity by the matching factor.
    - Item:
      - index: 2
      - expression: \mu^{\circ\prime}+RT\ln a^\prime=\mu^\circ+RT\ln2+RT\ln0.2=\mu^\circ+RT\ln0.4
      - reason: Verify that the physical chemical potential stays the same.
  - result:
    - conclusion: New activity 0.2 represents the same chemical potential with the new reference.
  - interpretation: Activity values cannot be compared across standard-state conventions without translating the references.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: New activity 0.2 represents the same chemical potential with the new reference.
  - limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The standard state and composition scale are fixed.
    - Activity is positive wherever its logarithm is evaluated.
    - Coefficients are assigned state data, not inferred from composition alone.

## Glossary

- Item:
  - id: local-activity-thermodynamic-activity
  - title: Thermodynamic activity
  - definition: A dimensionless quantity defined relative to a chemical-potential standard state.
  - example: An assigned x=0.5 and γ=4 gives activity 2.
  - symbols:
    []
- Item:
  - id: local-activity-composition-scale
  - title: Composition scale
  - definition: The declared convention used to quantify concentration or composition.
  - example: A mole-fraction activity coefficient belongs to x, not silently to molality.
  - symbols:
    []
- Item:
  - id: local-activity-activity-reference
  - title: Activity reference
  - definition: The standard-state convention fixing what activity one means.
  - example: At a=1, μ equals the declared μ°.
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

- component id: component:activity
- renderer id: activity-visual-model
- renderer version: 1
- model id: activity-visual-model
- model revision: 1
- expression id: ast:activity:expression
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
      - case-1: x=0.1, γ=1
      - case-2: x=0.1, γ=2
      - case-3: x=0.2, γ=0.5
      - case-4: Recover a coefficient from zero potential shift
      - case-5: Change the standard-state reference consistently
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
  - Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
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
  - prompt: Why is a composition fraction sometimes insufficient for free energy?
  - answer: Activity is a dimensionless thermodynamic quantity defined through a chosen chemical-potential reference. A mole-fraction activity coefficient represents the difference between activity and the composition fraction; the standard-state convention must remain consistent.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: x=0.1, γ=1
  - mapping: Activity is a thermodynamic comparison, so it need not lie between zero and one. The supplied coefficient belongs only to this assigned state.
  - limitations: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - evidence kind: constructed_example
  - example ref: math:example:activity:case-1
- Item:
  - context: x=0.1, γ=2
  - mapping: Activity is a thermodynamic comparison, so it need not lie between zero and one. The supplied coefficient belongs only to this assigned state.
  - limitations: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
  - evidence kind: constructed_example
  - example ref: math:example:activity:case-2

## Source Refs

- source:local-completion:activity

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:activity. [Original offline authoring: Activity](). Locator: content/planning/local-physical-completion.json · activity. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
