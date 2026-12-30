---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:game-theory:case-5", "id": "math:example:game-theory:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:game-theory", "example_id": "math:example:game-theory:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f49013e966f16654ade824c4541cc9fe931e92ac09b88afe60f71ed0cdc6ba99"}, "purpose": "When can individually stable choices leave both players worse off?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f49013e966f16654ade824c4541cc9fe931e92ac09b88afe60f71ed0cdc6ba99", "status": "draft", "title": "An uncertain opponent", "topics": ["mathematics", "dynamics", "game theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An uncertain opponent

Parent card: math:concept:game-theory; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:game-theory; revision 0.1.0-draft. Setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping. Expression: $u(C,C)=(2,2),\quad u(C,D)=(0,3),\quad u(D,C)=(3,0),\quad u(D,D)=(1,1)$. Conditions required for a defined value (a case may test their violation): Each player maximizes its own displayed score. Choices occur in one round with the stated common payoff table. The model does not assert actual human preferences or behavior. Mixed-strategy calculations assume independent randomization. Scope: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.

Case unit math:example:game-theory:case-5. Setting: Two workshop teams may share a useful tool or keep it. An invented one-round payoff table gives each team a higher personal score for keeping, even though mutual sharing would score both more than mutual keeping. Inputs: {"description": "The opponent shares or keeps with equal probability. Against those two choices, sharing earns 2 or 0 and keeping earns 3 or 1, respectively."}. Result: {"conclusion": "E[u_1(D)]>E[u_1(C)]"}. Limits: This invented one-round game does not determine outcomes under repetition, communication, altered incentives, or different preferences.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:game-theory. [Original offline authoring: Game theory](). Locator: content/planning/local-math-completion.json · game-theory. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
