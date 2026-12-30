---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:game-theory", "id": "math:concept:game-theory", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:game-theory", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f49013e966f16654ade824c4541cc9fe931e92ac09b88afe60f71ed0cdc6ba99"}, "purpose": "When can individually stable choices leave both players worse off?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f49013e966f16654ade824c4541cc9fe931e92ac09b88afe60f71ed0cdc6ba99", "status": "draft", "title": "Game theory", "topics": ["mathematics", "dynamics", "game theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Game theory

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:game-theory; revision 0.1.0-draft. Setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping. Expression: $u(C,C)=(2,2),\quad u(C,D)=(0,3),\quad u(D,C)=(3,0),\quad u(D,D)=(1,1)$. Conditions required for a defined value (a case may test their violation): Each player maximizes its own displayed score. Choices occur in one round with the stated common payoff table. The model does not assert actual human preferences or behavior. Mixed-strategy calculations assume independent randomization. Scope: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.

## Schema Version

0.1.0

## Id

math:concept:game-theory

## Slug

game-theory

## Type

concept

## Title

Game theory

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

- game theory

## Branches

- dynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

When can individually stable choices leave both players worse off?

## Meaning

A strategic game specifies players, available actions, and payoffs for every action combination. A Nash equilibrium permits no player to improve its own payoff by changing only its own action. The assumed payoff table, not the action names, determines the conclusion.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:expected-value
- depth:
  []

## Definition

- setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping.
- formal latex: u(C,C)=(2,2),\quad u(C,D)=(0,3),\quad u(D,C)=(3,0),\quad u(D,D)=(1,1)
- signature:
  - C: share action in this model
  - D: keep action in this model
  - u: ordered-pair payoff function of the two action choices
  - u 1: first player payoff function evaluated at an ordered pair of actions
  - u 2: second player payoff function evaluated at an ordered pair of actions
  - E: expectation under the explicitly stated opponent-action probabilities
- conditions:
  - Each player maximizes its own displayed score.
  - Choices occur in one round with the stated common payoff table.
  - The model does not assert actual human preferences or behavior.
  - Mixed-strategy calculations assume independent randomization.
- domain notes: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:game-theory

## Grammar

- pronunciation: Game theory
- expression latex: u(C,C)=(2,2),\quad u(C,D)=(0,3),\quad u(D,C)=(3,0),\quad u(D,D)=(1,1)
- formation rule: A strategic game specifies players, available actions, and payoffs for every action combination. A Nash equilibrium permits no player to improve its own payoff by changing only its own action. The assumed payoff table, not the action names, determines the conclusion.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: C
    - role: share action in this model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: D
    - role: keep action in this model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: u
    - role: ordered-pair payoff function of the two action choices
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: u_1
    - role: first player payoff function evaluated at an ordered pair of actions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: u_2
    - role: second player payoff function evaluated at an ordered pair of actions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E
    - role: expectation under the explicitly stated opponent-action probabilities
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:game-theory:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: u(C,C)=(2,2),\quad u(C,D)=(0,3),\quad u(D,C)=(3,0),\quad u(D,D)=(1,1)
      - scope ref: scope:game-theory
  - scopes:
    - Item:
      - id: scope:game-theory
      - kind: guidedConcept
      - domain condition: Each player maximizes its own displayed score. Choices occur in one round with the stated common payoff table. The model does not assert actual human preferences or behavior. Mixed-strategy calculations assume independent randomization.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: Against C, choosing D gives three rather than two.
  - status: author-derived guided explanation; review pending
  - conditions: Each player maximizes its own displayed score. Choices occur in one round with the stated common payoff table. The model does not assert actual human preferences or behavior. Mixed-strategy calculations assume independent randomization.
  - derivation: u_1(D,C)=3>2=u_1(C,C)
- Item:
  - claim: Against D, choosing D gives one rather than zero.
  - status: author-derived guided explanation; review pending
  - conditions: Each player maximizes its own displayed score. Choices occur in one round with the stated common payoff table. The model does not assert actual human preferences or behavior. Mixed-strategy calculations assume independent randomization.
  - derivation: u_1(D,D)=1>0=u_1(C,D)
- Item:
  - claim: The symmetric reasoning leaves D,D stable against either unilateral deviation.
  - status: author-derived guided explanation; review pending
  - conditions: Each player maximizes its own displayed score. Choices occur in one round with the stated common payoff table. The model does not assert actual human preferences or behavior. Mixed-strategy calculations assume independent randomization.
  - derivation: (D,D)\text{ is a Nash equilibrium}

## Examples

- Item:
  - id: math:example:game-theory:case-1
  - title: Mutual sharing
  - role: original_guided_example
  - question: Mutual sharing
  - setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping.
  - assumptions:
    - Use exactly the stated case givens: Both teams share (C, C) and score 2 each. A team that keeps (D) while the other shares scores 3.
  - inputs:
    - description: Both teams share (C, C) and score 2 each. A team that keeps (D) while the other shares scores 3.
  - steps:
    - Item:
      - index: 1
      - expression: u(C,C)=(2,2),\quad u_1(D,C)=3>2
      - reason: Compare the unilateral alternative at the fixed opponent action.
    - Item:
      - index: 2
      - expression: (C,C)\text{ is not a Nash equilibrium}
      - reason: Player one can improve alone; the symmetric deviation exists for player two.
  - result:
    - conclusion: (C,C)\text{ is not a Nash equilibrium}
  - interpretation: Player one can improve alone; the symmetric deviation exists for player two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (C,C)\text{ is not a Nash equilibrium}
  - limits: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each player maximizes its own displayed score.
    - Choices occur in one round with the stated common payoff table.
    - The model does not assert actual human preferences or behavior.
    - Mixed-strategy calculations assume independent randomization.
- Item:
  - id: math:example:game-theory:case-2
  - title: Only the first shares
  - role: original_guided_example
  - question: Only the first shares
  - setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping.
  - assumptions:
    - Use exactly the stated case givens: Team 1 shares (C) and team 2 keeps (D), scoring (0, 3). If both keep, each scores 1.
  - inputs:
    - description: Team 1 shares (C) and team 2 keeps (D), scoring (0, 3). If both keep, each scores 1.
  - steps:
    - Item:
      - index: 1
      - expression: u(C,D)=(0,3),\quad u_1(D,D)=1>0
      - reason: Compare its two payoffs against D.
    - Item:
      - index: 2
      - expression: (C,D)\text{ is not a Nash equilibrium}
      - reason: The first player improves by keeping instead.
  - result:
    - conclusion: (C,D)\text{ is not a Nash equilibrium}
  - interpretation: The first player improves by keeping instead.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (C,D)\text{ is not a Nash equilibrium}
  - limits: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each player maximizes its own displayed score.
    - Choices occur in one round with the stated common payoff table.
    - The model does not assert actual human preferences or behavior.
    - Mixed-strategy calculations assume independent randomization.
- Item:
  - id: math:example:game-theory:case-3
  - title: Only the second shares
  - role: original_guided_example
  - question: Only the second shares
  - setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping.
  - assumptions:
    - Use exactly the stated case givens: Team 1 keeps (D) and team 2 shares (C), scoring (3, 0). If both keep, each scores 1.
  - inputs:
    - description: Team 1 keeps (D) and team 2 shares (C), scoring (3, 0). If both keep, each scores 1.
  - steps:
    - Item:
      - index: 1
      - expression: u(D,C)=(3,0),\quad u_2(D,D)=1>0
      - reason: Use its own payoff coordinate.
    - Item:
      - index: 2
      - expression: (D,C)\text{ is not a Nash equilibrium}
      - reason: The second player has a profitable unilateral change.
  - result:
    - conclusion: (D,C)\text{ is not a Nash equilibrium}
  - interpretation: The second player has a profitable unilateral change.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (D,C)\text{ is not a Nash equilibrium}
  - limits: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each player maximizes its own displayed score.
    - Choices occur in one round with the stated common payoff table.
    - The model does not assert actual human preferences or behavior.
    - Mixed-strategy calculations assume independent randomization.
- Item:
  - id: math:example:game-theory:case-4
  - title: Mutual keeping
  - role: original_guided_example
  - question: Mutual keeping
  - setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping.
  - assumptions:
    - Use exactly the stated case givens: Both teams keep (D, D) and score 1 each. A team that switches alone to sharing (C) scores 0.
  - inputs:
    - description: Both teams keep (D, D) and score 1 each. A team that switches alone to sharing (C) scores 0.
  - steps:
    - Item:
      - index: 1
      - expression: u_1(C,D)=0<1,\quad u_2(D,C)=0<1
      - reason: Test each unilateral switch.
    - Item:
      - index: 2
      - expression: (D,D)\text{ is a Nash equilibrium}
      - reason: Neither player improves alone, although (2,2) would benefit both.
  - result:
    - conclusion: (D,D)\text{ is a Nash equilibrium}
  - interpretation: Neither player improves alone, although (2,2) would benefit both.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (D,D)\text{ is a Nash equilibrium}
  - limits: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each player maximizes its own displayed score.
    - Choices occur in one round with the stated common payoff table.
    - The model does not assert actual human preferences or behavior.
    - Mixed-strategy calculations assume independent randomization.
- Item:
  - id: math:example:game-theory:case-5
  - title: An uncertain opponent
  - role: original_guided_example
  - question: An uncertain opponent
  - setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping.
  - assumptions:
    - Use exactly the stated case givens: The opponent shares or keeps with equal probability. Against those two choices, sharing earns 2 or 0 and keeping earns 3 or 1, respectively.
  - inputs:
    - description: The opponent shares or keeps with equal probability. Against those two choices, sharing earns 2 or 0 and keeping earns 3 or 1, respectively.
  - steps:
    - Item:
      - index: 1
      - expression: E[u_1(C)]=(2+0)/2=1,\quad E[u_1(D)]=(3+1)/2=2
      - reason: Weight each payoff by one half.
    - Item:
      - index: 2
      - expression: E[u_1(D)]>E[u_1(C)]
      - reason: The same preference survives this particular mixed opponent.
  - result:
    - conclusion: E[u_1(D)]>E[u_1(C)]
  - interpretation: The same preference survives this particular mixed opponent.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: E[u_1(D)]>E[u_1(C)]
  - limits: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each player maximizes its own displayed score.
    - Choices occur in one round with the stated common payoff table.
    - The model does not assert actual human preferences or behavior.
    - Mixed-strategy calculations assume independent randomization.

## Glossary

- Item:
  - id: local-game-theory-payoff
  - title: Payoff
  - definition: A model’s numerical measure of one player’s outcome preference.
  - example: The first player scores three at (D,C).
  - symbols:
    []
- Item:
  - id: local-game-theory-unilateral-deviation
  - title: Unilateral deviation
  - definition: A change in one player’s action while every other action stays fixed.
  - example: From (D,D), player one alone can switch to (C,D).
  - symbols:
    []
- Item:
  - id: local-game-theory-nash-equilibrium
  - title: Nash equilibrium
  - definition: An action profile where no player can improve by a unilateral deviation.
  - example: (D,D) is the unique pure equilibrium in this table.
  - symbols:
    []
- Item:
  - id: local-game-theory-strictly-dominant-action
  - title: Strictly dominant action
  - definition: An action yielding a higher payoff than another action for every opponent choice in the game.
  - example: D strictly dominates C in this specified game.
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
  - target: math:concept:expected-value
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:game-theory
- renderer id: game-theory-visual-model
- renderer version: 1
- model id: game-theory-visual-model
- model revision: 1
- expression id: ast:game-theory:expression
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
      - case-1: Mutual sharing
      - case-2: Only the first shares
      - case-3: Only the second shares
      - case-4: Mutual keeping
      - case-5: An uncertain opponent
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
  - This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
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
  - prompt: When can individually stable choices leave both players worse off?
  - answer: A strategic game specifies players, available actions, and payoffs for every action combination. A Nash equilibrium permits no player to improve its own payoff by changing only its own action. The assumed payoff table, not the action names, determines the conclusion.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Mutual sharing
  - mapping: Player one can improve alone; the symmetric deviation exists for player two.
  - limitations: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - evidence kind: constructed_example
  - example ref: math:example:game-theory:case-1
- Item:
  - context: Only the first shares
  - mapping: The first player improves by keeping instead.
  - limitations: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.
  - evidence kind: constructed_example
  - example ref: math:example:game-theory:case-2

## Source Refs

- source:local-completion:game-theory

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:game-theory. [Original offline authoring: Game theory](). Locator: content/planning/local-math-completion.json · game-theory. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
