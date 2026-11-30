---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:space-filling-curves", "id": "math:concept:space-filling-curves", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:space-filling-curves", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8c67c8b4801839c1a79e47acca1fd1bd5e73dcc0c0219507e023feae625e0960"}, "purpose": "How can successively finer paths lead to a curve covering a square?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8c67c8b4801839c1a79e47acca1fd1bd5e73dcc0c0219507e023feae625e0960", "status": "draft", "title": "Space-filling curves", "topics": ["mathematics", "geometry", "space filling curves"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Space-filling curves

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:space-filling-curves; revision 0.1.0-draft. Setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve. Expression: $2^n\times2^n\text{ cells},\quad N_n=4^n,\quad L_n=(4^n-1)2^{-n}$. Conditions required for a defined value (a case may test their violation): The unit square is subdivided into equal square cells. The Hilbert ordering visits each cell once with successive centers sharing a cell edge. The displayed path length counts center-to-center links only. Onto-ness and continuity of the limiting construction require proofs beyond counting cells. Scope: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.

## Schema Version

0.1.0

## Id

math:concept:space-filling-curves

## Slug

space-filling-curves

## Type

concept

## Title

Space-filling curves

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

- space filling curves

## Branches

- geometry

## Expressive Job

- describe
- relate
- reason

## Purpose

How can successively finer paths lead to a curve covering a square?

## Meaning

A space-filling curve is a continuous map from an interval onto a two-dimensional region such as the unit square. Recursive grid paths can illustrate approximations to a Hilbert-type construction. No finite polygonal approximation fills the square, and the limiting map cannot be one-to-one.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
  - math:concept:limit
- depth:
  []

## Definition

- setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
- formal latex: 2^n\times2^n\text{ cells},\quad N_n=4^n,\quad L_n=(4^n-1)2^{-n}
- signature:
  - n: nonnegative refinement level
  - N n: number of visited cells
  - L n: length of the center-to-center finite path
- conditions:
  - The unit square is subdivided into equal square cells.
  - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
  - The displayed path length counts center-to-center links only.
  - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
- domain notes: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:space-filling-curves

## Grammar

- pronunciation: Space-filling curves
- expression latex: 2^n\times2^n\text{ cells},\quad N_n=4^n,\quad L_n=(4^n-1)2^{-n}
- formation rule: A space-filling curve is a continuous map from an interval onto a two-dimensional region such as the unit square. Recursive grid paths can illustrate approximations to a Hilbert-type construction. No finite polygonal approximation fills the square, and the limiting map cannot be one-to-one.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: nonnegative refinement level
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N_n
    - role: number of visited cells
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: L_n
    - role: length of the center-to-center finite path
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:space-filling-curves:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: 2^n\times2^n\text{ cells},\quad N_n=4^n,\quad L_n=(4^n-1)2^{-n}
      - scope ref: scope:space-filling-curves
  - scopes:
    - Item:
      - id: scope:space-filling-curves
      - kind: guidedConcept
      - domain condition: The unit square is subdivided into equal square cells. The Hilbert ordering visits each cell once with successive centers sharing a cell edge. The displayed path length counts center-to-center links only. Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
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
  - claim: At level n there are four to the n cell centers.
  - status: author-derived guided explanation; review pending
  - conditions: The unit square is subdivided into equal square cells. The Hilbert ordering visits each cell once with successive centers sharing a cell edge. The displayed path length counts center-to-center links only. Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
  - derivation: N_n=(2^n)^2=4^n
- Item:
  - claim: One visit path has one fewer link than visited centers.
  - status: author-derived guided explanation; review pending
  - conditions: The unit square is subdivided into equal square cells. The Hilbert ordering visits each cell once with successive centers sharing a cell edge. The displayed path length counts center-to-center links only. Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
  - derivation: \text{links}=4^n-1
- Item:
  - claim: Each link has length two to the minus n, but its finite union of segments still has zero planar area.
  - status: author-derived guided explanation; review pending
  - conditions: The unit square is subdivided into equal square cells. The Hilbert ordering visits each cell once with successive centers sharing a cell edge. The displayed path length counts center-to-center links only. Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
  - derivation: L_n=(4^n-1)/2^n

## Examples

- Item:
  - id: math:example:space-filling-curves:case-1
  - title: A single cell
  - role: original_guided_example
  - question: A single cell
  - setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
  - assumptions:
    - Use exactly the stated case givens: Level n = 0 has a 1 by 1 grid.
  - inputs:
    - description: Level n = 0 has a 1 by 1 grid.
  - steps:
    - Item:
      - index: 1
      - expression: N_0=1,\quad\text{links}=0
      - reason: Count the centers and consecutive links.
    - Item:
      - index: 2
      - expression: L_0=0
      - reason: One center gives no travel segment.
  - result:
    - conclusion: L_0=0
  - interpretation: One center gives no travel segment.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: L_0=0
  - limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The unit square is subdivided into equal square cells.
    - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
    - The displayed path length counts center-to-center links only.
    - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
- Item:
  - id: math:example:space-filling-curves:case-2
  - title: A two-by-two grid
  - role: original_guided_example
  - question: A two-by-two grid
  - setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
  - assumptions:
    - Use exactly the stated case givens: Level n = 1 uses cell width 1/2.
  - inputs:
    - description: Level n = 1 uses cell width 1/2.
  - steps:
    - Item:
      - index: 1
      - expression: N_1=4,\quad\text{links}=3
      - reason: Multiply three links by the half-unit spacing.
    - Item:
      - index: 2
      - expression: L_1=3/2
      - reason: The finite path visits four cells without filling their interiors.
  - result:
    - conclusion: L_1=3/2
  - interpretation: The finite path visits four cells without filling their interiors.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: L_1=3/2
  - limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The unit square is subdivided into equal square cells.
    - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
    - The displayed path length counts center-to-center links only.
    - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
- Item:
  - id: math:example:space-filling-curves:case-3
  - title: A four-by-four grid
  - role: original_guided_example
  - question: A four-by-four grid
  - setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
  - assumptions:
    - Use exactly the stated case givens: Level n = 2 uses cell width 1/4.
  - inputs:
    - description: Level n = 2 uses cell width 1/4.
  - steps:
    - Item:
      - index: 1
      - expression: N_2=16,\quad\text{links}=15
      - reason: Multiply fifteen links by one quarter.
    - Item:
      - index: 2
      - expression: L_2=15/4
      - reason: Finer visitation adds links while shrinking each spacing.
  - result:
    - conclusion: L_2=15/4
  - interpretation: Finer visitation adds links while shrinking each spacing.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: L_2=15/4
  - limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The unit square is subdivided into equal square cells.
    - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
    - The displayed path length counts center-to-center links only.
    - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
- Item:
  - id: math:example:space-filling-curves:case-4
  - title: An eight-by-eight grid
  - role: original_guided_example
  - question: An eight-by-eight grid
  - setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
  - assumptions:
    - Use exactly the stated case givens: Level n = 3 uses cell width 1/8.
  - inputs:
    - description: Level n = 3 uses cell width 1/8.
  - steps:
    - Item:
      - index: 1
      - expression: N_3=64,\quad\text{links}=63
      - reason: Count cells before measuring travel length.
    - Item:
      - index: 2
      - expression: L_3=63/8
      - reason: A dense-looking finite trace is still only a finite path.
  - result:
    - conclusion: L_3=63/8
  - interpretation: A dense-looking finite trace is still only a finite path.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: L_3=63/8
  - limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The unit square is subdivided into equal square cells.
    - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
    - The displayed path length counts center-to-center links only.
    - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.
- Item:
  - id: math:example:space-filling-curves:case-5
  - title: A sixteen-by-sixteen grid
  - role: original_guided_example
  - question: A sixteen-by-sixteen grid
  - setting: A scanner visits the center of every small cell in a square grid. Refine the grid and connect neighboring cell centers in a recursively compatible Hilbert order; distinguish the growing finite visit list from the limiting continuous curve.
  - assumptions:
    - Use exactly the stated case givens: Level n = 4 uses cell width 1/16.
  - inputs:
    - description: Level n = 4 uses cell width 1/16.
  - steps:
    - Item:
      - index: 1
      - expression: N_4=256,\quad\text{links}=255
      - reason: Keep cell visitation distinct from point coverage.
    - Item:
      - index: 2
      - expression: L_4=255/16
      - reason: Grid coverage means every cell is visited, not that the finite path contains every point.
  - result:
    - conclusion: L_4=255/16
  - interpretation: Grid coverage means every cell is visited, not that the finite path contains every point.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: L_4=255/16
  - limits: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The unit square is subdivided into equal square cells.
    - The Hilbert ordering visits each cell once with successive centers sharing a cell edge.
    - The displayed path length counts center-to-center links only.
    - Onto-ness and continuity of the limiting construction require proofs beyond counting cells.

## Glossary

- Item:
  - id: local-space-filling-curves-surjection
  - title: Surjection
  - definition: A map whose image includes every point of its target.
  - example: A space-filling map is onto the square.
  - symbols:
    []
- Item:
  - id: local-space-filling-curves-refinement-level
  - title: Refinement level
  - definition: The number of recursive subdivisions used in a finite approximation.
  - example: Level two uses sixteen equal cells.
  - symbols:
    []
- Item:
  - id: local-space-filling-curves-polygonal-approximation
  - title: Polygonal approximation
  - definition: A finite path made from straight segments that approximates a limiting curve.
  - example: Connecting the sixteen cell centers gives a polygonal approximation.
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
- Item:
  - target: math:concept:limit
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:space-filling-curves
- renderer id: space-filling-curves-visual-model
- renderer version: 1
- model id: space-filling-curves-visual-model
- model revision: 1
- expression id: ast:space-filling-curves:expression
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
      - case-1: A single cell
      - case-2: A two-by-two grid
      - case-3: A four-by-four grid
      - case-4: An eight-by-eight grid
      - case-5: A sixteen-by-sixteen grid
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
  - The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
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
  - prompt: How can successively finer paths lead to a curve covering a square?
  - answer: A space-filling curve is a continuous map from an interval onto a two-dimensional region such as the unit square. Recursive grid paths can illustrate approximations to a Hilbert-type construction. No finite polygonal approximation fills the square, and the limiting map cannot be one-to-one.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A single cell
  - mapping: One center gives no travel segment.
  - limitations: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - evidence kind: constructed_example
  - example ref: math:example:space-filling-curves:case-1
- Item:
  - context: A two-by-two grid
  - mapping: The finite path visits four cells without filling their interiors.
  - limitations: The finite cell counts do not prove the existence or continuity of a space-filling limit, nor do they make any finite path have positive planar area.
  - evidence kind: constructed_example
  - example ref: math:example:space-filling-curves:case-2

## Source Refs

- source:local-completion:space-filling-curves

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:space-filling-curves. [Original offline authoring: Space-filling curves](). Locator: content/planning/local-math-completion.json · space-filling-curves. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
