---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:latin-square-designs", "id": "math:concept:latin-square-designs", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:latin-square-designs", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b02c7e130ec87336a70985512aedfccf3e72b84122e7150c49b42bd5769ed91a"}, "purpose": "How can two nuisance directions be blocked at once?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b02c7e130ec87336a70985512aedfccf3e72b84122e7150c49b42bd5769ed91a", "status": "draft", "title": "Latin-square designs", "topics": ["mathematics", "experimental-design", "latin square designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Latin-square designs

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:latin-square-designs; revision 0.1.0-draft. Setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label. Expression: $N=n^2,\qquad \text{each treatment occurs once per row and column}$. Conditions required for a defined value (a case may test their violation): One observation occupies each row-column cell, and n treatments are used. The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions. Appropriate randomization and independent errors are separate requirements. Scope: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.

## Schema Version

0.1.0

## Id

math:concept:latin-square-designs

## Slug

latin-square-designs

## Type

concept

## Title

Latin-square designs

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

- latin square designs

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

How can two nuisance directions be blocked at once?

## Meaning

A Latin-square layout places each treatment exactly once in every row and every column. It can separate additive treatment, row and column effects with relatively few cells, but it does not separately identify arbitrary interactions among those effects.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:randomized-block-design
  - math:concept:one-way-anova
- depth:
  []

## Definition

- setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
- formal latex: N=n^2,\qquad \text{each treatment occurs once per row and column}
- signature:
  - n: number of rows, columns and treatment labels
  - N: number of experimental cells
- conditions:
  - One observation occupies each row-column cell, and n treatments are used.
  - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
  - Appropriate randomization and independent errors are separate requirements.
- domain notes: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:latin-square-designs

## Grammar

- pronunciation: Latin-square designs
- expression latex: N=n^2,\qquad \text{each treatment occurs once per row and column}
- formation rule: A Latin-square layout places each treatment exactly once in every row and every column. It can separate additive treatment, row and column effects with relatively few cells, but it does not separately identify arbitrary interactions among those effects.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: number of rows, columns and treatment labels
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N
    - role: number of experimental cells
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:latin-square-designs:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: N=n^2,\qquad \text{each treatment occurs once per row and column}
      - scope ref: scope:latin-square-designs
  - scopes:
    - Item:
      - id: scope:latin-square-designs
      - kind: guidedConcept
      - domain condition: One observation occupies each row-column cell, and n treatments are used. The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions. Appropriate randomization and independent errors are separate requirements.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: Each row contains every treatment once.
  - status: author-derived guided explanation; review pending
  - conditions: One observation occupies each row-column cell, and n treatments are used. The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions. Appropriate randomization and independent errors are separate requirements.
  - derivation: \text{row count per treatment}=1
- Item:
  - claim: Each column also contains every treatment once.
  - status: author-derived guided explanation; review pending
  - conditions: One observation occupies each row-column cell, and n treatments are used. The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions. Appropriate randomization and independent errors are separate requirements.
  - derivation: \text{column count per treatment}=1
- Item:
  - claim: Across n rows each treatment receives n cells.
  - status: author-derived guided explanation; review pending
  - conditions: One observation occupies each row-column cell, and n treatments are used. The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions. Appropriate randomization and independent errors are separate requirements.
  - derivation: N=n^2,\quad R_{\mathrm{treatment}}=n

## Examples

- Item:
  - id: math:example:latin-square-designs:case-1
  - title: 2 × 2 treatment layout
  - role: original_guided_example
  - question: 2 × 2 treatment layout
  - setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
  - assumptions:
    - Use exactly the stated case givens: 2 row blocks, 2 column blocks and 2 treatment labels; cyclic layout rows: 1,2; 2,1.
  - inputs:
    - description: 2 row blocks, 2 column blocks and 2 treatment labels; cyclic layout rows: 1,2; 2,1.
  - steps:
    - Item:
      - index: 1
      - expression: N=2^2=4
      - reason: Count the experimental cells.
    - Item:
      - index: 2
      - expression: R_{\mathrm{per\ treatment}}=2
      - reason: Each treatment occurs exactly once in each of the n rows and n columns.
  - result:
    - conclusion: 4 cells; each treatment appears 2 times.
  - interpretation: The cyclic arrangement establishes the Latin-square incidence property. An actual experiment would randomize permitted row, column and treatment permutations; this pattern alone is not a randomized study.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 4 cells; each treatment appears 2 times.
  - limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One observation occupies each row-column cell, and n treatments are used.
    - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
    - Appropriate randomization and independent errors are separate requirements.
- Item:
  - id: math:example:latin-square-designs:case-2
  - title: 3 × 3 treatment layout
  - role: original_guided_example
  - question: 3 × 3 treatment layout
  - setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
  - assumptions:
    - Use exactly the stated case givens: 3 row blocks, 3 column blocks and 3 treatment labels; cyclic layout rows: 1,2,3; 2,3,1; 3,1,2.
  - inputs:
    - description: 3 row blocks, 3 column blocks and 3 treatment labels; cyclic layout rows: 1,2,3; 2,3,1; 3,1,2.
  - steps:
    - Item:
      - index: 1
      - expression: N=3^2=9
      - reason: Count the experimental cells.
    - Item:
      - index: 2
      - expression: R_{\mathrm{per\ treatment}}=3
      - reason: Each treatment occurs exactly once in each of the n rows and n columns.
  - result:
    - conclusion: 9 cells; each treatment appears 3 times.
  - interpretation: The cyclic arrangement establishes the Latin-square incidence property. An actual experiment would randomize permitted row, column and treatment permutations; this pattern alone is not a randomized study.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 9 cells; each treatment appears 3 times.
  - limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One observation occupies each row-column cell, and n treatments are used.
    - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
    - Appropriate randomization and independent errors are separate requirements.
- Item:
  - id: math:example:latin-square-designs:case-3
  - title: 4 × 4 treatment layout
  - role: original_guided_example
  - question: 4 × 4 treatment layout
  - setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
  - assumptions:
    - Use exactly the stated case givens: 4 row blocks, 4 column blocks and 4 treatment labels; cyclic layout rows: 1,2,3,4; 2,3,4,1; 3,4,1,2; 4,1,2,3.
  - inputs:
    - description: 4 row blocks, 4 column blocks and 4 treatment labels; cyclic layout rows: 1,2,3,4; 2,3,4,1; 3,4,1,2; 4,1,2,3.
  - steps:
    - Item:
      - index: 1
      - expression: N=4^2=16
      - reason: Count the experimental cells.
    - Item:
      - index: 2
      - expression: R_{\mathrm{per\ treatment}}=4
      - reason: Each treatment occurs exactly once in each of the n rows and n columns.
  - result:
    - conclusion: 16 cells; each treatment appears 4 times.
  - interpretation: The cyclic arrangement establishes the Latin-square incidence property. An actual experiment would randomize permitted row, column and treatment permutations; this pattern alone is not a randomized study.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 16 cells; each treatment appears 4 times.
  - limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One observation occupies each row-column cell, and n treatments are used.
    - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
    - Appropriate randomization and independent errors are separate requirements.
- Item:
  - id: math:example:latin-square-designs:case-4
  - title: Spot a failed column condition
  - role: original_guided_example
  - question: Spot a failed column condition
  - setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
  - assumptions:
    - Use exactly the stated case givens: Candidate 3×3 rows are (1,2,3), (1,2,3), (2,3,1).
  - inputs:
    - description: Candidate 3×3 rows are (1,2,3), (1,2,3), (2,3,1).
  - steps:
    - Item:
      - index: 1
      - expression: \text{row 1 contains }1,2,3\text{ once each}
      - reason: A valid row alone is insufficient.
    - Item:
      - index: 2
      - expression: \text{column 1}=(1,1,2)
      - reason: The first column repeats label 1 and omits label 3.
  - result:
    - conclusion: This candidate is not a Latin square.
  - interpretation: Both row and column incidence conditions must hold; treatment totals or one attractive row do not certify the layout.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: This candidate is not a Latin square.
  - limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One observation occupies each row-column cell, and n treatments are used.
    - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
    - Appropriate randomization and independent errors are separate requirements.
- Item:
  - id: math:example:latin-square-designs:case-5
  - title: Relabel a valid square
  - role: original_guided_example
  - question: Relabel a valid square
  - setting: A fictional tabletop study uses rows for bench positions and columns for time slots. Treatment labels are arranged so neither nuisance direction systematically favors one label.
  - assumptions:
    - Use exactly the stated case givens: Start from rows (1,2,3), (2,3,1), (3,1,2); consistently relabel treatments 1→A, 2→C, 3→B.
  - inputs:
    - description: Start from rows (1,2,3), (2,3,1), (3,1,2); consistently relabel treatments 1→A, 2→C, 3→B.
  - steps:
    - Item:
      - index: 1
      - expression: (1,2,3)\mapsto(A,C,B)
      - reason: Apply the same one-to-one label mapping everywhere.
    - Item:
      - index: 2
      - expression: \text{new rows }(A,C,B),(C,B,A),(B,A,C)
      - reason: Check that every row and column still contains A, B and C once.
  - result:
    - conclusion: The relabeled square preserves the Latin incidence property.
  - interpretation: A permitted relabeling can be part of a declared randomization scheme, but an arbitrary displayed relabeling is not proof that random assignment occurred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The relabeled square preserves the Latin incidence property.
  - limits: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One observation occupies each row-column cell, and n treatments are used.
    - The simple analysis assumes additive row, column and treatment effects without estimable arbitrary interactions.
    - Appropriate randomization and independent errors are separate requirements.

## Glossary

- Item:
  - id: local-latin-square-designs-latin-incidence
  - title: Latin-square incidence
  - definition: An arrangement where every treatment label occurs once in each row and column.
  - example: A 3×3 layout can use rows 1,2,3; 2,3,1; 3,1,2.
  - symbols:
    []
- Item:
  - id: local-latin-square-designs-row-block
  - title: Row block
  - definition: A collection of experimental cells sharing one nuisance condition.
  - example: All cells in one bench-position row share that row block.
  - symbols:
    []
- Item:
  - id: local-latin-square-designs-additive-effects
  - title: Additive effects
  - definition: A model in which separate contributions add without interaction terms.
  - example: A row shift is assumed the same across treatment labels in the simple analysis.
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
  - target: math:concept:randomized-block-design
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:one-way-anova
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:latin-square-designs
- renderer id: latin-square-designs-visual-model
- renderer version: 1
- model id: latin-square-designs-visual-model
- model revision: 1
- expression id: ast:latin-square-designs:expression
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
      - case-1: 2 × 2 treatment layout
      - case-2: 3 × 3 treatment layout
      - case-3: 4 × 4 treatment layout
      - case-4: Spot a failed column condition
      - case-5: Relabel a valid square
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
  - An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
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
  - prompt: How can two nuisance directions be blocked at once?
  - answer: A Latin-square layout places each treatment exactly once in every row and every column. It can separate additive treatment, row and column effects with relatively few cells, but it does not separately identify arbitrary interactions among those effects.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 2 × 2 treatment layout
  - mapping: The cyclic arrangement establishes the Latin-square incidence property. An actual experiment would randomize permitted row, column and treatment permutations; this pattern alone is not a randomized study.
  - limitations: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - evidence kind: constructed_example
  - example ref: math:example:latin-square-designs:case-1
- Item:
  - context: 3 × 3 treatment layout
  - mapping: The cyclic arrangement establishes the Latin-square incidence property. An actual experiment would randomize permitted row, column and treatment permutations; this pattern alone is not a randomized study.
  - limitations: An attractive arrangement is not itself evidence of successful randomization. Latin squares cannot estimate every treatment-by-block interaction from one observation per cell.
  - evidence kind: constructed_example
  - example ref: math:example:latin-square-designs:case-2

## Source Refs

- source:local-completion:latin-square-designs

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:latin-square-designs. [Original offline authoring: Latin-square designs](). Locator: content/planning/local-physical-completion.json · latin-square-designs. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
