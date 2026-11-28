---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:electronic-computation", "id": "math:concept:electronic-computation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electronic-computation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0c6eeffa86ccee67afe482d558aab48db7ddea3fb93293ce5777126811abc1c1"}, "purpose": "How do binary logic rules build a larger addition?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0c6eeffa86ccee67afe482d558aab48db7ddea3fb93293ce5777126811abc1c1", "status": "draft", "title": "Electronic computation", "topics": ["mathematics", "computation", "electronic computation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Electronic computation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:electronic-computation; revision 0.1.0-draft. Setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp. Expression: $s=(a+b+c)\bmod2,\qquad k=\left\lfloor\frac{a+b+c}{2}\right\rfloor$. Conditions required for a defined value (a case may test their violation): All inputs are either zero or one. The ideal logic is evaluated after signals have settled. A chained adder connects each carry output to the next place’s carry input. Scope: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.

## Schema Version

0.1.0

## Id

math:concept:electronic-computation

## Slug

electronic-computation

## Type

concept

## Title

Electronic computation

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

- electronic computation

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How do binary logic rules build a larger addition?

## Meaning

Electronic computing devices can implement discrete logic using physical signals. A full adder is a useful bridge between arithmetic and logic: three input bits determine a sum bit and a carry bit. The Boolean specification describes required behavior, while voltage thresholds and timing belong to the physical implementation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:numeral-system
  - math:concept:logical-connectives
- depth:
  []

## Definition

- setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp.
- formal latex: s=(a+b+c)\bmod2,\qquad k=\left\lfloor\frac{a+b+c}{2}\right\rfloor
- signature:
  - a: first input bit
  - b: second input bit
  - c: incoming carry bit
  - s: sum bit
  - k: outgoing carry bit
- conditions:
  - All inputs are either zero or one.
  - The ideal logic is evaluated after signals have settled.
  - A chained adder connects each carry output to the next place’s carry input.
- domain notes: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:electronic-computation

## Grammar

- pronunciation: Electronic computation
- expression latex: s=(a+b+c)\bmod2,\qquad k=\left\lfloor\frac{a+b+c}{2}\right\rfloor
- formation rule: Electronic computing devices can implement discrete logic using physical signals. A full adder is a useful bridge between arithmetic and logic: three input bits determine a sum bit and a carry bit. The Boolean specification describes required behavior, while voltage thresholds and timing belong to the physical implementation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: a
    - role: first input bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second input bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: incoming carry bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: s
    - role: sum bit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: outgoing carry bit
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:electronic-computation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: s=(a+b+c)\bmod2,\qquad k=\left\lfloor\frac{a+b+c}{2}\right\rfloor
      - scope ref: scope:electronic-computation
  - scopes:
    - Item:
      - id: scope:electronic-computation
      - kind: guidedConcept
      - domain condition: All inputs are either zero or one. The ideal logic is evaluated after signals have settled. A chained adder connects each carry output to the next place’s carry input.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: Add the three bit values as integers.
  - status: author-derived guided explanation; review pending
  - conditions: All inputs are either zero or one. The ideal logic is evaluated after signals have settled. A chained adder connects each carry output to the next place’s carry input.
  - derivation: n=a+b+c
- Item:
  - claim: The remainder is the units bit and the quotient is the carry.
  - status: author-derived guided explanation; review pending
  - conditions: All inputs are either zero or one. The ideal logic is evaluated after signals have settled. A chained adder connects each carry output to the next place’s carry input.
  - derivation: n=2k+s
- Item:
  - claim: The next binary place receives the outgoing carry.
  - status: author-derived guided explanation; review pending
  - conditions: All inputs are either zero or one. The ideal logic is evaluated after signals have settled. A chained adder connects each carry output to the next place’s carry input.
  - derivation: k\in\{0,1\},\quad s\in\{0,1\}

## Examples

- Item:
  - id: math:example:electronic-computation:case-1
  - title: All inputs off
  - role: original_guided_example
  - question: All inputs off
  - setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp.
  - assumptions:
    - Use exactly the stated case givens: a=0,b=0,c=0.
  - inputs:
    - description: a=0,b=0,c=0.
  - steps:
    - Item:
      - index: 1
      - expression: n=0+0+0=0
      - reason: No input contributes one.
    - Item:
      - index: 2
      - expression: 0=2×0+0
      - reason: Split the total into binary places.
  - result:
    - conclusion: Carry 0, sum 0.
  - interpretation: The display represents zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Carry 0, sum 0.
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
- Item:
  - id: math:example:electronic-computation:case-2
  - title: One input on
  - role: original_guided_example
  - question: One input on
  - setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp.
  - assumptions:
    - Use exactly the stated case givens: a=1,b=0,c=0.
  - inputs:
    - description: a=1,b=0,c=0.
  - steps:
    - Item:
      - index: 1
      - expression: n=1
      - reason: One active bit contributes one unit.
    - Item:
      - index: 2
      - expression: 1=2×0+1
      - reason: There is no overflow into the next place.
  - result:
    - conclusion: Carry 0, sum 1.
  - interpretation: A single active input lights only the sum lamp.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Carry 0, sum 1.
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
- Item:
  - id: math:example:electronic-computation:case-3
  - title: Two inputs on
  - role: original_guided_example
  - question: Two inputs on
  - setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp.
  - assumptions:
    - Use exactly the stated case givens: a=1,b=1,c=0.
  - inputs:
    - description: a=1,b=1,c=0.
  - steps:
    - Item:
      - index: 1
      - expression: n=2
      - reason: The two operand bits contribute two units.
    - Item:
      - index: 2
      - expression: 2=2×1+0
      - reason: Two units become one carry.
  - result:
    - conclusion: Carry 1, sum 0.
  - interpretation: Binary 10 represents the total two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Carry 1, sum 0.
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
- Item:
  - id: math:example:electronic-computation:case-4
  - title: All inputs on
  - role: original_guided_example
  - question: All inputs on
  - setting: A two-lamp panel adds three one-bit inputs. Highlight each active input, count the total, then split that total into a units lamp and a carry lamp.
  - assumptions:
    - Use exactly the stated case givens: a=1,b=1,c=1.
  - inputs:
    - description: a=1,b=1,c=1.
  - steps:
    - Item:
      - index: 1
      - expression: n=3
      - reason: Include the incoming carry in the count.
    - Item:
      - index: 2
      - expression: 3=2×1+1
      - reason: The quotient and remainder are both one.
  - result:
    - conclusion: Carry 1, sum 1.
  - interpretation: The incoming carry is an arithmetic input, not an afterthought.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Carry 1, sum 1.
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
- Item:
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

## Glossary

- Item:
  - id: local-electronic-computation-bit
  - title: Bit
  - definition: A value with two possible states, conventionally zero and one.
  - example: An ideal lamp off/on state encodes one bit.
  - symbols:
    []
- Item:
  - id: local-electronic-computation-full-adder
  - title: Full adder
  - definition: A logic component that adds two bits and an incoming carry.
  - example: Inputs 1,1,1 produce carry 1 and sum 1.
  - symbols:
    []
- Item:
  - id: local-electronic-computation-logic-specification
  - title: Logic specification
  - definition: The required mapping from allowed discrete inputs to outputs.
  - example: Every input combination has a defined sum and carry.
  - symbols:
    []
- Item:
  - id: local-electronic-computation-signal-settling
  - title: Signal settling
  - definition: The interval before a physical circuit reaches valid outputs after an input change.
  - example: A logic table assumes settled rather than transient outputs.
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
  - target: math:concept:numeral-system
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:logical-connectives
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How do binary logic rules build a larger addition?
  - answer: Electronic computing devices can implement discrete logic using physical signals. A full adder is a useful bridge between arithmetic and logic: three input bits determine a sum bit and a carry bit. The Boolean specification describes required behavior, while voltage thresholds and timing belong to the physical implementation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: All inputs off
  - mapping: The display represents zero.
  - limitations: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.
  - evidence kind: constructed_example
  - example ref: math:example:electronic-computation:case-1
- Item:
  - context: One input on
  - mapping: A single active input lights only the sum lamp.
  - limitations: Ideal bits omit noise margins, power consumption, propagation delay, and semiconductor physics. This lesson makes no chronology or inventor claims about electronic computers.
  - evidence kind: constructed_example
  - example ref: math:example:electronic-computation:case-2

## Source Refs

- source:local-completion:electronic-computation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:electronic-computation. [Original offline authoring: Electronic computation](). Locator: content/planning/local-systems-completion.json · electronic-computation. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
