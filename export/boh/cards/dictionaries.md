---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:dictionaries", "id": "math:concept:dictionaries", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:dictionaries", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2cc71f50006f158071f211b7bfce1333a6341668562658ddf68b82054cfd1d55"}, "purpose": "Why does looking up a word return choices rather than one universal meaning?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2cc71f50006f158071f211b7bfce1333a6341668562658ddf68b82054cfd1d55", "status": "draft", "title": "Dictionaries", "topics": ["mathematics", "information", "dictionaries"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Dictionaries

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:dictionaries; revision 0.1.0-draft. Setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged. Expression: $D(w)\subseteq S$. Conditions required for a defined value (a case may test their violation): The seven-entry dictionary and its senses are fictional examples. Search complexity examples assume distinct sorted headwords and balanced binary comparison. An absent entry does not prove a word or usage does not exist. Scope: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.

## Schema Version

0.1.0

## Id

math:concept:dictionaries

## Slug

dictionaries

## Type

concept

## Title

Dictionaries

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

- dictionaries

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

Why does looking up a word return choices rather than one universal meaning?

## Meaning

A dictionary connects headwords to senses, usage information, and examples within a stated editorial scope. Lookup is an information-retrieval problem; choosing the relevant sense also needs context. Normalization and ordering help retrieval but may erase distinctions if applied without care.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
  - math:concept:linear-search
- depth:
  []

## Definition

- setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged.
- formal latex: D(w)\subseteq S
- signature:
  - D(w): the set of senses recorded for headword w in the declared dictionary
  - S: the dictionary’s sense inventory
- conditions:
  - The seven-entry dictionary and its senses are fictional examples.
  - Search complexity examples assume distinct sorted headwords and balanced binary comparison.
  - An absent entry does not prove a word or usage does not exist.
- domain notes: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:dictionaries

## Grammar

- pronunciation: Dictionaries
- expression latex: D(w)\subseteq S
- formation rule: A dictionary connects headwords to senses, usage information, and examples within a stated editorial scope. Lookup is an information-retrieval problem; choosing the relevant sense also needs context. Normalization and ordering help retrieval but may erase distinctions if applied without care.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: D(w)
    - role: the set of senses recorded for headword w in the declared dictionary
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: S
    - role: the dictionary’s sense inventory
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:dictionaries:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: D(w)\subseteq S
      - scope ref: scope:dictionaries
  - scopes:
    - Item:
      - id: scope:dictionaries
      - kind: guidedConcept
      - domain condition: The seven-entry dictionary and its senses are fictional examples. Search complexity examples assume distinct sorted headwords and balanced binary comparison. An absent entry does not prove a word or usage does not exist.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.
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
  - claim: A lookup rule finds the stored entry.
  - status: author-derived guided explanation; review pending
  - conditions: The seven-entry dictionary and its senses are fictional examples. Search complexity examples assume distinct sorted headwords and balanced binary comparison. An absent entry does not prove a word or usage does not exist.
  - derivation: w\longmapsto D(w)
- Item:
  - claim: Context selects among recorded possibilities.
  - status: author-derived guided explanation; review pending
  - conditions: The seven-entry dictionary and its senses are fictional examples. Search complexity examples assume distinct sorted headwords and balanced binary comparison. An absent entry does not prove a word or usage does not exist.
  - derivation: D(\mathrm{bank})=\{\mathrm{river\ edge},\mathrm{financial\ institution}\}
- Item:
  - claim: An editorial boundary affects what is included.
  - status: author-derived guided explanation; review pending
  - conditions: The seven-entry dictionary and its senses are fictional examples. Search complexity examples assume distinct sorted headwords and balanced binary comparison. An absent entry does not prove a word or usage does not exist.
  - derivation: \mathrm{missing\ entry}\ne\mathrm{impossible\ usage}

## Examples

- Item:
  - id: math:example:dictionaries:case-1
  - title: Two senses
  - role: original_guided_example
  - question: Two senses
  - setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged.
  - assumptions:
    - Use exactly the stated case givens: Entry bank records river edge and financial institution.
  - inputs:
    - description: Entry bank records river edge and financial institution.
  - steps:
    - Item:
      - index: 1
      - expression: D(bank) has2 listed senses
      - reason: Count possibilities rather than choosing blindly.
    - Item:
      - index: 2
      - expression: The phrase deposit money selects the financial sense in this example
      - reason: Context supplies a distinguishing clue.
  - result:
    - conclusion: One relevant listed sense.
  - interpretation: Lookup and interpretation are connected but different tasks.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One relevant listed sense.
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
- Item:
  - id: math:example:dictionaries:case-2
  - title: Search seven headwords
  - role: original_guided_example
  - question: Search seven headwords
  - setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged.
  - assumptions:
    - Use exactly the stated case givens: Seven distinct sorted entries; balanced binary search.
  - inputs:
    - description: Seven distinct sorted entries; balanced binary search.
  - steps:
    - Item:
      - index: 1
      - expression: Compare the middle entry first
      - reason: At most three entries remain on either side.
    - Item:
      - index: 2
      - expression: Then compare a middle of3, then the remaining entry
      - reason: At most three comparisons locate a present key.
  - result:
    - conclusion: Worst case3 comparisons for this balanced case.
  - interpretation: Ordering can make a larger reference easier to search.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Worst case3 comparisons for this balanced case.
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
- Item:
  - id: math:example:dictionaries:case-3
  - title: Normalization can lose meaning
  - role: original_guided_example
  - question: Normalization can lose meaning
  - setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged.
  - assumptions:
    - Use exactly the stated case givens: Entries US and us are case-sensitive in the supplied reference.
  - inputs:
    - description: Entries US and us are case-sensitive in the supplied reference.
  - steps:
    - Item:
      - index: 1
      - expression: Lowercasing maps both to us
      - reason: The normalization merges two stored forms.
    - Item:
      - index: 2
      - expression: The original case distinction cannot be recovered from us alone
      - reason: The map is many-to-one.
  - result:
    - conclusion: Search may broaden while precision decreases.
  - interpretation: Normalization should preserve context needed by the task.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Search may broaden while precision decreases.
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
- Item:
  - id: math:example:dictionaries:case-4
  - title: Synonyms share a destination
  - role: original_guided_example
  - question: Synonyms share a destination
  - setting: A small reference desk stores seven headwords. Search for bank, compare its two senses, then inspect what happens when upper- and lowercase forms are merged.
  - assumptions:
    - Use exactly the stated case givens: Search terms average and arithmetic mean point to the same declared entry.
  - inputs:
    - description: Search terms average and arithmetic mean point to the same declared entry.
  - steps:
    - Item:
      - index: 1
      - expression: Map both terms to headword arithmetic mean
      - reason: A synonym table unifies lookup.
    - Item:
      - index: 2
      - expression: Keep the original query as provenance
      - reason: The interface can still show how the user arrived.
  - result:
    - conclusion: One entry supports two query forms.
  - interpretation: Cross-links can improve access without duplicating definitions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One entry supports two query forms.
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
- Item:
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

## Glossary

- Item:
  - id: local-dictionaries-headword
  - title: Headword
  - definition: The form under which a dictionary entry is organized.
  - example: Arithmetic mean can be the destination for average.
  - symbols:
    []
- Item:
  - id: local-dictionaries-sense
  - title: Sense
  - definition: A particular meaning distinguished within a word entry.
  - example: Bank has a financial sense in the toy reference.
  - symbols:
    []
- Item:
  - id: local-dictionaries-normalization
  - title: Normalization for lookup
  - definition: Transforming query forms into a chosen common representation.
  - example: Lowercasing can merge US and us.
  - symbols:
    []
- Item:
  - id: local-dictionaries-editorial-scope
  - title: Editorial scope
  - definition: The stated boundaries and inclusion policy of a reference.
  - example: A specialist dictionary includes domain terms a general one may omit.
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
  - target: math:concept:set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:linear-search
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: Why does looking up a word return choices rather than one universal meaning?
  - answer: A dictionary connects headwords to senses, usage information, and examples within a stated editorial scope. Lookup is an information-retrieval problem; choosing the relevant sense also needs context. Normalization and ordering help retrieval but may erase distinctions if applied without care.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Two senses
  - mapping: Lookup and interpretation are connected but different tasks.
  - limitations: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.
  - evidence kind: constructed_example
  - example ref: math:example:dictionaries:case-1
- Item:
  - context: Search seven headwords
  - mapping: Ordering can make a larger reference easier to search.
  - limitations: These examples establish reference-design principles, not a history of any named dictionary. A selected sense is not guaranteed correct from a keyword match alone.
  - evidence kind: constructed_example
  - example ref: math:example:dictionaries:case-2

## Source Refs

- source:local-completion:dictionaries

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:dictionaries. [Original offline authoring: Dictionaries](). Locator: content/planning/local-systems-completion.json · dictionaries. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
