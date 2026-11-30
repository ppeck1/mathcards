---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:normal-sampling:case-2", "id": "math:example:normal-sampling:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:normal-sampling", "example_id": "math:example:normal-sampling:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2be1234520e90474e9bf41c349ad1bbf27246b0b4ca38a54307fea3791e5528d"}, "purpose": "When is the sampling distribution of a mean exactly normal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2be1234520e90474e9bf41c349ad1bbf27246b0b4ca38a54307fea3791e5528d", "status": "draft", "title": "Known normal model, n=16", "topics": ["mathematics", "statistics", "normal sampling"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Known normal model, n=16

Parent card: math:concept:normal-sampling; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:normal-sampling; revision 0.1.0-draft. Setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement. Expression: $X_i\sim N(\mu,\sigma^2)\ \text{iid}\quad\Rightarrow\quad \bar X\sim N(\mu,\sigma^2/n)$. Conditions required for a defined value (a case may test their violation): Independent identically distributed normal readings. N(μ,v) uses v as variance, not standard deviation. Known population parameters are supplied for the arithmetic examples. Scope: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.

Case unit math:example:normal-sampling:case-2. Setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement. Inputs: {"description": "Independent normal readings with population mean μ=10, individual σ=2, subgroup n=16."}. Result: {"conclusion": "Exact mean distribution N(10, 0.25); standard error 0.5."}. Limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.

## Complete worked case

- id: math:example:normal-sampling:case-2
- title: Known normal model, n=16
- role: original_guided_example
- question: Known normal model, n=16
- setting: A fictional reference instrument is assigned an iid normal measurement model with known population parameters. Its subgroup average is compared with duplicated readings of one measurement.
- assumptions:
  - Use exactly the stated case givens: Independent normal readings with population mean μ=10, individual σ=2, subgroup n=16.
- inputs:
  - description: Independent normal readings with population mean μ=10, individual σ=2, subgroup n=16.
- steps:
  - Item:
    - index: 1
    - expression: \operatorname{Var}(\bar X)=2^2/16=0.25
    - reason: Independent averaging divides individual variance by n.
  - Item:
    - index: 2
    - expression: \bar X\sim N(10,0.25),\quad\mathrm{SE}=\sqrt{0.25}=0.5
    - reason: The mean is exactly normal here; the second N parameter is variance.
- result:
  - conclusion: Exact mean distribution N(10, 0.25); standard error 0.5.
- interpretation: Exact finite-sample normality comes from the normal population assumption, rather than the central limit theorem alone.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Exact mean distribution N(10, 0.25); standard error 0.5.
- limits: The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Independent identically distributed normal readings.
  - N(μ,v) uses v as variance, not standard deviation.
  - Known population parameters are supplied for the arithmetic examples.

## Written exploration recipe

- component id: component:normal-sampling
- renderer id: normal-sampling-visual-model
- renderer version: 1
- model id: normal-sampling-visual-model
- model revision: 1
- expression id: ast:normal-sampling:expression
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
      - case-1: Known normal model, n=4
      - case-2: Known normal model, n=16
      - case-3: Known normal model, n=1
      - case-4: Find a subgroup size
      - case-5: Normal copies are not independent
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
  - The exact result does not validate a normal population assumption, apply to dependent copies, or replace a method for unknown population variance.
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

- Source ID: source:local-completion:normal-sampling. [Original offline authoring: Normal sampling](). Locator: content/planning/local-physical-preparation-completion.json · normal-sampling. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
