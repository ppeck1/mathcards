---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:thermodynamic-cycles", "id": "math:concept:thermodynamic-cycles", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:thermodynamic-cycles", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9920fcc2cb966e5432e591eec4d675d26ee80cefbc61d703130cc1ee5fbe8baf"}, "purpose": "What cancels when a process returns to its starting state?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9920fcc2cb966e5432e591eec4d675d26ee80cefbc61d703130cc1ee5fbe8baf", "status": "draft", "title": "Thermodynamic cycles", "topics": ["mathematics", "physics", "thermodynamic cycles"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Thermodynamic cycles

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:thermodynamic-cycles; revision 0.1.0-draft. Setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work. Expression: $\Delta U_{\mathrm{cycle}}=0,\qquad W_{\mathrm{net}}=Q_{\mathrm{in}}-Q_{\mathrm{out}}$. Conditions required for a defined value (a case may test their violation): Closed system returns to its full initial thermodynamic state. Heat input and output are positive magnitudes; net work is signed positive outward. Energy balance is necessary but not sufficient for physical feasibility. Scope: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.

## Schema Version

0.1.0

## Id

math:concept:thermodynamic-cycles

## Slug

thermodynamic-cycles

## Type

concept

## Title

Thermodynamic cycles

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

- thermodynamic cycles

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

What cancels when a process returns to its starting state?

## Meaning

A thermodynamic cycle returns all state variables to their initial values, so its net internal-energy change is zero. Heat and work are path transfers and need not vanish; their net values must balance, while the second law imposes additional feasibility conditions.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work.
- formal latex: \Delta U_{\mathrm{cycle}}=0,\qquad W_{\mathrm{net}}=Q_{\mathrm{in}}-Q_{\mathrm{out}}
- signature:
  - \Delta U {\mathrm{cycle}}: net internal-energy change over a complete cycle
  - W {\mathrm{net}}: net work positive out of the system
  - Q {\mathrm{in}}: positive total heat-input magnitude
  - Q {\mathrm{out}}: positive total heat-output magnitude
- conditions:
  - Closed system returns to its full initial thermodynamic state.
  - Heat input and output are positive magnitudes; net work is signed positive outward.
  - Energy balance is necessary but not sufficient for physical feasibility.
- domain notes: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:thermodynamic-cycles

## Grammar

- pronunciation: Thermodynamic cycles
- expression latex: \Delta U_{\mathrm{cycle}}=0,\qquad W_{\mathrm{net}}=Q_{\mathrm{in}}-Q_{\mathrm{out}}
- formation rule: A thermodynamic cycle returns all state variables to their initial values, so its net internal-energy change is zero. Heat and work are path transfers and need not vanish; their net values must balance, while the second law imposes additional feasibility conditions.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta U_{\mathrm{cycle}}
    - role: net internal-energy change over a complete cycle
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W_{\mathrm{net}}
    - role: net work positive out of the system
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q_{\mathrm{in}}
    - role: positive total heat-input magnitude
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q_{\mathrm{out}}
    - role: positive total heat-output magnitude
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:thermodynamic-cycles:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta U_{\mathrm{cycle}}=0,\qquad W_{\mathrm{net}}=Q_{\mathrm{in}}-Q_{\mathrm{out}}
      - scope ref: scope:thermodynamic-cycles
  - scopes:
    - Item:
      - id: scope:thermodynamic-cycles
      - kind: guidedConcept
      - domain condition: Closed system returns to its full initial thermodynamic state. Heat input and output are positive magnitudes; net work is signed positive outward. Energy balance is necessary but not sufficient for physical feasibility.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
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
  - claim: Internal energy is a state function.
  - status: author-derived guided explanation; review pending
  - conditions: Closed system returns to its full initial thermodynamic state. Heat input and output are positive magnitudes; net work is signed positive outward. Energy balance is necessary but not sufficient for physical feasibility.
  - derivation: \Delta U_{\mathrm{cycle}}=0
- Item:
  - claim: Add input and subtract output magnitudes.
  - status: author-derived guided explanation; review pending
  - conditions: Closed system returns to its full initial thermodynamic state. Heat input and output are positive magnitudes; net work is signed positive outward. Energy balance is necessary but not sufficient for physical feasibility.
  - derivation: Q_{\mathrm{net}}=Q_{\mathrm{in}}-Q_{\mathrm{out}}
- Item:
  - claim: The first law fixes net outward work.
  - status: author-derived guided explanation; review pending
  - conditions: Closed system returns to its full initial thermodynamic state. Heat input and output are positive magnitudes; net work is signed positive outward. Energy balance is necessary but not sufficient for physical feasibility.
  - derivation: W_{\mathrm{net}}=Q_{\mathrm{net}}

## Examples

- Item:
  - id: math:example:thermodynamic-cycles:case-1
  - title: Cycle heat amounts 100 J in, 60 J out
  - role: original_guided_example
  - question: Cycle heat amounts 100 J in, 60 J out
  - setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work.
  - assumptions:
    - Use exactly the stated case givens: A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=100 J, heat-output magnitude Qout=60 J; work is positive outward.
  - inputs:
    - description: A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=100 J, heat-output magnitude Qout=60 J; work is positive outward.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_{\mathrm{cycle}}=0,\quad Q_{\mathrm{net}}=100-60=40
      - reason: Return to the same state removes the net internal-energy change.
    - Item:
      - index: 2
      - expression: W_{\mathrm{net}}=Q_{\mathrm{net}}=40
      - reason: Apply ΔU=Qnet−Wnet over the entire cycle.
  - result:
    - conclusion: Net work outward 40 J per cycle.
  - interpretation: Positive outward work fits heat-engine energy bookkeeping, subject to the second law.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Net work outward 40 J per cycle.
  - limits: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system returns to its full initial thermodynamic state.
    - Heat input and output are positive magnitudes; net work is signed positive outward.
    - Energy balance is necessary but not sufficient for physical feasibility.
- Item:
  - id: math:example:thermodynamic-cycles:case-2
  - title: Cycle heat amounts 200 J in, 120 J out
  - role: original_guided_example
  - question: Cycle heat amounts 200 J in, 120 J out
  - setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work.
  - assumptions:
    - Use exactly the stated case givens: A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=200 J, heat-output magnitude Qout=120 J; work is positive outward.
  - inputs:
    - description: A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=200 J, heat-output magnitude Qout=120 J; work is positive outward.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_{\mathrm{cycle}}=0,\quad Q_{\mathrm{net}}=200-120=80
      - reason: Return to the same state removes the net internal-energy change.
    - Item:
      - index: 2
      - expression: W_{\mathrm{net}}=Q_{\mathrm{net}}=80
      - reason: Apply ΔU=Qnet−Wnet over the entire cycle.
  - result:
    - conclusion: Net work outward 80 J per cycle.
  - interpretation: Positive outward work fits heat-engine energy bookkeeping, subject to the second law.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Net work outward 80 J per cycle.
  - limits: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system returns to its full initial thermodynamic state.
    - Heat input and output are positive magnitudes; net work is signed positive outward.
    - Energy balance is necessary but not sufficient for physical feasibility.
- Item:
  - id: math:example:thermodynamic-cycles:case-3
  - title: Cycle heat amounts 100 J in, 100 J out
  - role: original_guided_example
  - question: Cycle heat amounts 100 J in, 100 J out
  - setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work.
  - assumptions:
    - Use exactly the stated case givens: A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=100 J, heat-output magnitude Qout=100 J; work is positive outward.
  - inputs:
    - description: A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=100 J, heat-output magnitude Qout=100 J; work is positive outward.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U_{\mathrm{cycle}}=0,\quad Q_{\mathrm{net}}=100-100=0
      - reason: Return to the same state removes the net internal-energy change.
    - Item:
      - index: 2
      - expression: W_{\mathrm{net}}=Q_{\mathrm{net}}=0
      - reason: Apply ΔU=Qnet−Wnet over the entire cycle.
  - result:
    - conclusion: Net work outward 0 J per cycle.
  - interpretation: Zero net work does not imply that every individual step has zero heat or work.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Net work outward 0 J per cycle.
  - limits: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system returns to its full initial thermodynamic state.
    - Heat input and output are positive magnitudes; net work is signed positive outward.
    - Energy balance is necessary but not sufficient for physical feasibility.
- Item:
  - id: math:example:thermodynamic-cycles:case-4
  - title: Recover rejected heat
  - role: original_guided_example
  - question: Recover rejected heat
  - setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work.
  - assumptions:
    - Use exactly the stated case givens: A hypothetical closed-system cycle takes in 250 J heat and delivers 90 J net outward work.
  - inputs:
    - description: A hypothetical closed-system cycle takes in 250 J heat and delivers 90 J net outward work.
  - steps:
    - Item:
      - index: 1
      - expression: Q_{\mathrm{out}}=Q_{\mathrm{in}}-W_{\mathrm{net}}
      - reason: Invert the cycle first-law balance.
    - Item:
      - index: 2
      - expression: Q_{\mathrm{out}}=250-90=160
      - reason: Recover a positive rejected-heat magnitude.
  - result:
    - conclusion: Heat output magnitude 160 J per cycle.
  - interpretation: This necessary energy balance alone does not establish feasibility for any particular reservoir temperatures.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Heat output magnitude 160 J per cycle.
  - limits: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system returns to its full initial thermodynamic state.
    - Heat input and output are positive magnitudes; net work is signed positive outward.
    - Energy balance is necessary but not sufficient for physical feasibility.
- Item:
  - id: math:example:thermodynamic-cycles:case-5
  - title: A path that does not close
  - role: original_guided_example
  - question: A path that does not close
  - setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work.
  - assumptions:
    - Use exactly the stated case givens: A proposed process takes in 100 J heat and delivers 30 J work but ends with internal energy 70 J above its start.
  - inputs:
    - description: A proposed process takes in 100 J heat and delivers 30 J work but ends with internal energy 70 J above its start.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta U=100-30=70
      - reason: The transfers consistently describe an increase in stored internal energy.
    - Item:
      - index: 2
      - expression: \Delta U=70\ne0
      - reason: The defining state-function condition for a complete cycle is absent.
  - result:
    - conclusion: This is an open path in state space, not a complete thermodynamic cycle.
  - interpretation: The word closed system concerns mass transfer; it does not mean every process of that system is a closed cycle.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: This is an open path in state space, not a complete thermodynamic cycle.
  - limits: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Closed system returns to its full initial thermodynamic state.
    - Heat input and output are positive magnitudes; net work is signed positive outward.
    - Energy balance is necessary but not sufficient for physical feasibility.

## Glossary

- Item:
  - id: local-thermodynamic-cycles-cycle
  - title: Thermodynamic cycle
  - definition: A sequence of processes returning the system to its initial state.
  - example: A complete return makes ΔUcycle zero.
  - symbols:
    []
- Item:
  - id: local-thermodynamic-cycles-path-transfer
  - title: Path transfer
  - definition: Energy transferred through heat or work whose value depends on the process path.
  - example: Net cycle work can be nonzero even though internal energy returns to its start.
  - symbols:
    []
- Item:
  - id: local-thermodynamic-cycles-signed-work
  - title: Signed outward work
  - definition: A work convention where delivery by the system is positive and input is negative.
  - example: Wnet=−20 J means 20 J net work is supplied.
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

[]

## Interactive

- component id: component:thermodynamic-cycles
- renderer id: thermodynamic-cycles-visual-model
- renderer version: 1
- model id: thermodynamic-cycles-visual-model
- model revision: 1
- expression id: ast:thermodynamic-cycles:expression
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
      - case-1: Cycle heat amounts 100 J in, 60 J out
      - case-2: Cycle heat amounts 200 J in, 120 J out
      - case-3: Cycle heat amounts 100 J in, 100 J out
      - case-4: Recover rejected heat
      - case-5: A path that does not close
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
  - Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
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
  - prompt: What cancels when a process returns to its starting state?
  - answer: A thermodynamic cycle returns all state variables to their initial values, so its net internal-energy change is zero. Heat and work are path transfers and need not vanish; their net values must balance, while the second law imposes additional feasibility conditions.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Cycle heat amounts 100 J in, 60 J out
  - mapping: Positive outward work fits heat-engine energy bookkeeping, subject to the second law.
  - limitations: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - evidence kind: constructed_example
  - example ref: math:example:thermodynamic-cycles:case-1
- Item:
  - context: Cycle heat amounts 200 J in, 120 J out
  - mapping: Positive outward work fits heat-engine energy bookkeeping, subject to the second law.
  - limitations: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.
  - evidence kind: constructed_example
  - example ref: math:example:thermodynamic-cycles:case-2

## Source Refs

- source:local-completion:thermodynamic-cycles

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:thermodynamic-cycles. [Original offline authoring: Thermodynamic cycles](). Locator: content/planning/local-physical-completion.json · thermodynamic-cycles. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
