---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:optimization:case-5", "id": "math:example:optimization:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:optimization", "example_id": "math:example:optimization:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "eaa6c0c83e3aadb047bcbb377d6b7b79ad8d9d62861b5db96355268a4ad42fe3"}, "purpose": "How do the goal and the allowed choices jointly determine the best setting?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "eaa6c0c83e3aadb047bcbb377d6b7b79ad8d9d62861b5db96355268a4ad42fe3", "status": "draft", "title": "A discrete constraint changes the answer", "topics": ["mathematics", "computation", "optimization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A discrete constraint changes the answer

Parent card: math:concept:optimization; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:optimization; revision 0.1.0-draft. Setting: A workshop knob must stay between two stops while matching a target setting. Follow the target into the allowed interval, then compare the remaining squared error. Expression: $\min_{\ell\le x\le u}(x-a)^2,\qquad x^*=\min(u,\max(\ell,a))$. Conditions required for a defined value (a case may test their violation): The feasible set is the entire closed real interval with lower bound no greater than upper bound. The objective is the specified squared distance and is minimized. A different discrete set or objective requires a new optimization argument. Scope: This closed-form one-dimensional result does not establish a general optimization algorithm, handle arbitrary nonconvex objectives, or guarantee a unique optimum after changing the feasible set.

Case unit math:example:optimization:case-5. Setting: A workshop knob must stay between two stops while matching a target setting. Follow the target into the allowed interval, then compare the remaining squared error. Inputs: {"description": "Allowed settings are{0,2,4}, target3; compare with interval[0,4]."}. Result: {"conclusion": "Two discrete minimizers."}. Limits: This closed-form one-dimensional result does not establish a general optimization algorithm, handle arbitrary nonconvex objectives, or guarantee a unique optimum after changing the feasible set.

## Complete worked case

- id: math:example:optimization:case-5
- title: A discrete constraint changes the answer
- role: original_guided_example
- question: A discrete constraint changes the answer
- setting: A workshop knob must stay between two stops while matching a target setting. Follow the target into the allowed interval, then compare the remaining squared error.
- assumptions:
  - Use exactly the stated case givens: Allowed settings are{0,2,4}, target3; compare with interval[0,4].
- inputs:
  - description: Allowed settings are{0,2,4}, target3; compare with interval[0,4].
- steps:
  - Item:
    - index: 1
    - expression: Discrete errors are9,1,1
    - reason: Evaluate all three allowed settings.
  - Item:
    - index: 2
    - expression: The discrete optima are2 and4; interval optimum3 is forbidden
    - reason: Do not apply the interval formula to a different feasible set.
- result:
  - conclusion: Two discrete minimizers.
- interpretation: The feasible-set assumption is essential to the closed-form solution.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Two discrete minimizers.
- limits: This closed-form one-dimensional result does not establish a general optimization algorithm, handle arbitrary nonconvex objectives, or guarantee a unique optimum after changing the feasible set.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The feasible set is the entire closed real interval with lower bound no greater than upper bound.
  - The objective is the specified squared distance and is minimized.
  - A different discrete set or objective requires a new optimization argument.

## Written exploration recipe

- component id: component:optimization
- renderer id: optimization-visual-model
- renderer version: 1
- model id: optimization-visual-model
- model revision: 1
- expression id: ast:optimization:expression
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
      - case-1: An interior target
      - case-2: Target above the stop
      - case-3: Target below the stop
      - case-4: Only one feasible setting
      - case-5: A discrete constraint changes the answer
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
  - This closed-form one-dimensional result does not establish a general optimization algorithm, handle arbitrary nonconvex objectives, or guarantee a unique optimum after changing the feasible set.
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

- Source ID: source:local-completion:optimization. [Original offline authoring: Optimization](). Locator: content/planning/local-systems-preparation-completion.json · optimization. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
