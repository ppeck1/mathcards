---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:real-numbers:case-5", "id": "math:example:real-numbers:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:real-numbers", "example_id": "math:example:real-numbers:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "42a868636ec18c341e1888051489e1060ce4b9530efcfbbc03d3713bc58ae7a6"}, "purpose": "How do fractions and irrational lengths share one number line?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "42a868636ec18c341e1888051489e1060ce4b9530efcfbbc03d3713bc58ae7a6", "status": "draft", "title": "A negative square root is not required", "topics": ["mathematics", "number-theory", "real numbers"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A negative square root is not required

Parent card: math:concept:real-numbers; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:real-numbers; revision 0.1.0-draft. Setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it. Expression: $1.41^2<2<1.42^2\implies1.41<\sqrt2<1.42$. Conditions required for a defined value (a case may test their violation): An order comparison is on the real line. A nonempty bounded-above real set has a real least upper bound. Finite approximations are not proofs of rationality. Scope: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.

Case unit math:example:real-numbers:case-5. Setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it. Inputs: {"description": "Solve x squared = -1 over the reals."}. Result: {"conclusion": "\\{x\\in\\mathbb R:x^2=-1\\}=\\varnothing"}. Limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.

## Complete worked case

- id: math:example:real-numbers:case-5
- title: A negative square root is not required
- role: original_guided_example
- question: A negative square root is not required
- setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
- assumptions:
  - Use exactly the stated case givens: Solve x squared = -1 over the reals.
- inputs:
  - description: Solve x squared = -1 over the reals.
- steps:
  - Item:
    - index: 1
    - expression: x^2\ge0>-1
    - reason: Use nonnegativity of real squares.
  - Item:
    - index: 2
    - expression: \{x\in\mathbb R:x^2=-1\}=\varnothing
    - reason: The real line is not the domain for this equation to have a solution.
- result:
  - conclusion: \{x\in\mathbb R:x^2=-1\}=\varnothing
- interpretation: The real line is not the domain for this equation to have a solution.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \{x\in\mathbb R:x^2=-1\}=\varnothing
- limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - An order comparison is on the real line.
  - A nonempty bounded-above real set has a real least upper bound.
  - Finite approximations are not proofs of rationality.

## Written exploration recipe

- component id: component:real-numbers
- renderer id: real-numbers-visual-model
- renderer version: 1
- model id: real-numbers-visual-model
- model revision: 1
- expression id: ast:real-numbers:expression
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
      - case-1: A rational real
      - case-2: An irrational diagonal
      - case-3: A rational bracket
      - case-4: A least upper bound
      - case-5: A negative square root is not required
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
  - The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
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

- Source ID: source:local-completion:real-numbers. [Original offline authoring: Real numbers](). Locator: content/planning/local-math-completion.json · real-numbers. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
