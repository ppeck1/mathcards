---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:heat-pumps:case-5", "id": "math:example:heat-pumps:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-pumps", "example_id": "math:example:heat-pumps:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "98ba2a87aa85051b473edcfa7f1fbeae114224b639def16b4945fc7f83ee65ee"}, "purpose": "Why can delivered heat exceed the work put in?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "98ba2a87aa85051b473edcfa7f1fbeae114224b639def16b4945fc7f83ee65ee", "status": "draft", "title": "Check a claimed delivery against energy and temperature", "topics": ["mathematics", "physics", "heat pumps"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Check a claimed delivery against energy and temperature

Parent card: math:concept:heat-pumps; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:heat-pumps; revision 0.1.0-draft. Setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work. Expression: $Q_h=Q_c+W_{\mathrm{in}},\qquad \mathrm{COP}_H=Q_h/W_{\mathrm{in}}\leq\frac{T_h}{T_h-T_c}$. Conditions required for a defined value (a case may test their violation): Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures. Numeric examples use the reversible ideal ceiling. Actual heat-transfer differences and losses are not modeled. Scope: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.

Case unit math:example:heat-pumps:case-5. Setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work. Inputs: {"description": "Between 300 K and 200 K, a proposed cyclic heat pump uses 100 J work and claims 400 J delivered heat."}. Result: {"conclusion": "The claimed delivery exceeds the permitted 300 J ideal maximum."}. Limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.

## Complete worked case

- id: math:example:heat-pumps:case-5
- title: Check a claimed delivery against energy and temperature
- role: original_guided_example
- question: Check a claimed delivery against energy and temperature
- setting: A hypothetical reversible heat pump delivers heat to a 300 K reservoir. The colder source temperature sets its ideal heating COP for 100 J of work.
- assumptions:
  - Use exactly the stated case givens: Between 300 K and 200 K, a proposed cyclic heat pump uses 100 J work and claims 400 J delivered heat.
- inputs:
  - description: Between 300 K and 200 K, a proposed cyclic heat pump uses 100 J work and claims 400 J delivered heat.
- steps:
  - Item:
    - index: 1
    - expression: \mathrm{COP}_{H,\mathrm{claim}}=400/100=4
    - reason: Calculate the claimed work-normalized delivery.
  - Item:
    - index: 2
    - expression: \mathrm{COP}_{H,\mathrm{max}}=300/(300-200)=3
    - reason: Apply the two-reservoir reversible ceiling.
- result:
  - conclusion: The claimed delivery exceeds the permitted 300 J ideal maximum.
- interpretation: A matching first-law cold-heat entry of 300 J would balance energy but would not satisfy the stated second-law bound.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The claimed delivery exceeds the permitted 300 J ideal maximum.
- limits: Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Two-reservoir cyclic model with 0<Tc<Th and kelvin temperatures.
  - Numeric examples use the reversible ideal ceiling.
  - Actual heat-transfer differences and losses are not modeled.

## Written exploration recipe

- component id: component:heat-pumps
- renderer id: heat-pumps-visual-model
- renderer version: 1
- model id: heat-pumps-visual-model
- model revision: 1
- expression id: ast:heat-pumps:expression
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
      - case-1: Cold reservoir 150 K
      - case-2: Cold reservoir 180 K
      - case-3: Cold reservoir 200 K
      - case-4: Infer the ideal source temperature
      - case-5: Check a claimed delivery against energy and temperature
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
  - Ideal COP is a thermodynamic bound rather than a prediction of actual equipment, seasonal performance or operating cost.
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

- Source ID: source:local-completion:heat-pumps. [Original offline authoring: Heat pumps](). Locator: content/planning/local-physical-completion.json · heat-pumps. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
