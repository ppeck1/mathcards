---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:electronic-computation:case-5", "id": "math:example:electronic-computation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electronic-computation", "example_id": "math:example:electronic-computation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0c6eeffa86ccee67afe482d558aab48db7ddea3fb93293ce5777126811abc1c1"}, "purpose": "How do binary logic rules build a larger addition?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0c6eeffa86ccee67afe482d558aab48db7ddea3fb93293ce5777126811abc1c1", "status": "draft", "title": "Chain two places", "topics": ["mathematics", "computation", "electronic computation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Chain two places

Parent card: math:concept:electronic-computation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:electronic-computation; revision 0.1.0-draft. Setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp. Expression: $s=(a+b+c)\bmod2,\qquad k=\left\lfloor\frac{a+b+c}{2}\right\rfloor$. Conditions required for a defined value (a case may test their violation): All inputs are either zero or one. The ideal logic is evaluated after signals have settled. A chained adder connects each carry output to the next place’s carry input. Scope: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.

Case unit math:example:electronic-computation:case-5. Setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp. Inputs: {"description": "Add binary 11 and 01, starting with carry zero."}. Result: {"conclusion": "Result binary 100 = decimal 4."}. Limits: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.

## Complete worked case

- id: math:example:electronic-computation:case-5
- title: Chain two places
- role: original_guided_example
- question: Chain two places
- setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp.
- assumptions:
  - Use exactly the stated case givens: Add binary 11 and 01, starting with carry zero.
- inputs:
  - description: Add binary 11 and 01, starting with carry zero.
- steps:
  - Item:
    - index: 1
    - expression: Units: 1+1+0=2 gives sum0, carry1
    - reason: The low place overflows.
  - Item:
    - index: 2
    - expression: Twos: 1+0+1=2 gives sum0, carry1
    - reason: Pass the first carry to the next place.
- result:
  - conclusion: Result binary 100 = decimal 4.
- interpretation: A larger adder composes the same local rule across place values.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Result binary 100 = decimal 4.
- limits: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All inputs are either zero or one.
  - The ideal logic is evaluated after signals have settled.
  - A chained adder connects each carry output to the next place’s carry input.

## Written exploration recipe

- component id: component:electronic-computation
- renderer id: electronic-computation-visual-model
- renderer version: 1
- model id: electronic-computation-visual-model
- model revision: 1
- expression id: ast:electronic-computation:expression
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
      - case-1: All inputs off
      - case-2: One input on
      - case-3: Two inputs on
      - case-4: All inputs on
      - case-5: Chain two places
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
  - Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.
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

- Source ID: source:local-completion:electronic-computation. [Original offline authoring: Electronic computation](). Locator: content/planning/local-systems-completion.json · electronic-computation. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
