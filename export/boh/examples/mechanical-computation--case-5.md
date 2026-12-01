---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:mechanical-computation:case-5", "id": "math:example:mechanical-computation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mechanical-computation", "example_id": "math:example:mechanical-computation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f0334c1e01070896c74c567083c6a38b33f970a29c6de9ade982def67713c43e"}, "purpose": "How can a physical state carry an arithmetic operation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f0334c1e01070896c74c567083c6a38b33f970a29c6de9ade982def67713c43e", "status": "draft", "title": "Quotient and remainder", "topics": ["mathematics", "computation", "mechanical computation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Quotient and remainder

Parent card: math:concept:mechanical-computation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:mechanical-computation; revision 0.1.0-draft. Setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry. Expression: $n=10q+r,\qquad 0\le r<10$. Conditions required for a defined value (a case may test their violation): Wheel positions represent decimal digits exactly in this toy mechanism. Carries and borrows propagate correctly between adjacent positions. Friction, tolerance, timing, wear, and device-specific construction are outside the model. Scope: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.

Case unit math:example:mechanical-computation:case-5. Setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry. Inputs: {"description": "Divide 17 into groups of 5."}. Result: {"conclusion": "Quotient 3, remainder 2."}. Limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.

## Complete worked case

- id: math:example:mechanical-computation:case-5
- title: Quotient and remainder
- role: original_guided_example
- question: Quotient and remainder
- setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
- assumptions:
  - Use exactly the stated case givens: Divide 17 into groups of 5.
- inputs:
  - description: Divide 17 into groups of 5.
- steps:
  - Item:
    - index: 1
    - expression: 17−5−5−5=2
    - reason: Three complete groups can be removed.
  - Item:
    - index: 2
    - expression: 17=3×5+2; 0≤2<5
    - reason: The remainder is smaller than one group.
- result:
  - conclusion: Quotient 3, remainder 2.
- interpretation: The arithmetic invariant matters more than the material used for the register.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Quotient 3, remainder 2.
- limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Wheel positions represent decimal digits exactly in this toy mechanism.
  - Carries and borrows propagate correctly between adjacent positions.
  - Friction, tolerance, timing, wear, and device-specific construction are outside the model.

## Written exploration recipe

- component id: component:mechanical-computation
- renderer id: mechanical-computation-visual-model
- renderer version: 1
- model id: mechanical-computation-visual-model
- model revision: 1
- expression id: ast:mechanical-computation:expression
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
      - case-1: The first carry
      - case-2: Carry into tens
      - case-3: Borrow across zeroes
      - case-4: Repeated addition
      - case-5: Quotient and remainder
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
  - A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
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

- Source ID: source:local-completion:mechanical-computation. [Original offline authoring: Mechanical computation](). Locator: content/planning/local-systems-completion.json · mechanical-computation. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
