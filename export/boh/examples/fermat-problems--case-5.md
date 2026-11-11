---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:fermat-problems:case-5", "id": "math:example:fermat-problems:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:fermat-problems", "example_id": "math:example:fermat-problems:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d26c51fde9c2af6d8645bcb8dcdb02eccdaaaeacb8d25e7d72844f981a55d06a"}, "purpose": "How far can an integer-power example take us toward a universal claim?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d26c51fde9c2af6d8645bcb8dcdb02eccdaaaeacb8d25e7d72844f981a55d06a", "status": "draft", "title": "The both-odd fourth-power case", "topics": ["mathematics", "number-theory", "fermat problems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# The both-odd fourth-power case

Parent card: math:concept:fermat-problems; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:fermat-problems; revision 0.1.0-draft. Setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case. Expression: $a^n+b^n=c^n,\qquad a,b,c,n\in\mathbb Z_{>0}$. Conditions required for a defined value (a case may test their violation): The unknowns are positive integers, not arbitrary real numbers. A failed trial disproves only that candidate triple. The fourth-power modular test below rules out the both-odd case only. Scope: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.

Case unit math:example:fermat-problems:case-5. Setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case. Inputs: {"description": "Let a and b be odd, and suppose a to the fourth + b to the fourth = c to the fourth."}. Result: {"conclusion": "c^4\\not\\equiv2\\pmod{16}"}. Limits: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.

## Complete worked case

- id: math:example:fermat-problems:case-5
- title: The both-odd fourth-power case
- role: original_guided_example
- question: The both-odd fourth-power case
- setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case.
- assumptions:
  - Use exactly the stated case givens: Let a and b be odd, and suppose a to the fourth + b to the fourth = c to the fourth.
- inputs:
  - description: Let a and b be odd, and suppose a to the fourth + b to the fourth = c to the fourth.
- steps:
  - Item:
    - index: 1
    - expression: a^4+b^4\equiv1+1\equiv2\pmod{16}
    - reason: Compare the only possible fourth-power residues.
  - Item:
    - index: 2
    - expression: c^4\not\equiv2\pmod{16}
    - reason: This parity case is impossible because any fourth power has residue zero or one.
- result:
  - conclusion: c^4\not\equiv2\pmod{16}
- interpretation: This parity case is impossible because any fourth power has residue zero or one.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: c^4\not\equiv2\pmod{16}
- limits: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The unknowns are positive integers, not arbitrary real numbers.
  - A failed trial disproves only that candidate triple.
  - The fourth-power modular test below rules out the both-odd case only.

## Written exploration recipe

- component id: component:fermat-problems
- renderer id: fermat-problems-visual-model
- renderer version: 1
- model id: fermat-problems-visual-model
- model revision: 1
- expression id: ast:fermat-problems:expression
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
      - case-1: A small square solution
      - case-2: Another square solution
      - case-3: The same lengths at exponent three
      - case-4: Even fourth powers
      - case-5: The both-odd fourth-power case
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
  - Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.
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

- Source ID: source:local-completion:fermat-problems. [Original offline authoring: Fermat problems](). Locator: content/planning/local-math-completion.json · fermat-problems. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
