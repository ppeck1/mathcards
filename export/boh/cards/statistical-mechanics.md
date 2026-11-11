---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:statistical-mechanics", "id": "math:concept:statistical-mechanics", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:statistical-mechanics", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2495636490db112cf0750ee915c47d3ab1fe8e45d23df16e2310694231f61f64"}, "purpose": "How do microscopic energy choices produce an average thermal energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2495636490db112cf0750ee915c47d3ab1fe8e45d23df16e2310694231f61f64", "status": "draft", "title": "Statistical mechanics", "topics": ["mathematics", "physics", "statistical mechanics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Statistical mechanics

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:statistical-mechanics; revision 0.1.0-draft. Setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption. Expression: $\beta=(k_BT)^{-1},\quad Z=1+e^{-\beta\varepsilon},\quad p_{\mathrm{exc}}=e^{-\beta\varepsilon}/Z,\quad U=\varepsilon p_{\mathrm{exc}}$. Conditions required for a defined value (a case may test their violation): Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir. Positive temperature; βε=0 is used only as an infinite-temperature limit. No interactions or additional energy levels are included. Scope: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.

## Schema Version

0.1.0

## Id

math:concept:statistical-mechanics

## Slug

statistical-mechanics

## Type

concept

## Title

Statistical mechanics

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

- statistical mechanics

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

How do microscopic energy choices produce an average thermal energy?

## Meaning

Statistical mechanics connects a declared microscopic state model with macroscopic averages. In a canonical two-level system, Boltzmann weights depend on energy divided by thermal energy; normalizing them gives probabilities and then an average energy.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:expected-value
- depth:
  []

## Definition

- setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
- formal latex: \beta=(k_BT)^{-1},\quad Z=1+e^{-\beta\varepsilon},\quad p_{\mathrm{exc}}=e^{-\beta\varepsilon}/Z,\quad U=\varepsilon p_{\mathrm{exc}}
- signature:
  - \beta: inverse thermal energy
  - k B: Boltzmann constant
  - T: positive absolute temperature
  - \varepsilon: positive excited-level energy
  - Z: two-state canonical partition function
  - p {\mathrm{exc}}: excited-state probability
  - U: mean energy of one unit
  - w 0,w 1: unnormalized ground- and excited-state Boltzmann weights
  - p 0,p 1: ground- and excited-state probabilities in the two-level model
- conditions:
  - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
  - Positive temperature; βε=0 is used only as an infinite-temperature limit.
  - No interactions or additional energy levels are included.
- domain notes: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:statistical-mechanics

## Grammar

- pronunciation: Statistical mechanics
- expression latex: \beta=(k_BT)^{-1},\quad Z=1+e^{-\beta\varepsilon},\quad p_{\mathrm{exc}}=e^{-\beta\varepsilon}/Z,\quad U=\varepsilon p_{\mathrm{exc}}
- formation rule: Statistical mechanics connects a declared microscopic state model with macroscopic averages. In a canonical two-level system, Boltzmann weights depend on energy divided by thermal energy; normalizing them gives probabilities and then an average energy.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \beta
    - role: inverse thermal energy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k_B
    - role: Boltzmann constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: positive absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \varepsilon
    - role: positive excited-level energy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Z
    - role: two-state canonical partition function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_{\mathrm{exc}}
    - role: excited-state probability
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U
    - role: mean energy of one unit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_0,w_1
    - role: unnormalized ground- and excited-state Boltzmann weights
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_0,p_1
    - role: ground- and excited-state probabilities in the two-level model
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:statistical-mechanics:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \beta=(k_BT)^{-1},\quad Z=1+e^{-\beta\varepsilon},\quad p_{\mathrm{exc}}=e^{-\beta\varepsilon}/Z,\quad U=\varepsilon p_{\mathrm{exc}}
      - scope ref: scope:statistical-mechanics
  - scopes:
    - Item:
      - id: scope:statistical-mechanics
      - kind: guidedConcept
      - domain condition: Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir. Positive temperature; βε=0 is used only as an infinite-temperature limit. No interactions or additional energy levels are included.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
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
  - claim: Higher energy carries a smaller weight at positive temperature.
  - status: author-derived guided explanation; review pending
  - conditions: Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir. Positive temperature; βε=0 is used only as an infinite-temperature limit. No interactions or additional energy levels are included.
  - derivation: w_0=1,\quad w_1=e^{-\beta\varepsilon}
- Item:
  - claim: The partition function sums the weights.
  - status: author-derived guided explanation; review pending
  - conditions: Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir. Positive temperature; βε=0 is used only as an infinite-temperature limit. No interactions or additional energy levels are included.
  - derivation: Z=w_0+w_1,\quad p_1=w_1/Z
- Item:
  - claim: Multiply each energy by its probability and add.
  - status: author-derived guided explanation; review pending
  - conditions: Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir. Positive temperature; βε=0 is used only as an infinite-temperature limit. No interactions or additional energy levels are included.
  - derivation: U=0p_0+\varepsilon p_1

## Examples

- Item:
  - id: math:example:statistical-mechanics:case-1
  - title: Thermal energy ratio βε=0
  - role: original_guided_example
  - question: Thermal energy ratio βε=0
  - setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
  - assumptions:
    - Use exactly the stated case givens: Two nondegenerate levels 0 and ε>0; canonical equilibrium model with βε=0. This zero ratio is the infinite-temperature limit.
  - inputs:
    - description: Two nondegenerate levels 0 and ε>0; canonical equilibrium model with βε=0. This zero ratio is the infinite-temperature limit.
  - steps:
    - Item:
      - index: 1
      - expression: Z=1+e^{-0}\approx2
      - reason: Add the ground- and excited-level Boltzmann weights.
    - Item:
      - index: 2
      - expression: p_{\mathrm{exc}}=e^{-0}/Z\approx0.5,\quad U/\varepsilon=p_{\mathrm{exc}}
      - reason: Normalize the excited weight and compute energy relative to ε.
  - result:
    - conclusion: Excited-state probability ≈0.5; U≈0.5ε.
  - interpretation: The result is a thermal probability in this two-state model. Thermodynamic entropy would carry kB and physical units; a probability by itself is not an entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Excited-state probability ≈0.5; U≈0.5ε.
  - limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
    - Positive temperature; βε=0 is used only as an infinite-temperature limit.
    - No interactions or additional energy levels are included.
- Item:
  - id: math:example:statistical-mechanics:case-2
  - title: Thermal energy ratio βε=0.5
  - role: original_guided_example
  - question: Thermal energy ratio βε=0.5
  - setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
  - assumptions:
    - Use exactly the stated case givens: Two nondegenerate levels 0 and ε>0; canonical equilibrium model with βε=0.5. Temperature is positive.
  - inputs:
    - description: Two nondegenerate levels 0 and ε>0; canonical equilibrium model with βε=0.5. Temperature is positive.
  - steps:
    - Item:
      - index: 1
      - expression: Z=1+e^{-0.5}\approx1.60653
      - reason: Add the ground- and excited-level Boltzmann weights.
    - Item:
      - index: 2
      - expression: p_{\mathrm{exc}}=e^{-0.5}/Z\approx0.377541,\quad U/\varepsilon=p_{\mathrm{exc}}
      - reason: Normalize the excited weight and compute energy relative to ε.
  - result:
    - conclusion: Excited-state probability ≈0.377541; U≈0.377541ε.
  - interpretation: The result is a thermal probability in this two-state model. Thermodynamic entropy would carry kB and physical units; a probability by itself is not an entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Excited-state probability ≈0.377541; U≈0.377541ε.
  - limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
    - Positive temperature; βε=0 is used only as an infinite-temperature limit.
    - No interactions or additional energy levels are included.
- Item:
  - id: math:example:statistical-mechanics:case-3
  - title: Thermal energy ratio βε=1
  - role: original_guided_example
  - question: Thermal energy ratio βε=1
  - setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
  - assumptions:
    - Use exactly the stated case givens: Two nondegenerate levels 0 and ε>0; canonical equilibrium model with βε=1. Temperature is positive.
  - inputs:
    - description: Two nondegenerate levels 0 and ε>0; canonical equilibrium model with βε=1. Temperature is positive.
  - steps:
    - Item:
      - index: 1
      - expression: Z=1+e^{-1}\approx1.36788
      - reason: Add the ground- and excited-level Boltzmann weights.
    - Item:
      - index: 2
      - expression: p_{\mathrm{exc}}=e^{-1}/Z\approx0.268941,\quad U/\varepsilon=p_{\mathrm{exc}}
      - reason: Normalize the excited weight and compute energy relative to ε.
  - result:
    - conclusion: Excited-state probability ≈0.268941; U≈0.268941ε.
  - interpretation: The result is a thermal probability in this two-state model. Thermodynamic entropy would carry kB and physical units; a probability by itself is not an entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Excited-state probability ≈0.268941; U≈0.268941ε.
  - limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
    - Positive temperature; βε=0 is used only as an infinite-temperature limit.
    - No interactions or additional energy levels are included.
- Item:
  - id: math:example:statistical-mechanics:case-4
  - title: Recover the thermal energy ratio
  - role: original_guided_example
  - question: Recover the thermal energy ratio
  - setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
  - assumptions:
    - Use exactly the stated case givens: A supplied canonical two-level model has excited probability pexc=0.2 and positive level gap ε.
  - inputs:
    - description: A supplied canonical two-level model has excited probability pexc=0.2 and positive level gap ε.
  - steps:
    - Item:
      - index: 1
      - expression: p_{\mathrm{exc}}=1/(1+e^{\beta\varepsilon})\ \Rightarrow\ e^{\beta\varepsilon}=1/0.2-1=4
      - reason: Invert the normalized excited probability.
    - Item:
      - index: 2
      - expression: \beta\varepsilon=\ln4\approx1.38629
      - reason: Take the logarithm of the positive ratio.
  - result:
    - conclusion: Dimensionless gap-to-thermal-energy ratio approximately 1.38629.
  - interpretation: The probability determines βε in this declared model, not ε and temperature separately.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Dimensionless gap-to-thermal-energy ratio approximately 1.38629.
  - limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
    - Positive temperature; βε=0 is used only as an infinite-temperature limit.
    - No interactions or additional energy levels are included.
- Item:
  - id: math:example:statistical-mechanics:case-5
  - title: Shift the energy origin
  - role: original_guided_example
  - question: Shift the energy origin
  - setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
  - assumptions:
    - Use exactly the stated case givens: At β=1 per energy unit, shift levels (0,1) to (3,4) energy units without changing their gap.
  - inputs:
    - description: At β=1 per energy unit, shift levels (0,1) to (3,4) energy units without changing their gap.
  - steps:
    - Item:
      - index: 1
      - expression: Z^\prime=e^{-3}+e^{-4}=e^{-3}(1+e^{-1})
      - reason: The energy shift multiplies every weight by the same factor.
    - Item:
      - index: 2
      - expression: p_1^\prime=e^{-4}/Z^\prime=e^{-1}/(1+e^{-1})\approx0.268941
      - reason: The common factor cancels when probabilities are normalized.
  - result:
    - conclusion: Probabilities are unchanged; mean energy increases by 3 energy units.
  - interpretation: An additive energy reference changes the partition-function value but not relative level populations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probabilities are unchanged; mean energy increases by 3 energy units.
  - limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
    - Positive temperature; βε=0 is used only as an infinite-temperature limit.
    - No interactions or additional energy levels are included.

## Glossary

- Item:
  - id: local-statistical-mechanics-boltzmann-weight
  - title: Boltzmann weight
  - definition: The unnormalized canonical factor exp(−βE) for a state of energy E.
  - example: The ground-state weight is one when its reference energy is zero.
  - symbols:
    []
- Item:
  - id: local-statistical-mechanics-partition-function
  - title: Partition function
  - definition: The sum of Boltzmann weights that normalizes canonical state probabilities.
  - example: Two levels 0 and ε give Z=1+exp(−βε).
  - symbols:
    []
- Item:
  - id: local-statistical-mechanics-canonical-model
  - title: Canonical equilibrium model
  - definition: A fixed-temperature statistical model for a system exchanging energy with a thermal reservoir.
  - example: The two-level unit uses thermal probabilities fixed by β=1/(kBT).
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
  - target: math:concept:probability-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:expected-value
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:statistical-mechanics
- renderer id: statistical-mechanics-visual-model
- renderer version: 1
- model id: statistical-mechanics-visual-model
- model revision: 1
- expression id: ast:statistical-mechanics:expression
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
      - case-1: Thermal energy ratio βε=0
      - case-2: Thermal energy ratio βε=0.5
      - case-3: Thermal energy ratio βε=1
      - case-4: Recover the thermal energy ratio
      - case-5: Shift the energy origin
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
  - The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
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
  - prompt: How do microscopic energy choices produce an average thermal energy?
  - answer: Statistical mechanics connects a declared microscopic state model with macroscopic averages. In a canonical two-level system, Boltzmann weights depend on energy divided by thermal energy; normalizing them gives probabilities and then an average energy.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Thermal energy ratio βε=0
  - mapping: The result is a thermal probability in this two-state model. Thermodynamic entropy would carry kB and physical units; a probability by itself is not an entropy.
  - limitations: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - evidence kind: constructed_example
  - example ref: math:example:statistical-mechanics:case-1
- Item:
  - context: Thermal energy ratio βε=0.5
  - mapping: The result is a thermal probability in this two-state model. Thermodynamic entropy would carry kB and physical units; a probability by itself is not an entropy.
  - limitations: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - evidence kind: constructed_example
  - example ref: math:example:statistical-mechanics:case-2

## Source Refs

- source:local-completion:statistical-mechanics

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:statistical-mechanics. [Original offline authoring: Statistical mechanics](). Locator: content/planning/local-physical-completion.json · statistical-mechanics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
