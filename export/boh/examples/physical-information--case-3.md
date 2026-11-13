---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:physical-information:case-3", "id": "math:example:physical-information:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:physical-information", "example_id": "math:example:physical-information:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f16da7be50f56c2e03cf9cfdd7ee842d46b5c40e224f0f1998370431a721cb7d"}, "purpose": "How many distinctions can a physical memory actually preserve?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f16da7be50f56c2e03cf9cfdd7ee842d46b5c40e224f0f1998370431a721cb7d", "status": "draft", "title": "A coarse reader", "topics": ["mathematics", "information", "physical information"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A coarse reader

Parent card: math:concept:physical-information; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:physical-information; revision 0.1.0-draft. Setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right. Expression: $H=\log_2 M\quad\text{for M equally likely distinguishable states}$. Conditions required for a defined value (a case may test their violation): The memory has a declared finite set of readable states. The log count assumes equal probabilities and perfect discrimination of those states. Noise and energetic costs require additional physical models. Scope: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.

Case unit math:example:physical-information:case-3. Setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right. Inputs: {"description": "Four uniform wells; wells1,2 reportL and3,4 reportR."}. Result: {"conclusion": "One bit is accessible through this readout."}. Limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.

## Complete worked case

- id: math:example:physical-information:case-3
- title: A coarse reader
- role: original_guided_example
- question: A coarse reader
- setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
- assumptions:
  - Use exactly the stated case givens: Four uniform wells; wells1,2 reportL and3,4 reportR.
- inputs:
  - description: Four uniform wells; wells1,2 reportL and3,4 reportR.
- steps:
  - Item:
    - index: 1
    - expression: P(L)=P(R)=1/2
    - reason: Each category combines two equally likely states.
  - Item:
    - index: 2
    - expression: Readout entropy=1 bit
    - reason: The reader reports only one binary distinction.
- result:
  - conclusion: One bit is accessible through this readout.
- interpretation: Physical possibilities and reported information are different quantities.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: One bit is accessible through this readout.
- limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The memory has a declared finite set of readable states.
  - The log count assumes equal probabilities and perfect discrimination of those states.
  - Noise and energetic costs require additional physical models.

## Written exploration recipe

- component id: component:physical-information
- renderer id: physical-information-visual-model
- renderer version: 1
- model id: physical-information-visual-model
- model revision: 1
- expression id: ast:physical-information:expression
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
      - case-1: A binary memory
      - case-2: Four readable wells
      - case-3: A coarse reader
      - case-4: An uninformative reader
      - case-5: A reversible logical change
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
  - No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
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

- Source ID: source:local-completion:physical-information. [Original offline authoring: Physical information](). Locator: content/planning/local-systems-completion.json · physical-information. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
