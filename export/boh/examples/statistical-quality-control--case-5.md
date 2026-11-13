---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:statistical-quality-control:case-5", "id": "math:example:statistical-quality-control:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:statistical-quality-control", "example_id": "math:example:statistical-quality-control:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cc3af438e246ed0a1b5c95be8218368df9aa827f6cee369621705cc7378c6fcc"}, "purpose": "When does a running average depart from a stable reference model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cc3af438e246ed0a1b5c95be8218368df9aa827f6cee369621705cc7378c6fcc", "status": "draft", "title": "Perfect dependence breaks √n scaling", "topics": ["mathematics", "statistics", "statistical quality control"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Perfect dependence breaks √n scaling

Parent card: math:concept:statistical-quality-control; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:statistical-quality-control; revision 0.1.0-draft. Setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions. Expression: $\mathrm{LCL}=\mu-3\sigma/\sqrt n,\qquad \mathrm{UCL}=\mu+3\sigma/\sqrt n$. Conditions required for a defined value (a case may test their violation): The numerical illustration assumes independent normal observations and known stable reference parameters. Subgroups and reference parameters are specified before examining the plotted result. Estimated parameters, serial dependence and nonnormal data need an appropriate chart model. Scope: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.

Case unit math:example:statistical-quality-control:case-5. Setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions. Inputs: {"description": "Four measurements are exact copies of one normal reading with standard deviation 6, rather than four independent readings."}. Result: {"conclusion": "Independent-data limits would be too narrow."}. Limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.

## Complete worked case

- id: math:example:statistical-quality-control:case-5
- title: Perfect dependence breaks √n scaling
- role: original_guided_example
- question: Perfect dependence breaks √n scaling
- setting: A fictional archive follows block-mass subgroup means against an assigned historical model. The card illustrates a signal calculation without prescribing manufacturing actions.
- assumptions:
  - Use exactly the stated case givens: Four measurements are exact copies of one normal reading with standard deviation 6, rather than four independent readings.
- inputs:
  - description: Four measurements are exact copies of one normal reading with standard deviation 6, rather than four independent readings.
- steps:
  - Item:
    - index: 1
    - expression: \bar X=(X+X+X+X)/4=X
    - reason: Averaging copies changes no random information.
  - Item:
    - index: 2
    - expression: \mathrm{SD}(\bar X)=6\ne6/\sqrt4=3
    - reason: The actual mean standard deviation remains the individual one.
- result:
  - conclusion: Independent-data limits would be too narrow.
- interpretation: Serial or shared-source dependence must be modeled; repeated copies do not provide independent averaging precision.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Independent-data limits would be too narrow.
- limits: These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The numerical illustration assumes independent normal observations and known stable reference parameters.
  - Subgroups and reference parameters are specified before examining the plotted result.
  - Estimated parameters, serial dependence and nonnormal data need an appropriate chart model.

## Written exploration recipe

- component id: component:statistical-quality-control
- renderer id: statistical-quality-control-visual-model
- renderer version: 1
- model id: statistical-quality-control-visual-model
- model revision: 1
- expression id: ast:statistical-quality-control:expression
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
      - case-1: Mean of 1 items
      - case-2: Mean of 4 items
      - case-3: Mean of 9 items
      - case-4: Choose subgroup size from a limit width
      - case-5: Perfect dependence breaks √n scaling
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
  - These introductory limits are not a full quality-control procedure, a process-capability estimate, or evidence that an inside point guarantees acceptable quality.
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

- Source ID: source:local-completion:statistical-quality-control. [Original offline authoring: Statistical quality control](). Locator: content/planning/local-physical-completion.json · statistical-quality-control. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
