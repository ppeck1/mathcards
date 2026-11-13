---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:state-functions", "id": "math:concept:state-functions", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:state-functions", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3833c1e6d2a8130e7964c5c19a36cb88b1e2d423278e5dfeb2f7864d3d829b19"}, "purpose": "Which changes depend only on endpoints rather than on the route?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3833c1e6d2a8130e7964c5c19a36cb88b1e2d423278e5dfeb2f7864d3d829b19", "status": "draft", "title": "State functions", "topics": ["mathematics", "thermodynamics", "state functions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# State functions

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:state-functions; revision 0.1.0-draft. Setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ. Expression: $\Delta U_{A\to B}=U_B-U_A,\qquad\oint dU=0$. Conditions required for a defined value (a case may test their violation): States and the system boundary are consistently specified. The ledger uses one common energy reference. Path examples illustrate necessary energy bookkeeping without asserting a realizable path. Scope: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.

## Schema Version

0.1.0

## Id

math:concept:state-functions

## Slug

state-functions

## Type

concept

## Title

State functions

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

- state functions

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Which changes depend only on endpoints rather than on the route?

## Meaning

A state function assigns a value to each state in the chosen equilibrium description. Its difference depends on the endpoints, so changes add with cancellation of intermediate states and sum to zero around a closed cycle. Heat and work instead describe transfers along a process path.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:heat-balance
  - math:concept:thermodynamic-cycles
- depth:
  []

## Definition

- setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
- formal latex: \Delta U_{A\to B}=U_B-U_A,\qquad\oint dU=0
- signature:
  - \Delta U {A\to B}: internal-energy change from A to B
  - U: internal-energy state function
  - U A: internal energy of initial state A
  - U B: internal energy of final state B
- conditions:
  - States and the system boundary are consistently specified.
  - The ledger uses one common energy reference.
  - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
- domain notes: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:state-functions

## Grammar

- pronunciation: State functions
- expression latex: \Delta U_{A\to B}=U_B-U_A,\qquad\oint dU=0
- formation rule: A state function assigns a value to each state in the chosen equilibrium description. Its difference depends on the endpoints, so changes add with cancellation of intermediate states and sum to zero around a closed cycle. Heat and work instead describe transfers along a process path.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta U_{A\to B}
    - role: internal-energy change from A to B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U
    - role: internal-energy state function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U_A
    - role: internal energy of initial state A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U_B
    - role: internal energy of final state B
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:state-functions:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta U_{A\to B}=U_B-U_A,\qquad\oint dU=0
      - scope ref: scope:state-functions
  - scopes:
    - Item:
      - id: scope:state-functions
      - kind: guidedConcept
      - domain condition: States and the system boundary are consistently specified. The ledger uses one common energy reference. Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: A common reference lets each endpoint carry one value.
  - status: author-derived guided explanation; review pending
  - conditions: States and the system boundary are consistently specified. The ledger uses one common energy reference. Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
  - derivation: U_A,U_B,U_C
- Item:
  - claim: An intermediate state cancels when route changes are added.
  - status: author-derived guided explanation; review pending
  - conditions: States and the system boundary are consistently specified. The ledger uses one common energy reference. Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
  - derivation: (U_C-U_A)+(U_B-U_C)=U_B-U_A
- Item:
  - claim: Returning to the same state gives zero net state-function change.
  - status: author-derived guided explanation; review pending
  - conditions: States and the system boundary are consistently specified. The ledger uses one common energy reference. Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
  - derivation: \oint dU=0

## Examples

- Item:
  - id: math:example:state-functions:case-1
  - title: Direct endpoint change
  - role: original_guided_example
  - question: Direct endpoint change
  - setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical states A and B have UA=10 J and UB=30 J.
  - inputs:
    - description: Hypothetical states A and B have UA=10 J and UB=30 J.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_{A\to B}=U_B-U_A
      - reason: Choose final minus initial with one reference.
    - Item:
      - index: 2
      - expression: \Delta U=30-10=20\ \mathrm J
      - reason: Evaluate the state change.
  - result:
    - conclusion: Internal energy rises by 20 J.
  - interpretation: The endpoint values alone determine this change.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal energy rises by 20 J.
  - limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - States and the system boundary are consistently specified.
    - The ledger uses one common energy reference.
    - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
- Item:
  - id: math:example:state-functions:case-2
  - title: Pass through a third state
  - role: original_guided_example
  - question: Pass through a third state
  - setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
  - assumptions:
    - Use exactly the stated case givens: UA=10 J, UC=25 J, UB=30 J.
  - inputs:
    - description: UA=10 J, UC=25 J, UB=30 J.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_{A\to C}=25-10=15,\quad\Delta U_{C\to B}=30-25=5
      - reason: Compute each intermediate route change in joules.
    - Item:
      - index: 2
      - expression: \Delta U_{A\to B}=15+5=20\ \mathrm J
      - reason: The C state contribution cancels.
  - result:
    - conclusion: Same 20 J net change as the direct route.
  - interpretation: Intermediate state values affect the separate changes but not their endpoint sum.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Same 20 J net change as the direct route.
  - limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - States and the system boundary are consistently specified.
    - The ledger uses one common energy reference.
    - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
- Item:
  - id: math:example:state-functions:case-3
  - title: Return to the initial state
  - role: original_guided_example
  - question: Return to the initial state
  - setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
  - assumptions:
    - Use exactly the stated case givens: A→B changes U by +20 J and B→A changes it by −20 J.
  - inputs:
    - description: A→B changes U by +20 J and B→A changes it by −20 J.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_{B\to A}=10-30=-20
      - reason: Reverse the endpoint order.
    - Item:
      - index: 2
      - expression: \Delta U_{\mathrm{cycle}}=20-20=0
      - reason: A closed return cancels the state change.
  - result:
    - conclusion: Net cycle change zero.
  - interpretation: Individual heat and work transfers around the cycle need not be zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Net cycle change zero.
  - limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - States and the system boundary are consistently specified.
    - The ledger uses one common energy reference.
    - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
- Item:
  - id: math:example:state-functions:case-4
  - title: Recover an endpoint value
  - role: original_guided_example
  - question: Recover an endpoint value
  - setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
  - assumptions:
    - Use exactly the stated case givens: UA=10 J and supplied ΔUA→B=20 J.
  - inputs:
    - description: UA=10 J and supplied ΔUA→B=20 J.
  - steps:
    - Item:
      - index: 1
      - expression: U_B=U_A+\Delta U_{A\to B}
      - reason: Invert the endpoint difference.
    - Item:
      - index: 2
      - expression: U_B=10+20=30\ \mathrm J
      - reason: Recover the final state value in the same reference.
  - result:
    - conclusion: UB=30 J.
  - interpretation: A different common zero would shift both endpoint values without changing ΔU.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: UB=30 J.
  - limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - States and the system boundary are consistently specified.
    - The ledger uses one common energy reference.
    - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.
- Item:
  - id: math:example:state-functions:case-5
  - title: Same state change, different transfers
  - role: original_guided_example
  - question: Same state change, different transfers
  - setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
  - assumptions:
    - Use exactly the stated case givens: Two proposed paths have (Q,Wout)=(25,5) J and (40,20) J under ΔU=Q−Wout.
  - inputs:
    - description: Two proposed paths have (Q,Wout)=(25,5) J and (40,20) J under ΔU=Q−Wout.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_1=25-5=20\ \mathrm J
      - reason: Apply the stated first-law transfer convention to path one.
    - Item:
      - index: 2
      - expression: \Delta U_2=40-20=20\ \mathrm J
      - reason: Path two shares the state change despite larger heat and work.
  - result:
    - conclusion: Same ΔU=20 J, with different Q and Wout.
  - interpretation: Heat and work are not determined by the endpoint change separately; these ledgers do not establish the paths’ thermodynamic feasibility.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Same ΔU=20 J, with different Q and Wout.
  - limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - States and the system boundary are consistently specified.
    - The ledger uses one common energy reference.
    - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.

## Glossary

- Item:
  - id: local-prep-state-functions-state-function
  - title: State function
  - definition: A quantity defined by the specified state rather than by the process path.
  - example: Internal energy U has one assigned value at each ledger state.
  - symbols:
    []
- Item:
  - id: local-prep-state-functions-state-reference
  - title: State-function reference
  - definition: An additive zero choice shared across compared state values.
  - example: Adding 100 J to every U does not change any ΔU.
  - symbols:
    []
- Item:
  - id: local-prep-state-functions-path-quantity
  - title: Path quantity
  - definition: A quantity describing transfer along a process rather than a property stored at an endpoint.
  - example: Two routes can transfer different heat and work while sharing one ΔU.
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
  - target: math:concept:heat-balance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:thermodynamic-cycles
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:state-functions
- renderer id: state-functions-visual-model
- renderer version: 1
- model id: state-functions-visual-model
- model revision: 1
- expression id: ast:state-functions:expression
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
      - case-1: Direct endpoint change
      - case-2: Pass through a third state
      - case-3: Return to the initial state
      - case-4: Recover an endpoint value
      - case-5: Same state change, different transfers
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
  - This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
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
  - prompt: Which changes depend only on endpoints rather than on the route?
  - answer: A state function assigns a value to each state in the chosen equilibrium description. Its difference depends on the endpoints, so changes add with cancellation of intermediate states and sum to zero around a closed cycle. Heat and work instead describe transfers along a process path.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Direct endpoint change
  - mapping: The endpoint values alone determine this change.
  - limitations: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - evidence kind: constructed_example
  - example ref: math:example:state-functions:case-1
- Item:
  - context: Pass through a third state
  - mapping: Intermediate state values affect the separate changes but not their endpoint sum.
  - limitations: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
  - evidence kind: constructed_example
  - example ref: math:example:state-functions:case-2

## Source Refs

- source:local-completion:state-functions

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:state-functions. [Original offline authoring: State functions](). Locator: content/planning/local-physical-preparation-completion.json · state-functions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
