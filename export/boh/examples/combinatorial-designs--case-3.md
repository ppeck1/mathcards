---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:combinatorial-designs:case-3", "id": "math:example:combinatorial-designs:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:combinatorial-designs", "example_id": "math:example:combinatorial-designs:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ebf08a12a769982786af768c997ee41da40cf8f22373d8327f6bf21699623514"}, "purpose": "How can groups be arranged so each pair meets equally often?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ebf08a12a769982786af768c997ee41da40cf8f22373d8327f6bf21699623514", "status": "draft", "title": "Seven triple groups", "topics": ["mathematics", "discrete-mathematics", "combinatorial designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Seven triple groups

Parent card: math:concept:combinatorial-designs; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:combinatorial-designs; revision 0.1.0-draft. Setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list. Expression: $bk=vr,\qquad r(k-1)=\lambda times (v-1)$. Conditions required for a defined value (a case may test their violation): Use a finite 2-design with v > k >= 2. Every distinct pair must have the same positive coverage lambda. Derived b and r must be integers. Satisfying the counting equations alone need not construct a design. Scope: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.

Case unit math:example:combinatorial-designs:case-3. Setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list. Inputs: {"description": "Use blocks 123, 145, 167, 246, 257, 347, 356."}. Result: {"conclusion": "b=7,\\quad7\\binom{3}{2}=21=\\binom{7}{2}"}. Limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.

## Complete worked case

- id: math:example:combinatorial-designs:case-3
- title: Seven triple groups
- role: original_guided_example
- question: Seven triple groups
- setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
- assumptions:
  - Use exactly the stated case givens: Use blocks 123, 145, 167, 246, 257, 347, 356.
- inputs:
  - description: Use blocks 123, 145, 167, 246, 257, 347, 356.
- steps:
  - Item:
    - index: 1
    - expression: v=7,\ k=3,\ \lambda=1,\ r=3
    - reason: Check pair coverage in addition to the counting equality.
  - Item:
    - index: 2
    - expression: b=7,\quad7\binom{3}{2}=21=\binom{7}{2}
    - reason: Inspection of the listed blocks confirms each pair once.
- result:
  - conclusion: b=7,\quad7\binom{3}{2}=21=\binom{7}{2}
- interpretation: Inspection of the listed blocks confirms each pair once.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: b=7,\quad7\binom{3}{2}=21=\binom{7}{2}
- limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Use a finite 2-design with v > k >= 2.
  - Every distinct pair must have the same positive coverage lambda.
  - Derived b and r must be integers.
  - Satisfying the counting equations alone need not construct a design.

## Written exploration recipe

- component id: component:combinatorial-designs
- renderer id: combinatorial-designs-visual-model
- renderer version: 1
- model id: combinatorial-designs-visual-model
- model revision: 1
- expression id: ast:combinatorial-designs:expression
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
      - case-1: Three people in pairs
      - case-2: Four people in pairs
      - case-3: Seven triple groups
      - case-4: All triples of four
      - case-5: A schedule ruled out by counting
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
  - The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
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

- Source ID: source:local-completion:combinatorial-designs. [Original offline authoring: Combinatorial designs](). Locator: content/planning/local-math-completion.json · combinatorial-designs. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
