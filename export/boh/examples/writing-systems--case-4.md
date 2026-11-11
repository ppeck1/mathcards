---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:writing-systems:case-4", "id": "math:example:writing-systems:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:writing-systems", "example_id": "math:example:writing-systems:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "dad45ad9e808298d5f4c88a68dbf04146d3eefdbfc81b64df24b9a5483d4cf1b"}, "purpose": "What does a written mark represent, and which units are being counted?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "dad45ad9e808298d5f4c88a68dbf04146d3eefdbfc81b64df24b9a5483d4cf1b", "status": "draft", "title": "Stored units versus displayed units", "topics": ["mathematics", "information", "writing systems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Stored units versus displayed units

Parent card: math:concept:writing-systems; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:writing-systems; revision 0.1.0-draft. Setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it. Expression: $\text{fixed-length strings}=B^n$. Conditions required for a defined value (a case may test their violation): The combinatorial examples use two invented marks, not a reconstruction of a natural writing system. Each position is independently allowed to use either mark. Code-point and grapheme examples use the stated segmentation convention. Scope: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.

Case unit math:example:writing-systems:case-4. Setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it. Inputs: {"description": "Store e followed by a combining acute accent; treat the pair as one grapheme."}. Result: {"conclusion": "Two code points, one grapheme under this rule."}. Limits: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.

## Complete worked case

- id: math:example:writing-systems:case-4
- title: Stored units versus displayed units
- role: original_guided_example
- question: Stored units versus displayed units
- setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it.
- assumptions:
  - Use exactly the stated case givens: Store e followed by a combining acute accent; treat the pair as one grapheme.
- inputs:
  - description: Store e followed by a combining acute accent; treat the pair as one grapheme.
- steps:
  - Item:
    - index: 1
    - expression: There are2 code points
    - reason: The storage representation has two encoded elements.
  - Item:
    - index: 2
    - expression: The specified grapheme rule groups them into1 displayed unit
    - reason: Segmentation uses a different unit of analysis.
- result:
  - conclusion: Two code points, one grapheme under this rule.
- interpretation: Length claims must say what they count.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Two code points, one grapheme under this rule.
- limits: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The combinatorial examples use two invented marks, not a reconstruction of a natural writing system.
  - Each position is independently allowed to use either mark.
  - Code-point and grapheme examples use the stated segmentation convention.

## Written exploration recipe

- component id: component:writing-systems
- renderer id: writing-systems-visual-model
- renderer version: 1
- model id: writing-systems-visual-model
- model revision: 1
- expression id: ast:writing-systems:expression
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
      - case-1: Two positions
      - case-2: Several permitted lengths
      - case-3: Order changes interpretation
      - case-4: Stored units versus displayed units
      - case-5: One mark, several meanings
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
  - The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.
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

- Source ID: source:local-completion:writing-systems. [Original offline authoring: Writing systems](). Locator: content/planning/local-systems-completion.json · writing-systems. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
