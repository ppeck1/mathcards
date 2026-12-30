---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:topological-representation:case-4", "id": "math:example:topological-representation:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:topological-representation", "example_id": "math:example:topological-representation:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "058a5bfd1deafb1112c491988a8457cae36d30111c42bea7d585cdd016f48e1c"}, "purpose": "How can a finite Boolean algebra be represented by open-and-closed subsets?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "058a5bfd1deafb1112c491988a8457cae36d30111c42bea7d585cdd016f48e1c", "status": "draft", "title": "A topology with fewer distinctions", "topics": ["mathematics", "algebra", "topological representation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A topology with fewer distinctions

Parent card: math:concept:topological-representation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:topological-representation; revision 0.1.0-draft. Setting: A permissions system treats each basic permission as a point. Compare a case where every point can be distinguished with one where two points always occur together. Identify the groups that are both open and closed. Expression: $\mathcal C(U)=\mathcal P(U)\quad\text{when }U\text{ has the discrete topology}$. Conditions required for a defined value (a case may test their violation): The representation statement here is for finite Boolean algebras. Clopen means both open and closed in the specified topology. The finite discrete space separates its distinct points. The non-discrete examples illustrate clopen algebras; they are not claimed to be Stone spaces. Scope: Only the finite Boolean picture is constructed. The general Stone or Priestley representation theorems need additional hypotheses and proofs; these examples do not represent every lattice by all clopen subsets.

Case unit math:example:topological-representation:case-4. Setting: A permissions system treats each basic permission as a point. Compare a case where every point can be distinguished with one where two points always occur together. Identify the groups that are both open and closed. Inputs: {"description": "U = {p,q}; the only open sets are empty and U."}. Result: {"conclusion": "|\\mathcal C(U)|=2"}. Limits: Only the finite Boolean picture is constructed. The general Stone or Priestley representation theorems need additional hypotheses and proofs; these examples do not represent every lattice by all clopen subsets.

## Complete worked case

- id: math:example:topological-representation:case-4
- title: A topology with fewer distinctions
- role: original_guided_example
- question: A topology with fewer distinctions
- setting: A permissions system treats each basic permission as a point. Compare a case where every point can be distinguished with one where two points always occur together. Identify the groups that are both open and closed.
- assumptions:
  - Use exactly the stated case givens: U = {p,q}; the only open sets are empty and U.
- inputs:
  - description: U = {p,q}; the only open sets are empty and U.
- steps:
  - Item:
    - index: 1
    - expression: \mathcal C(U)=\{\varnothing,U\}
    - reason: A clopen set and its complement must both be open.
  - Item:
    - index: 2
    - expression: |\mathcal C(U)|=2
    - reason: The clopen algebra cannot distinguish p from q; this is not a discrete Stone representation of two distinct atoms.
- result:
  - conclusion: |\mathcal C(U)|=2
- interpretation: The clopen algebra cannot distinguish p from q; this is not a discrete Stone representation of two distinct atoms.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: |\mathcal C(U)|=2
- limits: Only the finite Boolean picture is constructed. The general Stone or Priestley representation theorems need additional hypotheses and proofs; these examples do not represent every lattice by all clopen subsets.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The representation statement here is for finite Boolean algebras.
  - Clopen means both open and closed in the specified topology.
  - The finite discrete space separates its distinct points.
  - The non-discrete examples illustrate clopen algebras; they are not claimed to be Stone spaces.

## Written exploration recipe

- component id: component:topological-representation
- renderer id: topological-representation-visual-model
- renderer version: 1
- model id: topological-representation-visual-model
- model revision: 1
- expression id: ast:topological-representation:expression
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
      - case-1: One atom point
      - case-2: Two atom points
      - case-3: Three atom points
      - case-4: A topology with fewer distinctions
      - case-5: Two indistinguishable points in one block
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
  - Only the finite Boolean picture is constructed. The general Stone or Priestley representation theorems need additional hypotheses and proofs; these examples do not represent every lattice by all clopen subsets.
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

- Source ID: source:local-completion:topological-representation. [Original offline authoring: Topological representation](). Locator: content/planning/local-math-completion.json · topological-representation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
