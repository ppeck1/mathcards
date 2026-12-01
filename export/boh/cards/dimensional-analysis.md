---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:dimensional-analysis", "id": "math:concept:dimensional-analysis", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:dimensional-analysis", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "57652e4914d5088ef7237b4b24dad0aaede4b397e6877c98af66aaceb35472df"}, "purpose": "A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "57652e4914d5088ef7237b4b24dad0aaede4b397e6877c98af66aaceb35472df", "status": "draft", "title": "Dimensional analysis: the same square in new units", "topics": ["mathematics", "measurement", "geometry", "mathematical-modeling", "dimensional analysis"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Dimensional analysis: the same square in new units

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:dimensional-analysis; revision 0.1.0-draft. Setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels. Expression: $\ell_m=\frac{\ell_c}{100},\qquad A_c=\ell_c^2,\qquad A_m=\ell_m^2=\frac{A_c}{10000}$. Conditions required for a defined value (a case may test their violation): The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel. One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale. Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor. A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback. Scope: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.

## Schema Version

0.1.0

## Id

math:concept:dimensional-analysis

## Slug

dimensional-analysis

## Type

concept

## Title

Dimensional analysis: the same square in new units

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

- dimensional analysis

## Branches

- measurement
- geometry
- mathematical-modeling

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.

## Meaning

Dimensional analysis tracks the kinds of quantities in an expression, such as length and area, while units specify a numerical scale for each kind. In this square-panel example, centimetres and metres describe the same length, and square centimetres and square metres describe the same area. Converting each length factor by 100 converts the numerical area by 10000. Matching dimensions is necessary for a physical equation but does not prove the equation is a valid physical law.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:ratio-scale
  - math:concept:exponentiation
  - math:concept:constant
- depth:
  []

## Definition

- setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.
- formal latex: \ell_m=\frac{\ell_c}{100},\qquad A_c=\ell_c^2,\qquad A_m=\ell_m^2=\frac{A_c}{10000}
- signature:
  - ℓc: Panel side reading in centimetres
  - ℓₘ: Same panel side reading in metres
  - A c: Panel area reading in square centimetres
  - A m: Same panel area reading in square metres
- conditions:
  - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
  - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
  - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
  - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- domain notes: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
- proof status: Original bounded derivation; independent human and external source review pending.
- source refs:
  - source:measurement-models:dimensional-analysis

## Grammar

- pronunciation: Dimensional analysis: the same square in new units
- expression latex: \ell_m=\frac{\ell_c}{100},\qquad A_c=\ell_c^2,\qquad A_m=\ell_m^2=\frac{A_c}{10000}
- formation rule: Dimensional analysis tracks the kinds of quantities in an expression, such as length and area, while units specify a numerical scale for each kind. In this square-panel example, centimetres and metres describe the same length, and square centimetres and square metres describe the same area. Converting each length factor by 100 converts the numerical area by 10000. Matching dimensions is necessary for a physical equation but does not prove the equation is a valid physical law.
- precedence: Retain declared units, grouping, reference roles and interval conditions.
- symbols:
  - Item:
    - token: ℓc
    - role: Panel side reading in centimetres
    - type: Declared input or actual computed quantity
  - Item:
    - token: ℓₘ
    - role: Same panel side reading in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: A_c
    - role: Panel area reading in square centimetres
    - type: Declared input or actual computed quantity
  - Item:
    - token: A_m
    - role: Same panel area reading in square metres
    - type: Declared input or actual computed quantity
- ast:
  - id: ast:dimensional-analysis:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:sideCm
      - kind: variable
      - type: Declared physical input in cm
      - symbol: ℓc
      - scope ref: scope:dimensional-analysis
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Bounded physical relation
      - ref: \ell_m=\frac{\ell_c}{100},\qquad A_c=\ell_c^2,\qquad A_m=\ell_m^2=\frac{A_c}{10000}
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:rule
      - argument: n:sideCm
  - scopes:
    - Item:
      - id: scope:dimensional-analysis
      - kind: modelExpression
      - free variables:
        - ℓc
      - external parameters:
        - Fixed units and explicitly stated physical setting
      - domain condition: The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel. One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale. Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor. A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- parse errors:
  - Item:
    - input: Mix input units or infer a probability from deterministic bounds
    - status: model mismatch
    - reason: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
- ast coverage: Typed unary-curried application outline; the formal relation and explicit conditions specify this bounded model.
- output symbol bindings:
  - ℓc: sideCm
  - ℓₘ: sideM
  - A c: areaCm2
  - A m: output

## Properties

- Item:
  - claim: Each length factor converts, so area scales by the square of the conversion factor.
  - conditions: The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel. One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale. Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor. A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - derivation: A_m=\left(\frac{\ell_c}{100}\right)^2=\frac{\ell_c^2}{10000}=\frac{A_c}{10000}
  - status: original bounded derivation; independent review pending
  - example ref: math:example:dimensional-analysis:case-1
- Item:
  - claim: Dividing an area reading by 100 is a wrong centimetre-squared to metre-squared conversion.
  - conditions: The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel. One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale. Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor. A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - derivation: \ell_c=150,\quad A_c=22500,\quad A_m=2.25\ne225
  - status: original bounded derivation; independent review pending
  - example ref: math:example:dimensional-analysis:case-2
- Item:
  - claim: Dimensionally matching expressions need not give the right panel area.
  - conditions: The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel. One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale. Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor. A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - derivation: Multiplying an area prediction by seven keeps area dimensions but changes the positive numerical prediction.
  - status: original bounded derivation; independent review pending
  - example ref: math:example:dimensional-analysis:case-3

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify mathematical source material and exact-edition book mapping before adding attribution.
- reader text: No historical priority or source-page assertions are made in this offline draft.

## Connections

- Item:
  - target: math:concept:measurement-error
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: Unit conversion preserves the physical discrepancy when both reference and reading use a common unit.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []
- Item:
  - target: math:concept:uncertainty-propagation
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: Panel-area bounds require squared length units, not the numerical conversion factor for one side.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []
- Item:
  - target: math:concept:euclidean-distance
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: Physical lengths on a Euclidean metre grid can be reported consistently in centimetres or metres.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []

## Examples

- Item:
  - id: math:example:dimensional-analysis:case-1
  - title: A square display tile
  - role: original_worked_derivation
  - question: A square display tile
  - setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.
  - assumptions:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - inputs:
    - sideCm: 30
  - steps:
    - Item:
      - index: 1
      - expression: ℓc = 30 cm; ℓₘ = 30 / 100 = 0.3 m
      - reason: Convert the same side reading to metres.
    - Item:
      - index: 2
      - expression: A_m = 0.3 × 0.3 = 0.09 m²
      - reason: Multiply two converted lengths, rather than dividing the area by only 100.
  - result:
    - approximate: 0.09
  - interpretation: A 30-centimetre tile covers 0.09 square metres; the centimetre and metre outlines coincide.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 0.09
  - limits: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - preset:
    - sideCm: 30
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- Item:
  - id: math:example:dimensional-analysis:case-2
  - title: A one-square-metre floor marker
  - role: original_worked_derivation
  - question: A one-square-metre floor marker
  - setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.
  - assumptions:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - inputs:
    - sideCm: 100
  - steps:
    - Item:
      - index: 1
      - expression: A_c = 100 × 100 = 10000 cm²
      - reason: Compute area in the original unit system.
    - Item:
      - index: 2
      - expression: A_m = 10000 / 10000 = 1 m²
      - reason: The two length conversion factors cancel the 10000 numerical area factor.
  - result:
    - approximate: 1.0
  - interpretation: One square metre contains 10000 square centimetres, not 100.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 1.0
  - limits: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - preset:
    - sideCm: 100
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- Item:
  - id: math:example:dimensional-analysis:case-3
  - title: Catch an area-conversion mistake
  - role: original_worked_derivation
  - question: Catch an area-conversion mistake
  - setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.
  - assumptions:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - inputs:
    - sideCm: 150
  - steps:
    - Item:
      - index: 1
      - expression: ℓₘ = 150 / 100 = 1.5 m; A_c = 150² = 22500 cm²
      - reason: Keep length and area units distinct.
    - Item:
      - index: 2
      - expression: A_m = 1.5² = 2.25 m²; 22500 / 100 = 225
      - reason: Dividing the original area by only 100 would incorrectly label 225 as square metres.
  - result:
    - approximate: 2.25
  - interpretation: The proposed 225-square-metre answer is 100 times the correct area and does not describe this panel.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 2.25
  - limits: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - preset:
    - sideCm: 150
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- Item:
  - id: math:example:dimensional-analysis:case-4
  - title: At the zero-size boundary
  - role: original_worked_derivation
  - question: At the zero-size boundary
  - setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.
  - assumptions:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - inputs:
    - sideCm: 0
  - steps:
    - Item:
      - index: 1
      - expression: ℓₘ = 0 / 100 = 0 m
      - reason: A zero numerical length remains zero in either unit.
    - Item:
      - index: 2
      - expression: A_m = 0 × 0 = 0 m²
      - reason: The degenerate square has no area.
  - result:
    - approximate: 0.0
  - interpretation: This is a valid mathematical boundary, not a claim that a zero-size panel can be installed.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 0.0
  - limits: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - preset:
    - sideCm: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- Item:
  - id: math:example:dimensional-analysis:case-5
  - title: The largest displayed panel
  - role: original_worked_derivation
  - question: The largest displayed panel
  - setting: A workshop cuts an ideal square panel with a side reading in centimetres. The drawing uses a fixed metre grid. Convert both side factors to obtain its area in square metres; the physical panel stays the same size under the two unit labels.
  - assumptions:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
  - inputs:
    - sideCm: 300
  - steps:
    - Item:
      - index: 1
      - expression: ℓₘ = 300 / 100 = 3 m
      - reason: The fixed metre grid covers the maximum permitted side.
    - Item:
      - index: 2
      - expression: A_m = 3 × 3 = 9 m²; A_c = 90000 cm²
      - reason: The same physical square gives matching converted areas.
  - result:
    - approximate: 9.0
  - interpretation: The square reaches the fixed three-metre frame without rescaling the axes.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 9.0
  - limits: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - preset:
    - sideCm: 300
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
    - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
    - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
    - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.

## Interactive

- component id: component:dimensional-analysis
- renderer id: dimensional-analysis-visual-model
- renderer version: 1
- model id: dimensional-analysis-visual-model
- model revision: 1
- expression id: ast:dimensional-analysis:expression
- interaction status: implemented
- description: Dimensional analysis tracks the kinds of quantities in an expression, such as length and area, while units specify a numerical scale for each kind. In this square-panel example, centimetres and metres describe the same length, and square centimetres and square metres describe the same area. Converting each length factor by 100 converts the numerical area by 10000. Matching dimensions is necessary for a physical equation but does not prove the equation is a valid physical law.
- controls:
  - Item:
    - id: sideCm
    - type: number
    - default: 150
    - min: 0
    - max: 300
    - step: 1
- expected cases:
  - Item:
    - input:
      - sideCm: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - sideCm: 1
    - status: valid
    - output: 0.0001
  - Item:
    - input:
      - sideCm: 12.5
    - status: valid
    - output: 0.015625
  - Item:
    - input:
      - sideCm: 30
    - status: valid
    - output: 0.09
  - Item:
    - input:
      - sideCm: 100
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - sideCm: 150
    - status: valid
    - output: 2.25
  - Item:
    - input:
      - sideCm: 299.5
    - status: valid
    - output: 8.970025
  - Item:
    - input:
      - sideCm: 300
    - status: valid
    - output: 9.0
  - Item:
    - input:
      - sideCm: 1e-200
    - status: precision_failure
  - Item:
    - input:
      - sideCm: 30
    - status: valid
    - output: 0.09
  - Item:
    - input:
      - sideCm: 100
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - sideCm: 150
    - status: valid
    - output: 2.25
  - Item:
    - input:
      - sideCm: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - sideCm: 300
    - status: valid
    - output: 9.0
  - Item:
    - input:
      - sideCm: -1
    - status: invalid_parameters
  - Item:
    - input:
      - sideCm: 301
    - status: invalid_parameters
  - Item:
    - input:
      - sideCm: true
    - status: invalid_parameters
  - Item:
    - input:
      - sideCm: null
    - status: invalid_parameters
  - Item:
    - input:
      - sideCm: 2
    - status: invalid_parameters
  - Item:
    - input:
      - sideCm: not-a-length
    - status: invalid_parameters
- compute: \ell_m=\frac{\ell_c}{100},\qquad A_c=\ell_c^2,\qquad A_m=\ell_m^2=\frac{A_c}{10000}
- numeric tolerance: 2e-11
- invariants:
  - The ideal square side is 0–300 cm; zero is a degenerate boundary rather than a manufactured positive-size panel.
  - One metre equals exactly 100 centimetres; both coordinate axes use the same fixed physical metre scale.
  - Length and area conversions apply to numerical readings of the same physical quantities. An area conversion needs the square of the length factor.
  - A dimensional check is necessary but does not establish an empirical law. Nonzero converted subnormal quantities use an explicit numerical precision fallback.
- limits:
  - One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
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
  - answer: The area of the same physical square in square metres, after converting both side factors.
  - prompt: What does the primary number measure?
- Item:
  - answer: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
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
  - description: Dimensional analysis tracks the kinds of quantities in an expression, such as length and area, while units specify a numerical scale for each kind. In this square-panel example, centimetres and metres describe the same length, and square centimetres and square metres describe the same area. Converting each length factor by 100 converts the numerical area by 10000. Matching dimensions is necessary for a physical equation but does not prove the equation is a valid physical law.

## Applications

- Item:
  - context: A square display tile
  - mapping: A 30-centimetre tile covers 0.09 square metres; the centimetre and metre outlines coincide.
  - limitations: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - evidence kind: constructed_example
  - example ref: math:example:dimensional-analysis:case-1
- Item:
  - context: A one-square-metre floor marker
  - mapping: One square metre contains 10000 square centimetres, not 100.
  - limitations: One ideal Euclidean square with known decimal side input is modeled. No measurement noise, material loss, arbitrary shape, affine temperature conversion or empirical physical-law verification is supplied. Dimensional consistency cannot by itself determine a numerical coefficient.
  - evidence kind: constructed_example
  - example ref: math:example:dimensional-analysis:case-2

## Source Refs

- source:measurement-models:dimensional-analysis

## Review Gaps

- Independent human mathematical and teaching review.
- External primary-source and exact-edition verification.
- Browser, phone and assistive-technology qualification.

## Change Log

- 0.34.0 measurement family: original bounded physical scenario, connected calculation, exact reference cases and scoped glossary.

## Glossary

- Item:
  - id: measurement-models-dimensional-analysis-squared-conversion
  - title: Squared panel conversion factor
  - definition: Changing each side reading from centimetres to metres divides by 100. An area uses two side factors, so its numerical reading divides by 10000.
  - example: A 30 cm by 30 cm square has area 0.3 m by 0.3 m, or 0.09 m².
  - symbols:
    []
- Item:
  - id: measurement-models-dimensional-analysis-same-size
  - title: Same panel under different unit readings
  - definition: A physical quantity stays the same when its numerical reading and unit are converted together. Changing only the number or only the unit would generally change the described quantity.
  - example: A 100 cm side and a 1 m side describe the same physical length.
  - symbols:
    []
- Item:
  - id: measurement-models-dimensional-analysis-area-dimension
  - title: Panel area has two length factors
  - definition: The dimension of area is the square of the dimension of length. Square centimetres and square metres are different units of that same dimension.
  - example: The dimensions of a square area come from length multiplied by length.
  - symbols:
    []
- Item:
  - id: measurement-models-dimensional-analysis-dimension-check
  - title: Dimensional check without a physical proof
  - definition: Consistent dimensions are a necessary test for a physical equation. They do not determine its numerical coefficient or establish that the equation fits a real system.
  - example: Multiplying a proposed area by seven preserves its dimensions but changes its prediction.
  - symbols:
    []

## Referenced source registry

- Source ID: source:measurement-models:dimensional-analysis. [Original offline lesson: Dimensional analysis: the same square in new units](). Locator: content/cards/dimensional-analysis.json; src/measurement-models.js; tools/measurement_models_reference.py. Verification: unverified-offline; author derivations and independent rational cases, not independent source or human verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external exercise, text or image reproduced.
