---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:free-lattices:case-2", "id": "math:example:free-lattices:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:free-lattices", "example_id": "math:example:free-lattices:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b4e26b09062d86288877085e5948567877db53043d13723c4e14e9b8a4734c3d"}, "purpose": "How can generators obey only the laws required of every lattice?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b4e26b09062d86288877085e5948567877db53043d13723c4e14e9b8a4734c3d", "status": "draft", "title": "Two unconstrained generators", "topics": ["mathematics", "order-theory", "free lattices"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Two unconstrained generators

Parent card: math:concept:free-lattices; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:free-lattices; revision 0.1.0-draft. Setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them. Expression: $h(a\wedge b)=h(a)\wedge h(b),\qquad h(a\vee b)=h(a)\vee h(b)$. Conditions required for a defined value (a case may test their violation): Use ordinary lattices with binary meet and join, without named bounds. The generator assignment has no imposed order relation. The unique extension is relative to the chosen target and assignment. Scope: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.

Case unit math:example:free-lattices:case-2. Setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them. Inputs: {"description": "Use generators a,b in the unbounded lattice signature."}. Result: {"conclusion": "F(\\{a,b\\})=\\{a\\wedge b,a,b,a\\vee b\\}"}. Limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.

## Complete worked case

- id: math:example:free-lattices:case-2
- title: Two unconstrained generators
- role: original_guided_example
- question: Two unconstrained generators
- setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
- assumptions:
  - Use exactly the stated case givens: Use generators a,b in the unbounded lattice signature.
- inputs:
  - description: Use generators a,b in the unbounded lattice signature.
- steps:
  - Item:
    - index: 1
    - expression: a\wedge b\le a,b\le a\vee b
    - reason: Use absorption and lattice laws to reduce terms.
  - Item:
    - index: 2
    - expression: F(\{a,b\})=\{a\wedge b,a,b,a\vee b\}
    - reason: The four-element lattice is closed under meet and join, and the free generators remain distinct and incomparable.
- result:
  - conclusion: F(\{a,b\})=\{a\wedge b,a,b,a\vee b\}
- interpretation: The four-element lattice is closed under meet and join, and the free generators remain distinct and incomparable.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: F(\{a,b\})=\{a\wedge b,a,b,a\vee b\}
- limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Use ordinary lattices with binary meet and join, without named bounds.
  - The generator assignment has no imposed order relation.
  - The unique extension is relative to the chosen target and assignment.

## Written exploration recipe

- component id: component:free-lattices
- renderer id: free-lattices-visual-model
- renderer version: 1
- model id: free-lattices-visual-model
- model revision: 1
- expression id: ast:free-lattices:expression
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
      - case-1: One generator
      - case-2: Two unconstrained generators
      - case-3: An ordered interpretation
      - case-4: An equal interpretation
      - case-5: A set interpretation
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
  - No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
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

- Source ID: source:local-completion:free-lattices. [Original offline authoring: Free lattices](). Locator: content/planning/local-math-completion.json · free-lattices. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
