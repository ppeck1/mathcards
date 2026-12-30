---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:hopfield-networks:case-3", "id": "math:example:hopfield-networks:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:hopfield-networks", "example_id": "math:example:hopfield-networks:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d7c0aec1b87fd56597dd0df06cc09444b555612331cb93402089f474fa3d389c"}, "purpose": "Why can one-at-a-time updates settle a small network?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d7c0aec1b87fd56597dd0df06cc09444b555612331cb93402089f474fa3d389c", "status": "draft", "title": "Observe a simultaneous cycle", "topics": ["mathematics", "computation", "hopfield networks"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Observe a simultaneous cycle

Parent card: math:concept:hopfield-networks; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:hopfield-networks; revision 0.1.0-draft. Setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern. Expression: $E(\mathbf s)=-\frac12\sum_{i,j}w_{ij}s_i s_j,\qquad s_i\in\{-1,1\}$. Conditions required for a defined value (a case may test their violation): Weights are symmetric; diagonal weights are zero; thresholds are zero here. Update one unit at a time to the sign of its local weighted sum. At a zero local field, retain the current state. Scope: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.

Case unit math:example:hopfield-networks:case-3. Setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern. Inputs: {"description": "Two units have w12 = w21 = 1 and start in state (1, −1). Update both units at once."}. Result: {"conclusion": "A two-state cycle."}. Limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.

## Complete worked case

- id: math:example:hopfield-networks:case-3
- title: Observe a simultaneous cycle
- role: original_guided_example
- question: Observe a simultaneous cycle
- setting: Two workshop indicators can agree or disagree. Compare a case where one indicator updates first with the case where both respond to the same starting pattern.
- assumptions:
  - Use exactly the stated case givens: Two units have w12 = w21 = 1 and start in state (1, −1). Update both units at once.
- inputs:
  - description: Two units have w12 = w21 = 1 and start in state (1, −1). Update both units at once.
- steps:
  - Item:
    - index: 1
    - expression: (1,−1)→(−1,1)
    - reason: Both units copy the old opposing sign.
  - Item:
    - index: 2
    - expression: (−1,1)→(1,−1)
    - reason: The next simultaneous step restores the first state.
- result:
  - conclusion: A two-state cycle.
- interpretation: The asynchronous settling argument does not apply to simultaneous updates.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: A two-state cycle.
- limits: Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Weights are symmetric; diagonal weights are zero; thresholds are zero here.
  - Update one unit at a time to the sign of its local weighted sum.
  - At a zero local field, retain the current state.

## Written exploration recipe

- component id: component:hopfield-networks
- renderer id: hopfield-networks-visual-model
- renderer version: 1
- model id: hopfield-networks-visual-model
- model revision: 1
- expression id: ast:hopfield-networks:expression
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
      - case-1: Repair a disagreement
      - case-2: Keep an aligned pattern
      - case-3: Observe a simultaneous cycle
      - case-4: Reverse the preference
      - case-5: Handle a tie explicitly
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
  - Energy descent does not guarantee retrieval of a chosen target or a unique minimum. These binary toy units do not reproduce membrane dynamics or establish biological implementation.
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

- Source ID: source:local-completion:hopfield-networks. [Original offline authoring: Hopfield networks](). Locator: content/planning/local-systems-completion.json · hopfield-networks. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
