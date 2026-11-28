---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:integer", "id": "math:concept:integer", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:integer", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "bbd4672634b0bbab9193eb41f4b5952a27776164c9be4e7b567c71b11f67ad6d"}, "purpose": "Where does the cart finish when the second move reverses direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "bbd4672634b0bbab9193eb41f4b5952a27776164c9be4e7b567c71b11f67ad6d", "status": "draft", "title": "Integers, directed steps and cancellation", "topics": ["mathematics", "number-theory", "integer"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Integers, directed steps and cancellation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:integer; revision 0.1.0-draft. Setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum. Expression: $a,b\in\mathbb Z,\quad s=a+b,\quad D=|a|+|b|$. Conditions required for a defined value (a case may test their violation): Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative. Scope: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.

## Schema Version

0.1.0

## Id

math:concept:integer

## Slug

integer

## Type

concept

## Title

Integers, directed steps and cancellation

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

- integer

## Branches

- number-theory

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Where does the cart finish when the second move reverses direction?

## Meaning

Integers are whole numbers extending in both directions from zero. Their signs can encode a reference direction or a deficit. This model uses signed whole steps on an aisle: start at zero, move by a and then by b, and finish at s=a+b. Opposite movements cancel in displacement, while total travelled distance remains nonnegative. A negative coordinate is not a negative count of physical objects.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:negative-numbers
  - math:concept:zero
- depth:
  []

## Definition

- setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
- formal latex: a,b\in\mathbb Z,\quad s=a+b,\quad D=|a|+|b|
- signature:
  - a: First signed whole-step movement from zero
  - b: Second signed whole-step movement
  - s: Final signed coordinate after both moves
  - D: Nonnegative total travelled distance in steps
  - k: Length travelled once in each opposing direction
- conditions:
  - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- domain notes: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:essential-number:integer

## Grammar

- pronunciation: Integers, directed steps and cancellation
- expression latex: a,b\in\mathbb Z,\quad s=a+b,\quad D=|a|+|b|
- formation rule: Integers are whole numbers extending in both directions from zero. Their signs can encode a reference direction or a deficit. This model uses signed whole steps on an aisle: start at zero, move by a and then by b, and finish at s=a+b. Opposite movements cancel in displacement, while total travelled distance remains nonnegative. A negative coordinate is not a negative count of physical objects.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: a
    - role: First signed whole-step movement from zero
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: b
    - role: Second signed whole-step movement
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: s
    - role: Final signed coordinate after both moves
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: D
    - role: Nonnegative total travelled distance in steps
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: k
    - role: Length travelled once in each opposing direction
    - type: Declared count, real quantity or evaluated numeric result
- ast:
  - id: ast:integer:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:a
      - kind: variable
      - type: Exact integer input
      - symbol: a
      - scope ref: scope:integer
    - Item:
      - id: n:b
      - kind: variable
      - type: Exact integer input
      - symbol: b
      - scope ref: scope:integer
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: a,b\in\mathbb Z,\quad s=a+b,\quad D=|a|+|b|
    - Item:
      - id: n:bound-a
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:a
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-a
      - argument: n:b
  - scopes:
    - Item:
      - id: scope:integer
      - kind: modelExpression
      - free variables:
        - a
        - b
      - domain condition: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- parse errors:
  - Item:
    - input: Fractional input for a whole-count control
    - status: invalid_parameters
    - reason: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - a: a
  - b: b
  - s: output
  - D: distance
  - k: cancelledPairs

## Properties

- Item:
  - claim: Additive inverses cancel
  - conditions: A signed value and its opposite have zero sum.
  - derivation: a+(-a)=0
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:integer:case-1
- Item:
  - claim: Travel and displacement differ
  - conditions: The path length need not equal the magnitude of the endpoint.
  - derivation: 6+(-4)=2,\quad |6|+|-4|=10
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:integer:case-1
- Item:
  - claim: Changing order preserves the endpoint
  - conditions: The intermediate stopping point may differ even when the sum agrees.
  - derivation: a+b=b+a
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:integer:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:integer:case-1
  - title: Keep moving right
  - role: original_applied_model
  - question: Keep moving right
  - setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
  - assumptions:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - inputs:
    - a: 5
    - b: 3
  - steps:
    - Item:
      - index: 1
      - expression: 0+5=5
      - reason: Follow the first positive move.
    - Item:
      - index: 2
      - expression: 5+3=8
      - reason: Start the second rightward move at five.
  - result:
    - exact: 8 steps
  - interpretation: Both movements contribute in the same direction.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 8
  - limits: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - preset:
    - a: 5
    - b: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- Item:
  - id: math:example:integer:case-2
  - title: Return part of the way
  - role: original_applied_model
  - question: Return part of the way
  - setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
  - assumptions:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - inputs:
    - a: 6
    - b: -4
  - steps:
    - Item:
      - index: 1
      - expression: 6+(-4)=2
      - reason: The second move is four steps left from six.
    - Item:
      - index: 2
      - expression: D=6+4=10
      - reason: Both arrow lengths contribute to travelled distance.
  - result:
    - exact: 2 steps
  - interpretation: Four opposing steps cancel in displacement, and the cart still travelled ten steps.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 2
  - limits: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - preset:
    - a: 6
    - b: -4
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- Item:
  - id: math:example:integer:case-3
  - title: Remain left of zero
  - role: original_applied_model
  - question: Remain left of zero
  - setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
  - assumptions:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - inputs:
    - a: -5
    - b: 2
  - steps:
    - Item:
      - index: 1
      - expression: 0+(-5)=-5
      - reason: First move five steps left.
    - Item:
      - index: 2
      - expression: -5+2=-3
      - reason: Then move two steps back to the right.
  - result:
    - exact: -3 steps
  - interpretation: A positive second move need not bring the coordinate above zero.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: -3
  - limits: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - preset:
    - a: -5
    - b: 2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- Item:
  - id: math:example:integer:case-4
  - title: Return exactly to the start
  - role: original_applied_model
  - question: Return exactly to the start
  - setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
  - assumptions:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - inputs:
    - a: 4
    - b: -4
  - steps:
    - Item:
      - index: 1
      - expression: 4+(-4)=0
      - reason: The moves are additive inverses.
    - Item:
      - index: 2
      - expression: D=|4|+|-4|=8
      - reason: Returning to the start does not erase the travel.
  - result:
    - exact: 0 steps
  - interpretation: The endpoint is zero and the travelled distance is eight.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 0
  - limits: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - preset:
    - a: 4
    - b: -4
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
- Item:
  - id: math:example:integer:case-5
  - title: Two leftward boundary moves
  - role: original_applied_model
  - question: Two leftward boundary moves
  - setting: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
  - assumptions:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - inputs:
    - a: -8
    - b: -8
  - steps:
    - Item:
      - index: 1
      - expression: -8+(-8)=-(8+8)
      - reason: Both signed changes point left.
    - Item:
      - index: 2
      - expression: -(8+8)=-16
      - reason: The endpoint reaches the fixed ruler boundary.
  - result:
    - exact: -16 steps
  - interpretation: Negative signed movements combine without inventing a negative collection of objects.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: -16
  - limits: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - preset:
    - a: -8
    - b: -8
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.

## Glossary

- Item:
  - id: essential-number-integer-signed-coordinate
  - title: Signed coordinate
  - definition: A position relative to a chosen zero and positive direction.
  - example: Minus three steps means three steps left of zero when right is positive.
  - symbols:
    []
- Item:
  - id: essential-number-integer-integer-additive-inverse
  - title: Integer additive inverse
  - definition: The integer that cancels a given integer under addition.
  - example: Minus four cancels four.
  - symbols:
    []
- Item:
  - id: essential-number-integer-opposite-step-cancellation
  - title: Opposite-step cancellation
  - definition: Equal-length movement in opposite directions contributing zero net displacement.
  - example: Four rightward and four leftward steps return to zero.
  - symbols:
    []
- Item:
  - id: essential-number-integer-travelled-distance
  - title: Travelled distance
  - definition: The nonnegative sum of the lengths of the movements actually followed.
  - example: Six rightward and four leftward steps travel ten steps but finish at two.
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
  - target: math:concept:negative-numbers
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:zero
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []

## Interactive

- component id: component:integer
- renderer id: integer-visual-model
- renderer version: 1
- model id: integer-visual-model
- model revision: 1
- expression id: ast:integer:expression
- interaction status: implemented
- description: A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.
- controls:
  - Item:
    - id: a
    - type: number
    - default: 5
    - min: -8
    - max: 8
    - step: 1
  - Item:
    - id: b
    - type: number
    - default: -3
    - min: -8
    - max: 8
    - step: 1
- expected cases:
  - Item:
    - input:
      - a: 5
      - b: -3
    - status: valid
    - output: 2
  - Item:
    - input:
      - a: 5
      - b: 3
    - status: valid
    - output: 8
  - Item:
    - input:
      - a: 6
      - b: -4
    - status: valid
    - output: 2
  - Item:
    - input:
      - a: -5
      - b: 2
    - status: valid
    - output: -3
  - Item:
    - input:
      - a: 4
      - b: -4
    - status: valid
    - output: 0
  - Item:
    - input:
      - a: -8
      - b: -8
    - status: valid
    - output: -16
  - Item:
    - input:
      - a: -8
      - b: -3
    - status: valid
    - output: -11
  - Item:
    - input:
      - a: 8
      - b: -3
    - status: valid
    - output: 5
  - Item:
    - input:
      - a: -9
      - b: -3
    - status: invalid_parameters
  - Item:
    - input:
      - a: 9
      - b: -3
    - status: invalid_parameters
  - Item:
    - input:
      - a: true
      - b: -3
    - status: invalid_parameters
  - Item:
    - input:
      - a: 2
      - b: -3
    - status: invalid_parameters
  - Item:
    - input:
      - a: null
      - b: -3
    - status: invalid_parameters
  - Item:
    - input:
      - a: 0.5
      - b: -3
    - status: invalid_parameters
  - Item:
    - input:
      - a: 5
      - b: -8
    - status: valid
    - output: -3
  - Item:
    - input:
      - a: 5
      - b: 8
    - status: valid
    - output: 13
  - Item:
    - input:
      - a: 5
      - b: -9
    - status: invalid_parameters
  - Item:
    - input:
      - a: 5
      - b: 9
    - status: invalid_parameters
  - Item:
    - input:
      - a: 5
      - b: true
    - status: invalid_parameters
  - Item:
    - input:
      - a: 5
      - b: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 5
      - b: null
    - status: invalid_parameters
  - Item:
    - input:
      - a: 5
      - b: 0.5
    - status: invalid_parameters
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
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
  - prompt: Where does the cart finish when the second move reverses direction?
  - answer: Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.

## Applications

- Item:
  - context: Keep moving right
  - mapping: Both movements contribute in the same direction.
  - limitations: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - evidence kind: constructed_example
  - example ref: math:example:integer:case-1
- Item:
  - context: Return part of the way
  - mapping: Four opposing steps cancel in displacement, and the cart still travelled ten steps.
  - limitations: Both inputs are integers from −8 to 8; endpoints remain on the fixed −16 to 16 ruler. These are signed positions and directed movements, not negative counts of objects. Overlapping opposite moves cancel in the net displacement, while travelled distance remains nonnegative.
  - evidence kind: constructed_example
  - example ref: math:example:integer:case-2

## Source Refs

- source:essential-number:integer

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Dedicated local quantitative lesson with exact domain checks, connected story quantities and Geometry/Graph views.

## Referenced source registry

- Source ID: source:essential-number:integer. [Original offline lesson: Integers, directed steps and cancellation](). Locator: content/cards/integer.json; src/essential-number.js; tools/essential_number_reference.py. Verification: unverified-offline; original author derivations and independent numeric fixtures, not independent source verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external source material reproduced.
