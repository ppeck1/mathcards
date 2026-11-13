---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:ideals-and-filters:case-5", "id": "math:example:ideals-and-filters:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:ideals-and-filters", "example_id": "math:example:ideals-and-filters:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "eca934c2867a0c4caa7183ef2f9b0f668f5db5a92fa912c8f5d28e80a62ee12d"}, "purpose": "Which selections are closed downward and which are closed upward?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "eca934c2867a0c4caa7183ef2f9b0f668f5db5a92fa912c8f5d28e80a62ee12d", "status": "draft", "title": "Downward closure is not enough", "topics": ["mathematics", "order-theory", "ideals and filters"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Downward closure is not enough

Parent card: math:concept:ideals-and-filters; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:ideals-and-filters; revision 0.1.0-draft. Setting: A permissions manager records everything no stronger than a chosen permission as an ideal, and everything at least as strong as it as a filter. Combining two choices must respect the correct closure rule. Expression: $\downarrow a=\{x:x\le a\},\qquad\uparrow a=\{x:a\le x\}$. Conditions required for a defined value (a case may test their violation): All candidates are nonempty. An ideal is downward closed and join closed. A filter is upward closed and meet closed. Proper means different from the whole lattice. Scope: The card uses order-theoretic ideals and filters, not a claim that ring ideals or probabilistic filters have identical definitions.

Case unit math:example:ideals-and-filters:case-5. Setting: A permissions manager records everything no stronger than a chosen permission as an ideal, and everything at least as strong as it as a filter. Combining two choices must respect the correct closure rule. Inputs: {"description": "Candidate I = {empty,{r},{s}} in the power set of {r,s}."}. Result: {"conclusion": "\\{r,s\\}\\notin I"}. Limits: The card uses order-theoretic ideals and filters, not a claim that ring ideals or probabilistic filters have identical definitions.

## Complete worked case

- id: math:example:ideals-and-filters:case-5
- title: Downward closure is not enough
- role: original_guided_example
- question: Downward closure is not enough
- setting: A permissions manager records everything no stronger than a chosen permission as an ideal, and everything at least as strong as it as a filter. Combining two choices must respect the correct closure rule.
- assumptions:
  - Use exactly the stated case givens: Candidate I = {empty,{r},{s}} in the power set of {r,s}.
- inputs:
  - description: Candidate I = {empty,{r},{s}} in the power set of {r,s}.
- steps:
  - Item:
    - index: 1
    - expression: \{r\}\vee\{s\}=\{r,s\}
    - reason: Check binary join closure explicitly.
  - Item:
    - index: 2
    - expression: \{r,s\}\notin I
    - reason: Although downward closed, the candidate is not an ideal because a required join is missing.
- result:
  - conclusion: \{r,s\}\notin I
- interpretation: Although downward closed, the candidate is not an ideal because a required join is missing.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \{r,s\}\notin I
- limits: The card uses order-theoretic ideals and filters, not a claim that ring ideals or probabilistic filters have identical definitions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All candidates are nonempty.
  - An ideal is downward closed and join closed.
  - A filter is upward closed and meet closed.
  - Proper means different from the whole lattice.

## Written exploration recipe

- component id: component:ideals-and-filters
- renderer id: ideals-and-filters-visual-model
- renderer version: 1
- model id: ideals-and-filters-visual-model
- model revision: 1
- expression id: ast:ideals-and-filters:expression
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
      - case-1: A chain ideal
      - case-2: A chain filter
      - case-3: A permission ideal
      - case-4: A permission filter
      - case-5: Downward closure is not enough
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
  - The card uses order-theoretic ideals and filters, not a claim that ring ideals or probabilistic filters have identical definitions.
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

- Source ID: source:local-completion:ideals-and-filters. [Original offline authoring: Ideals and filters](). Locator: content/planning/local-math-completion.json · ideals-and-filters. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
