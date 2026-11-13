---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:public-key-cryptography:case-4", "id": "math:example:public-key-cryptography:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:public-key-cryptography", "example_id": "math:example:public-key-cryptography:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9c10ff895ba3aa7d10ef519bb2093e41b66add662c97b2e7981e81dc15d1a7ef"}, "purpose": "How can a public operation have a separately held inverse?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9c10ff895ba3aa7d10ef519bb2093e41b66add662c97b2e7981e81dc15d1a7ef", "status": "draft", "title": "Deterministic repetition", "topics": ["mathematics", "computation", "public key cryptography"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Deterministic repetition

Parent card: math:concept:public-key-cryptography; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:public-key-cryptography; revision 0.1.0-draft. Setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue. Expression: $n=33,\quad e=3,\quad d=7,\qquad c=m^e\bmod n,\quad m=c^d\bmod n$. Conditions required for a defined value (a case may test their violation): The toy modulus is the product of distinct primes 3 and 11. The exponents satisfy 3×7=21≡1 modulo 20. Raw deterministic RSA with these tiny parameters provides no practical security. Scope: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.

Case unit math:example:public-key-cryptography:case-4. Setting: A puzzle mailbox publishes a cubing rule modulo 33. A sender transforms a number using that public rule; the receiver uses a private exponent to recover the original residue. Inputs: {"description": "Same public key; send message4 twice."}. Result: {"conclusion": "Both ciphertexts equal31."}. Limits: The arithmetic is a teaching example, not a security proof, implementation, or deployment guide. Knowledge of the small factors makes this private exponent easy to reconstruct; no equivalence between factoring and every RSA attack is asserted.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:public-key-cryptography. [Original offline authoring: Public-key cryptography](). Locator: content/planning/local-systems-completion.json · public-key-cryptography. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
