---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:complex-logarithm", "id": "math:concept:complex-logarithm", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:complex-logarithm", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f1279b8e2d469d221182ffe3cff204babf4a752c2f67737936c7707755160384"}, "purpose": "What happens to a logarithm when a signal turns past the cut?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f1279b8e2d469d221182ffe3cff204babf4a752c2f67737936c7707755160384", "status": "draft", "title": "Complex logarithm and its cut", "topics": ["mathematics", "analysis", "algebra", "complex logarithm"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Complex logarithm and its cut

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:complex-logarithm; revision 0.1.0-draft. Setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly. Expression: $z=r\exp(i\theta),\quad u=\ln r,\quad v=\operatorname{Arg}(z)+2\pi k,\quad \exp(u+iv)=z.$. Conditions required for a defined value (a case may test their violation): The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2. The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero. Scope: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.

## Schema Version

0.1.0

## Id

math:concept:complex-logarithm

## Slug

complex-logarithm

## Type

concept

## Title

Complex logarithm and its cut

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-11T00:00:00Z

## Review

- mathematics: author-derived under the stated conditions; independent review pending
- history: unresearched; no priority assertions
- interaction: implemented quantitative bounded family; independent oracle fixtures do not replace subject review

## Source Policy

Original offline mathematical derivation and constructed scenarios. The book inventory guides sequence only. No external sources, exact editions or historical priority were checked.

## Aliases

- complex logarithm

## Branches

- analysis
- algebra

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

What happens to a logarithm when a signal turns past the cut?

## Meaning

A complex logarithm of a nonzero input z is any complex value whose exponential is z. If z has positive modulus r and principal argument in (−π,π], all its logarithms are ln r plus i times that argument plus an integer number of full turns. The real log coordinate therefore measures log-radius, and the imaginary coordinate measures an angle representative. A single-valued continuous logarithm branch can be chosen on suitable specified open domains; the principal holomorphic branch excludes zero and the negative real axis. Assigning the principal boundary value on that axis does not extend the holomorphic branch there. A winding lift follows path history and is not a single-valued function on the whole punctured plane.

## Prerequisites

- required:
  - math:concept:complex-number
  - math:concept:real-logarithm
- helpful:
  - math:concept:complex-multiplication
- depth:
  []

## Definition

- setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.
- formal latex: z=r\exp(i\theta),\quad u=\ln r,\quad v=\operatorname{Arg}(z)+2\pi k,\quad \exp(u+iv)=z.
- signature:
  - z: Nonzero complex input, represented by its real and imaginary coordinates
  - r: Positive input modulus
  - θ: Unwrapped input angle in radians
  - u: Real log coordinate, the natural logarithm of the radius
  - v: Selected imaginary log coordinate in radians
  - k: Integer sheet offset
  - i: Imaginary unit, whose square is minus one
  - Arg: Principal argument with values in (−π,π]
  - π: Circle constant pi
- conditions:
  - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
  - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
- domain notes: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
- proof status: Original bounded derivation; independent mathematical and source review pending.
- source refs:
  - source:essential-change:complex-logarithm

## Grammar

- pronunciation: Complex logarithm and its cut
- expression latex: z=r\exp(i\theta),\quad u=\ln r,\quad v=\operatorname{Arg}(z)+2\pi k,\quad \exp(u+iv)=z.
- formation rule: A complex logarithm of a nonzero input z is any complex value whose exponential is z. If z has positive modulus r and principal argument in (−π,π], all its logarithms are ln r plus i times that argument plus an integer number of full turns. The real log coordinate therefore measures log-radius, and the imaginary coordinate measures an angle representative. A single-valued continuous logarithm branch can be chosen on suitable specified open domains; the principal holomorphic branch excludes zero and the negative real axis. Assigning the principal boundary value on that axis does not extend the holomorphic branch there. A winding lift follows path history and is not a single-valued function on the whole punctured plane.
- precedence: Read function application and powers before products and sums; keep each declared domain and strict inequality.
- symbols:
  - Item:
    - token: z
    - role: Nonzero complex input, represented by its real and imaginary coordinates
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: r
    - role: Positive input modulus
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: θ
    - role: Unwrapped input angle in radians
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: u
    - role: Real log coordinate, the natural logarithm of the radius
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: v
    - role: Selected imaginary log coordinate in radians
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: k
    - role: Integer sheet offset
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: i
    - role: Imaginary unit, whose square is minus one
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: Arg
    - role: Principal argument with values in (−π,π]
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: π
    - role: Circle constant pi
    - type: Locally declared mathematical quantity, function or constant
- ast:
  - id: ast:complex-logarithm:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:radius
      - kind: variable
      - type: Declared bounded input
      - symbol: r
      - scope ref: scope:complex-logarithm
    - Item:
      - id: n:angle
      - kind: variable
      - type: Declared bounded input
      - symbol: θ
      - scope ref: scope:complex-logarithm
    - Item:
      - id: n:sheet
      - kind: variable
      - type: Declared bounded input
      - symbol: k
      - scope ref: scope:complex-logarithm
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded mathematical model
      - ref: z=r\exp(i\theta),\quad u=\ln r,\quad v=\operatorname{Arg}(z)+2\pi k,\quad \exp(u+iv)=z.
    - Item:
      - id: n:bound-0
      - kind: apply
      - type: Partially specified bounded model
      - function: n:rule
      - argument: n:radius
    - Item:
      - id: n:bound-1
      - kind: apply
      - type: Partially specified bounded model
      - function: n:bound-0
      - argument: n:angle
    - Item:
      - id: n:output
      - kind: apply
      - type: Primary scalar result under the declared model
      - function: n:bound-1
      - argument: n:sheet
  - scopes:
    - Item:
      - id: scope:complex-logarithm
      - kind: modelExpression
      - free variables:
        - r
        - θ
        - k
      - external parameters:
        - Declared analytic family and any categorical choice
      - domain condition: The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2. The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
- parse errors:
  - Item:
    - input: Use an undeclared domain or identify a finite check with a full theorem
    - status: model mismatch
    - reason: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
- ast coverage: Curried typed application outline: each declared parameter is applied once, with the primary scalar result at the final application. The formal expression and stated analytic conditions specify the bounded model.
- output symbol bindings:
  - z: zReal
  - r: radius
  - θ: angle
  - u: realPart
  - v: output
  - k: sheet

## Properties

- Item:
  - claim: A complex logarithm of a nonzero input z is any complex value whose exponential is z. If z has positive modulus r and principal argument in (−π,π], all its logarithms are ln r plus i times that argument plus an integer number of full turns. The real log coordinate therefore measures log-radius, and the imaginary coordinate measures an angle representative. A single-valued continuous logarithm branch can be chosen on suitable specified open domains; the principal holomorphic branch excludes zero and the negative real axis. Assigning the principal boundary value on that axis does not extend the holomorphic branch there. A winding lift follows path history and is not a single-valued function on the whole punctured plane.
  - conditions: The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2. The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
  - derivation: For w=u+iv, the complex exponential has modulus exp(u) and angle v modulo a full turn. Requiring exp(w)=z gives u=ln r and v equal to any argument of z. Every such argument is the selected principal argument plus 2πk. A continuous full turn changes a lifted argument by 2π while returning z to the same input, which rules out a continuous single-valued logarithm on the whole punctured plane.
  - status: original bounded mathematical derivation; independent review pending
  - example ref: math:example:complex-logarithm:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independently check historical development and original exact-edition coverage before adding such claims.
- reader text: History has not been researched for this offline draft. The scenarios and examples are original.

## Connections

- Item:
  - target: math:concept:complex-number
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: Positive real logarithms determine the radial coordinate, while complex multiplication explains angle addition.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []
- Item:
  - target: math:concept:real-logarithm
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: Positive real logarithms determine the radial coordinate, while complex multiplication explains angle addition.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []
- Item:
  - target: math:concept:complex-multiplication
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: Positive real logarithms determine the radial coordinate, while complex multiplication explains angle addition.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []

## Examples

- Item:
  - id: math:example:complex-logarithm:case-1
  - title: Start on the positive real ray
  - role: applied_model
  - question: What happens to a logarithm when a signal turns past the cut?
  - setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.
  - assumptions:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
  - inputs:
    - radius: 1
    - angle: 0
    - sheet: 0
  - steps:
    - Item:
      - index: 1
      - expression: z=1\exp(0i)=1
      - reason: Choose a unit signal on the positive real axis.
    - Item:
      - index: 2
      - expression: u=\ln1=0,\quad v=0+2\pi\cdot0=0
      - reason: Apply the selected sheet-zero logarithm.
  - result:
    - approximate: 0.0
  - interpretation: The selected logarithm is zero. Exponentiating it returns the same unit input.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 0.0
  - limits: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - preset:
    - radius: 1
    - angle: 0
    - sheet: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
- Item:
  - id: math:example:complex-logarithm:case-2
  - title: Choose a lower sheet for a quarter turn
  - role: applied_model
  - question: What happens to a logarithm when a signal turns past the cut?
  - setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.
  - assumptions:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
  - inputs:
    - radius: 2
    - angle: 1.5707963267948966
    - sheet: -1
  - steps:
    - Item:
      - index: 1
      - expression: z=2i,\quad u=\ln2
      - reason: The radius fixes the real log coordinate independently of the sheet.
    - Item:
      - index: 2
      - expression: v=\frac\pi2-2\pi=-\frac{3\pi}2
      - reason: One negative sheet subtracts a full imaginary turn.
  - result:
    - approximate: -4.71238898038469
  - interpretation: The selected value is ln(2)−3πi/2. It has the same exponential as every other logarithm of 2i.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: -4.71238898038469
  - limits: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - preset:
    - radius: 2
    - angle: 1.5707963267948966
    - sheet: -1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
- Item:
  - id: math:example:complex-logarithm:case-3
  - title: Read the assigned cut boundary value
  - role: applied_model
  - question: What happens to a logarithm when a signal turns past the cut?
  - setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.
  - assumptions:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
  - inputs:
    - radius: 1
    - angle: 3.141592653589793
    - sheet: 0
  - steps:
    - Item:
      - index: 1
      - expression: z=-1,\quad \operatorname{Arg}(z)=\pi
      - reason: The declared principal convention includes plus pi.
    - Item:
      - index: 2
      - expression: u=0,\quad v=\pi
      - reason: This is a principal boundary value on the excluded holomorphic cut.
  - result:
    - approximate: 3.141592653589793
  - interpretation: The displayed boundary value is iπ. This does not make the principal logarithm holomorphic or continuous on the cut.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 3.141592653589793
  - limits: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - preset:
    - radius: 1
    - angle: 3.141592653589793
    - sheet: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
- Item:
  - id: math:example:complex-logarithm:case-4
  - title: Pass just below the cut
  - role: applied_model
  - question: What happens to a logarithm when a signal turns past the cut?
  - setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.
  - assumptions:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
  - inputs:
    - radius: 1
    - angle: 3.151592653589793
    - sheet: 0
  - steps:
    - Item:
      - index: 1
      - expression: \theta=\pi+0.01,\quad \operatorname{Arg}(z)=-\pi+0.01
      - reason: A continuous input turn crosses the chosen principal cut.
    - Item:
      - index: 2
      - expression: v=-\pi+0.01\approx-3.131592653589793
      - reason: The selected sheet resets; no curve should join the two limiting values.
  - result:
    - approximate: -3.1315926535897938
  - interpretation: The original signal stays close to minus one while the selected imaginary log coordinate jumps by nearly a full turn.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: -3.1315926535897938
  - limits: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - preset:
    - radius: 1
    - angle: 3.151592653589793
    - sheet: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
- Item:
  - id: math:example:complex-logarithm:case-5
  - title: Return to the same input after a full turn
  - role: applied_model
  - question: What happens to a logarithm when a signal turns past the cut?
  - setting: A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.
  - assumptions:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.
  - inputs:
    - radius: 1
    - angle: 6.283185307179586
    - sheet: 0
  - steps:
    - Item:
      - index: 1
      - expression: z=\exp(2\pi i)=1,\quad \operatorname{Arg}(z)=0
      - reason: The input point returns to one and its principal representative returns to zero.
    - Item:
      - index: 2
      - expression: v=0,\quad \theta+2\pi k=2\pi
      - reason: The selected function value and continuous history lift are different readings.
  - result:
    - approximate: 0.0
  - interpretation: The same input and sheet give the same selected logarithm as the first example. The history lift has gained a full turn, showing why it is not a single-valued function of z.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 0.0
  - limits: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - preset:
    - radius: 1
    - angle: 6.283185307179586
    - sheet: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The live modulus lies from 0.25 to 3, the unwrapped angle from −2π to 2π radians, and the sheet is an integer from −2 to 2.
    - The input is nonzero. The boundary principal-value convention is (−π,π]; the holomorphic branch excludes the negative real axis and zero.

## Interactive

- component id: component:complex-logarithm
- renderer id: complex-logarithm-visual-model
- renderer version: 1
- model id: complex-logarithm-visual-model
- model revision: 1
- expression id: ast:complex-logarithm:expression
- interaction status: implemented
- description: A complex logarithm of a nonzero input z is any complex value whose exponential is z. If z has positive modulus r and principal argument in (−π,π], all its logarithms are ln r plus i times that argument plus an integer number of full turns. The real log coordinate therefore measures log-radius, and the imaginary coordinate measures an angle representative. A single-valued continuous logarithm branch can be chosen on suitable specified domains; the principal holomorphic branch excludes zero and the negative real axis. Assigning the principal boundary value on that axis does not extend the holomorphic branch there. A winding lift follows path history and is not a single-valued function on the whole punctured plane.
- controls:
  - Item:
    - id: radius
    - type: number
    - default: 2
    - min: 0.25
    - max: 3
    - step: 0.01
  - Item:
    - id: angle
    - type: number
    - default: 3.8
    - min: -6.283185307179586
    - max: 6.283185307179586
    - step: 0.01
  - Item:
    - id: sheet
    - type: number
    - default: 0
    - min: -2
    - max: 2
    - step: 1
- expected cases:
  - Item:
    - input:
      - radius: 2
      - angle: 3.8
      - sheet: 0
    - status: valid
    - output: -2.483185307179587
  - Item:
    - input:
      - radius: 1
      - angle: 0
      - sheet: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - radius: 2
      - angle: 1.5707963267948966
      - sheet: -1
    - status: valid
    - output: -4.71238898038469
  - Item:
    - input:
      - radius: 1
      - angle: 3.141592653589793
      - sheet: 0
    - status: valid
    - output: 3.141592653589793
  - Item:
    - input:
      - radius: 1
      - angle: 3.151592653589793
      - sheet: 0
    - status: valid
    - output: -3.1315926535897938
  - Item:
    - input:
      - radius: 1
      - angle: 6.283185307179586
      - sheet: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - radius: 0.25
      - angle: -6.283185307179586
      - sheet: -2
    - status: valid
    - output: -12.566370614359172
  - Item:
    - input:
      - radius: 3
      - angle: 6.283185307179586
      - sheet: 2
    - status: valid
    - output: 12.566370614359172
  - Item:
    - input:
      - radius: 1
      - angle: -3.141592653589793
      - sheet: 1
    - status: valid
    - output: 9.42477796076938
  - Item:
    - input:
      - radius: 2
      - angle: -3.141582653589793
      - sheet: 0
    - status: valid
    - output: -3.141582653589793
  - Item:
    - input:
      - radius: 2
      - angle: 3.141582653589793
      - sheet: 0
    - status: valid
    - output: 3.141582653589793
  - Item:
    - input:
      - radius: 0
      - angle: 0
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 1
      - angle: 0
      - sheet: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 1
      - angle: 7
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 1
      - angle: 0
      - sheet: 3
    - status: invalid_parameters
  - Item:
    - input:
      - radius: true
      - angle: 3.8
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 3.8
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: null
      - angle: 3.8
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: true
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 2
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: null
      - sheet: 0
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 3.8
      - sheet: true
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 3.8
      - sheet: 2
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 3.8
      - sheet: null
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 0.125
      - angle: 3.8
      - sheet: 0
    - status: invalid_parameters
- compute: z=r\exp(i\theta),\quad u=\ln r,\quad v=\operatorname{Arg}(z)+2\pi k,\quad \exp(u+iv)=z.
- numeric tolerance: 5e-12
- invariants:
  - Story, formula, readout and measured views evaluate the same shared input state.
  - All coordinate scales stay fixed across current and pinned cases.
  - For w=u+iv, the complex exponential has modulus exp(u) and angle v modulo a full turn. Requiring exp(w)=z gives u=ln r and v equal to any argument of z. Every such argument is the selected principal argument plus 2πk. A continuous full turn changes a lifted argument by 2π while returning z to the same input, which rules out a continuous single-valued logarithm on the whole punctured plane.
- limits:
  - This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
- fallback: Pause to read stable values. The staged calculation, five worked examples, Graph and data table provide complementary text and numeric routes.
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
  - prompt: What happens to a logarithm when a signal turns past the cut?
  - answer: A complex logarithm of a nonzero input z is any complex value whose exponential is z. If z has positive modulus r and principal argument in (−π,π], all its logarithms are ln r plus i times that argument plus an integer number of full turns. The real log coordinate therefore measures log-radius, and the imaginary coordinate measures an angle representative. A single-valued continuous logarithm branch can be chosen on suitable specified domains; the principal holomorphic branch excludes zero and the negative real axis. Assigning the principal boundary value on that axis does not extend the holomorphic branch there. A winding lift follows path history and is not a single-valued function on the whole punctured plane.
- Item:
  - prompt: What does each visual measure?
  - answer: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.

## Representations

- Item:
  - kind: geometry
  - description: Two fixed coordinate planes locate the complex input and selected logarithm with separately labeled scales.
- Item:
  - kind: graph
  - description: Imaginary log coordinate versus unwrapped angle, with separate cut segments and a distinct continuous history lift.
- Item:
  - kind: substitution
  - description: For w=u+iv, the complex exponential has modulus exp(u) and angle v modulo a full turn. Requiring exp(w)=z gives u=ln r and v equal to any argument of z. Every such argument is the selected principal argument plus 2πk. A continuous full turn changes a lifted argument by 2π while returning z to the same input, which rules out a continuous single-valued logarithm on the whole punctured plane.

## Applications

- Item:
  - context: Start on the positive real ray
  - mapping: The selected logarithm is zero. Exponentiating it returns the same unit input.
  - limitations: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - evidence kind: constructed_example
  - example ref: math:example:complex-logarithm:case-1
- Item:
  - context: Choose a lower sheet for a quarter turn
  - mapping: The selected value is ln(2)−3πi/2. It has the same exponential as every other logarithm of 2i.
  - limitations: This bounded specimen uses r from 0.25 to 3, an unwrapped angle θ from −2π to 2π, and integer sheet k from −2 to 2. Arg uses (−π,π], so a principal value is assigned on the negative real axis, but the holomorphic principal branch excludes that axis and zero. A continuous winding lift follows the angle history and is not a single-valued logarithm on the punctured plane. Plane scales are fixed and separately labeled.
  - evidence kind: constructed_example
  - example ref: math:example:complex-logarithm:case-2

## Source Refs

- source:essential-change:complex-logarithm

## Review Gaps

- Independent mathematical and teaching review is pending.
- External sources, historical development and exact-edition book coverage have not been verified.
- The live bounded family illustrates rather than exhausts the general concept.
- Desktop and phone visual review remains pending; this work used offline programmatic checks only.

## Change Log

- Local expansion: original connected story, five distinct worked cases and quantitative measured views.

## Referenced source registry

- Source ID: source:essential-change:complex-logarithm. [Original offline derivation: Complex logarithm and its cut](). Locator: content/cards/complex-logarithm.json; tools/essential_change_reference.py. Verification: unverified-offline. Rights: Original scenarios, calculations and code-native quantitative diagrams; no book exercise, illustration or chapter text reproduced.
