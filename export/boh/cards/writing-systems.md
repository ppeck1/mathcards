---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:writing-systems", "id": "math:concept:writing-systems", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:writing-systems", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5cccd32f76f132cd665c38753d93a78d98413d87305b122fabc35fa20c05c5d0"}, "purpose": "What does a written mark represent, and which units are being counted?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5cccd32f76f132cd665c38753d93a78d98413d87305b122fabc35fa20c05c5d0", "status": "draft", "title": "Writing systems", "topics": ["mathematics", "information", "writing systems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Writing systems

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:writing-systems; revision 0.1.0-draft. Setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it. Expression: $\text{fixed-length strings}=B^n$. Conditions required for a defined value (a case may test their violation): The combinatorial examples use two invented marks, not a reconstruction of a natural writing system. Each position is independently allowed to use either mark. Code-point and grapheme examples use the stated segmentation convention. Scope: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.

## Schema Version

0.1.0

## Id

math:concept:writing-systems

## Slug

writing-systems

## Type

concept

## Title

Writing systems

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

- writing systems

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a written mark represent, and which units are being counted?

## Meaning

Writing systems relate visible marks to linguistic units under conventions. A character, a grapheme, a sound, and a word are different units, and systems need not map them one-to-one. Combinatorial counts describe possible strings only after an alphabet and segmentation rule are declared.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:permutation-count
  - math:concept:hamming-code
- depth:
  []

## Definition

- setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it.
- formal latex: \text{fixed-length strings}=B^n
- signature:
  - B: alphabet size in the counting formula; the literal mark B in the two-mark examples is a symbol rather than that numerical count
  - n: fixed number of symbol positions
  - A: literal first mark in the two-mark example alphabet; not an area or matrix
  - AB: literal ordered two-mark string A followed by B; not a matrix product
  - BA: literal ordered two-mark string B followed by A; not a matrix product
- conditions:
  - The combinatorial examples use two invented marks, not a reconstruction of a natural writing system.
  - Each position is independently allowed to use either mark.
  - Code-point and grapheme examples use the stated segmentation convention.
- domain notes: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:writing-systems

## Grammar

- pronunciation: Writing systems
- expression latex: \text{fixed-length strings}=B^n
- formation rule: Writing systems relate visible marks to linguistic units under conventions. A character, a grapheme, a sound, and a word are different units, and systems need not map them one-to-one. Combinatorial counts describe possible strings only after an alphabet and segmentation rule are declared.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: B
    - role: alphabet size in the counting formula; the literal mark B in the two-mark examples is a symbol rather than that numerical count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: fixed number of symbol positions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: literal first mark in the two-mark example alphabet; not an area or matrix
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: AB
    - role: literal ordered two-mark string A followed by B; not a matrix product
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: BA
    - role: literal ordered two-mark string B followed by A; not a matrix product
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:writing-systems:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \text{fixed-length strings}=B^n
      - scope ref: scope:writing-systems
  - scopes:
    - Item:
      - id: scope:writing-systems
      - kind: guidedConcept
      - domain condition: The combinatorial examples use two invented marks, not a reconstruction of a natural writing system. Each position is independently allowed to use either mark. Code-point and grapheme examples use the stated segmentation convention.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: Name the symbols and the unit of length before counting.
  - status: author-derived guided explanation; review pending
  - conditions: The combinatorial examples use two invented marks, not a reconstruction of a natural writing system. Each position is independently allowed to use either mark. Code-point and grapheme examples use the stated segmentation convention.
  - derivation: B=2
- Item:
  - claim: Every position adds a factor equal to the alphabet size.
  - status: author-derived guided explanation; review pending
  - conditions: The combinatorial examples use two invented marks, not a reconstruction of a natural writing system. Each position is independently allowed to use either mark. Code-point and grapheme examples use the stated segmentation convention.
  - derivation: B^n
- Item:
  - claim: A string needs a reading rule, not merely a count.
  - status: author-derived guided explanation; review pending
  - conditions: The combinatorial examples use two invented marks, not a reconstruction of a natural writing system. Each position is independently allowed to use either mark. Code-point and grapheme examples use the stated segmentation convention.
  - derivation: \mathrm{marks}+\mathrm{reading\ convention}\longrightarrow\mathrm{interpretation}

## Examples

- Item:
  - id: math:example:writing-systems:case-1
  - title: Two positions
  - role: original_guided_example
  - question: Two positions
  - setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it.
  - assumptions:
    - Use exactly the stated case givens: Two marksA,B; label length exactly2.
  - inputs:
    - description: Two marksA,B; label length exactly2.
  - steps:
    - Item:
      - index: 1
      - expression: First position has2 choices
      - reason: Either mark is allowed.
    - Item:
      - index: 2
      - expression: 2×2=4 strings: AA,AB,BA,BB
      - reason: Combine both positions.
  - result:
    - conclusion: Four possible labels.
  - interpretation: A string count does not assign linguistic meanings.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Four possible labels.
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
- Item:
  - id: math:example:writing-systems:case-2
  - title: Several permitted lengths
  - role: original_guided_example
  - question: Several permitted lengths
  - setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it.
  - assumptions:
    - Use exactly the stated case givens: Use the marks A and B to form all nonempty labels of length 1 or 2. Repetition is allowed.
  - inputs:
    - description: Use the marks A and B to form all nonempty labels of length 1 or 2. Repetition is allowed.
  - steps:
    - Item:
      - index: 1
      - expression: Length1 gives2; length2 gives4
      - reason: Count each disjoint length class.
    - Item:
      - index: 2
      - expression: 2+4=6
      - reason: Add the classes.
  - result:
    - conclusion: Six nonempty strings.
  - interpretation: Allowing variable length changes the capacity and may require separators.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Six nonempty strings.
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
- Item:
  - id: math:example:writing-systems:case-3
  - title: Order changes interpretation
  - role: original_guided_example
  - question: Order changes interpretation
  - setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it.
  - assumptions:
    - Use exactly the stated case givens: Use positional decimal notation for strings12 and21.
  - inputs:
    - description: Use positional decimal notation for strings12 and21.
  - steps:
    - Item:
      - index: 1
      - expression: 12=1×10+2=12
      - reason: The left digit has tens place.
    - Item:
      - index: 2
      - expression: 21=2×10+1=21
      - reason: Reversing the digits changes place contributions.
  - result:
    - conclusion: Same digit multiset, different values.
  - interpretation: A representation may encode order as meaning.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Same digit multiset, different values.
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
- Item:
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
- Item:
  - id: math:example:writing-systems:case-5
  - title: One mark, several meanings
  - role: original_guided_example
  - question: One mark, several meanings
  - setting: A labeling desk has two invented marks. Build short labels, compare their order, then distinguish a displayed accent-bearing letter from the computer code points used to store it.
  - assumptions:
    - Use exactly the stated case givens: The mark+ occurs in arithmetic and in a text label.
  - inputs:
    - description: The mark+ occurs in arithmetic and in a text label.
  - steps:
    - Item:
      - index: 1
      - expression: In2+3 it denotes addition under the stated grammar
      - reason: Context assigns an operator role.
    - Item:
      - index: 2
      - expression: In the literal label C+ it may be part of a name
      - reason: A visual mark need not always be an arithmetic command.
  - result:
    - conclusion: Meaning depends on the notation or writing convention.
  - interpretation: Recognizing a shape is only the first step toward reading it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Meaning depends on the notation or writing convention.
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

## Glossary

- Item:
  - id: local-writing-systems-grapheme
  - title: Grapheme
  - definition: A minimal distinctive written unit under a writing or text-segmentation convention.
  - example: A letter with its combining accent can form one grapheme.
  - symbols:
    []
- Item:
  - id: local-writing-systems-code-point
  - title: Code point
  - definition: An assigned numerical unit in a character encoding standard.
  - example: The base letter and combining accent have separate code points.
  - symbols:
    []
- Item:
  - id: local-writing-systems-segmentation
  - title: Segmentation
  - definition: A rule for dividing a sequence into the units being interpreted.
  - example: A text system may group a base letter and accent.
  - symbols:
    []
- Item:
  - id: local-writing-systems-orthographic-convention
  - title: Orthographic convention
  - definition: A convention governing how a language is represented in writing.
  - example: Reading units and spelling rules depend on a system.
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
  - target: math:concept:permutation-count
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:hamming-code
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: What does a written mark represent, and which units are being counted?
  - answer: Writing systems relate visible marks to linguistic units under conventions. A character, a grapheme, a sound, and a word are different units, and systems need not map them one-to-one. Combinatorial counts describe possible strings only after an alphabet and segmentation rule are declared.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Two positions
  - mapping: A string count does not assign linguistic meanings.
  - limitations: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.
  - evidence kind: constructed_example
  - example ref: math:example:writing-systems:case-1
- Item:
  - context: Several permitted lengths
  - mapping: Allowing variable length changes the capacity and may require separators.
  - limitations: The lesson does not assert dates, origins, or a hierarchy among natural writing systems. Free symbol combinations in a toy alphabet are not all meaningful words or valid spellings in a language.
  - evidence kind: constructed_example
  - example ref: math:example:writing-systems:case-2

## Source Refs

- source:local-completion:writing-systems

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:writing-systems. [Original offline authoring: Writing systems](). Locator: content/planning/local-systems-completion.json · writing-systems. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
