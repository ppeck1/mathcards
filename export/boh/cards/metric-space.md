---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:metric-space", "id": "math:concept:metric-space", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:metric-space", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0d99af90808ecbdaa965a365ba9e87299854d15ba95309f77f007dacf4ded46b"}, "purpose": "Why can a distance neighborhood be a diamond or a square?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0d99af90808ecbdaa965a365ba9e87299854d15ba95309f77f007dacf4ded46b", "status": "draft", "title": "Metric spaces and shaped neighborhoods", "topics": ["mathematics", "geometry", "topology", "metric space"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Metric spaces and shaped neighborhoods

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:metric-space; revision 0.1.0-draft. Setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood. Expression: $d=\begin{cases}\sqrt{x^2+y^2}&\text{Euclidean}\\|x|+|y|&\text{Manhattan}\\ \max(|x|,|y|)&\text{maximum}\end{cases},\qquad d<r$. Conditions required for a defined value (a case may test their violation): The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality. Scope: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.

## Schema Version

0.1.0

## Id

math:concept:metric-space

## Slug

metric-space

## Type

concept

## Title

Metric spaces and shaped neighborhoods

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-13T00:00:00Z

## Review

- mathematics: Original offline derivations with independent numeric fixtures; independent mathematical and teaching review pending.
- history: No origin or priority claims; external source review pending.
- interaction: Quantitative Geometry and Graph views with fixed scales and pinned comparisons; browser and phone review pending.

## Source Policy

Original offline explanations, fictional stories and code-native diagrams. No external-source verification or exact-edition book coverage is claimed.

## Aliases

- metric space

## Branches

- geometry
- topology

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Why can a distance neighborhood be a diamond or a square?

## Meaning

A metric is a nonnegative distance rule that vanishes exactly for identical points, is symmetric and satisfies the triangle inequality. Euclidean, Manhattan and maximum-coordinate distances are different metrics on the real plane. Their open balls are disk, diamond and square interiors. They induce the same usual topology despite different numerical distances. The live window illustrates these metrics on the full plane; finite examples do not prove the axioms for arbitrary spaces.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:euclidean-distance
  - math:concept:open-set
- depth:
  []

## Definition

- setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
- formal latex: d=\begin{cases}\sqrt{x^2+y^2}&\text{Euclidean}\\|x|+|y|&\text{Manhattan}\\ \max(|x|,|y|)&\text{maximum}\end{cases},\qquad d<r
- signature:
  - x: Horizontal test coordinate
  - y: Vertical test coordinate
  - r: Strict open-ball radius
  - d: Selected distance from the origin
- conditions:
  - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- domain notes: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:measurement-geometry:metric-space

## Grammar

- pronunciation: Metric spaces and shaped neighborhoods
- expression latex: d=\begin{cases}\sqrt{x^2+y^2}&\text{Euclidean}\\|x|+|y|&\text{Manhattan}\\ \max(|x|,|y|)&\text{maximum}\end{cases},\qquad d<r
- formation rule: A metric is a nonnegative distance rule that vanishes exactly for identical points, is symmetric and satisfies the triangle inequality. Euclidean, Manhattan and maximum-coordinate distances are different metrics on the real plane. Their open balls are disk, diamond and square interiors. They induce the same usual topology despite different numerical distances. The live window illustrates these metrics on the full plane; finite examples do not prove the axioms for arbitrary spaces.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: x
    - role: Horizontal test coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: y
    - role: Vertical test coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: r
    - role: Strict open-ball radius
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: d
    - role: Selected distance from the origin
    - type: Declared coordinate, distance or coordinate-pair quantity
- ast:
  - id: ast:metric-space:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:x
      - kind: variable
      - type: Real input
      - symbol: x
      - scope ref: scope:metric-space
    - Item:
      - id: n:y
      - kind: variable
      - type: Real input
      - symbol: y
      - scope ref: scope:metric-space
    - Item:
      - id: n:radius
      - kind: variable
      - type: Real input
      - symbol: r
      - scope ref: scope:metric-space
    - Item:
      - id: n:metric
      - kind: variable
      - type: Selected metric
      - symbol: metric
      - scope ref: scope:metric-space
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: d=\begin{cases}\sqrt{x^2+y^2}&\text{Euclidean}\\|x|+|y|&\text{Manhattan}\\ \max(|x|,|y|)&\text{maximum}\end{cases},\qquad d<r
    - Item:
      - id: n:bound-x
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:x
    - Item:
      - id: n:bound-y
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-x
      - argument: n:y
    - Item:
      - id: n:bound-radius
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-y
      - argument: n:radius
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-radius
      - argument: n:metric
  - scopes:
    - Item:
      - id: scope:metric-space
      - kind: modelExpression
      - free variables:
        - x
        - y
        - r
        - metric
      - domain condition: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- parse errors:
  - Item:
    - input: An out-of-range input
    - status: invalid_parameters
    - reason: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - x: x
  - y: y
  - r: radius
  - d: output

## Properties

- Item:
  - claim: A metric is a nonnegative distance rule that vanishes exactly for identical points, is symmetric and satisfies the triangle inequality. Euclidean, Manhattan and maximum-coordinate distances are different metrics on the real plane. Their open balls are disk, diamond and square interiors. They induce the same usual topology despite different numerical distances. The live window illustrates these metrics on the full plane; finite examples do not prove the axioms for arbitrary spaces.
  - conditions: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - derivation: d=\begin{cases}\sqrt{x^2+y^2}&\text{Euclidean}\\|x|+|y|&\text{Manhattan}\\ \max(|x|,|y|)&\text{maximum}\end{cases},\qquad d<r
  - status: Original bounded mathematical derivation; independent review pending.
  - example ref: math:example:metric-space:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:metric-space:case-1
  - title: A Euclidean boundary point
  - role: original_applied_model
  - question: A Euclidean boundary point
  - setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
  - assumptions:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - inputs:
    - x: 1.5
    - y: 2
    - radius: 2.5
    - metric: euclidean
  - steps:
    - Item:
      - index: 1
      - expression: d=\sqrt{1.5^2+2^2}=2.5
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: d=r,\quad d<r\text{ is false}
      - reason: Equality is excluded from an open ball.
  - result:
    - approximate: 2.5
  - interpretation: Equality is excluded from an open ball.
  - independent check:
    - method: Independent Decimal norm and strict-inequality calculation. See tools/measurement_geometry_reference.py.
    - expected: 2.5
  - limits: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - preset:
    - x: 1.5
    - y: 2
    - radius: 2.5
    - metric: euclidean
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- Item:
  - id: math:example:metric-space:case-2
  - title: A Manhattan point outside
  - role: original_applied_model
  - question: A Manhattan point outside
  - setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
  - assumptions:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - inputs:
    - x: 1.5
    - y: 1
    - radius: 2
    - metric: manhattan
  - steps:
    - Item:
      - index: 1
      - expression: d=|1.5|+|1|=2.5
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: 2.5>2
      - reason: Axis-by-axis distance places this point outside.
  - result:
    - approximate: 2.5
  - interpretation: Axis-by-axis distance places this point outside.
  - independent check:
    - method: Independent Decimal norm and strict-inequality calculation. See tools/measurement_geometry_reference.py.
    - expected: 2.5
  - limits: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - preset:
    - x: 1.5
    - y: 1
    - radius: 2
    - metric: manhattan
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- Item:
  - id: math:example:metric-space:case-3
  - title: Same point, maximum distance
  - role: original_applied_model
  - question: Same point, maximum distance
  - setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
  - assumptions:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - inputs:
    - x: 1.5
    - y: 1
    - radius: 2
    - metric: maximum
  - steps:
    - Item:
      - index: 1
      - expression: d=\max(|1.5|,|1|)=1.5
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: 1.5<2
      - reason: The same point and radius can give different membership under another metric.
  - result:
    - approximate: 1.5
  - interpretation: The same point and radius can give different membership under another metric.
  - independent check:
    - method: Independent Decimal norm and strict-inequality calculation. See tools/measurement_geometry_reference.py.
    - expected: 1.5
  - limits: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - preset:
    - x: 1.5
    - y: 1
    - radius: 2
    - metric: maximum
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- Item:
  - id: math:example:metric-space:case-4
  - title: A positive ball contains its center
  - role: original_applied_model
  - question: A positive ball contains its center
  - setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
  - assumptions:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - inputs:
    - x: 0
    - y: 0
    - radius: 0.25
    - metric: euclidean
  - steps:
    - Item:
      - index: 1
      - expression: d=\sqrt{0^2+0^2}=0
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: 0<0.25
      - reason: Every positive-radius ball contains its own center.
  - result:
    - approximate: 0
  - interpretation: Every positive-radius ball contains its own center.
  - independent check:
    - method: Independent Decimal norm and strict-inequality calculation. See tools/measurement_geometry_reference.py.
    - expected: 0
  - limits: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - preset:
    - x: 0
    - y: 0
    - radius: 0.25
    - metric: euclidean
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
- Item:
  - id: math:example:metric-space:case-5
  - title: Negative coordinates on a diamond boundary
  - role: original_applied_model
  - question: Negative coordinates on a diamond boundary
  - setting: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
  - assumptions:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - inputs:
    - x: -1
    - y: -1
    - radius: 2
    - metric: manhattan
  - steps:
    - Item:
      - index: 1
      - expression: d=|-1|+|-1|=2
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: 2=2,\quad d<r\text{ is false}
      - reason: Absolute changes keep distance nonnegative in every quadrant.
  - result:
    - approximate: 2
  - interpretation: Absolute changes keep distance nonnegative in every quadrant.
  - independent check:
    - method: Independent Decimal norm and strict-inequality calculation. See tools/measurement_geometry_reference.py.
    - expected: 2
  - limits: The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
  - preset:
    - x: -1
    - y: -1
    - radius: 2
    - metric: manhattan
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.

## Glossary

- Item:
  - id: measurement-geometry-metric-space-axioms
  - title: Metric axioms in the plane
  - definition: A metric must be nonnegative, separate distinct points, be symmetric and satisfy the triangle inequality.
  - example: Squared ordinary distance fails on zero, one and two: four exceeds one plus one.
  - symbols:
    []
- Item:
  - id: measurement-geometry-metric-space-open-ball
  - title: Open ball under a selected metric
  - definition: The points whose selected distance from a center is strictly less than a positive radius.
  - example: A distance equal to the radius is excluded.
  - symbols:
    []
- Item:
  - id: measurement-geometry-metric-space-axis-sum
  - title: Axis-sum distance in the floor model
  - definition: The sum of absolute horizontal and vertical changes.
  - example: One and a half plus one gives two and a half metres.
  - symbols:
    []
- Item:
  - id: measurement-geometry-metric-space-axis-maximum
  - title: Maximum-coordinate distance in the floor model
  - definition: The largest absolute coordinate change.
  - example: The largest of one and a half and one is one and a half metres.
  - symbols:
    []
- Item:
  - id: measurement-geometry-metric-space-topology
  - title: Equal topology for the three plane metrics
  - definition: These three metrics give the same open sets despite different balls and distances.
  - example: Each chosen neighborhood contains a sufficiently small ball for any of these three metrics.
  - symbols:
    []

## Representations

- Item:
  - kind: geometry
  - description: The selected norm ball and tested point on fixed isotropic metre axes; the dashed boundary is excluded.
- Item:
  - kind: graph
  - description: Selected distance against horizontal coordinate, with a separate radius threshold.
- Item:
  - kind: substitution
  - description: d=\begin{cases}\sqrt{x^2+y^2}&\text{Euclidean}\\|x|+|y|&\text{Manhattan}\\ \max(|x|,|y|)&\text{maximum}\end{cases},\qquad d<r

## Connections

- Item:
  - target: math:concept:euclidean-distance
  - type: uses
  - conditions: Use the linked lesson under its own definitions and declared units.
  - reason: This model uses the linked coordinate or geometric preparation.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []
- Item:
  - target: math:concept:open-set
  - type: uses
  - conditions: Use the linked lesson under its own definitions and declared units.
  - reason: This model uses the linked coordinate or geometric preparation.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []
- Item:
  - target: math:concept:dimensional-analysis
  - type: uses
  - conditions: Use the stated coordinate conventions and each lesson's declared model.
  - reason: Coordinate changes and radius must use the same length unit before a distance comparison.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []

## Interactive

- component id: component:metric-space
- renderer id: metric-space-visual-model
- renderer version: 1
- model id: metric-space-visual-model
- model revision: 1
- expression id: ast:metric-space:expression
- interaction status: implemented
- description: A floor-planning desk asks which locations are less than a radius away. Straight-line, axis-by-axis and maximum-coordinate distance give different answers on the same coordinate grid. Choose the rule before interpreting its neighborhood.
- controls:
  - Item:
    - id: x
    - type: number
    - default: 1.5
    - min: -3
    - max: 3
    - step: 0.05
  - Item:
    - id: y
    - type: number
    - default: 1
    - min: -3
    - max: 3
    - step: 0.05
  - Item:
    - id: radius
    - type: number
    - default: 2
    - min: 0.25
    - max: 2.5
    - step: 0.05
  - Item:
    - id: metric
    - type: enum
    - default: euclidean
    - values:
      - euclidean
      - manhattan
      - maximum
    - value labels:
      - euclidean: Euclidean: straight line
      - manhattan: Manhattan: sum of axis changes
      - maximum: Maximum: largest axis change
- expected cases:
  - Item:
    - input:
      - x: 1.5
      - y: 2
      - radius: 2.5
      - metric: euclidean
    - status: valid
    - output: 2.5
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 2
      - metric: manhattan
    - status: valid
    - output: 2.5
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 2
      - metric: maximum
    - status: valid
    - output: 1.5
  - Item:
    - input:
      - x: 0
      - y: 0
      - radius: 0.25
      - metric: euclidean
    - status: valid
    - output: 0
  - Item:
    - input:
      - x: -1
      - y: -1
      - radius: 2
      - metric: manhattan
    - status: valid
    - output: 2
  - Item:
    - input:
      - x: -3
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: valid
    - output: 3.1622776601683795
  - Item:
    - input:
      - x: 3
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: valid
    - output: 3.1622776601683795
  - Item:
    - input:
      - x: -4
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 4
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: true
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 2
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: null
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: -3
      - radius: 2
      - metric: euclidean
    - status: valid
    - output: 3.3541019662496847
  - Item:
    - input:
      - x: 1.5
      - y: 3
      - radius: 2
      - metric: euclidean
    - status: valid
    - output: 3.3541019662496847
  - Item:
    - input:
      - x: 1.5
      - y: -4
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 4
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: true
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 2
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: null
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 0.25
      - metric: euclidean
    - status: valid
    - output: 1.8027756377319948
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 2.5
      - metric: euclidean
    - status: valid
    - output: 1.8027756377319948
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: -0.75
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 3.5
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: true
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 2
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: null
      - metric: euclidean
    - status: invalid_parameters
  - Item:
    - input:
      - x: 1.5
      - y: 1
      - radius: 2
      - metric: unknown
    - status: invalid_parameters
  - Item:
    - input:
      - x: 0.1
      - y: 0.7
      - radius: 0.8
      - metric: manhattan
    - status: valid
    - output: 0.7999999999999999
  - Item:
    - input:
      - x: 0.1
      - y: 0.7000000000000001
      - radius: 0.8
      - metric: manhattan
    - status: valid
    - output: 0.8
  - Item:
    - input:
      - x: 0.3
      - y: 0.4
      - radius: 0.5
      - metric: euclidean
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - x: 0.30000000000000004
      - y: 0.4
      - radius: 0.5
      - metric: euclidean
    - status: valid
    - output: 0.5
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - The underlying set is R² with coordinates in metres. The three selected norms each define a metric on the full plane; the controls show a bounded window only. An open ball uses d<r, so its drawn boundary is excluded. A diamond or square is a genuine distance neighborhood under its stated metric, not a Euclidean circle. Comparisons require the same distance rule. Membership interprets each supplied number by its exact decimal Number.toString reading, comparing squared sums or exact axis changes with the radius. Displayed distances are floating approximations and do not decide boundary equality.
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
  - prompt: Why can a distance neighborhood be a diamond or a square?
  - answer: A metric is a nonnegative distance rule that vanishes exactly for identical points, is symmetric and satisfies the triangle inequality. Euclidean, Manhattan and maximum-coordinate distances are different metrics on the real plane. Their open balls are disk, diamond and square interiors. They induce the same usual topology despite different numerical distances. The live window illustrates these metrics on the full plane; finite examples do not prove the axioms for arbitrary spaces.

## Applications

- Item:
  - context: Defining a software location neighborhood
  - mapping: Declare the distance rule and radius before testing whether a location belongs.
  - limitations: A metric neighborhood is not automatically a physical circular detection region.
  - evidence kind: constructed_example
  - example ref: math:example:metric-space:case-1
- Item:
  - context: Comparing movement rules on a floor grid
  - mapping: Axis-by-axis and simultaneous-coordinate movement models motivate different distance norms.
  - limitations: These are declared idealized metrics, not measured robot travel times.
  - evidence kind: constructed_example
  - example ref: math:example:metric-space:case-2

## Source Refs

- source:measurement-geometry:metric-space

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Original local quantitative introduction with five worked examples, two measured views and scoped reference readers.

## Referenced source registry

- Source ID: source:measurement-geometry:metric-space. [Original offline derivation: Metric spaces and shaped neighborhoods](). Locator: content/cards/metric-space.json; src/measurement-geometry.js; tools/measurement_geometry_reference.py. Verification: unverified-offline. Rights: Original fictional scenarios, calculations and code-native diagrams; no external source material reproduced.
