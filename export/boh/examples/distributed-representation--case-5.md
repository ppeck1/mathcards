---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:distributed-representation:case-5", "id": "math:example:distributed-representation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:distributed-representation", "example_id": "math:example:distributed-representation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "4e217b4649abc23a747c81828ad652f2aaf2677b42673a95676da0015ad430db"}, "purpose": "How can a pattern represent a feature without one exclusive unit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "4e217b4649abc23a747c81828ad652f2aaf2677b42673a95676da0015ad430db", "status": "draft", "title": "Permute the code consistently", "topics": ["mathematics", "computational-neuroscience", "distributed representation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Permute the code consistently

Parent card: math:concept:distributed-representation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:distributed-representation; revision 0.1.0-draft. Setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie. Expression: $\mathrm{score}(q,v)=q^{\mathsf T}v$. Conditions required for a defined value (a case may test their violation): The examples use explicitly defined binary features. Dot-product overlap is the chosen score; vectors are not automatically normalized. Ties remain unresolved unless additional evidence or a tie rule is supplied. Scope: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.

Case unit math:example:distributed-representation:case-5. Setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie. Inputs: {"description": "Use A = (1, 1, 0) and q = (0, 1, 0). Read both vectors in coordinate order (2, 3, 1) instead of (1, 2, 3)."}. Result: {"conclusion": "The overlap is preserved."}. Limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.

## Complete worked case

- id: math:example:distributed-representation:case-5
- title: Permute the code consistently
- role: original_guided_example
- question: Permute the code consistently
- setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
- assumptions:
  - Use exactly the stated case givens: Use A = (1, 1, 0) and q = (0, 1, 0). Read both vectors in coordinate order (2, 3, 1) instead of (1, 2, 3).
- inputs:
  - description: Use A = (1, 1, 0) and q = (0, 1, 0). Read both vectors in coordinate order (2, 3, 1) instead of (1, 2, 3).
- steps:
  - Item:
    - index: 1
    - expression: A becomes (1,0,1); q=(0,1,0) becomes (1,0,0)
    - reason: Apply the same relabeling to object and cue.
  - Item:
    - index: 2
    - expression: Old q·A=1; new q·A=1
    - reason: Corresponding products still sum to the same value.
- result:
  - conclusion: The overlap is preserved.
- interpretation: A code’s coordinate labels are conventions; consistent transformations can preserve relationships.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The overlap is preserved.
- limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The examples use explicitly defined binary features.
  - Dot-product overlap is the chosen score; vectors are not automatically normalized.
  - Ties remain unresolved unless additional evidence or a tie rule is supplied.

## Written exploration recipe

- component id: component:distributed-representation
- renderer id: distributed-representation-visual-model
- renderer version: 1
- model id: distributed-representation-visual-model
- model revision: 1
- expression id: ast:distributed-representation:expression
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
      - case-1: A distinctive feature
      - case-2: A shared feature
      - case-3: No observed features
      - case-4: Combined features
      - case-5: Permute the code consistently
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
  - A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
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

- Source ID: source:local-completion:distributed-representation. [Original offline authoring: Distributed representation](). Locator: content/planning/local-systems-completion.json · distributed-representation. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
