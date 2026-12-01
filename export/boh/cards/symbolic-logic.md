---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:symbolic-logic", "id": "math:concept:symbolic-logic", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:symbolic-logic", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0b587768d076bd5d193c1aa936ed8dbea07a9fbbb8f0d27a6e67e344c1912c20"}, "purpose": "Which truth assignments support an argument, and which refute it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0b587768d076bd5d193c1aa936ed8dbea07a9fbbb8f0d27a6e67e344c1912c20", "status": "draft", "title": "Symbolic logic", "topics": ["mathematics", "computation", "symbolic logic"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Symbolic logic

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:symbolic-logic; revision 0.1.0-draft. Setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one. Expression: $(P\Rightarrow Q)\equiv(\neg P\vee Q)$. Conditions required for a defined value (a case may test their violation): Every proposition is assigned exactly true or false. The implication is truth-functional and does not assert temporal or causal dependence. Entailment requires the conclusion to hold under every valuation satisfying the premises. Scope: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.

## Schema Version

0.1.0

## Id

math:concept:symbolic-logic

## Slug

symbolic-logic

## Type

concept

## Title

Symbolic logic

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

- symbolic logic

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

Which truth assignments support an argument, and which refute it?

## Meaning

Symbolic logic makes a statement’s form and inference rules explicit. In classical two-valued propositional logic, material implication is false exactly when its premise is true and its conclusion false. Its truth table is not a claim that one event causes another.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:logical-connectives
  - math:concept:proof
- depth:
  []

## Definition

- setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
- formal latex: (P\Rightarrow Q)\equiv(\neg P\vee Q)
- signature:
  - P: proposition that the parcel is sealed
  - Q: proposition that the inspection flag is set
  - \Rightarrow: classical material implication in this guide
  - \neg: classical negation
  - \vee: inclusive logical disjunction
  - \wedge: logical conjunction
  - \equiv: agreement of truth values under every classical valuation
  - \models: semantic entailment: every classical valuation satisfying the premises also satisfies the conclusion
- conditions:
  - Every proposition is assigned exactly true or false.
  - The implication is truth-functional and does not assert temporal or causal dependence.
  - Entailment requires the conclusion to hold under every valuation satisfying the premises.
- domain notes: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:symbolic-logic

## Grammar

- pronunciation: Symbolic logic
- expression latex: (P\Rightarrow Q)\equiv(\neg P\vee Q)
- formation rule: Symbolic logic makes a statement’s form and inference rules explicit. In classical two-valued propositional logic, material implication is false exactly when its premise is true and its conclusion false. Its truth table is not a claim that one event causes another.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: P
    - role: proposition that the parcel is sealed
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q
    - role: proposition that the inspection flag is set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Rightarrow
    - role: classical material implication in this guide
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \neg
    - role: classical negation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: inclusive logical disjunction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge
    - role: logical conjunction
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \equiv
    - role: agreement of truth values under every classical valuation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \models
    - role: semantic entailment: every classical valuation satisfying the premises also satisfies the conclusion
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:symbolic-logic:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: (P\Rightarrow Q)\equiv(\neg P\vee Q)
      - scope ref: scope:symbolic-logic
  - scopes:
    - Item:
      - id: scope:symbolic-logic
      - kind: guidedConcept
      - domain condition: Every proposition is assigned exactly true or false. The implication is truth-functional and does not assert temporal or causal dependence. Entailment requires the conclusion to hold under every valuation satisfying the premises.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: Name what the atomic propositions assert.
  - status: author-derived guided explanation; review pending
  - conditions: Every proposition is assigned exactly true or false. The implication is truth-functional and does not assert temporal or causal dependence. Entailment requires the conclusion to hold under every valuation satisfying the premises.
  - derivation: P=\mathrm{true},\quad Q=\mathrm{false}
- Item:
  - claim: Use the specified classical implication rule.
  - status: author-derived guided explanation; review pending
  - conditions: Every proposition is assigned exactly true or false. The implication is truth-functional and does not assert temporal or causal dependence. Entailment requires the conclusion to hold under every valuation satisfying the premises.
  - derivation: \neg P\vee Q=\mathrm{false}
- Item:
  - claim: Seek a valuation with true premises but a false conclusion.
  - status: author-derived guided explanation; review pending
  - conditions: Every proposition is assigned exactly true or false. The implication is truth-functional and does not assert temporal or causal dependence. Entailment requires the conclusion to hold under every valuation satisfying the premises.
  - derivation: P,\ P\Rightarrow Q\ \models Q

## Examples

- Item:
  - id: math:example:symbolic-logic:case-1
  - title: Refute an implication
  - role: original_guided_example
  - question: Refute an implication
  - setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
  - assumptions:
    - Use exactly the stated case givens: P is true and Q is false.
  - inputs:
    - description: P is true and Q is false.
  - steps:
    - Item:
      - index: 1
      - expression: Not P is false
      - reason: Negate the declared premise value.
    - Item:
      - index: 2
      - expression: False OR false is false
      - reason: Evaluate not P or Q.
  - result:
    - conclusion: P implies Q is false in this valuation.
  - interpretation: One counterexample refutes the claim that this implication holds for every parcel.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: P implies Q is false in this valuation.
  - limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every proposition is assigned exactly true or false.
    - The implication is truth-functional and does not assert temporal or causal dependence.
    - Entailment requires the conclusion to hold under every valuation satisfying the premises.
- Item:
  - id: math:example:symbolic-logic:case-2
  - title: A false premise
  - role: original_guided_example
  - question: A false premise
  - setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
  - assumptions:
    - Use exactly the stated case givens: P is false and Q is false.
  - inputs:
    - description: P is false and Q is false.
  - steps:
    - Item:
      - index: 1
      - expression: Not P is true
      - reason: Apply classical negation.
    - Item:
      - index: 2
      - expression: True OR false is true
      - reason: Evaluate the material implication.
  - result:
    - conclusion: P implies Q is true in this valuation.
  - interpretation: A true material implication need not assert an actual causal connection.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: P implies Q is true in this valuation.
  - limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every proposition is assigned exactly true or false.
    - The implication is truth-functional and does not assert temporal or causal dependence.
    - Entailment requires the conclusion to hold under every valuation satisfying the premises.
- Item:
  - id: math:example:symbolic-logic:case-3
  - title: AND differs from OR
  - role: original_guided_example
  - question: AND differs from OR
  - setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
  - assumptions:
    - Use exactly the stated case givens: P is true and Q is false.
  - inputs:
    - description: P is true and Q is false.
  - steps:
    - Item:
      - index: 1
      - expression: P AND Q is false
      - reason: Conjunction requires both values true.
    - Item:
      - index: 2
      - expression: P OR Q is true
      - reason: Inclusive disjunction requires at least one true.
  - result:
    - conclusion: The connectives give different results.
  - interpretation: Symbols name distinct rules, not interchangeable ways to join words.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The connectives give different results.
  - limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every proposition is assigned exactly true or false.
    - The implication is truth-functional and does not assert temporal or causal dependence.
    - Entailment requires the conclusion to hold under every valuation satisfying the premises.
- Item:
  - id: math:example:symbolic-logic:case-4
  - title: A valid inference
  - role: original_guided_example
  - question: A valid inference
  - setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
  - assumptions:
    - Use exactly the stated case givens: Assume P true and P implies Q true.
  - inputs:
    - description: Assume P true and P implies Q true.
  - steps:
    - Item:
      - index: 1
      - expression: With P true, not P is false
      - reason: Use the premise rather than an unstated alternative.
    - Item:
      - index: 2
      - expression: For not P OR Q to be true, Q must be true
      - reason: The implication premise forces the remaining disjunct.
  - result:
    - conclusion: Q follows under these classical rules.
  - interpretation: This is the stated modus-ponens inference.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Q follows under these classical rules.
  - limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every proposition is assigned exactly true or false.
    - The implication is truth-functional and does not assert temporal or causal dependence.
    - Entailment requires the conclusion to hold under every valuation satisfying the premises.
- Item:
  - id: math:example:symbolic-logic:case-5
  - title: An invalid converse inference
  - role: original_guided_example
  - question: An invalid converse inference
  - setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
  - assumptions:
    - Use exactly the stated case givens: Assume P implies Q true and Q true; ask whether P must be true.
  - inputs:
    - description: Assume P implies Q true and Q true; ask whether P must be true.
  - steps:
    - Item:
      - index: 1
      - expression: Choose P=false,Q=true
      - reason: This valuation satisfies both given premises.
    - Item:
      - index: 2
      - expression: P remains false
      - reason: The proposed conclusion fails despite true premises.
  - result:
    - conclusion: The converse inference is invalid.
  - interpretation: An explicit countervaluation is stronger than an intuition that the argument sounds plausible.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The converse inference is invalid.
  - limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every proposition is assigned exactly true or false.
    - The implication is truth-functional and does not assert temporal or causal dependence.
    - Entailment requires the conclusion to hold under every valuation satisfying the premises.

## Glossary

- Item:
  - id: local-symbolic-logic-preparation-valuation
  - title: Valuation
  - definition: An assignment of truth values to atomic propositions.
  - example: P=false and Q=true is one valuation.
  - symbols:
    []
- Item:
  - id: local-symbolic-logic-preparation-material-implication
  - title: Material implication
  - definition: The classical connective false only for a true premise and false conclusion.
  - example: A false premise makes this truth-functional conditional true.
  - symbols:
    []
- Item:
  - id: local-symbolic-logic-preparation-countervaluation
  - title: Countervaluation
  - definition: A truth assignment demonstrating failure of a claimed validity or entailment.
  - example: P=false,Q=true refutes affirming the consequent.
  - symbols:
    []
- Item:
  - id: local-symbolic-logic-preparation-modus-ponens
  - title: Modus ponens
  - definition: The inference from P and P implies Q to Q.
  - example: A true sealed premise plus its true implication supports the inspection flag.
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
  - target: math:concept:proof
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:symbolic-logic
- renderer id: symbolic-logic-visual-model
- renderer version: 1
- model id: symbolic-logic-visual-model
- model revision: 1
- expression id: ast:symbolic-logic:expression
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
      - case-1: Refute an implication
      - case-2: A false premise
      - case-3: AND differs from OR
      - case-4: A valid inference
      - case-5: An invalid converse inference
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
  - The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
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
  - prompt: Which truth assignments support an argument, and which refute it?
  - answer: Symbolic logic makes a statement’s form and inference rules explicit. In classical two-valued propositional logic, material implication is false exactly when its premise is true and its conclusion false. Its truth table is not a claim that one event causes another.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Refute an implication
  - mapping: One counterexample refutes the claim that this implication holds for every parcel.
  - limitations: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - evidence kind: constructed_example
  - example ref: math:example:symbolic-logic:case-1
- Item:
  - context: A false premise
  - mapping: A true material implication need not assert an actual causal connection.
  - limitations: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
  - evidence kind: constructed_example
  - example ref: math:example:symbolic-logic:case-2

## Source Refs

- source:local-completion:symbolic-logic

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:symbolic-logic. [Original offline authoring: Symbolic logic](). Locator: content/planning/local-systems-preparation-completion.json · symbolic-logic. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
