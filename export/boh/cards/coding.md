---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:coding", "id": "math:concept:coding", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:coding", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "54a9fecbf05d3ea3eb35669a300f32f8dfb93e416b7fe5b24fa09f6955beb295"}, "purpose": "What does an extra parity position detect, and what can it miss?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "54a9fecbf05d3ea3eb35669a300f32f8dfb93e416b7fe5b24fa09f6955beb295", "status": "draft", "title": "Coding", "topics": ["mathematics", "information", "coding"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Coding

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:coding; revision 0.1.0-draft. Setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks. Expression: $C(a,b)=(a,b,(a+b)\bmod2)$. Conditions required for a defined value (a case may test their violation): The source message contains exactly two bits and the transmitted block three bits. The code uses even total parity. The receiver knows the block boundary and the code; timing errors are omitted. Scope: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.

## Schema Version

0.1.0

## Id

math:concept:coding

## Slug

coding

## Type

concept

## Title

Coding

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

- coding

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

What does an extra parity position detect, and what can it miss?

## Meaning

A code maps source messages into signal patterns under an agreed rule. Redundant patterns can reveal some errors. A single even-parity position detects one changed bit in the stated block, but it neither uniquely corrects every one-bit error nor detects every two-bit error.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:hamming-code
  - math:concept:numeral-system
- depth:
  []

## Definition

- setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
- formal latex: C(a,b)=(a,b,(a+b)\bmod2)
- signature:
  - C: the declared even-parity encoding function
  - a: first source bit
  - b: second source bit
  - \bmod2: remainder after division by two
  - p: the appended even-parity bit
  - C(a,b): the codeword assigned by the declared parity encoder to source pair a,b
  - C(1,0): the particular encoded block101 assigned to source pair1,0
  - C(0,1): the particular encoded block011 assigned to source pair0,1
- conditions:
  - The source message contains exactly two bits and the transmitted block three bits.
  - The code uses even total parity.
  - The receiver knows the block boundary and the code; timing errors are omitted.
- domain notes: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:coding

## Grammar

- pronunciation: Coding
- expression latex: C(a,b)=(a,b,(a+b)\bmod2)
- formation rule: A code maps source messages into signal patterns under an agreed rule. Redundant patterns can reveal some errors. A single even-parity position detects one changed bit in the stated block, but it neither uniquely corrects every one-bit error nor detects every two-bit error.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: C
    - role: the declared even-parity encoding function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: first source bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second source bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bmod2
    - role: remainder after division by two
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: the appended even-parity bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C(a,b)
    - role: the codeword assigned by the declared parity encoder to source pair a,b
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C(1,0)
    - role: the particular encoded block101 assigned to source pair1,0
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C(0,1)
    - role: the particular encoded block011 assigned to source pair0,1
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:coding:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: C(a,b)=(a,b,(a+b)\bmod2)
      - scope ref: scope:coding
  - scopes:
    - Item:
      - id: scope:coding
      - kind: guidedConcept
      - domain condition: The source message contains exactly two bits and the transmitted block three bits. The code uses even total parity. The receiver knows the block boundary and the code; timing errors are omitted.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: Keep the source bits and append the chosen parity bit.
  - status: author-derived guided explanation; review pending
  - conditions: The source message contains exactly two bits and the transmitted block three bits. The code uses even total parity. The receiver knows the block boundary and the code; timing errors are omitted.
  - derivation: p=(a+b)\bmod2
- Item:
  - claim: A valid block has even total parity.
  - status: author-derived guided explanation; review pending
  - conditions: The source message contains exactly two bits and the transmitted block three bits. The code uses even total parity. The receiver knows the block boundary and the code; timing errors are omitted.
  - derivation: (a+b+p)\bmod2=0
- Item:
  - claim: A failed check identifies an inconsistency, not necessarily the changed position.
  - status: author-derived guided explanation; review pending
  - conditions: The source message contains exactly two bits and the transmitted block three bits. The code uses even total parity. The receiver knows the block boundary and the code; timing errors are omitted.
  - derivation: \mathrm{detected}\ne\mathrm{uniquely\ corrected}

## Examples

- Item:
  - id: math:example:coding:case-1
  - title: Encode status10
  - role: original_guided_example
  - question: Encode status10
  - setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
  - assumptions:
    - Use exactly the stated case givens: Source bits a=1,b=0.
  - inputs:
    - description: Source bits a=1,b=0.
  - steps:
    - Item:
      - index: 1
      - expression: p=(1+0) mod2=1
      - reason: One source one requires another one for even parity.
    - Item:
      - index: 2
      - expression: C(1,0)=101
      - reason: Append the parity position after the source.
  - result:
    - conclusion: Block101.
  - interpretation: The block contains the original status plus a redundant check.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Block101.
  - limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source message contains exactly two bits and the transmitted block three bits.
    - The code uses even total parity.
    - The receiver knows the block boundary and the code; timing errors are omitted.
- Item:
  - id: math:example:coding:case-2
  - title: Encode status01
  - role: original_guided_example
  - question: Encode status01
  - setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
  - assumptions:
    - Use exactly the stated case givens: Source bits a=0,b=1.
  - inputs:
    - description: Source bits a=0,b=1.
  - steps:
    - Item:
      - index: 1
      - expression: p=(0+1) mod2=1
      - reason: The other source order has the same parity.
    - Item:
      - index: 2
      - expression: C(0,1)=011
      - reason: Keep the source order unchanged.
  - result:
    - conclusion: Block011.
  - interpretation: Parity does not replace the source bits; it constrains their encoded block.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Block011.
  - limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source message contains exactly two bits and the transmitted block three bits.
    - The code uses even total parity.
    - The receiver knows the block boundary and the code; timing errors are omitted.
- Item:
  - id: math:example:coding:case-3
  - title: Detect a single flip
  - role: original_guided_example
  - question: Detect a single flip
  - setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
  - assumptions:
    - Use exactly the stated case givens: Send101; receive001 after the first position changes.
  - inputs:
    - description: Send101; receive001 after the first position changes.
  - steps:
    - Item:
      - index: 1
      - expression: Received total=0+0+1=1
      - reason: Count the ones in the received block.
    - Item:
      - index: 2
      - expression: 1 mod2=1, not0
      - reason: The block violates the even-parity rule.
  - result:
    - conclusion: An error is detected.
  - interpretation: The receiver knows the block is inconsistent with this code.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: An error is detected.
  - limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source message contains exactly two bits and the transmitted block three bits.
    - The code uses even total parity.
    - The receiver knows the block boundary and the code; timing errors are omitted.
- Item:
  - id: math:example:coding:case-4
  - title: Two flips can pass
  - role: original_guided_example
  - question: Two flips can pass
  - setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
  - assumptions:
    - Use exactly the stated case givens: Send000; receive110 after two positions change.
  - inputs:
    - description: Send000; receive110 after two positions change.
  - steps:
    - Item:
      - index: 1
      - expression: Received total=1+1+0=2
      - reason: Two changes preserve even parity in this example.
    - Item:
      - index: 2
      - expression: 2 mod2=0
      - reason: The received block passes the check.
  - result:
    - conclusion: The error is not detected.
  - interpretation: A passed parity check is not proof that no error occurred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The error is not detected.
  - limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source message contains exactly two bits and the transmitted block three bits.
    - The code uses even total parity.
    - The receiver knows the block boundary and the code; timing errors are omitted.
- Item:
  - id: math:example:coding:case-5
  - title: Why detection is not correction
  - role: original_guided_example
  - question: Why detection is not correction
  - setting: A parcel scanner sends two status bits and appends their parity. Highlight the check bit, flip selected received positions, and compare valid and invalid blocks.
  - assumptions:
    - Use exactly the stated case givens: Receive001; assume at most one changed position.
  - inputs:
    - description: Receive001; assume at most one changed position.
  - steps:
    - Item:
      - index: 1
      - expression: 000 and011 each differ from001 in one position
      - reason: Two valid source codewords fit the same error bound.
    - Item:
      - index: 2
      - expression: 101 also differs from001 in one position
      - reason: A third valid candidate exists.
  - result:
    - conclusion: The original block is not unique.
  - interpretation: One parity check detects this inconsistency without supplying enough information for unique repair.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The original block is not unique.
  - limits: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source message contains exactly two bits and the transmitted block three bits.
    - The code uses even total parity.
    - The receiver knows the block boundary and the code; timing errors are omitted.

## Glossary

- Item:
  - id: local-coding-preparation-encoding-map
  - title: Encoding map
  - definition: A specified assignment from messages to signal patterns.
  - example: C maps10 to101.
  - symbols:
    []
- Item:
  - id: local-coding-preparation-parity-position
  - title: Parity position
  - definition: A redundant position selected to enforce an even or odd total of ones.
  - example: The final1 in101 enforces even parity.
  - symbols:
    []
- Item:
  - id: local-coding-preparation-block-boundary
  - title: Block boundary
  - definition: The start and end of the signal group decoded as one unit.
  - example: The receiver groups exactly three bits at a time.
  - symbols:
    []
- Item:
  - id: local-coding-preparation-detection-versus-correction
  - title: Detection versus correction
  - definition: Detection reveals inconsistency; correction identifies a particular original under a stated error model.
  - example: Received001 is inconsistent but has three one-error candidates.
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
  - target: math:concept:numeral-system
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:coding
- renderer id: coding-visual-model
- renderer version: 1
- model id: coding-visual-model
- model revision: 1
- expression id: ast:coding:expression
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
      - case-1: Encode status10
      - case-2: Encode status01
      - case-3: Detect a single flip
      - case-4: Two flips can pass
      - case-5: Why detection is not correction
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
  - This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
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
  - prompt: What does an extra parity position detect, and what can it miss?
  - answer: A code maps source messages into signal patterns under an agreed rule. Redundant patterns can reveal some errors. A single even-parity position detects one changed bit in the stated block, but it neither uniquely corrects every one-bit error nor detects every two-bit error.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Encode status10
  - mapping: The block contains the original status plus a redundant check.
  - limitations: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - evidence kind: constructed_example
  - example ref: math:example:coding:case-1
- Item:
  - context: Encode status01
  - mapping: Parity does not replace the source bits; it constrains their encoded block.
  - limitations: This is a fixed three-bit toy code. It does not correct synchronization errors, certify a real protocol, or establish the capabilities of stronger error-correcting codes.
  - evidence kind: constructed_example
  - example ref: math:example:coding:case-2

## Source Refs

- source:local-completion:coding

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:coding. [Original offline authoring: Coding](). Locator: content/planning/local-systems-preparation-completion.json · coding. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
