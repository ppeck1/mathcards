---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:measurement-error", "id": "math:concept:measurement-error", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:measurement-error", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e7af4564fb0a33ea1cf61c148fdeca571c6b92e2106b81bdaa639b0083b460c0"}, "purpose": "A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e7af4564fb0a33ea1cf61c148fdeca571c6b92e2106b81bdaa639b0083b460c0", "status": "draft", "title": "Measurement error: signed difference and separation", "topics": ["mathematics", "measurement", "mathematical-modeling", "measurement error"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Measurement error: signed difference and separation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:measurement-error; revision 0.1.0-draft. Setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation. Expression: $e=y-r,\qquad |e|=|y-r|,\qquad e_c=100e,\qquad e_r=\frac{e}{r}\quad(r\ne0)$. Conditions required for a defined value (a case may test their violation): The reference and reported reading are lengths on the same fixed 0–5 m ruler. The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable. Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative. Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity. Scope: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.

## Schema Version

0.1.0

## Id

math:concept:measurement-error

## Slug

measurement-error

## Type

concept

## Title

Measurement error: signed difference and separation

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-13T00:00:00Z

## Review

- mathematics: Original derivations with independent rational fixtures; independent human review pending.
- history: No sources browsed and no historical priority claims made.
- interaction: Quantitative physical model; browser and device review pending.

## Source Policy

Original offline authoring. Finite numerical checks are not external source verification or proof of general theories.

## Aliases

- measurement error

## Branches

- measurement
- mathematical-modeling

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.

## Meaning

A signed measurement error is a reported reading minus a reference value for the same quantity. Here the reference is stipulated exactly in a constructed calibration exercise. The sign distinguishes over-reading from under-reading; absolute error is the nonnegative separation. Signed relative error divides by a nonzero reference. None of these values is a measurement uncertainty or a confidence interval, and real experiments generally do not provide an exactly known true value.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:integer
  - math:concept:absolute-value
  - math:concept:dimensional-analysis
- depth:
  []

## Definition

- setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.
- formal latex: e=y-r,\qquad |e|=|y-r|,\qquad e_c=100e,\qquad e_r=\frac{e}{r}\quad(r\ne0)
- signature:
  - r: Stipulated reference length in metres
  - y: Reported length reading in metres
  - e: Signed calibration error in metres
  - |e|: Magnitude of calibration discrepancy in metres
  - e c: Same signed discrepancy in centimetres
  - e r: Signed relative discrepancy for a nonzero reference
- conditions:
  - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
  - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
  - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
  - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- domain notes: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
- proof status: Original bounded derivation; independent human and external source review pending.
- source refs:
  - source:measurement-models:measurement-error

## Grammar

- pronunciation: Measurement error: signed difference and separation
- expression latex: e=y-r,\qquad |e|=|y-r|,\qquad e_c=100e,\qquad e_r=\frac{e}{r}\quad(r\ne0)
- formation rule: A signed measurement error is a reported reading minus a reference value for the same quantity. Here the reference is stipulated exactly in a constructed calibration exercise. The sign distinguishes over-reading from under-reading; absolute error is the nonnegative separation. Signed relative error divides by a nonzero reference. None of these values is a measurement uncertainty or a confidence interval, and real experiments generally do not provide an exactly known true value.
- precedence: Retain declared units, grouping, reference roles and interval conditions.
- symbols:
  - Item:
    - token: r
    - role: Stipulated reference length in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: y
    - role: Reported length reading in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: e
    - role: Signed calibration error in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: |e|
    - role: Magnitude of calibration discrepancy in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: e_c
    - role: Same signed discrepancy in centimetres
    - type: Declared input or actual computed quantity
  - Item:
    - token: e_r
    - role: Signed relative discrepancy for a nonzero reference
    - type: Declared input or actual computed quantity
- ast:
  - id: ast:measurement-error:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:reference
      - kind: variable
      - type: Declared physical input in m
      - symbol: r
      - scope ref: scope:measurement-error
    - Item:
      - id: n:reading
      - kind: variable
      - type: Declared physical input in m
      - symbol: y
      - scope ref: scope:measurement-error
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Bounded physical relation
      - ref: e=y-r,\qquad |e|=|y-r|,\qquad e_c=100e,\qquad e_r=\frac{e}{r}\quad(r\ne0)
    - Item:
      - id: n:partial-0
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:rule
      - argument: n:reference
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:partial-0
      - argument: n:reading
  - scopes:
    - Item:
      - id: scope:measurement-error
      - kind: modelExpression
      - free variables:
        - r
        - y
      - external parameters:
        - Fixed units and explicitly stated physical setting
      - domain condition: The reference and reported reading are lengths on the same fixed 0–5 m ruler. The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable. Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative. Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- parse errors:
  - Item:
    - input: Mix input units or infer a probability from deterministic bounds
    - status: model mismatch
    - reason: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
- ast coverage: Typed unary-curried application outline; the formal relation and explicit conditions specify this bounded model.
- output symbol bindings:
  - r: reference
  - y: reading
  - e: output
  - |e|: absoluteError
  - e c: errorCm
  - e r: relativeError

## Properties

- Item:
  - claim: Error changes sign under exchange of reading and reference.
  - conditions: The reference and reported reading are lengths on the same fixed 0–5 m ruler. The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable. Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative. Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - derivation: y-r=-(r-y)
  - status: original bounded derivation; independent review pending
  - example ref: math:example:measurement-error:case-1
- Item:
  - claim: A signed discrepancy and a distance have different roles.
  - conditions: The reference and reported reading are lengths on the same fixed 0–5 m ruler. The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable. Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative. Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - derivation: |y-r|\ge0,\qquad y-r<0\text{ when }y<r
  - status: original bounded derivation; independent review pending
  - example ref: math:example:measurement-error:case-2
- Item:
  - claim: Signed relative error requires a nonzero denominator.
  - conditions: The reference and reported reading are lengths on the same fixed 0–5 m ruler. The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable. Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative. Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - derivation: e_r=\frac{y-r}{r}\quad(r\ne0)
  - status: original bounded derivation; independent review pending
  - example ref: math:example:measurement-error:case-3

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify mathematical source material and exact-edition book mapping before adding attribution.
- reader text: No historical priority or source-page assertions are made in this offline draft.

## Connections

- Item:
  - target: math:concept:dimensional-analysis
  - type: uses
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: Metres and centimetres represent the same physical length difference.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []
- Item:
  - target: math:concept:euclidean-distance
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: The magnitude of a difference on the ruler is a distance; its sign retains additional reference direction.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []
- Item:
  - target: math:concept:uncertainty-propagation
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: A signed discrepancy against a stipulated reference and a possible-value bound answer different questions and are not equivalent.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []

## Examples

- Item:
  - id: math:example:measurement-error:case-1
  - title: A reading above the calibration mark
  - role: original_worked_derivation
  - question: A reading above the calibration mark
  - setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.
  - assumptions:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - inputs:
    - reference: 2
    - reading: 2.2
  - steps:
    - Item:
      - index: 1
      - expression: e = 2.2 − 2 = 0.2 m
      - reason: Subtract the reference from the reading.
    - Item:
      - index: 2
      - expression: |e| = 0.2 m; e_c = 20 cm; e_r = 0.2 / 2 = 0.1
      - reason: Keep magnitude, converted reading and relative value distinct.
  - result:
    - approximate: 0.2
  - interpretation: The positive error means an over-reading of 20 cm, or 10 percent of the stipulated reference.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 0.2
  - limits: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - preset:
    - reference: 2
    - reading: 2.2
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- Item:
  - id: math:example:measurement-error:case-2
  - title: A shorter reported rail
  - role: original_worked_derivation
  - question: A shorter reported rail
  - setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.
  - assumptions:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - inputs:
    - reference: 2
    - reading: 1.85
  - steps:
    - Item:
      - index: 1
      - expression: e = 1.85 − 2 = −0.15 m
      - reason: The reading lies left of the reference on the common ruler.
    - Item:
      - index: 2
      - expression: |e| = 0.15 m; e_r = −0.15 / 2 = −0.075
      - reason: Taking a magnitude removes the direction; the signed relative value keeps it.
  - result:
    - approximate: -0.15
  - interpretation: The error is negative, while the physical separation is positive 15 cm.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: -0.15
  - limits: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - preset:
    - reference: 2
    - reading: 1.85
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- Item:
  - id: math:example:measurement-error:case-3
  - title: Agreement at the same marker
  - role: original_worked_derivation
  - question: Agreement at the same marker
  - setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.
  - assumptions:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - inputs:
    - reference: 2.4
    - reading: 2.4
  - steps:
    - Item:
      - index: 1
      - expression: e = 2.4 − 2.4 = 0 m
      - reason: The two values coincide.
    - Item:
      - index: 2
      - expression: |e| = 0 m; e_r = 0 / 2.4 = 0
      - reason: All discrepancy measures vanish for this stipulated comparison.
  - result:
    - approximate: 0.0
  - interpretation: Agreement here does not establish the precision of a real measuring instrument.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 0.0
  - limits: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - preset:
    - reference: 2.4
    - reading: 2.4
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- Item:
  - id: math:example:measurement-error:case-4
  - title: A zero reference is not a relative denominator
  - role: original_worked_derivation
  - question: A zero reference is not a relative denominator
  - setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.
  - assumptions:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - inputs:
    - reference: 0
    - reading: 0.4
  - steps:
    - Item:
      - index: 1
      - expression: e = 0.4 − 0 = 0.4 m; |e| = 0.4 m
      - reason: The signed and absolute discrepancies still exist.
    - Item:
      - index: 2
      - expression: e_r is undefined because r = 0
      - reason: Do not divide by zero or display an infinite percentage.
  - result:
    - approximate: 0.4
  - interpretation: The primary physical error is 40 cm; its relative secondary reading is unavailable.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 0.4
  - limits: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - preset:
    - reference: 0
    - reading: 0.4
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- Item:
  - id: math:example:measurement-error:case-5
  - title: The maximum under-reading in the display
  - role: original_worked_derivation
  - question: The maximum under-reading in the display
  - setting: A workshop calibration exercise stipulates a reference rail length and compares a second reported reading on one fixed metre ruler. Follow the directed error from the cyan reference marker to the gold reading, then read its nonnegative magnitude and its centimetre representation.
  - assumptions:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
  - inputs:
    - reference: 5
    - reading: 0
  - steps:
    - Item:
      - index: 1
      - expression: e = 0 − 5 = −5 m
      - reason: This uses opposite endpoints of the fixed ruler.
    - Item:
      - index: 2
      - expression: |e| = 5 m; e_r = −5 / 5 = −1
      - reason: The magnitude reaches five metres and the signed relative error is minus one.
  - result:
    - approximate: -5.0
  - interpretation: A zero reported length can differ from a stipulated five-metre reference by the full displayed distance.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: -5.0
  - limits: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - preset:
    - reference: 5
    - reading: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
    - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
    - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
    - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.

## Interactive

- component id: component:measurement-error
- renderer id: measurement-error-visual-model
- renderer version: 1
- model id: measurement-error-visual-model
- model revision: 1
- expression id: ast:measurement-error:expression
- interaction status: implemented
- description: A signed measurement error is a reported reading minus a reference value for the same quantity. Here the reference is stipulated exactly in a constructed calibration exercise. The sign distinguishes over-reading from under-reading; absolute error is the nonnegative separation. Signed relative error divides by a nonzero reference. None of these values is a measurement uncertainty or a confidence interval, and real experiments generally do not provide an exactly known true value.
- controls:
  - Item:
    - id: reference
    - type: number
    - default: 2
    - min: 0
    - max: 5
    - step: 0.01
  - Item:
    - id: reading
    - type: number
    - default: 2.2
    - min: 0
    - max: 5
    - step: 0.01
- expected cases:
  - Item:
    - input:
      - reference: 0
      - reading: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - reference: 0
      - reading: 0.25
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - reference: 0
      - reading: 2.2
    - status: valid
    - output: 2.2
  - Item:
    - input:
      - reference: 0
      - reading: 5
    - status: valid
    - output: 5.0
  - Item:
    - input:
      - reference: 2
      - reading: 0
    - status: valid
    - output: -2.0
  - Item:
    - input:
      - reference: 2
      - reading: 0.25
    - status: valid
    - output: -1.75
  - Item:
    - input:
      - reference: 2
      - reading: 2.2
    - status: valid
    - output: 0.2
  - Item:
    - input:
      - reference: 2
      - reading: 5
    - status: valid
    - output: 3.0
  - Item:
    - input:
      - reference: 5
      - reading: 0
    - status: valid
    - output: -5.0
  - Item:
    - input:
      - reference: 5
      - reading: 0.25
    - status: valid
    - output: -4.75
  - Item:
    - input:
      - reference: 5
      - reading: 2.2
    - status: valid
    - output: -2.8
  - Item:
    - input:
      - reference: 5
      - reading: 5
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - reference: 1e-320
      - reading: 5
    - status: valid
    - output: 5.0
  - Item:
    - input:
      - reference: 2
      - reading: 2.2
    - status: valid
    - output: 0.2
  - Item:
    - input:
      - reference: 2
      - reading: 1.85
    - status: valid
    - output: -0.15
  - Item:
    - input:
      - reference: 2.4
      - reading: 2.4
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - reference: 0
      - reading: 0.4
    - status: valid
    - output: 0.4
  - Item:
    - input:
      - reference: 5
      - reading: 0
    - status: valid
    - output: -5.0
  - Item:
    - input:
      - reference: -1
      - reading: 2.2
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 6
      - reading: 2.2
    - status: invalid_parameters
  - Item:
    - input:
      - reference: true
      - reading: 2.2
    - status: invalid_parameters
  - Item:
    - input:
      - reference: null
      - reading: 2.2
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 2
      - reading: 2.2
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 2
      - reading: -1
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 2
      - reading: 6
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 2
      - reading: true
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 2
      - reading: null
    - status: invalid_parameters
  - Item:
    - input:
      - reference: 2
      - reading: 2
    - status: invalid_parameters
  - Item:
    - input:
      - reference: not-a-length
      - reading: 2.2
    - status: invalid_parameters
- compute: e=y-r,\qquad |e|=|y-r|,\qquad e_c=100e,\qquad e_r=\frac{e}{r}\quad(r\ne0)
- numeric tolerance: 2e-11
- invariants:
  - The reference and reported reading are lengths on the same fixed 0–5 m ruler.
  - The reference is stipulated exactly for the exercise; no claim is made that a real unknown true length is directly observable.
  - Signed error is reported reading minus reference. Absolute error is its magnitude and cannot be negative.
  - Signed relative error is undefined at reference zero. The primary signed error still exists there. An unrepresentable relative secondary reading is unavailable, never Infinity.
- limits:
  - This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
- fallback: Pause to read the quantities. Worked steps, the graph, model-data table and searchable definitions provide text and numeric alternatives.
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
- mode: quantitative

## Prompts

- Item:
  - answer: The signed discrepancy in metres: reported reading minus stipulated reference.
  - prompt: What does the primary number measure?
- Item:
  - answer: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - prompt: What does this demonstration leave open?

## Representations

- Item:
  - kind: geometry
  - description: Actual physical lengths or areas on fixed scales, with related quantities connected to the story.
- Item:
  - kind: graph
  - description: The primary output against the declared input axis with fixed physical units and optional pinned comparison.
- Item:
  - kind: substitution
  - description: A signed measurement error is a reported reading minus a reference value for the same quantity. Here the reference is stipulated exactly in a constructed calibration exercise. The sign distinguishes over-reading from under-reading; absolute error is the nonnegative separation. Signed relative error divides by a nonzero reference. None of these values is a measurement uncertainty or a confidence interval, and real experiments generally do not provide an exactly known true value.

## Applications

- Item:
  - context: A reading above the calibration mark
  - mapping: The positive error means an over-reading of 20 cm, or 10 percent of the stipulated reference.
  - limitations: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - evidence kind: constructed_example
  - example ref: math:example:measurement-error:case-1
- Item:
  - context: A shorter reported rail
  - mapping: The error is negative, while the physical separation is positive 15 cm.
  - limitations: This is a comparison against a stipulated reference, not an inference of true value, an uncertainty budget, a probability distribution, a confidence interval or a bias estimate from repeated observations. The centimetre representation is the same physical error under another unit.
  - evidence kind: constructed_example
  - example ref: math:example:measurement-error:case-2

## Source Refs

- source:measurement-models:measurement-error

## Review Gaps

- Independent human mathematical and teaching review.
- External primary-source and exact-edition verification.
- Browser, phone and assistive-technology qualification.

## Change Log

- 0.34.0 measurement family: original bounded physical scenario, connected calculation, exact reference cases and scoped glossary.

## Glossary

- Item:
  - id: measurement-models-measurement-error-reference
  - title: Stipulated reference length
  - definition: A length assigned exactly for a constructed comparison, so a signed error can be computed. This is an exercise premise, not a claim that real measurements reveal an exactly known true value.
  - example: The exercise stipulates a 2 m reference and then compares a 2.2 m reading.
  - symbols:
    []
- Item:
  - id: measurement-models-measurement-error-signed-error
  - title: Signed calibration discrepancy
  - definition: The reported length minus the stipulated reference length. Positive and negative values distinguish the direction of the discrepancy.
  - example: A 1.85 m reading against a 2 m reference gives −0.15 m.
  - symbols:
    []
- Item:
  - id: measurement-models-measurement-error-magnitude
  - title: Calibration discrepancy magnitude
  - definition: The absolute value of a signed error: a nonnegative separation between reading and reference on the same physical scale.
  - example: A signed error of −0.15 m has magnitude 0.15 m.
  - symbols:
    []
- Item:
  - id: measurement-models-measurement-error-relative
  - title: Signed relative calibration discrepancy
  - definition: The signed error divided by a nonzero reference. Its sign retains direction, and it is dimensionless. It is undefined for a zero reference.
  - example: Against a 2 m reference, an error of 0.2 m has signed relative value 0.1.
  - symbols:
    []

## Referenced source registry

- Source ID: source:measurement-models:measurement-error. [Original offline lesson: Measurement error: signed difference and separation](). Locator: content/cards/measurement-error.json; src/measurement-models.js; tools/measurement_models_reference.py. Verification: unverified-offline; author derivations and independent rational cases, not independent source or human verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external exercise, text or image reproduced.
