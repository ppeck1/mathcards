---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:polar-coordinate", "id": "math:concept:polar-coordinate", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:polar-coordinate", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "61cd66765eb529fc6c29c6a701cb7158c48378657cb40e81994e812a2544752e"}, "purpose": "How does a turning arm change horizontal and vertical position?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "61cd66765eb529fc6c29c6a701cb7158c48378657cb40e81994e812a2544752e", "status": "draft", "title": "Polar coordinates and Cartesian projections", "topics": ["mathematics", "geometry", "trigonometry", "polar coordinate"], "type": "reference", "updated": "2026-11-13T00:00:00Z", "version": "0.1.0-draft"}
---

# Polar coordinates and Cartesian projections

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:polar-coordinate; revision 0.1.0-draft. Setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle. Expression: $x=r\cos\theta,\quad y=r\sin\theta,\quad r\ge0,\quad-\pi\le\theta\le\pi$. Conditions required for a defined value (a case may test their violation): Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance. Scope: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.

## Schema Version

0.1.0

## Id

math:concept:polar-coordinate

## Slug

polar-coordinate

## Type

concept

## Title

Polar coordinates and Cartesian projections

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

- polar coordinate

## Branches

- geometry
- trigonometry

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How does a turning arm change horizontal and vertical position?

## Meaning

Polar coordinates describe a plane point by a nonnegative radius and an angle representative. Measured counterclockwise from the positive horizontal axis, its Cartesian coordinates are radius times cosine and radius times sine. This changes the coordinate description, not the point itself. Angles differing by a full turn describe the same direction. At zero radius every angle represents the origin, so an inverse angle is not unique.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:trigonometry
  - math:concept:analytic-geometry
- depth:
  []

## Definition

- setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
- formal latex: x=r\cos\theta,\quad y=r\sin\theta,\quad r\ge0,\quad-\pi\le\theta\le\pi
- signature:
  - r: Nonnegative arm radius
  - θ: Chosen signed angle in radians
  - x: Horizontal Cartesian coordinate
  - y: Vertical Cartesian coordinate
- conditions:
  - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- domain notes: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:measurement-geometry:polar-coordinate

## Grammar

- pronunciation: Polar coordinates and Cartesian projections
- expression latex: x=r\cos\theta,\quad y=r\sin\theta,\quad r\ge0,\quad-\pi\le\theta\le\pi
- formation rule: Polar coordinates describe a plane point by a nonnegative radius and an angle representative. Measured counterclockwise from the positive horizontal axis, its Cartesian coordinates are radius times cosine and radius times sine. This changes the coordinate description, not the point itself. Angles differing by a full turn describe the same direction. At zero radius every angle represents the origin, so an inverse angle is not unique.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: r
    - role: Nonnegative arm radius
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: θ
    - role: Chosen signed angle in radians
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: x
    - role: Horizontal Cartesian coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
  - Item:
    - token: y
    - role: Vertical Cartesian coordinate
    - type: Declared coordinate, distance or coordinate-pair quantity
- ast:
  - id: ast:polar-coordinate:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:radius
      - kind: variable
      - type: Real input
      - symbol: r
      - scope ref: scope:polar-coordinate
    - Item:
      - id: n:angle
      - kind: variable
      - type: Real input
      - symbol: θ
      - scope ref: scope:polar-coordinate
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: x=r\cos\theta,\quad y=r\sin\theta,\quad r\ge0,\quad-\pi\le\theta\le\pi
    - Item:
      - id: n:bound-radius
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:radius
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-radius
      - argument: n:angle
  - scopes:
    - Item:
      - id: scope:polar-coordinate
      - kind: modelExpression
      - free variables:
        - r
        - θ
      - domain condition: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- parse errors:
  - Item:
    - input: An out-of-range input
    - status: invalid_parameters
    - reason: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - r: radius
  - θ: angle
  - x: output
  - y: y

## Properties

- Item:
  - claim: Polar coordinates describe a plane point by a nonnegative radius and an angle representative. Measured counterclockwise from the positive horizontal axis, its Cartesian coordinates are radius times cosine and radius times sine. This changes the coordinate description, not the point itself. Angles differing by a full turn describe the same direction. At zero radius every angle represents the origin, so an inverse angle is not unique.
  - conditions: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - derivation: x=r\cos\theta,\quad y=r\sin\theta,\quad r\ge0,\quad-\pi\le\theta\le\pi
  - status: Original bounded mathematical derivation; independent review pending.
  - example ref: math:example:polar-coordinate:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:polar-coordinate:case-1
  - title: Arm along the horizontal axis
  - role: original_applied_model
  - question: Arm along the horizontal axis
  - setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
  - assumptions:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - inputs:
    - radius: 2
    - angle: 0
  - steps:
    - Item:
      - index: 1
      - expression: x=2\cos0=2
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: y=2\sin0=0
      - reason: The horizontal coordinate equals radius only on this ray.
  - result:
    - approximate: 2
  - interpretation: The horizontal coordinate equals radius only on this ray.
  - independent check:
    - method: Independent high-precision Decimal Taylor sine and cosine calculation. See tools/measurement_geometry_reference.py.
    - expected: 2
  - limits: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - preset:
    - radius: 2
    - angle: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- Item:
  - id: math:example:polar-coordinate:case-2
  - title: A quarter turn upward
  - role: original_applied_model
  - question: A quarter turn upward
  - setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
  - assumptions:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - inputs:
    - radius: 2
    - angle: 1.5707963267948966
  - steps:
    - Item:
      - index: 1
      - expression: x=2\cos(\pi/2)=0
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: y=2\sin(\pi/2)=2
      - reason: Horizontal position is zero while radius remains two.
  - result:
    - approximate: 1.2246467991473532e-16
  - interpretation: Horizontal position is zero while radius remains two.
  - independent check:
    - method: Independent high-precision Decimal Taylor sine and cosine calculation. See tools/measurement_geometry_reference.py.
    - expected: 1.2246467991473532e-16
  - limits: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - preset:
    - radius: 2
    - angle: 1.5707963267948966
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- Item:
  - id: math:example:polar-coordinate:case-3
  - title: Turn to the negative horizontal ray
  - role: original_applied_model
  - question: Turn to the negative horizontal ray
  - setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
  - assumptions:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - inputs:
    - radius: 2
    - angle: 3.141592653589793
  - steps:
    - Item:
      - index: 1
      - expression: x=2\cos\pi=-2
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: y=2\sin\pi=0
      - reason: Plus pi and minus pi locate the same endpoint.
  - result:
    - approximate: -2
  - interpretation: Plus pi and minus pi locate the same endpoint.
  - independent check:
    - method: Independent high-precision Decimal Taylor sine and cosine calculation. See tools/measurement_geometry_reference.py.
    - expected: -2
  - limits: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - preset:
    - radius: 2
    - angle: 3.141592653589793
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- Item:
  - id: math:example:polar-coordinate:case-4
  - title: A clockwise sixth-pi turn
  - role: original_applied_model
  - question: A clockwise sixth-pi turn
  - setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
  - assumptions:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - inputs:
    - radius: 2
    - angle: -0.5235987755982988
  - steps:
    - Item:
      - index: 1
      - expression: x=2\cos(-\pi/6)=\sqrt3
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: y=2\sin(-\pi/6)=-1
      - reason: This negative angle puts the point below the horizontal axis.
  - result:
    - approximate: 1.7320508075688774
  - interpretation: This negative angle puts the point below the horizontal axis.
  - independent check:
    - method: Independent high-precision Decimal Taylor sine and cosine calculation. See tools/measurement_geometry_reference.py.
    - expected: 1.7320508075688774
  - limits: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - preset:
    - radius: 2
    - angle: -0.5235987755982988
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
- Item:
  - id: math:example:polar-coordinate:case-5
  - title: Collapse the arm to the origin
  - role: original_applied_model
  - question: Collapse the arm to the origin
  - setting: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
  - assumptions:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - inputs:
    - radius: 0
    - angle: 1
  - steps:
    - Item:
      - index: 1
      - expression: x=0\cos1=0
      - reason: Substitute the stated inputs under the selected rule.
    - Item:
      - index: 2
      - expression: y=0\sin1=0
      - reason: The chosen angle cannot distinguish an origin location.
  - result:
    - approximate: 0
  - interpretation: The chosen angle cannot distinguish an origin location.
  - independent check:
    - method: Independent high-precision Decimal Taylor sine and cosine calculation. See tools/measurement_geometry_reference.py.
    - expected: 0
  - limits: Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
  - preset:
    - radius: 0
    - angle: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent source and teaching review pending.
    - external source refs:
      []
  - conditions to check:
    - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.

## Glossary

- Item:
  - id: measurement-geometry-polar-coordinate-pair
  - title: Polar pair in the arm model
  - definition: A nonnegative radius and an angle representative locating the arm endpoint.
  - example: Radius two and angle zero locate the endpoint two metres right of the origin.
  - symbols:
    []
- Item:
  - id: measurement-geometry-polar-coordinate-projection
  - title: Cartesian arm projection
  - definition: A signed coordinate obtained by projecting the endpoint onto a Cartesian axis.
  - example: At a quarter turn the horizontal projection is zero.
  - symbols:
    []
- Item:
  - id: measurement-geometry-polar-coordinate-representative
  - title: Angle representative for the arm
  - definition: A chosen angle among values differing by whole turns that describe the same direction.
  - example: Plus pi and minus pi select the same ray.
  - symbols:
    []
- Item:
  - id: measurement-geometry-polar-coordinate-origin
  - title: Polar origin ambiguity
  - definition: Every angle with zero radius describes the same origin.
  - example: Changing the angle of a zero-length arm cannot move its endpoint.
  - symbols:
    []

## Representations

- Item:
  - kind: geometry
  - description: The radius arm and its separate signed horizontal and vertical projections on isotropic metre axes.
- Item:
  - kind: graph
  - description: Horizontal Cartesian coordinate against angle at fixed radius; this is not radius against angle.
- Item:
  - kind: substitution
  - description: x=r\cos\theta,\quad y=r\sin\theta,\quad r\ge0,\quad-\pi\le\theta\le\pi

## Connections

- Item:
  - target: math:concept:trigonometry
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
  - target: math:concept:euclidean-distance
  - type: uses
  - conditions: Use the stated coordinate conventions and each lesson's declared model.
  - reason: Radius equals Euclidean separation from the origin, while the primary horizontal coordinate generally differs from radius.
  - target status: available
  - evidence status: Editorial mathematical connection; independent review pending.
  - source refs:
    []

## Interactive

- component id: component:polar-coordinate
- renderer id: polar-coordinate-visual-model
- renderer version: 1
- model id: polar-coordinate-visual-model
- model revision: 1
- expression id: ast:polar-coordinate:expression
- interaction status: implemented
- description: A rotating inspection arm locates a point by its radius and signed angle. Its horizontal and vertical projections give Cartesian coordinates. Move the angle to follow the point around the same circle; change the radius to choose another circle.
- controls:
  - Item:
    - id: radius
    - type: number
    - default: 2
    - min: 0
    - max: 3
    - step: 0.05
  - Item:
    - id: angle
    - type: number
    - default: 0.5235987755982988
    - min: -3.141592653589793
    - max: 3.141592653589793
    - step: 0.02
- expected cases:
  - Item:
    - input:
      - radius: 2
      - angle: 0
    - status: valid
    - output: 2
  - Item:
    - input:
      - radius: 2
      - angle: 1.5707963267948966
    - status: valid
    - output: 1.2246467991473532e-16
  - Item:
    - input:
      - radius: 2
      - angle: 3.141592653589793
    - status: valid
    - output: -2
  - Item:
    - input:
      - radius: 2
      - angle: -0.5235987755982988
    - status: valid
    - output: 1.7320508075688774
  - Item:
    - input:
      - radius: 0
      - angle: 1
    - status: valid
    - output: 0
  - Item:
    - input:
      - radius: 0
      - angle: 0.5235987755982988
    - status: valid
    - output: 0
  - Item:
    - input:
      - radius: 3
      - angle: 0.5235987755982988
    - status: valid
    - output: 2.598076211353316
  - Item:
    - input:
      - radius: -1
      - angle: 0.5235987755982988
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 4
      - angle: 0.5235987755982988
    - status: invalid_parameters
  - Item:
    - input:
      - radius: true
      - angle: 0.5235987755982988
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 0.5235987755982988
    - status: invalid_parameters
  - Item:
    - input:
      - radius: null
      - angle: 0.5235987755982988
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: -3.141592653589793
    - status: valid
    - output: -2
  - Item:
    - input:
      - radius: 2
      - angle: 3.141592653589793
    - status: valid
    - output: -2
  - Item:
    - input:
      - radius: 2
      - angle: -4.141592653589793
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 4.141592653589793
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: true
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: 2
    - status: invalid_parameters
  - Item:
    - input:
      - radius: 2
      - angle: null
    - status: invalid_parameters
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - Radius is 0–3 metres and the chosen angle is −π to π radians, measured counterclockwise from the positive horizontal axis. Both endpoint angles describe the same ray. At radius zero every angle represents the origin; an inverse angle is not uniquely defined there. Primary output is horizontal coordinate, not radius or total distance.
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
  - prompt: How does a turning arm change horizontal and vertical position?
  - answer: Polar coordinates describe a plane point by a nonnegative radius and an angle representative. Measured counterclockwise from the positive horizontal axis, its Cartesian coordinates are radius times cosine and radius times sine. This changes the coordinate description, not the point itself. Angles differing by a full turn describe the same direction. At zero radius every angle represents the origin, so an inverse angle is not unique.

## Applications

- Item:
  - context: Locating an inspection-arm endpoint
  - mapping: Convert the stated counterclockwise radian angle and metre radius into two Cartesian projections.
  - limitations: The arm is idealized and perfectly rigid; no positioning error is modeled.
  - evidence kind: constructed_example
  - example ref: math:example:polar-coordinate:case-1
- Item:
  - context: Plotting a radial instrument reading
  - mapping: Specify the angular origin and direction before converting radius and angle.
  - limitations: Compass bearings use a different angular convention unless explicitly converted.
  - evidence kind: constructed_example
  - example ref: math:example:polar-coordinate:case-2

## Source Refs

- source:measurement-geometry:polar-coordinate

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Original local quantitative introduction with five worked examples, two measured views and scoped reference readers.

## Referenced source registry

- Source ID: source:measurement-geometry:polar-coordinate. [Original offline derivation: Polar coordinates and Cartesian projections](). Locator: content/cards/polar-coordinate.json; src/measurement-geometry.js; tools/measurement_geometry_reference.py. Verification: unverified-offline. Rights: Original fictional scenarios, calculations and code-native diagrams; no external source material reproduced.
