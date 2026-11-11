---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:algebraic-symbolism:case-4", "id": "math:example:algebraic-symbolism:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:algebraic-symbolism", "example_id": "math:example:algebraic-symbolism:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "781b464aea5a14873b38e1e5b07ccc5ea5cff6d29499bbc49b2ff8a0ead7153f"}, "purpose": "Which symbolic rewrites preserve the same values and solutions?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "781b464aea5a14873b38e1e5b07ccc5ea5cff6d29499bbc49b2ff8a0ead7153f", "status": "draft", "title": "Retain an excluded input", "topics": ["mathematics", "algebra", "algebraic symbolism"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Retain an excluded input

Parent card: math:concept:algebraic-symbolism; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:algebraic-symbolism; revision 0.1.0-draft. Setting: A craft supplier writes a price rule once for any order size. Rewriting the rule can expose the setup cost, but every rewrite must retain its allowed inputs. Expression: $3(x+2)=3x+6$. Conditions required for a defined value (a case may test their violation): All quantities are real unless stated otherwise. Every denominator must remain nonzero. A one-direction implication is not automatically a reversible equation transformation. Scope: These real-number rewrites do not authorize canceling zero or ignoring domains in a symbolic computation.

Case unit math:example:algebraic-symbolism:case-4. Setting: A craft supplier writes a price rule once for any order size. Rewriting the rule can expose the setup cost, but every rewrite must retain its allowed inputs. Inputs: {"description": "Simplify (x squared - 1)/(x - 1)."}. Result: {"conclusion": "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1)"}. Limits: These real-number rewrites do not authorize canceling zero or ignoring domains in a symbolic computation.

## Complete worked case

- id: math:example:algebraic-symbolism:case-4
- title: Retain an excluded input
- role: original_guided_example
- question: Retain an excluded input
- setting: A craft supplier writes a price rule once for any order size. Rewriting the rule can expose the setup cost, but every rewrite must retain its allowed inputs.
- assumptions:
  - Use exactly the stated case givens: Simplify (x squared - 1)/(x - 1).
- inputs:
  - description: Simplify (x squared - 1)/(x - 1).
- steps:
  - Item:
    - index: 1
    - expression: \frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}
    - reason: Cancel only a nonzero factor.
  - Item:
    - index: 2
    - expression: \frac{x^2-1}{x-1}=x+1\quad(x\ne1)
    - reason: The simplified formula does not restore the undefined original input one.
- result:
  - conclusion: \frac{x^2-1}{x-1}=x+1\quad(x\ne1)
- interpretation: The simplified formula does not restore the undefined original input one.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \frac{x^2-1}{x-1}=x+1\quad(x\ne1)
- limits: These real-number rewrites do not authorize canceling zero or ignoring domains in a symbolic computation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All quantities are real unless stated otherwise.
  - Every denominator must remain nonzero.
  - A one-direction implication is not automatically a reversible equation transformation.

## Written exploration recipe

- component id: component:algebraic-symbolism
- renderer id: algebraic-symbolism-visual-model
- renderer version: 1
- model id: algebraic-symbolism-visual-model
- model revision: 1
- expression id: ast:algebraic-symbolism:expression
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
      - case-1: Distribute a price
      - case-2: Expose two factors
      - case-3: Isolate one name
      - case-4: Retain an excluded input
      - case-5: A nonreversible step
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
  - These real-number rewrites do not authorize canceling zero or ignoring domains in a symbolic computation.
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

- Source ID: source:local-completion:algebraic-symbolism. [Original offline authoring: Algebraic symbolism](). Locator: content/planning/local-math-completion.json · algebraic-symbolism. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
