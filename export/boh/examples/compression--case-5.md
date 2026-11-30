---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:compression:case-5", "id": "math:example:compression:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:compression", "example_id": "math:example:compression:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "349f6b1bbe96e31722edcfedaeff8ab81625430cc200b98b42e018032b8ce08b"}, "purpose": "When can a shorter representation still recover every original exactly?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "349f6b1bbe96e31722edcfedaeff8ab81625430cc200b98b42e018032b8ce08b", "status": "draft", "title": "Round away detail", "topics": ["mathematics", "information", "compression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Round away detail

Parent card: math:concept:compression; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:compression; revision 0.1.0-draft. Setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file. Expression: $C:X\to Y\ \text{injective for lossless recovery};\qquad 2^m\ge2^n\ \text{for all n-bit inputs in fixed m-bit outputs}$. Conditions required for a defined value (a case may test their violation): The run-length examples count literal ASCII characters and omit headers by explicit agreement. The fixed-length bound concerns every n-bit input, not one selected compressible input. A decoder and an unambiguous format are part of a lossless scheme. Scope: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.

Case unit math:example:compression:case-5. Setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file. Inputs: {"description": "Store decimal values rounded to two places; compare3.1416 and3.1420."}. Result: {"conclusion": "This mapping is lossy."}. Limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.

## Complete worked case

- id: math:example:compression:case-5
- title: Round away detail
- role: original_guided_example
- question: Round away detail
- setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
- assumptions:
  - Use exactly the stated case givens: Store decimal values rounded to two places; compare3.1416 and3.1420.
- inputs:
  - description: Store decimal values rounded to two places; compare3.1416 and3.1420.
- steps:
  - Item:
    - index: 1
    - expression: Both round to3.14
    - reason: The rounding rule merges distinct inputs.
  - Item:
    - index: 2
    - expression: A decoder cannot tell which original was supplied
    - reason: The encoded value does not retain the distinction.
- result:
  - conclusion: This mapping is lossy.
- interpretation: A smaller representation can be appropriate if the discarded error is explicitly acceptable.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: This mapping is lossy.
- limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
  - The fixed-length bound concerns every n-bit input, not one selected compressible input.
  - A decoder and an unambiguous format are part of a lossless scheme.

## Written exploration recipe

- component id: component:compression
- renderer id: compression-visual-model
- renderer version: 1
- model id: compression-visual-model
- model revision: 1
- expression id: ast:compression:expression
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
      - case-1: Runs save characters
      - case-2: Alternation expands
      - case-3: Fixed-length impossibility
      - case-4: Allow variable lengths up to two
      - case-5: Round away detail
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
  - Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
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

- Source ID: source:local-completion:compression. [Original offline authoring: Compression](). Locator: content/planning/local-systems-completion.json · compression. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
