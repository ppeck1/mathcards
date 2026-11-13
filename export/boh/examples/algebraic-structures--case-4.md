---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:algebraic-structures:case-4", "id": "math:example:algebraic-structures:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:algebraic-structures", "example_id": "math:example:algebraic-structures:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "feeb61b85c0748f8638de5e13d1a4b419669ca8d3e7b8ca10d99a8c9126f925d"}, "purpose": "Which laws distinguish a collection with an operation from a group?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "feeb61b85c0748f8638de5e13d1a4b419669ca8d3e7b8ca10d99a8c9126f925d", "status": "draft", "title": "All square matrices are not a group", "topics": ["mathematics", "algebra", "algebraic structures"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# All square matrices are not a group

Parent card: math:concept:algebraic-structures; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:algebraic-structures; revision 0.1.0-draft. Setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system. Expression: $(a\star b)\star c=a\star(b\star c),\quad e\star a=a=a\star e$. Conditions required for a defined value (a case may test their violation): The operation must return an element of the specified set. A group inverse is two-sided and relative to its identity. The same set with a different operation can be a different structure. Scope: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.

Case unit math:example:algebraic-structures:case-4. Setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system. Inputs: {"description": "Use all real 2 by 2 matrices under multiplication and S = [[1,0],[0,0]]."}. Result: {"conclusion": "SM\\ne I\\quad\\text{for every }M"}. Limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.

## Complete worked case

- id: math:example:algebraic-structures:case-4
- title: All square matrices are not a group
- role: original_guided_example
- question: All square matrices are not a group
- setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
- assumptions:
  - Use exactly the stated case givens: Use all real 2 by 2 matrices under multiplication and S = [[1,0],[0,0]].
- inputs:
  - description: Use all real 2 by 2 matrices under multiplication and S = [[1,0],[0,0]].
- steps:
  - Item:
    - index: 1
    - expression: S\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}a&b\\0&0\end{pmatrix}
    - reason: Test whether an inverse could produce the identity.
  - Item:
    - index: 2
    - expression: SM\ne I\quad\text{for every }M
    - reason: The second row cannot become the second row of the identity, so this matrix monoid is not a group.
- result:
  - conclusion: SM\ne I\quad\text{for every }M
- interpretation: The second row cannot become the second row of the identity, so this matrix monoid is not a group.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: SM\ne I\quad\text{for every }M
- limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The operation must return an element of the specified set.
  - A group inverse is two-sided and relative to its identity.
  - The same set with a different operation can be a different structure.

## Written exploration recipe

- component id: component:algebraic-structures
- renderer id: algebraic-structures-visual-model
- renderer version: 1
- model id: algebraic-structures-visual-model
- model revision: 1
- expression id: ast:algebraic-structures:expression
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
      - case-1: Integers under addition
      - case-2: Nonnegative counts
      - case-3: A two-state reversible system
      - case-4: All square matrices are not a group
      - case-5: A group can be noncommutative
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
  - Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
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

- Source ID: source:local-completion:algebraic-structures. [Original offline authoring: Algebraic structures](). Locator: content/planning/local-math-completion.json · algebraic-structures. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
