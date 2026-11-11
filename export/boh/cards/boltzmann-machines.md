---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:boltzmann-machines", "id": "math:concept:boltzmann-machines", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:boltzmann-machines", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "183db8425379c1602af5bda85ac13c9661b82cb3ca0ec17284ec5369dd852569"}, "purpose": "How does an energy difference become a probability difference?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "183db8425379c1602af5bda85ac13c9661b82cb3ca0ec17284ec5369dd852569", "status": "draft", "title": "Boltzmann machines", "topics": ["mathematics", "computation", "boltzmann machines"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Boltzmann machines

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:boltzmann-machines; revision 0.1.0-draft. Setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile. Expression: $P(s)=\frac{\exp(-E(s)/T)}{Z},\qquad Z=\sum_s\exp(-E(s)/T)$. Conditions required for a defined value (a case may test their violation): There are finitely many states and T is positive. Energies and temperature use compatible dimensionless units here. The distribution is specified directly; no sampling-convergence claim is assumed. Scope: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.

## Schema Version

0.1.0

## Id

math:concept:boltzmann-machines

## Slug

boltzmann-machines

## Type

concept

## Title

Boltzmann machines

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

- boltzmann machines

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How does an energy difference become a probability difference?

## Meaning

A finite Boltzmann model assigns higher probability to lower-energy states through an exponential weight. A positive temperature parameter controls how sharply the probabilities favor low energy. Normalization turns the weights into a distribution; it does not by itself train the model.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:exponential-change
- depth:
  []

## Definition

- setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
- formal latex: P(s)=\frac{\exp(-E(s)/T)}{Z},\qquad Z=\sum_s\exp(-E(s)/T)
- signature:
  - s: one state of the finite model
  - E(s): dimensionless energy assigned to model state s
  - T: positive model temperature
  - Z: sum of all state weights
  - P: probability mass assigned to one finite model state
- conditions:
  - There are finitely many states and T is positive.
  - Energies and temperature use compatible dimensionless units here.
  - The distribution is specified directly; no sampling-convergence claim is assumed.
- domain notes: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:boltzmann-machines

## Grammar

- pronunciation: Boltzmann machines
- expression latex: P(s)=\frac{\exp(-E(s)/T)}{Z},\qquad Z=\sum_s\exp(-E(s)/T)
- formation rule: A finite Boltzmann model assigns higher probability to lower-energy states through an exponential weight. A positive temperature parameter controls how sharply the probabilities favor low energy. Normalization turns the weights into a distribution; it does not by itself train the model.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: s
    - role: one state of the finite model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E(s)
    - role: dimensionless energy assigned to model state s
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: positive model temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Z
    - role: sum of all state weights
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability mass assigned to one finite model state
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:boltzmann-machines:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: P(s)=\frac{\exp(-E(s)/T)}{Z},\qquad Z=\sum_s\exp(-E(s)/T)
      - scope ref: scope:boltzmann-machines
  - scopes:
    - Item:
      - id: scope:boltzmann-machines
      - kind: guidedConcept
      - domain condition: There are finitely many states and T is positive. Energies and temperature use compatible dimensionless units here. The distribution is specified directly; no sampling-convergence claim is assumed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: A higher energy receives a smaller positive weight.
  - status: author-derived guided explanation; review pending
  - conditions: There are finitely many states and T is positive. Energies and temperature use compatible dimensionless units here. The distribution is specified directly; no sampling-convergence claim is assumed.
  - derivation: a_s=\exp(-E(s)/T)
- Item:
  - claim: Add every state weight, including the chosen state.
  - status: author-derived guided explanation; review pending
  - conditions: There are finitely many states and T is positive. Energies and temperature use compatible dimensionless units here. The distribution is specified directly; no sampling-convergence claim is assumed.
  - derivation: Z=\sum_s a_s
- Item:
  - claim: Divide a state weight by the common total.
  - status: author-derived guided explanation; review pending
  - conditions: There are finitely many states and T is positive. Energies and temperature use compatible dimensionless units here. The distribution is specified directly; no sampling-convergence claim is assumed.
  - derivation: P(s)=a_s/Z

## Examples

- Item:
  - id: math:example:boltzmann-machines:case-1
  - title: Favor a lower energy
  - role: original_guided_example
  - question: Favor a lower energy
  - setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
  - assumptions:
    - Use exactly the stated case givens: Two energies 0 and ln(3); T=1.
  - inputs:
    - description: Two energies 0 and ln(3); T=1.
  - steps:
    - Item:
      - index: 1
      - expression: Weights are 1 and 1/3
      - reason: Exponentiating minus ln(3) gives one third.
    - Item:
      - index: 2
      - expression: Z=4/3; P(first)=3/4
      - reason: Normalize both weights together.
  - result:
    - conclusion: Probabilities 0.75 and 0.25.
  - interpretation: The lower-energy tile is more likely, not certain.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probabilities 0.75 and 0.25.
  - limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are finitely many states and T is positive.
    - Energies and temperature use compatible dimensionless units here.
    - The distribution is specified directly; no sampling-convergence claim is assumed.
- Item:
  - id: math:example:boltzmann-machines:case-2
  - title: Equal energies
  - role: original_guided_example
  - question: Equal energies
  - setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
  - assumptions:
    - Use exactly the stated case givens: Both energies are 2; T=1.
  - inputs:
    - description: Both energies are 2; T=1.
  - steps:
    - Item:
      - index: 1
      - expression: Both weights are exp(−2)
      - reason: Equal energies give equal weights.
    - Item:
      - index: 2
      - expression: Each weight / (2 exp(−2))=1/2
      - reason: The common factor cancels.
  - result:
    - conclusion: Each tile has probability 0.5.
  - interpretation: Absolute energy alone does not break a tie.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Each tile has probability 0.5.
  - limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are finitely many states and T is positive.
    - Energies and temperature use compatible dimensionless units here.
    - The distribution is specified directly; no sampling-convergence claim is assumed.
- Item:
  - id: math:example:boltzmann-machines:case-3
  - title: Increase temperature
  - role: original_guided_example
  - question: Increase temperature
  - setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
  - assumptions:
    - Use exactly the stated case givens: Energies 0 and ln(3); T=2.
  - inputs:
    - description: Energies 0 and ln(3); T=2.
  - steps:
    - Item:
      - index: 1
      - expression: Weights are 1 and 1/√3
      - reason: The energy gap is divided by a larger temperature.
    - Item:
      - index: 2
      - expression: P(first)=√3/(√3+1)≈0.634
      - reason: Normalize the less unequal weights.
  - result:
    - conclusion: Probability moves from 0.75 to about 0.634.
  - interpretation: Higher temperature makes this pair less sharply differentiated.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability moves from 0.75 to about 0.634.
  - limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are finitely many states and T is positive.
    - Energies and temperature use compatible dimensionless units here.
    - The distribution is specified directly; no sampling-convergence claim is assumed.
- Item:
  - id: math:example:boltzmann-machines:case-4
  - title: Shift all energies
  - role: original_guided_example
  - question: Shift all energies
  - setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
  - assumptions:
    - Use exactly the stated case givens: Energies 0 and ln(3) become 5 and 5+ln(3); T=1.
  - inputs:
    - description: Energies 0 and ln(3) become 5 and 5+ln(3); T=1.
  - steps:
    - Item:
      - index: 1
      - expression: Weights become exp(−5) and exp(−5)/3
      - reason: The shift multiplies both weights by the same factor.
    - Item:
      - index: 2
      - expression: P(first)=exp(−5)/(4 exp(−5)/3)=3/4
      - reason: The factor cancels in normalization.
  - result:
    - conclusion: The probabilities do not change.
  - interpretation: Only energy differences affect these normalized probabilities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The probabilities do not change.
  - limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are finitely many states and T is positive.
    - Energies and temperature use compatible dimensionless units here.
    - The distribution is specified directly; no sampling-convergence claim is assumed.
- Item:
  - id: math:example:boltzmann-machines:case-5
  - title: Add a third state
  - role: original_guided_example
  - question: Add a third state
  - setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
  - assumptions:
    - Use exactly the stated case givens: Energies 0,0,ln(2); T=1.
  - inputs:
    - description: Energies 0,0,ln(2); T=1.
  - steps:
    - Item:
      - index: 1
      - expression: Weights are 1,1,1/2; Z=5/2
      - reason: Include every possible state in the normalizer.
    - Item:
      - index: 2
      - expression: Probabilities are 2/5,2/5,1/5
      - reason: Divide each weight by 5/2.
  - result:
    - conclusion: Total probability is 1.
  - interpretation: Adding a state changes the normalization of existing states.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Total probability is 1.
  - limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are finitely many states and T is positive.
    - Energies and temperature use compatible dimensionless units here.
    - The distribution is specified directly; no sampling-convergence claim is assumed.

## Glossary

- Item:
  - id: local-boltzmann-machines-gibbs-weight
  - title: Gibbs weight
  - definition: The positive exponential weight assigned to a state from its energy and temperature.
  - example: Energy ln(3) at temperature 1 gives weight 1/3.
  - symbols:
    []
- Item:
  - id: local-boltzmann-machines-partition-function
  - title: Partition function
  - definition: The total of the weights used to normalize the distribution.
  - example: Weights 1 and 1/3 sum to 4/3.
  - symbols:
    []
- Item:
  - id: local-boltzmann-machines-model-temperature
  - title: Model temperature
  - definition: A positive scale controlling sensitivity to energy differences.
  - example: Doubling it reduces the exponent magnitude.
  - symbols:
    []
- Item:
  - id: local-boltzmann-machines-energy-gap
  - title: Energy gap
  - definition: The difference between the energies of two states.
  - example: A common shift of both energies leaves their gap unchanged.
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
  - target: math:concept:exponential-change
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:boltzmann-machines
- renderer id: boltzmann-machines-visual-model
- renderer version: 1
- model id: boltzmann-machines-visual-model
- model revision: 1
- expression id: ast:boltzmann-machines:expression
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
      - case-1: Favor a lower energy
      - case-2: Equal energies
      - case-3: Increase temperature
      - case-4: Shift all energies
      - case-5: Add a third state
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
  - A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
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
  - prompt: How does an energy difference become a probability difference?
  - answer: A finite Boltzmann model assigns higher probability to lower-energy states through an exponential weight. A positive temperature parameter controls how sharply the probabilities favor low energy. Normalization turns the weights into a distribution; it does not by itself train the model.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Favor a lower energy
  - mapping: The lower-energy tile is more likely, not certain.
  - limitations: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - evidence kind: constructed_example
  - example ref: math:example:boltzmann-machines:case-1
- Item:
  - context: Equal energies
  - mapping: Absolute energy alone does not break a tie.
  - limitations: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
  - evidence kind: constructed_example
  - example ref: math:example:boltzmann-machines:case-2

## Source Refs

- source:local-completion:boltzmann-machines

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:boltzmann-machines. [Original offline authoring: Boltzmann machines](). Locator: content/planning/local-systems-completion.json · boltzmann-machines. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
