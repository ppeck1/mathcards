---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:multiway-classification", "id": "math:concept:multiway-classification", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiway-classification", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c89fd1c60883e28095ec02089e21aba41be0ee5f1e89ed976439f8da877b29a6"}, "purpose": "How do crossed category labels become cells and margins?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c89fd1c60883e28095ec02089e21aba41be0ee5f1e89ed976439f8da877b29a6", "status": "draft", "title": "Multiway classification", "topics": ["mathematics", "experimental-design", "multiway classification"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Multiway classification

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:multiway-classification; revision 0.1.0-draft. Setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation. Expression: $n_{i+}=\sum_jn_{ij},\qquad n_{+j}=\sum_in_{ij},\qquad n=\sum_i\sum_jn_{ij}$. Conditions required for a defined value (a case may test their violation): Each observed unit occupies one mutually exclusive row-column cell. Counts are nonnegative integers; proportions use a positive grand or relevant conditional total. Expected-count multiplication in the final example additionally assumes an independence reference model. Scope: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.

## Schema Version

0.1.0

## Id

math:concept:multiway-classification

## Slug

multiway-classification

## Type

concept

## Title

Multiway classification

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

- multiway classification

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

How do crossed category labels become cells and margins?

## Meaning

Multiway classification assigns observations simultaneously to several factors. A two-way count table makes the joint cells visible and derives margins by summing over the other factor; an independence model adds assumptions that simple tallying does not require.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:categorical-data
  - math:concept:experimental-design
- depth:
  []

## Definition

- setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
- formal latex: n_{i+}=\sum_jn_{ij},\qquad n_{+j}=\sum_in_{ij},\qquad n=\sum_i\sum_jn_{ij}
- signature:
  - n {ij}: observed count in row i and column j
  - n {i+}: row i marginal count
  - n {+j}: column j marginal count
  - n: grand count
  - i: row category index
  - j: column category index
  - E {ij}: independence-reference expected cell count
- conditions:
  - Each observed unit occupies one mutually exclusive row-column cell.
  - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
  - Expected-count multiplication in the final example additionally assumes an independence reference model.
- domain notes: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:multiway-classification

## Grammar

- pronunciation: Multiway classification
- expression latex: n_{i+}=\sum_jn_{ij},\qquad n_{+j}=\sum_in_{ij},\qquad n=\sum_i\sum_jn_{ij}
- formation rule: Multiway classification assigns observations simultaneously to several factors. A two-way count table makes the joint cells visible and derives margins by summing over the other factor; an independence model adds assumptions that simple tallying does not require.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n_{ij}
    - role: observed count in row i and column j
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_{i+}
    - role: row i marginal count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_{+j}
    - role: column j marginal count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: grand count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: i
    - role: row category index
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: j
    - role: column category index
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E_{ij}
    - role: independence-reference expected cell count
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:multiway-classification:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: n_{i+}=\sum_jn_{ij},\qquad n_{+j}=\sum_in_{ij},\qquad n=\sum_i\sum_jn_{ij}
      - scope ref: scope:multiway-classification
  - scopes:
    - Item:
      - id: scope:multiway-classification
      - kind: guidedConcept
      - domain condition: Each observed unit occupies one mutually exclusive row-column cell. Counts are nonnegative integers; proportions use a positive grand or relevant conditional total. Expected-count multiplication in the final example additionally assumes an independence reference model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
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
  - claim: Every record supplies both a row and column label.
  - status: author-derived guided explanation; review pending
  - conditions: Each observed unit occupies one mutually exclusive row-column cell. Counts are nonnegative integers; proportions use a positive grand or relevant conditional total. Expected-count multiplication in the final example additionally assumes an independence reference model.
  - derivation: n_{ij}
- Item:
  - claim: Sum across the category that is being omitted.
  - status: author-derived guided explanation; review pending
  - conditions: Each observed unit occupies one mutually exclusive row-column cell. Counts are nonnegative integers; proportions use a positive grand or relevant conditional total. Expected-count multiplication in the final example additionally assumes an independence reference model.
  - derivation: n_{i+}=\sum_jn_{ij},\quad n_{+j}=\sum_in_{ij}
- Item:
  - claim: Margins alone do not reconstruct the interior joint counts.
  - status: author-derived guided explanation; review pending
  - conditions: Each observed unit occupies one mutually exclusive row-column cell. Counts are nonnegative integers; proportions use a positive grand or relevant conditional total. Expected-count multiplication in the final example additionally assumes an independence reference model.
  - derivation: n=\sum_{i,j}n_{ij}

## Examples

- Item:
  - id: math:example:multiway-classification:case-1
  - title: Read a row margin
  - role: original_guided_example
  - question: Read a row margin
  - setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
  - assumptions:
    - Use exactly the stated case givens: Table rows A=(2,1,1), B=(1,2,3).
  - inputs:
    - description: Table rows A=(2,1,1), B=(1,2,3).
  - steps:
    - Item:
      - index: 1
      - expression: n_{A+}=2+1+1=4,\quad n=10
      - reason: Sum row A and the full table.
    - Item:
      - index: 2
      - expression: \hat p_A=4/10=0.4
      - reason: Normalize the row count by the grand count.
  - result:
    - conclusion: Shelf A contains 40% of observed units.
  - interpretation: The margin intentionally discards package-class distinctions within the row.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Shelf A contains 40% of observed units.
  - limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each observed unit occupies one mutually exclusive row-column cell.
    - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
    - Expected-count multiplication in the final example additionally assumes an independence reference model.
- Item:
  - id: math:example:multiway-classification:case-2
  - title: Read a column margin
  - role: original_guided_example
  - question: Read a column margin
  - setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
  - assumptions:
    - Use exactly the stated case givens: Counts for classes 1 through 3 are A = (2, 1, 1) and B = (1, 2, 3). Find the share in class 3.
  - inputs:
    - description: Counts for classes 1 through 3 are A = (2, 1, 1) and B = (1, 2, 3). Find the share in class 3.
  - steps:
    - Item:
      - index: 1
      - expression: n_{+3}=1+3=4
      - reason: Add the class-3 cells across shelves.
    - Item:
      - index: 2
      - expression: \hat p_3=4/10=0.4
      - reason: Divide the column total by all observations.
  - result:
    - conclusion: Class-3 share 0.4.
  - interpretation: A row and a column can share the same marginal count while selecting different units.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Class-3 share 0.4.
  - limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each observed unit occupies one mutually exclusive row-column cell.
    - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
    - Expected-count multiplication in the final example additionally assumes an independence reference model.
- Item:
  - id: math:example:multiway-classification:case-3
  - title: Keep a joint cell
  - role: original_guided_example
  - question: Keep a joint cell
  - setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
  - assumptions:
    - Use exactly the stated case givens: Counts for classes 1 through 3 are A = (2, 1, 1) and B = (1, 2, 3). What share of all items are both on shelf A and in class 3?
  - inputs:
    - description: Counts for classes 1 through 3 are A = (2, 1, 1) and B = (1, 2, 3). What share of all items are both on shelf A and in class 3?
  - steps:
    - Item:
      - index: 1
      - expression: n_{A3}=1
      - reason: Read the joint cell before adding either margin.
    - Item:
      - index: 2
      - expression: \hat p_{A3}=1/10=0.1\ne0.4(0.4)
      - reason: The observed joint share differs from the product of observed margins.
  - result:
    - conclusion: Observed joint share 0.1.
  - interpretation: A sample discrepancy from a product is descriptive and is not by itself a hypothesis-test result.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Observed joint share 0.1.
  - limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each observed unit occupies one mutually exclusive row-column cell.
    - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
    - Expected-count multiplication in the final example additionally assumes an independence reference model.
- Item:
  - id: math:example:multiway-classification:case-4
  - title: Recover a missing cell from a margin
  - role: original_guided_example
  - question: Recover a missing cell from a margin
  - setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
  - assumptions:
    - Use exactly the stated case givens: Shelf A total is four; its class-1 and class-2 counts are two and one.
  - inputs:
    - description: Shelf A total is four; its class-1 and class-2 counts are two and one.
  - steps:
    - Item:
      - index: 1
      - expression: n_{A3}=n_{A+}-n_{A1}-n_{A2}
      - reason: Invert the row-sum equation.
    - Item:
      - index: 2
      - expression: n_{A3}=4-2-1=1
      - reason: Recover the remaining nonnegative integer cell.
  - result:
    - conclusion: The missing cell count is one.
  - interpretation: One compatible margin plus the other row cells determines this cell; margins alone generally leave many possible tables.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The missing cell count is one.
  - limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each observed unit occupies one mutually exclusive row-column cell.
    - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
    - Expected-count multiplication in the final example additionally assumes an independence reference model.
- Item:
  - id: math:example:multiway-classification:case-5
  - title: Add an independence reference model
  - role: original_guided_example
  - question: Add an independence reference model
  - setting: A fictional inventory crosses shelf row A/B with package class 1/2/3. Its two-by-three count table supports joint shares, marginal shares and one explicitly conditional independence calculation.
  - assumptions:
    - Use exactly the stated case givens: Counts for classes 1 through 3 are A = (2, 1, 1) and B = (1, 2, 3). Under independence, find the expected count on shelf A in class 1.
  - inputs:
    - description: Counts for classes 1 through 3 are A = (2, 1, 1) and B = (1, 2, 3). Under independence, find the expected count on shelf A in class 1.
  - steps:
    - Item:
      - index: 1
      - expression: E_{A1}=n_{A+}n_{+1}/n
      - reason: Multiply reference marginal shares and scale by total count.
    - Item:
      - index: 2
      - expression: E_{A1}=4(3)/10=1.2
      - reason: Expected counts may be fractional even though actual counts are integers.
  - result:
    - conclusion: Independence-reference expected count 1.2, compared with observed 2.
  - interpretation: An expected count is a model average. No chi-square approximation or p value is supplied.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Independence-reference expected count 1.2, compared with observed 2.
  - limits: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each observed unit occupies one mutually exclusive row-column cell.
    - Counts are nonnegative integers; proportions use a positive grand or relevant conditional total.
    - Expected-count multiplication in the final example additionally assumes an independence reference model.

## Glossary

- Item:
  - id: local-prep-multiway-classification-cross-classification
  - title: Cross-classification
  - definition: Recording membership in two or more category systems at the same time.
  - example: A package has both a shelf label and a package-class label.
  - symbols:
    []
- Item:
  - id: local-prep-multiway-classification-table-cell
  - title: Contingency-table cell
  - definition: The count for one specific joint category combination.
  - example: Shelf A and class 3 is one cell.
  - symbols:
    []
- Item:
  - id: local-prep-multiway-classification-marginal-count
  - title: Marginal count
  - definition: A count obtained by summing a joint table over another classification.
  - example: The shelf-A total sums its three package-class counts.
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
  - target: math:concept:categorical-data
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:experimental-design
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:multiway-classification
- renderer id: multiway-classification-visual-model
- renderer version: 1
- model id: multiway-classification-visual-model
- model revision: 1
- expression id: ast:multiway-classification:expression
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
      - case-1: Read a row margin
      - case-2: Read a column margin
      - case-3: Keep a joint cell
      - case-4: Recover a missing cell from a margin
      - case-5: Add an independence reference model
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
  - Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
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
  - prompt: How do crossed category labels become cells and margins?
  - answer: Multiway classification assigns observations simultaneously to several factors. A two-way count table makes the joint cells visible and derives margins by summing over the other factor; an independence model adds assumptions that simple tallying does not require.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Read a row margin
  - mapping: The margin intentionally discards package-class distinctions within the row.
  - limitations: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - evidence kind: constructed_example
  - example ref: math:example:multiway-classification:case-1
- Item:
  - context: Read a column margin
  - mapping: A row and a column can share the same marginal count while selecting different units.
  - limitations: Descriptive table sums do not establish independent observations, factor effects or an appropriate multiway statistical test.
  - evidence kind: constructed_example
  - example ref: math:example:multiway-classification:case-2

## Source Refs

- source:local-completion:multiway-classification

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:multiway-classification. [Original offline authoring: Multiway classification](). Locator: content/planning/local-physical-preparation-completion.json · multiway-classification. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
