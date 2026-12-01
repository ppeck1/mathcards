---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:intuitionism", "id": "math:concept:intuitionism", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:intuitionism", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "fcd7a72ca6c002108f46752ceaf23de77f17b1542cf0f3d9eab5b37527cc6e04"}, "purpose": "What changes when a proof must supply the evidence it claims exists?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "fcd7a72ca6c002108f46752ceaf23de77f17b1542cf0f3d9eab5b37527cc6e04", "status": "draft", "title": "Intuitionism", "topics": ["mathematics", "logic", "intuitionism"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Intuitionism

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:intuitionism; revision 0.1.0-draft. Setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires. Expression: $\exists n\in\mathbb Z\ (n^2=4)\quad\text{with witness }n=2$. Conditions required for a defined value (a case may test their violation): Use intuitionistic deduction rather than silently invoking excluded middle. A witness must belong to the stated domain. The two-world information example uses persistent truth: a proposition proved now remains proved later. Scope: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.

## Schema Version

0.1.0

## Id

math:concept:intuitionism

## Slug

intuitionism

## Type

concept

## Title

Intuitionism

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

- intuitionism

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

What changes when a proof must supply the evidence it claims exists?

## Meaning

Intuitionistic logic treats proofs constructively: proving an existential claim supplies a witness, and proving a disjunction supplies a chosen side with evidence. The law of excluded middle and double-negation elimination are not unrestricted intuitionistic rules, although many particular decidable propositions satisfy excluded middle.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:logical-connectives
  - math:concept:quantifier
- depth:
  []

## Definition

- setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires.
- formal latex: \exists n\in\mathbb Z\ (n^2=4)\quad\text{with witness }n=2
- signature:
  - \exists: there exists
  - \neg: negation
  - \vee: logical disjunction in this card
  - \bot: falsehood
  - \Vdash: the world on the left forces or supports the formula on the right under the stated intuitionistic semantics
  - w 0: initial information world with a later extension w1
  - w 1: later information world where P is supported
  - P: proposition whose evidence is absent at w0 and present at w1 in the two-world example
- conditions:
  - Use intuitionistic deduction rather than silently invoking excluded middle.
  - A witness must belong to the stated domain.
  - The two-world information example uses persistent truth: a proposition proved now remains proved later.
- domain notes: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:intuitionism

## Grammar

- pronunciation: Intuitionism
- expression latex: \exists n\in\mathbb Z\ (n^2=4)\quad\text{with witness }n=2
- formation rule: Intuitionistic logic treats proofs constructively: proving an existential claim supplies a witness, and proving a disjunction supplies a chosen side with evidence. The law of excluded middle and double-negation elimination are not unrestricted intuitionistic rules, although many particular decidable propositions satisfy excluded middle.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \exists
    - role: there exists
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \neg
    - role: negation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: logical disjunction in this card
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bot
    - role: falsehood
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Vdash
    - role: the world on the left forces or supports the formula on the right under the stated intuitionistic semantics
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_0
    - role: initial information world with a later extension w1
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_1
    - role: later information world where P is supported
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: proposition whose evidence is absent at w0 and present at w1 in the two-world example
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:intuitionism:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \exists n\in\mathbb Z\ (n^2=4)\quad\text{with witness }n=2
      - scope ref: scope:intuitionism
  - scopes:
    - Item:
      - id: scope:intuitionism
      - kind: guidedConcept
      - domain condition: Use intuitionistic deduction rather than silently invoking excluded middle. A witness must belong to the stated domain. The two-world information example uses persistent truth: a proposition proved now remains proved later.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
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
  - claim: To prove an integer root exists, give an integer and verify its square.
  - status: author-derived guided explanation; review pending
  - conditions: Use intuitionistic deduction rather than silently invoking excluded middle. A witness must belong to the stated domain. The two-world information example uses persistent truth: a proposition proved now remains proved later.
  - derivation: 2\in\mathbb Z,\quad2^2=4
- Item:
  - claim: To transform a proof of n = 2 into a proof of n squared = 4, substitute its evidence.
  - status: author-derived guided explanation; review pending
  - conditions: Use intuitionistic deduction rather than silently invoking excluded middle. A witness must belong to the stated domain. The two-world information example uses persistent truth: a proposition proved now remains proved later.
  - derivation: n=2\implies n^2=4
- Item:
  - claim: Not yet proving P is different from proving that P is impossible.
  - status: author-derived guided explanation; review pending
  - conditions: Use intuitionistic deduction rather than silently invoking excluded middle. A witness must belong to the stated domain. The two-world information example uses persistent truth: a proposition proved now remains proved later.
  - derivation: \text{no proof yet of }P\ \ne\ \text{a proof of }\neg P

## Examples

- Item:
  - id: math:example:intuitionism:case-1
  - title: A concrete witness
  - role: original_guided_example
  - question: A concrete witness
  - setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires.
  - assumptions:
    - Use exactly the stated case givens: Prove an integer n with n squared = 4 exists.
  - inputs:
    - description: Prove an integer n with n squared = 4 exists.
  - steps:
    - Item:
      - index: 1
      - expression: n=2,\quad2^2=4
      - reason: Exhibit a permitted integer.
    - Item:
      - index: 2
      - expression: \exists n\in\mathbb Z\ (n^2=4)
      - reason: The witness and verification directly construct the existential proof.
  - result:
    - conclusion: \exists n\in\mathbb Z\ (n^2=4)
  - interpretation: The witness and verification directly construct the existential proof.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \exists n\in\mathbb Z\ (n^2=4)
  - limits: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use intuitionistic deduction rather than silently invoking excluded middle.
    - A witness must belong to the stated domain.
    - The two-world information example uses persistent truth: a proposition proved now remains proved later.
- Item:
  - id: math:example:intuitionism:case-2
  - title: A decidable disjunction
  - role: original_guided_example
  - question: A decidable disjunction
  - setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires.
  - assumptions:
    - Use exactly the stated case givens: For the specified integer 7, decide whether it is even or odd.
  - inputs:
    - description: For the specified integer 7, decide whether it is even or odd.
  - steps:
    - Item:
      - index: 1
      - expression: 7=2\cdot3+1
      - reason: Use integer division by two.
    - Item:
      - index: 2
      - expression: 7\text{ is odd, hence even or odd}
      - reason: Choosing the verified odd side gives a constructive disjunction.
  - result:
    - conclusion: 7\text{ is odd, hence even or odd}
  - interpretation: Choosing the verified odd side gives a constructive disjunction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 7\text{ is odd, hence even or odd}
  - limits: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use intuitionistic deduction rather than silently invoking excluded middle.
    - A witness must belong to the stated domain.
    - The two-world information example uses persistent truth: a proposition proved now remains proved later.
- Item:
  - id: math:example:intuitionism:case-3
  - title: Transform evidence
  - role: original_guided_example
  - question: Transform evidence
  - setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires.
  - assumptions:
    - Use exactly the stated case givens: Given an integer k and a proof n = 2k, show n + 2 is even.
  - inputs:
    - description: Given an integer k and a proof n = 2k, show n + 2 is even.
  - steps:
    - Item:
      - index: 1
      - expression: n+2=2k+2=2(k+1)
      - reason: Construct m from the supplied k.
    - Item:
      - index: 2
      - expression: \exists m\in\mathbb Z\ (n+2=2m),\quad m=k+1
      - reason: The argument supplies the new witness, not merely its non-impossibility.
  - result:
    - conclusion: \exists m\in\mathbb Z\ (n+2=2m),\quad m=k+1
  - interpretation: The argument supplies the new witness, not merely its non-impossibility.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \exists m\in\mathbb Z\ (n+2=2m),\quad m=k+1
  - limits: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use intuitionistic deduction rather than silently invoking excluded middle.
    - A witness must belong to the stated domain.
    - The two-world information example uses persistent truth: a proposition proved now remains proved later.
- Item:
  - id: math:example:intuitionism:case-4
  - title: Information may grow
  - role: original_guided_example
  - question: Information may grow
  - setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires.
  - assumptions:
    - Use exactly the stated case givens: World w0 has no evidence of P; its sole later world w1 has P.
  - inputs:
    - description: World w0 has no evidence of P; its sole later world w1 has P.
  - steps:
    - Item:
      - index: 1
      - expression: w_0\not\Vdash P,\quad w_1\Vdash P
      - reason: Apply the persistent-world definition of negation.
    - Item:
      - index: 2
      - expression: w_0\not\Vdash\neg P
      - reason: Negation would require P to be impossible at every extension; the later world prevents that.
  - result:
    - conclusion: w_0\not\Vdash\neg P
  - interpretation: Negation would require P to be impossible at every extension; the later world prevents that.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: w_0\not\Vdash\neg P
  - limits: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use intuitionistic deduction rather than silently invoking excluded middle.
    - A witness must belong to the stated domain.
    - The two-world information example uses persistent truth: a proposition proved now remains proved later.
- Item:
  - id: math:example:intuitionism:case-5
  - title: Double negation need not give a present proof
  - role: original_guided_example
  - question: Double negation need not give a present proof
  - setting: A learner must deliver a working answer rather than only rule out the possibility that no answer exists. Witnesses, algorithms, and an increasing-information diagram explain what evidence each claim requires.
  - assumptions:
    - Use exactly the stated case givens: Use the same two-world model with P established only at w1.
  - inputs:
    - description: Use the same two-world model with P established only at w1.
  - steps:
    - Item:
      - index: 1
      - expression: \text{neither }w_0\text{ nor }w_1\Vdash\neg P
      - reason: Check all extensions under the intuitionistic negation rule.
    - Item:
      - index: 2
      - expression: w_0\Vdash\neg\neg P,\quad w_0\not\Vdash P
      - reason: No future world forces not P, but P still lacks evidence at the initial world.
  - result:
    - conclusion: w_0\Vdash\neg\neg P,\quad w_0\not\Vdash P
  - interpretation: No future world forces not P, but P still lacks evidence at the initial world.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: w_0\Vdash\neg\neg P,\quad w_0\not\Vdash P
  - limits: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use intuitionistic deduction rather than silently invoking excluded middle.
    - A witness must belong to the stated domain.
    - The two-world information example uses persistent truth: a proposition proved now remains proved later.

## Glossary

- Item:
  - id: local-intuitionism-constructive-witness
  - title: Constructive witness
  - definition: A supplied object together with verification of the claimed property.
  - example: The integer two witnesses an integer whose square is four.
  - symbols:
    []
- Item:
  - id: local-intuitionism-decidable-proposition
  - title: Decidable proposition
  - definition: A proposition for which a method establishes it or establishes its negation.
  - example: Parity of a given integer is decidable by division with remainder.
  - symbols:
    []
- Item:
  - id: local-intuitionism-kripke-information-world
  - title: Kripke information world
  - definition: A state of information ordered by possible future extensions in intuitionistic semantics.
  - example: P may be absent at an initial world and established at its extension.
  - symbols:
    []
- Item:
  - id: local-intuitionism-forcing
  - title: Forcing
  - definition: The semantic relation saying that a world supports a formula under the specified rules.
  - example: A world forces not P only when no extension forces P.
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
  - target: math:concept:logical-connectives
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:quantifier
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:intuitionism
- renderer id: intuitionism-visual-model
- renderer version: 1
- model id: intuitionism-visual-model
- model revision: 1
- expression id: ast:intuitionism:expression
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
      - case-1: A concrete witness
      - case-2: A decidable disjunction
      - case-3: Transform evidence
      - case-4: Information may grow
      - case-5: Double negation need not give a present proof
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
  - The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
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
  - prompt: What changes when a proof must supply the evidence it claims exists?
  - answer: Intuitionistic logic treats proofs constructively: proving an existential claim supplies a witness, and proving a disjunction supplies a chosen side with evidence. The law of excluded middle and double-negation elimination are not unrestricted intuitionistic rules, although many particular decidable propositions satisfy excluded middle.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A concrete witness
  - mapping: The witness and verification directly construct the existential proof.
  - limitations: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - evidence kind: constructed_example
  - example ref: math:example:intuitionism:case-1
- Item:
  - context: A decidable disjunction
  - mapping: Choosing the verified odd side gives a constructive disjunction.
  - limitations: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.
  - evidence kind: constructed_example
  - example ref: math:example:intuitionism:case-2

## Source Refs

- source:local-completion:intuitionism

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:intuitionism. [Original offline authoring: Intuitionism](). Locator: content/planning/local-math-completion.json · intuitionism. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
