---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:quantum-theory:case-5", "id": "math:example:quantum-theory:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:quantum-theory", "example_id": "math:example:quantum-theory:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b81b786ccdf94a342318ada93f9a6a2e3e007be2d165755ae609574f36252857"}, "purpose": "How do complex state amplitudes become probabilities in a specified measurement basis?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b81b786ccdf94a342318ada93f9a6a2e3e007be2d165755ae609574f36252857", "status": "draft", "title": "Change the measurement basis", "topics": ["mathematics", "physics", "quantum theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Change the measurement basis

Parent card: math:concept:quantum-theory; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:quantum-theory; revision 0.1.0-draft. Setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect. Expression: $\psi=\begin{pmatrix}a\\b\end{pmatrix},\qquad |a|^2+|b|^2=1,\qquad P(0)=|a|^2,\ P(1)=|b|^2$. Conditions required for a defined value (a case may test their violation): An ideal pure two-state system and a declared orthonormal projective measurement basis. Amplitudes are normalized; their squared complex magnitudes determine probabilities. No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied. Scope: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.

Case unit math:example:quantum-theory:case-5. Setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect. Inputs: {"description": "Compare ψ+=(1,1)/√2 and ψ−=(1,−1)/√2; plus-basis amplitude is (a+b)/√2."}. Result: {"conclusion": "The same original-basis probabilities 1/2,1/2 coexist with plus-basis probabilities 1 and 0."}. Limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.

## Complete worked case

- id: math:example:quantum-theory:case-5
- title: Change the measurement basis
- role: original_guided_example
- question: Change the measurement basis
- setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
- assumptions:
  - Use exactly the stated case givens: Compare ψ+=(1,1)/√2 and ψ−=(1,−1)/√2; plus-basis amplitude is (a+b)/√2.
- inputs:
  - description: Compare ψ+=(1,1)/√2 and ψ−=(1,−1)/√2; plus-basis amplitude is (a+b)/√2.
- steps:
  - Item:
    - index: 1
    - expression: p_+(\psi_+)=|(1/\sqrt2+1/\sqrt2)/\sqrt2|^2=1
    - reason: The two equal-sign contributions reinforce in the plus-basis projection.
  - Item:
    - index: 2
    - expression: p_+(\psi_-)=|(1/\sqrt2-1/\sqrt2)/\sqrt2|^2=0
    - reason: The opposite signs cancel in that different basis.
- result:
  - conclusion: The same original-basis probabilities 1/2,1/2 coexist with plus-basis probabilities 1 and 0.
- interpretation: A relative phase changes predictions when the basis changes; the amplitude model contains more information than one basis’s probability list.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The same original-basis probabilities 1/2,1/2 coexist with plus-basis probabilities 1 and 0.
- limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - An ideal pure two-state system and a declared orthonormal projective measurement basis.
  - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
  - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.

## Written exploration recipe

- component id: component:quantum-theory
- renderer id: quantum-theory-visual-model
- renderer version: 1
- model id: quantum-theory-visual-model
- model revision: 1
- expression id: ast:quantum-theory:expression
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
      - case-1: Real amplitudes with unequal probabilities
      - case-2: A complex phase in one coefficient
      - case-3: A basis state boundary
      - case-4: Recover one possible amplitude pair
      - case-5: Change the measurement basis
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
  - This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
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

- Source ID: source:local-completion:quantum-theory. [Original offline authoring: Quantum theory](). Locator: content/planning/local-physical-preparation-completion.json · quantum-theory. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
