---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:uncertainty-propagation", "id": "math:concept:uncertainty-propagation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:uncertainty-propagation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7c607a21b845cbe60fc849388d689bb7f2816db4c862e34677e9bc3b409316ee"}, "purpose": "A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7c607a21b845cbe60fc849388d689bb7f2816db4c862e34677e9bc3b409316ee", "status": "draft", "title": "Uncertainty propagation: exact panel-area bounds", "topics": ["mathematics", "measurement", "mathematical-modeling", "geometry", "uncertainty propagation"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Uncertainty propagation: exact panel-area bounds

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:uncertainty-propagation; revision 0.1.0-draft. Setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span. Expression: $A_-=(L-\delta_L)(W-\delta_W),\quad A_+=(L+\delta_L)(W+\delta_W),\quad A_0=LW,\quad S=A_+-A_-$. Conditions required for a defined value (a case may test their violation): Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive. Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence. The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference. The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied. Scope: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.

## Schema Version

0.1.0

## Id

math:concept:uncertainty-propagation

## Slug

uncertainty-propagation

## Type

concept

## Title

Uncertainty propagation: exact panel-area bounds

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

- uncertainty propagation

## Branches

- measurement
- mathematical-modeling
- geometry

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.

## Meaning

Deterministic uncertainty propagation maps a declared set of possible inputs into possible outputs. Here positive panel sides range over separate bounded intervals, and every length-width pair in their Cartesian product is allowed. Since area increases with either positive side, the smallest and largest endpoint products are attainable exact bounds. Their difference is the full area span. The nominal area is generally not the interval midpoint. No probability, standard deviation, confidence level or statistical independence is asserted.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:dimensional-analysis
  - math:concept:inequalities
  - math:concept:polynomial
- depth:
  []

## Definition

- setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.
- formal latex: A_-=(L-\delta_L)(W-\delta_W),\quad A_+=(L+\delta_L)(W+\delta_W),\quad A_0=LW,\quad S=A_+-A_-
- signature:
  - L: Nominal panel length in metres
  - W: Nominal panel width in metres
  - δL: Absolute length bound in metres, not standard deviation
  - δW: Absolute width bound in metres, not standard deviation
  - A₋: Attainable minimum panel area
  - A₊: Attainable maximum panel area
  - A₀: Panel area at nominal sides, not interval midpoint
  - S: Full possible area span
- conditions:
  - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
  - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
  - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
  - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- domain notes: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
- proof status: Original bounded derivation; independent human and external source review pending.
- source refs:
  - source:measurement-models:uncertainty-propagation

## Grammar

- pronunciation: Uncertainty propagation: exact panel-area bounds
- expression latex: A_-=(L-\delta_L)(W-\delta_W),\quad A_+=(L+\delta_L)(W+\delta_W),\quad A_0=LW,\quad S=A_+-A_-
- formation rule: Deterministic uncertainty propagation maps a declared set of possible inputs into possible outputs. Here positive panel sides range over separate bounded intervals, and every length-width pair in their Cartesian product is allowed. Since area increases with either positive side, the smallest and largest endpoint products are attainable exact bounds. Their difference is the full area span. The nominal area is generally not the interval midpoint. No probability, standard deviation, confidence level or statistical independence is asserted.
- precedence: Retain declared units, grouping, reference roles and interval conditions.
- symbols:
  - Item:
    - token: L
    - role: Nominal panel length in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: W
    - role: Nominal panel width in metres
    - type: Declared input or actual computed quantity
  - Item:
    - token: δL
    - role: Absolute length bound in metres, not standard deviation
    - type: Declared input or actual computed quantity
  - Item:
    - token: δW
    - role: Absolute width bound in metres, not standard deviation
    - type: Declared input or actual computed quantity
  - Item:
    - token: A₋
    - role: Attainable minimum panel area
    - type: Declared input or actual computed quantity
  - Item:
    - token: A₊
    - role: Attainable maximum panel area
    - type: Declared input or actual computed quantity
  - Item:
    - token: A₀
    - role: Panel area at nominal sides, not interval midpoint
    - type: Declared input or actual computed quantity
  - Item:
    - token: S
    - role: Full possible area span
    - type: Declared input or actual computed quantity
- ast:
  - id: ast:uncertainty-propagation:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:length
      - kind: variable
      - type: Declared physical input in m
      - symbol: L
      - scope ref: scope:uncertainty-propagation
    - Item:
      - id: n:width
      - kind: variable
      - type: Declared physical input in m
      - symbol: W
      - scope ref: scope:uncertainty-propagation
    - Item:
      - id: n:uL
      - kind: variable
      - type: Declared physical input in m
      - symbol: δL
      - scope ref: scope:uncertainty-propagation
    - Item:
      - id: n:uW
      - kind: variable
      - type: Declared physical input in m
      - symbol: δW
      - scope ref: scope:uncertainty-propagation
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Bounded physical relation
      - ref: A_-=(L-\delta_L)(W-\delta_W),\quad A_+=(L+\delta_L)(W+\delta_W),\quad A_0=LW,\quad S=A_+-A_-
    - Item:
      - id: n:partial-0
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:rule
      - argument: n:length
    - Item:
      - id: n:partial-1
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:partial-0
      - argument: n:width
    - Item:
      - id: n:partial-2
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:partial-1
      - argument: n:uL
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical quantity under the stated model
      - function: n:partial-2
      - argument: n:uW
  - scopes:
    - Item:
      - id: scope:uncertainty-propagation
      - kind: modelExpression
      - free variables:
        - L
        - W
        - δL
        - δW
      - external parameters:
        - Fixed physical units and declared Cartesian input intervals
      - domain condition: Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive. Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence. The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference. The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- parse errors:
  - Item:
    - input: Treat deterministic bounds as confidence limits
    - status: model mismatch
    - reason: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
- ast coverage: Typed unary-curried application outline; the formal relation and explicit conditions specify this bounded model.
- output symbol bindings:
  - L: length
  - W: width
  - δL: uL
  - δW: uW
  - A₋: minimumArea
  - A₊: maximumArea
  - A₀: nominalArea
  - S: output

## Properties

- Item:
  - claim: Positive multiplication makes both corner products attainable limits.
  - conditions: Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive. Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence. The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference. The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - derivation: A_-\le A\le A_+
  - status: original bounded derivation; independent human review pending
  - example ref: math:example:uncertainty-propagation:case-1
- Item:
  - claim: The cross terms cancel in the full span.
  - conditions: Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive. Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence. The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference. The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - derivation: S=(LW+L\delta_W+W\delta_L+\delta_L\delta_W)-(LW-L\delta_W-W\delta_L+\delta_L\delta_W)=2L\delta_W+2W\delta_L
  - status: original bounded derivation; independent human review pending
  - example ref: math:example:uncertainty-propagation:case-2
- Item:
  - claim: The nominal area is generally below the interval midpoint.
  - conditions: Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive. Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence. The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference. The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - derivation: \frac{A_-+A_+}{2}=LW+\delta_L\delta_W
  - status: original bounded derivation; independent human review pending
  - example ref: math:example:uncertainty-propagation:case-3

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
  - reason: Lengths multiply into areas, so the output span has square-length units.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []
- Item:
  - target: math:concept:measurement-error
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: Deterministic side bounds do not assert a known signed measurement error.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []
- Item:
  - target: math:concept:metric-space
  - type: supports
  - conditions: Retain each card’s declared quantities and assumptions; related concepts are not equated.
  - reason: Distances can describe proximity of input values; this model instead propagates a Cartesian set of allowed side pairs into area bounds.
  - target status: available
  - evidence status: editorial connection; independent source review pending
  - source refs:
    []

## Examples

- Item:
  - id: math:example:uncertainty-propagation:case-1
  - title: Both panel sides may vary
  - role: original_worked_derivation
  - question: Both panel sides may vary
  - setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.
  - assumptions:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - inputs:
    - length: 2
    - width: 1.5
    - uL: 0.2
    - uW: 0.1
  - steps:
    - Item:
      - index: 1
      - expression: A₋ = 1.8 × 1.4 = 2.52 m²; A₊ = 2.2 × 1.6 = 3.52 m²
      - reason: Choose the smallest and largest permitted positive side pairs.
    - Item:
      - index: 2
      - expression: S = 3.52 − 2.52 = 1 m²; midpoint = 3.02 m²
      - reason: The nominal 3 m² panel lies below the interval midpoint by 0.02 m².
  - result:
    - approximate: 1.0
  - interpretation: The full possible area span is one square metre; the shading carries no probability.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 1.0
  - limits: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - preset:
    - length: 2
    - width: 1.5
    - uL: 0.2
    - uW: 0.1
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- Item:
  - id: math:example:uncertainty-propagation:case-2
  - title: Exact side values collapse the range
  - role: original_worked_derivation
  - question: Exact side values collapse the range
  - setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.
  - assumptions:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - inputs:
    - length: 2
    - width: 1
    - uL: 0
    - uW: 0
  - steps:
    - Item:
      - index: 1
      - expression: A₋ = 2 × 1 = 2 m²; A₊ = 2 × 1 = 2 m²
      - reason: Both side intervals contain one value.
    - Item:
      - index: 2
      - expression: S = 2 − 2 = 0 m²
      - reason: No area range remains in this stipulated model.
  - result:
    - approximate: 0.0
  - interpretation: Zero bounds mean exact inputs in the exercise, not an assertion that real manufacturing has no uncertainty.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 0.0
  - limits: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - preset:
    - length: 2
    - width: 1
    - uL: 0
    - uW: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- Item:
  - id: math:example:uncertainty-propagation:case-3
  - title: Only the length has a bound
  - role: original_worked_derivation
  - question: Only the length has a bound
  - setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.
  - assumptions:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - inputs:
    - length: 3
    - width: 2
    - uL: 0.25
    - uW: 0
  - steps:
    - Item:
      - index: 1
      - expression: A₋ = 2.75 × 2 = 5.5 m²; A₊ = 3.25 × 2 = 6.5 m²
      - reason: Hold the width fixed while varying permitted length.
    - Item:
      - index: 2
      - expression: S = 6.5 − 5.5 = 1 m²; midpoint = 6 m²
      - reason: With one zero side bound, the nominal area equals the midpoint.
  - result:
    - approximate: 1.0
  - interpretation: The exact span is twice the fixed width times the absolute length bound.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 1.0
  - limits: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - preset:
    - length: 3
    - width: 2
    - uL: 0.25
    - uW: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- Item:
  - id: math:example:uncertainty-propagation:case-4
  - title: A range asymmetric about nominal area
  - role: original_worked_derivation
  - question: A range asymmetric about nominal area
  - setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.
  - assumptions:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - inputs:
    - length: 1
    - width: 1
    - uL: 0.5
    - uW: 0.5
  - steps:
    - Item:
      - index: 1
      - expression: A₋ = 0.5 × 0.5 = 0.25 m²; A₊ = 1.5 × 1.5 = 2.25 m²
      - reason: All lower side endpoints remain positive.
    - Item:
      - index: 2
      - expression: S = 2 m²; midpoint = 1.25 m²; nominal = 1 m²
      - reason: A symmetric band of half-span one around nominal would give the wrong endpoints.
  - result:
    - approximate: 2.0
  - interpretation: The possible area interval is 0.25 to 2.25 m², not 0 to 2 m².
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 2.0
  - limits: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - preset:
    - length: 1
    - width: 1
    - uL: 0.5
    - uW: 0.5
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- Item:
  - id: math:example:uncertainty-propagation:case-5
  - title: The largest nominal panel and side bounds
  - role: original_worked_derivation
  - question: The largest nominal panel and side bounds
  - setting: A workshop allows every panel size within a nominal length and width plus or minus absolute side bounds. Place the smallest, nominal and largest permitted rectangles on one fixed metre grid. The outer-minus-inner shaded region measures the full possible area span.
  - assumptions:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
  - inputs:
    - length: 4
    - width: 3
    - uL: 0.5
    - uW: 0.5
  - steps:
    - Item:
      - index: 1
      - expression: A₋ = 3.5 × 2.5 = 8.75 m²; A₊ = 4.5 × 3.5 = 15.75 m²
      - reason: Use the full Cartesian product of the side intervals.
    - Item:
      - index: 2
      - expression: S = 15.75 − 8.75 = 7 m²; midpoint = 12.25 m²
      - reason: The nominal area is 12 m² and the midpoint shift is 0.25 m².
  - result:
    - approximate: 7.0
  - interpretation: The fixed metre grid and area scale show the maximum permitted span without rescaling.
  - independent check:
    - method: Independent exact rational reference, tools/measurement_models_reference.py; not source or physical validation.
    - expected: 7.0
  - limits: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - preset:
    - length: 4
    - width: 3
    - uL: 0.5
    - uW: 0.5
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
    - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
    - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
    - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.

## Interactive

- component id: component:uncertainty-propagation
- renderer id: uncertainty-propagation-visual-model
- renderer version: 1
- model id: uncertainty-propagation-visual-model
- model revision: 1
- expression id: ast:uncertainty-propagation:expression
- interaction status: implemented
- description: Deterministic uncertainty propagation maps a declared set of possible inputs into possible outputs. Here positive panel sides range over separate bounded intervals, and every length-width pair in their Cartesian product is allowed. Since area increases with either positive side, the smallest and largest endpoint products are attainable exact bounds. Their difference is the full area span. The nominal area is generally not the interval midpoint. No probability, standard deviation, confidence level or statistical independence is asserted.
- controls:
  - Item:
    - id: length
    - type: number
    - default: 2
    - min: 1
    - max: 4
    - step: 0.02
  - Item:
    - id: width
    - type: number
    - default: 1.5
    - min: 1
    - max: 3
    - step: 0.02
  - Item:
    - id: uL
    - type: number
    - default: 0.2
    - min: 0
    - max: 0.5
    - step: 0.01
  - Item:
    - id: uW
    - type: number
    - default: 0.1
    - min: 0
    - max: 0.5
    - step: 0.01
- expected cases:
  - Item:
    - input:
      - length: 1
      - width: 1
      - uL: 0
      - uW: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - length: 1
      - width: 1
      - uL: 0
      - uW: 0.5
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - length: 1
      - width: 1
      - uL: 0.5
      - uW: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - length: 1
      - width: 1
      - uL: 0.5
      - uW: 0.5
    - status: valid
    - output: 2.0
  - Item:
    - input:
      - length: 1
      - width: 3
      - uL: 0
      - uW: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - length: 1
      - width: 3
      - uL: 0
      - uW: 0.5
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - length: 1
      - width: 3
      - uL: 0.5
      - uW: 0
    - status: valid
    - output: 3.0
  - Item:
    - input:
      - length: 1
      - width: 3
      - uL: 0.5
      - uW: 0.5
    - status: valid
    - output: 4.0
  - Item:
    - input:
      - length: 4
      - width: 1
      - uL: 0
      - uW: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - length: 4
      - width: 1
      - uL: 0
      - uW: 0.5
    - status: valid
    - output: 4.0
  - Item:
    - input:
      - length: 4
      - width: 1
      - uL: 0.5
      - uW: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - length: 4
      - width: 1
      - uL: 0.5
      - uW: 0.5
    - status: valid
    - output: 5.0
  - Item:
    - input:
      - length: 4
      - width: 3
      - uL: 0
      - uW: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - length: 4
      - width: 3
      - uL: 0
      - uW: 0.5
    - status: valid
    - output: 4.0
  - Item:
    - input:
      - length: 4
      - width: 3
      - uL: 0.5
      - uW: 0
    - status: valid
    - output: 3.0
  - Item:
    - input:
      - length: 4
      - width: 3
      - uL: 0.5
      - uW: 0.5
    - status: valid
    - output: 7.0
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 1e-20
      - uW: 0.1
    - status: precision_failure
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - length: 2
      - width: 1
      - uL: 0
      - uW: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - length: 3
      - width: 2
      - uL: 0.25
      - uW: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - length: 1
      - width: 1
      - uL: 0.5
      - uW: 0.5
    - status: valid
    - output: 2.0
  - Item:
    - input:
      - length: 4
      - width: 3
      - uL: 0.5
      - uW: 0.5
    - status: valid
    - output: 7.0
  - Item:
    - input:
      - length: 0
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 5
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: true
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: null
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 0
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 4
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: true
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: null
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 2
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: -1
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 1.5
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: true
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: null
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 2
      - uW: 0.1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: -1
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: 1.5
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: true
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: null
    - status: invalid_parameters
  - Item:
    - input:
      - length: 2
      - width: 1.5
      - uL: 0.2
      - uW: 2
    - status: invalid_parameters
  - Item:
    - input:
      - length: not-a-length
      - width: 1.5
      - uL: 0.2
      - uW: 0.1
    - status: invalid_parameters
- compute: A_-=(L-\delta_L)(W-\delta_W),\quad A_+=(L+\delta_L)(W+\delta_W),\quad A_0=LW,\quad S=A_+-A_-
- numeric tolerance: 2e-11
- invariants:
  - Nominal length is 1–4 m, nominal width is 1–3 m, and absolute side bounds are 0–0.5 m; all lower side endpoints remain positive.
  - Every length-width pair in the Cartesian product of the two closed intervals is permitted. This is a deterministic permission statement, not probabilistic independence.
  - The lower and upper area limits are attained by their respective corner rectangles. The shaded shell measures their full difference.
  - The nominal area LW differs from the area-interval midpoint by the product of the two side bounds. No standard deviation, root-sum-of-squares rule, probability or confidence interval is supplied.
- limits:
  - This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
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
  - answer: The full possible area span in square metres: attainable upper area minus attainable lower area.
  - prompt: What does the primary number measure?
- Item:
  - answer: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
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
  - description: Deterministic uncertainty propagation maps a declared set of possible inputs into possible outputs. Here positive panel sides range over separate bounded intervals, and every length-width pair in their Cartesian product is allowed. Since area increases with either positive side, the smallest and largest endpoint products are attainable exact bounds. Their difference is the full area span. The nominal area is generally not the interval midpoint. No probability, standard deviation, confidence level or statistical independence is asserted.

## Applications

- Item:
  - context: Both panel sides may vary
  - mapping: The full possible area span is one square metre; the shading carries no probability.
  - limitations: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - evidence kind: constructed_example
  - example ref: math:example:uncertainty-propagation:case-1
- Item:
  - context: Exact side values collapse the range
  - mapping: Zero bounds mean exact inputs in the exercise, not an assertion that real manufacturing has no uncertainty.
  - limitations: This exact monotone rectangle model assumes every pair from two positive side intervals is allowed. Correlated geometric restrictions can narrow the attainable output set and would require a different model. Bounds lost at the numerical representation scale produce an explicit precision failure. The diagram does not assign relative likelihood to possible panels.
  - evidence kind: constructed_example
  - example ref: math:example:uncertainty-propagation:case-2

## Source Refs

- source:measurement-models:uncertainty-propagation

## Review Gaps

- Independent human mathematical and teaching review.
- External primary-source and exact-edition verification.
- Browser, phone and assistive-technology qualification.

## Change Log

- 0.34.0 measurement family: original bounded physical scenario, connected calculation, exact reference cases and scoped glossary.

## Glossary

- Item:
  - id: measurement-models-uncertainty-propagation-side-bound
  - title: Panel side-bound interval
  - definition: A closed set of permitted lengths from a nominal value minus an absolute bound to that value plus the bound. It carries no probability or standard-deviation meaning.
  - example: A nominal 2 m side with bound 0.2 m permits lengths from 1.8 to 2.2 m.
  - symbols:
    []
- Item:
  - id: measurement-models-uncertainty-propagation-cartesian
  - title: Cartesian permission for panel sides
  - definition: Every pairing of a permitted length with a permitted width is allowed. This specifies the feasible input set, not statistical independence.
  - example: The two side intervals permit all four endpoint pairings.
  - symbols:
    []
- Item:
  - id: measurement-models-uncertainty-propagation-extrema
  - title: Attainable panel-area limits
  - definition: For positive sides in a Cartesian product of intervals, the two lower endpoints give the minimum area and the two upper endpoints give the maximum.
  - example: Side ranges 1.8–2.2 m and 1.4–1.6 m give areas from 2.52 to 3.52 m².
  - symbols:
    []
- Item:
  - id: measurement-models-uncertainty-propagation-span
  - title: Full possible panel-area span
  - definition: The upper area limit minus the lower area limit. A nested outer-minus-inner rectangle drawing has exactly this area; it is not a confidence region.
  - example: The full span from 2.52 to 3.52 m² is 1 m².
  - symbols:
    []
- Item:
  - id: measurement-models-uncertainty-propagation-midpoint
  - title: Panel nominal area versus interval midpoint
  - definition: Nominal sides give nominal area. The midpoint of the possible area interval is higher by the product of the two absolute side bounds when both are positive.
  - example: Nominal area 3 m² with side bounds 0.2 and 0.1 m has interval midpoint 3.02 m².
  - symbols:
    []

## Referenced source registry

- Source ID: source:measurement-models:uncertainty-propagation. [Original offline lesson: Uncertainty propagation: exact panel-area bounds](). Locator: content/cards/uncertainty-propagation.json; src/measurement-models.js; tools/measurement_models_reference.py. Verification: unverified-offline; author derivations and independent rational cases, not independent source or human verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external exercise, text or image reproduced.
