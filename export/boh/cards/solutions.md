---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:solutions", "id": "math:concept:solutions", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:solutions", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9382ffd877e0ce2910dd4ff65e6bbb356ebd1b0fe5dbda831ad210bead4844e3"}, "purpose": "How can a mixture describe composition without confusing mass and moles?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9382ffd877e0ce2910dd4ff65e6bbb356ebd1b0fe5dbda831ad210bead4844e3", "status": "draft", "title": "Solutions", "topics": ["mathematics", "thermodynamics", "solutions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Solutions

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:solutions; revision 0.1.0-draft. Setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses. Expression: $x_A=\frac{n_A}{n_A+n_B},\qquad x_B=1-x_A$. Conditions required for a defined value (a case may test their violation): Positive total mole amount; each component amount is nonnegative. A homogeneous phase is declared for the mixtures, not established by the fraction calculation. Pure endpoints are limiting compositions rather than two-component solutions. Scope: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.

## Schema Version

0.1.0

## Id

math:concept:solutions

## Slug

solutions

## Type

concept

## Title

Solutions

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

- solutions

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a mixture describe composition without confusing mass and moles?

## Meaning

A solution is a homogeneous phase containing more than one component. Mole fractions describe its composition by counting chemical amounts relative to the total; they are neither mass fractions nor, by themselves, activities. Pure-component endpoints can be used as composition limits.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
- formal latex: x_A=\frac{n_A}{n_A+n_B},\qquad x_B=1-x_A
- signature:
  - n A,n B: mole amounts of the two components
  - x A,x B: dimensionless component mole fractions
  - n: total mole amount nA+nB
- conditions:
  - Positive total mole amount; each component amount is nonnegative.
  - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
  - Pure endpoints are limiting compositions rather than two-component solutions.
- domain notes: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:solutions

## Grammar

- pronunciation: Solutions
- expression latex: x_A=\frac{n_A}{n_A+n_B},\qquad x_B=1-x_A
- formation rule: A solution is a homogeneous phase containing more than one component. Mole fractions describe its composition by counting chemical amounts relative to the total; they are neither mass fractions nor, by themselves, activities. Pure-component endpoints can be used as composition limits.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n_A,n_B
    - role: mole amounts of the two components
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_A,x_B
    - role: dimensionless component mole fractions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: total mole amount nA+nB
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:solutions:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x_A=\frac{n_A}{n_A+n_B},\qquad x_B=1-x_A
      - scope ref: scope:solutions
  - scopes:
    - Item:
      - id: scope:solutions
      - kind: guidedConcept
      - domain condition: Positive total mole amount; each component amount is nonnegative. A homogeneous phase is declared for the mixtures, not established by the fraction calculation. Pure endpoints are limiting compositions rather than two-component solutions.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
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
  - claim: Use moles consistently for both components.
  - status: author-derived guided explanation; review pending
  - conditions: Positive total mole amount; each component amount is nonnegative. A homogeneous phase is declared for the mixtures, not established by the fraction calculation. Pure endpoints are limiting compositions rather than two-component solutions.
  - derivation: n=n_A+n_B
- Item:
  - claim: Divide a component amount by the total.
  - status: author-derived guided explanation; review pending
  - conditions: Positive total mole amount; each component amount is nonnegative. A homogeneous phase is declared for the mixtures, not established by the fraction calculation. Pure endpoints are limiting compositions rather than two-component solutions.
  - derivation: x_A=n_A/n
- Item:
  - claim: All component shares sum to one.
  - status: author-derived guided explanation; review pending
  - conditions: Positive total mole amount; each component amount is nonnegative. A homogeneous phase is declared for the mixtures, not established by the fraction calculation. Pure endpoints are limiting compositions rather than two-component solutions.
  - derivation: x_A+x_B=1

## Examples

- Item:
  - id: math:example:solutions:case-1
  - title: 1 mol A with 1 mol B
  - role: original_guided_example
  - question: 1 mol A with 1 mol B
  - setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
  - assumptions:
    - Use exactly the stated case givens: Declared homogeneous binary state with nA=1 mol and nB=1 mol.
  - inputs:
    - description: Declared homogeneous binary state with nA=1 mol and nB=1 mol.
  - steps:
    - Item:
      - index: 1
      - expression: n=1+1=2
      - reason: Add constituent mole amounts in a common unit.
    - Item:
      - index: 2
      - expression: x_A=1/2=0.5,\quad x_B=1/2=0.5
      - reason: Divide each component amount by the positive total.
  - result:
    - conclusion: Mole fractions (0.5, 0.5); their sum is one.
  - interpretation: These fractions describe composition only; they do not establish ideal behavior or a stable single phase.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mole fractions (0.5, 0.5); their sum is one.
  - limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Positive total mole amount; each component amount is nonnegative.
    - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
    - Pure endpoints are limiting compositions rather than two-component solutions.
- Item:
  - id: math:example:solutions:case-2
  - title: 1 mol A with 3 mol B
  - role: original_guided_example
  - question: 1 mol A with 3 mol B
  - setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
  - assumptions:
    - Use exactly the stated case givens: Declared homogeneous binary state with nA=1 mol and nB=3 mol.
  - inputs:
    - description: Declared homogeneous binary state with nA=1 mol and nB=3 mol.
  - steps:
    - Item:
      - index: 1
      - expression: n=1+3=4
      - reason: Add constituent mole amounts in a common unit.
    - Item:
      - index: 2
      - expression: x_A=1/4=0.25,\quad x_B=3/4=0.75
      - reason: Divide each component amount by the positive total.
  - result:
    - conclusion: Mole fractions (0.25, 0.75); their sum is one.
  - interpretation: These fractions describe composition only; they do not establish ideal behavior or a stable single phase.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mole fractions (0.25, 0.75); their sum is one.
  - limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Positive total mole amount; each component amount is nonnegative.
    - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
    - Pure endpoints are limiting compositions rather than two-component solutions.
- Item:
  - id: math:example:solutions:case-3
  - title: 3 mol A with 1 mol B
  - role: original_guided_example
  - question: 3 mol A with 1 mol B
  - setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
  - assumptions:
    - Use exactly the stated case givens: Declared homogeneous binary state with nA=3 mol and nB=1 mol.
  - inputs:
    - description: Declared homogeneous binary state with nA=3 mol and nB=1 mol.
  - steps:
    - Item:
      - index: 1
      - expression: n=3+1=4
      - reason: Add constituent mole amounts in a common unit.
    - Item:
      - index: 2
      - expression: x_A=3/4=0.75,\quad x_B=1/4=0.25
      - reason: Divide each component amount by the positive total.
  - result:
    - conclusion: Mole fractions (0.75, 0.25); their sum is one.
  - interpretation: These fractions describe composition only; they do not establish ideal behavior or a stable single phase.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mole fractions (0.75, 0.25); their sum is one.
  - limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Positive total mole amount; each component amount is nonnegative.
    - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
    - Pure endpoints are limiting compositions rather than two-component solutions.
- Item:
  - id: math:example:solutions:case-4
  - title: Equal masses do not mean equal mole fractions
  - role: original_guided_example
  - question: Equal masses do not mean equal mole fractions
  - setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical components have molar masses MA=20 g/mol, MB=40 g/mol; take 20 g of each and assume one homogeneous phase.
  - inputs:
    - description: Hypothetical components have molar masses MA=20 g/mol, MB=40 g/mol; take 20 g of each and assume one homogeneous phase.
  - steps:
    - Item:
      - index: 1
      - expression: n_A=20/20=1,\quad n_B=20/40=0.5
      - reason: Convert masses separately into chemical amounts.
    - Item:
      - index: 2
      - expression: x_A=1/(1+0.5)=2/3,\quad x_B=1/3
      - reason: Normalize mole amounts rather than masses.
  - result:
    - conclusion: Equal mass fractions but mole fractions 2/3 and 1/3.
  - interpretation: Different molar masses make particle-number composition differ from mass composition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Equal mass fractions but mole fractions 2/3 and 1/3.
  - limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Positive total mole amount; each component amount is nonnegative.
    - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
    - Pure endpoints are limiting compositions rather than two-component solutions.
- Item:
  - id: math:example:solutions:case-5
  - title: Choose amounts for a target composition
  - role: original_guided_example
  - question: Choose amounts for a target composition
  - setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
  - assumptions:
    - Use exactly the stated case givens: Target xA=0.2 in total amount n=5 mol; the binary-state amounts must be nonnegative.
  - inputs:
    - description: Target xA=0.2 in total amount n=5 mol; the binary-state amounts must be nonnegative.
  - steps:
    - Item:
      - index: 1
      - expression: n_A=x_An=0.2(5)=1
      - reason: Invert the mole-fraction definition for component A.
    - Item:
      - index: 2
      - expression: n_B=5-1=4
      - reason: Assign the remaining amount to B.
  - result:
    - conclusion: Amounts 1 mol A and 4 mol B.
  - interpretation: This specifies a composition ledger, not whether the actual components form a stable homogeneous phase.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Amounts 1 mol A and 4 mol B.
  - limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Positive total mole amount; each component amount is nonnegative.
    - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
    - Pure endpoints are limiting compositions rather than two-component solutions.

## Glossary

- Item:
  - id: local-solutions-homogeneous-phase
  - title: Homogeneous phase
  - definition: A thermodynamic phase with uniform intensive composition at the scale of the model.
  - example: A declared well-mixed binary liquid is modeled as one homogeneous phase.
  - symbols:
    []
- Item:
  - id: local-solutions-mole-fraction
  - title: Mole fraction
  - definition: A component mole amount divided by the mixture total mole amount.
  - example: One mole A plus three moles B gives xA=0.25.
  - symbols:
    []
- Item:
  - id: local-solutions-binary-mixture
  - title: Binary mixture
  - definition: A mixture described by two chemical components.
  - example: Tracking A and B gives one independent mole fraction because xB=1−xA.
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

- component id: component:solutions
- renderer id: solutions-visual-model
- renderer version: 1
- model id: solutions-visual-model
- model revision: 1
- expression id: ast:solutions:expression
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
      - case-1: 1 mol A with 1 mol B
      - case-2: 1 mol A with 3 mol B
      - case-3: 3 mol A with 1 mol B
      - case-4: Equal masses do not mean equal mole fractions
      - case-5: Choose amounts for a target composition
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
  - Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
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
  - prompt: How can a mixture describe composition without confusing mass and moles?
  - answer: A solution is a homogeneous phase containing more than one component. Mole fractions describe its composition by counting chemical amounts relative to the total; they are neither mass fractions nor, by themselves, activities. Pure-component endpoints can be used as composition limits.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 1 mol A with 1 mol B
  - mapping: These fractions describe composition only; they do not establish ideal behavior or a stable single phase.
  - limitations: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - evidence kind: constructed_example
  - example ref: math:example:solutions:case-1
- Item:
  - context: 1 mol A with 3 mol B
  - mapping: These fractions describe composition only; they do not establish ideal behavior or a stable single phase.
  - limitations: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
  - evidence kind: constructed_example
  - example ref: math:example:solutions:case-2

## Source Refs

- source:local-completion:solutions

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:solutions. [Original offline authoring: Solutions](). Locator: content/planning/local-physical-completion.json · solutions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
