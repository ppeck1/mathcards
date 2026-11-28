---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:incompleteness:case-4", "id": "math:example:incompleteness:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:incompleteness", "example_id": "math:example:incompleteness:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ff8e9aeec23841a825c7e42f610d0776dc7d91d90e7994928cb41a91e58fbb3a"}, "purpose": "What can an axiomatic theory fail to decide even when its rules are precise?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ff8e9aeec23841a825c7e42f610d0776dc7d91d90e7994928cb41a91e58fbb3a", "status": "draft", "title": "A finite settled rulebook", "topics": ["mathematics", "logic", "incompleteness"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A finite settled rulebook

Parent card: math:concept:incompleteness; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:incompleteness; revision 0.1.0-draft. Setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses. Expression: $T\nvdash\varphi\quad\text{and}\quad T\nvdash\neg\varphi$. Conditions required for a defined value (a case may test their violation): The stated theorem requires consistency and effective axiomatization. The arithmetic-strength condition is essential. Independence is relative to a specified theory. Finite propositional examples illustrate terms only and are not instances proving arithmetic incompleteness. Scope: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.

Case unit math:example:incompleteness:case-4. Setting: A learner compares a small rulebook with several possible models. They separate a statement missing from the rules from a contradiction in the rules, then check why finite rulebooks do not automatically meet the arithmetic theorem’s hypotheses. Inputs: {"description": "Premises are P and not Q; consider only formulas built from P,Q and Boolean connectives."}. Result: {"conclusion": "\\text{every such formula has a fixed truth value}"}. Limits: The card states a precise first-incompleteness result but supplies no arithmetization or diagonal proof. It makes no claim that all true statements are unknowable or that every formal system is incomplete.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:incompleteness. [Original offline authoring: Incompleteness](). Locator: content/planning/local-math-completion.json · incompleteness. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
