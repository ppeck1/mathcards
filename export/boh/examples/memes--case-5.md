---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:memes:case-5", "id": "math:example:memes:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:memes", "example_id": "math:example:memes:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e54dbf071963fc81df2d40d60d5aeffe3fc4b265cdb6442a69105de245eb26e7"}, "purpose": "What must be defined before a cultural-copying model can be counted?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e54dbf071963fc81df2d40d60d5aeffe3fc4b265cdb6442a69105de245eb26e7", "status": "draft", "title": "Redefine the unit", "topics": ["mathematics", "information", "memes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Redefine the unit

Parent card: math:concept:memes; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:memes; revision 0.1.0-draft. Setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law. Expression: $p'=(1-m)p+mq$. Conditions required for a defined value (a case may test their violation): The population is represented by proportions, not an explicit stochastic individual process. All proportions and m lie between zero and one. The copying rule is assumed; it is not a validated theory of real cultural spread. Scope: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.

Case unit math:example:memes:case-5. Setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law. Inputs: {"description": "Ten observations: four exact phrases and three altered versions."}. Result: {"conclusion": "Two defensible definitions yield different proportions."}. Limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.

## Complete worked case

- id: math:example:memes:case-5
- title: Redefine the unit
- role: original_guided_example
- question: Redefine the unit
- setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
- assumptions:
  - Use exactly the stated case givens: Ten observations: four exact phrases and three altered versions.
- inputs:
  - description: Ten observations: four exact phrases and three altered versions.
- steps:
  - Item:
    - index: 1
    - expression: Exact-match definition counts4/10=0.4
    - reason: Only literal matches qualify.
  - Item:
    - index: 2
    - expression: Family definition counts7/10=0.7
    - reason: Including modified versions changes the operational unit.
- result:
  - conclusion: Two defensible definitions yield different proportions.
- interpretation: Define the unit before claiming a measured rate of cultural transmission.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Two defensible definitions yield different proportions.
- limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The population is represented by proportions, not an explicit stochastic individual process.
  - All proportions and m lie between zero and one.
  - The copying rule is assumed; it is not a validated theory of real cultural spread.

## Written exploration recipe

- component id: component:memes
- renderer id: memes-visual-model
- renderer version: 1
- model id: memes-visual-model
- model revision: 1
- expression id: ast:memes:expression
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
      - case-1: A partial mixture
      - case-2: No copying
      - case-3: Complete replacement
      - case-4: Matching pools
      - case-5: Redefine the unit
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
  - The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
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

- Source ID: source:local-completion:memes. [Original offline authoring: Memes](). Locator: content/planning/local-systems-completion.json · memes. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
