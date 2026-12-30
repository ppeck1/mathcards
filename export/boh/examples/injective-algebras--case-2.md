---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:injective-algebras:case-2", "id": "math:example:injective-algebras:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:injective-algebras", "example_id": "math:example:injective-algebras:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8acad147c02c9284ee160c969a1fc42c85d70747c331d66b3ed60dbc21358626"}, "purpose": "When can a map on an embedded algebra always extend to the larger one?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8acad147c02c9284ee160c969a1fc42c85d70747c331d66b3ed60dbc21358626", "status": "draft", "title": "The same extension need not be unique", "topics": ["mathematics", "order-theory", "injective algebras"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# The same extension need not be unique

Parent card: math:concept:injective-algebras; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:injective-algebras; revision 0.1.0-draft. Setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom. Expression: $h\circ i=f$. Conditions required for a defined value (a case may test their violation): The category for the worked extension rule is finite Boolean algebras. Embeddings are injective homomorphisms preserving the Boolean operations and bounds. The extension must exist; it need not be unique. Claims of injectivity in another algebra category require a separate theorem. Scope: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.

Case unit math:example:injective-algebras:case-2. Setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom. Inputs: {"description": "Embed 0 as the empty set and 1 as {p, q}. For f fixing 0 and 1, compare extensions that test membership at p or q."}. Result: {"conclusion": "h_q\\circ i=f=h_p\\circ i"}. Limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.

## Complete worked case

- id: math:example:injective-algebras:case-2
- title: The same extension need not be unique
- role: original_guided_example
- question: The same extension need not be unique
- setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
- assumptions:
  - Use exactly the stated case givens: Embed 0 as the empty set and 1 as {p, q}. For f fixing 0 and 1, compare extensions that test membership at p or q.
- inputs:
  - description: Embed 0 as the empty set and 1 as {p, q}. For f fixing 0 and 1, compare extensions that test membership at p or q.
- steps:
  - Item:
    - index: 1
    - expression: h_q(\{p\})=0,\quad h_p(\{p\})=1
    - reason: Compare their values outside the coarse embedded source.
  - Item:
    - index: 2
    - expression: h_q\circ i=f=h_p\circ i
    - reason: Two distinct extending maps show that injectivity does not demand uniqueness.
- result:
  - conclusion: h_q\circ i=f=h_p\circ i
- interpretation: Two distinct extending maps show that injectivity does not demand uniqueness.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: h_q\circ i=f=h_p\circ i
- limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The category for the worked extension rule is finite Boolean algebras.
  - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
  - The extension must exist; it need not be unique.
  - Claims of injectivity in another algebra category require a separate theorem.

## Written exploration recipe

- component id: component:injective-algebras
- renderer id: injective-algebras-visual-model
- renderer version: 1
- model id: injective-algebras-visual-model
- model revision: 1
- expression id: ast:injective-algebras:expression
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
      - case-1: Extend the bounds into four elements
      - case-2: The same extension need not be unique
      - case-3: Split one selected atom
      - case-4: Choose the other refinement
      - case-5: Select the unsplit atom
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
  - The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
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

- Source ID: source:local-completion:injective-algebras. [Original offline authoring: Injective algebras](). Locator: content/planning/local-math-completion.json · injective-algebras. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
