---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:mixed-strategies", "id": "math:concept:mixed-strategies", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mixed-strategies", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "bfb735a5f084eda360212eeb2d4240b2e5915f5b2807e6449c51b4f874b5d949"}, "purpose": "How much unpredictability protects your score?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "bfb735a5f084eda360212eeb2d4240b2e5915f5b2807e6449c51b4f874b5d949", "status": "draft", "title": "Mixed strategies: make a plan unpredictable", "topics": ["mathematics", "game-theory", "probability", "information", "mixed strategy", "mixed strategies", "indifference game", "training shootout"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Mixed strategies: make a plan unpredictable

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:mixed-strategies; revision 0.1.0-draft. Setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score. Expression: $\begin{gathered}w_{LL}=pq,\quad w_{LR}=p(1-q),\quad w_{RL}=(1-p)q,\quad w_{RR}=(1-p)(1-q),\\c_{LR}=Lw_{LR},\quad c_{RL}=Rw_{RL},\quad E_A=c_{LR}+c_{RL},\\p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}.\end{gathered}$. Conditions required for a defined value (a case may test their violation): A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s. The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities. At the unique fully mixed equilibrium, A equalizes the keeper’s two column values and B equalizes the shooter’s two row values. This is an indifference calculation for the declared positive-reward matrix. The worst-case score holds A’s p fixed and lets B choose its best counteraction. Unilateral-improvement values compare one player’s changed strategy while the other mix stays fixed. Scope: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.

## Schema Version

0.1.0

## Id

math:concept:mixed-strategies

## Slug

mixed-strategies

## Type

concept

## Title

Mixed strategies: make a plan unpredictable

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

- mixed strategy
- mixed strategies
- indifference game
- training shootout

## Branches

- game-theory
- probability
- information

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How much unpredictability protects your score?

## Meaning

A mixed strategy assigns probabilities to actions. For independent simultaneous choices, joint probabilities are products, and the expected payoff is the sum of each outcome probability times its stipulated reward. In the original direction-only training game, the unique fully mixed equilibrium equalizes each opponent’s pure-action values. The safe mix depends on the reward ratio; equal mixing is special to equal rewards.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:game-theory
  - math:concept:probability
  - math:concept:expected-value
- depth:
  []

## Definition

- setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.
- formal latex: \begin{gathered}w_{LL}=pq,\quad w_{LR}=p(1-q),\quad w_{RL}=(1-p)q,\quad w_{RR}=(1-p)(1-q),\\c_{LR}=Lw_{LR},\quad c_{RL}=Rw_{RL},\quad E_A=c_{LR}+c_{RL},\\p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}.\end{gathered}
- signature:
  - p: A chooses Left
  - q: B chooses Left
  - L: Left mismatch reward
  - R: Right mismatch reward
  - w {LL}: LL joint probability
  - w {LR}: LR joint probability
  - w {RL}: RL joint probability
  - w {RR}: RR joint probability
  - c {LR}: Left contribution
  - c {RL}: Right contribution
  - E A: A expected score
  - p^*: A equilibrium mix
  - q^*: B equilibrium mix
  - v: Equilibrium game value
  - W A: A guaranteed score
  - g A: A available improvement
  - g B: B available improvement
- conditions:
  - A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
  - The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - At the unique fully mixed equilibrium, A equalizes the keeper’s two column values and B equalizes the shooter’s two row values. This is an indifference calculation for the declared positive-reward matrix.
  - The worst-case score holds A’s p fixed and lets B choose its best counteraction. Unilateral-improvement values compare one player’s changed strategy while the other mix stays fixed.
- domain notes: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
- proof status: Original stipulated-model derivation checked numerically; independent mathematical and teaching review pending.
- source refs:
  - source:strategy:yale-mixed
  - source:strategy:original-mixed

## Grammar

- pronunciation: Mixed strategies: make a plan unpredictable
- expression latex: \begin{gathered}w_{LL}=pq,\quad w_{LR}=p(1-q),\quad w_{RL}=(1-p)q,\quad w_{RR}=(1-p)(1-q),\\c_{LR}=Lw_{LR},\quad c_{RL}=Rw_{RL},\quad E_A=c_{LR}+c_{RL},\\p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}.\end{gathered}
- formation rule: A mixed strategy assigns probabilities to actions. For independent simultaneous choices, joint probabilities are products, and the expected payoff is the sum of each outcome probability times its stipulated reward. In the original direction-only training game, the unique fully mixed equilibrium equalizes each opponent’s pure-action values. The safe mix depends on the reward ratio; equal mixing is special to equal rewards.
- precedence: Resolve the declared inputs and stage outcomes before weighting and adding their payoff contributions.
- symbols:
  - Item:
    - token: p
    - role: A chooses Left
    - type: Declared game quantity or bound index
  - Item:
    - token: q
    - role: B chooses Left
    - type: Declared game quantity or bound index
  - Item:
    - token: L
    - role: Left mismatch reward
    - type: Declared game quantity or bound index
  - Item:
    - token: R
    - role: Right mismatch reward
    - type: Declared game quantity or bound index
  - Item:
    - token: w_{LL}
    - role: LL joint probability
    - type: Declared game quantity or bound index
  - Item:
    - token: w_{LR}
    - role: LR joint probability
    - type: Declared game quantity or bound index
  - Item:
    - token: w_{RL}
    - role: RL joint probability
    - type: Declared game quantity or bound index
  - Item:
    - token: w_{RR}
    - role: RR joint probability
    - type: Declared game quantity or bound index
  - Item:
    - token: c_{LR}
    - role: Left contribution
    - type: Declared game quantity or bound index
  - Item:
    - token: c_{RL}
    - role: Right contribution
    - type: Declared game quantity or bound index
  - Item:
    - token: E_A
    - role: A expected score
    - type: Declared game quantity or bound index
  - Item:
    - token: p^*
    - role: A equilibrium mix
    - type: Declared game quantity or bound index
  - Item:
    - token: q^*
    - role: B equilibrium mix
    - type: Declared game quantity or bound index
  - Item:
    - token: v
    - role: Equilibrium game value
    - type: Declared game quantity or bound index
  - Item:
    - token: W_A
    - role: A guaranteed score
    - type: Declared game quantity or bound index
  - Item:
    - token: g_A
    - role: A available improvement
    - type: Declared game quantity or bound index
  - Item:
    - token: g_B
    - role: B available improvement
    - type: Declared game quantity or bound index
- ast:
  - id: ast:mixed-strategies:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:p
      - kind: variable
      - type: Declared game input
      - symbol: p
      - scope ref: scope:mixed-strategies
    - Item:
      - id: n:q
      - kind: variable
      - type: Declared game input
      - symbol: q
      - scope ref: scope:mixed-strategies
    - Item:
      - id: n:left
      - kind: variable
      - type: Declared game input
      - symbol: L
      - scope ref: scope:mixed-strategies
    - Item:
      - id: n:right
      - kind: variable
      - type: Declared game input
      - symbol: R
      - scope ref: scope:mixed-strategies
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded strategy model
      - ref: \begin{gathered}w_{LL}=pq,\quad w_{LR}=p(1-q),\quad w_{RL}=(1-p)q,\quad w_{RR}=(1-p)(1-q),\\c_{LR}=Lw_{LR},\quad c_{RL}=Rw_{RL},\quad E_A=c_{LR}+c_{RL},\\p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}.\end{gathered}
    - Item:
      - id: n:partial-0
      - kind: apply
      - type: Partially specified game model
      - function: n:rule
      - argument: n:p
    - Item:
      - id: n:partial-1
      - kind: apply
      - type: Partially specified game model
      - function: n:partial-0
      - argument: n:q
    - Item:
      - id: n:partial-2
      - kind: apply
      - type: Partially specified game model
      - function: n:partial-1
      - argument: n:left
    - Item:
      - id: n:output
      - kind: apply
      - type: Payoff points
      - function: n:partial-2
      - argument: n:right
  - scopes:
    - Item:
      - id: scope:mixed-strategies
      - kind: modelExpression
      - free variables:
        - p
        - q
        - L
        - R
      - external parameters:
        - Declared payoff table and response conventions
      - domain condition: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
- parse errors:
  - Item:
    - input: Read the payoff score as a probability
    - status: meaning mismatch
    - reason: Payoff points and dimensionless probabilities are different quantities.
- ast coverage: Curried typed outline with one application per declared input. Numerical model arithmetic remains separate from display formulas.
- output symbol bindings:
  - p: p
  - q: q
  - L: left
  - R: right
  - w {LL}: wLL
  - w {LR}: wLR
  - w {RL}: wRL
  - w {RR}: wRR
  - c {LR}: cLR
  - c {RL}: cRL
  - E A: output
  - p^*: equilibriumP
  - q^*: equilibriumQ
  - v: gameValue
  - W A: worstCase
  - g A: regretA
  - g B: regretB

## Properties

- Item:
  - claim: The four independent joint weights sum to one.
  - conditions: A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s. The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - derivation: pq+p(1-q)+(1-p)q+(1-p)(1-q)=1.
  - status: Original stipulated-model derivation
  - example ref: math:example:mixed-strategies:case-1
- Item:
  - claim: The equilibrium mixes make the opponent indifferent.
  - conditions: The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities. At the unique fully mixed equilibrium, A equalizes the keeper’s two column values and B equalizes the shooter’s two row values. This is an indifference calculation for the declared positive-reward matrix.
  - derivation: L(1-q^*)=Rq^*=v; p^*L=(1-p^*)R=v.
  - status: Original bounded model property
  - example ref: math:example:mixed-strategies:case-4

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
  - reason: Compare the definitions of strategic response and expected payoffs.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:probability
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Compare the definitions of strategic response and expected payoffs.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:expected-value
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Compare the definitions of strategic response and expected payoffs.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:repeated-games
  - type: supports
  - conditions: This link connects bounded lesson meanings; it does not expand the target’s qualification.
  - reason: Compare the definitions of strategic response and expected payoffs.
  - target status: available
  - evidence status: Original editorial mathematical connection
  - source refs:
    []

## Examples

- Item:
  - id: math:example:mixed-strategies:case-1
  - title: A tempting mix can be exploitable
  - role: applied_model
  - question: How much unpredictability protects your score?
  - setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.
  - assumptions:
    - A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - inputs:
    - p: 0.65
    - q: 0.35
    - L: 2
    - R: 1
  - steps:
    - Item:
      - index: 1
      - expression: w_{LR}=p(1-q)=169/400
      - reason: Multiply the independent direction probabilities.
    - Item:
      - index: 2
      - expression: E_A=p(1-q)L+(1-p)qR=387/400
      - reason: Weight each scoring outcome by its stipulated payoff.
    - Item:
      - index: 3
      - expression: p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}
      - reason: Compare the current mixes with the matrix-specific equilibrium.
  - result:
    - approximate: 0.9675
  - interpretation: The current q makes A’s high-reward Left choice attractive. That expected score does not say what A guarantees if the keeper changes its own choice.
  - independent check:
    - method: Independent Python direct outcome enumeration.
    - expected: A payoff 0.9675 points.
  - limits: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - preset:
    - p: 0.65
    - q: 0.35
    - left: 2
    - right: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - A and B choose simultaneously and independently from Left and Right. A earns0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from0.5 to4 in this sandbox. These utilities are not empirical goal probabilities.
- Item:
  - id: math:example:mixed-strategies:case-2
  - title: A certain direction can be matched
  - role: applied_model
  - question: How much unpredictability protects your score?
  - setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.
  - assumptions:
    - A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - inputs:
    - p: 1
    - q: 1
    - L: 2
    - R: 1
  - steps:
    - Item:
      - index: 1
      - expression: w_{LR}=p(1-q)=0
      - reason: Multiply the independent direction probabilities.
    - Item:
      - index: 2
      - expression: E_A=p(1-q)L+(1-p)qR=0
      - reason: Weight each scoring outcome by its stipulated payoff.
    - Item:
      - index: 3
      - expression: p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}
      - reason: Compare the current mixes with the matrix-specific equilibrium.
  - result:
    - approximate: 0
  - interpretation: Both participants always select Left, so the matching outcome has probability one and earns zero. The keeper can exploit a completely predictable shooter.
  - independent check:
    - method: Independent Python direct outcome enumeration.
    - expected: A payoff 0.0 points.
  - limits: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - preset:
    - p: 1
    - q: 1
    - left: 2
    - right: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - A and B choose simultaneously and independently from Left and Right. A earns0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from0.5 to4 in this sandbox. These utilities are not empirical goal probabilities.
- Item:
  - id: math:example:mixed-strategies:case-3
  - title: A successful pure action is not a guarantee
  - role: applied_model
  - question: How much unpredictability protects your score?
  - setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.
  - assumptions:
    - A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - inputs:
    - p: 1
    - q: 0
    - L: 2
    - R: 1
  - steps:
    - Item:
      - index: 1
      - expression: w_{LR}=p(1-q)=1
      - reason: Multiply the independent direction probabilities.
    - Item:
      - index: 2
      - expression: E_A=p(1-q)L+(1-p)qR=2
      - reason: Weight each scoring outcome by its stipulated payoff.
    - Item:
      - index: 3
      - expression: p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}
      - reason: Compare the current mixes with the matrix-specific equilibrium.
  - result:
    - approximate: 2
  - interpretation: A earns the full Left reward against this fixed Right choice. If the keeper switches, the same predictable A choice earns zero.
  - independent check:
    - method: Independent Python direct outcome enumeration.
    - expected: A payoff 2.0 points.
  - limits: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - preset:
    - p: 1
    - q: 0
    - left: 2
    - right: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - A and B choose simultaneously and independently from Left and Right. A earns0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from0.5 to4 in this sandbox. These utilities are not empirical goal probabilities.
- Item:
  - id: math:example:mixed-strategies:case-4
  - title: Unequal rewards need unequal equilibrium mixes
  - role: applied_model
  - question: How much unpredictability protects your score?
  - setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.
  - assumptions:
    - A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - inputs:
    - p: 0.25
    - q: 0.75
    - L: 3
    - R: 1
  - steps:
    - Item:
      - index: 1
      - expression: w_{LR}=p(1-q)=1/16
      - reason: Multiply the independent direction probabilities.
    - Item:
      - index: 2
      - expression: E_A=p(1-q)L+(1-p)qR=3/4
      - reason: Weight each scoring outcome by its stipulated payoff.
    - Item:
      - index: 3
      - expression: p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}
      - reason: Compare the current mixes with the matrix-specific equilibrium.
  - result:
    - approximate: 0.75
  - interpretation: The reward ratio changes the mix. A uses Left one quarter of the time and B uses Left three quarters; both players make the opponent indifferent.
  - independent check:
    - method: Independent Python direct outcome enumeration.
    - expected: A payoff 0.75 points.
  - limits: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - preset:
    - p: 0.25
    - q: 0.75
    - left: 3
    - right: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - A and B choose simultaneously and independently from Left and Right. A earns0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from0.5 to4 in this sandbox. These utilities are not empirical goal probabilities.
- Item:
  - id: math:example:mixed-strategies:case-5
  - title: A balanced score can be protected
  - role: applied_model
  - question: How much unpredictability protects your score?
  - setting: At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.
  - assumptions:
    - A and B choose simultaneously and independently from Left and Right. A earns 0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from 0.5 to 4 in this sandbox. These utilities are not empirical goal probabilities.
  - inputs:
    - p: 0.5
    - q: 0.1
    - L: 1
    - R: 1
  - steps:
    - Item:
      - index: 1
      - expression: w_{LR}=p(1-q)=9/20
      - reason: Multiply the independent direction probabilities.
    - Item:
      - index: 2
      - expression: E_A=p(1-q)L+(1-p)qR=1/2
      - reason: Weight each scoring outcome by its stipulated payoff.
    - Item:
      - index: 3
      - expression: p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}
      - reason: Compare the current mixes with the matrix-specific equilibrium.
  - result:
    - approximate: 0.5
  - interpretation: With equal rewards, mixing equally protects half a point against every keeper mix. The current q changes the outcome areas but leaves that protected score unchanged.
  - independent check:
    - method: Independent Python direct outcome enumeration.
    - expected: A payoff 0.5 points.
  - limits: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - preset:
    - p: 0.5
    - q: 0.1
    - left: 1
    - right: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with independent numerical oracle; independent human review pending.
    - external source refs:
      []
  - conditions to check:
    - A and B choose simultaneously and independently from Left and Right. A earns0 for matching directions, L for Left against Right, and R for Right against Left; B’s utility is the negative of A’s.
    - The rewards L and R are positive stipulated payoff points, from0.5 to4 in this sandbox. These utilities are not empirical goal probabilities.

## Interactive

- component id: component:mixed-strategies
- renderer id: mixed-strategies-visual-model
- renderer version: 1
- model id: mixed-strategies-visual-model
- model revision: 1
- expression id: ast:mixed-strategies:expression
- interaction status: implemented
- description: A mixed strategy assigns probabilities to actions. For independent simultaneous choices, joint probabilities are products, and the expected payoff is the sum of each outcome probability times its stipulated reward. In the original direction-only training game, the unique fully mixed equilibrium equalizes each opponent’s pure-action values. The safe mix depends on the reward ratio; equal mixing is special to equal rewards.
- compute: \begin{gathered}w_{LL}=pq,\quad w_{LR}=p(1-q),\quad w_{RL}=(1-p)q,\quad w_{RR}=(1-p)(1-q),\\c_{LR}=Lw_{LR},\quad c_{RL}=Rw_{RL},\quad E_A=c_{LR}+c_{RL},\\p^*=\frac{R}{L+R},\quad q^*=\frac{L}{L+R},\quad v=\frac{LR}{L+R}.\end{gathered}
- numeric tolerance: 1e-12
- invariants:
  - The four joint weights are nonnegative and sum to one.
  - The main score is the sum of joint-weighted payoff contributions.
  - At the positive-reward equilibrium each opponent is indifferent between its two pure actions.
- limits:
  - Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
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
    - id: p
    - type: number
    - default: 0.65
    - min: 0
    - max: 1
    - step: 0.01
  - Item:
    - id: q
    - type: number
    - default: 0.35
    - min: 0
    - max: 1
    - step: 0.01
  - Item:
    - id: left
    - type: number
    - default: 2
    - min: 0.5
    - max: 4
    - step: 0.25
  - Item:
    - id: right
    - type: number
    - default: 1
    - min: 0.5
    - max: 4
    - step: 0.25
- expected cases:
  - Item:
    - input:
      - p: 0.65
      - q: 0.35
      - left: 2
      - right: 1
    - status: valid
    - output: 0.9675
  - Item:
    - input:
      - p: 1
      - q: 1
      - left: 2
      - right: 1
    - status: valid
    - output: 0
  - Item:
    - input:
      - p: 1
      - q: 0
      - left: 2
      - right: 1
    - status: valid
    - output: 2
  - Item:
    - input:
      - p: 0.25
      - q: 0.75
      - left: 3
      - right: 1
    - status: valid
    - output: 0.75
  - Item:
    - input:
      - p: 0.5
      - q: 0.1
      - left: 1
      - right: 1
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - p: 0
      - q: 0
      - left: 2
      - right: 1
    - status: valid
    - output: 0
  - Item:
    - input:
      - p: 0
      - q: 1
      - left: 2
      - right: 1
    - status: valid
    - output: 1
  - Item:
    - input:
      - p: 0
      - q: 0.35
      - left: 2
      - right: 1
    - status: valid
    - output: 0.35
  - Item:
    - input:
      - p: 1
      - q: 0.35
      - left: 2
      - right: 1
    - status: valid
    - output: 1.3
  - Item:
    - input:
      - p: 0.65
      - q: 0
      - left: 2
      - right: 1
    - status: valid
    - output: 1.3
  - Item:
    - input:
      - p: 0.65
      - q: 1
      - left: 2
      - right: 1
    - status: valid
    - output: 0.35
  - Item:
    - input:
      - p: 0.2
      - q: 0.9
      - left: 0.5
      - right: 4
    - status: valid
    - output: 2.89
  - Item:
    - input:
      - p: 0.8
      - q: 0.1
      - left: 4
      - right: 0.5
    - status: valid
    - output: 2.89
  - Item:
    - input:
      - p: 0.5
      - q: 0.5
      - left: 0.5
      - right: 0.5
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - p: 0.5
      - q: 0.5
      - left: 4
      - right: 4
    - status: valid
    - output: 2
  - Item:
    - input:
      - p: 0.3333333333333333
      - q: 0.6666666666666666
      - left: 2
      - right: 1
    - status: valid
    - output: 0.6666666666666666
  - Item:
    - input:
      - p: 1e-06
      - q: 0.999999
      - left: 2
      - right: 1
    - status: valid
    - output: 0.999998000003
  - Item:
    - input:
      - p: 0.371
      - q: 0.209
      - left: 0.500001
      - right: 3.999999
    - status: valid
    - output: 0.672574662
  - Item:
    - input:
      - p: -0.01
      - q: 0.35
      - left: 2
      - right: 1
    - status: invalid_parameters
  - Item:
    - input:
      - p: 0.65
      - q: 1.01
      - left: 2
      - right: 1
    - status: invalid_parameters
  - Item:
    - input:
      - p: 0.65
      - q: 0.35
      - left: 0
      - right: 1
    - status: invalid_parameters
  - Item:
    - input:
      - p: 0.65
      - q: 0.35
      - left: 2
      - right: 4.01
    - status: invalid_parameters
  - Item:
    - input:
      - p: 0.65
      - q: 0.5
      - left: 2
      - right: 1
    - status: invalid_parameters
  - Item:
    - input:
      - p: 0.65
      - q: 0.35
      - left: null
      - right: 1
    - status: invalid_parameters

## Prompts

- Item:
  - prompt: How much unpredictability protects your score?
  - answer: A mixed strategy assigns probabilities to actions. For independent simultaneous choices, joint probabilities are products, and the expected payoff is the sum of each outcome probability times its stipulated reward. In the original direction-only training game, the unique fully mixed equilibrium equalizes each opponent’s pure-action values. The safe mix depends on the reward ratio; equal mixing is special to equal rewards.
- Item:
  - prompt: What does the main score measure?
  - answer: The joint-probability-weighted expected payoff, not a goal probability.
- Item:
  - prompt: Does the observed result prove equilibrium?
  - answer: Equilibrium in this positive-reward matrix follows from both indifference conditions, not one successful realized direction pair.

## Representations

- Item:
  - kind: geometry
  - description: Joint probability rectangles and weighted payoff marks.
- Item:
  - kind: graph
  - description: Pure-action expected values and the chosen mixed score on common payoff axes.
- Item:
  - kind: substitution
  - description: A declared input follows its formula into the same measured score shown in the scene.

## Applications

- Item:
  - context: A tempting mix can be exploitable
  - mapping: The current q makes A’s high-reward Left choice attractive. That expected score does not say what A guarantees if the keeper changes its own choice.
  - limitations: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - evidence kind: constructed_example
  - example ref: math:example:mixed-strategies:case-1
- Item:
  - context: A certain direction can be matched
  - mapping: Both participants always select Left, so the matching outcome has probability one and earns zero. The keeper can exploit a completely predictable shooter.
  - limitations: Both probabilities lie in the closed unit interval. The model computes expected utility exactly from four joint weights; it does not sample individual plays or estimate sporting performance. Positive rewards avoid degenerate payoff matrices. Displayed equilibrium diagnostics may use a stated numerical tolerance, while the formulas and underlying payoff values remain unrounded.
  - evidence kind: constructed_example
  - example ref: math:example:mixed-strategies:case-2

## Source Refs

- source:strategy:yale-mixed
- source:strategy:original-mixed

## Review Gaps

- Independent mathematical and teaching review remains pending.
- Browser, phone, keyboard, motion-preference and assistive-technology review remains pending.
- This is a bounded original illustration with stipulated payoff points; empirical behavioral validation is outside its scope.

## Change Log

- Original quantitative strategy companion with five worked cases, independent fixtures, linked stories and two distinct views.

## Glossary

- Item:
  - id: strategy-mixing
  - title: Mixed strategy in the training game
  - definition: A probability distribution over the player’s two actions. The sandbox combines A and B’s independent distributions to calculate expected score; it does not sample a kick.
  - example: With p=0.65, A chooses Left with probability 0.65 and Right with probability 0.35.
  - symbols:
    []
- Item:
  - id: strategy-shooter-mix
  - title: A left-choice probability
  - definition: The probability that the shooter A selects Left in the direction-only training game. The complementary Right probability is 1−p.
  - example: With p=0.65, A’s two choice probabilities are 0.65 and 0.35.
  - symbols:
    - p
- Item:
  - id: strategy-keeper-mix
  - title: B left-choice probability
  - definition: The probability that keeper B selects Left, independently of A’s current choice. The complementary Right probability is 1−q.
  - example: With q=0.35, B selects Left with probability 0.35.
  - symbols:
    - q
- Item:
  - id: strategy-left-reward
  - title: Left scoring reward
  - definition: The stipulated positive payoff points earned by A when A chooses Left and B chooses Right. A earns zero when the directions match.
  - example: If L=2, that unmatched direction pair earns A 2 payoff points.
  - symbols:
    - L
- Item:
  - id: strategy-right-reward
  - title: Right scoring reward
  - definition: The stipulated positive payoff points earned by A when A chooses Right and B chooses Left. It can differ from L.
  - example: With R=1, a successful Right choice earns one point.
  - symbols:
    - R
- Item:
  - id: strategy-joint-ll
  - title: Joint LL choice weight
  - definition: The joint probability that both players choose Left; independence gives pq. Matching directions earn zero A points.
  - example: For p=0.65 and q=0.35, this area is 0.2275.
  - symbols:
    - w_{LL}
- Item:
  - id: strategy-joint-lr
  - title: Joint LR choice weight
  - definition: The joint probability that A chooses Left and B chooses Right; independence gives p(1−q).
  - example: At the default mixes, this probability is 0.4225.
  - symbols:
    - w_{LR}
- Item:
  - id: strategy-joint-rl
  - title: Joint RL choice weight
  - definition: The joint probability that A chooses Right and B chooses Left; independence gives (1−p)q.
  - example: At the default mixes, this probability is 0.1225.
  - symbols:
    - w_{RL}
- Item:
  - id: strategy-joint-rr
  - title: Joint RR choice weight
  - definition: The joint probability that both choose Right; independence gives (1−p)(1−q). Matching directions earn zero A points.
  - example: At the default mixes, this probability is 0.2275.
  - symbols:
    - w_{RR}
- Item:
  - id: strategy-left-contribution
  - title: Weighted Left scoring contribution
  - definition: The joint LR probability multiplied by its stipulated L-point reward. This is an expected-payoff contribution in points, not a probability.
  - example: At the default setup, 0.4225×2=0.845 payoff points.
  - symbols:
    - c_{LR}
- Item:
  - id: strategy-right-contribution
  - title: Weighted Right scoring contribution
  - definition: The joint RL probability multiplied by the R-point reward, measured in payoff points.
  - example: At the default setup, 0.1225×1=0.1225 payoff points.
  - symbols:
    - c_{RL}
- Item:
  - id: strategy-expected-payoff
  - title: Expected score of A
  - definition: The probability-weighted mean of A’s four outcome payoffs. In this model E_A=p(1−q)L+(1−p)qR. The numerical score need not be a probability.
  - example: The default expected score is 0.845+0.1225=0.9675 points per play.
  - symbols:
    - E_A
- Item:
  - id: strategy-equilibrium-p
  - title: A equilibrium mixing probability
  - definition: The A mix that equalizes the keeper’s two column values in the positive-reward game: R/(L+R).
  - example: For L=3 and R=1, p*=1/4.
  - symbols:
    - p^*
    - p^{*}
- Item:
  - id: strategy-equilibrium-q
  - title: B equilibrium mixing probability
  - definition: The B mix that equalizes A’s two pure-action values: L/(L+R).
  - example: For L=3 and R=1, q*=3/4.
  - symbols:
    - q^*
    - q^{*}
- Item:
  - id: strategy-game-value
  - title: Value of the stipulated zero-sum game
  - definition: The expected A score at the unique fully mixed equilibrium, LR/(L+R). A can guarantee this value with p*, and B can cap A’s score at it with q*.
  - example: For L=3 and R=1, v=3/4 payoff point.
  - symbols:
    - v
- Item:
  - id: strategy-security
  - title: A guaranteed score
  - definition: The smaller of A’s expected scores against the keeper’s two pure actions. It is min{pL,(1−p)R}; it differs from the expected score against one particular q.
  - example: With L=R=1 and p=1/2, A guarantees 1/2 against every q.
  - symbols:
    - W_A
- Item:
  - id: strategy-regret-a
  - title: A unilateral improvement
  - definition: The extra expected payoff A could obtain by changing only A’s mix while B’s q stays fixed: max{L(1−q),Rq}−E_A.
  - example: A zero value says A is already responding optimally to that q.
  - symbols:
    - g_A
- Item:
  - id: strategy-regret-b
  - title: B unilateral improvement
  - definition: The reduction in A’s score B could achieve by changing only B’s mix while A’s p stays fixed: E_A−min{(1−p)R,pL}. B’s own payoff is the negative of A’s.
  - example: At an equilibrium both players’ unilateral improvements are zero.
  - symbols:
    - g_B
- Item:
  - id: strategy-indifference
  - title: Indifference between supported actions
  - definition: Two actions are indifferent when they have equal expected payoff against the opponent’s fixed mix. In this positive-reward game, equilibrium uses both actions and equalizes each opponent’s two pure values.
  - example: At q*=3/4 with L=3,R=1, both A actions have value 3/4.
  - symbols:
    []
- Item:
  - id: strategy-zero-sum
  - title: Zero-sum scoring convention
  - definition: The stipulated keeper payoff is the negative of the shooter’s score. Their utilities sum to zero; this is a game rule rather than a claim about real sporting preferences.
  - example: An A payoff of 2 is paired with B payoff−2.
  - symbols:
    []
- Item:
  - id: strategy-best-response
  - title: Best response in the training game
  - definition: An action or mix that maximizes A’s expected payoff, or minimizes that same payoff for B, while holding the opponent’s mix fixed.
  - example: At q=0, A maximizes score by choosing Left with certainty.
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

- Source ID: source:strategy:yale-mixed. [Yale ECON159 · Lecture9 and mixed strategies handout](https://oyc.yale.edu/sites/default/files/mixed_strategies_handout_0_0.pdf). Locator: Ben Polak, October4 2007. Expected-payoff averages and indifference among supported best-response actions.. Verification: Primary teaching source checked in this session; original examples and derivations require independent human review.. Rights: Brief factual paraphrase; no handout text, diagrams, transcript or media reproduced.

- Source ID: source:strategy:original-mixed. [Original mixed-strategy training game](). Locator: content/cards/mixed-strategies.json; src/strategic-games.js. Original game matrix, worked stories, formulas and code-native visuals.. Verification: Original stipulated model with independent numerical fixtures; independent mathematical and teaching review pending.. Rights: Original work; no copied media or transcript.
