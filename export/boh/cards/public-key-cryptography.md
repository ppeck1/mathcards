---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:public-key-cryptography", "id": "math:concept:public-key-cryptography", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:public-key-cryptography", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1b8b80398e68fdfe41e05e21e54c42dd4606a7c4b55773040b0a05139df1d2c8"}, "purpose": "How can a public operation have a separately held inverse?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1b8b80398e68fdfe41e05e21e54c42dd4606a7c4b55773040b0a05139df1d2c8", "status": "draft", "title": "Public-key cryptography", "topics": ["mathematics", "computation", "public key cryptography"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Public-key cryptography

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:public-key-cryptography; revision 0.1.0-draft. Setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue. Expression: $n=33,\quad e=3,\quad d=7,\qquad c=m^e\bmod n,\quad m=c^d\bmod n$. Conditions required for a defined value (a case may test their violation): The toy modulus is the product of distinct primes 3 and 11. The exponents satisfy 3×7=21≡1 modulo 20. Raw deterministic RSA with these tiny parameters provides no practical security. Scope: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.

## Schema Version

0.1.0

## Id

math:concept:public-key-cryptography

## Slug

public-key-cryptography

## Type

concept

## Title

Public-key cryptography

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

- public key cryptography

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a public operation have a separately held inverse?

## Meaning

Public-key cryptography separates a publicly described operation from secret information used to invert or authenticate it. A tiny RSA arithmetic example demonstrates the distinction between keys and modular exponentiation. The example is deliberately insecure: real schemes require large validated parameters, appropriate encodings, and reviewed protocols.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:modular-arithmetic
  - math:concept:prime-factorization
- depth:
  []

## Definition

- setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue.
- formal latex: n=33,\quad e=3,\quad d=7,\qquad c=m^e\bmod n,\quad m=c^d\bmod n
- signature:
  - n: toy modulus 3 times 11
  - e: public exponent
  - d: private exponent
  - m: message residue from 0 to 32
  - c: ciphertext residue
- conditions:
  - The toy modulus is the product of distinct primes 3 and 11.
  - The exponents satisfy 3×7=21≡1 modulo 20.
  - Raw deterministic RSA with these tiny parameters provides no practical security.
- domain notes: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:public-key-cryptography

## Grammar

- pronunciation: Public-key cryptography
- expression latex: n=33,\quad e=3,\quad d=7,\qquad c=m^e\bmod n,\quad m=c^d\bmod n
- formation rule: Public-key cryptography separates a publicly described operation from secret information used to invert or authenticate it. A tiny RSA arithmetic example demonstrates the distinction between keys and modular exponentiation. The example is deliberately insecure: real schemes require large validated parameters, appropriate encodings, and reviewed protocols.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: toy modulus 3 times 11
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: e
    - role: public exponent
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: d
    - role: private exponent
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: message residue from 0 to 32
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: ciphertext residue
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:public-key-cryptography:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: n=33,\quad e=3,\quad d=7,\qquad c=m^e\bmod n,\quad m=c^d\bmod n
      - scope ref: scope:public-key-cryptography
  - scopes:
    - Item:
      - id: scope:public-key-cryptography
      - kind: guidedConcept
      - domain condition: The toy modulus is the product of distinct primes 3 and 11. The exponents satisfy 3×7=21≡1 modulo 20. Raw deterministic RSA with these tiny parameters provides no practical security.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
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
  - claim: The public pair is (33,3); the private exponent is 7.
  - status: author-derived guided explanation; review pending
  - conditions: The toy modulus is the product of distinct primes 3 and 11. The exponents satisfy 3×7=21≡1 modulo 20. Raw deterministic RSA with these tiny parameters provides no practical security.
  - derivation: 3\cdot7\equiv1\pmod{20}
- Item:
  - claim: Raise the message to the public exponent and reduce.
  - status: author-derived guided explanation; review pending
  - conditions: The toy modulus is the product of distinct primes 3 and 11. The exponents satisfy 3×7=21≡1 modulo 20. Raw deterministic RSA with these tiny parameters provides no practical security.
  - derivation: c=m^3\bmod33
- Item:
  - claim: For this toy key, the private exponent recovers residues.
  - status: author-derived guided explanation; review pending
  - conditions: The toy modulus is the product of distinct primes 3 and 11. The exponents satisfy 3×7=21≡1 modulo 20. Raw deterministic RSA with these tiny parameters provides no practical security.
  - derivation: m=c^7\bmod33

## Examples

- Item:
  - id: math:example:public-key-cryptography:case-1
  - title: Encrypt four
  - role: original_guided_example
  - question: Encrypt four
  - setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue.
  - assumptions:
    - Use exactly the stated case givens: n=33,e=3,d=7; message4.
  - inputs:
    - description: n=33,e=3,d=7; message4.
  - steps:
    - Item:
      - index: 1
      - expression: 4³=64; 64 mod33=31
      - reason: Apply the public exponent.
    - Item:
      - index: 2
      - expression: 31⁷ mod33=4
      - reason: Apply the private exponent to that residue.
  - result:
    - conclusion: Message 4 is recovered.
  - interpretation: The two modular operations are paired under this key.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Message 4 is recovered.
  - limits: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The toy modulus is the product of distinct primes 3 and 11.
    - The exponents satisfy 3×7=21≡1 modulo 20.
    - Raw deterministic RSA with these tiny parameters provides no practical security.
- Item:
  - id: math:example:public-key-cryptography:case-2
  - title: Encrypt two
  - role: original_guided_example
  - question: Encrypt two
  - setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue.
  - assumptions:
    - Use exactly the stated case givens: Same key; message2.
  - inputs:
    - description: Same key; message2.
  - steps:
    - Item:
      - index: 1
      - expression: 2³ mod33=8
      - reason: Cubing gives the ciphertext.
    - Item:
      - index: 2
      - expression: 8⁷ mod33=2
      - reason: The inverse exponent returns the message.
  - result:
    - conclusion: Ciphertext 8 recovers 2.
  - interpretation: The rule applies to another residue without a new key.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ciphertext 8 recovers 2.
  - limits: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The toy modulus is the product of distinct primes 3 and 11.
    - The exponents satisfy 3×7=21≡1 modulo 20.
    - Raw deterministic RSA with these tiny parameters provides no practical security.
- Item:
  - id: math:example:public-key-cryptography:case-3
  - title: A fixed message
  - role: original_guided_example
  - question: A fixed message
  - setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue.
  - assumptions:
    - Use exactly the stated case givens: Same key; message10.
  - inputs:
    - description: Same key; message10.
  - steps:
    - Item:
      - index: 1
      - expression: 10³=1000; 1000 mod33=10
      - reason: This residue maps to itself.
    - Item:
      - index: 2
      - expression: 10⁷ mod33=10
      - reason: The inverse also leaves it fixed.
  - result:
    - conclusion: Ciphertext equals message10.
  - interpretation: Encryption does not imply every possible input changes appearance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ciphertext equals message10.
  - limits: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The toy modulus is the product of distinct primes 3 and 11.
    - The exponents satisfy 3×7=21≡1 modulo 20.
    - Raw deterministic RSA with these tiny parameters provides no practical security.
- Item:
  - id: math:example:public-key-cryptography:case-4
  - title: Deterministic repetition
  - role: original_guided_example
  - question: Deterministic repetition
  - setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue.
  - assumptions:
    - Use exactly the stated case givens: Same public key; send message4 twice.
  - inputs:
    - description: Same public key; send message4 twice.
  - steps:
    - Item:
      - index: 1
      - expression: 4³ mod33=31 for the first message
      - reason: The operation has no randomness.
    - Item:
      - index: 2
      - expression: 4³ mod33=31 for the second message
      - reason: Identical inputs repeat the ciphertext.
  - result:
    - conclusion: Both ciphertexts equal31.
  - interpretation: A complete secure encryption scheme needs more than this raw deterministic map.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both ciphertexts equal31.
  - limits: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The toy modulus is the product of distinct primes 3 and 11.
    - The exponents satisfy 3×7=21≡1 modulo 20.
    - Raw deterministic RSA with these tiny parameters provides no practical security.
- Item:
  - id: math:example:public-key-cryptography:case-5
  - title: A raw signature illustration
  - role: original_guided_example
  - question: A raw signature illustration
  - setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue.
  - assumptions:
    - Use exactly the stated case givens: Same toy key; representative4.
  - inputs:
    - description: Same toy key; representative4.
  - steps:
    - Item:
      - index: 1
      - expression: 4⁷ mod33=16
      - reason: Apply the private exponent to a representative.
    - Item:
      - index: 2
      - expression: 16³ mod33=4
      - reason: The public exponent checks that representative.
  - result:
    - conclusion: The arithmetic check returns4.
  - interpretation: This illustrates the algebra only; raw RSA is not a safe signature protocol.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The arithmetic check returns4.
  - limits: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The toy modulus is the product of distinct primes 3 and 11.
    - The exponents satisfy 3×7=21≡1 modulo 20.
    - Raw deterministic RSA with these tiny parameters provides no practical security.

## Glossary

- Item:
  - id: local-public-key-cryptography-public-key
  - title: Public key
  - definition: Information intended to be shared for a cryptographic operation.
  - example: The toy public key is modulus33 and exponent3.
  - symbols:
    []
- Item:
  - id: local-public-key-cryptography-private-key
  - title: Private key
  - definition: Secret information required by the intended inverse or authentication operation.
  - example: The toy inverse exponent is7.
  - symbols:
    []
- Item:
  - id: local-public-key-cryptography-modular-exponentiation
  - title: Modular exponentiation
  - definition: Exponentiation whose result is reduced to a residue.
  - example: 4³ modulo33 is31.
  - symbols:
    []
- Item:
  - id: local-public-key-cryptography-encoding
  - title: Encoding for a protocol
  - definition: A specified transformation from a message into the objects operated on by a protocol.
  - example: Real cryptographic messages require a reviewed encoding, not an arbitrary raw integer.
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
- Item:
  - target: math:concept:prime-factorization
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:public-key-cryptography
- renderer id: public-key-cryptography-visual-model
- renderer version: 1
- model id: public-key-cryptography-visual-model
- model revision: 1
- expression id: ast:public-key-cryptography:expression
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
      - case-1: Encrypt four
      - case-2: Encrypt two
      - case-3: A fixed message
      - case-4: Deterministic repetition
      - case-5: A raw signature illustration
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
  - The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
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
  - prompt: How can a public operation have a separately held inverse?
  - answer: Public-key cryptography separates a publicly described operation from secret information used to invert or authenticate it. A tiny RSA arithmetic example demonstrates the distinction between keys and modular exponentiation. The example is deliberately insecure: real schemes require large validated parameters, appropriate encodings, and reviewed protocols.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Encrypt four
  - mapping: The two modular operations are paired under this key.
  - limitations: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - evidence kind: constructed_example
  - example ref: math:example:public-key-cryptography:case-1
- Item:
  - context: Encrypt two
  - mapping: The rule applies to another residue without a new key.
  - limitations: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.
  - evidence kind: constructed_example
  - example ref: math:example:public-key-cryptography:case-2

## Source Refs

- source:local-completion:public-key-cryptography

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:public-key-cryptography. [Original offline authoring: Public-key cryptography](). Locator: content/planning/local-systems-completion.json · public-key-cryptography. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
