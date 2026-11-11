---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:prime-conjectures:case-5", "id": "math:example:prime-conjectures:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:prime-conjectures", "example_id": "math:example:prime-conjectures:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "91ae6f13804042358925f3e59116f0be5148eba8a240ce9f9e09c7c6f9ad2ddd"}, "purpose": "What can examples establish about a statement concerning every prime?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "91ae6f13804042358925f3e59116f0be5148eba8a240ce9f9e09c7c6f9ad2ddd", "status": "draft", "title": "One counterexample is decisive", "topics": ["mathematics", "number-theory", "prime conjectures"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One counterexample is decisive

Parent card: math:concept:prime-conjectures; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:prime-conjectures; revision 0.1.0-draft. Setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion. Expression: $\text{Even-sum claim: }\forall n\in2\mathbb Z,\ n\ge4\implies\exists p,q\in\mathbb P:\ n=p+q$. Conditions required for a defined value (a case may test their violation): A prime is an integer greater than one with only one and itself as positive divisors. Prime pairs may use the same prime unless distinctness is explicitly required. The two named claims are objects of study, not conclusions established here. No current resolution status is asserted. Scope: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.

Case unit math:example:prime-conjectures:case-5. Setting: A number club records candidate evidence in two columns: the precise claim and what was actually checked. A separate deliberately overbroad prime-exponent claim shows how a factorization can settle a false universal assertion. Inputs: {"description": "Proposed claim for testing: every prime exponent n makes 2 to the n minus 1 prime. Try n = 11."}. Result: {"conclusion": "2^{11}-1\\notin\\mathbb P"}. Limits: The checked cases do not prove either infinite prime claim. No assertion is made about their current research status, historical priority, or exact book treatment.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:prime-conjectures. [Original offline authoring: Prime conjectures](). Locator: content/planning/local-math-preparation-completion.json · prime-conjectures. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
