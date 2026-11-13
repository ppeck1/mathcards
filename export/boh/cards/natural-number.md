---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:natural-number", "id": "math:concept:natural-number", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:natural-number", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d978ee6a4106fec3cbb708e85b3cb01f23020228cb9203612ed1840edf7c9fb8"}, "purpose": "How do whole counters show a successor, a sum and equal groups?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d978ee6a4106fec3cbb708e85b3cb01f23020228cb9203612ed1840edf7c9fb8", "status": "draft", "title": "Natural numbers and whole counting rules", "topics": ["mathematics", "number-theory", "natural number"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Natural numbers and whole counting rules

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:natural-number; revision 0.1.0-draft. Setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers. Expression: $n,m\in\mathbb N_0,\quad r=\begin{cases}n+1&\text{successor}\\n+m&\text{addition}\\nm&\text{multiplication}\end{cases}$. Conditions required for a defined value (a case may test their violation): The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero. Scope: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.

## Schema Version

0.1.0

## Id

math:concept:natural-number

## Slug

natural-number

## Type

concept

## Title

Natural numbers and whole counting rules

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-11T00:00:00Z

## Review

- mathematics: Original offline derivations with independent numeric fixtures; independent mathematical and teaching review pending.
- history: No origin or priority claims; external source review pending.
- interaction: Quantitative Geometry and Graph views with fixed scales and pinned comparisons; browser and phone review pending.

## Source Policy

Original offline explanations, fictional stories and code-native diagrams. No external-source verification or exact-edition book coverage is claimed.

## Aliases

- natural number

## Branches

- number-theory

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How do whole counters show a successor, a sum and equal groups?

## Meaning

Natural numbers describe whole counts. This lesson uses the explicit convention N0={0,1,2,...}; some authors reserve N for positive integers instead. Successor adds one, addition combines two whole counts, and multiplication counts equal groups. These operations stay within the nonnegative integers. The live model uses small exact whole counts, not a continuous approximation to counters.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:zero
  - math:concept:arithmetic-operators
- depth:
  []

## Definition

- setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
- formal latex: n,m\in\mathbb N_0,\quad r=\begin{cases}n+1&\text{successor}\\n+m&\text{addition}\\nm&\text{multiplication}\end{cases}
- signature:
  - n: First exact whole count
  - m: Other whole count: addend or group size; unused by successor
  - r: Exact result count of the selected operation
- conditions:
  - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- domain notes: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:essential-number:natural-number

## Grammar

- pronunciation: Natural numbers and whole counting rules
- expression latex: n,m\in\mathbb N_0,\quad r=\begin{cases}n+1&\text{successor}\\n+m&\text{addition}\\nm&\text{multiplication}\end{cases}
- formation rule: Natural numbers describe whole counts. This lesson uses the explicit convention N0={0,1,2,...}; some authors reserve N for positive integers instead. Successor adds one, addition combines two whole counts, and multiplication counts equal groups. These operations stay within the nonnegative integers. The live model uses small exact whole counts, not a continuous approximation to counters.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: n
    - role: First exact whole count
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: m
    - role: Other whole count: addend or group size; unused by successor
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: r
    - role: Exact result count of the selected operation
    - type: Declared count, real quantity or evaluated numeric result
- ast:
  - id: ast:natural-number:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:count
      - kind: variable
      - type: Exact integer input
      - symbol: n
      - scope ref: scope:natural-number
    - Item:
      - id: n:second
      - kind: variable
      - type: Exact integer input
      - symbol: m
      - scope ref: scope:natural-number
    - Item:
      - id: n:operation
      - kind: variable
      - type: Declared operation selection
      - symbol: operation
      - scope ref: scope:natural-number
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: n,m\in\mathbb N_0,\quad r=\begin{cases}n+1&\text{successor}\\n+m&\text{addition}\\nm&\text{multiplication}\end{cases}
    - Item:
      - id: n:bound-count
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:count
    - Item:
      - id: n:bound-second
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-count
      - argument: n:second
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-second
      - argument: n:operation
  - scopes:
    - Item:
      - id: scope:natural-number
      - kind: modelExpression
      - free variables:
        - n
        - m
        - operation
      - domain condition: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- parse errors:
  - Item:
    - input: Fractional input for a whole-count control
    - status: invalid_parameters
    - reason: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - n: count
  - m: second
  - r: output

## Properties

- Item:
  - claim: Convention matters
  - conditions: Zero belongs to the explicitly chosen zero-including set, not to the positive integers.
  - derivation: 0\in\mathbb N_0,\quad0\notin\mathbb N_+
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:natural-number:case-1
- Item:
  - claim: Closure of the selected rules
  - conditions: Successor, addition and multiplication preserve nonnegative whole counts.
  - derivation: n,m\in\mathbb N_0\implies n+1,n+m,nm\in\mathbb N_0
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:natural-number:case-1
- Item:
  - claim: Other operations need another domain
  - conditions: Subtraction and division are not closed on nonnegative integers.
  - derivation: 1-2=-1\notin\mathbb N_0,\quad1/2\notin\mathbb N_0
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:natural-number:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:natural-number:case-1
  - title: An empty tray and no additions
  - role: original_applied_model
  - question: An empty tray and no additions
  - setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
  - assumptions:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - inputs:
    - count: 0
    - second: 0
    - operation: add
  - steps:
    - Item:
      - index: 1
      - expression: 0\in\mathbb N_0
      - reason: The convention explicitly allows an empty count.
    - Item:
      - index: 2
      - expression: 0+0=0
      - reason: Combining two empty collections leaves an empty collection.
  - result:
    - exact: 0 items
  - interpretation: The zero result is an exact count, not a missing reading.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 0
  - limits: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - preset:
    - count: 0
    - second: 0
    - operation: add
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- Item:
  - id: math:example:natural-number:case-2
  - title: One new counter after ten
  - role: original_applied_model
  - question: One new counter after ten
  - setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
  - assumptions:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - inputs:
    - count: 10
    - second: 0
    - operation: successor
  - steps:
    - Item:
      - index: 1
      - expression: r=n+1
      - reason: Choose successor rather than using the other-count input.
    - Item:
      - index: 2
      - expression: 10+1=11
      - reason: Append exactly one new counter.
  - result:
    - exact: 11 items
  - interpretation: The result may exceed the first-count input bound while still fitting the result frame.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 11
  - limits: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - preset:
    - count: 10
    - second: 0
    - operation: successor
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- Item:
  - id: math:example:natural-number:case-3
  - title: Combine two trays
  - role: original_applied_model
  - question: Combine two trays
  - setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
  - assumptions:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - inputs:
    - count: 3
    - second: 2
    - operation: add
  - steps:
    - Item:
      - index: 1
      - expression: r=n+m
      - reason: Choose addition of the two counted collections.
    - Item:
      - index: 2
      - expression: 3+2=5
      - reason: Count the first three and the two appended counters.
  - result:
    - exact: 5 items
  - interpretation: The two colors show which collection contributed each item.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 5
  - limits: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - preset:
    - count: 3
    - second: 2
    - operation: add
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- Item:
  - id: math:example:natural-number:case-4
  - title: Four equal groups
  - role: original_applied_model
  - question: Four equal groups
  - setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
  - assumptions:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - inputs:
    - count: 4
    - second: 3
    - operation: multiply
  - steps:
    - Item:
      - index: 1
      - expression: r=nm
      - reason: Each of four groups contains the same three counters.
    - Item:
      - index: 2
      - expression: 4\times3=3+3+3+3=12
      - reason: Count every group once.
  - result:
    - exact: 12 items
  - interpretation: The columns mark groups and the filled rows mark each group size.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 12
  - limits: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - preset:
    - count: 4
    - second: 3
    - operation: multiply
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- Item:
  - id: math:example:natural-number:case-5
  - title: No groups to fill
  - role: original_applied_model
  - question: No groups to fill
  - setting: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
  - assumptions:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - inputs:
    - count: 0
    - second: 6
    - operation: multiply
  - steps:
    - Item:
      - index: 1
      - expression: r=0\times6
      - reason: There are no groups, even though a group size is specified.
    - Item:
      - index: 2
      - expression: 0\times6=0
      - reason: The Cartesian collection of positions is empty.
  - result:
    - exact: 0 items
  - interpretation: Group size cannot create items when the number of groups is zero.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 0
  - limits: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - preset:
    - count: 0
    - second: 6
    - operation: multiply
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.

## Glossary

- Item:
  - id: essential-number-natural-number-natural-number-convention
  - title: Natural-number convention
  - definition: The explicit choice whether the name natural numbers includes zero.
  - example: This lesson uses N0 for zero and all positive integers.
  - symbols:
    []
- Item:
  - id: essential-number-natural-number-successor
  - title: Successor
  - definition: The next whole number obtained by adding one.
  - example: The successor of ten is eleven.
  - symbols:
    []
- Item:
  - id: essential-number-natural-number-closure-of-an-operation
  - title: Closure of an operation
  - definition: The requirement that allowed inputs always give an output inside the stated set.
  - example: Adding two nonnegative integers gives another nonnegative integer.
  - symbols:
    []
- Item:
  - id: essential-number-natural-number-equal-groups
  - title: Equal groups
  - definition: A counting arrangement with the same whole count in every group.
  - example: Four groups of three contain twelve counters.
  - symbols:
    []

## Representations

- Item:
  - kind: geometry
  - description: Actual measured marks share the story quantities on fixed scales.
- Item:
  - kind: graph
  - description: The complete selected bounded rule and pinned rule use fixed axes; whole domains are discrete dots.

## Connections

- Item:
  - target: math:concept:zero
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:arithmetic-operators
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []

## Interactive

- component id: component:natural-number
- renderer id: natural-number-visual-model
- renderer version: 1
- model id: natural-number-visual-model
- model revision: 1
- expression id: ast:natural-number:expression
- interaction status: implemented
- description: A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.
- controls:
  - Item:
    - id: count
    - type: number
    - default: 3
    - min: 0
    - max: 10
    - step: 1
  - Item:
    - id: second
    - type: number
    - default: 2
    - min: 0
    - max: 6
    - step: 1
  - Item:
    - id: operation
    - type: enum
    - default: add
    - values:
      - successor
      - add
      - multiply
    - value labels:
      - successor: Successor: n + 1
      - add: Addition: n + m
      - multiply: Multiplication: n × m
- expected cases:
  - Item:
    - input:
      - count: 3
      - second: 2
      - operation: add
    - status: valid
    - output: 5
  - Item:
    - input:
      - count: 0
      - second: 0
      - operation: add
    - status: valid
    - output: 0
  - Item:
    - input:
      - count: 10
      - second: 0
      - operation: successor
    - status: valid
    - output: 11
  - Item:
    - input:
      - count: 4
      - second: 3
      - operation: multiply
    - status: valid
    - output: 12
  - Item:
    - input:
      - count: 0
      - second: 6
      - operation: multiply
    - status: valid
    - output: 0
  - Item:
    - input:
      - count: 0
      - second: 2
      - operation: add
    - status: valid
    - output: 2
  - Item:
    - input:
      - count: 10
      - second: 2
      - operation: add
    - status: valid
    - output: 12
  - Item:
    - input:
      - count: -1
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 11
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: true
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 2
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: null
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 0.5
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: 0
      - operation: add
    - status: valid
    - output: 3
  - Item:
    - input:
      - count: 3
      - second: 6
      - operation: add
    - status: valid
    - output: 9
  - Item:
    - input:
      - count: 3
      - second: -1
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: 7
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: true
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: 2
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: null
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: 0.5
      - operation: add
    - status: invalid_parameters
  - Item:
    - input:
      - count: 3
      - second: 2
      - operation: successor
    - status: valid
    - output: 4
  - Item:
    - input:
      - count: 3
      - second: 2
      - operation: multiply
    - status: valid
    - output: 6
  - Item:
    - input:
      - count: 3
      - second: 2
      - operation: unknown
    - status: invalid_parameters
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
- fallback: Read the values, calculation, fixed-scale descriptions and five worked examples without animation.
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
  - prompt: How do whole counters show a successor, a sum and equal groups?
  - answer: Choose an operation on whole counts. Successor appends one, addition appends the other count, and multiplication arranges equal groups. Zero is an allowed count here.

## Applications

- Item:
  - context: An empty tray and no additions
  - mapping: The zero result is an exact count, not a missing reading.
  - limitations: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - evidence kind: constructed_example
  - example ref: math:example:natural-number:case-1
- Item:
  - context: One new counter after ten
  - mapping: The result may exceed the first-count input bound while still fitting the result frame.
  - limitations: The live counts are n=0–10 and m=0–6. Only exact whole-number inputs are accepted. Successor always adds one and ignores m; addition and multiplication use both counts. All results fit the fixed sixty-counter frame. Some authors use natural numbers to mean only positive integers; the stated convention here includes zero.
  - evidence kind: constructed_example
  - example ref: math:example:natural-number:case-2

## Source Refs

- source:essential-number:natural-number

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Dedicated local quantitative lesson with exact domain checks, connected story quantities and Geometry/Graph views.

## Referenced source registry

- Source ID: source:essential-number:natural-number. [Original offline lesson: Natural numbers and whole counting rules](). Locator: content/cards/natural-number.json; src/essential-number.js; tools/essential_number_reference.py. Verification: unverified-offline; original author derivations and independent numeric fixtures, not independent source verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external source material reproduced.
