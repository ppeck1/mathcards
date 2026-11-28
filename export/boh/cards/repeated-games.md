---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:repeated-games", "id": "math:concept:repeated-games", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:repeated-games", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e5f5b4ac49e039c6063c29d640d8cb609baff74f2b5d68eec4f69bdba5bab3ad"}, "purpose": "Can one missed contribution keep echoing?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e5f5b4ac49e039c6063c29d640d8cb609baff74f2b5d68eec4f69bdba5bab3ad", "status": "draft", "title": "Repeated games: a choice can echo", "topics": ["mathematics", "game-theory", "dynamics", "sequences", "repeated game", "repeated games", "tit for tat", "opponent trigger", "discounted game"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Repeated games: a choice can echo

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:repeated-games; revision 0.1.0-draft. Setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores. Expression: $\begin{gathered}G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t),\qquad G_B(N)=\sum_{t=1}^{N}\delta^{t-1}u_B(t),\\u_{A,N}=u_A(N),\quad u_{B,N}=u_B(N),\qquad 0\le\delta\le0.95.\end{gathered}$. Conditions required for a defined value (a case may test their violation): The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes. Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history. The declared grim opponent-trigger variant cooperates until the opponent has actually used D once, then intends D forever. Its own isolated forced flip alone does not trigger that player. The one-time selector m flips only A’s intended action in that round;0 disables it. The flip is deterministic and the other player can react only in a later round. N is the observed prefix 1–24. Discount δ lies from 0 to 0.95; the first weight is 1 even at δ=0. Scores are finite unnormalized cumulative sums. Choosing a larger prefix appends behavior without changing earlier decisions. Scope: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.

## Schema Version

0.1.0

## Id

math:concept:repeated-games

## Slug

repeated-games

## Type

concept

## Title

Repeated games: a choice can echo

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-13T00:00:00Z

## Review

- mathematics: Original bounded derivation with an independent numerical oracle; independent human review pending.
- history: No historical priority claims; independently review history before extending.
- interaction: Quantitative original module sharing the existing host; browser, phone and accessibility review pending.

## Source Policy

Primary teaching and research sources support the general strategic definitions. The payoff tables, scenarios, calculations, interaction design and code-native visuals are originally authored. No source exercises, transcript or media are copied.

## Aliases

- repeated game
- repeated games
- tit for tat
- opponent trigger
- discounted game

## Branches

- game-theory
- dynamics
- sequences

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Can one missed contribution keep echoing?

## Meaning

A repeated-game strategy can use earlier observed actions to choose its next action. This original garden-work simulation compares four prescribed rules under simultaneous decisions, one optional explicit A action flip, and a finite observed prefix. Each stage payoff receives a discount weight before being added to the displayed total. The trace illustrates conditional responses; it is not a repeated-equilibrium solver and the observation count is not an announced terminal horizon.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:game-theory
  - math:concept:mixed-strategies
  - math:concept:recurrence
- depth:
  []

## Definition

- setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores.
- formal latex: \begin{gathered}G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t),\qquad G_B(N)=\sum_{t=1}^{N}\delta^{t-1}u_B(t),\\u_{A,N}=u_A(N),\quad u_{B,N}=u_B(N),\qquad 0\le\delta\le0.95.\end{gathered}
- signature:
  - N: Observed rounds
  - \delta: Future payoff factor
  - m: A action-flip round
  - \sigma A: A response rule
  - \sigma B: B response rule
  - u {A,N}: A last stage payoff
  - u {B,N}: B last stage payoff
  - \delta^{N-1}: Last round weight
  - \delta^{N-1}u {A,N}: A last contribution
  - G A(N): A discounted score
  - G B(N): B discounted score
  - t: Bound round index
  - u A(t): A stage-payoff sequence
  - u B(t): B stage-payoff sequence
- conditions:
  - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
  - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - The declared grim opponent-trigger variant cooperates until the opponent has actually used D once, then intends D forever. Its own isolated forced flip alone does not trigger that player.
  - The one-time selector m flips only A’s intended action in that round;0 disables it. The flip is deterministic and the other player can react only in a later round.
  - N is the observed prefix 1–24. Discount δ lies from 0 to 0.95; the first weight is 1 even at δ=0. Scores are finite unnormalized cumulative sums. Choosing a larger prefix appends behavior without changing earlier decisions.
- domain notes: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
- proof status: Original stipulated-model derivation checked numerically; independent mathematical and teaching review pending.
- source refs:
  - source:strategy:mit-repeated
  - source:strategy:axelrod-hamilton
  - source:strategy:opponent-trigger
  - source:strategy:original-repeated

## Grammar

- pronunciation: Repeated games: a choice can echo
- expression latex: \begin{gathered}G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t),\qquad G_B(N)=\sum_{t=1}^{N}\delta^{t-1}u_B(t),\\u_{A,N}=u_A(N),\quad u_{B,N}=u_B(N),\qquad 0\le\delta\le0.95.\end{gathered}
- formation rule: A repeated-game strategy can use earlier observed actions to choose its next action. This original garden-work simulation compares four prescribed rules under simultaneous decisions, one optional explicit A action flip, and a finite observed prefix. Each stage payoff receives a discount weight before being added to the displayed total. The trace illustrates conditional responses; it is not a repeated-equilibrium solver and the observation count is not an announced terminal horizon.
- precedence: Resolve the declared inputs and stage outcomes before weighting and adding their payoff contributions.
- symbols:
  - Item:
    - token: N
    - role: Observed rounds
    - type: Declared game quantity or bound index
  - Item:
    - token: \delta
    - role: Future payoff factor
    - type: Declared game quantity or bound index
  - Item:
    - token: m
    - role: A action-flip round
    - type: Declared game quantity or bound index
  - Item:
    - token: \sigma_A
    - role: A response rule
    - type: Declared game quantity or bound index
  - Item:
    - token: \sigma_B
    - role: B response rule
    - type: Declared game quantity or bound index
  - Item:
    - token: u_{A,N}
    - role: A last stage payoff
    - type: Declared game quantity or bound index
  - Item:
    - token: u_{B,N}
    - role: B last stage payoff
    - type: Declared game quantity or bound index
  - Item:
    - token: \delta^{N-1}
    - role: Last round weight
    - type: Declared game quantity or bound index
  - Item:
    - token: \delta^{N-1}u_{A,N}
    - role: A last contribution
    - type: Declared game quantity or bound index
  - Item:
    - token: G_A(N)
    - role: A discounted score
    - type: Declared game quantity or bound index
  - Item:
    - token: G_B(N)
    - role: B discounted score
    - type: Declared game quantity or bound index
  - Item:
    - token: t
    - role: Bound round index
    - type: Declared game quantity or bound index
  - Item:
    - token: u_A(t)
    - role: A stage-payoff sequence
    - type: Declared game quantity or bound index
  - Item:
    - token: u_B(t)
    - role: B stage-payoff sequence
    - type: Declared game quantity or bound index
- ast:
  - id: ast:repeated-games:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:strategyA
      - kind: variable
      - type: Declared game input
      - symbol: \sigma_A
      - scope ref: scope:repeated-games
    - Item:
      - id: n:strategyB
      - kind: variable
      - type: Declared game input
      - symbol: \sigma_B
      - scope ref: scope:repeated-games
    - Item:
      - id: n:rounds
      - kind: variable
      - type: Declared game input
      - symbol: N
      - scope ref: scope:repeated-games
    - Item:
      - id: n:discount
      - kind: variable
      - type: Declared game input
      - symbol: \delta
      - scope ref: scope:repeated-games
    - Item:
      - id: n:mistakeAt
      - kind: variable
      - type: Declared game input
      - symbol: m
      - scope ref: scope:repeated-games
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded strategy model
      - ref: \begin{gathered}G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t),\qquad G_B(N)=\sum_{t=1}^{N}\delta^{t-1}u_B(t),\\u_{A,N}=u_A(N),\quad u_{B,N}=u_B(N),\qquad 0\le\delta\le0.95.\end{gathered}
    - Item:
      - id: n:partial-0
      - kind: apply
      - type: Partially specified game model
      - function: n:rule
      - argument: n:strategyA
    - Item:
      - id: n:partial-1
      - kind: apply
      - type: Partially specified game model
      - function: n:partial-0
      - argument: n:strategyB
    - Item:
      - id: n:partial-2
      - kind: apply
      - type: Partially specified game model
      - function: n:partial-1
      - argument: n:rounds
    - Item:
      - id: n:partial-3
      - kind: apply
      - type: Partially specified game model
      - function: n:partial-2
      - argument: n:discount
    - Item:
      - id: n:output
      - kind: apply
      - type: Payoff points
      - function: n:partial-3
      - argument: n:mistakeAt
  - scopes:
    - Item:
      - id: scope:repeated-games
      - kind: modelExpression
      - free variables:
        - \sigma_A
        - \sigma_B
        - N
        - \delta
        - m
      - external parameters:
        - Declared payoff table and response conventions
      - domain condition: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
- parse errors:
  - Item:
    - input: Let B react to A’s current unrevealed action
    - status: meaning mismatch
    - reason: The current decisions are simultaneous, so both rules use completed earlier history.
- ast coverage: Curried typed outline with one application per declared input. Numerical model arithmetic remains separate from display formulas.
- output symbol bindings:
  - N: rounds
  - \delta: discount
  - m: mistakeAt
  - \sigma A: strategyA
  - \sigma B: strategyB
  - u {A,N}: lastPayoffA
  - u {B,N}: lastPayoffB
  - \delta^{N-1}: lastWeight
  - \delta^{N-1}u {A,N}: lastWeightedA
  - G A(N): output
  - G B(N): discountedB

## Properties

- Item:
  - claim: Extending the observed prefix preserves every earlier simultaneous action.
  - conditions: The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes. Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - derivation: Each prescribed current action uses only the completed earlier actual history; the observation count does not enter the action rule.
  - status: Original stipulated-model derivation
  - example ref: math:example:repeated-games:case-1
- Item:
  - claim: The first round keeps weight one when the discount is zero.
  - conditions: Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history. The declared grim opponent-trigger variant cooperates until the opponent has actually used D once, then intends D forever. Its own isolated forced flip alone does not trigger that player.
  - derivation: By the declared first-period convention, the first weight is1 and every positive power of zero is0.
  - status: Original bounded model property
  - example ref: math:example:repeated-games:case-5

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independently review historical development before adding priority claims.
- reader text: The source list supports the general definitions used by this original teaching model. This card makes no claim to have originated the strategic concepts.

## Connections

- Item:
  - target: math:concept:game-theory
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Connect history-dependent response with a finite weighted sequence.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:mixed-strategies
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Connect history-dependent response with a finite weighted sequence.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:recurrence
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Connect history-dependent response with a finite weighted sequence.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:geometric-series
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Connect history-dependent response with a finite weighted sequence.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []

## Examples

- Item:
  - id: math:example:repeated-games:case-1
  - title: One lapse echoes between tit-for-tat neighbors
  - role: applied_model
  - question: Can one missed contribution keep echoing?
  - setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores.
  - assumptions:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - inputs:
    - \sigma A: Tit for tat
    - \sigma B: Tit for tat
    - N: 8
    - \delta: 0.9
    - m: 3
  - steps:
    - Item:
      - index: 1
      - expression: u_A(t)\in\{0,1,3,5\}
      - reason: Use both current actions, chosen from the same completed history, to read the declared table.
    - Item:
      - index: 2
      - expression: G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t)
      - reason: Weight and add exactly the observed stage payoffs.
    - Item:
      - index: 3
      - expression: G_A(8)\approx15.687705
      - reason: Read the finite discounted score; it is not an equilibrium value.
  - result:
    - approximate: 15.687705
  - interpretation: A’s round-three action flips once. B copies that actual D in round four while A copies B’s preceding C. This one-round delay makes the mismatch echo without additional mistakes.
  - independent check:
    - method: Independent Python simultaneous-history prefix simulation and weighted sum.
    - expected: A payoff 15.687705 points.
  - limits: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - preset:
    - strategyA: tit-for-tat
    - strategyB: tit-for-tat
    - rounds: 8
    - discount: 0.9
    - mistakeAt: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
- Item:
  - id: math:example:repeated-games:case-2
  - title: Mutual contribution accumulates shared reward
  - role: applied_model
  - question: Can one missed contribution keep echoing?
  - setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores.
  - assumptions:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - inputs:
    - \sigma A: Always contribute
    - \sigma B: Always contribute
    - N: 8
    - \delta: 0.9
    - m: 0
  - steps:
    - Item:
      - index: 1
      - expression: u_A(t)\in\{0,1,3,5\}
      - reason: Use both current actions, chosen from the same completed history, to read the declared table.
    - Item:
      - index: 2
      - expression: G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t)
      - reason: Weight and add exactly the observed stage payoffs.
    - Item:
      - index: 3
      - expression: G_A(8)\approx17.0859837
      - reason: Read the finite discounted score; it is not an equilibrium value.
  - result:
    - approximate: 17.0859837
  - interpretation: With no lapse and two always-contribute rules, each round adds the same three-point stage reward with a successively smaller future weight.
  - independent check:
    - method: Independent Python simultaneous-history prefix simulation and weighted sum.
    - expected: A payoff 17.0859837 points.
  - limits: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - preset:
    - strategyA: cooperate
    - strategyB: cooperate
    - rounds: 8
    - discount: 0.9
    - mistakeAt: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
- Item:
  - id: math:example:repeated-games:case-3
  - title: A contributor can be exploited by a fixed skipper
  - role: applied_model
  - question: Can one missed contribution keep echoing?
  - setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores.
  - assumptions:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - inputs:
    - \sigma A: Always skip
    - \sigma B: Always contribute
    - N: 6
    - \delta: 0.8
    - m: 0
  - steps:
    - Item:
      - index: 1
      - expression: u_A(t)\in\{0,1,3,5\}
      - reason: Use both current actions, chosen from the same completed history, to read the declared table.
    - Item:
      - index: 2
      - expression: G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t)
      - reason: Weight and add exactly the observed stage payoffs.
    - Item:
      - index: 3
      - expression: G_A(6)\approx18.4464
      - reason: Read the finite discounted score; it is not an equilibrium value.
  - result:
    - approximate: 18.4464
  - interpretation: Always skipping gains five points against every always-contribute action. The larger observed score is a result of these prescribed rules, not proof of a general repeated-game equilibrium.
  - independent check:
    - method: Independent Python simultaneous-history prefix simulation and weighted sum.
    - expected: A payoff 18.4464 points.
  - limits: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - preset:
    - strategyA: defect
    - strategyB: cooperate
    - rounds: 6
    - discount: 0.8
    - mistakeAt: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
- Item:
  - id: math:example:repeated-games:case-4
  - title: The opponent-trigger response locks after retaliation
  - role: applied_model
  - question: Can one missed contribution keep echoing?
  - setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores.
  - assumptions:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - inputs:
    - \sigma A: Grim: opponent trigger
    - \sigma B: Grim: opponent trigger
    - N: 8
    - \delta: 0.9
    - m: 3
  - steps:
    - Item:
      - index: 1
      - expression: u_A(t)\in\{0,1,3,5\}
      - reason: Use both current actions, chosen from the same completed history, to read the declared table.
    - Item:
      - index: 2
      - expression: G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t)
      - reason: Weight and add exactly the observed stage payoffs.
    - Item:
      - index: 3
      - expression: G_A(8)\approx12.0063279
      - reason: Read the finite discounted score; it is not an equilibrium value.
  - result:
    - approximate: 12.0063279
  - interpretation: B triggers after seeing A’s forced round-three D. A’s own flip alone does not trigger A; A triggers only after observing B’s later D. Both then keep skipping.
  - independent check:
    - method: Independent Python simultaneous-history prefix simulation and weighted sum.
    - expected: A payoff 12.0063279 points.
  - limits: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - preset:
    - strategyA: grim-trigger
    - strategyB: grim-trigger
    - rounds: 8
    - discount: 0.9
    - mistakeAt: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
- Item:
  - id: math:example:repeated-games:case-5
  - title: Zero discount keeps only the first round’s score
  - role: applied_model
  - question: Can one missed contribution keep echoing?
  - setting: Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both3 for contributing, both1 for skipping, and5 to a lone skipper while the contributor gets0. Select response rules and optionally flip A’s action once. Observe how later choices respond, then discount later scores.
  - assumptions:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.
  - inputs:
    - \sigma A: Tit for tat
    - \sigma B: Tit for tat
    - N: 6
    - \delta: 0
    - m: 1
  - steps:
    - Item:
      - index: 1
      - expression: u_A(t)\in\{0,1,3,5\}
      - reason: Use both current actions, chosen from the same completed history, to read the declared table.
    - Item:
      - index: 2
      - expression: G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t)
      - reason: Weight and add exactly the observed stage payoffs.
    - Item:
      - index: 3
      - expression: G_A(6)\approx5.0
      - reason: Read the finite discounted score; it is not an equilibrium value.
  - result:
    - approximate: 5
  - interpretation: The history still contains later actions, but their weights are zero. Only the first stage payoff affects the discounted totals; this is a cumulative score rather than a per-round average.
  - independent check:
    - method: Independent Python simultaneous-history prefix simulation and weighted sum.
    - expected: A payoff 5.0 points.
  - limits: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - preset:
    - strategyA: tit-for-tat
    - strategyB: tit-for-tat
    - rounds: 6
    - discount: 0
    - mistakeAt: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - The original stage table is CC=(3,3), CD=(0,5), DC=(5,0), DD=(1,1). These are stipulated payoff points for Contribute C and Skip D, not measured garden outcomes.
    - Both current intended actions use the same completed actual history. Tit for tat starts with C and then copies the opponent’s previous actual action. Always-contribute and always-skip ignore history.

## Interactive

- component id: component:repeated-games
- renderer id: repeated-games-visual-model
- renderer version: 1
- model id: repeated-games-visual-model
- model revision: 1
- expression id: ast:repeated-games:expression
- interaction status: implemented
- description: A repeated-game strategy can use earlier observed actions to choose its next action. This original garden-work simulation compares four prescribed rules under simultaneous decisions, one optional explicit A action flip, and a finite observed prefix. Each stage payoff receives a discount weight before being added to the displayed total. The trace illustrates conditional responses; it is not a repeated-equilibrium solver and the observation count is not an announced terminal horizon.
- compute: \begin{gathered}G_A(N)=\sum_{t=1}^{N}\delta^{t-1}u_A(t),\qquad G_B(N)=\sum_{t=1}^{N}\delta^{t-1}u_B(t),\\u_{A,N}=u_A(N),\quad u_{B,N}=u_B(N),\qquad 0\le\delta\le0.95.\end{gathered}
- numeric tolerance: 1e-12
- invariants:
  - Both current decisions use the same completed actual history.
  - A larger observation count preserves the earlier action prefix.
  - The displayed score is the sum of observed weighted stage payoffs.
- limits:
  - This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
- fallback: Read the fixed payoff table, five worked cases and searchable definitions.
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
- mode: quantitative
- controls:
  - Item:
    - id: strategyA
    - type: enum
    - default: tit-for-tat
    - values:
      - cooperate
      - defect
      - tit-for-tat
      - grim-trigger
    - value labels:
      - cooperate: Always contribute
      - defect: Always skip
      - tit-for-tat: Tit for tat
      - grim-trigger: Grim: opponent trigger
  - Item:
    - id: strategyB
    - type: enum
    - default: tit-for-tat
    - values:
      - cooperate
      - defect
      - tit-for-tat
      - grim-trigger
    - value labels:
      - cooperate: Always contribute
      - defect: Always skip
      - tit-for-tat: Tit for tat
      - grim-trigger: Grim: opponent trigger
  - Item:
    - id: rounds
    - type: number
    - default: 8
    - min: 1
    - max: 24
    - step: 1
  - Item:
    - id: discount
    - type: number
    - default: 0.9
    - min: 0
    - max: 0.95
    - step: 0.01
  - Item:
    - id: mistakeAt
    - type: number
    - default: 3
    - min: 0
    - max: 24
    - step: 1
- expected cases:
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 8
      - discount: 0.9
      - mistakeAt: 3
    - status: valid
    - output: 15.687705
  - Item:
    - input:
      - strategyA: cooperate
      - strategyB: cooperate
      - rounds: 8
      - discount: 0.9
      - mistakeAt: 0
    - status: valid
    - output: 17.0859837
  - Item:
    - input:
      - strategyA: defect
      - strategyB: cooperate
      - rounds: 6
      - discount: 0.8
      - mistakeAt: 0
    - status: valid
    - output: 18.4464
  - Item:
    - input:
      - strategyA: grim-trigger
      - strategyB: grim-trigger
      - rounds: 8
      - discount: 0.9
      - mistakeAt: 3
    - status: valid
    - output: 12.0063279
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 6
      - discount: 0
      - mistakeAt: 1
    - status: valid
    - output: 5
  - Item:
    - input:
      - strategyA: defect
      - strategyB: defect
      - rounds: 24
      - discount: 0.95
      - mistakeAt: 0
    - status: valid
    - output: 14.160219513224545
  - Item:
    - input:
      - strategyA: cooperate
      - strategyB: cooperate
      - rounds: 1
      - discount: 0.95
      - mistakeAt: 24
    - status: valid
    - output: 3
  - Item:
    - input:
      - strategyA: defect
      - strategyB: tit-for-tat
      - rounds: 4
      - discount: 0.9
      - mistakeAt: 0
    - status: valid
    - output: 7.439
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: defect
      - rounds: 4
      - discount: 0.9
      - mistakeAt: 0
    - status: valid
    - output: 2.439
  - Item:
    - input:
      - strategyA: grim-trigger
      - strategyB: cooperate
      - rounds: 24
      - discount: 0.95
      - mistakeAt: 1
    - status: valid
    - output: 44.48065853967364
  - Item:
    - input:
      - strategyA: cooperate
      - strategyB: grim-trigger
      - rounds: 6
      - discount: 0.9
      - mistakeAt: 1
    - status: valid
    - output: 5
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 24
      - discount: 0.95
      - mistakeAt: 24
    - status: valid
    - output: 43.09537227512369
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 2
      - discount: 0.95
      - mistakeAt: 3
    - status: valid
    - output: 5.85
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 1
      - discount: 0
      - mistakeAt: 1
    - status: valid
    - output: 5
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 24
      - discount: 0
      - mistakeAt: 0
    - status: valid
    - output: 3
  - Item:
    - input:
      - strategyA: grim-trigger
      - strategyB: grim-trigger
      - rounds: 24
      - discount: 0
      - mistakeAt: 24
    - status: valid
    - output: 3
  - Item:
    - input:
      - strategyA: cooperate
      - strategyB: defect
      - rounds: 1
      - discount: 0.5
      - mistakeAt: 0
    - status: valid
    - output: 0
  - Item:
    - input:
      - strategyA: cooperate
      - strategyB: defect
      - rounds: 24
      - discount: 0.95
      - mistakeAt: 24
    - status: valid
    - output: 0.3073568677250239
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 0
      - discount: 0.9
      - mistakeAt: 3
    - status: invalid_parameters
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 1.5
      - discount: 0.9
      - mistakeAt: 3
    - status: invalid_parameters
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 8
      - discount: 1
      - mistakeAt: 3
    - status: invalid_parameters
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: tit-for-tat
      - rounds: 8
      - discount: 0.9
      - mistakeAt: -1
    - status: invalid_parameters
  - Item:
    - input:
      - strategyA: random
      - strategyB: tit-for-tat
      - rounds: 8
      - discount: 0.9
      - mistakeAt: 3
    - status: invalid_parameters
  - Item:
    - input:
      - strategyA: tit-for-tat
      - strategyB: null
      - rounds: 8
      - discount: 0.9
      - mistakeAt: 3
    - status: invalid_parameters

## Prompts

- Item:
  - prompt: Can one missed contribution keep echoing?
  - answer: A repeated-game strategy can use earlier observed actions to choose its next action. This original garden-work simulation compares four prescribed rules under simultaneous decisions, one optional explicit A action flip, and a finite observed prefix. Each stage payoff receives a discount weight before being added to the displayed total. The trace illustrates conditional responses; it is not a repeated-equilibrium solver and the observation count is not an announced terminal horizon.
- Item:
  - prompt: What does the main score measure?
  - answer: The sum of A’s weighted payoffs over exactly the displayed history.
- Item:
  - prompt: Does the observed result prove equilibrium?
  - answer: No. This is a finite observed prefix of prescribed strategies, not a repeated-game equilibrium computation.

## Representations

- Item:
  - kind: geometry
  - description: Completed simultaneous action history with its actual stage and discounted payoff contributions.
- Item:
  - kind: graph
  - description: Finite discounted cumulative scores for both players on common fixed axes.
- Item:
  - kind: substitution
  - description: A declared input follows its formula into the same measured score shown in the scene.

## Applications

- Item:
  - context: One lapse echoes between tit-for-tat neighbors
  - mapping: A’s round-three action flips once. B copies that actual D in round four while A copies B’s preceding C. This one-round delay makes the mismatch echo without additional mistakes.
  - limitations: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - evidence kind: constructed_example
  - example ref: math:example:repeated-games:case-1
- Item:
  - context: Mutual contribution accumulates shared reward
  - mapping: With no lapse and two always-contribute rules, each round adds the same three-point stage reward with a successively smaller future weight.
  - limitations: This is an observed window of four prescribed strategies, not a strategically announced finite horizon or an infinite-horizon equilibrium calculation. A high score or sustained contribution in this trace does not establish a Nash or subgame-perfect equilibrium. The two players’ payoffs are not zero-sum. The explicit action flip is not a sampled error rate or a learning mechanism.
  - evidence kind: constructed_example
  - example ref: math:example:repeated-games:case-2

## Source Refs

- source:strategy:mit-repeated
- source:strategy:axelrod-hamilton
- source:strategy:opponent-trigger
- source:strategy:original-repeated

## Review Gaps

- Independent mathematical and teaching review remains pending.
- Browser, phone, keyboard, motion-preference and assistive-technology review remains pending.
- This is a bounded original illustration with stipulated payoff points; empirical behavioral validation is outside its scope.

## Change Log

- Original quantitative strategy companion with five worked cases, independent fixtures, linked stories and two distinct views.

## Glossary

- Item:
  - id: strategy-repetition
  - title: Repeated garden-work game
  - definition: An observed sequence of the same simultaneous two-action stage game. The sandbox compares four declared rules over a chosen prefix; it does not solve repeated-game equilibria.
  - example: A one-round lapse can change later responses under a history-dependent rule.
  - symbols:
    []
- Item:
  - id: strategy-observation-count
  - title: Observed round count
  - definition: The positive whole number of rounds currently included in the history and discounted totals. It is a viewing prefix, not an announced final round that the players strategically anticipate.
  - example: N=8 reveals eight rounds; moving to N=9 appends the next prescribed round.
  - symbols:
    - N
- Item:
  - id: strategy-period-index
  - title: Round index in a sum
  - definition: A bound index that visits each observed round from 1 through N. It names a summation position, not an independently adjustable game input.
  - example: For N=3 the sum contains the terms t=1,2,3.
  - symbols:
    - t
- Item:
  - id: strategy-discount
  - title: Discount factor for future payoffs
  - definition: A dimensionless multiplier between 0 and 0.95 here. A payoff t−1 rounds after the first receives weight δ^(t−1). Smaller values put less weight on later scores.
  - example: At δ=0.9, the first three weights are 1,0.9,0.81.
  - symbols:
    - \delta
    - δ
- Item:
  - id: strategy-discount-sequence
  - title: Round discount weight
  - definition: The weight multiplying the payoff of round t, with first-round weight one. At δ=0 only the first round contributes to the total.
  - example: The third-round weight for δ=0.9 is 0.81.
  - symbols:
    - \delta^{t-1}
- Item:
  - id: strategy-last-weight
  - title: Current last-round weight
  - definition: The discount weight attached to the final currently observed round. It changes continuously with δ while N remains a whole count.
  - example: For N=3 and δ=0.9, the last weight is 0.81.
  - symbols:
    - \delta^{N-1}
- Item:
  - id: strategy-payoff-sequence-a
  - title: A payoff sequence
  - definition: The sequence of A’s stage-game payoff points, determined by the two simultaneous actions in each round. A sequence symbol is not a single current payoff.
  - example: The declared payoff table gives A 5 points for D against C and 0 for C against D.
  - symbols:
    - u_A(t)
- Item:
  - id: strategy-payoff-sequence-b
  - title: B payoff sequence
  - definition: B’s stage-game payoff sequence under the same simultaneous table. These garden-work payoffs are not zero-sum.
  - example: A mutual C round awards 3 points to each participant.
  - symbols:
    - u_B(t)
- Item:
  - id: strategy-last-payoff-a
  - title: A payoff in the last observed round
  - definition: A’s undiscounted stage-game payoff in round N. It is one of 0,1,3,5 for the stipulated table.
  - example: A D action against B’s C action gives u_{A,N}=5.
  - symbols:
    - u_{A,N}
- Item:
  - id: strategy-last-payoff-b
  - title: B payoff in the last observed round
  - definition: B’s undiscounted payoff in the final observed round under the same table.
  - example: If A defects while B cooperates, B’s last payoff is 0.
  - symbols:
    - u_{B,N}
- Item:
  - id: strategy-last-contribution
  - title: A discounted last-round contribution
  - definition: A’s last stage payoff multiplied by its round weight. This is one term of the discounted total, measured in payoff points.
  - example: A 5-point third-round payoff with δ=0.9 contributes 0.81×5=4.05.
  - symbols:
    - \delta^{N-1}u_{A,N}
- Item:
  - id: strategy-total-a
  - title: A discounted observed score
  - definition: The finite sum of A’s observed stage payoffs after applying δ^(t−1) to each. It is cumulative score, not a normalized per-round average or an equilibrium value.
  - example: Three 3-point rounds at δ=0.9 total 3+2.7+2.43=8.13.
  - symbols:
    - G_A(N)
- Item:
  - id: strategy-total-b
  - title: B discounted observed score
  - definition: B’s discounted cumulative payoff over exactly the same observed prefix. Both totals may rise together because the garden game is not zero-sum.
  - example: With mutual cooperation, A and B have identical discounted totals.
  - symbols:
    - G_B(N)
- Item:
  - id: strategy-rule-a
  - title: A prescribed response rule
  - definition: The selected rule for A’s intended actions: always cooperate, always defect, tit for tat, or the declared opponent-trigger variant. A prescribed strategy is a plan contingent on history.
  - example: Tit for tat first intends C, then copies B’s preceding actual action.
  - symbols:
    - \sigma_A
    - σ_A
- Item:
  - id: strategy-rule-b
  - title: B prescribed response rule
  - definition: B’s selected rule, evaluated from the same completed history before either current action is revealed.
  - example: B cannot see A’s current choice when choosing its current action.
  - symbols:
    - \sigma_B
    - σ_B
- Item:
  - id: strategy-lapse-round
  - title: A one-time action flip
  - definition: The round in which the sandbox flips A’s intended action once; zero disables the flip. The flip is explicit and deterministic, not a random tremble or an input to B’s current decision.
  - example: With m=3, A’s intended C in round 3 becomes actual D; B can first react in round 4.
  - symbols:
    - m
- Item:
  - id: strategy-cooperate
  - title: Cooperate action
  - definition: The stipulated action to contribute to the shared garden chore. Two C choices award 3 points each; the points are an illustrative utility scale.
  - example: C against D gives the cooperator 0 and the defector 5.
  - symbols:
    - C
- Item:
  - id: strategy-defect
  - title: Defect action
  - definition: The stipulated action to skip the contribution. D earns 5 against C and 1 against D under the declared stage-game table.
  - example: Mutual D gives 1 point to each player.
  - symbols:
    - D
- Item:
  - id: strategy-tit-for-tat
  - title: Tit for tat response rule
  - definition: Cooperate first, then copy the opponent’s previous actual action. Decisions are simultaneous. Two copies of this rule can echo one unilateral action flip back and forth.
  - example: After A’s round 3 flip, the default pair alternates D/C and C/D.
  - symbols:
    []
- Item:
  - id: strategy-opponent-trigger
  - title: Grim: opponent-trigger variant
  - definition: Cooperate until the opponent has actually defected at least once, then intend D forever. This declared variant watches the opponent’s history; a player’s own isolated forced flip does not alone trigger that player.
  - example: After A’s round 3 flip, B triggers in round 4; A triggers after observing B’s round 4 D.
  - symbols:
    []
- Item:
  - id: strategy-simultaneity
  - title: Simultaneous decisions after history
  - definition: Both intended actions in a round are calculated from the same completed past. Neither player observes the other’s current action before choosing.
  - example: A round 3 flip can affect B’s round 4 response, never B’s round 3 choice.
  - symbols:
    []
- Item:
  - id: strategy-observed-prefix
  - title: Observed prefix and game horizon
  - definition: The prefix is the part of the deterministic history currently displayed. It does not tell the strategies that play must end there and does not establish a finite- or infinite-horizon equilibrium.
  - example: Changing N from 8 to 9 extends observation without rewriting the first eight rounds.
  - symbols:
    []
- Item:
  - id: strategy-payoff-points
  - title: Payoff point unit
  - definition: A stipulated utility-score unit used for the original training and garden games. Scores and discounted scores are measured in points; probabilities remain dimensionless.
  - example: A score of 2 points is not a 200% chance.
  - symbols:
    - payoffPoints
    - payoff points
    - points
- Item:
  - id: strategy-round-unit
  - title: Round count unit
  - definition: The counting unit for observed simultaneous plays in the garden game. N is positive; the action-flip selector additionally uses 0 to mean disabled.
  - example: Eight observed rounds means eight simultaneous action pairs.
  - symbols:
    - rounds
    - round
- Item:
  - id: strategy-player-a
  - title: Player A in the strategy games
  - definition: The fixed participant whose expected training score or discounted garden score is the primary readout. A names the participant, while the strategy symbol names that participant’s prescribed plan.
  - example: A is the shooter in the training game and one of the two neighbors in the garden game.
  - symbols:
    - A
- Item:
  - id: strategy-player-b
  - title: Player B in the strategy games
  - definition: The other fixed participant. In the zero-sum training game B’s utility is the negative of A’s score; in the garden game B receives a separate payoff from the same simultaneous action pair.
  - example: B is the keeper in the training game; mutual garden cooperation gives both A and B three stage points.
  - symbols:
    - B

## Referenced source registry

- Source ID: source:strategy:mit-repeated. [MIT14.15 · Alexander Wolitzky, Lecture19: Repeated games](https://ocw.mit.edu/courses/14-15-networks-spring-2022/mit14_15s22_lec19.pdf). Locator: PDFpages5–8: history-dependent simultaneous choices, discounting, and the difference between known finite horizons and continuing play.. Verification: Primary teaching source checked in this session; no claim that the original sandbox payoff numbers occur in that source.. Rights: Original explanatory prose; no exercise or diagram reproduced.

- Source ID: source:strategy:axelrod-hamilton. [Axelrod and Hamilton · The Evolution of Cooperation,1981](https://websites.umich.edu/~axe/research/Axelrod%20and%20Hamilton%20EC%201981.pdf). Locator: Printedpage1393: cooperate first, then follow the opponent’s previous move; repeated payoff weights.. Verification: Primary article checked in this session for the tit-for-tat rule, not used as empirical validation of the garden model.. Rights: Brief original paraphrase; no article text or figures reproduced.

- Source ID: source:strategy:opponent-trigger. [Powers, Shoham and Vu · A general criterion and an algorithmic framework for learning in multi-agent systems,2006](https://ai.stanford.edu/~shoham/www%20papers/Criteria_Journal_20060407.pdf). Locator: Printedpage9, PDFindex8: an opponent cooperates until the agent defects once, then defects forever. This supports the declared opponent-only variant.. Verification: Primary paper checked in this session for the opponent-trigger response convention.. Rights: Brief factual paraphrase only.

- Source ID: source:strategy:original-repeated. [Original repeated garden-work game](). Locator: content/cards/repeated-games.json; src/strategic-games.js. Original game matrix, worked stories, formulas and code-native visuals.. Verification: Original stipulated model with independent numerical fixtures; independent mathematical and teaching review pending.. Rights: Original work; no copied media or transcript.
