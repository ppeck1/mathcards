---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:dictionaries:case-5", "id": "math:example:dictionaries:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:dictionaries", "example_id": "math:example:dictionaries:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2cc71f50006f158071f211b7bfce1333a6341668562658ddf68b82054cfd1d55"}, "purpose": "Why does looking up a word return choices rather than one universal meaning?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2cc71f50006f158071f211b7bfce1333a6341668562658ddf68b82054cfd1d55", "status": "draft", "title": "An absent specialist word", "topics": ["mathematics", "information", "dictionaries"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An absent specialist word

Parent card: math:concept:dictionaries; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:dictionaries; revision 0.1.0-draft. Setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged. Expression: $D(w)\subseteq S$. Conditions required for a defined value (a case may test their violation): The seven-entry dictionary and its senses are fictional examples. Search complexity examples assume distinct sorted headwords and balanced binary comparison. An absent entry does not prove a word or usage does not exist. Scope: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.

Case unit math:example:dictionaries:case-5. Setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged. Inputs: {"description": "A general reference omits one technical term included in a specialist reference."}. Result: {"conclusion": "Missing entry is a coverage limit."}. Limits: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.

## Complete worked case

- id: math:example:dictionaries:case-5
- title: An absent specialist word
- role: original_guided_example
- question: An absent specialist word
- setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged.
- assumptions:
  - Use exactly the stated case givens: A general reference omits one technical term included in a specialist reference.
- inputs:
  - description: A general reference omits one technical term included in a specialist reference.
- steps:
  - Item:
    - index: 1
    - expression: The inclusion policies differ
    - reason: The collections answer different editorial needs.
  - Item:
    - index: 2
    - expression: Absence from one is not a logical denial of the other’s definition
    - reason: Scope must be read before comparing coverage.
- result:
  - conclusion: Missing entry is a coverage limit.
- interpretation: A dictionary is a curated reference, not an exhaustive proof of language.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Missing entry is a coverage limit.
- limits: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The seven-entry dictionary and its senses are fictional examples.
  - Search complexity examples assume distinct sorted headwords and balanced binary comparison.
  - An absent entry does not prove a word or usage does not exist.

## Written exploration recipe

- component id: component:dictionaries
- renderer id: dictionaries-visual-model
- renderer version: 1
- model id: dictionaries-visual-model
- model revision: 1
- expression id: ast:dictionaries:expression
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
      - case-1: Two senses
      - case-2: Search seven headwords
      - case-3: Normalization can lose meaning
      - case-4: Synonyms share a destination
      - case-5: An absent specialist word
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
  - These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.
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

- Source ID: source:local-completion:dictionaries. [Original offline authoring: Dictionaries](). Locator: content/planning/local-systems-completion.json · dictionaries. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
