---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:greek-letters:case-5", "id": "math:example:greek-letters:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:greek-letters", "example_id": "math:example:greek-letters:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e984610d958fcf0f846659651985814aeb8e77d1f6f2f6e3398173cd2a413b00"}, "purpose": "Can the shape and case of a Greek letter help me read a formula?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e984610d958fcf0f846659651985814aeb8e77d1f6f2f6e3398173cd2a413b00", "status": "draft", "title": "Sigma and summation", "topics": ["mathematics", "mathematical-language", "greek letters"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Sigma and summation

Parent card: math:concept:greek-letters; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:greek-letters; revision 0.1.0-draft. Setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation. Expression: $\alpha=\pi/3,\qquad\mu=(2+4+6)/3,\qquad\Delta x=x_1-x_0$. Conditions required for a defined value (a case may test their violation): A familiar usage does not force that meaning in every subject. Case and mathematical placement matter. All angles in these calculations use radians. Scope: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.

Case unit math:example:greek-letters:case-5. Setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation. Inputs: {"description": "Add the three integers indexed 1 through 3."}. Result: {"conclusion": "\\sum_{k=1}^{3}k=6"}. Limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.

## Complete worked case

- id: math:example:greek-letters:case-5
- title: Sigma and summation
- role: original_guided_example
- question: Sigma and summation
- setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
- assumptions:
  - Use exactly the stated case givens: Add the three integers indexed 1 through 3.
- inputs:
  - description: Add the three integers indexed 1 through 3.
- steps:
  - Item:
    - index: 1
    - expression: \sum_{k=1}^{3}k=1+2+3
    - reason: Expand the indexed terms.
  - Item:
    - index: 2
    - expression: \sum_{k=1}^{3}k=6
    - reason: The large operator directs a sum; an ordinary capital letter would need its own definition.
- result:
  - conclusion: \sum_{k=1}^{3}k=6
- interpretation: The large operator directs a sum; an ordinary capital letter would need its own definition.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \sum_{k=1}^{3}k=6
- limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A familiar usage does not force that meaning in every subject.
  - Case and mathematical placement matter.
  - All angles in these calculations use radians.

## Written exploration recipe

- component id: component:greek-letters
- renderer id: greek-letters-visual-model
- renderer version: 1
- model id: greek-letters-visual-model
- model revision: 1
- expression id: ast:greek-letters:expression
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
      - case-1: An angle named alpha
      - case-2: A mean named mu
      - case-3: Uppercase delta
      - case-4: Lowercase delta
      - case-5: Sigma and summation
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
  - This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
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

- Source ID: source:local-completion:greek-letters. [Original offline authoring: Greek letters](). Locator: content/planning/local-math-completion.json · greek-letters. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
