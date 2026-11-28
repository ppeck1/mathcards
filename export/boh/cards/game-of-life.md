---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:game-of-life", "id": "math:concept:game-of-life", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:game-of-life", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9572693ab7a2ac25eadb6c3d31082c69760cf855af45d22d99f5cebf00b8e15d"}, "purpose": "How can the same local rule create stillness, oscillation, and disappearance?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9572693ab7a2ac25eadb6c3d31082c69760cf855af45d22d99f5cebf00b8e15d", "status": "draft", "title": "Game of Life", "topics": ["mathematics", "dynamics", "game of life"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Game of Life

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:game-of-life; revision 0.1.0-draft. Setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous. Expression: $s_{t+1}=1\iff(n_t=3)\ \text{or}\ (s_t=1\text{ and }n_t=2)$. Conditions required for a defined value (a case may test their violation): The grid is infinite, with only finitely many initially live cells in these examples. Every update uses the same previous generation. The eight neighbors exclude the cell itself. Coordinates below are integer grid coordinates. Scope: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.

## Schema Version

0.1.0

## Id

math:concept:game-of-life

## Slug

game-of-life

## Type

concept

## Title

Game of Life

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- game of life

## Branches

- dynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can the same local rule create stillness, oscillation, and disappearance?

## Meaning

Conway’s Game of Life updates every cell of a square lattice simultaneously. A dead cell is born with exactly three live neighbors; a live cell survives with two or three. All other cells become or stay dead. Neighbor counts use the eight surrounding cells from the previous generation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
- depth:
  []

## Definition

- setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous.
- formal latex: s_{t+1}=1\iff(n_t=3)\ \text{or}\ (s_t=1\text{ and }n_t=2)
- signature:
  - s t: binary cell-state function at time t when supplied grid coordinates; s_t alone denotes the selected cell state
  - n t: eight-neighbor count function at time t when supplied grid coordinates; n_t alone denotes the selected cell count
  - s {t+1}: binary state of the selected cell in the next simultaneous generation
- conditions:
  - The grid is infinite, with only finitely many initially live cells in these examples.
  - Every update uses the same previous generation.
  - The eight neighbors exclude the cell itself.
  - Coordinates below are integer grid coordinates.
- domain notes: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:game-of-life

## Grammar

- pronunciation: Game of Life
- expression latex: s_{t+1}=1\iff(n_t=3)\ \text{or}\ (s_t=1\text{ and }n_t=2)
- formation rule: Conway’s Game of Life updates every cell of a square lattice simultaneously. A dead cell is born with exactly three live neighbors; a live cell survives with two or three. All other cells become or stay dead. Neighbor counts use the eight surrounding cells from the previous generation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: s_t
    - role: binary cell-state function at time t when supplied grid coordinates; s_t alone denotes the selected cell state
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_t
    - role: eight-neighbor count function at time t when supplied grid coordinates; n_t alone denotes the selected cell count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: s_{t+1}
    - role: binary state of the selected cell in the next simultaneous generation
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:game-of-life:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: s_{t+1}=1\iff(n_t=3)\ \text{or}\ (s_t=1\text{ and }n_t=2)
      - scope ref: scope:game-of-life
  - scopes:
    - Item:
      - id: scope:game-of-life
      - kind: guidedConcept
      - domain condition: The grid is infinite, with only finitely many initially live cells in these examples. Every update uses the same previous generation. The eight neighbors exclude the cell itself. Coordinates below are integer grid coordinates.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: Read all eight old neighbor states.
  - status: author-derived guided explanation; review pending
  - conditions: The grid is infinite, with only finitely many initially live cells in these examples. Every update uses the same previous generation. The eight neighbors exclude the cell itself. Coordinates below are integer grid coordinates.
  - derivation: n_t\in\{0,1,\ldots,8\}
- Item:
  - claim: Three neighbors cause birth; two sustain an already live cell.
  - status: author-derived guided explanation; review pending
  - conditions: The grid is infinite, with only finitely many initially live cells in these examples. Every update uses the same previous generation. The eight neighbors exclude the cell itself. Coordinates below are integer grid coordinates.
  - derivation: n_t=3\text{ or }(s_t=1\land n_t=2)
- Item:
  - claim: Write the new generation only after every old-state count is complete.
  - status: author-derived guided explanation; review pending
  - conditions: The grid is infinite, with only finitely many initially live cells in these examples. Every update uses the same previous generation. The eight neighbors exclude the cell itself. Coordinates below are integer grid coordinates.
  - derivation: \text{all }s_{t+1}\text{ use only states at }t

## Examples

- Item:
  - id: math:example:game-of-life:case-1
  - title: An isolated lamp
  - role: original_guided_example
  - question: An isolated lamp
  - setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous.
  - assumptions:
    - Use exactly the stated case givens: Only cell (0,0) is live.
  - inputs:
    - description: Only cell (0,0) is live.
  - steps:
    - Item:
      - index: 1
      - expression: s_t(0,0)=1,\quad n_t(0,0)=0
      - reason: Count all affected neighborhoods.
    - Item:
      - index: 2
      - expression: \text{next generation is empty}
      - reason: No dead cell has three neighbors and the isolated cell cannot survive.
  - result:
    - conclusion: \text{next generation is empty}
  - interpretation: No dead cell has three neighbors and the isolated cell cannot survive.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{next generation is empty}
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
- Item:
  - id: math:example:game-of-life:case-2
  - title: A stable block
  - role: original_guided_example
  - question: A stable block
  - setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous.
  - assumptions:
    - Use exactly the stated case givens: Live cells are (0,0),(1,0),(0,1),(1,1).
  - inputs:
    - description: Live cells are (0,0),(1,0),(0,1),(1,1).
  - steps:
    - Item:
      - index: 1
      - expression: \text{each live cell has }3\text{ live neighbors; outside cells have at most }2
      - reason: Check survival and absence of exterior births.
    - Item:
      - index: 2
      - expression: \text{the four-cell block is unchanged}
      - reason: The block is a still life under the simultaneous rule.
  - result:
    - conclusion: \text{the four-cell block is unchanged}
  - interpretation: The block is a still life under the simultaneous rule.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{the four-cell block is unchanged}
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
- Item:
  - id: math:example:game-of-life:case-3
  - title: A blinker turns
  - role: original_guided_example
  - question: A blinker turns
  - setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous.
  - assumptions:
    - Use exactly the stated case givens: Live cells are (-1,0),(0,0),(1,0).
  - inputs:
    - description: Live cells are (-1,0),(0,0),(1,0).
  - steps:
    - Item:
      - index: 1
      - expression: n_t(0,0)=2,\quad n_t(0,1)=n_t(0,-1)=3
      - reason: Apply neighbor counts to the horizontal triple.
    - Item:
      - index: 2
      - expression: \text{next live cells are }(0,-1),(0,0),(0,1)
      - reason: The center survives and the two new endpoints are born.
  - result:
    - conclusion: \text{next live cells are }(0,-1),(0,0),(0,1)
  - interpretation: The center survives and the two new endpoints are born.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{next live cells are }(0,-1),(0,0),(0,1)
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
- Item:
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
- Item:
  - id: math:example:game-of-life:case-5
  - title: An empty board
  - role: original_guided_example
  - question: An empty board
  - setting: An LED board applies one update rule to a starting pattern. Follow the neighborhood counts before allowing any lamp to change, so the update is genuinely simultaneous.
  - assumptions:
    - Use exactly the stated case givens: No cells are live.
  - inputs:
    - description: No cells are live.
  - steps:
    - Item:
      - index: 1
      - expression: n_t=0\text{ for every cell}
      - reason: No cell satisfies the three-neighbor birth condition.
    - Item:
      - index: 2
      - expression: \text{the next generation is empty}
      - reason: The empty configuration is fixed.
  - result:
    - conclusion: \text{the next generation is empty}
  - interpretation: The empty configuration is fixed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{the next generation is empty}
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

## Glossary

- Item:
  - id: local-game-of-life-cellular-automaton
  - title: Cellular automaton
  - definition: A system of discrete sites updated by a shared local rule in discrete time.
  - example: Life uses a binary state at each square-grid cell.
  - symbols:
    []
- Item:
  - id: local-game-of-life-still-life
  - title: Still life
  - definition: A Life pattern unchanged by one complete update.
  - example: A two-by-two live block is a still life.
  - symbols:
    []
- Item:
  - id: local-game-of-life-oscillator
  - title: Oscillator
  - definition: A pattern that repeats after a positive number of updates.
  - example: The three-cell blinker has least period two.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:recurrence
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How can the same local rule create stillness, oscillation, and disappearance?
  - answer: Conway’s Game of Life updates every cell of a square lattice simultaneously. A dead cell is born with exactly three live neighbors; a live cell survives with two or three. All other cells become or stay dead. Neighbor counts use the eight surrounding cells from the previous generation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: An isolated lamp
  - mapping: No dead cell has three neighbors and the isolated cell cannot survive.
  - limitations: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.
  - evidence kind: constructed_example
  - example ref: math:example:game-of-life:case-1
- Item:
  - context: A stable block
  - mapping: The block is a still life under the simultaneous rule.
  - limitations: The examples establish behavior only for the stated patterns. A finite clipped display needs explicit boundary rules and must not silently wrap the infinite-grid examples.
  - evidence kind: constructed_example
  - example ref: math:example:game-of-life:case-2

## Source Refs

- source:local-completion:game-of-life

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:game-of-life. [Original offline authoring: Game of Life](). Locator: content/planning/local-math-completion.json · game-of-life. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
