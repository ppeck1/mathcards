---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:compression", "id": "math:concept:compression", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:compression", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "aa6c9d594e4b525ce592722b7624910e2a16aed439004f4ca117249e7fce15e7"}, "purpose": "When can a shorter representation still recover every original exactly?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "aa6c9d594e4b525ce592722b7624910e2a16aed439004f4ca117249e7fce15e7", "status": "draft", "title": "Compression", "topics": ["mathematics", "information", "compression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Compression

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:compression; revision 0.1.0-draft. Setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file. Expression: $C:X\to Y\ \text{injective for lossless recovery};\qquad 2^m\ge2^n\ \text{for all n-bit inputs in fixed m-bit outputs}$. Conditions required for a defined value (a case may test their violation): The run-length examples count literal ASCII characters and omit headers by explicit agreement. The fixed-length bound concerns every n-bit input, not one selected compressible input. A decoder and an unambiguous format are part of a lossless scheme. Scope: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.

## Schema Version

0.1.0

## Id

math:concept:compression

## Slug

compression

## Type

concept

## Title

Compression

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

- compression

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

When can a shorter representation still recover every original exactly?

## Meaning

Lossless compression uses a uniquely decodable representation to recover an original exactly. Some inputs become shorter by exploiting structure, but no fixed-length lossless scheme can shorten every possible input of the same length. Lossy compression instead permits specified distinctions to be discarded.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
  - math:concept:entropy
- depth:
  []

## Definition

- setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
- formal latex: C:X\to Y\ \text{injective for lossless recovery};\qquad 2^m\ge2^n\ \text{for all n-bit inputs in fixed m-bit outputs}
- signature:
  - C: the encoding function from permitted originals to encoded representations
  - X: permitted original set
  - Y: encoded representation set
  - n: fixed original bit length
  - m: fixed encoded bit length
- conditions:
  - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
  - The fixed-length bound concerns every n-bit input, not one selected compressible input.
  - A decoder and an unambiguous format are part of a lossless scheme.
- domain notes: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:compression

## Grammar

- pronunciation: Compression
- expression latex: C:X\to Y\ \text{injective for lossless recovery};\qquad 2^m\ge2^n\ \text{for all n-bit inputs in fixed m-bit outputs}
- formation rule: Lossless compression uses a uniquely decodable representation to recover an original exactly. Some inputs become shorter by exploiting structure, but no fixed-length lossless scheme can shorten every possible input of the same length. Lossy compression instead permits specified distinctions to be discarded.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: C
    - role: the encoding function from permitted originals to encoded representations
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: permitted original set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Y
    - role: encoded representation set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: fixed original bit length
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: fixed encoded bit length
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:compression:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: C:X\to Y\ \text{injective for lossless recovery};\qquad 2^m\ge2^n\ \text{for all n-bit inputs in fixed m-bit outputs}
      - scope ref: scope:compression
  - scopes:
    - Item:
      - id: scope:compression
      - kind: guidedConcept
      - domain condition: The run-length examples count literal ASCII characters and omit headers by explicit agreement. The fixed-length bound concerns every n-bit input, not one selected compressible input. A decoder and an unambiguous format are part of a lossless scheme.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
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
  - claim: A run can be represented by a symbol and its count.
  - status: author-derived guided explanation; review pending
  - conditions: The run-length examples count literal ASCII characters and omit headers by explicit agreement. The fixed-length bound concerns every n-bit input, not one selected compressible input. A decoder and an unambiguous format are part of a lossless scheme.
  - derivation: AAAAABBB\longrightarrow A5B3
- Item:
  - claim: Different originals must not share an encoded result.
  - status: author-derived guided explanation; review pending
  - conditions: The run-length examples count literal ASCII characters and omit headers by explicit agreement. The fixed-length bound concerns every n-bit input, not one selected compressible input. A decoder and an unambiguous format are part of a lossless scheme.
  - derivation: C(x_1)=C(x_2)\Longrightarrow x_1=x_2
- Item:
  - claim: Too few available codewords forces a collision.
  - status: author-derived guided explanation; review pending
  - conditions: The run-length examples count literal ASCII characters and omit headers by explicit agreement. The fixed-length bound concerns every n-bit input, not one selected compressible input. A decoder and an unambiguous format are part of a lossless scheme.
  - derivation: 2^m\ge2^n

## Examples

- Item:
  - id: math:example:compression:case-1
  - title: Runs save characters
  - role: original_guided_example
  - question: Runs save characters
  - setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
  - assumptions:
    - Use exactly the stated case givens: OriginalAAAAABBB; use symbol followed by single-digit run count.
  - inputs:
    - description: OriginalAAAAABBB; use symbol followed by single-digit run count.
  - steps:
    - Item:
      - index: 1
      - expression: Original length=8 ASCII characters
      - reason: Count the unencoded letters.
    - Item:
      - index: 2
      - expression: A5B3 has4 ASCII characters
      - reason: The declared format uses two characters per run.
  - result:
    - conclusion: Four characters saved before headers.
  - interpretation: A useful claim states exactly which overhead was omitted.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Four characters saved before headers.
  - limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
    - The fixed-length bound concerns every n-bit input, not one selected compressible input.
    - A decoder and an unambiguous format are part of a lossless scheme.
- Item:
  - id: math:example:compression:case-2
  - title: Alternation expands
  - role: original_guided_example
  - question: Alternation expands
  - setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
  - assumptions:
    - Use exactly the stated case givens: Encode ABAB by writing each run’s symbol followed by its single-digit count.
  - inputs:
    - description: Encode ABAB by writing each run’s symbol followed by its single-digit count.
  - steps:
    - Item:
      - index: 1
      - expression: There are4 runs of length1
      - reason: No adjacent symbols repeat.
    - Item:
      - index: 2
      - expression: A1B1A1B1 has8 characters
      - reason: Each run consumes two characters.
  - result:
    - conclusion: Representation doubles from4 to8.
  - interpretation: A compressor can expand inputs with the wrong structure.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Representation doubles from4 to8.
  - limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
    - The fixed-length bound concerns every n-bit input, not one selected compressible input.
    - A decoder and an unambiguous format are part of a lossless scheme.
- Item:
  - id: math:example:compression:case-3
  - title: Fixed-length impossibility
  - role: original_guided_example
  - question: Fixed-length impossibility
  - setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
  - assumptions:
    - Use exactly the stated case givens: Encode every3-bit string into a2-bit string.
  - inputs:
    - description: Encode every3-bit string into a2-bit string.
  - steps:
    - Item:
      - index: 1
      - expression: There are2³=8 originals
      - reason: Count the full input space.
    - Item:
      - index: 2
      - expression: There are2²=4 outputs
      - reason: At least two originals must share an output.
  - result:
    - conclusion: Universal exact recovery is impossible.
  - interpretation: The pigeonhole bound prevents every input being shortened this way.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Universal exact recovery is impossible.
  - limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
    - The fixed-length bound concerns every n-bit input, not one selected compressible input.
    - A decoder and an unambiguous format are part of a lossless scheme.
- Item:
  - id: math:example:compression:case-4
  - title: Allow variable lengths up to two
  - role: original_guided_example
  - question: Allow variable lengths up to two
  - setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
  - assumptions:
    - Use exactly the stated case givens: Encode8 originals with bit strings of lengths0,1,2.
  - inputs:
    - description: Encode8 originals with bit strings of lengths0,1,2.
  - steps:
    - Item:
      - index: 1
      - expression: Available strings=1+2+4=7
      - reason: Include the empty string for the most generous count.
    - Item:
      - index: 2
      - expression: 7<8
      - reason: Even this enlarged output set is too small.
  - result:
    - conclusion: At least one collision remains.
  - interpretation: Variable length does not defeat a counting bound for this maximum length.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: At least one collision remains.
  - limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
    - The fixed-length bound concerns every n-bit input, not one selected compressible input.
    - A decoder and an unambiguous format are part of a lossless scheme.
- Item:
  - id: math:example:compression:case-5
  - title: Round away detail
  - role: original_guided_example
  - question: Round away detail
  - setting: A label archive tests run-length encoding on repeated letters and alternating letters. Count both the saved characters and the bookkeeping before claiming a smaller file.
  - assumptions:
    - Use exactly the stated case givens: Store decimal values rounded to two places; compare3.1416 and3.1420.
  - inputs:
    - description: Store decimal values rounded to two places; compare3.1416 and3.1420.
  - steps:
    - Item:
      - index: 1
      - expression: Both round to3.14
      - reason: The rounding rule merges distinct inputs.
    - Item:
      - index: 2
      - expression: A decoder cannot tell which original was supplied
      - reason: The encoded value does not retain the distinction.
  - result:
    - conclusion: This mapping is lossy.
  - interpretation: A smaller representation can be appropriate if the discarded error is explicitly acceptable.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: This mapping is lossy.
  - limits: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The run-length examples count literal ASCII characters and omit headers by explicit agreement.
    - The fixed-length bound concerns every n-bit input, not one selected compressible input.
    - A decoder and an unambiguous format are part of a lossless scheme.

## Glossary

- Item:
  - id: local-compression-lossless
  - title: Lossless compression
  - definition: Encoding that allows exact recovery of every permitted original.
  - example: A declared run-length format can reconstruct repeated letters.
  - symbols:
    []
- Item:
  - id: local-compression-lossy
  - title: Lossy compression
  - definition: Encoding that intentionally merges some permitted originals.
  - example: Two decimal inputs can share one rounded value.
  - symbols:
    []
- Item:
  - id: local-compression-format-overhead
  - title: Format overhead
  - definition: Extra representation required to identify and decode a format.
  - example: A real archive may need headers beyond A5B3.
  - symbols:
    []
- Item:
  - id: local-compression-collision
  - title: Encoding collision
  - definition: Distinct originals receiving the same encoded representation.
  - example: Eight originals cannot fit injectively into four outputs.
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
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:compression
- renderer id: compression-visual-model
- renderer version: 1
- model id: compression-visual-model
- model revision: 1
- expression id: ast:compression:expression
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
      - case-1: Runs save characters
      - case-2: Alternation expands
      - case-3: Fixed-length impossibility
      - case-4: Allow variable lengths up to two
      - case-5: Round away detail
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
  - Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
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
  - prompt: When can a shorter representation still recover every original exactly?
  - answer: Lossless compression uses a uniquely decodable representation to recover an original exactly. Some inputs become shorter by exploiting structure, but no fixed-length lossless scheme can shorten every possible input of the same length. Lossy compression instead permits specified distinctions to be discarded.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Runs save characters
  - mapping: A useful claim states exactly which overhead was omitted.
  - limitations: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - evidence kind: constructed_example
  - example ref: math:example:compression:case-1
- Item:
  - context: Alternation expands
  - mapping: A compressor can expand inputs with the wrong structure.
  - limitations: Character counts are not a benchmark of a real file format or entropy coder. A counting bound does not identify the best compressor for a particular source distribution.
  - evidence kind: constructed_example
  - example ref: math:example:compression:case-2

## Source Refs

- source:local-completion:compression

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:compression. [Original offline authoring: Compression](). Locator: content/planning/local-systems-completion.json · compression. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
