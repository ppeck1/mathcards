---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:representation-theorems:case-5", "id": "math:example:representation-theorems:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:representation-theorems", "example_id": "math:example:representation-theorems:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "57bd73ea8150b3097ad600cb0e496c6ceb8ec49f108b97873393e53d4df21fa3"}, "purpose": "When can an abstract finite distributive lattice become a lattice of subsets?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "57bd73ea8150b3097ad600cb0e496c6ceb8ec49f108b97873393e53d4df21fa3", "status": "draft", "title": "A branching constraint", "topics": ["mathematics", "order-theory", "representation theorems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A branching constraint

Parent card: math:concept:representation-theorems; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:representation-theorems; revision 0.1.0-draft. Setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join. Expression: $a\longmapsto\{j\in J:j\le a\}$. Conditions required for a defined value (a case may test their violation): The source lattice is finite and distributive. Join-irreducibles exclude the least element. An order ideal here is a downward-closed subset, including the empty subset. Representation means operation-preserving bijection, not just equal element counts. Scope: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.

Case unit math:example:representation-theorems:case-5. Setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join. Inputs: {"description": "Take poset p < q and p < r with q,r incomparable."}. Result: {"conclusion": "\\text{these five ideals form a distributive lattice}"}. Limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.

## Complete worked case

- id: math:example:representation-theorems:case-5
- title: A branching constraint
- role: original_guided_example
- question: A branching constraint
- setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
- assumptions:
  - Use exactly the stated case givens: Take poset p < q and p < r with q,r incomparable.
- inputs:
  - description: Take poset p < q and p < r with q,r incomparable.
- steps:
  - Item:
    - index: 1
    - expression: \varnothing,\{p\},\{p,q\},\{p,r\},\{p,q,r\}
    - reason: List all downward-closed subsets and use intersection and union.
  - Item:
    - index: 2
    - expression: \text{these five ideals form a distributive lattice}
    - reason: Neither {q} nor {r} alone is allowed because its prerequisite p is missing.
- result:
  - conclusion: \text{these five ideals form a distributive lattice}
- interpretation: Neither {q} nor {r} alone is allowed because its prerequisite p is missing.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{these five ideals form a distributive lattice}
- limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The source lattice is finite and distributive.
  - Join-irreducibles exclude the least element.
  - An order ideal here is a downward-closed subset, including the empty subset.
  - Representation means operation-preserving bijection, not just equal element counts.

## Written exploration recipe

- component id: component:representation-theorems
- renderer id: representation-theorems-visual-model
- renderer version: 1
- model id: representation-theorems-visual-model
- model revision: 1
- expression id: ast:representation-theorems:expression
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
      - case-1: A three-level chain
      - case-2: Two independent basics
      - case-3: Three independent basics
      - case-4: A four-level chain
      - case-5: A branching constraint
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
  - The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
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

- Source ID: source:local-completion:representation-theorems. [Original offline authoring: Representation theorems](). Locator: content/planning/local-math-completion.json · representation-theorems. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
