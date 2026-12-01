---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:electromagnetism:case-3", "id": "math:example:electromagnetism:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electromagnetism", "example_id": "math:example:electromagnetism:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ac1787e162829a058ecd6f4bd42e2a820f2142d01a742564e03046840c3ad4f5"}, "purpose": "How does changing magnetic flux connect to an electric circulation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ac1787e162829a058ecd6f4bd42e2a820f2142d01a742564e03046840c3ad4f5", "status": "draft", "title": "Flux change -1 mWb", "topics": ["mathematics", "physics", "electromagnetism"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Flux change -1 mWb

Parent card: math:concept:electromagnetism; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:electromagnetism; revision 0.1.0-draft. Setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf. Expression: $\overline{\mathcal E}=-\frac{\Delta\Phi_B}{\Delta t}$. Conditions required for a defined value (a case may test their violation): One stationary loop and a consistent loop-surface orientation. The example calculates an interval average, not a complete time-dependent field. Flux is supplied independently; no current or circuit-resistance prediction is made. Scope: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.

Case unit math:example:electromagnetism:case-3. Setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf. Inputs: {"description": "One stationary oriented loop; signed magnetic flux change ΔΦB=-1 mWb=-0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation."}. Result: {"conclusion": "Average induced emf 0.01 V."}. Limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.

## Complete worked case

- id: math:example:electromagnetism:case-3
- title: Flux change -1 mWb
- role: original_guided_example
- question: Flux change -1 mWb
- setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
- assumptions:
  - Use exactly the stated case givens: One stationary oriented loop; signed magnetic flux change ΔΦB=-1 mWb=-0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
- inputs:
  - description: One stationary oriented loop; signed magnetic flux change ΔΦB=-1 mWb=-0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
- steps:
  - Item:
    - index: 1
    - expression: \Delta\Phi_B=-1\times10^{-3}=-0.001
    - reason: Convert milliwebers to webers before dividing by seconds.
  - Item:
    - index: 2
    - expression: \overline{\mathcal E}=-(-0.001)/0.1=0.01
    - reason: Apply the averaged induction relation and the selected orientation sign.
- result:
  - conclusion: Average induced emf 0.01 V.
- interpretation: The minus sign expresses the orientation relation between induction and flux change. A zero net flux change gives zero average emf over the interval, not necessarily zero instantaneous emf throughout it.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Average induced emf 0.01 V.
- limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One stationary loop and a consistent loop-surface orientation.
  - The example calculates an interval average, not a complete time-dependent field.
  - Flux is supplied independently; no current or circuit-resistance prediction is made.

## Written exploration recipe

- component id: component:electromagnetism
- renderer id: electromagnetism-visual-model
- renderer version: 1
- model id: electromagnetism-visual-model
- model revision: 1
- expression id: ast:electromagnetism:expression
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
      - case-1: Flux change 1 mWb
      - case-2: Flux change 2 mWb
      - case-3: Flux change -1 mWb
      - case-4: Recover the net flux change
      - case-5: Zero net change can hide variation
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
  - This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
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

- Source ID: source:local-completion:electromagnetism. [Original offline authoring: Electromagnetism](). Locator: content/planning/local-physical-completion.json · electromagnetism. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
