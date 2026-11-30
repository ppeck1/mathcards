---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:heat-pumps", "id": "math:concept:heat-pumps", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-pumps", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "98ba2a87aa85051b473edcfa7f1fbeae114224b639def16b4945fc7f83ee65ee"}, "purpose": "Why can delivered heat exceed the work put in?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "98ba2a87aa85051b473edcfa7f1fbeae114224b639def16b4945fc7f83ee65ee", "status": "draft", "title": "Heat pumps", "topics": ["mathematics", "physics", "heat pumps"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Heat pumps

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:heat-pumps; revision 0.1.0-draft. Setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work. Expression: $Q_h=Q_c+W_{\mathrm{in}},\qquad \mathrm{COP}_H=Q_h/W_{\mathrm{in}}\leq\frac{T_h}{T_h-T_c}$. Conditions required for a defined value (a case may test their violation): Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures. Numeric examples use the reversible ideal ceiling. Actual heat-transfer differences and losses are not modeled. Scope: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.

## Schema Version

0.1.0

## Id

math:concept:heat-pumps

## Slug

heat-pumps

## Type

concept

## Title

Heat pumps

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

- heat pumps

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can delivered heat exceed the work put in?

## Meaning

A heat pump uses work to move heat from a colder reservoir to a hotter one. Its heating coefficient of performance compares delivered heat with work input; the transferred heat explains why this ratio can exceed one without violating energy conservation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:heat-engines
- depth:
  []

## Definition

- setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
- formal latex: Q_h=Q_c+W_{\mathrm{in}},\qquad \mathrm{COP}_H=Q_h/W_{\mathrm{in}}\leq\frac{T_h}{T_h-T_c}
- signature:
  - Q h: positive heat delivered to the hot reservoir
  - Q c: positive heat absorbed from the cold reservoir
  - W {\mathrm{in}}: positive work supplied per cycle
  - \mathrm{COP} H: heating coefficient of performance
  - T h,T c: hot and cold absolute temperatures
- conditions:
  - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
  - Numeric examples use the reversible ideal ceiling.
  - Actual heat-transfer differences and losses are not modeled.
- domain notes: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:heat-pumps

## Grammar

- pronunciation: Heat pumps
- expression latex: Q_h=Q_c+W_{\mathrm{in}},\qquad \mathrm{COP}_H=Q_h/W_{\mathrm{in}}\leq\frac{T_h}{T_h-T_c}
- formation rule: A heat pump uses work to move heat from a colder reservoir to a hotter one. Its heating coefficient of performance compares delivered heat with work input; the transferred heat explains why this ratio can exceed one without violating energy conservation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: Q_h
    - role: positive heat delivered to the hot reservoir
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q_c
    - role: positive heat absorbed from the cold reservoir
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W_{\mathrm{in}}
    - role: positive work supplied per cycle
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathrm{COP}_H
    - role: heating coefficient of performance
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_h,T_c
    - role: hot and cold absolute temperatures
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:heat-pumps:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: Q_h=Q_c+W_{\mathrm{in}},\qquad \mathrm{COP}_H=Q_h/W_{\mathrm{in}}\leq\frac{T_h}{T_h-T_c}
      - scope ref: scope:heat-pumps
  - scopes:
    - Item:
      - id: scope:heat-pumps
      - kind: guidedConcept
      - domain condition: Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures. Numeric examples use the reversible ideal ceiling. Actual heat-transfer differences and losses are not modeled.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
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
  - claim: Work and absorbed cold-side heat both supply delivered heat.
  - status: author-derived guided explanation; review pending
  - conditions: Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures. Numeric examples use the reversible ideal ceiling. Actual heat-transfer differences and losses are not modeled.
  - derivation: Q_h=Q_c+W_{\mathrm{in}}
- Item:
  - claim: The reversible heating COP depends on reservoir temperatures.
  - status: author-derived guided explanation; review pending
  - conditions: Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures. Numeric examples use the reversible ideal ceiling. Actual heat-transfer differences and losses are not modeled.
  - derivation: \mathrm{COP}_{H,\mathrm{rev}}=T_h/(T_h-T_c)
- Item:
  - claim: Multiply work input by the ideal COP.
  - status: author-derived guided explanation; review pending
  - conditions: Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures. Numeric examples use the reversible ideal ceiling. Actual heat-transfer differences and losses are not modeled.
  - derivation: Q_h=\mathrm{COP}_{H,\mathrm{rev}}W_{\mathrm{in}}

## Examples

- Item:
  - id: math:example:heat-pumps:case-1
  - title: Cold reservoir 150 K
  - role: original_guided_example
  - question: Cold reservoir 150 K
  - setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
  - assumptions:
    - Use exactly the stated case givens: Ideal reversible heat pump with Th=300 K, Tc=150 K and positive input work Win=100 J per cycle.
  - inputs:
    - description: Ideal reversible heat pump with Th=300 K, Tc=150 K and positive input work Win=100 J per cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{COP}_H=300/(300-150)=2
      - reason: Compute the reversible heating coefficient of performance using absolute temperatures.
    - Item:
      - index: 2
      - expression: Q_h=100(2)=200,\quad Q_c=Q_h-100=100
      - reason: Use both the performance definition and the cycle energy balance.
  - result:
    - conclusion: Ideal heat delivered 200 J; heat absorbed from the cold reservoir 100 J.
  - interpretation: COP can exceed one because delivered heat includes transferred cold-reservoir heat as well as work. This does not mean energy is created.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal heat delivered 200 J; heat absorbed from the cold reservoir 100 J.
  - limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
    - Numeric examples use the reversible ideal ceiling.
    - Actual heat-transfer differences and losses are not modeled.
- Item:
  - id: math:example:heat-pumps:case-2
  - title: Cold reservoir 180 K
  - role: original_guided_example
  - question: Cold reservoir 180 K
  - setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
  - assumptions:
    - Use exactly the stated case givens: Ideal reversible heat pump with Th=300 K, Tc=180 K and positive input work Win=100 J per cycle.
  - inputs:
    - description: Ideal reversible heat pump with Th=300 K, Tc=180 K and positive input work Win=100 J per cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{COP}_H=300/(300-180)=2.5
      - reason: Compute the reversible heating coefficient of performance using absolute temperatures.
    - Item:
      - index: 2
      - expression: Q_h=100(2.5)=250,\quad Q_c=Q_h-100=150
      - reason: Use both the performance definition and the cycle energy balance.
  - result:
    - conclusion: Ideal heat delivered 250 J; heat absorbed from the cold reservoir 150 J.
  - interpretation: COP can exceed one because delivered heat includes transferred cold-reservoir heat as well as work. This does not mean energy is created.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal heat delivered 250 J; heat absorbed from the cold reservoir 150 J.
  - limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
    - Numeric examples use the reversible ideal ceiling.
    - Actual heat-transfer differences and losses are not modeled.
- Item:
  - id: math:example:heat-pumps:case-3
  - title: Cold reservoir 200 K
  - role: original_guided_example
  - question: Cold reservoir 200 K
  - setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
  - assumptions:
    - Use exactly the stated case givens: Ideal reversible heat pump with Th=300 K, Tc=200 K and positive input work Win=100 J per cycle.
  - inputs:
    - description: Ideal reversible heat pump with Th=300 K, Tc=200 K and positive input work Win=100 J per cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{COP}_H=300/(300-200)=3
      - reason: Compute the reversible heating coefficient of performance using absolute temperatures.
    - Item:
      - index: 2
      - expression: Q_h=100(3)=300,\quad Q_c=Q_h-100=200
      - reason: Use both the performance definition and the cycle energy balance.
  - result:
    - conclusion: Ideal heat delivered 300 J; heat absorbed from the cold reservoir 200 J.
  - interpretation: COP can exceed one because delivered heat includes transferred cold-reservoir heat as well as work. This does not mean energy is created.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal heat delivered 300 J; heat absorbed from the cold reservoir 200 J.
  - limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
    - Numeric examples use the reversible ideal ceiling.
    - Actual heat-transfer differences and losses are not modeled.
- Item:
  - id: math:example:heat-pumps:case-4
  - title: Infer the ideal source temperature
  - role: original_guided_example
  - question: Infer the ideal source temperature
  - setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
  - assumptions:
    - Use exactly the stated case givens: Ideal reversible heating COP is 5 with hot reservoir Th=300 K.
  - inputs:
    - description: Ideal reversible heating COP is 5 with hot reservoir Th=300 K.
  - steps:
    - Item:
      - index: 1
      - expression: T_h-T_c=T_h/\mathrm{COP}_H=300/5=60
      - reason: Invert the reversible heating-COP relation.
    - Item:
      - index: 2
      - expression: T_c=300-60=240\ \mathrm K
      - reason: Recover the cold reservoir temperature.
  - result:
    - conclusion: Ideal-model source temperature 240 K.
  - interpretation: Real equipment with COP 5 cannot be assigned this source temperature from COP alone without accounting for irreversibility and operating conditions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ideal-model source temperature 240 K.
  - limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
    - Numeric examples use the reversible ideal ceiling.
    - Actual heat-transfer differences and losses are not modeled.
- Item:
  - id: math:example:heat-pumps:case-5
  - title: Check a claimed delivery against energy and temperature
  - role: original_guided_example
  - question: Check a claimed delivery against energy and temperature
  - setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
  - assumptions:
    - Use exactly the stated case givens: Between 300 K and 200 K, a proposed cyclic heat pump uses 100 J work and claims 400 J delivered heat.
  - inputs:
    - description: Between 300 K and 200 K, a proposed cyclic heat pump uses 100 J work and claims 400 J delivered heat.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{COP}_{H,\mathrm{claim}}=400/100=4
      - reason: Calculate the claimed work-normalized delivery.
    - Item:
      - index: 2
      - expression: \mathrm{COP}_{H,\mathrm{max}}=300/(300-200)=3
      - reason: Apply the two-reservoir reversible ceiling.
  - result:
    - conclusion: The claimed delivery exceeds the permitted 300 J ideal maximum.
  - interpretation: A matching first-law cold-heat entry of 300 J would balance energy but would not satisfy the stated second-law bound.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The claimed delivery exceeds the permitted 300 J ideal maximum.
  - limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
    - Numeric examples use the reversible ideal ceiling.
    - Actual heat-transfer differences and losses are not modeled.

## Glossary

- Item:
  - id: local-heat-pumps-heating-cop
  - title: Heating coefficient of performance
  - definition: Heat delivered to the hot reservoir divided by the supplied work.
  - example: Delivering 300 J with 100 J work gives heating COP 3.
  - symbols:
    []
- Item:
  - id: local-heat-pumps-heat-transfer-versus-work
  - title: Transferred heat and supplied work
  - definition: Distinct energy contributions that add in a heat pump balance.
  - example: A 300 J heat delivery can combine 200 J absorbed heat with 100 J work.
  - symbols:
    []
- Item:
  - id: local-heat-pumps-temperature-lift
  - title: Temperature lift
  - definition: The hot-minus-cold reservoir temperature difference in the stated model.
  - example: A 300 K destination and 250 K source have a 50 K lift.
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
  - target: math:concept:heat-engines
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:heat-pumps
- renderer id: heat-pumps-visual-model
- renderer version: 1
- model id: heat-pumps-visual-model
- model revision: 1
- expression id: ast:heat-pumps:expression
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
      - case-1: Cold reservoir 150 K
      - case-2: Cold reservoir 180 K
      - case-3: Cold reservoir 200 K
      - case-4: Infer the ideal source temperature
      - case-5: Check a claimed delivery against energy and temperature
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
  - Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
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
  - prompt: Why can delivered heat exceed the work put in?
  - answer: A heat pump uses work to move heat from a colder reservoir to a hotter one. Its heating coefficient of performance compares delivered heat with work input; the transferred heat explains why this ratio can exceed one without violating energy conservation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Cold reservoir 150 K
  - mapping: COP can exceed one because delivered heat includes transferred cold-reservoir heat as well as work. This does not mean energy is created.
  - limitations: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - evidence kind: constructed_example
  - example ref: math:example:heat-pumps:case-1
- Item:
  - context: Cold reservoir 180 K
  - mapping: COP can exceed one because delivered heat includes transferred cold-reservoir heat as well as work. This does not mean energy is created.
  - limitations: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
  - evidence kind: constructed_example
  - example ref: math:example:heat-pumps:case-2

## Source Refs

- source:local-completion:heat-pumps

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:heat-pumps. [Original offline authoring: Heat pumps](). Locator: content/planning/local-physical-completion.json · heat-pumps. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
