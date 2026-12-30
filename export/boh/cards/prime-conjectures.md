---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:prime-conjectures", "id": "math:concept:prime-conjectures", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:prime-conjectures", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0e9900e558b99e38d37ae3c3d1278d1d9f2eaedd37accdc558e2973a0faaaf8b"}, "purpose": "What can a few examples tell us about a conjecture involving primes?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0e9900e558b99e38d37ae3c3d1278d1d9f2eaedd37accdc558e2973a0faaaf8b", "status": "draft", "title": "Prime conjectures", "topics": ["mathematics", "number-theory", "prime conjectures"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Prime conjectures

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:prime-conjectures; revision 0.1.0-draft. Setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion. Expression: $\text{Even-sum claim: }\forall n\in2\mathbb Z,\ n\ge4\implies\exists p,q\in\mathbb P:\ n=p+q$. Conditions required for a defined value (a case may test their violation): A prime is an integer greater than one with only one and itself as positive divisors. Prime pairs may use the same prime unless distinctness is explicitly required. The two named claims are objects of study, not conclusions established here. No current resolution status is asserted. Scope: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.

## Schema Version

0.1.0

## Id

math:concept:prime-conjectures

## Slug

prime-conjectures

## Type

concept

## Title

Prime conjectures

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

- prime conjectures

## Branches

- number-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

What can a few examples tell us about a conjecture involving primes?

## Meaning

A prime-number claim may quantify over infinitely many integers. A successful finite test verifies its tested cases, while one counterexample disproves a universal statement. This card examines even-sum and twin-prime claims without asserting their present resolution status or supplying a general proof.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:prime-factorization
  - math:concept:quantifier
- depth:
  []

## Definition

- setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion.
- formal latex: \text{Even-sum claim: }\forall n\in2\mathbb Z,\ n\ge4\implies\exists p,q\in\mathbb P:\ n=p+q
- signature:
  - \mathbb P: set of positive prime integers
  - \mathbb Z: integers
  - n: even integer in the even-sum claim; separately a prime exponent in the explicitly different final claim
  - p: prime integer
  - q: second prime integer
  - M: arbitrary finite real bound in the twin-pair claim
- conditions:
  - A prime is an integer greater than one with only one and itself as positive divisors.
  - Prime pairs may use the same prime unless distinctness is explicitly required.
  - The two named claims are objects of study, not conclusions established here.
  - No current resolution status is asserted.
- domain notes: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:prime-conjectures

## Grammar

- pronunciation: Prime conjectures
- expression latex: \text{Even-sum claim: }\forall n\in2\mathbb Z,\ n\ge4\implies\exists p,q\in\mathbb P:\ n=p+q
- formation rule: A prime-number claim may quantify over infinitely many integers. A successful finite test verifies its tested cases, while one counterexample disproves a universal statement. This card examines even-sum and twin-prime claims without asserting their present resolution status or supplying a general proof.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbb P
    - role: set of positive prime integers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbb Z
    - role: integers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: even integer in the even-sum claim; separately a prime exponent in the explicitly different final claim
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: prime integer
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: q
    - role: second prime integer
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: M
    - role: arbitrary finite real bound in the twin-pair claim
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:prime-conjectures:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \text{Even-sum claim: }\forall n\in2\mathbb Z,\ n\ge4\implies\exists p,q\in\mathbb P:\ n=p+q
      - scope ref: scope:prime-conjectures
  - scopes:
    - Item:
      - id: scope:prime-conjectures
      - kind: guidedConcept
      - domain condition: A prime is an integer greater than one with only one and itself as positive divisors. Prime pairs may use the same prime unless distinctness is explicitly required. The two named claims are objects of study, not conclusions established here. No current resolution status is asserted.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.

## Properties

- Item:
  - claim: The even-sum claim concerns every even integer at least four.
  - status: author-derived guided explanation; review pending
  - conditions: A prime is an integer greater than one with only one and itself as positive divisors. Prime pairs may use the same prime unless distinctness is explicitly required. The two named claims are objects of study, not conclusions established here. No current resolution status is asserted.
  - derivation: n=p+q,\quad p,q\in\mathbb P
- Item:
  - claim: Twenty-eight has a checked prime decomposition.
  - status: author-derived guided explanation; review pending
  - conditions: A prime is an integer greater than one with only one and itself as positive divisors. Prime pairs may use the same prime unless distinctness is explicitly required. The two named claims are objects of study, not conclusions established here. No current resolution status is asserted.
  - derivation: 28=5+23
- Item:
  - claim: A twin-pair claim asks for prime pairs beyond every bound, which a finite list cannot establish.
  - status: author-derived guided explanation; review pending
  - conditions: A prime is an integer greater than one with only one and itself as positive divisors. Prime pairs may use the same prime unless distinctness is explicitly required. The two named claims are objects of study, not conclusions established here. No current resolution status is asserted.
  - derivation: \forall M>0\ \exists p,q\in\mathbb P:\ q-p=2,\ p>M

## Examples

- Item:
  - id: math:example:prime-conjectures:case-1
  - title: The first even case
  - role: original_guided_example
  - question: The first even case
  - setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion.
  - assumptions:
    - Use exactly the stated case givens: Test whether the even integer 4 can be written as a sum of two primes. Repeated primes are allowed.
  - inputs:
    - description: Test whether the even integer 4 can be written as a sum of two primes. Repeated primes are allowed.
  - steps:
    - Item:
      - index: 1
      - expression: 4=2+2,\quad2\in\mathbb P
      - reason: Check the two summands against the prime definition.
    - Item:
      - index: 2
      - expression: 4\text{ has the required decomposition}
      - reason: This verifies one allowed integer, including repeated primes.
  - result:
    - conclusion: 4\text{ has the required decomposition}
  - interpretation: This verifies one allowed integer, including repeated primes.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 4\text{ has the required decomposition}
  - limits: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A prime is an integer greater than one with only one and itself as positive divisors.
    - Prime pairs may use the same prime unless distinctness is explicitly required.
    - The two named claims are objects of study, not conclusions established here.
    - No current resolution status is asserted.
- Item:
  - id: math:example:prime-conjectures:case-2
  - title: A larger even case
  - role: original_guided_example
  - question: A larger even case
  - setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion.
  - assumptions:
    - Use exactly the stated case givens: Test whether 5 and 23 express the even integer 28 as a sum of two primes.
  - inputs:
    - description: Test whether 5 and 23 express the even integer 28 as a sum of two primes.
  - steps:
    - Item:
      - index: 1
      - expression: 28=5+23,\quad23\not\equiv0\pmod2,\quad23\not\equiv0\pmod3
      - reason: The only primes at most the square root of twenty-three are two and three.
    - Item:
      - index: 2
      - expression: 5,23\in\mathbb P
      - reason: Trial divisors up to the square root suffice here; this remains one case.
  - result:
    - conclusion: 5,23\in\mathbb P
  - interpretation: Trial divisors up to the square root suffice here; this remains one case.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 5,23\in\mathbb P
  - limits: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A prime is an integer greater than one with only one and itself as positive divisors.
    - Prime pairs may use the same prime unless distinctness is explicitly required.
    - The two named claims are objects of study, not conclusions established here.
    - No current resolution status is asserted.
- Item:
  - id: math:example:prime-conjectures:case-3
  - title: One twin pair
  - role: original_guided_example
  - question: One twin pair
  - setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion.
  - assumptions:
    - Use exactly the stated case givens: Test whether 11 and 13 are both prime and differ by 2.
  - inputs:
    - description: Test whether 11 and 13 are both prime and differ by 2.
  - steps:
    - Item:
      - index: 1
      - expression: 13-11=2,\quad11,13\in\mathbb P
      - reason: Check primality and the difference.
    - Item:
      - index: 2
      - expression: (11,13)\text{ is a twin-prime pair}
      - reason: This exhibits a pair rather than proving pairs exist beyond every bound.
  - result:
    - conclusion: (11,13)\text{ is a twin-prime pair}
  - interpretation: This exhibits a pair rather than proving pairs exist beyond every bound.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (11,13)\text{ is a twin-prime pair}
  - limits: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A prime is an integer greater than one with only one and itself as positive divisors.
    - Prime pairs may use the same prime unless distinctness is explicitly required.
    - The two named claims are objects of study, not conclusions established here.
    - No current resolution status is asserted.
- Item:
  - id: math:example:prime-conjectures:case-4
  - title: A later twin pair
  - role: original_guided_example
  - question: A later twin pair
  - setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion.
  - assumptions:
    - Use exactly the stated case givens: Test whether 17 and 19 are both prime and differ by 2.
  - inputs:
    - description: Test whether 17 and 19 are both prime and differ by 2.
  - steps:
    - Item:
      - index: 1
      - expression: 19-17=2,\quad17,19\in\mathbb P
      - reason: Trial division by two and three checks these two primes.
    - Item:
      - index: 2
      - expression: (17,19)\text{ is a twin-prime pair}
      - reason: A second pair adds evidence but does not satisfy an infinite quantifier by itself.
  - result:
    - conclusion: (17,19)\text{ is a twin-prime pair}
  - interpretation: A second pair adds evidence but does not satisfy an infinite quantifier by itself.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (17,19)\text{ is a twin-prime pair}
  - limits: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A prime is an integer greater than one with only one and itself as positive divisors.
    - Prime pairs may use the same prime unless distinctness is explicitly required.
    - The two named claims are objects of study, not conclusions established here.
    - No current resolution status is asserted.
- Item:
  - id: math:example:prime-conjectures:case-5
  - title: One counterexample is decisive
  - role: original_guided_example
  - question: One counterexample is decisive
  - setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion.
  - assumptions:
    - Use exactly the stated case givens: Proposed claim for testing: every prime exponent n makes 2 to the n minus 1 prime. Try n = 11.
  - inputs:
    - description: Proposed claim for testing: every prime exponent n makes 2 to the n minus 1 prime. Try n = 11.
  - steps:
    - Item:
      - index: 1
      - expression: 2^{11}-1=2047=23\cdot89
      - reason: Exhibit a nontrivial factorization.
    - Item:
      - index: 2
      - expression: 2^{11}-1\notin\mathbb P
      - reason: Since eleven is prime and both factors exceed one, this single case disproves that proposed universal claim.
  - result:
    - conclusion: 2^{11}-1\notin\mathbb P
  - interpretation: Since eleven is prime and both factors exceed one, this single case disproves that proposed universal claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2^{11}-1\notin\mathbb P
  - limits: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A prime is an integer greater than one with only one and itself as positive divisors.
    - Prime pairs may use the same prime unless distinctness is explicitly required.
    - The two named claims are objects of study, not conclusions established here.
    - No current resolution status is asserted.

## Glossary

- Item:
  - id: local-preparation-prime-conjectures-conjectural-claim
  - title: Conjectural claim
  - definition: A proposed statement whose general proof has not been supplied in the current discussion.
  - example: The even-sum claim is studied here without a general proof or present-status assertion.
  - symbols:
    []
- Item:
  - id: local-preparation-prime-conjectures-finite-evidence
  - title: Finite evidence
  - definition: Verified cases drawn from a specified finite selection.
  - example: The identity 28 = 5 + 23 checks one even integer.
  - symbols:
    []
- Item:
  - id: local-preparation-prime-conjectures-counterexample
  - title: Counterexample
  - definition: An allowed input making a universal statement false.
  - example: Prime exponent eleven gives the composite 2047.
  - symbols:
    []
- Item:
  - id: local-preparation-prime-conjectures-twin-primes
  - title: Twin primes
  - definition: Two prime integers differing by two.
  - example: Eleven and thirteen are twin primes.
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
  - target: math:concept:prime-factorization
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:quantifier
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:prime-conjectures
- renderer id: prime-conjectures-visual-model
- renderer version: 1
- model id: prime-conjectures-visual-model
- model revision: 1
- expression id: ast:prime-conjectures:expression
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
      - case-1: The first even case
      - case-2: A larger even case
      - case-3: One twin pair
      - case-4: A later twin pair
      - case-5: One counterexample is decisive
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
  - The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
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
  - prompt: What can a few examples tell us about a conjecture involving primes?
  - answer: A prime-number claim may quantify over infinitely many integers. A successful finite test verifies its tested cases, while one counterexample disproves a universal statement. This card examines even-sum and twin-prime claims without asserting their present resolution status or supplying a general proof.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: The first even case
  - mapping: This verifies one allowed integer, including repeated primes.
  - limitations: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - evidence kind: constructed_example
  - example ref: math:example:prime-conjectures:case-1
- Item:
  - context: A larger even case
  - mapping: Trial divisors up to the square root suffice here; this remains one case.
  - limitations: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.
  - evidence kind: constructed_example
  - example ref: math:example:prime-conjectures:case-2

## Source Refs

- source:local-completion:prime-conjectures

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:prime-conjectures. [Original offline authoring: Prime conjectures](). Locator: content/planning/local-math-preparation-completion.json · prime-conjectures. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
