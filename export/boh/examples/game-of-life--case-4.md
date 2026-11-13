---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:game-of-life:case-4", "id": "math:example:game-of-life:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:game-of-life", "example_id": "math:example:game-of-life:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9572693ab7a2ac25eadb6c3d31082c69760cf855af45d22d99f5cebf00b8e15d"}, "purpose": "How can the same local rule create stillness, oscillation, and disappearance?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9572693ab7a2ac25eadb6c3d31082c69760cf855af45d22d99f5cebf00b8e15d", "status": "draft", "title": "The blinker returns", "topics": ["mathematics", "dynamics", "game of life"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# The blinker returns

Parent card: math:concept:game-of-life; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:game-of-life; revision 0.1.0-draft. Setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous. Expression: $s_{t+1}=1\iff(n_t=3)\ \text{or}\ (s_t=1\text{ and }n_t=2)$. Conditions required for a defined value (a case may test their violation): The grid is infinite, with only finitely many initially live cells in these examples. Every update uses the same previous generation. The eight neighbors exclude the cell itself. Coordinates below are integer grid coordinates. Scope: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.

Case unit math:example:game-of-life:case-4. Setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous. Inputs: {"description": "Live cells are (0,-1),(0,0),(0,1)."}. Result: {"conclusion": "\\text{next live cells are }(-1,0),(0,0),(1,0)"}. Limits: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.

## Complete worked case

- id: math:example:game-of-life:case-4
- title: The blinker returns
- role: original_guided_example
- question: The blinker returns
- setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous.
- assumptions:
  - Use exactly the stated case givens: Live cells are (0,-1),(0,0),(0,1).
- inputs:
  - description: Live cells are (0,-1),(0,0),(0,1).
- steps:
  - Item:
    - index: 1
    - expression: n_t(0,0)=2,\quad n_t(-1,0)=n_t(1,0)=3
    - reason: Apply the same rule to the vertical triple.
  - Item:
    - index: 2
    - expression: \text{next live cells are }(-1,0),(0,0),(1,0)
    - reason: The two-step return makes this pattern a period-two oscillator.
- result:
  - conclusion: \text{next live cells are }(-1,0),(0,0),(1,0)
- interpretation: The two-step return makes this pattern a period-two oscillator.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{next live cells are }(-1,0),(0,0),(1,0)
- limits: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The grid is infinite, with only finitely many initially live cells in these examples.
  - Every update uses the same previous generation.
  - The eight neighbors exclude the cell itself.
  - Coordinates below are integer grid coordinates.

## Written exploration recipe

- component id: component:game-of-life
- renderer id: game-of-life-visual-model
- renderer version: 1
- model id: game-of-life-visual-model
- model revision: 1
- expression id: ast:game-of-life:expression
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
      - case-1: An isolated lamp
      - case-2: A stable block
      - case-3: A blinker turns
      - case-4: The blinker returns
      - case-5: An empty board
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
  - The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.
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

- Source ID: source:local-completion:game-of-life. [Original offline authoring: Game of Life](). Locator: content/planning/local-math-completion.json · game-of-life. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
