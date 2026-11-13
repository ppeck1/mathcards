---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:factorial-experiments:case-5", "id": "math:example:factorial-experiments:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:factorial-experiments", "example_id": "math:example:factorial-experiments:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "48f0323d84c00a794a8e757f7f9938393cd90a401722b234cd230566d8b6f873"}, "purpose": "Does one factor change its effect when another factor changes?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "48f0323d84c00a794a8e757f7f9938393cd90a401722b234cd230566d8b6f873", "status": "draft", "title": "An average zero effect can hide opposite effects", "topics": ["mathematics", "experimental-design", "factorial experiments"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An average zero effect can hide opposite effects

Parent card: math:concept:factorial-experiments; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:factorial-experiments; revision 0.1.0-draft. Setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction. Expression: $I=(\mu_{11}-\mu_{01})-(\mu_{10}-\mu_{00})$. Conditions required for a defined value (a case may test their violation): Two factors each have levels zero and one; cell subscripts list A first and B second. Examples supply cell means rather than estimating them from unreported observations. Inference needs appropriate independent randomization units and replication. Scope: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.

Case unit math:example:factorial-experiments:case-5. Setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction. Inputs: {"description": "Cell means (μ00,μ10,μ01,μ11)=(10,12,14,12), with equal weighting of B levels."}. Result: {"conclusion": "Average A effect zero, with nonzero simple effects and interaction −4."}. Limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.

## Complete worked case

- id: math:example:factorial-experiments:case-5
- title: An average zero effect can hide opposite effects
- role: original_guided_example
- question: An average zero effect can hide opposite effects
- setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
- assumptions:
  - Use exactly the stated case givens: Cell means (μ00,μ10,μ01,μ11)=(10,12,14,12), with equal weighting of B levels.
- inputs:
  - description: Cell means (μ00,μ10,μ01,μ11)=(10,12,14,12), with equal weighting of B levels.
- steps:
  - Item:
    - index: 1
    - expression: \Delta_A(B=0)=2,\quad\Delta_A(B=1)=-2
    - reason: A has opposite simple effects at the two B levels.
  - Item:
    - index: 2
    - expression: \bar\Delta_A=(2-2)/2=0,\quad I=-2-2=-4
    - reason: Separate the equally weighted main effect from the interaction.
- result:
  - conclusion: Average A effect zero, with nonzero simple effects and interaction −4.
- interpretation: An averaged comparison can conceal factor-dependent behavior; equal weighting is explicitly part of this summary.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Average A effect zero, with nonzero simple effects and interaction −4.
- limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Two factors each have levels zero and one; cell subscripts list A first and B second.
  - Examples supply cell means rather than estimating them from unreported observations.
  - Inference needs appropriate independent randomization units and replication.

## Written exploration recipe

- component id: component:factorial-experiments
- renderer id: factorial-experiments-visual-model
- renderer version: 1
- model id: factorial-experiments-visual-model
- model revision: 1
- expression id: ast:factorial-experiments:expression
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
      - case-1: Four cell means 10,12,13,15
      - case-2: Four cell means 10,12,13,19
      - case-3: Four cell means 10,14,13,13
      - case-4: Recover a missing cell mean
      - case-5: An average zero effect can hide opposite effects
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
  - The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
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

- Source ID: source:local-completion:factorial-experiments. [Original offline authoring: Factorial experiments](). Locator: content/planning/local-physical-preparation-completion.json · factorial-experiments. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
