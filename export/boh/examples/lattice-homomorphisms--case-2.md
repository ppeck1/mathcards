---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:lattice-homomorphisms:case-2", "id": "math:example:lattice-homomorphisms:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:lattice-homomorphisms", "example_id": "math:example:lattice-homomorphisms:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5cb0affeceaeaab3652081762d2990a8ba190c77c3675183916fc36dc3d4960a"}, "purpose": "Which maps preserve the way two lattice elements combine?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5cb0affeceaeaab3652081762d2990a8ba190c77c3675183916fc36dc3d4960a", "status": "draft", "title": "A binary membership summary", "topics": ["mathematics", "order-theory", "lattice homomorphisms"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A binary membership summary

Parent card: math:concept:lattice-homomorphisms; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:lattice-homomorphisms; revision 0.1.0-draft. Setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer. Expression: $h(a\wedge b)=h(a)\wedge h(b),\quad h(a\vee b)=h(a)\vee h(b)$. Conditions required for a defined value (a case may test their violation): Meet and join on each side belong to their indicated lattices. Binary-operation preservation does not by itself impose bound preservation. A counterexample pair disproves homomorphism status. Scope: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.

Case unit math:example:lattice-homomorphisms:case-2. Setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer. Inputs: {"description": "For subsets A of {r, s}, let h(A) be 1 if A contains r and 0 otherwise. Test preservation of intersection."}. Result: {"conclusion": "h(A\\cap B)=\\min(h(A),h(B))"}. Limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.

## Complete worked case

- id: math:example:lattice-homomorphisms:case-2
- title: A binary membership summary
- role: original_guided_example
- question: A binary membership summary
- setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
- assumptions:
  - Use exactly the stated case givens: For subsets A of {r, s}, let h(A) be 1 if A contains r and 0 otherwise. Test preservation of intersection.
- inputs:
  - description: For subsets A of {r, s}, let h(A) be 1 if A contains r and 0 otherwise. Test preservation of intersection.
- steps:
  - Item:
    - index: 1
    - expression: r\in A\cap B\iff(r\in A\text{ and }r\in B)
    - reason: Translate membership into the target two-element chain.
  - Item:
    - index: 2
    - expression: h(A\cap B)=\min(h(A),h(B))
    - reason: The analogous union-or rule gives maximum, so both lattice operations are preserved.
- result:
  - conclusion: h(A\cap B)=\min(h(A),h(B))
- interpretation: The analogous union-or rule gives maximum, so both lattice operations are preserved.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: h(A\cap B)=\min(h(A),h(B))
- limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Meet and join on each side belong to their indicated lattices.
  - Binary-operation preservation does not by itself impose bound preservation.
  - A counterexample pair disproves homomorphism status.

## Written exploration recipe

- component id: component:lattice-homomorphisms
- renderer id: lattice-homomorphisms-visual-model
- renderer version: 1
- model id: lattice-homomorphisms-visual-model
- model revision: 1
- expression id: ast:lattice-homomorphisms:expression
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
      - case-1: Keep only r
      - case-2: A binary membership summary
      - case-3: Collapse a chain edge
      - case-4: A constant map
      - case-5: A monotone map that fails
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
  - Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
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

- Source ID: source:local-completion:lattice-homomorphisms. [Original offline authoring: Lattice homomorphisms](). Locator: content/planning/local-math-completion.json · lattice-homomorphisms. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
