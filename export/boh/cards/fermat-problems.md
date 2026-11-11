---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:fermat-problems", "id": "math:concept:fermat-problems", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:fermat-problems", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d26c51fde9c2af6d8645bcb8dcdb02eccdaaaeacb8d25e7d72844f981a55d06a"}, "purpose": "How far can an integer-power example take us toward a universal claim?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d26c51fde9c2af6d8645bcb8dcdb02eccdaaaeacb8d25e7d72844f981a55d06a", "status": "draft", "title": "Fermat problems", "topics": ["mathematics", "number-theory", "fermat problems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Fermat problems

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:fermat-problems; revision 0.1.0-draft. Setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case. Expression: $a^n+b^n=c^n,\qquad a,b,c,n\in\mathbb Z_{>0}$. Conditions required for a defined value (a case may test their violation): The unknowns are positive integers, not arbitrary real numbers. A failed trial disproves only that candidate triple. The fourth-power modular test below rules out the both-odd case only. Scope: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.

## Schema Version

0.1.0

## Id

math:concept:fermat-problems

## Slug

fermat-problems

## Type

concept

## Title

Fermat problems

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

- fermat problems

## Branches

- number-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

How far can an integer-power example take us toward a universal claim?

## Meaning

Integer power equations can invite both constructions and impossibility arguments. The equation a squared + b squared = c squared has positive integer solutions. The statement known as Fermat’s last theorem excludes positive integer solutions to a to the n + b to the n = c to the n for every integer n greater than two; checking examples is not a proof of that theorem.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:pythagorean-theorem
  - math:concept:modular-arithmetic
- depth:
  []

## Definition

- setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case.
- formal latex: a^n+b^n=c^n,\qquad a,b,c,n\in\mathbb Z_{>0}
- signature:
  - n: positive integer exponent
  - \equiv: congruence modulo a stated integer
- conditions:
  - The unknowns are positive integers, not arbitrary real numbers.
  - A failed trial disproves only that candidate triple.
  - The fourth-power modular test below rules out the both-odd case only.
- domain notes: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:fermat-problems

## Grammar

- pronunciation: Fermat problems
- expression latex: a^n+b^n=c^n,\qquad a,b,c,n\in\mathbb Z_{>0}
- formation rule: Integer power equations can invite both constructions and impossibility arguments. The equation a squared + b squared = c squared has positive integer solutions. The statement known as Fermat’s last theorem excludes positive integer solutions to a to the n + b to the n = c to the n for every integer n greater than two; checking examples is not a proof of that theorem.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: positive integer exponent
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \equiv
    - role: congruence modulo a stated integer
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:fermat-problems:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a^n+b^n=c^n,\qquad a,b,c,n\in\mathbb Z_{>0}
      - scope ref: scope:fermat-problems
  - scopes:
    - Item:
      - id: scope:fermat-problems
      - kind: guidedConcept
      - domain condition: The unknowns are positive integers, not arbitrary real numbers. A failed trial disproves only that candidate triple. The fourth-power modular test below rules out the both-odd case only.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: Squares of three and four add to the square of five.
  - status: author-derived guided explanation; review pending
  - conditions: The unknowns are positive integers, not arbitrary real numbers. A failed trial disproves only that candidate triple. The fourth-power modular test below rules out the both-odd case only.
  - derivation: 3^2+4^2=9+16=25=5^2
- Item:
  - claim: The same three integers fail at exponent three.
  - status: author-derived guided explanation; review pending
  - conditions: The unknowns are positive integers, not arbitrary real numbers. A failed trial disproves only that candidate triple. The fourth-power modular test below rules out the both-odd case only.
  - derivation: 3^3+4^3=91\ne125=5^3
- Item:
  - claim: An integer fourth power is zero or one modulo sixteen, so two odd fourth powers cannot sum to a fourth power.
  - status: author-derived guided explanation; review pending
  - conditions: The unknowns are positive integers, not arbitrary real numbers. A failed trial disproves only that candidate triple. The fourth-power modular test below rules out the both-odd case only.
  - derivation: 1+1\equiv2\pmod{16},\quad c^4\equiv0\text{ or }1\pmod{16}

## Examples

- Item:
  - id: math:example:fermat-problems:case-1
  - title: A small square solution
  - role: original_guided_example
  - question: A small square solution
  - setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case.
  - assumptions:
    - Use exactly the stated case givens: Use positive integers 3, 4, and 5 with exponent 2.
  - inputs:
    - description: Use positive integers 3, 4, and 5 with exponent 2.
  - steps:
    - Item:
      - index: 1
      - expression: 3^2+4^2=9+16
      - reason: Compute all three squares.
    - Item:
      - index: 2
      - expression: 3^2+4^2=5^2
      - reason: This is an actual positive integer solution at exponent two.
  - result:
    - conclusion: 3^2+4^2=5^2
  - interpretation: This is an actual positive integer solution at exponent two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 3^2+4^2=5^2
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
- Item:
  - id: math:example:fermat-problems:case-2
  - title: Another square solution
  - role: original_guided_example
  - question: Another square solution
  - setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case.
  - assumptions:
    - Use exactly the stated case givens: Use 5, 12, and 13 with exponent 2.
  - inputs:
    - description: Use 5, 12, and 13 with exponent 2.
  - steps:
    - Item:
      - index: 1
      - expression: 5^2+12^2=25+144=169
      - reason: Compare with the square of thirteen.
    - Item:
      - index: 2
      - expression: 5^2+12^2=13^2
      - reason: One construction is not the only square solution.
  - result:
    - conclusion: 5^2+12^2=13^2
  - interpretation: One construction is not the only square solution.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 5^2+12^2=13^2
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
- Item:
  - id: math:example:fermat-problems:case-3
  - title: The same lengths at exponent three
  - role: original_guided_example
  - question: The same lengths at exponent three
  - setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case.
  - assumptions:
    - Use exactly the stated case givens: Test 3, 4, and 5 with exponent 3.
  - inputs:
    - description: Test 3, 4, and 5 with exponent 3.
  - steps:
    - Item:
      - index: 1
      - expression: 3^3+4^3=27+64=91
      - reason: Evaluate both sides exactly.
    - Item:
      - index: 2
      - expression: 91\ne125=5^3
      - reason: Only this candidate has been excluded.
  - result:
    - conclusion: 91\ne125=5^3
  - interpretation: Only this candidate has been excluded.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 91\ne125=5^3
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
- Item:
  - id: math:example:fermat-problems:case-4
  - title: Even fourth powers
  - role: original_guided_example
  - question: Even fourth powers
  - setting: A learner tests integer right-triangle lengths, then asks which reasoning survives when squares are replaced by fourth powers. A modular obstruction rules out one parity case without pretending to settle every case.
  - assumptions:
    - Use exactly the stated case givens: Write an even integer as 2k.
  - inputs:
    - description: Write an even integer as 2k.
  - steps:
    - Item:
      - index: 1
      - expression: (2k)^4=16k^4
      - reason: Factor out the fourth power of two.
    - Item:
      - index: 2
      - expression: (2k)^4\equiv0\pmod{16}
      - reason: Every even fourth power has zero residue modulo sixteen.
  - result:
    - conclusion: (2k)^4\equiv0\pmod{16}
  - interpretation: Every even fourth power has zero residue modulo sixteen.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (2k)^4\equiv0\pmod{16}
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
- Item:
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

## Glossary

- Item:
  - id: local-fermat-problems-diophantine-equation
  - title: Diophantine equation
  - definition: An equation whose solutions are required to be integers.
  - example: a squared + b squared = c squared is Diophantine when a,b,c are integers.
  - symbols:
    []
- Item:
  - id: local-fermat-problems-candidate-solution
  - title: Candidate solution
  - definition: A proposed tuple that must be substituted into the equation.
  - example: (3,4,5) works at exponent two but not three.
  - symbols:
    []
- Item:
  - id: local-fermat-problems-modular-obstruction
  - title: Modular obstruction
  - definition: A residue condition that makes a proposed integer solution impossible.
  - example: Two odd fourth powers sum to residue two modulo sixteen, which is not a fourth-power residue.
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
  - target: math:concept:pythagorean-theorem
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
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

## Prompts

- Item:
  - prompt: How far can an integer-power example take us toward a universal claim?
  - answer: Integer power equations can invite both constructions and impossibility arguments. The equation a squared + b squared = c squared has positive integer solutions. The statement known as Fermat’s last theorem excludes positive integer solutions to a to the n + b to the n = c to the n for every integer n greater than two; checking examples is not a proof of that theorem.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A small square solution
  - mapping: This is an actual positive integer solution at exponent two.
  - limitations: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.
  - evidence kind: constructed_example
  - example ref: math:example:fermat-problems:case-1
- Item:
  - context: Another square solution
  - mapping: One construction is not the only square solution.
  - limitations: Neither the finite trials nor the single parity obstruction proves Fermat’s last theorem. The statement and its proof are explicitly separate.
  - evidence kind: constructed_example
  - example ref: math:example:fermat-problems:case-2

## Source Refs

- source:local-completion:fermat-problems

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:fermat-problems. [Original offline authoring: Fermat problems](). Locator: content/planning/local-math-completion.json · fermat-problems. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
