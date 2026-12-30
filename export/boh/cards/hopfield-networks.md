---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:hopfield-networks", "id": "math:concept:hopfield-networks", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:hopfield-networks", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d7c0aec1b87fd56597dd0df06cc09444b555612331cb93402089f474fa3d389c"}, "purpose": "Why can one-at-a-time updates settle a small network?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d7c0aec1b87fd56597dd0df06cc09444b555612331cb93402089f474fa3d389c", "status": "draft", "title": "Hopfield networks", "topics": ["mathematics", "computation", "hopfield networks"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Hopfield networks

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:hopfield-networks; revision 0.1.0-draft. Setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern. Expression: $E(\mathbf s)=-\frac12\sum_{i,j}w_{ij}s_i s_j,\qquad s_i\in\{-1,1\}$. Conditions required for a defined value (a case may test their violation): Weights are symmetric; diagonal weights are zero; thresholds are zero here. Update one unit at a time to the sign of its local weighted sum. At a zero local field, retain the current state. Scope: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.

## Schema Version

0.1.0

## Id

math:concept:hopfield-networks

## Slug

hopfield-networks

## Type

concept

## Title

Hopfield networks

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

- hopfield networks

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can one-at-a-time updates settle a small network?

## Meaning

A Hopfield model links binary units through symmetric weights. For zero self-connections, an asynchronous update that follows the local field cannot increase the stated energy. This gives a useful account of settling into stable patterns, but a stable pattern need not be the intended memory.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:artificial-neuron
  - math:concept:inner-product
- depth:
  []

## Definition

- setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
- formal latex: E(\mathbf s)=-\frac12\sum_{i,j}w_{ij}s_i s_j,\qquad s_i\in\{-1,1\}
- signature:
  - E: the energy function of the declared binary network state
  - \mathbf s: binary unit states
  - w {ij}: symmetric connection weights
- conditions:
  - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
  - Update one unit at a time to the sign of its local weighted sum.
  - At a zero local field, retain the current state.
- domain notes: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:hopfield-networks

## Grammar

- pronunciation: Hopfield networks
- expression latex: E(\mathbf s)=-\frac12\sum_{i,j}w_{ij}s_i s_j,\qquad s_i\in\{-1,1\}
- formation rule: A Hopfield model links binary units through symmetric weights. For zero self-connections, an asynchronous update that follows the local field cannot increase the stated energy. This gives a useful account of settling into stable patterns, but a stable pattern need not be the intended memory.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: E
    - role: the energy function of the declared binary network state
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf s
    - role: binary unit states
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_{ij}
    - role: symmetric connection weights
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:hopfield-networks:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: E(\mathbf s)=-\frac12\sum_{i,j}w_{ij}s_i s_j,\qquad s_i\in\{-1,1\}
      - scope ref: scope:hopfield-networks
  - scopes:
    - Item:
      - id: scope:hopfield-networks
      - kind: guidedConcept
      - domain condition: Weights are symmetric; diagonal weights are zero; thresholds are zero here. Update one unit at a time to the sign of its local weighted sum. At a zero local field, retain the current state.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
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
  - claim: The other unit supplies the sign preferred by this unit.
  - status: author-derived guided explanation; review pending
  - conditions: Weights are symmetric; diagonal weights are zero; thresholds are zero here. Update one unit at a time to the sign of its local weighted sum. At a zero local field, retain the current state.
  - derivation: h_1=w_{12}s_2
- Item:
  - claim: For positive unit coupling, a disagreement changes into agreement.
  - status: author-derived guided explanation; review pending
  - conditions: Weights are symmetric; diagonal weights are zero; thresholds are zero here. Update one unit at a time to the sign of its local weighted sum. At a zero local field, retain the current state.
  - derivation: (1,-1)\longrightarrow(-1,-1)
- Item:
  - claim: The aligned state has lower energy; simultaneous updates obey a different schedule.
  - status: author-derived guided explanation; review pending
  - conditions: Weights are symmetric; diagonal weights are zero; thresholds are zero here. Update one unit at a time to the sign of its local weighted sum. At a zero local field, retain the current state.
  - derivation: E=-s_1s_2

## Examples

- Item:
  - id: math:example:hopfield-networks:case-1
  - title: Repair a disagreement
  - role: original_guided_example
  - question: Repair a disagreement
  - setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
  - assumptions:
    - Use exactly the stated case givens: Two units: w12=w21=1; state (1,−1).
  - inputs:
    - description: Two units: w12=w21=1; state (1,−1).
  - steps:
    - Item:
      - index: 1
      - expression: E=−1×(−1)=1
      - reason: A disagreement has positive energy.
    - Item:
      - index: 2
      - expression: Update s1 to −1; E=−(−1)(−1)=−1
      - reason: A single-unit update follows its neighbor.
  - result:
    - conclusion: Energy falls from 1 to −1.
  - interpretation: The network reaches one of its aligned stable states.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Energy falls from 1 to −1.
  - limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
    - Update one unit at a time to the sign of its local weighted sum.
    - At a zero local field, retain the current state.
- Item:
  - id: math:example:hopfield-networks:case-2
  - title: Keep an aligned pattern
  - role: original_guided_example
  - question: Keep an aligned pattern
  - setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
  - assumptions:
    - Use exactly the stated case givens: Two units have w12 = w21 = 1 and start in state (1, 1). Update one unit at a time.
  - inputs:
    - description: Two units have w12 = w21 = 1 and start in state (1, 1). Update one unit at a time.
  - steps:
    - Item:
      - index: 1
      - expression: h1=1 and h2=1
      - reason: Each unit already follows its local field.
    - Item:
      - index: 2
      - expression: E=−1×1=−1
      - reason: No state changes are needed.
  - result:
    - conclusion: State remains (1,1).
  - interpretation: A stable state persists under these updates.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: State remains (1,1).
  - limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
    - Update one unit at a time to the sign of its local weighted sum.
    - At a zero local field, retain the current state.
- Item:
  - id: math:example:hopfield-networks:case-3
  - title: Observe a simultaneous cycle
  - role: original_guided_example
  - question: Observe a simultaneous cycle
  - setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
  - assumptions:
    - Use exactly the stated case givens: Two units have w12 = w21 = 1 and start in state (1, −1). Update both units at once.
  - inputs:
    - description: Two units have w12 = w21 = 1 and start in state (1, −1). Update both units at once.
  - steps:
    - Item:
      - index: 1
      - expression: (1,−1)→(−1,1)
      - reason: Both units copy the old opposing sign.
    - Item:
      - index: 2
      - expression: (−1,1)→(1,−1)
      - reason: The next simultaneous step restores the first state.
  - result:
    - conclusion: A two-state cycle.
  - interpretation: The asynchronous settling argument does not apply to simultaneous updates.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A two-state cycle.
  - limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
    - Update one unit at a time to the sign of its local weighted sum.
    - At a zero local field, retain the current state.
- Item:
  - id: math:example:hopfield-networks:case-4
  - title: Reverse the preference
  - role: original_guided_example
  - question: Reverse the preference
  - setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
  - assumptions:
    - Use exactly the stated case givens: Two units with w12=w21=−1; start (1,1).
  - inputs:
    - description: Two units with w12=w21=−1; start (1,1).
  - steps:
    - Item:
      - index: 1
      - expression: E=+s1s2=1
      - reason: Negative coupling penalizes agreement.
    - Item:
      - index: 2
      - expression: Set s1=−1; E=−1
      - reason: The preferred local sign is opposite the neighbor.
  - result:
    - conclusion: State (−1,1).
  - interpretation: The weights determine which patterns count as low energy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: State (−1,1).
  - limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
    - Update one unit at a time to the sign of its local weighted sum.
    - At a zero local field, retain the current state.
- Item:
  - id: math:example:hopfield-networks:case-5
  - title: Handle a tie explicitly
  - role: original_guided_example
  - question: Handle a tie explicitly
  - setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
  - assumptions:
    - Use exactly the stated case givens: All weights zero; state (1,−1).
  - inputs:
    - description: All weights zero; state (1,−1).
  - steps:
    - Item:
      - index: 1
      - expression: h1=h2=0
      - reason: Neither sign is favored by a zero field.
    - Item:
      - index: 2
      - expression: Retain both states; E=0
      - reason: The declared tie rule preserves the current states.
  - result:
    - conclusion: State remains (1,−1).
  - interpretation: Tie handling is part of the model, not evidence of retrieval.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: State remains (1,−1).
  - limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
    - Update one unit at a time to the sign of its local weighted sum.
    - At a zero local field, retain the current state.

## Glossary

- Item:
  - id: local-hopfield-networks-local-field
  - title: Local field
  - definition: The weighted sum of signals entering one unit.
  - example: With one weight 1, a neighbor at −1 gives field −1.
  - symbols:
    []
- Item:
  - id: local-hopfield-networks-asynchronous-update
  - title: Asynchronous update
  - definition: A schedule that updates one unit before evaluating the next.
  - example: Change unit 1 while unit 2 stays fixed.
  - symbols:
    []
- Item:
  - id: local-hopfield-networks-stable-state
  - title: Stable state
  - definition: A state left unchanged by the specified update rule.
  - example: The aligned pair is stable for positive coupling.
  - symbols:
    []
- Item:
  - id: local-hopfield-networks-energy-function
  - title: Energy function
  - definition: A scalar used to compare model states and reason about permitted changes.
  - example: For a unit pair, energy is minus their product.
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
  - target: math:concept:artificial-neuron
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:inner-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:hopfield-networks
- renderer id: hopfield-networks-visual-model
- renderer version: 1
- model id: hopfield-networks-visual-model
- model revision: 1
- expression id: ast:hopfield-networks:expression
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
      - case-1: Repair a disagreement
      - case-2: Keep an aligned pattern
      - case-3: Observe a simultaneous cycle
      - case-4: Reverse the preference
      - case-5: Handle a tie explicitly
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
  - Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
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
  - prompt: Why can one-at-a-time updates settle a small network?
  - answer: A Hopfield model links binary units through symmetric weights. For zero self-connections, an asynchronous update that follows the local field cannot increase the stated energy. This gives a useful account of settling into stable patterns, but a stable pattern need not be the intended memory.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Repair a disagreement
  - mapping: The network reaches one of its aligned stable states.
  - limitations: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - evidence kind: constructed_example
  - example ref: math:example:hopfield-networks:case-1
- Item:
  - context: Keep an aligned pattern
  - mapping: A stable state persists under these updates.
  - limitations: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
  - evidence kind: constructed_example
  - example ref: math:example:hopfield-networks:case-2

## Source Refs

- source:local-completion:hopfield-networks

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:hopfield-networks. [Original offline authoring: Hopfield networks](). Locator: content/planning/local-systems-completion.json · hopfield-networks. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
