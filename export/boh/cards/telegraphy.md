---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:telegraphy", "id": "math:concept:telegraphy", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:telegraphy", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b25caf547718d91343e3bc773fa05544ccf9baa7923beabb4a8f5a68ba7423b3"}, "purpose": "When can a stream of pulses be separated into messages?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b25caf547718d91343e3bc773fa05544ccf9baa7923beabb4a8f5a68ba7423b3", "status": "draft", "title": "Telegraphy", "topics": ["mathematics", "information", "telegraphy"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Telegraphy

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:telegraphy; revision 0.1.0-draft. Setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways. Expression: $L=\sum_i p_i\ell_i$. Conditions required for a defined value (a case may test their violation): The invented code is A=0,B=10,C=11. Received binary symbols have no errors in decoding examples. Binary code length is distinct from physical pulse duration and spacing. Scope: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.

## Schema Version

0.1.0

## Id

math:concept:telegraphy

## Slug

telegraphy

## Type

concept

## Title

Telegraphy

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

- telegraphy

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

When can a stream of pulses be separated into messages?

## Meaning

Telegraphy represents messages as transmitted signals under a shared code and timing convention. A small prefix-free binary code shows how symbol boundaries can be recovered without an extra separator. The invented code here is not a claim about standard Morse code or a historical apparatus.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:hamming-code
  - math:concept:expected-value
- depth:
  []

## Definition

- setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
- formal latex: L=\sum_i p_i\ell_i
- signature:
  - L: average code length per symbol
  - p i: declared probability of symbol i
  - \ell i: binary code length for symbol i
  - \ell: codeword length counted in binary symbols; the subscript i identifies the source symbol
  - AB: literal two-letter message A followed by B in the example code; not a matrix product
- conditions:
  - The invented code is A=0,B=10,C=11.
  - Received binary symbols have no errors in decoding examples.
  - Binary code length is distinct from physical pulse duration and spacing.
- domain notes: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:telegraphy

## Grammar

- pronunciation: Telegraphy
- expression latex: L=\sum_i p_i\ell_i
- formation rule: Telegraphy represents messages as transmitted signals under a shared code and timing convention. A small prefix-free binary code shows how symbol boundaries can be recovered without an extra separator. The invented code here is not a claim about standard Morse code or a historical apparatus.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: L
    - role: average code length per symbol
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_i
    - role: declared probability of symbol i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \ell_i
    - role: binary code length for symbol i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \ell
    - role: codeword length counted in binary symbols; the subscript i identifies the source symbol
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: AB
    - role: literal two-letter message A followed by B in the example code; not a matrix product
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:telegraphy:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: L=\sum_i p_i\ell_i
      - scope ref: scope:telegraphy
  - scopes:
    - Item:
      - id: scope:telegraphy
      - kind: guidedConcept
      - domain condition: The invented code is A=0,B=10,C=11. Received binary symbols have no errors in decoding examples. Binary code length is distinct from physical pulse duration and spacing.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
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
  - claim: No complete codeword begins another codeword.
  - status: author-derived guided explanation; review pending
  - conditions: The invented code is A=0,B=10,C=11. Received binary symbols have no errors in decoding examples. Binary code length is distinct from physical pulse duration and spacing.
  - derivation: A\mapsto0,\quad B\mapsto10,\quad C\mapsto11
- Item:
  - claim: A complete prefix determines one symbol before the next begins.
  - status: author-derived guided explanation; review pending
  - conditions: The invented code is A=0,B=10,C=11. Received binary symbols have no errors in decoding examples. Binary code length is distinct from physical pulse duration and spacing.
  - derivation: 010\longmapsto A B
- Item:
  - claim: Probabilities determine an expected length, not one message’s guaranteed length.
  - status: author-derived guided explanation; review pending
  - conditions: The invented code is A=0,B=10,C=11. Received binary symbols have no errors in decoding examples. Binary code length is distinct from physical pulse duration and spacing.
  - derivation: L=\sum_i p_i\ell_i

## Examples

- Item:
  - id: math:example:telegraphy:case-1
  - title: Decode two symbols
  - role: original_guided_example
  - question: Decode two symbols
  - setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
  - assumptions:
    - Use exactly the stated case givens: CodeA=0,B=10,C=11; stream010.
  - inputs:
    - description: CodeA=0,B=10,C=11; stream010.
  - steps:
    - Item:
      - index: 1
      - expression: First0 completes A
      - reason: No longer codeword starts with0.
    - Item:
      - index: 2
      - expression: Remaining10 completes B
      - reason: The second codeword consumes the rest.
  - result:
    - conclusion: Message AB.
  - interpretation: The prefix rule identifies boundaries without a separate delimiter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Message AB.
  - limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The invented code is A=0,B=10,C=11.
    - Received binary symbols have no errors in decoding examples.
    - Binary code length is distinct from physical pulse duration and spacing.
- Item:
  - id: math:example:telegraphy:case-2
  - title: Decode in another order
  - role: original_guided_example
  - question: Decode in another order
  - setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
  - assumptions:
    - Use exactly the stated case givens: A is 0, B is 10 and C is 11. Decode the pulse stream 110.
  - inputs:
    - description: A is 0, B is 10 and C is 11. Decode the pulse stream 110.
  - steps:
    - Item:
      - index: 1
      - expression: First11 completes C
      - reason: The initial1 requires one more binary symbol.
    - Item:
      - index: 2
      - expression: Remaining0 completes A
      - reason: The final codeword has length one.
  - result:
    - conclusion: Message CA.
  - interpretation: Codewords can have different lengths and still decode uniquely.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Message CA.
  - limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The invented code is A=0,B=10,C=11.
    - Received binary symbols have no errors in decoding examples.
    - Binary code length is distinct from physical pulse duration and spacing.
- Item:
  - id: math:example:telegraphy:case-3
  - title: An ambiguous code
  - role: original_guided_example
  - question: An ambiguous code
  - setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
  - assumptions:
    - Use exactly the stated case givens: A is 0 and B is 00. Decode 00 without a separator.
  - inputs:
    - description: A is 0 and B is 00. Decode 00 without a separator.
  - steps:
    - Item:
      - index: 1
      - expression: 00 can be one B
      - reason: That is one permitted codeword.
    - Item:
      - index: 2
      - expression: 00 can also be A followed by A
      - reason: Concatenating two short words gives the same stream.
  - result:
    - conclusion: The message is ambiguous.
  - interpretation: Distinct codewords alone do not guarantee unique decoding.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The message is ambiguous.
  - limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The invented code is A=0,B=10,C=11.
    - Received binary symbols have no errors in decoding examples.
    - Binary code length is distinct from physical pulse duration and spacing.
- Item:
  - id: math:example:telegraphy:case-4
  - title: Use an explicit separator
  - role: original_guided_example
  - question: Use an explicit separator
  - setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
  - assumptions:
    - Use exactly the stated case givens: CodeA=0,B=00; transmitted string0|00, with|reserved as delimiter.
  - inputs:
    - description: CodeA=0,B=00; transmitted string0|00, with|reserved as delimiter.
  - steps:
    - Item:
      - index: 1
      - expression: Split into0 and00
      - reason: The reserved separator supplies boundaries.
    - Item:
      - index: 2
      - expression: Decode0 as A and00 as B
      - reason: Use the agreed code after segmentation.
  - result:
    - conclusion: Message AB.
  - interpretation: An additional convention can resolve boundaries but consumes signaling resources.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Message AB.
  - limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The invented code is A=0,B=10,C=11.
    - Received binary symbols have no errors in decoding examples.
    - Binary code length is distinct from physical pulse duration and spacing.
- Item:
  - id: math:example:telegraphy:case-5
  - title: Average code length
  - role: original_guided_example
  - question: Average code length
  - setting: A transmitter sends A as 0, B as 10 and C as 11. Compare a pulse stream that has a unique reading with a different code where the same pulses can be read two ways.
  - assumptions:
    - Use exactly the stated case givens: A is 0, B is 10 and C is 11. Their probabilities are 0.5, 0.25 and 0.25, respectively.
  - inputs:
    - description: A is 0, B is 10 and C is 11. Their probabilities are 0.5, 0.25 and 0.25, respectively.
  - steps:
    - Item:
      - index: 1
      - expression: Lengths are1,2,2
      - reason: Count binary symbols in each codeword.
    - Item:
      - index: 2
      - expression: L=0.5×1+0.25×2+0.25×2=1.5
      - reason: Weight by the declared distribution.
  - result:
    - conclusion: Expected length1.5 binary symbols per message symbol.
  - interpretation: Average efficiency depends on the message probabilities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Expected length1.5 binary symbols per message symbol.
  - limits: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The invented code is A=0,B=10,C=11.
    - Received binary symbols have no errors in decoding examples.
    - Binary code length is distinct from physical pulse duration and spacing.

## Glossary

- Item:
  - id: local-telegraphy-prefix-free-code
  - title: Prefix-free code
  - definition: A code in which no codeword is a prefix of another complete codeword.
  - example: 0,10,11 is prefix-free.
  - symbols:
    []
- Item:
  - id: local-telegraphy-delimiter
  - title: Delimiter
  - definition: A reserved representation marking a boundary.
  - example: The bar separates0|00 in the example.
  - symbols:
    []
- Item:
  - id: local-telegraphy-codeword
  - title: Codeword
  - definition: The signal sequence assigned to one source symbol.
  - example: 10 is the codeword for B.
  - symbols:
    []
- Item:
  - id: local-telegraphy-expected-length
  - title: Expected code length
  - definition: A probability-weighted average of codeword lengths.
  - example: Lengths1,2,2 with weights0.5,0.25,0.25 average1.5.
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
  - target: math:concept:hamming-code
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:expected-value
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:telegraphy
- renderer id: telegraphy-visual-model
- renderer version: 1
- model id: telegraphy-visual-model
- model revision: 1
- expression id: ast:telegraphy:expression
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
      - case-1: Decode two symbols
      - case-2: Decode in another order
      - case-3: An ambiguous code
      - case-4: Use an explicit separator
      - case-5: Average code length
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
  - No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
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
  - prompt: When can a stream of pulses be separated into messages?
  - answer: Telegraphy represents messages as transmitted signals under a shared code and timing convention. A small prefix-free binary code shows how symbol boundaries can be recovered without an extra separator. The invented code here is not a claim about standard Morse code or a historical apparatus.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Decode two symbols
  - mapping: The prefix rule identifies boundaries without a separate delimiter.
  - limitations: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - evidence kind: constructed_example
  - example ref: math:example:telegraphy:case-1
- Item:
  - context: Decode in another order
  - mapping: Codewords can have different lengths and still decode uniquely.
  - limitations: No actual telegraph standard, timing protocol, device performance, or historical chronology is described. Prefix-free decoding does not itself detect or correct transmission errors.
  - evidence kind: constructed_example
  - example ref: math:example:telegraphy:case-2

## Source Refs

- source:local-completion:telegraphy

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:telegraphy. [Original offline authoring: Telegraphy](). Locator: content/planning/local-systems-completion.json · telegraphy. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
