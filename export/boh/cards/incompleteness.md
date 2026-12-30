---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:incompleteness", "id": "math:concept:incompleteness", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:incompleteness", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "520e1d980080a2c5206e84d0fa7939fc13def075fc1c376cd9f4d15af659647d"}, "purpose": "What can an axiomatic theory fail to decide even when its rules are precise?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "520e1d980080a2c5206e84d0fa7939fc13def075fc1c376cd9f4d15af659647d", "status": "draft", "title": "Incompleteness", "topics": ["mathematics", "logic", "incompleteness"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Incompleteness

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:incompleteness; revision 0.1.0-draft. Setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses. Expression: $T\nvdash\varphi\quad\text{and}\quad T\nvdash\neg\varphi$. Conditions required for a defined value (a case may test their violation): The stated theorem requires consistency and effective axiomatization. The arithmetic-strength condition is essential. Independence is relative to a specified theory. Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness. Scope: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.

## Schema Version

0.1.0

## Id

math:concept:incompleteness

## Slug

incompleteness

## Type

concept

## Title

Incompleteness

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

- incompleteness

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

What can an axiomatic theory fail to decide even when its rules are precise?

## Meaning

For a consistent, effectively axiomatized classical theory containing sufficient arithmetic, there are sentences for which neither the sentence nor its negation is provable in the theory. For example, extending Robinson arithmetic gives an explicit sufficient strength condition for the first incompleteness theorem. The finite examples here clarify independence and hypotheses; they do not prove that theorem.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:proof
  - math:concept:logical-connectives
- depth:
  []

## Definition

- setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses.
- formal latex: T\nvdash\varphi\quad\text{and}\quad T\nvdash\neg\varphi
- signature:
  - T: specified formal theory
  - \vdash: is provable in the stated proof system
  - \nvdash: is not provable there
  - \varphi: a sentence
- conditions:
  - The stated theorem requires consistency and effective axiomatization.
  - The arithmetic-strength condition is essential.
  - Independence is relative to a specified theory.
  - Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
- domain notes: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:incompleteness

## Grammar

- pronunciation: Incompleteness
- expression latex: T\nvdash\varphi\quad\text{and}\quad T\nvdash\neg\varphi
- formation rule: For a consistent, effectively axiomatized classical theory containing sufficient arithmetic, there are sentences for which neither the sentence nor its negation is provable in the theory. For example, extending Robinson arithmetic gives an explicit sufficient strength condition for the first incompleteness theorem. The finite examples here clarify independence and hypotheses; they do not prove that theorem.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: T
    - role: specified formal theory
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vdash
    - role: is provable in the stated proof system
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \nvdash
    - role: is not provable there
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \varphi
    - role: a sentence
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:incompleteness:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: T\nvdash\varphi\quad\text{and}\quad T\nvdash\neg\varphi
      - scope ref: scope:incompleteness
  - scopes:
    - Item:
      - id: scope:incompleteness
      - kind: guidedConcept
      - domain condition: The stated theorem requires consistency and effective axiomatization. The arithmetic-strength condition is essential. Independence is relative to a specified theory. Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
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
  - claim: A proof is relative to axioms and deduction rules.
  - status: author-derived guided explanation; review pending
  - conditions: The stated theorem requires consistency and effective axiomatization. The arithmetic-strength condition is essential. Independence is relative to a specified theory. Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
  - derivation: T=\{P\}\quad\text{in the finite illustration}
- Item:
  - claim: The premise P permits both truth values for Q.
  - status: author-derived guided explanation; review pending
  - conditions: The stated theorem requires consistency and effective axiomatization. The arithmetic-strength condition is essential. Independence is relative to a specified theory. Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
  - derivation: (P,Q)=(1,0)\text{ or }(1,1)
- Item:
  - claim: These models illustrate independence; arithmetic incompleteness has additional stated hypotheses.
  - status: author-derived guided explanation; review pending
  - conditions: The stated theorem requires consistency and effective axiomatization. The arithmetic-strength condition is essential. Independence is relative to a specified theory. Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
  - derivation: T\nvdash Q,\quad T\nvdash\neg Q

## Examples

- Item:
  - id: math:example:incompleteness:case-1
  - title: A statement left open
  - role: original_guided_example
  - question: A statement left open
  - setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses.
  - assumptions:
    - Use exactly the stated case givens: In classical propositional logic take only premise P.
  - inputs:
    - description: In classical propositional logic take only premise P.
  - steps:
    - Item:
      - index: 1
      - expression: (P,Q)=(1,0)\text{ and }(1,1)\text{ both satisfy }P
      - reason: Construct two models disagreeing about Q.
    - Item:
      - index: 2
      - expression: \{P\}\nvdash Q,\quad\{P\}\nvdash\neg Q
      - reason: Soundness excludes either conclusion because each fails in an allowed model.
  - result:
    - conclusion: \{P\}\nvdash Q,\quad\{P\}\nvdash\neg Q
  - interpretation: Soundness excludes either conclusion because each fails in an allowed model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \{P\}\nvdash Q,\quad\{P\}\nvdash\neg Q
  - limits: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The stated theorem requires consistency and effective axiomatization.
    - The arithmetic-strength condition is essential.
    - Independence is relative to a specified theory.
    - Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
- Item:
  - id: math:example:incompleteness:case-2
  - title: Add an axiom
  - role: original_guided_example
  - question: Add an axiom
  - setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses.
  - assumptions:
    - Use exactly the stated case givens: In classical propositional logic, Q is independent of premise P alone. Add Q as a second premise and check whether Q follows.
  - inputs:
    - description: In classical propositional logic, Q is independent of premise P alone. Add Q as a second premise and check whether Q follows.
  - steps:
    - Item:
      - index: 1
      - expression: Q\in\{P,Q\}
      - reason: A premise is directly available as a proof line.
    - Item:
      - index: 2
      - expression: \{P,Q\}\vdash Q
      - reason: The previous independence was relative to a smaller theory.
  - result:
    - conclusion: \{P,Q\}\vdash Q
  - interpretation: The previous independence was relative to a smaller theory.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \{P,Q\}\vdash Q
  - limits: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The stated theorem requires consistency and effective axiomatization.
    - The arithmetic-strength condition is essential.
    - Independence is relative to a specified theory.
    - Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
- Item:
  - id: math:example:incompleteness:case-3
  - title: Inconsistency is different
  - role: original_guided_example
  - question: Inconsistency is different
  - setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses.
  - assumptions:
    - Use exactly the stated case givens: Use premises P and not P in classical logic.
  - inputs:
    - description: Use premises P and not P in classical logic.
  - steps:
    - Item:
      - index: 1
      - expression: P,\neg P\vdash\bot
      - reason: Apply contradiction and the classical falsehood-elimination rule.
    - Item:
      - index: 2
      - expression: P,\neg P\vdash Q
      - reason: Explosion permits every conclusion; this is not consistent incompleteness.
  - result:
    - conclusion: P,\neg P\vdash Q
  - interpretation: Explosion permits every conclusion; this is not consistent incompleteness.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: P,\neg P\vdash Q
  - limits: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The stated theorem requires consistency and effective axiomatization.
    - The arithmetic-strength condition is essential.
    - Independence is relative to a specified theory.
    - Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
- Item:
  - id: math:example:incompleteness:case-4
  - title: A finite settled rulebook
  - role: original_guided_example
  - question: A finite settled rulebook
  - setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses.
  - assumptions:
    - Use exactly the stated case givens: Premises are P and not Q; consider only formulas built from P,Q and Boolean connectives.
  - inputs:
    - description: Premises are P and not Q; consider only formulas built from P,Q and Boolean connectives.
  - steps:
    - Item:
      - index: 1
      - expression: (P,Q)=(1,0)\text{ is the sole allowed valuation}
      - reason: Evaluate formulas in the only permitted valuation.
    - Item:
      - index: 2
      - expression: \text{every such formula has a fixed truth value}
      - reason: This finite propositional setting does not contain the arithmetic required by the theorem.
  - result:
    - conclusion: \text{every such formula has a fixed truth value}
  - interpretation: This finite propositional setting does not contain the arithmetic required by the theorem.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{every such formula has a fixed truth value}
  - limits: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The stated theorem requires consistency and effective axiomatization.
    - The arithmetic-strength condition is essential.
    - Independence is relative to a specified theory.
    - Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.
- Item:
  - id: math:example:incompleteness:case-5
  - title: Finite tests cannot prove a universal claim
  - role: original_guided_example
  - question: Finite tests cannot prove a universal claim
  - setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses.
  - assumptions:
    - Use exactly the stated case givens: Let f(n) = n(n-1)...(n-9) for nonnegative integers n.
  - inputs:
    - description: Let f(n) = n(n-1)...(n-9) for nonnegative integers n.
  - steps:
    - Item:
      - index: 1
      - expression: f(0)=\cdots=f(9)=0,\quad f(10)=10!=3628800
      - reason: Find an untested input whose factors are all nonzero.
    - Item:
      - index: 2
      - expression: \neg\forall n\ge0\ (f(n)=0)
      - reason: Ten successful tests are not a proof for all integers; this is a methodological illustration.
  - result:
    - conclusion: \neg\forall n\ge0\ (f(n)=0)
  - interpretation: Ten successful tests are not a proof for all integers; this is a methodological illustration.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \neg\forall n\ge0\ (f(n)=0)
  - limits: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The stated theorem requires consistency and effective axiomatization.
    - The arithmetic-strength condition is essential.
    - Independence is relative to a specified theory.
    - Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness.

## Glossary

- Item:
  - id: local-incompleteness-syntactic-consistency
  - title: Syntactic consistency
  - definition: The property that a theory does not prove both a sentence and its negation in its proof system.
  - example: A theory proving P and not P is inconsistent.
  - symbols:
    []
- Item:
  - id: local-incompleteness-effective-axiomatization
  - title: Effective axiomatization
  - definition: A specification of axioms by a mechanical enumeration, with an effective proof-checking framework.
  - example: A finite list of axioms has this property.
  - symbols:
    []
- Item:
  - id: local-incompleteness-relative-independence
  - title: Relative independence
  - definition: A sentence and its negation are both unprovable from the designated theory.
  - example: Q is independent of the sole propositional premise P.
  - symbols:
    []
- Item:
  - id: local-incompleteness-arithmetic-strength
  - title: Arithmetic strength
  - definition: The capacity of a formal theory to express and establish enough elementary arithmetic for a stated theorem.
  - example: Containing Robinson arithmetic is a sufficient condition for the first incompleteness theorem.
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
  - target: math:concept:proof
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:logical-connectives
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:incompleteness
- renderer id: incompleteness-visual-model
- renderer version: 1
- model id: incompleteness-visual-model
- model revision: 1
- expression id: ast:incompleteness:expression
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
      - case-1: A statement left open
      - case-2: Add an axiom
      - case-3: Inconsistency is different
      - case-4: A finite settled rulebook
      - case-5: Finite tests cannot prove a universal claim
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
  - The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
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
  - prompt: What can an axiomatic theory fail to decide even when its rules are precise?
  - answer: For a consistent, effectively axiomatized classical theory containing sufficient arithmetic, there are sentences for which neither the sentence nor its negation is provable in the theory. For example, extending Robinson arithmetic gives an explicit sufficient strength condition for the first incompleteness theorem. The finite examples here clarify independence and hypotheses; they do not prove that theorem.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A statement left open
  - mapping: Soundness excludes either conclusion because each fails in an allowed model.
  - limitations: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - evidence kind: constructed_example
  - example ref: math:example:incompleteness:case-1
- Item:
  - context: Add an axiom
  - mapping: The previous independence was relative to a smaller theory.
  - limitations: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.
  - evidence kind: constructed_example
  - example ref: math:example:incompleteness:case-2

## Source Refs

- source:local-completion:incompleteness

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:incompleteness. [Original offline authoring: Incompleteness](). Locator: content/planning/local-math-completion.json · incompleteness. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
