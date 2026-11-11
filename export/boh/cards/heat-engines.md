---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:heat-engines", "id": "math:concept:heat-engines", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-engines", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "684aac337471a6bcebcd1da3f28422a7378fd1215e831c6645e7e8983c89d965"}, "purpose": "How do reservoir temperatures limit heat-to-work conversion?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "684aac337471a6bcebcd1da3f28422a7378fd1215e831c6645e7e8983c89d965", "status": "draft", "title": "Heat engines", "topics": ["mathematics", "physics", "heat engines"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Heat engines

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:heat-engines; revision 0.1.0-draft. Setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work. Expression: $\eta=\frac{W_{\mathrm{out}}}{Q_h}\leq1-\frac{T_c}{T_h}$. Conditions required for a defined value (a case may test their violation): A cyclic engine operates only between two fixed thermal reservoirs. 0<Tc<Th and all temperatures use kelvin. Equality represents the reversible ideal limit, not an ordinary device. Scope: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.

## Schema Version

0.1.0

## Id

math:concept:heat-engines

## Slug

heat-engines

## Type

concept

## Title

Heat engines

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

- heat engines

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

How do reservoir temperatures limit heat-to-work conversion?

## Meaning

A cyclic heat engine takes heat from a hot reservoir, delivers work and rejects heat to a colder reservoir. The reversible Carnot efficiency is an upper bound for an engine operating only between two fixed-temperature reservoirs; energy conservation alone does not provide that bound.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
- formal latex: \eta=\frac{W_{\mathrm{out}}}{Q_h}\leq1-\frac{T_c}{T_h}
- signature:
  - \eta: heat-engine efficiency
  - W {\mathrm{out}}: positive net work delivered per cycle
  - Q h: positive heat absorbed from the hot reservoir
  - T c,T h: cold and hot reservoir absolute temperatures
- conditions:
  - A cyclic engine operates only between two fixed thermal reservoirs.
  - 0<Tc<Th and all temperatures use kelvin.
  - Equality represents the reversible ideal limit, not an ordinary device.
- domain notes: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:heat-engines

## Grammar

- pronunciation: Heat engines
- expression latex: \eta=\frac{W_{\mathrm{out}}}{Q_h}\leq1-\frac{T_c}{T_h}
- formation rule: A cyclic heat engine takes heat from a hot reservoir, delivers work and rejects heat to a colder reservoir. The reversible Carnot efficiency is an upper bound for an engine operating only between two fixed-temperature reservoirs; energy conservation alone does not provide that bound.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \eta
    - role: heat-engine efficiency
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W_{\mathrm{out}}
    - role: positive net work delivered per cycle
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q_h
    - role: positive heat absorbed from the hot reservoir
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_c,T_h
    - role: cold and hot reservoir absolute temperatures
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:heat-engines:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \eta=\frac{W_{\mathrm{out}}}{Q_h}\leq1-\frac{T_c}{T_h}
      - scope ref: scope:heat-engines
  - scopes:
    - Item:
      - id: scope:heat-engines
      - kind: guidedConcept
      - domain condition: A cyclic engine operates only between two fixed thermal reservoirs. 0<Tc<Th and all temperatures use kelvin. Equality represents the reversible ideal limit, not an ordinary device.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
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
  - claim: The hot reservoir supplies positive heat per cycle.
  - status: author-derived guided explanation; review pending
  - conditions: A cyclic engine operates only between two fixed thermal reservoirs. 0<Tc<Th and all temperatures use kelvin. Equality represents the reversible ideal limit, not an ordinary device.
  - derivation: Q_h>0
- Item:
  - claim: Reversibility gives the greatest permitted work fraction.
  - status: author-derived guided explanation; review pending
  - conditions: A cyclic engine operates only between two fixed thermal reservoirs. 0<Tc<Th and all temperatures use kelvin. Equality represents the reversible ideal limit, not an ordinary device.
  - derivation: \eta_{\mathrm{Carnot}}=1-T_c/T_h
- Item:
  - claim: The input heat scales the permitted work output.
  - status: author-derived guided explanation; review pending
  - conditions: A cyclic engine operates only between two fixed thermal reservoirs. 0<Tc<Th and all temperatures use kelvin. Equality represents the reversible ideal limit, not an ordinary device.
  - derivation: W_{\mathrm{out}}\leq Q_h\eta_{\mathrm{Carnot}}

## Examples

- Item:
  - id: math:example:heat-engines:case-1
  - title: Cold reservoir 150 K
  - role: original_guided_example
  - question: Cold reservoir 150 K
  - setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
  - assumptions:
    - Use exactly the stated case givens: Two fixed reservoirs: Th=600 K and Tc=150 K; heat input Qh=1000 J per hypothetical cycle.
  - inputs:
    - description: Two fixed reservoirs: Th=600 K and Tc=150 K; heat input Qh=1000 J per hypothetical cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \eta_{\mathrm{Carnot}}=1-150/600=0.75
      - reason: Use absolute temperatures for the reversible two-reservoir ceiling.
    - Item:
      - index: 2
      - expression: W_{\mathrm{out}}\leq1000(0.75)=750
      - reason: Multiply input heat by the ceiling; equality requires a reversible cycle.
  - result:
    - conclusion: Reversible ceiling 75%; maximum permitted work 750 J per cycle.
  - interpretation: Actual irreversible engines operating only between these reservoirs have lower efficiency; the arithmetic is not an actual device performance prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reversible ceiling 75%; maximum permitted work 750 J per cycle.
  - limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A cyclic engine operates only between two fixed thermal reservoirs.
    - 0<Tc<Th and all temperatures use kelvin.
    - Equality represents the reversible ideal limit, not an ordinary device.
- Item:
  - id: math:example:heat-engines:case-2
  - title: Cold reservoir 225 K
  - role: original_guided_example
  - question: Cold reservoir 225 K
  - setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
  - assumptions:
    - Use exactly the stated case givens: Two fixed reservoirs: Th=600 K and Tc=225 K; heat input Qh=1000 J per hypothetical cycle.
  - inputs:
    - description: Two fixed reservoirs: Th=600 K and Tc=225 K; heat input Qh=1000 J per hypothetical cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \eta_{\mathrm{Carnot}}=1-225/600=0.625
      - reason: Use absolute temperatures for the reversible two-reservoir ceiling.
    - Item:
      - index: 2
      - expression: W_{\mathrm{out}}\leq1000(0.625)=625
      - reason: Multiply input heat by the ceiling; equality requires a reversible cycle.
  - result:
    - conclusion: Reversible ceiling 62.5%; maximum permitted work 625 J per cycle.
  - interpretation: Actual irreversible engines operating only between these reservoirs have lower efficiency; the arithmetic is not an actual device performance prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reversible ceiling 62.5%; maximum permitted work 625 J per cycle.
  - limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A cyclic engine operates only between two fixed thermal reservoirs.
    - 0<Tc<Th and all temperatures use kelvin.
    - Equality represents the reversible ideal limit, not an ordinary device.
- Item:
  - id: math:example:heat-engines:case-3
  - title: Cold reservoir 300 K
  - role: original_guided_example
  - question: Cold reservoir 300 K
  - setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
  - assumptions:
    - Use exactly the stated case givens: Two fixed reservoirs: Th=600 K and Tc=300 K; heat input Qh=1000 J per hypothetical cycle.
  - inputs:
    - description: Two fixed reservoirs: Th=600 K and Tc=300 K; heat input Qh=1000 J per hypothetical cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \eta_{\mathrm{Carnot}}=1-300/600=0.5
      - reason: Use absolute temperatures for the reversible two-reservoir ceiling.
    - Item:
      - index: 2
      - expression: W_{\mathrm{out}}\leq1000(0.5)=500
      - reason: Multiply input heat by the ceiling; equality requires a reversible cycle.
  - result:
    - conclusion: Reversible ceiling 50%; maximum permitted work 500 J per cycle.
  - interpretation: Actual irreversible engines operating only between these reservoirs have lower efficiency; the arithmetic is not an actual device performance prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Reversible ceiling 50%; maximum permitted work 500 J per cycle.
  - limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A cyclic engine operates only between two fixed thermal reservoirs.
    - 0<Tc<Th and all temperatures use kelvin.
    - Equality represents the reversible ideal limit, not an ordinary device.
- Item:
  - id: math:example:heat-engines:case-4
  - title: Infer a cold-reservoir temperature
  - role: original_guided_example
  - question: Infer a cold-reservoir temperature
  - setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
  - assumptions:
    - Use exactly the stated case givens: An ideal reversible two-reservoir cycle has Th=500 K and efficiency 0.4.
  - inputs:
    - description: An ideal reversible two-reservoir cycle has Th=500 K and efficiency 0.4.
  - steps:
    - Item:
      - index: 1
      - expression: T_c/T_h=1-\eta=0.6
      - reason: Invert the Carnot relation.
    - Item:
      - index: 2
      - expression: T_c=500(0.6)=300\ \mathrm K
      - reason: Recover the cold absolute temperature.
  - result:
    - conclusion: Required reversible-model cold temperature 300 K.
  - interpretation: An actual irreversible engine with the same efficiency need not have this reservoir pair; equality is specific to the reversible model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required reversible-model cold temperature 300 K.
  - limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A cyclic engine operates only between two fixed thermal reservoirs.
    - 0<Tc<Th and all temperatures use kelvin.
    - Equality represents the reversible ideal limit, not an ordinary device.
- Item:
  - id: math:example:heat-engines:case-5
  - title: A proposed efficiency violates the temperature ceiling
  - role: original_guided_example
  - question: A proposed efficiency violates the temperature ceiling
  - setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
  - assumptions:
    - Use exactly the stated case givens: A proposed engine between 600 K and 300 K claims 700 J net work from 1000 J hot-reservoir heat per cycle.
  - inputs:
    - description: A proposed engine between 600 K and 300 K claims 700 J net work from 1000 J hot-reservoir heat per cycle.
  - steps:
    - Item:
      - index: 1
      - expression: \eta_{\mathrm{claim}}=700/1000=0.7
      - reason: Calculate the claimed efficiency.
    - Item:
      - index: 2
      - expression: \eta_{\mathrm{max}}=1-300/600=0.5<0.7
      - reason: Compare with the two-reservoir reversible bound.
  - result:
    - conclusion: The claim is incompatible with this two-reservoir cyclic model.
  - interpretation: Balancing 1000 J input against 700 J work and 300 J rejected heat is not sufficient; the second-law bound also matters.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The claim is incompatible with this two-reservoir cyclic model.
  - limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A cyclic engine operates only between two fixed thermal reservoirs.
    - 0<Tc<Th and all temperatures use kelvin.
    - Equality represents the reversible ideal limit, not an ordinary device.

## Glossary

- Item:
  - id: local-heat-engines-thermal-reservoir
  - title: Thermal reservoir
  - definition: An ideal source or sink maintained at one temperature while exchanging heat.
  - example: The toy hot reservoir stays at 600 K throughout a cycle.
  - symbols:
    []
- Item:
  - id: local-heat-engines-carnot-bound
  - title: Carnot bound
  - definition: The reversible maximum efficiency for a two-reservoir cyclic heat engine.
  - example: Between 600 K and 300 K the efficiency ceiling is 0.5.
  - symbols:
    []
- Item:
  - id: local-heat-engines-rejected-heat
  - title: Rejected heat
  - definition: Heat delivered from the engine to its lower-temperature reservoir.
  - example: An ideal 1000 J input and 500 J output-work cycle rejects 500 J.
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

- component id: component:heat-engines
- renderer id: heat-engines-visual-model
- renderer version: 1
- model id: heat-engines-visual-model
- model revision: 1
- expression id: ast:heat-engines:expression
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
      - case-2: Cold reservoir 225 K
      - case-3: Cold reservoir 300 K
      - case-4: Infer a cold-reservoir temperature
      - case-5: A proposed efficiency violates the temperature ceiling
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
  - No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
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
  - prompt: How do reservoir temperatures limit heat-to-work conversion?
  - answer: A cyclic heat engine takes heat from a hot reservoir, delivers work and rejects heat to a colder reservoir. The reversible Carnot efficiency is an upper bound for an engine operating only between two fixed-temperature reservoirs; energy conservation alone does not provide that bound.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Cold reservoir 150 K
  - mapping: Actual irreversible engines operating only between these reservoirs have lower efficiency; the arithmetic is not an actual device performance prediction.
  - limitations: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - evidence kind: constructed_example
  - example ref: math:example:heat-engines:case-1
- Item:
  - context: Cold reservoir 225 K
  - mapping: Actual irreversible engines operating only between these reservoirs have lower efficiency; the arithmetic is not an actual device performance prediction.
  - limitations: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
  - evidence kind: constructed_example
  - example ref: math:example:heat-engines:case-2

## Source Refs

- source:local-completion:heat-engines

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:heat-engines. [Original offline authoring: Heat engines](). Locator: content/planning/local-physical-completion.json · heat-engines. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
