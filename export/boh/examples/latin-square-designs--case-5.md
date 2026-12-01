---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:latin-square-designs:case-5", "id": "math:example:latin-square-designs:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:latin-square-designs", "example_id": "math:example:latin-square-designs:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b02c7e130ec87336a70985512aedfccf3e72b84122e7150c49b42bd5769ed91a"}, "purpose": "How can two nuisance directions be blocked at once?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b02c7e130ec87336a70985512aedfccf3e72b84122e7150c49b42bd5769ed91a", "status": "draft", "title": "Relabel a valid square", "topics": ["mathematics", "experimental-design", "latin square designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Relabel a valid square

Parent card: math:concept:latin-square-designs; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:latin-square-designs; revision 0.1.0-draft. Setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label. Expression: $N=n^2,\qquad \text{each treatment occurs once per row and column}$. Conditions required for a defined value (a case may test their violation): One observation occupies each row-column cell, and n treatments are used. The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions. Appropriate randomization and independent errors are separate requirements. Scope: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.

Case unit math:example:latin-square-designs:case-5. Setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label. Inputs: {"description": "Start from rows (1,2,3), (2,3,1), (3,1,2); consistently relabel treatments 1→A, 2→C, 3→B."}. Result: {"conclusion": "The relabeled square preserves the Latin incidence property."}. Limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.

## Complete worked case

- id: math:example:latin-square-designs:case-5
- title: Relabel a valid square
- role: original_guided_example
- question: Relabel a valid square
- setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
- assumptions:
  - Use exactly the stated case givens: Start from rows (1,2,3), (2,3,1), (3,1,2); consistently relabel treatments 1→A, 2→C, 3→B.
- inputs:
  - description: Start from rows (1,2,3), (2,3,1), (3,1,2); consistently relabel treatments 1→A, 2→C, 3→B.
- steps:
  - Item:
    - index: 1
    - expression: (1,2,3)\mapsto(A,C,B)
    - reason: Apply the same one-to-one label mapping everywhere.
  - Item:
    - index: 2
    - expression: \text{new rows }(A,C,B),(C,B,A),(B,A,C)
    - reason: Check that every row and column still contains A, B and C once.
- result:
  - conclusion: The relabeled square preserves the Latin incidence property.
- interpretation: A permitted relabeling can be part of a declared randomization scheme, but an arbitrary displayed relabeling is not proof that random assignment occurred.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The relabeled square preserves the Latin incidence property.
- limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One observation occupies each row-column cell, and n treatments are used.
  - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
  - Appropriate randomization and independent errors are separate requirements.

## Written exploration recipe

- component id: component:latin-square-designs
- renderer id: latin-square-designs-visual-model
- renderer version: 1
- model id: latin-square-designs-visual-model
- model revision: 1
- expression id: ast:latin-square-designs:expression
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
      - case-1: 2 × 2 treatment layout
      - case-2: 3 × 3 treatment layout
      - case-3: 4 × 4 treatment layout
      - case-4: Spot a failed column condition
      - case-5: Relabel a valid square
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
  - An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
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

- Source ID: source:local-completion:latin-square-designs. [Original offline authoring: Latin-square designs](). Locator: content/planning/local-physical-completion.json · latin-square-designs. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
