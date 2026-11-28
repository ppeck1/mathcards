---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:polynomial", "id": "math:concept:polynomial", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:polynomial", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0223e6d482d362bafa8231d8591192c4299e98f20514390e7444f6559b29aa08"}, "purpose": "Which term moves the point, and which edit changes the whole curve?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0223e6d482d362bafa8231d8591192c4299e98f20514390e7444f6559b29aa08", "status": "draft", "title": "Polynomials, terms and degree", "topics": ["mathematics", "algebra", "polynomial"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Polynomials, terms and degree

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:polynomial; revision 0.1.0-draft. Setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales. Expression: $p(x)=ax^2+bx+c,\quad Q=ax^2,\quad L=bx$. Conditions required for a defined value (a case may test their violation): The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing. Scope: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.

## Schema Version

0.1.0

## Id

math:concept:polynomial

## Slug

polynomial

## Type

concept

## Title

Polynomials, terms and degree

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

- polynomial

## Branches

- algebra

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Which term moves the point, and which edit changes the whole curve?

## Meaning

A polynomial expression is a finite sum of coefficient-weighted nonnegative integer powers of its variables. The degree of a nonzero one-variable polynomial is its highest power with a nonzero coefficient. A nonzero constant has degree zero; the zero polynomial has no defined degree here. The live family p(x)=ax squared+bx+c has degree at most two, with real coefficients. Moving x evaluates the selected rule, while editing a coefficient changes that rule.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:algebraic-symbolism
  - math:concept:powers-and-subscripts
- depth:
  []

## Definition

- setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
- formal latex: p(x)=ax^2+bx+c,\quad Q=ax^2,\quad L=bx
- signature:
  - a: Coefficient of the square term
  - b: Coefficient of the first-power term
  - c: Constant coefficient and fixed offset
  - x: Real input at which the selected polynomial is evaluated
  - Q: Signed square-term contribution
  - L: Signed linear-term contribution
  - p(x): Value of the selected polynomial at x
  - x^2: Squared input before multiplication by a
- conditions:
  - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- domain notes: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:essential-number:polynomial

## Grammar

- pronunciation: Polynomials, terms and degree
- expression latex: p(x)=ax^2+bx+c,\quad Q=ax^2,\quad L=bx
- formation rule: A polynomial expression is a finite sum of coefficient-weighted nonnegative integer powers of its variables. The degree of a nonzero one-variable polynomial is its highest power with a nonzero coefficient. A nonzero constant has degree zero; the zero polynomial has no defined degree here. The live family p(x)=ax squared+bx+c has degree at most two, with real coefficients. Moving x evaluates the selected rule, while editing a coefficient changes that rule.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: a
    - role: Coefficient of the square term
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: b
    - role: Coefficient of the first-power term
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: c
    - role: Constant coefficient and fixed offset
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: x
    - role: Real input at which the selected polynomial is evaluated
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: Q
    - role: Signed square-term contribution
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: L
    - role: Signed linear-term contribution
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: p(x)
    - role: Value of the selected polynomial at x
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: x^2
    - role: Squared input before multiplication by a
    - type: Declared count, real quantity or evaluated numeric result
- ast:
  - id: ast:polynomial:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:a
      - kind: variable
      - type: Real input
      - symbol: a
      - scope ref: scope:polynomial
    - Item:
      - id: n:b
      - kind: variable
      - type: Real input
      - symbol: b
      - scope ref: scope:polynomial
    - Item:
      - id: n:c
      - kind: variable
      - type: Real input
      - symbol: c
      - scope ref: scope:polynomial
    - Item:
      - id: n:x
      - kind: variable
      - type: Real input
      - symbol: x
      - scope ref: scope:polynomial
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: p(x)=ax^2+bx+c,\quad Q=ax^2,\quad L=bx
    - Item:
      - id: n:bound-a
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:a
    - Item:
      - id: n:bound-b
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-a
      - argument: n:b
    - Item:
      - id: n:bound-c
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-b
      - argument: n:c
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-c
      - argument: n:x
  - scopes:
    - Item:
      - id: scope:polynomial
      - kind: modelExpression
      - free variables:
        - a
        - b
        - c
        - x
      - domain condition: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- parse errors:
  - Item:
    - input: An input outside the stated model
    - status: invalid_parameters
    - reason: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - a: a
  - b: b
  - c: c
  - x: x
  - Q: quadraticTerm
  - L: linearTerm
  - p(x): output
  - x^2: square

## Properties

- Item:
  - claim: The leading nonzero term determines degree
  - conditions: If the square coefficient is zero, inspect the linear coefficient and then the constant. All zero coefficients give the zero polynomial, whose degree is not defined.
  - derivation: a=0,\ b=0,\ c=3\implies p(x)=3
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:polynomial:case-1
- Item:
  - claim: Term sums and Horner form agree
  - conditions: Distribution proves the two evaluation forms agree exactly; displayed floating results approximate them.
  - derivation: ax^2+bx+c=(ax+b)x+c
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:polynomial:case-1
- Item:
  - claim: Not every expression is a polynomial
  - conditions: A negative power, fractional power or variable exponent does not have the stated polynomial-expression form.
  - derivation: x^{-1},\quad x^{1/2},\quad 2^x\quad\text{are not polynomial expressions in }x
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:polynomial:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:polynomial:case-1
  - title: A squared calibration offset
  - role: original_applied_model
  - question: A squared calibration offset
  - setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
  - assumptions:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - inputs:
    - a: 1
    - b: -2
    - c: 1
    - x: 3
  - steps:
    - Item:
      - index: 1
      - expression: Q=1\cdot3^2=9,\quad L=-2\cdot3=-6
      - reason: Evaluate the two varying terms at the same input.
    - Item:
      - index: 2
      - expression: p(3)=9-6+1=4
      - reason: Add the constant offset to their signed sum.
  - result:
    - exact: 4
  - interpretation: The square coefficient is nonzero, so the selected rule is quadratic.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 4.0
  - limits: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - preset:
    - a: 1
    - b: -2
    - c: 1
    - x: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- Item:
  - id: math:example:polynomial:case-2
  - title: Remove the square term
  - role: original_applied_model
  - question: Remove the square term
  - setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
  - assumptions:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - inputs:
    - a: 0
    - b: 2
    - c: -1
    - x: 2
  - steps:
    - Item:
      - index: 1
      - expression: Q=0\cdot2^2=0,\quad L=2\cdot2=4
      - reason: A zero square coefficient removes that term.
    - Item:
      - index: 2
      - expression: p(2)=0+4-1=3
      - reason: Add the remaining line and offset.
  - result:
    - exact: 3
  - interpretation: The rule has degree one because the linear coefficient is nonzero.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 3.0
  - limits: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - preset:
    - a: 0
    - b: 2
    - c: -1
    - x: 2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- Item:
  - id: math:example:polynomial:case-3
  - title: Keep only a constant
  - role: original_applied_model
  - question: Keep only a constant
  - setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
  - assumptions:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - inputs:
    - a: 0
    - b: 0
    - c: 3
    - x: -3
  - steps:
    - Item:
      - index: 1
      - expression: Q=0,\quad L=0
      - reason: Both varying contributions vanish.
    - Item:
      - index: 2
      - expression: p(-3)=0+0+3=3
      - reason: The fixed nonzero offset is the entire rule.
  - result:
    - exact: 3
  - interpretation: This nonzero constant polynomial has degree zero and does not depend on x.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 3.0
  - limits: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - preset:
    - a: 0
    - b: 0
    - c: 3
    - x: -3
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- Item:
  - id: math:example:polynomial:case-4
  - title: Every coefficient is zero
  - role: original_applied_model
  - question: Every coefficient is zero
  - setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
  - assumptions:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - inputs:
    - a: 0
    - b: 0
    - c: 0
    - x: 3
  - steps:
    - Item:
      - index: 1
      - expression: Q=0,\quad L=0,\quad c=0
      - reason: There is no nonzero term.
    - Item:
      - index: 2
      - expression: p(3)=0+0+0=0
      - reason: Evaluation gives zero without assigning the rule degree zero.
  - result:
    - exact: 0
  - interpretation: The selected zero polynomial has no defined degree.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 0
  - limits: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - preset:
    - a: 0
    - b: 0
    - c: 0
    - x: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
- Item:
  - id: math:example:polynomial:case-5
  - title: A negative square contribution
  - role: original_applied_model
  - question: A negative square contribution
  - setting: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
  - assumptions:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - inputs:
    - a: -1
    - b: 0
    - c: 2
    - x: -2
  - steps:
    - Item:
      - index: 1
      - expression: Q=-1\cdot(-2)^2=-4,\quad L=0
      - reason: Square the input before applying the negative coefficient.
    - Item:
      - index: 2
      - expression: p(-2)=-4+0+2=-2
      - reason: The positive offset only partly cancels the negative square term.
  - result:
    - exact: -2
  - interpretation: A negative coefficient reverses the square contribution; it does not change the exponent or the degree.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: -2.0
  - limits: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - preset:
    - a: -1
    - b: 0
    - c: 2
    - x: -2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.

## Glossary

- Item:
  - id: essential-number-polynomial-polynomial-expression
  - title: Polynomial expression
  - definition: A finite sum of terms whose variable exponents are nonnegative integers and whose coefficients are fixed in the stated coefficient system.
  - example: The expression three x squared minus two x plus one is a real polynomial.
  - symbols:
    []
- Item:
  - id: essential-number-polynomial-leading-nonzero-coefficient
  - title: Leading nonzero coefficient
  - definition: The nonzero coefficient of the highest power actually present.
  - example: When the square coefficient is zero and the linear coefficient is two, the leading nonzero coefficient is two.
  - symbols:
    []
- Item:
  - id: essential-number-polynomial-polynomial-degree
  - title: Polynomial degree
  - definition: The largest exponent with nonzero coefficient in a nonzero one-variable polynomial.
  - example: A nonzero constant has degree zero.
  - symbols:
    []
- Item:
  - id: essential-number-polynomial-zero-polynomial
  - title: Zero polynomial
  - definition: The polynomial with every coefficient zero, evaluating to zero at every input.
  - example: Its degree is not defined by this lesson’s convention.
  - symbols:
    []
- Item:
  - id: essential-number-polynomial-non-polynomial-expression
  - title: Non-polynomial expression
  - definition: An expression outside the stated finite nonnegative-integer-power form.
  - example: A reciprocal, square-root power or exponential with variable exponent supplies a counterexample.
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
  - target: math:concept:algebraic-symbolism
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:powers-and-subscripts
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []

## Interactive

- component id: component:polynomial
- renderer id: polynomial-visual-model
- renderer version: 1
- model id: polynomial-visual-model
- model revision: 1
- expression id: ast:polynomial:expression
- interaction status: implemented
- description: A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.
- controls:
  - Item:
    - id: a
    - type: number
    - default: 1
    - min: -2
    - max: 2
    - step: 0.25
  - Item:
    - id: b
    - type: number
    - default: -2
    - min: -3
    - max: 3
    - step: 0.25
  - Item:
    - id: c
    - type: number
    - default: 1
    - min: -4
    - max: 4
    - step: 0.25
  - Item:
    - id: x
    - type: number
    - default: 2
    - min: -3
    - max: 3
    - step: 0.05
- expected cases:
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: 2
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: 3
    - status: valid
    - output: 4.0
  - Item:
    - input:
      - a: 0
      - b: 2
      - c: -1
      - x: 2
    - status: valid
    - output: 3.0
  - Item:
    - input:
      - a: 0
      - b: 0
      - c: 3
      - x: -3
    - status: valid
    - output: 3.0
  - Item:
    - input:
      - a: 0
      - b: 0
      - c: 0
      - x: 3
    - status: valid
    - output: 0
  - Item:
    - input:
      - a: -1
      - b: 0
      - c: 2
      - x: -2
    - status: valid
    - output: -2.0
  - Item:
    - input:
      - a: -2
      - b: -2
      - c: 1
      - x: 2
    - status: valid
    - output: -11.0
  - Item:
    - input:
      - a: 2
      - b: -2
      - c: 1
      - x: 2
    - status: valid
    - output: 5.0
  - Item:
    - input:
      - a: -3
      - b: -2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 3
      - b: -2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: true
      - b: -2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 2
      - b: -2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: null
      - b: -2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -3
      - c: 1
      - x: 2
    - status: valid
    - output: -1.0
  - Item:
    - input:
      - a: 1
      - b: 3
      - c: 1
      - x: 2
    - status: valid
    - output: 11.0
  - Item:
    - input:
      - a: 1
      - b: -4
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: 4
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: true
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: 2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: null
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: -4
      - x: 2
    - status: valid
    - output: -4.0
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 4
      - x: 2
    - status: valid
    - output: 4.0
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: -5
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 5
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: true
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 2
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: null
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: -3
    - status: valid
    - output: 16.0
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: -4
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: 4
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: true
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: 2
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: -2
      - c: 1
      - x: null
    - status: invalid_parameters
  - Item:
    - input:
      - a: 1
      - b: 0
      - c: 0
      - x: 1e-200
    - status: precision_failure
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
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
  - prompt: Which term moves the point, and which edit changes the whole curve?
  - answer: At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.

## Applications

- Item:
  - context: A squared calibration offset
  - mapping: The square coefficient is nonzero, so the selected rule is quadratic.
  - limitations: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - evidence kind: constructed_example
  - example ref: math:example:polynomial:case-1
- Item:
  - context: Remove the square term
  - mapping: The rule has degree one because the linear coefficient is nonzero.
  - limitations: The live family has degree at most two: a∈[−2,2], b∈[−3,3], c∈[−4,4], x∈[−3,3]. All values and signed terms fit the fixed −32 to 32 value scale. General polynomials are finite sums with nonnegative integer exponents; the live family is a subset. The zero polynomial has no defined degree. Computed values are floating approximations. A nonzero product that underflows or falls below the normal floating-point range returns a precision failure instead of an unreliable term drawing.
  - evidence kind: constructed_example
  - example ref: math:example:polynomial:case-2

## Source Refs

- source:essential-number:polynomial

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Dedicated local quantitative lesson with exact domain checks, connected story quantities and Geometry/Graph views.

## Referenced source registry

- Source ID: source:essential-number:polynomial. [Original offline lesson: Polynomials, terms and degree](). Locator: content/cards/polynomial.json; src/essential-number.js; tools/essential_number_reference.py. Verification: unverified-offline; original author derivations and independent numeric fixtures, not independent source verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external source material reproduced.
