---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:activity-coefficients", "id": "math:concept:activity-coefficients", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:activity-coefficients", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e3c4cdb15c29058b4d828f7899251f024a1d9bea6a73e843e92ac44657a91dc5"}, "purpose": "How large is the thermodynamic departure from an ideal composition model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e3c4cdb15c29058b4d828f7899251f024a1d9bea6a73e843e92ac44657a91dc5", "status": "draft", "title": "Activity coefficients", "topics": ["mathematics", "thermodynamics", "activity coefficients"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Activity coefficients

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:activity-coefficients; revision 0.1.0-draft. Setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution. Expression: $\gamma=a/x,\qquad \mu-\mu_{\mathrm{ideal}}=RT\ln\gamma$. Conditions required for a defined value (a case may test their violation): Activity and mole fraction refer to the same state and standard-state convention. Positive x and a are required for these ratios and logarithms. No complete composition-dependent coefficient curve is supplied. Scope: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.

## Schema Version

0.1.0

## Id

math:concept:activity-coefficients

## Slug

activity-coefficients

## Type

concept

## Title

Activity coefficients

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

- activity coefficients

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How large is the thermodynamic departure from an ideal composition model?

## Meaning

An activity coefficient compares a component’s activity with its concentration scale under a stated standard state. Its logarithm measures a chemical-potential departure from the corresponding ideal reference; coefficients from different conventions cannot be compared without conversion.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:activity
- depth:
  []

## Definition

- setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
- formal latex: \gamma=a/x,\qquad \mu-\mu_{\mathrm{ideal}}=RT\ln\gamma
- signature:
  - \gamma: activity coefficient in a declared mole-fraction convention
  - a: supplied component activity
  - x: positive component mole fraction
  - \mu-\mu {\mathrm{ideal}}: chemical-potential difference from the matching ideal reference
  - RT: molar thermal-energy factor
- conditions:
  - Activity and mole fraction refer to the same state and standard-state convention.
  - Positive x and a are required for these ratios and logarithms.
  - No complete composition-dependent coefficient curve is supplied.
- domain notes: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:activity-coefficients

## Grammar

- pronunciation: Activity coefficients
- expression latex: \gamma=a/x,\qquad \mu-\mu_{\mathrm{ideal}}=RT\ln\gamma
- formation rule: An activity coefficient compares a component’s activity with its concentration scale under a stated standard state. Its logarithm measures a chemical-potential departure from the corresponding ideal reference; coefficients from different conventions cannot be compared without conversion.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \gamma
    - role: activity coefficient in a declared mole-fraction convention
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: supplied component activity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: positive component mole fraction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu-\mu_{\mathrm{ideal}}
    - role: chemical-potential difference from the matching ideal reference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: RT
    - role: molar thermal-energy factor
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:activity-coefficients:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \gamma=a/x,\qquad \mu-\mu_{\mathrm{ideal}}=RT\ln\gamma
      - scope ref: scope:activity-coefficients
  - scopes:
    - Item:
      - id: scope:activity-coefficients
      - kind: guidedConcept
      - domain condition: Activity and mole fraction refer to the same state and standard-state convention. Positive x and a are required for these ratios and logarithms. No complete composition-dependent coefficient curve is supplied.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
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
  - claim: Activity and composition must use compatible conventions.
  - status: author-derived guided explanation; review pending
  - conditions: Activity and mole fraction refer to the same state and standard-state convention. Positive x and a are required for these ratios and logarithms. No complete composition-dependent coefficient curve is supplied.
  - derivation: a=\gamma x
- Item:
  - claim: Divide activity by the positive composition fraction.
  - status: author-derived guided explanation; review pending
  - conditions: Activity and mole fraction refer to the same state and standard-state convention. Positive x and a are required for these ratios and logarithms. No complete composition-dependent coefficient curve is supplied.
  - derivation: \gamma=a/x
- Item:
  - claim: The logarithm gives the deviation from the matching ideal model.
  - status: author-derived guided explanation; review pending
  - conditions: Activity and mole fraction refer to the same state and standard-state convention. Positive x and a are required for these ratios and logarithms. No complete composition-dependent coefficient curve is supplied.
  - derivation: \mu-\mu_{\mathrm{ideal}}=RT\ln\gamma

## Examples

- Item:
  - id: math:example:activity-coefficients:case-1
  - title: Composition 0.1, activity 0.1
  - role: original_guided_example
  - question: Composition 0.1, activity 0.1
  - setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
  - assumptions:
    - Use exactly the stated case givens: Same mole-fraction standard-state convention throughout; supplied x=0.1, a=0.1, RT=2.5 kJ/mol.
  - inputs:
    - description: Same mole-fraction standard-state convention throughout; supplied x=0.1, a=0.1, RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma=0.1/0.1=1
      - reason: Compare the supplied activity with its composition scale.
    - Item:
      - index: 2
      - expression: \mu-\mu_{\mathrm{ideal}}=2.5\ln(1)\approx0
      - reason: Measure the chemical-potential departure from the ideal activity x at the same composition.
  - result:
    - conclusion: γ=1; departure ≈0 kJ/mol.
  - interpretation: A coefficient above one raises this model chemical potential relative to its chosen ideal reference; below one lowers it. This does not by itself determine phase stability.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: γ=1; departure ≈0 kJ/mol.
  - limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Activity and mole fraction refer to the same state and standard-state convention.
    - Positive x and a are required for these ratios and logarithms.
    - No complete composition-dependent coefficient curve is supplied.
- Item:
  - id: math:example:activity-coefficients:case-2
  - title: Composition 0.1, activity 0.2
  - role: original_guided_example
  - question: Composition 0.1, activity 0.2
  - setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
  - assumptions:
    - Use exactly the stated case givens: Same mole-fraction standard-state convention throughout; supplied x=0.1, a=0.2, RT=2.5 kJ/mol.
  - inputs:
    - description: Same mole-fraction standard-state convention throughout; supplied x=0.1, a=0.2, RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma=0.2/0.1=2
      - reason: Compare the supplied activity with its composition scale.
    - Item:
      - index: 2
      - expression: \mu-\mu_{\mathrm{ideal}}=2.5\ln(2)\approx1.73287
      - reason: Measure the chemical-potential departure from the ideal activity x at the same composition.
  - result:
    - conclusion: γ=2; departure ≈1.73287 kJ/mol.
  - interpretation: A coefficient above one raises this model chemical potential relative to its chosen ideal reference; below one lowers it. This does not by itself determine phase stability.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: γ=2; departure ≈1.73287 kJ/mol.
  - limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Activity and mole fraction refer to the same state and standard-state convention.
    - Positive x and a are required for these ratios and logarithms.
    - No complete composition-dependent coefficient curve is supplied.
- Item:
  - id: math:example:activity-coefficients:case-3
  - title: Composition 0.2, activity 0.1
  - role: original_guided_example
  - question: Composition 0.2, activity 0.1
  - setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
  - assumptions:
    - Use exactly the stated case givens: Same mole-fraction standard-state convention throughout; supplied x=0.2, a=0.1, RT=2.5 kJ/mol.
  - inputs:
    - description: Same mole-fraction standard-state convention throughout; supplied x=0.2, a=0.1, RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma=0.1/0.2=0.5
      - reason: Compare the supplied activity with its composition scale.
    - Item:
      - index: 2
      - expression: \mu-\mu_{\mathrm{ideal}}=2.5\ln(0.5)\approx-1.73287
      - reason: Measure the chemical-potential departure from the ideal activity x at the same composition.
  - result:
    - conclusion: γ=0.5; departure ≈-1.73287 kJ/mol.
  - interpretation: A coefficient above one raises this model chemical potential relative to its chosen ideal reference; below one lowers it. This does not by itself determine phase stability.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: γ=0.5; departure ≈-1.73287 kJ/mol.
  - limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Activity and mole fraction refer to the same state and standard-state convention.
    - Positive x and a are required for these ratios and logarithms.
    - No complete composition-dependent coefficient curve is supplied.
- Item:
  - id: math:example:activity-coefficients:case-4
  - title: Recover composition from activity and coefficient
  - role: original_guided_example
  - question: Recover composition from activity and coefficient
  - setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
  - assumptions:
    - Use exactly the stated case givens: Supplied activity a=0.2 and mole-fraction coefficient γ=0.8 under one matching convention.
  - inputs:
    - description: Supplied activity a=0.2 and mole-fraction coefficient γ=0.8 under one matching convention.
  - steps:
    - Item:
      - index: 1
      - expression: x=a/\gamma
      - reason: Invert a=γx.
    - Item:
      - index: 2
      - expression: x=0.2/0.8=0.25
      - reason: Check the recovered mole fraction lies in the allowed interval.
  - result:
    - conclusion: Component mole fraction 0.25.
  - interpretation: This is an inverse state-ledger calculation; the coefficient was supplied rather than predicted from composition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Component mole fraction 0.25.
  - limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Activity and mole fraction refer to the same state and standard-state convention.
    - Positive x and a are required for these ratios and logarithms.
    - No complete composition-dependent coefficient curve is supplied.
- Item:
  - id: math:example:activity-coefficients:case-5
  - title: A coefficient of one at one state
  - role: original_guided_example
  - question: A coefficient of one at one state
  - setting: A fictional solution reference table supplies activities and mole fractions. The reader recovers each coefficient and converts it into an excess chemical-potential contribution.
  - assumptions:
    - Use exactly the stated case givens: At assigned x=0.3, supplied a=0.3 and RT=2.5 kJ/mol.
  - inputs:
    - description: At assigned x=0.3, supplied a=0.3 and RT=2.5 kJ/mol.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma=0.3/0.3=1
      - reason: Activity matches the composition scale at this state.
    - Item:
      - index: 2
      - expression: \mu-\mu_{\mathrm{ideal}}=2.5\ln1=0
      - reason: The matching excess chemical-potential contribution vanishes.
  - result:
    - conclusion: Zero departure from the matching ideal chemical potential at this state.
  - interpretation: One value γ=1 does not prove the solution is ideal at every composition and temperature.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Zero departure from the matching ideal chemical potential at this state.
  - limits: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Activity and mole fraction refer to the same state and standard-state convention.
    - Positive x and a are required for these ratios and logarithms.
    - No complete composition-dependent coefficient curve is supplied.

## Glossary

- Item:
  - id: local-activity-coefficients-excess-potential
  - title: Excess chemical potential
  - definition: The chemical-potential difference from a specified ideal reference at the same state variables.
  - example: A coefficient 2 gives an excess contribution RT ln 2.
  - symbols:
    []
- Item:
  - id: local-activity-coefficients-coefficient-convention
  - title: Coefficient convention
  - definition: The composition scale and standard state that define an activity coefficient.
  - example: A mole-fraction coefficient cannot be treated as a molality coefficient without conversion.
  - symbols:
    []
- Item:
  - id: local-activity-coefficients-ideal-reference
  - title: Matching ideal reference
  - definition: The ideal model using the same reference convention as the nonideal comparison.
  - example: The comparison uses μideal=μ°+RT ln x.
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
  - target: math:concept:activity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:activity-coefficients
- renderer id: activity-coefficients-visual-model
- renderer version: 1
- model id: activity-coefficients-visual-model
- model revision: 1
- expression id: ast:activity-coefficients:expression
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
      - case-1: Composition 0.1, activity 0.1
      - case-2: Composition 0.1, activity 0.2
      - case-3: Composition 0.2, activity 0.1
      - case-4: Recover composition from activity and coefficient
      - case-5: A coefficient of one at one state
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
  - Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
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
  - prompt: How large is the thermodynamic departure from an ideal composition model?
  - answer: An activity coefficient compares a component’s activity with its concentration scale under a stated standard state. Its logarithm measures a chemical-potential departure from the corresponding ideal reference; coefficients from different conventions cannot be compared without conversion.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Composition 0.1, activity 0.1
  - mapping: A coefficient above one raises this model chemical potential relative to its chosen ideal reference; below one lowers it. This does not by itself determine phase stability.
  - limitations: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - evidence kind: constructed_example
  - example ref: math:example:activity-coefficients:case-1
- Item:
  - context: Composition 0.1, activity 0.2
  - mapping: A coefficient above one raises this model chemical potential relative to its chosen ideal reference; below one lowers it. This does not by itself determine phase stability.
  - limitations: Five independent assigned states do not define a thermodynamically consistent activity-coefficient function over all compositions or temperatures.
  - evidence kind: constructed_example
  - example ref: math:example:activity-coefficients:case-2

## Source Refs

- source:local-completion:activity-coefficients

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:activity-coefficients. [Original offline authoring: Activity coefficients](). Locator: content/planning/local-physical-completion.json · activity-coefficients. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
