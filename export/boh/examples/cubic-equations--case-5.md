---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:cubic-equations:case-5", "id": "math:example:cubic-equations:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:cubic-equations", "example_id": "math:example:cubic-equations:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "41cb05fd428d41e4014c2b0180fed337753353c3920ed5197ce729454251798e"}, "purpose": "How can factoring reveal the roots and repeated roots of a cubic?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "41cb05fd428d41e4014c2b0180fed337753353c3920ed5197ce729454251798e", "status": "draft", "title": "One double and one simple root", "topics": ["mathematics", "algebra", "cubic equations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One double and one simple root

Parent card: math:concept:cubic-equations; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:cubic-equations; revision 0.1.0-draft. Setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph. Expression: $x^3-x=x(x-1)(x+1)$. Conditions required for a defined value (a case may test their violation): The leading cubic coefficient is nonzero. The worked solutions list real roots unless stated otherwise. Repeated roots count multiple times only when multiplicity is requested. Scope: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.

Case unit math:example:cubic-equations:case-5. Setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph. Inputs: {"description": "Solve x cubed - 3x + 2 = 0."}. Result: {"conclusion": "x=1\\text{ twice},\\quad x=-2\\text{ once}"}. Limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.

## Complete worked case

- id: math:example:cubic-equations:case-5
- title: One double and one simple root
- role: original_guided_example
- question: One double and one simple root
- setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
- assumptions:
  - Use exactly the stated case givens: Solve x cubed - 3x + 2 = 0.
- inputs:
  - description: Solve x cubed - 3x + 2 = 0.
- steps:
  - Item:
    - index: 1
    - expression: x^3-3x+2=(x-1)^2(x+2)
    - reason: Expand the proposed factorization to check it.
  - Item:
    - index: 2
    - expression: x=1\text{ twice},\quad x=-2\text{ once}
    - reason: The factor exponents record the multiplicities.
- result:
  - conclusion: x=1\text{ twice},\quad x=-2\text{ once}
- interpretation: The factor exponents record the multiplicities.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: x=1\text{ twice},\quad x=-2\text{ once}
- limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The leading cubic coefficient is nonzero.
  - The worked solutions list real roots unless stated otherwise.
  - Repeated roots count multiple times only when multiplicity is requested.

## Written exploration recipe

- component id: component:cubic-equations
- renderer id: cubic-equations-visual-model
- renderer version: 1
- model id: cubic-equations-visual-model
- model revision: 1
- expression id: ast:cubic-equations:expression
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
      - case-1: Three distinct real zeros
      - case-2: A difference of cubes
      - case-3: A triple root
      - case-4: Only one real root
      - case-5: One double and one simple root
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
  - These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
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

- Source ID: source:local-completion:cubic-equations. [Original offline authoring: Cubic equations](). Locator: content/planning/local-math-completion.json · cubic-equations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
