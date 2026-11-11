---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:galois-theory:case-5", "id": "math:example:galois-theory:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:galois-theory", "example_id": "math:example:galois-theory:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c18d7bf5b5c504e128ed85bafdbc84945812ed3803c05c45d4addfb00bb43a28"}, "purpose": "Which root swaps preserve all the arithmetic in a field?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c18d7bf5b5c504e128ed85bafdbc84945812ed3803c05c45d4addfb00bb43a28", "status": "draft", "title": "A second quadratic field", "topics": ["mathematics", "algebra", "galois theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A second quadratic field

Parent card: math:concept:galois-theory; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:galois-theory; revision 0.1.0-draft. Setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels. Expression: $\sigma(a+b\sqrt2)=a-b\sqrt2\quad(a,b\in\mathbb Q)$. Conditions required for a defined value (a case may test their violation): The base field is the rational numbers and is fixed pointwise. The example is a finite quadratic splitting field in characteristic zero. An automorphism must preserve both addition and multiplication and be bijective. Scope: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.

Case unit math:example:galois-theory:case-5. Setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels. Inputs: {"description": "Use Q(square root of three) and z = 2 - square root of three."}. Result: {"conclusion": "(2-\\sqrt3)(2+\\sqrt3)=1"}. Limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.

## Complete worked case

- id: math:example:galois-theory:case-5
- title: A second quadratic field
- role: original_guided_example
- question: A second quadratic field
- setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
- assumptions:
  - Use exactly the stated case givens: Use Q(square root of three) and z = 2 - square root of three.
- inputs:
  - description: Use Q(square root of three) and z = 2 - square root of three.
- steps:
  - Item:
    - index: 1
    - expression: \tau(2-\sqrt3)=2+\sqrt3
    - reason: Check the arithmetic in this separately specified field.
  - Item:
    - index: 2
    - expression: (2-\sqrt3)(2+\sqrt3)=1
    - reason: The analogous conjugation preserves the quadratic relation square root of three squared = three.
- result:
  - conclusion: (2-\sqrt3)(2+\sqrt3)=1
- interpretation: The analogous conjugation preserves the quadratic relation square root of three squared = three.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: (2-\sqrt3)(2+\sqrt3)=1
- limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The base field is the rational numbers and is fixed pointwise.
  - The example is a finite quadratic splitting field in characteristic zero.
  - An automorphism must preserve both addition and multiplication and be bijective.

## Written exploration recipe

- component id: component:galois-theory
- renderer id: galois-theory-visual-model
- renderer version: 1
- model id: galois-theory-visual-model
- model revision: 1
- expression id: ast:galois-theory:expression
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
      - case-1: Conjugate one element
      - case-2: Preserve a product
      - case-3: Fix the base field
      - case-4: Reject an arbitrary image
      - case-5: A second quadratic field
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
  - The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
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

- Source ID: source:local-completion:galois-theory. [Original offline authoring: Galois theory](). Locator: content/planning/local-math-completion.json · galois-theory. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
