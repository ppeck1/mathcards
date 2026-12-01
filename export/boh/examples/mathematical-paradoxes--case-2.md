---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:mathematical-paradoxes:case-2", "id": "math:example:mathematical-paradoxes:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mathematical-paradoxes", "example_id": "math:example:mathematical-paradoxes:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8ecf4579e6c31231163b6bee7a5c27bd80314cc82dd062115c429cd50cf8afb2"}, "purpose": "When does a surprising conclusion expose an assumption rather than a contradiction in mathematics?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8ecf4579e6c31231163b6bee7a5c27bd80314cc82dd062115c429cd50cf8afb2", "status": "draft", "title": "A self-excluding barber", "topics": ["mathematics", "logic", "mathematical paradoxes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A self-excluding barber

Parent card: math:concept:mathematical-paradoxes; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:mathematical-paradoxes; revision 0.1.0-draft. Setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions. Expression: $R\in R\iff R\notin R\quad\text{under unrestricted self-membership comprehension}$. Conditions required for a defined value (a case may test their violation): The self-membership contradiction assumes an unrestricted set-comprehension rule. Statements about infinite sets must not reuse finite counting rules without checking them. A finite illustration does not settle every semantic paradox. Scope: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.

Case unit math:example:mathematical-paradoxes:case-2. Setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions. Inputs: {"description": "A barber shaves exactly those people in the town who do not shave themselves, and is in that town."}. Result: {"conclusion": "\\text{no barber satisfies all these premises}"}. Limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.

## Complete worked case

- id: math:example:mathematical-paradoxes:case-2
- title: A self-excluding barber
- role: original_guided_example
- question: A self-excluding barber
- setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
- assumptions:
  - Use exactly the stated case givens: A barber shaves exactly those people in the town who do not shave themselves, and is in that town.
- inputs:
  - description: A barber shaves exactly those people in the town who do not shave themselves, and is in that town.
- steps:
  - Item:
    - index: 1
    - expression: B\text{ shaves }B\iff B\text{ does not shave }B
    - reason: Test whether the barber is in the specified shaved group.
  - Item:
    - index: 2
    - expression: \text{no barber satisfies all these premises}
    - reason: The story describes an impossible specification.
- result:
  - conclusion: \text{no barber satisfies all these premises}
- interpretation: The story describes an impossible specification.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{no barber satisfies all these premises}
- limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The self-membership contradiction assumes an unrestricted set-comprehension rule.
  - Statements about infinite sets must not reuse finite counting rules without checking them.
  - A finite illustration does not settle every semantic paradox.

## Written exploration recipe

- component id: component:mathematical-paradoxes
- renderer id: mathematical-paradoxes-visual-model
- renderer version: 1
- model id: mathematical-paradoxes-visual-model
- model revision: 1
- expression id: ast:mathematical-paradoxes:expression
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
      - case-1: Self-membership
      - case-2: A self-excluding barber
      - case-3: One more guest
      - case-4: An infinite decimal
      - case-5: A hidden forbidden cancellation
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
  - These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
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

- Source ID: source:local-completion:mathematical-paradoxes. [Original offline authoring: Mathematical paradoxes](). Locator: content/planning/local-math-completion.json · mathematical-paradoxes. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
