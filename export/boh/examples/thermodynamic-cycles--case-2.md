---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:thermodynamic-cycles:case-2", "id": "math:example:thermodynamic-cycles:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:thermodynamic-cycles", "example_id": "math:example:thermodynamic-cycles:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9920fcc2cb966e5432e591eec4d675d26ee80cefbc61d703130cc1ee5fbe8baf"}, "purpose": "What cancels when a process returns to its starting state?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9920fcc2cb966e5432e591eec4d675d26ee80cefbc61d703130cc1ee5fbe8baf", "status": "draft", "title": "Cycle heat amounts 200 J in, 120 J out", "topics": ["mathematics", "physics", "thermodynamic cycles"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Cycle heat amounts 200 J in, 120 J out

Parent card: math:concept:thermodynamic-cycles; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:thermodynamic-cycles; revision 0.1.0-draft. Setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work. Expression: $\Delta U_{\mathrm{cycle}}=0,\qquad W_{\mathrm{net}}=Q_{\mathrm{in}}-Q_{\mathrm{out}}$. Conditions required for a defined value (a case may test their violation): Closed system returns to its full initial thermodynamic state. Heat input and output are positive magnitudes; net work is signed positive outward. Energy balance is necessary but not sufficient for physical feasibility. Scope: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.

Case unit math:example:thermodynamic-cycles:case-2. Setting: A fictional closed-system energy ledger groups all cycle heat transfers into positive input and output magnitudes before calculating net outward work. Inputs: {"description": "A hypothetical closed-system cycle returns to its initial state; positive heat-input magnitude Qin=200 J, heat-output magnitude Qout=120 J; work is positive outward."}. Result: {"conclusion": "Net work outward 80 J per cycle."}. Limits: Heat totals do not specify the detailed path or guarantee second-law feasibility. A cycle balance is not a process simulation.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:thermodynamic-cycles. [Original offline authoring: Thermodynamic cycles](). Locator: content/planning/local-physical-completion.json · thermodynamic-cycles. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
