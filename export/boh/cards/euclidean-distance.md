---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:euclidean-distance", "id": "math:concept:euclidean-distance", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:euclidean-distance", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "dc519cc8b9aacfd7d6e776b96527d5a63b40ecadfa17c8f5d683c07d91c7c1a4"}, "purpose": "How far apart are two locations when both can move?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "dc519cc8b9aacfd7d6e776b96527d5a63b40ecadfa17c8f5d683c07d91c7c1a4", "status": "draft", "title": "Euclidean distance between two locations", "topics": ["mathematics", "geometry", "measurement", "euclidean distance"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Euclidean distance between two locations

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:euclidean-distance; revision 0.1.0-draft. Setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation. Expression: $\Delta x=x_2-x_1,\quad\Delta y=y_2-y_1,\quad d=\sqrt{(\Delta x)^2+(\Delta y)^2}$. Conditions required for a defined value (a case may test their violation): Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface. Scope: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.

## Schema Version

0.1.0

## Id

math:concept:euclidean-distance

## Slug

euclidean-distance

## Type

concept

## Title

Euclidean distance between two locations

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

- euclidean distance

## Branches

- geometry
- measurement

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How far apart are two locations when both can move?

## Meaning

Euclidean distance is the nonnegative straight-line separation of two points in a flat Cartesian plane. Subtract their coordinates, square the signed changes, add them, and take the nonnegative square root. Translating both endpoints equally leaves their separation unchanged.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:pythagorean-theorem
  - math:concept:analytic-geometry
- depth:
  []

## Definition

- setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
- formal latex: \Delta x=x_2-x_1,\quad\Delta y=y_2-y_1,\quad d=\sqrt{(\Delta x)^2+(\Delta y)^2}
- signature:
  - x 1: First horizontal coordinate
  - y 1: First vertical coordinate
  - x 2: Second horizontal coordinate
  - y 2: Second vertical coordinate
  - Δx: Signed horizontal displacement
  - Δy: Signed vertical displacement
  - d: Nonnegative endpoint separation
  - P: First coordinate pair
  - Q: Second coordinate pair
- conditions:
  - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- domain notes: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:measurement-geometry:euclidean-distance

## Grammar

- pronunciation: Euclidean distance between two locations
- expression latex: \Delta x=x_2-x_1,\quad\Delta y=y_2-y_1,\quad d=\sqrt{(\Delta x)^2+(\Delta y)^2}
- formation rule: Euclidean distance is the nonnegative straight-line separation of two points in a flat Cartesian plane. Subtract their coordinates, square the signed changes, add them, and take the nonnegative square root. Translating both endpoints equally leaves their separation unchanged.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: x_1
    - role: First horizontal coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: y_1
    - role: First vertical coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: x_2
    - role: Second horizontal coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: y_2
    - role: Second vertical coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: Δx
    - role: Signed horizontal displacement
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: Δy
    - role: Signed vertical displacement
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: d
    - role: Nonnegative endpoint separation
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: P
    - role: First coordinate pair
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: Q
    - role: Second coordinate pair
    - type: Declared coordinate, distance or coordinate-pair quantity
- ast:
  - id: ast:euclidean-distance:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:px
      - kind: variable
      - type: Real input
      - symbol: x_1
      - scope ref: scope:euclidean-distance
    - Item:
      - id: n:py
      - kind: variable
      - type: Real input
      - symbol: y_1
      - scope ref: scope:euclidean-distance
    - Item:
      - id: n:qx
      - kind: variable
      - type: Real input
      - symbol: x_2
      - scope ref: scope:euclidean-distance
    - Item:
      - id: n:qy
      - kind: variable
      - type: Real input
      - symbol: y_2
      - scope ref: scope:euclidean-distance
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: \Delta x=x_2-x_1,\quad\Delta y=y_2-y_1,\quad d=\sqrt{(\Delta x)^2+(\Delta y)^2}
    - Item:
      - id: n:bound-px
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:px
    - Item:
      - id: n:bound-py
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-px
      - argument: n:py
    - Item:
      - id: n:bound-qx
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:bound-py
      - argument: n:qx
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-qx
      - argument: n:qy
  - scopes:
    - Item:
      - id: scope:euclidean-distance
      - kind: modelExpression
      - free variables:
        - x_1
        - y_1
        - x_2
        - y_2
      - domain condition: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- parse errors:
  - Item:
    - input: An out-of-range input
    - status: invalid_parameters
    - reason: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - x 1: px
  - y 1: py
  - x 2: qx
  - y 2: qy
  - Δx: dx
  - Δy: dy
  - d: output
  - P: px
  - Q: qx

## Properties

- Item:
  - claim: Euclidean distance is the nonnegative straight-line separation of two points in a flat Cartesian plane. Subtract their coordinates, square the signed changes, add them, and take the nonnegative square root. Translating both endpoints equally leaves their separation unchanged.
  - conditions: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - derivation: \Delta x=x_2-x_1,\quad\Delta y=y_2-y_1,\quad d=\sqrt{(\Delta x)^2+(\Delta y)^2}
  - status: Original bounded mathematical derivation; independent review pending.
  - example ref: math:example:euclidean-distance:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:euclidean-distance:case-1
  - title: Along a horizontal line
  - role: original_applied_model
  - question: Along a horizontal line
  - setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
  - assumptions:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - inputs:
    - px: 0
    - py: 0
    - qx: 3
    - qy: 0
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=3,\quad\Delta y=0
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: d=\sqrt{3^2+0^2}=3
      - reason: A horizontal segment already gives its own length.
  - result:
    - approximate: 3
  - interpretation: A horizontal segment already gives its own length.
  - independent check:
    - method: Independent Decimal square-root calculation from coordinate differences. See tools/measurement_geometry_reference.py.
    - expected: 3
  - limits: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - preset:
    - px: 0
    - py: 0
    - qx: 3
    - qy: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- Item:
  - id: math:example:euclidean-distance:case-2
  - title: A three-four-five separation
  - role: original_applied_model
  - question: A three-four-five separation
  - setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
  - assumptions:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - inputs:
    - px: -1
    - py: -1
    - qx: 2
    - qy: 3
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=2-(-1)=3,\quad\Delta y=3-(-1)=4
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: d=\sqrt{9+16}=5
      - reason: Neither endpoint needs to be the origin.
  - result:
    - approximate: 5
  - interpretation: Neither endpoint needs to be the origin.
  - independent check:
    - method: Independent Decimal square-root calculation from coordinate differences. See tools/measurement_geometry_reference.py.
    - expected: 5
  - limits: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - preset:
    - px: -1
    - py: -1
    - qx: 2
    - qy: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- Item:
  - id: math:example:euclidean-distance:case-3
  - title: Coincident floor marks
  - role: original_applied_model
  - question: Coincident floor marks
  - setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
  - assumptions:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - inputs:
    - px: 2
    - py: 1
    - qx: 2
    - qy: 1
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=0,\quad\Delta y=0
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: d=\sqrt{0+0}=0
      - reason: Zero is a valid distance and requires no direction.
  - result:
    - approximate: 0
  - interpretation: Zero is a valid distance and requires no direction.
  - independent check:
    - method: Independent Decimal square-root calculation from coordinate differences. See tools/measurement_geometry_reference.py.
    - expected: 0
  - limits: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - preset:
    - px: 2
    - py: 1
    - qx: 2
    - qy: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- Item:
  - id: math:example:euclidean-distance:case-4
  - title: Signed changes, positive separation
  - role: original_applied_model
  - question: Signed changes, positive separation
  - setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
  - assumptions:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - inputs:
    - px: 2
    - py: -1
    - qx: -1
    - qy: 3
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=-3,\quad\Delta y=4
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: d=\sqrt{(-3)^2+4^2}=5
      - reason: A negative displacement component does not make the distance negative.
  - result:
    - approximate: 5
  - interpretation: A negative displacement component does not make the distance negative.
  - independent check:
    - method: Independent Decimal square-root calculation from coordinate differences. See tools/measurement_geometry_reference.py.
    - expected: 5
  - limits: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - preset:
    - px: 2
    - py: -1
    - qx: -1
    - qy: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
- Item:
  - id: math:example:euclidean-distance:case-5
  - title: Across the full viewing window
  - role: original_applied_model
  - question: Across the full viewing window
  - setting: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
  - assumptions:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - inputs:
    - px: -3
    - py: -3
    - qx: 3
    - qy: 3
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=6,\quad\Delta y=6
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: d=\sqrt{36+36}=6\sqrt2
      - reason: This is the longest separation inside the permitted square.
  - result:
    - approximate: 8.485281374238571
  - interpretation: This is the longest separation inside the permitted square.
  - independent check:
    - method: Independent Decimal square-root calculation from coordinate differences. See tools/measurement_geometry_reference.py.
    - expected: 8.485281374238571
  - limits: Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
  - preset:
    - px: -3
    - py: -3
    - qx: 3
    - qy: 3
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.

## Glossary

- Item:
  - id: measurement-geometry-euclidean-distance-endpoint-separation
  - title: Euclidean endpoint separation
  - definition: The straight-line distance between the two survey locations.
  - example: A three-by-four displacement gives separation five.
  - symbols:
    []
- Item:
  - id: measurement-geometry-euclidean-distance-signed-component
  - title: Signed endpoint displacement
  - definition: An endpoint coordinate minus the corresponding starting coordinate.
  - example: From two to minus one the horizontal change is minus three.
  - symbols:
    []
- Item:
  - id: measurement-geometry-euclidean-distance-coincident
  - title: Coincident survey locations
  - definition: Two point descriptions identifying the same floor location.
  - example: Equal coordinate pairs have separation zero.
  - symbols:
    []
- Item:
  - id: measurement-geometry-euclidean-distance-equal-scale
  - title: Isotropic survey axes
  - definition: Coordinate axes using the same physical length per displayed distance.
  - example: One horizontal metre and one vertical metre have equal displayed lengths.
  - symbols:
    []

## Representations

- Item:
  - kind: geometry
  - description: Endpoint marks and signed component legs on equal metre scales; the diagonal measures the actual separation.
- Item:
  - kind: graph
  - description: Separation against the second horizontal coordinate, holding the other three coordinates fixed.
- Item:
  - kind: substitution
  - description: \Delta x=x_2-x_1,\quad\Delta y=y_2-y_1,\quad d=\sqrt{(\Delta x)^2+(\Delta y)^2}

## Connections

- Item:
  - target: math:concept:pythagorean-theorem
  - type: uses
  - conditions: Use the linked lesson under its own definitions and declared units.
  - reason: This model uses the linked coordinate or geometric preparation.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []
- Item:
  - target: math:concept:analytic-geometry
  - type: uses
  - conditions: Use the linked lesson under its own definitions and declared units.
  - reason: This model uses the linked coordinate or geometric preparation.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []
- Item:
  - target: math:concept:metric-space
  - type: uses
  - conditions: Use the stated coordinate conventions and each lesson's declared model.
  - reason: The metric-space model treats this Euclidean separation as one declared metric.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []
- Item:
  - target: math:concept:dimensional-analysis
  - type: uses
  - conditions: Use the stated coordinate conventions and each lesson's declared model.
  - reason: Subtract and compare lengths only after expressing coordinate axes in consistent physical units.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []

## Interactive

- component id: component:euclidean-distance
- renderer id: euclidean-distance-visual-model
- renderer version: 1
- model id: euclidean-distance-visual-model
- model revision: 1
- expression id: ast:euclidean-distance:expression
- interaction status: implemented
- description: A surveyor marks two locations on a flat floor. Move either location; the horizontal and vertical changes form the legs of a right triangle. Its diagonal measures the straight-line separation.
- controls:
  - Item:
    - id: px
    - type: number
    - default: -1
    - min: -3
    - max: 3
    - step: 0.05
  - Item:
    - id: py
    - type: number
    - default: -1
    - min: -3
    - max: 3
    - step: 0.05
  - Item:
    - id: qx
    - type: number
    - default: 2
    - min: -3
    - max: 3
    - step: 0.05
  - Item:
    - id: qy
    - type: number
    - default: 1
    - min: -3
    - max: 3
    - step: 0.05
- expected cases:
  - Item:
    - input:
      - px: 0
      - py: 0
      - qx: 3
      - qy: 0
    - status: valid
    - output: 3
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: 3
    - status: valid
    - output: 5
  - Item:
    - input:
      - px: 2
      - py: 1
      - qx: 2
      - qy: 1
    - status: valid
    - output: 0
  - Item:
    - input:
      - px: 2
      - py: -1
      - qx: -1
      - qy: 3
    - status: valid
    - output: 5
  - Item:
    - input:
      - px: -3
      - py: -3
      - qx: 3
      - qy: 3
    - status: valid
    - output: 8.485281374238571
  - Item:
    - input:
      - px: -3
      - py: -1
      - qx: 2
      - qy: 1
    - status: valid
    - output: 5.385164807134505
  - Item:
    - input:
      - px: 3
      - py: -1
      - qx: 2
      - qy: 1
    - status: valid
    - output: 2.23606797749979
  - Item:
    - input:
      - px: -4
      - py: -1
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: 4
      - py: -1
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: true
      - py: -1
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: 2
      - py: -1
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: null
      - py: -1
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -3
      - qx: 2
      - qy: 1
    - status: valid
    - output: 5
  - Item:
    - input:
      - px: -1
      - py: 3
      - qx: 2
      - qy: 1
    - status: valid
    - output: 3.6055512754639896
  - Item:
    - input:
      - px: -1
      - py: -4
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: 4
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: true
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: 2
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: null
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: -3
      - qy: 1
    - status: valid
    - output: 2.8284271247461903
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 3
      - qy: 1
    - status: valid
    - output: 4.47213595499958
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: -4
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 4
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: true
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: null
      - qy: 1
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: -3
    - status: valid
    - output: 3.6055512754639896
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: 3
    - status: valid
    - output: 5
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: -4
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: 4
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: true
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - px: -1
      - py: -1
      - qx: 2
      - qy: null
    - status: invalid_parameters
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - Cartesian coordinates are metres in a flat Euclidean plane. All four coordinates lie from −3 to 3. The fixed coordinate frame and the graph retain their scales. Coincident endpoints have distance zero. This model does not measure a route around obstacles or a curved surface.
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
  - prompt: How far apart are two locations when both can move?
  - answer: Euclidean distance is the nonnegative straight-line separation of two points in a flat Cartesian plane. Subtract their coordinates, square the signed changes, add them, and take the nonnegative square root. Translating both endpoints equally leaves their separation unchanged.

## Applications

- Item:
  - context: Checking separation on a surveyed flat floor
  - mapping: Subtract matched coordinate readings in metres before measuring the diagonal.
  - limitations: A straight segment need not be a permitted walking route around obstacles.
  - evidence kind: constructed_example
  - example ref: math:example:euclidean-distance:case-1
- Item:
  - context: Comparing two positions of a planar machine
  - mapping: Translate both readings consistently before taking their Euclidean separation.
  - limitations: The same reference frame and metre scale are required.
  - evidence kind: constructed_example
  - example ref: math:example:euclidean-distance:case-2

## Source Refs

- source:measurement-geometry:euclidean-distance

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Original local quantitative introduction with five worked examples, two measured views and scoped reference readers.

## Referenced source registry

- Source ID: source:measurement-geometry:euclidean-distance. [Original offline derivation: Euclidean distance between two locations](). Locator: content/cards/euclidean-distance.json; src/measurement-geometry.js; tools/measurement_geometry_reference.py. Verification: unverified-offline. Rights: Original fictional scenarios, calculations and code-native diagrams; no external source material reproduced.
