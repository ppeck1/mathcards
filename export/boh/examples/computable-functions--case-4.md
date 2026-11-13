---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:computable-functions:case-4", "id": "math:example:computable-functions:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:computable-functions", "example_id": "math:example:computable-functions:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "20e88667c77a9ca2787c43dc6039f467f83e097355c14d6472b6fcb1221214a2"}, "purpose": "What distinguishes a rule that sometimes finishes from one that finishes for every allowed input?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "20e88667c77a9ca2787c43dc6039f467f83e097355c14d6472b6fcb1221214a2", "status": "draft", "title": "Exact-square search may fail", "topics": ["mathematics", "computation", "computable functions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Exact-square search may fail

Parent card: math:concept:computable-functions; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:computable-functions; revision 0.1.0-draft. Setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square. Expression: $f:\mathbb N_0\to\mathbb N_0,\qquad f(n)=n+1$. Conditions required for a defined value (a case may test their violation): The allowed inputs are nonnegative integers. A totality claim requires both correct output and finite termination on every allowed input. Search steps use exact integer arithmetic in the toy model. Scope: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.

Case unit math:example:computable-functions:case-4. Setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square. Inputs: {"description": "Test k=0,1,… until k²=n; compare n=9 and n=2."}. Result: {"conclusion": "The routine is partial on the nonnegative integers."}. Limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.

## Complete worked case

- id: math:example:computable-functions:case-4
- title: Exact-square search may fail
- role: original_guided_example
- question: Exact-square search may fail
- setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
- assumptions:
  - Use exactly the stated case givens: Test k=0,1,… until k²=n; compare n=9 and n=2.
- inputs:
  - description: Test k=0,1,… until k²=n; compare n=9 and n=2.
- steps:
  - Item:
    - index: 1
    - expression: For9, k=3 gives9 and returns
    - reason: One input has a verified stopping point.
  - Item:
    - index: 2
    - expression: For2, squares0,1,4,… never equal2
    - reason: For k≥2, k²≥4, so no later match exists.
- result:
  - conclusion: The routine is partial on the nonnegative integers.
- interpretation: A successful square input does not justify totality on nonsquares.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The routine is partial on the nonnegative integers.
- limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The allowed inputs are nonnegative integers.
  - A totality claim requires both correct output and finite termination on every allowed input.
  - Search steps use exact integer arithmetic in the toy model.

## Written exploration recipe

- component id: component:computable-functions
- renderer id: computable-functions-visual-model
- renderer version: 1
- model id: computable-functions-visual-model
- model revision: 1
- expression id: ast:computable-functions:expression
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
      - case-1: Successor
      - case-2: A bounded sum
      - case-3: A search with a stopping bound
      - case-4: Exact-square search may fail
      - case-5: A total many-to-one function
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
  - These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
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

- Source ID: source:local-completion:computable-functions. [Original offline authoring: Computable functions](). Locator: content/planning/local-systems-preparation-completion.json · computable-functions. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
