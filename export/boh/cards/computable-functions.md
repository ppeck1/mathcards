---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:computable-functions", "id": "math:concept:computable-functions", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:computable-functions", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "51e3ec6bc895ccb2a54405ae3cc6fc3bf20b34d0bfe0ac873db85dec3282d717"}, "purpose": "What distinguishes a rule that sometimes finishes from one that finishes for every allowed input?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "51e3ec6bc895ccb2a54405ae3cc6fc3bf20b34d0bfe0ac873db85dec3282d717", "status": "draft", "title": "Computable functions", "topics": ["mathematics", "computation", "computable functions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Computable functions

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:computable-functions; revision 0.1.0-draft. Setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square. Expression: $f:\mathbb N_0\to\mathbb N_0,\qquad f(n)=n+1$. Conditions required for a defined value (a case may test their violation): The allowed inputs are nonnegative integers. A totality claim requires both correct output and finite termination on every allowed input. Search steps use exact integer arithmetic in the toy model. Scope: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.

## Schema Version

0.1.0

## Id

math:concept:computable-functions

## Slug

computable-functions

## Type

concept

## Title

Computable functions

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

- computable functions

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

What distinguishes a rule that sometimes finishes from one that finishes for every allowed input?

## Meaning

A total computable function has an algorithm that returns its correct value after finitely many steps for every input in its stated domain. A partial computation may fail to halt on some inputs. A few successful runs establish examples, not a universal termination claim.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:turing-machine
  - math:concept:recurrence
- depth:
  []

## Definition

- setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
- formal latex: f:\mathbb N_0\to\mathbb N_0,\qquad f(n)=n+1
- signature:
  - f: the total successor function in the main example
  - \mathbb N 0: the nonnegative integers, including zero
  - n: allowed nonnegative integer input
  - k: search or loop counter
- conditions:
  - The allowed inputs are nonnegative integers.
  - A totality claim requires both correct output and finite termination on every allowed input.
  - Search steps use exact integer arithmetic in the toy model.
- domain notes: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:computable-functions

## Grammar

- pronunciation: Computable functions
- expression latex: f:\mathbb N_0\to\mathbb N_0,\qquad f(n)=n+1
- formation rule: A total computable function has an algorithm that returns its correct value after finitely many steps for every input in its stated domain. A partial computation may fail to halt on some inputs. A few successful runs establish examples, not a universal termination claim.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: f
    - role: the total successor function in the main example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbb N_0
    - role: the nonnegative integers, including zero
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: allowed nonnegative integer input
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: search or loop counter
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:computable-functions:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: f:\mathbb N_0\to\mathbb N_0,\qquad f(n)=n+1
      - scope ref: scope:computable-functions
  - scopes:
    - Item:
      - id: scope:computable-functions
      - kind: guidedConcept
      - domain condition: The allowed inputs are nonnegative integers. A totality claim requires both correct output and finite termination on every allowed input. Search steps use exact integer arithmetic in the toy model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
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
  - claim: The routine must specify which inputs it promises to handle.
  - status: author-derived guided explanation; review pending
  - conditions: The allowed inputs are nonnegative integers. A totality claim requires both correct output and finite termination on every allowed input. Search steps use exact integer arithmetic in the toy model.
  - derivation: n\in\mathbb N_0
- Item:
  - claim: A successor is one exact addition under the chosen primitive operation.
  - status: author-derived guided explanation; review pending
  - conditions: The allowed inputs are nonnegative integers. A totality claim requires both correct output and finite termination on every allowed input. Search steps use exact integer arithmetic in the toy model.
  - derivation: f(n)=n+1
- Item:
  - claim: A different routine may wait forever for an impossible match.
  - status: author-derived guided explanation; review pending
  - conditions: The allowed inputs are nonnegative integers. A totality claim requires both correct output and finite termination on every allowed input. Search steps use exact integer arithmetic in the toy model.
  - derivation: k^2=n\quad\text{need not have an integer solution}

## Examples

- Item:
  - id: math:example:computable-functions:case-1
  - title: Successor
  - role: original_guided_example
  - question: Successor
  - setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
  - assumptions:
    - Use exactly the stated case givens: Input n=7; add one and return.
  - inputs:
    - description: Input n=7; add one and return.
  - steps:
    - Item:
      - index: 1
      - expression: 7+1=8
      - reason: Apply the complete routine.
    - Item:
      - index: 2
      - expression: The single addition finishes
      - reason: There is no input-dependent search.
  - result:
    - conclusion: Output 8.
  - interpretation: The same one-step argument works for every allowed integer in this ideal arithmetic model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 8.
  - limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The allowed inputs are nonnegative integers.
    - A totality claim requires both correct output and finite termination on every allowed input.
    - Search steps use exact integer arithmetic in the toy model.
- Item:
  - id: math:example:computable-functions:case-2
  - title: A bounded sum
  - role: original_guided_example
  - question: A bounded sum
  - setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
  - assumptions:
    - Use exactly the stated case givens: Input n=4; initialize total0 and add1,2,3,4.
  - inputs:
    - description: Input n=4; initialize total0 and add1,2,3,4.
  - steps:
    - Item:
      - index: 1
      - expression: 0+1+2+3+4=10
      - reason: Accumulate the explicitly bounded loop.
    - Item:
      - index: 2
      - expression: The counter takes exactly4 iterations
      - reason: The supplied n is a finite loop bound.
  - result:
    - conclusion: Output 10.
  - interpretation: A loop can be total even when its number of steps depends on input.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 10.
  - limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The allowed inputs are nonnegative integers.
    - A totality claim requires both correct output and finite termination on every allowed input.
    - Search steps use exact integer arithmetic in the toy model.
- Item:
  - id: math:example:computable-functions:case-3
  - title: A search with a stopping bound
  - role: original_guided_example
  - question: A search with a stopping bound
  - setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
  - assumptions:
    - Use exactly the stated case givens: Input n=10; test k=0,1,… until k²≥n.
  - inputs:
    - description: Input n=10; test k=0,1,… until k²≥n.
  - steps:
    - Item:
      - index: 1
      - expression: 3²=9<10; 4²=16≥10
      - reason: Locate the first successful candidate.
    - Item:
      - index: 2
      - expression: Testing through k=n always suffices for n≥1
      - reason: Because n²≥n, a finite bound exists; n=0 stops immediately.
  - result:
    - conclusion: Output 4.
  - interpretation: A search can be total when a termination bound is proved.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 4.
  - limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The allowed inputs are nonnegative integers.
    - A totality claim requires both correct output and finite termination on every allowed input.
    - Search steps use exact integer arithmetic in the toy model.
- Item:
  - id: math:example:computable-functions:case-4
  - title: Exact-square search may fail
  - role: original_guided_example
  - question: Exact-square search may fail
  - setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
  - assumptions:
    - Use exactly the stated case givens: Test k=0,1,… until k²=n; compare n=9 and n=2.
  - inputs:
    - description: Test k=0,1,… until k²=n; compare n=9 and n=2.
  - steps:
    - Item:
      - index: 1
      - expression: For9, k=3 gives9 and returns
      - reason: One input has a verified stopping point.
    - Item:
      - index: 2
      - expression: For2, squares0,1,4,… never equal2
      - reason: For k≥2, k²≥4, so no later match exists.
  - result:
    - conclusion: The routine is partial on the nonnegative integers.
  - interpretation: A successful square input does not justify totality on nonsquares.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The routine is partial on the nonnegative integers.
  - limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The allowed inputs are nonnegative integers.
    - A totality claim requires both correct output and finite termination on every allowed input.
    - Search steps use exact integer arithmetic in the toy model.
- Item:
  - id: math:example:computable-functions:case-5
  - title: A total many-to-one function
  - role: original_guided_example
  - question: A total many-to-one function
  - setting: A tiny instruction desk accepts nonnegative integers. Compare a successor routine, a bounded loop, and an unbounded search that waits for an exact square.
  - assumptions:
    - Use exactly the stated case givens: Return n mod2; inputs4 and6.
  - inputs:
    - description: Return n mod2; inputs4 and6.
  - steps:
    - Item:
      - index: 1
      - expression: 4 mod2=0; 6 mod2=0
      - reason: Both computations finish under integer division.
    - Item:
      - index: 2
      - expression: Different inputs share output0
      - reason: Total computation does not require an inverse.
  - result:
    - conclusion: Both outputs0.
  - interpretation: Computability and one-to-one representation are distinct properties.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both outputs0.
  - limits: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The allowed inputs are nonnegative integers.
    - A totality claim requires both correct output and finite termination on every allowed input.
    - Search steps use exact integer arithmetic in the toy model.

## Glossary

- Item:
  - id: local-computable-functions-preparation-total-function
  - title: Total computable function
  - definition: A function with a terminating correct algorithm for every input in the declared domain.
  - example: Successor adds one and returns for every nonnegative integer.
  - symbols:
    []
- Item:
  - id: local-computable-functions-preparation-partial-computation
  - title: Partial computation
  - definition: A procedure that may not return on every allowed input.
  - example: Exact-square search never stops for input2.
  - symbols:
    []
- Item:
  - id: local-computable-functions-preparation-termination-bound
  - title: Termination bound
  - definition: A justified finite limit sufficient for a routine to finish.
  - example: Testing k through n suffices for the first square at least n when n≥1.
  - symbols:
    []
- Item:
  - id: local-computable-functions-preparation-correctness-versus-halting
  - title: Correctness and halting
  - definition: Two requirements: the output has the claimed value, and the procedure actually returns it.
  - example: A routine that waits forever has not computed an output for that input.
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
  - target: math:concept:turing-machine
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:recurrence
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:computable-functions
- renderer id: computable-functions-visual-model
- renderer version: 1
- model id: computable-functions-visual-model
- model revision: 1
- expression id: ast:computable-functions:expression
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
      - case-1: Successor
      - case-2: A bounded sum
      - case-3: A search with a stopping bound
      - case-4: Exact-square search may fail
      - case-5: A total many-to-one function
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
  - These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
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
  - prompt: What distinguishes a rule that sometimes finishes from one that finishes for every allowed input?
  - answer: A total computable function has an algorithm that returns its correct value after finitely many steps for every input in its stated domain. A partial computation may fail to halt on some inputs. A few successful runs establish examples, not a universal termination claim.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Successor
  - mapping: The same one-step argument works for every allowed integer in this ideal arithmetic model.
  - limitations: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - evidence kind: constructed_example
  - example ref: math:example:computable-functions:case-1
- Item:
  - context: A bounded sum
  - mapping: A loop can be total even when its number of steps depends on input.
  - limitations: These examples do not decide termination for arbitrary programs or prove the general halting theorem. Treating integer addition as one primitive step is a declared model convention, not a hardware-time claim.
  - evidence kind: constructed_example
  - example ref: math:example:computable-functions:case-2

## Source Refs

- source:local-completion:computable-functions

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:computable-functions. [Original offline authoring: Computable functions](). Locator: content/planning/local-systems-preparation-completion.json · computable-functions. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
