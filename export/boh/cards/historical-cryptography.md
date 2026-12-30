---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:historical-cryptography", "id": "math:concept:historical-cryptography", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:historical-cryptography", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "349b69c5b84f5a6616de6b4529247724f81692be52bdabb4fa65f6477418e394"}, "purpose": "What can a simple substitution hide, and what does it expose?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "349b69c5b84f5a6616de6b4529247724f81692be52bdabb4fa65f6477418e394", "status": "draft", "title": "Historical cryptography", "topics": ["mathematics", "computation", "historical cryptography"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Historical cryptography

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:historical-cryptography; revision 0.1.0-draft. Setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same. Expression: $c=(m+k)\bmod26,\qquad m=(c-k)\bmod26$. Conditions required for a defined value (a case may test their violation): Only the declared uppercase 26-letter alphabet is encoded. Sender and receiver use the same indexing and key. This is an insecure educational cipher, not a recommendation for protecting information. Scope: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.

## Schema Version

0.1.0

## Id

math:concept:historical-cryptography

## Slug

historical-cryptography

## Type

concept

## Title

Historical cryptography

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

- historical cryptography

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

What can a simple substitution hide, and what does it expose?

## Meaning

A substitution rule replaces symbols according to a key. A shift cipher makes the transformation easy to inspect: encode letters as residues, add a key, and reduce modulo the alphabet size. Its regularity also exposes why hiding a rule or trying a small key space does not provide modern security.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:modular-arithmetic
- depth:
  []

## Definition

- setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same.
- formal latex: c=(m+k)\bmod26,\qquad m=(c-k)\bmod26
- signature:
  - m: plaintext letter encoded A=0 through Z=25
  - k: shift key
  - c: ciphertext letter number
- conditions:
  - Only the declared uppercase 26-letter alphabet is encoded.
  - Sender and receiver use the same indexing and key.
  - This is an insecure educational cipher, not a recommendation for protecting information.
- domain notes: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:historical-cryptography

## Grammar

- pronunciation: Historical cryptography
- expression latex: c=(m+k)\bmod26,\qquad m=(c-k)\bmod26
- formation rule: A substitution rule replaces symbols according to a key. A shift cipher makes the transformation easy to inspect: encode letters as residues, add a key, and reduce modulo the alphabet size. Its regularity also exposes why hiding a rule or trying a small key space does not provide modern security.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: m
    - role: plaintext letter encoded A=0 through Z=25
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: shift key
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: ciphertext letter number
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:historical-cryptography:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: c=(m+k)\bmod26,\qquad m=(c-k)\bmod26
      - scope ref: scope:historical-cryptography
  - scopes:
    - Item:
      - id: scope:historical-cryptography
      - kind: guidedConcept
      - domain condition: Only the declared uppercase 26-letter alphabet is encoded. Sender and receiver use the same indexing and key. This is an insecure educational cipher, not a recommendation for protecting information.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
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
  - claim: Replace the letter with its alphabet index.
  - status: author-derived guided explanation; review pending
  - conditions: Only the declared uppercase 26-letter alphabet is encoded. Sender and receiver use the same indexing and key. This is an insecure educational cipher, not a recommendation for protecting information.
  - derivation: A\mapsto0,\quad Z\mapsto25
- Item:
  - claim: Addition wraps around the finite alphabet.
  - status: author-derived guided explanation; review pending
  - conditions: Only the declared uppercase 26-letter alphabet is encoded. Sender and receiver use the same indexing and key. This is an insecure educational cipher, not a recommendation for protecting information.
  - derivation: c=(m+k)\bmod26
- Item:
  - claim: Subtracting the key recovers the same residue.
  - status: author-derived guided explanation; review pending
  - conditions: Only the declared uppercase 26-letter alphabet is encoded. Sender and receiver use the same indexing and key. This is an insecure educational cipher, not a recommendation for protecting information.
  - derivation: (m+k-k)\bmod26=m

## Examples

- Item:
  - id: math:example:historical-cryptography:case-1
  - title: Shift forward
  - role: original_guided_example
  - question: Shift forward
  - setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same.
  - assumptions:
    - Use exactly the stated case givens: A has index0; key3.
  - inputs:
    - description: A has index0; key3.
  - steps:
    - Item:
      - index: 1
      - expression: 0+3=3
      - reason: Add the shared key.
    - Item:
      - index: 2
      - expression: 3 mod26=3, which is D
      - reason: The result is already in range.
  - result:
    - conclusion: A encodes as D.
  - interpretation: The key changes the symbol, not the underlying letter count.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A encodes as D.
  - limits: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the declared uppercase 26-letter alphabet is encoded.
    - Sender and receiver use the same indexing and key.
    - This is an insecure educational cipher, not a recommendation for protecting information.
- Item:
  - id: math:example:historical-cryptography:case-2
  - title: Wrap around
  - role: original_guided_example
  - question: Wrap around
  - setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same.
  - assumptions:
    - Use exactly the stated case givens: Z has index25; key3.
  - inputs:
    - description: Z has index25; key3.
  - steps:
    - Item:
      - index: 1
      - expression: 25+3=28
      - reason: The shifted index leaves the alphabet range.
    - Item:
      - index: 2
      - expression: 28 mod26=2, which is C
      - reason: Wrap by the alphabet size.
  - result:
    - conclusion: Z encodes as C.
  - interpretation: Modular arithmetic makes the alphabet circular.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Z encodes as C.
  - limits: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the declared uppercase 26-letter alphabet is encoded.
    - Sender and receiver use the same indexing and key.
    - This is an insecure educational cipher, not a recommendation for protecting information.
- Item:
  - id: math:example:historical-cryptography:case-3
  - title: Decode the message
  - role: original_guided_example
  - question: Decode the message
  - setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same.
  - assumptions:
    - Use exactly the stated case givens: Ciphertext C has index2; key3.
  - inputs:
    - description: Ciphertext C has index2; key3.
  - steps:
    - Item:
      - index: 1
      - expression: 2−3=−1
      - reason: Undo the shift before normalization.
    - Item:
      - index: 2
      - expression: −1 mod26=25, which is Z
      - reason: Choose the nonnegative residue.
  - result:
    - conclusion: C decodes as Z.
  - interpretation: The inverse rule works across the boundary too.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: C decodes as Z.
  - limits: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the declared uppercase 26-letter alphabet is encoded.
    - Sender and receiver use the same indexing and key.
    - This is an insecure educational cipher, not a recommendation for protecting information.
- Item:
  - id: math:example:historical-cryptography:case-4
  - title: Compose keys
  - role: original_guided_example
  - question: Compose keys
  - setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same.
  - assumptions:
    - Use exactly the stated case givens: Letter H has index7; apply key5 then key8.
  - inputs:
    - description: Letter H has index7; apply key5 then key8.
  - steps:
    - Item:
      - index: 1
      - expression: (7+5) mod26=12
      - reason: The first shift gives M.
    - Item:
      - index: 2
      - expression: (12+8) mod26=20; (5+8) mod26=13
      - reason: The composed transformation is one shift by 13.
  - result:
    - conclusion: H becomes U.
  - interpretation: Two shift stages do not create a large new key family.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: H becomes U.
  - limits: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the declared uppercase 26-letter alphabet is encoded.
    - Sender and receiver use the same indexing and key.
    - This is an insecure educational cipher, not a recommendation for protecting information.
- Item:
  - id: math:example:historical-cryptography:case-5
  - title: Observe leakage
  - role: original_guided_example
  - question: Observe leakage
  - setting: A puzzle desk uses an alphabet ring with 26 letters. Compare the original and substituted letters in each worked example and look for features of the message that stay the same.
  - assumptions:
    - Use exactly the stated case givens: Plaintext A A B; key3.
  - inputs:
    - description: Plaintext A A B; key3.
  - steps:
    - Item:
      - index: 1
      - expression: 0,0,1 become 3,3,4
      - reason: Identical plaintext letters receive identical substitutions.
    - Item:
      - index: 2
      - expression: The pattern repeated,repeated,new remains repeated,repeated,new
      - reason: A symbol substitution preserves equality positions.
  - result:
    - conclusion: Ciphertext D D E.
  - interpretation: Repeated-letter structure survives even before the key is recovered.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ciphertext D D E.
  - limits: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the declared uppercase 26-letter alphabet is encoded.
    - Sender and receiver use the same indexing and key.
    - This is an insecure educational cipher, not a recommendation for protecting information.

## Glossary

- Item:
  - id: local-historical-cryptography-plaintext
  - title: Plaintext
  - definition: The message representation before encryption.
  - example: AAB is the puzzle plaintext.
  - symbols:
    []
- Item:
  - id: local-historical-cryptography-ciphertext
  - title: Ciphertext
  - definition: The representation after applying an encryption rule.
  - example: DDE is its shift-by-three ciphertext.
  - symbols:
    []
- Item:
  - id: local-historical-cryptography-key-space
  - title: Key space
  - definition: The set of distinct keys allowed by a system.
  - example: A shift alphabet has only 26 distinct residues.
  - symbols:
    []
- Item:
  - id: local-historical-cryptography-substitution
  - title: Substitution
  - definition: A rule replacing a symbol with another symbol.
  - example: The same key always replaces A with D in this example.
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
  - target: math:concept:modular-arithmetic
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:historical-cryptography
- renderer id: historical-cryptography-visual-model
- renderer version: 1
- model id: historical-cryptography-visual-model
- model revision: 1
- expression id: ast:historical-cryptography:expression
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
      - case-1: Shift forward
      - case-2: Wrap around
      - case-3: Decode the message
      - case-4: Compose keys
      - case-5: Observe leakage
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
  - No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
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
  - prompt: What can a simple substitution hide, and what does it expose?
  - answer: A substitution rule replaces symbols according to a key. A shift cipher makes the transformation easy to inspect: encode letters as residues, add a key, and reduce modulo the alphabet size. Its regularity also exposes why hiding a rule or trying a small key space does not provide modern security.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Shift forward
  - mapping: The key changes the symbol, not the underlying letter count.
  - limitations: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - evidence kind: constructed_example
  - example ref: math:example:historical-cryptography:case-1
- Item:
  - context: Wrap around
  - mapping: Modular arithmetic makes the alphabet circular.
  - limitations: No historical date, attribution, or universal account of past cryptography is asserted. The small key space and preserved patterns make this cipher unsuitable for real confidentiality.
  - evidence kind: constructed_example
  - example ref: math:example:historical-cryptography:case-2

## Source Refs

- source:local-completion:historical-cryptography

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:historical-cryptography. [Original offline authoring: Historical cryptography](). Locator: content/planning/local-systems-completion.json · historical-cryptography. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
