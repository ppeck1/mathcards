---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:categorical-concepts:case-2", "id": "math:example:categorical-concepts:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:categorical-concepts", "example_id": "math:example:categorical-concepts:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0df2de2544be3f596fbfb85db5e8091710580f02ae429f260661c332d418d6cc"}, "purpose": "What is shared by functions, ordered comparisons, and composable actions?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0df2de2544be3f596fbfb85db5e8091710580f02ae429f260661c332d418d6cc", "status": "draft", "title": "Use the correct identity", "topics": ["mathematics", "algebra", "categorical concepts"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Use the correct identity

Parent card: math:concept:categorical-concepts; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:categorical-concepts; revision 0.1.0-draft. Setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels. Expression: $f:A\to B,\quad g:B\to C\implies g\circ f:A\to C$. Conditions required for a defined value (a case may test their violation): An arrow has a specified source and target. Composition requires the first arrow’s target to equal the second arrow’s source. Composition is associative and identities act on the appropriate sides. The category is named for each example; not every arrow is a set function. Scope: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.

Case unit math:example:categorical-concepts:case-2. Setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels. Inputs: {"description": "For f:{1,2}->{a,b} with f(1)=a and f(2)=b."}. Result: {"conclusion": "\\mathrm{id}_{\\{a,b\\}}\\circ f=f=f\\circ\\mathrm{id}_{\\{1,2\\}}"}. Limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.

## Complete worked case

- id: math:example:categorical-concepts:case-2
- title: Use the correct identity
- role: original_guided_example
- question: Use the correct identity
- setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
- assumptions:
  - Use exactly the stated case givens: For f:{1,2}->{a,b} with f(1)=a and f(2)=b.
- inputs:
  - description: For f:{1,2}->{a,b} with f(1)=a and f(2)=b.
- steps:
  - Item:
    - index: 1
    - expression: (\mathrm{id}_{\{a,b\}}\circ f)(1)=a,\quad(f\circ\mathrm{id}_{\{1,2\}})(2)=b
    - reason: Apply each identity on its own object.
  - Item:
    - index: 2
    - expression: \mathrm{id}_{\{a,b\}}\circ f=f=f\circ\mathrm{id}_{\{1,2\}}
    - reason: Source and target identities have different types even when they play the same role.
- result:
  - conclusion: \mathrm{id}_{\{a,b\}}\circ f=f=f\circ\mathrm{id}_{\{1,2\}}
- interpretation: Source and target identities have different types even when they play the same role.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \mathrm{id}_{\{a,b\}}\circ f=f=f\circ\mathrm{id}_{\{1,2\}}
- limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - An arrow has a specified source and target.
  - Composition requires the first arrow’s target to equal the second arrow’s source.
  - Composition is associative and identities act on the appropriate sides.
  - The category is named for each example; not every arrow is a set function.

## Written exploration recipe

- component id: component:categorical-concepts
- renderer id: categorical-concepts-visual-model
- renderer version: 1
- model id: categorical-concepts-visual-model
- model revision: 1
- expression id: ast:categorical-concepts:expression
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
      - case-1: Compose two functions
      - case-2: Use the correct identity
      - case-3: An ordered-set category
      - case-4: A one-object category
      - case-5: An invertible arrow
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
  - These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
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

- Source ID: source:local-completion:categorical-concepts. [Original offline authoring: Categorical concepts](). Locator: content/planning/local-math-completion.json · categorical-concepts. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
