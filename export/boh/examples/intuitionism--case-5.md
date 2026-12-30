---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:intuitionism:case-5", "id": "math:example:intuitionism:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:intuitionism", "example_id": "math:example:intuitionism:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0c8c7f95c57a828225d462cbb8e0a010bd4521c15577439dfd5c1df87b4d1a4c"}, "purpose": "What changes when a proof must supply the evidence it claims exists?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0c8c7f95c57a828225d462cbb8e0a010bd4521c15577439dfd5c1df87b4d1a4c", "status": "draft", "title": "Double negation need not give a present proof", "topics": ["mathematics", "logic", "intuitionism"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Double negation need not give a present proof

Parent card: math:concept:intuitionism; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:intuitionism; revision 0.1.0-draft. Setting: A learner must give evidence for each claim. Compare an explicit witness with a case where more information may become available later. Expression: $\exists n\in\mathbb Z\ (n^2=4)\quad\text{with witness }n=2$. Conditions required for a defined value (a case may test their violation): Use intuitionistic deduction rather than silently invoking excluded middle. A witness must belong to the stated domain. The two-world information example uses persistent truth: a proposition proved now remains proved later. Scope: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.

Case unit math:example:intuitionism:case-5. Setting: A learner must give evidence for each claim. Compare an explicit witness with a case where more information may become available later. Inputs: {"description": "World w0 has no evidence of P. Its only later world, w1, establishes P. Test double negation at w0."}. Result: {"conclusion": "w_0\\Vdash\\neg\\neg P,\\quad w_0\\not\\Vdash P"}. Limits: The information diagram illustrates propositional intuitionistic semantics, not a proof that mathematical truth depends on a person’s psychology or that classical arithmetic calculations cease to work.

## Complete worked case

- id: math:example:intuitionism:case-5
- title: Double negation need not give a present proof
- role: original_guided_example
- question: Double negation need not give a present proof
- setting: A learner must give evidence for each claim. Compare an explicit witness with a case where more information may become available later.
- assumptions:
  - Use exactly the stated case givens: World w0 has no evidence of P. Its only later world, w1, establishes P. Test double negation at w0.
- inputs:
  - description: World w0 has no evidence of P. Its only later world, w1, establishes P. Test double negation at w0.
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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:intuitionism. [Original offline authoring: Intuitionism](). Locator: content/planning/local-math-completion.json · intuitionism. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
