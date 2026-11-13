---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:space-filling-curves:case-5", "id": "math:example:space-filling-curves:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:space-filling-curves", "example_id": "math:example:space-filling-curves:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8c67c8b4801839c1a79e47acca1fd1bd5e73dcc0c0219507e023feae625e0960"}, "purpose": "How can successively finer paths lead to a curve covering a square?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8c67c8b4801839c1a79e47acca1fd1bd5e73dcc0c0219507e023feae625e0960", "status": "draft", "title": "A sixteen-by-sixteen grid", "topics": ["mathematics", "geometry", "space filling curves"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A sixteen-by-sixteen grid

Parent card: math:concept:space-filling-curves; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:space-filling-curves; revision 0.1.0-draft. Setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve. Expression: $2^n\times2^n\text{ cells},\quad N_n=4^n,\quad L_n=(4^n-1)2^{-n}$. Conditions required for a defined value (a case may test their violation): The unit square is subdivided into equal square cells. The Hilbert ordering visits each cell once with successive centers sharing a cell edge. The displayed path length counts center-to-center links only. Onto-ness and continuity of the limiting construction require proofs beyond counting cells. Scope: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.

Case unit math:example:space-filling-curves:case-5. Setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve. Inputs: {"description": "Level n = 4 uses cell width 1/16."}. Result: {"conclusion": "L_4=255/16"}. Limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.

## Complete worked case

- id: math:example:space-filling-curves:case-5
- title: A sixteen-by-sixteen grid
- role: original_guided_example
- question: A sixteen-by-sixteen grid
- setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
- assumptions:
  - Use exactly the stated case givens: Level n = 4 uses cell width 1/16.
- inputs:
  - description: Level n = 4 uses cell width 1/16.
- steps:
  - Item:
    - index: 1
    - expression: N_4=256,\quad\text{links}=255
    - reason: Keep cell visitation distinct from point coverage.
  - Item:
    - index: 2
    - expression: L_4=255/16
    - reason: Grid coverage means every cell is visited, not that the finite path contains every point.
- result:
  - conclusion: L_4=255/16
- interpretation: Grid coverage means every cell is visited, not that the finite path contains every point.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: L_4=255/16
- limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The unit square is subdivided into equal square cells.
  - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
  - The displayed path length counts center-to-center links only.
  - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.

## Written exploration recipe

- component id: component:space-filling-curves
- renderer id: space-filling-curves-visual-model
- renderer version: 1
- model id: space-filling-curves-visual-model
- model revision: 1
- expression id: ast:space-filling-curves:expression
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
      - case-1: A single cell
      - case-2: A two-by-two grid
      - case-3: A four-by-four grid
      - case-4: An eight-by-eight grid
      - case-5: A sixteen-by-sixteen grid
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
  - The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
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

- Source ID: source:local-completion:space-filling-curves. [Original offline authoring: Space-filling curves](). Locator: content/planning/local-math-completion.json · space-filling-curves. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
