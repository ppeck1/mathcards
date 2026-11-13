---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:analytic-geometry", "id": "math:concept:analytic-geometry", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:analytic-geometry", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6a555d139d03e1ae48e3f3af7af7f37d2ef1d64f11c9c13307151c3451f001ea"}, "purpose": "How can an equation specify a shape, and equations together locate an intersection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6a555d139d03e1ae48e3f3af7af7f37d2ef1d64f11c9c13307151c3451f001ea", "status": "draft", "title": "Analytic geometry", "topics": ["mathematics", "geometry", "analytic geometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Analytic geometry

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:analytic-geometry; revision 0.1.0-draft. Setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions. Expression: $x^2+y^2=25,\quad y=3\implies x=\pm4$. Conditions required for a defined value (a case may test their violation): The coordinate plane is Euclidean with perpendicular axes and equal scale. The line slope formula requires different horizontal coordinates. Intersections must satisfy all relevant equations. A circle radius is positive in the examples. Scope: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.

## Schema Version

0.1.0

## Id

math:concept:analytic-geometry

## Slug

analytic-geometry

## Type

concept

## Title

Analytic geometry

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- analytic geometry

## Branches

- geometry

## Expressive Job

- describe
- relate
- reason

## Purpose

How can an equation specify a shape, and equations together locate an intersection?

## Meaning

Analytic geometry describes geometric points by coordinates and shapes by equations or inequalities. Solving equations simultaneously finds common points. An equation defines a locus in a specified coordinate space, so algebraic candidates must be checked in every defining equation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-model
  - math:concept:quadratic-equation
- depth:
  []

## Definition

- setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
- formal latex: x^2+y^2=25,\quad y=3\implies x=\pm4
- signature:
  - x: horizontal Cartesian coordinate
  - y: vertical Cartesian coordinate
  - m: slope of the nonvertical line example
  - b: vertical intercept of that line
  - P: a point being tested for locus membership
  - C: center of a specified circle
  - r: positive circle radius
  - \pm: both positive and negative choices
- conditions:
  - The coordinate plane is Euclidean with perpendicular axes and equal scale.
  - The line slope formula requires different horizontal coordinates.
  - Intersections must satisfy all relevant equations.
  - A circle radius is positive in the examples.
- domain notes: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:analytic-geometry

## Grammar

- pronunciation: Analytic geometry
- expression latex: x^2+y^2=25,\quad y=3\implies x=\pm4
- formation rule: Analytic geometry describes geometric points by coordinates and shapes by equations or inequalities. Solving equations simultaneously finds common points. An equation defines a locus in a specified coordinate space, so algebraic candidates must be checked in every defining equation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: horizontal Cartesian coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: vertical Cartesian coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: slope of the nonvertical line example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: vertical intercept of that line
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: a point being tested for locus membership
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C
    - role: center of a specified circle
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: positive circle radius
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \pm
    - role: both positive and negative choices
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:analytic-geometry:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x^2+y^2=25,\quad y=3\implies x=\pm4
      - scope ref: scope:analytic-geometry
  - scopes:
    - Item:
      - id: scope:analytic-geometry
      - kind: guidedConcept
      - domain condition: The coordinate plane is Euclidean with perpendicular axes and equal scale. The line slope formula requires different horizontal coordinates. Intersections must satisfy all relevant equations. A circle radius is positive in the examples.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.

## Properties

- Item:
  - claim: The circle has radius five and is centered at the origin.
  - status: author-derived guided explanation; review pending
  - conditions: The coordinate plane is Euclidean with perpendicular axes and equal scale. The line slope formula requires different horizontal coordinates. Intersections must satisfy all relevant equations. A circle radius is positive in the examples.
  - derivation: x^2+y^2=25,\quad y=3
- Item:
  - claim: Substitute the track height into the circle equation.
  - status: author-derived guided explanation; review pending
  - conditions: The coordinate plane is Euclidean with perpendicular axes and equal scale. The line slope formula requires different horizontal coordinates. Intersections must satisfy all relevant equations. A circle radius is positive in the examples.
  - derivation: x^2+9=25\implies x^2=16
- Item:
  - claim: Both signs give actual intersections.
  - status: author-derived guided explanation; review pending
  - conditions: The coordinate plane is Euclidean with perpendicular axes and equal scale. The line slope formula requires different horizontal coordinates. Intersections must satisfy all relevant equations. A circle radius is positive in the examples.
  - derivation: (-4,3),\ (4,3)

## Examples

- Item:
  - id: math:example:analytic-geometry:case-1
  - title: A line through two marks
  - role: original_guided_example
  - question: A line through two marks
  - setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
  - assumptions:
    - Use exactly the stated case givens: Points are (0,1) and (2,5).
  - inputs:
    - description: Points are (0,1) and (2,5).
  - steps:
    - Item:
      - index: 1
      - expression: m=(5-1)/(2-0)=2,\quad b=1
      - reason: Calculate slope and use the first point for the intercept.
    - Item:
      - index: 2
      - expression: y=2x+1
      - reason: Both marks satisfy this nonvertical line equation.
  - result:
    - conclusion: y=2x+1
  - interpretation: Both marks satisfy this nonvertical line equation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: y=2x+1
  - limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The coordinate plane is Euclidean with perpendicular axes and equal scale.
    - The line slope formula requires different horizontal coordinates.
    - Intersections must satisfy all relevant equations.
    - A circle radius is positive in the examples.
- Item:
  - id: math:example:analytic-geometry:case-2
  - title: Circle and horizontal track
  - role: original_guided_example
  - question: Circle and horizontal track
  - setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
  - assumptions:
    - Use exactly the stated case givens: Solve x squared + y squared = 25 together with y = 3.
  - inputs:
    - description: Solve x squared + y squared = 25 together with y = 3.
  - steps:
    - Item:
      - index: 1
      - expression: x^2=25-3^2=16
      - reason: Substitute then solve both square-root signs.
    - Item:
      - index: 2
      - expression: (x,y)\in\{(-4,3),(4,3)\}
      - reason: The two intersections have the same height and opposite horizontal coordinates.
  - result:
    - conclusion: (x,y)\in\{(-4,3),(4,3)\}
  - interpretation: The two intersections have the same height and opposite horizontal coordinates.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (x,y)\in\{(-4,3),(4,3)\}
  - limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The coordinate plane is Euclidean with perpendicular axes and equal scale.
    - The line slope formula requires different horizontal coordinates.
    - Intersections must satisfy all relevant equations.
    - A circle radius is positive in the examples.
- Item:
  - id: math:example:analytic-geometry:case-3
  - title: A curved locus
  - role: original_guided_example
  - question: A curved locus
  - setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
  - assumptions:
    - Use exactly the stated case givens: Use parabola y = x squared at x = -2 and x = 2.
  - inputs:
    - description: Use parabola y = x squared at x = -2 and x = 2.
  - steps:
    - Item:
      - index: 1
      - expression: (-2)^2=2^2=4
      - reason: Evaluate the defining equation at each input.
    - Item:
      - index: 2
      - expression: (-2,4),\ (2,4)\text{ lie on }y=x^2
      - reason: The paired points illustrate reflection symmetry about the vertical axis.
  - result:
    - conclusion: (-2,4),\ (2,4)\text{ lie on }y=x^2
  - interpretation: The paired points illustrate reflection symmetry about the vertical axis.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (-2,4),\ (2,4)\text{ lie on }y=x^2
  - limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The coordinate plane is Euclidean with perpendicular axes and equal scale.
    - The line slope formula requires different horizontal coordinates.
    - Intersections must satisfy all relevant equations.
    - A circle radius is positive in the examples.
- Item:
  - id: math:example:analytic-geometry:case-4
  - title: Two line constraints
  - role: original_guided_example
  - question: Two line constraints
  - setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
  - assumptions:
    - Use exactly the stated case givens: Solve y = x and y = 2 - x.
  - inputs:
    - description: Solve y = x and y = 2 - x.
  - steps:
    - Item:
      - index: 1
      - expression: x=2-x\implies2x=2
      - reason: Equate the two expressions for the same y coordinate.
    - Item:
      - index: 2
      - expression: (x,y)=(1,1)
      - reason: This point satisfies both straight-line equations.
  - result:
    - conclusion: (x,y)=(1,1)
  - interpretation: This point satisfies both straight-line equations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (x,y)=(1,1)
  - limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The coordinate plane is Euclidean with perpendicular axes and equal scale.
    - The line slope formula requires different horizontal coordinates.
    - Intersections must satisfy all relevant equations.
    - A circle radius is positive in the examples.
- Item:
  - id: math:example:analytic-geometry:case-5
  - title: A shifted circle
  - role: original_guided_example
  - question: A shifted circle
  - setting: A drawing machine needs points lying on both a circular guide and a horizontal track. Solve for their coordinates, then substitute them back into both instructions.
  - assumptions:
    - Use exactly the stated case givens: Circle center C=(2,-1), radius r=3; test P=(5,-1).
  - inputs:
    - description: Circle center C=(2,-1), radius r=3; test P=(5,-1).
  - steps:
    - Item:
      - index: 1
      - expression: (5-2)^2+(-1+1)^2=9
      - reason: Substitute the coordinates into the shifted distance equation.
    - Item:
      - index: 2
      - expression: P\text{ satisfies }(x-2)^2+(y+1)^2=9
      - reason: The point is three units horizontally from the center.
  - result:
    - conclusion: P\text{ satisfies }(x-2)^2+(y+1)^2=9
  - interpretation: The point is three units horizontally from the center.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: P\text{ satisfies }(x-2)^2+(y+1)^2=9
  - limits: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The coordinate plane is Euclidean with perpendicular axes and equal scale.
    - The line slope formula requires different horizontal coordinates.
    - Intersections must satisfy all relevant equations.
    - A circle radius is positive in the examples.

## Glossary

- Item:
  - id: local-preparation-analytic-geometry-locus
  - title: Locus
  - definition: The set of points satisfying specified geometric or algebraic conditions.
  - example: x squared + y squared = 25 defines a circle in this plane.
  - symbols:
    []
- Item:
  - id: local-preparation-analytic-geometry-simultaneous-equations
  - title: Simultaneous equations
  - definition: Equations required to hold for the same unknown values.
  - example: A circle and a track impose two equations on one point.
  - symbols:
    []
- Item:
  - id: local-preparation-analytic-geometry-cartesian-coordinates
  - title: Cartesian coordinates
  - definition: Coordinates relative to perpendicular axes with specified units.
  - example: The point (4,3) has horizontal coordinate four and vertical coordinate three.
  - symbols:
    []
- Item:
  - id: local-preparation-analytic-geometry-line-intercept
  - title: Line intercept
  - definition: The value where a nonvertical line meets the vertical axis.
  - example: The intercept is one in y = 2x + 1.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:linear-model
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:quadratic-equation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:analytic-geometry
- renderer id: analytic-geometry-visual-model
- renderer version: 1
- model id: analytic-geometry-visual-model
- model revision: 1
- expression id: ast:analytic-geometry:expression
- interaction status: implemented
- mode: guided
- description: Guided explanation and relationship map. Choose one of five worked examples and a reasoning stage. These controls do not numerically vary a mathematical quantity.
- controls:
  - Item:
    - id: stage
    - type: number
    - default: 1
    - min: 1
    - max: 3
    - step: 1
  - Item:
    - id: example
    - type: enum
    - default: case-1
    - values:
      - case-1
      - case-2
      - case-3
      - case-4
      - case-5
    - value labels:
      - case-1: A line through two marks
      - case-2: Circle and horizontal track
      - case-3: A curved locus
      - case-4: Two line constraints
      - case-5: A shifted circle
- expected cases:
  - Item:
    - input:
      - stage: 1
      - example: case-1
    - status: valid
    - output: 1
  - Item:
    - input:
      - stage: 2
      - example: case-1
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 3
      - example: case-1
    - status: valid
    - output: 3
  - Item:
    - input:
      - stage: 2
      - example: case-2
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-3
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-4
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-5
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 0
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 4
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1.5
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: true
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: null
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: case-0
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: null
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: true
    - status: invalid_parameters
- invariants:
  - The three stages change emphasis without changing the mathematical claim.
  - Output is lesson progress, not a mathematical result.
- limits:
  - A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - Navigation fixtures do not independently verify the mathematics of worked examples.
- fallback: Read the story, formulas, five worked examples and labeled relationship list without animation.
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
  - prompt: How can an equation specify a shape, and equations together locate an intersection?
  - answer: Analytic geometry describes geometric points by coordinates and shapes by equations or inequalities. Solving equations simultaneously finds common points. An equation defines a locus in a specified coordinate space, so algebraic candidates must be checked in every defining equation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A line through two marks
  - mapping: Both marks satisfy this nonvertical line equation.
  - limitations: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - evidence kind: constructed_example
  - example ref: math:example:analytic-geometry:case-1
- Item:
  - context: Circle and horizontal track
  - mapping: The two intersections have the same height and opposite horizontal coordinates.
  - limitations: A plotted curve alone is not a proof of every intersection. General implicit curves may be singular or fail to be graphs of a single-valued function.
  - evidence kind: constructed_example
  - example ref: math:example:analytic-geometry:case-2

## Source Refs

- source:local-completion:analytic-geometry

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:analytic-geometry. [Original offline authoring: Analytic geometry](). Locator: content/planning/local-math-preparation-completion.json · analytic-geometry. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
