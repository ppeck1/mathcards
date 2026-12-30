---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:experimental-design:case-4", "id": "math:example:experimental-design:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:experimental-design", "example_id": "math:example:experimental-design:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7591125d6f891156adee8a299bf5ff8206f0884d64a19612c3ddf22939aceb75"}, "purpose": "What rule makes a comparison interpretable before outcomes are inspected?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7591125d6f891156adee8a299bf5ff8206f0884d64a19612c3ddf22939aceb75", "status": "draft", "title": "Recover an allocation for a target contrast", "topics": ["mathematics", "experimental-design", "experimental design"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover an allocation for a target contrast

Parent card: math:concept:experimental-design; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:experimental-design; revision 0.1.0-draft. Setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable. Expression: $\hat\tau=\bar y_T-\bar y_C,\qquad P(A)=1/6\quad(|A|=2)$. Conditions required for a defined value (a case may test their violation): Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets. Enumeration examples hold the four responses fixed under a sharp no-effect null illustration. No causal estimate is justified by an arbitrary nonrandom labeling rule. Scope: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.

Case unit math:example:experimental-design:case-4. Setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable. Inputs: {"description": "Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two units to each group for a T-minus-C mean difference of 2."}. Result: {"conclusion": "T must contain units 2 and 4 for this target contrast."}. Limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.

## Complete worked case

- id: math:example:experimental-design:case-4
- title: Recover an allocation for a target contrast
- role: original_guided_example
- question: Recover an allocation for a target contrast
- setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
- assumptions:
  - Use exactly the stated case givens: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two units to each group for a T-minus-C mean difference of 2.
- inputs:
  - description: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two units to each group for a T-minus-C mean difference of 2.
- steps:
  - Item:
    - index: 1
    - expression: \bar y_T+\bar y_C=10,\quad\bar y_T-\bar y_C=2\ \Rightarrow\ \bar y_T=6
    - reason: Solve the sum and difference equations.
  - Item:
    - index: 2
    - expression: 2\bar y_T=12=4+8
    - reason: Find the two response values with the required T sum.
- result:
  - conclusion: T must contain units 2 and 4 for this target contrast.
- interpretation: Selecting an allocation after looking for a desired result would abandon the original pre-outcome randomization mechanism.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: T must contain units 2 and 4 for this target contrast.
- limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
  - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
  - No causal estimate is justified by an arbitrary nonrandom labeling rule.

## Written exploration recipe

- component id: component:experimental-design
- renderer id: experimental-design-visual-model
- renderer version: 1
- model id: experimental-design-visual-model
- model revision: 1
- expression id: ast:experimental-design:expression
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
      - case-1: Assign the first two objects
      - case-2: Mix low and high responses
      - case-3: Enumerate the design distribution
      - case-4: Recover an allocation for a target contrast
      - case-5: A deterministic label rule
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
  - This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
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

- Source ID: source:local-completion:experimental-design. [Original offline authoring: Experimental design](). Locator: content/planning/local-physical-preparation-completion.json · experimental-design. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
