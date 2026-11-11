---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:trigonometry", "id": "math:concept:trigonometry", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:trigonometry", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9c108c18522f36f0a948d836f5eaa0cb608f9c378f4755c8174a88941d271158"}, "purpose": "How does a rotating arm divide its length between horizontal reach and height?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9c108c18522f36f0a948d836f5eaa0cb608f9c378f4755c8174a88941d271158", "status": "draft", "title": "Trigonometry", "topics": ["mathematics", "geometry", "trigonometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Trigonometry

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:trigonometry; revision 0.1.0-draft. Setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job. Expression: $d=L\cos\theta,\quad h=L\sin\theta,\quad\tan\theta=\sin\theta/\cos\theta$. Conditions required for a defined value (a case may test their violation): Angles are in radians. The floor model is Euclidean. Tangent requires cosine not equal to zero. Right-triangle ratios refer to the selected acute angle. Scope: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.

## Schema Version

0.1.0

## Id

math:concept:trigonometry

## Slug

trigonometry

## Type

concept

## Title

Trigonometry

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

- trigonometry

## Branches

- geometry

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a rotating arm divide its length between horizontal reach and height?

## Meaning

Sine and cosine give the vertical and horizontal coordinates of a unit-circle point at a declared angle. In a right triangle they become opposite-over-hypotenuse and adjacent-over-hypotenuse ratios. Tangent is their ratio where cosine is nonzero.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:pythagorean-theorem
  - math:concept:circle-measurement
- depth:
  []

## Definition

- setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
- formal latex: d=L\cos\theta,\quad h=L\sin\theta,\quad\tan\theta=\sin\theta/\cos\theta
- signature:
  - L: positive arm length
  - d: signed horizontal reach
  - h: vertical height in the stated first-quadrant examples
  - \theta: angle measured counterclockwise from the positive horizontal axis
  - \sin: unit-circle vertical-coordinate function
  - \cos: unit-circle horizontal-coordinate function
  - \tan: sine divided by cosine where cosine is nonzero
  - \pi: circle constant; pi radians is a half-turn
- conditions:
  - Angles are in radians.
  - The floor model is Euclidean.
  - Tangent requires cosine not equal to zero.
  - Right-triangle ratios refer to the selected acute angle.
- domain notes: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:trigonometry

## Grammar

- pronunciation: Trigonometry
- expression latex: d=L\cos\theta,\quad h=L\sin\theta,\quad\tan\theta=\sin\theta/\cos\theta
- formation rule: Sine and cosine give the vertical and horizontal coordinates of a unit-circle point at a declared angle. In a right triangle they become opposite-over-hypotenuse and adjacent-over-hypotenuse ratios. Tangent is their ratio where cosine is nonzero.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: L
    - role: positive arm length
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: d
    - role: signed horizontal reach
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: vertical height in the stated first-quadrant examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \theta
    - role: angle measured counterclockwise from the positive horizontal axis
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sin
    - role: unit-circle vertical-coordinate function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \cos
    - role: unit-circle horizontal-coordinate function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \tan
    - role: sine divided by cosine where cosine is nonzero
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \pi
    - role: circle constant; pi radians is a half-turn
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:trigonometry:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: d=L\cos\theta,\quad h=L\sin\theta,\quad\tan\theta=\sin\theta/\cos\theta
      - scope ref: scope:trigonometry
  - scopes:
    - Item:
      - id: scope:trigonometry
      - kind: guidedConcept
      - domain condition: Angles are in radians. The floor model is Euclidean. Tangent requires cosine not equal to zero. Right-triangle ratios refer to the selected acute angle.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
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
  - claim: An angle pi over six turns the arm thirty degrees from horizontal.
  - status: author-derived guided explanation; review pending
  - conditions: Angles are in radians. The floor model is Euclidean. Tangent requires cosine not equal to zero. Right-triangle ratios refer to the selected acute angle.
  - derivation: \theta=\pi/6
- Item:
  - claim: The unit-circle ratios scale with arm length.
  - status: author-derived guided explanation; review pending
  - conditions: Angles are in radians. The floor model is Euclidean. Tangent requires cosine not equal to zero. Right-triangle ratios refer to the selected acute angle.
  - derivation: d=10(\sqrt3/2),\quad h=10(1/2)
- Item:
  - claim: The two projected components satisfy the right-triangle identity.
  - status: author-derived guided explanation; review pending
  - conditions: Angles are in radians. The floor model is Euclidean. Tangent requires cosine not equal to zero. Right-triangle ratios refer to the selected acute angle.
  - derivation: d^2+h^2=75+25=100=L^2

## Examples

- Item:
  - id: math:example:trigonometry:case-1
  - title: Arm along the floor
  - role: original_guided_example
  - question: Arm along the floor
  - setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
  - assumptions:
    - Use exactly the stated case givens: L = 10 and theta = 0.
  - inputs:
    - description: L = 10 and theta = 0.
  - steps:
    - Item:
      - index: 1
      - expression: \cos0=1,\quad\sin0=0
      - reason: Scale the unit-circle coordinates.
    - Item:
      - index: 2
      - expression: d=10,\quad h=0
      - reason: All the length is horizontal.
  - result:
    - conclusion: d=10,\quad h=0
  - interpretation: All the length is horizontal.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d=10,\quad h=0
  - limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - The floor model is Euclidean.
    - Tangent requires cosine not equal to zero.
    - Right-triangle ratios refer to the selected acute angle.
- Item:
  - id: math:example:trigonometry:case-2
  - title: A one-sixth-pi angle
  - role: original_guided_example
  - question: A one-sixth-pi angle
  - setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
  - assumptions:
    - Use exactly the stated case givens: L = 10 and theta = pi/6.
  - inputs:
    - description: L = 10 and theta = pi/6.
  - steps:
    - Item:
      - index: 1
      - expression: \cos(\pi/6)=\sqrt3/2,\quad\sin(\pi/6)=1/2
      - reason: Apply the exact first-quadrant ratios.
    - Item:
      - index: 2
      - expression: d=5\sqrt3,\quad h=5
      - reason: The height is half the arm length.
  - result:
    - conclusion: d=5\sqrt3,\quad h=5
  - interpretation: The height is half the arm length.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d=5\sqrt3,\quad h=5
  - limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - The floor model is Euclidean.
    - Tangent requires cosine not equal to zero.
    - Right-triangle ratios refer to the selected acute angle.
- Item:
  - id: math:example:trigonometry:case-3
  - title: Equal projections
  - role: original_guided_example
  - question: Equal projections
  - setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
  - assumptions:
    - Use exactly the stated case givens: L = 10 and theta = pi/4.
  - inputs:
    - description: L = 10 and theta = pi/4.
  - steps:
    - Item:
      - index: 1
      - expression: \sin(\pi/4)=\cos(\pi/4)=\sqrt2/2
      - reason: Scale both equal unit-circle components.
    - Item:
      - index: 2
      - expression: d=h=5\sqrt2
      - reason: The equal projections are shorter than the full arm.
  - result:
    - conclusion: d=h=5\sqrt2
  - interpretation: The equal projections are shorter than the full arm.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d=h=5\sqrt2
  - limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - The floor model is Euclidean.
    - Tangent requires cosine not equal to zero.
    - Right-triangle ratios refer to the selected acute angle.
- Item:
  - id: math:example:trigonometry:case-4
  - title: A vertical arm
  - role: original_guided_example
  - question: A vertical arm
  - setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
  - assumptions:
    - Use exactly the stated case givens: L = 10 and theta = pi/2.
  - inputs:
    - description: L = 10 and theta = pi/2.
  - steps:
    - Item:
      - index: 1
      - expression: \cos(\pi/2)=0,\quad\sin(\pi/2)=1
      - reason: Check the zero denominator before forming tangent.
    - Item:
      - index: 2
      - expression: d=0,\quad h=10,\quad\tan(\pi/2)\text{ undefined}
      - reason: The projection is defined even though the tangent ratio is not.
  - result:
    - conclusion: d=0,\quad h=10,\quad\tan(\pi/2)\text{ undefined}
  - interpretation: The projection is defined even though the tangent ratio is not.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d=0,\quad h=10,\quad\tan(\pi/2)\text{ undefined}
  - limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - The floor model is Euclidean.
    - Tangent requires cosine not equal to zero.
    - Right-triangle ratios refer to the selected acute angle.
- Item:
  - id: math:example:trigonometry:case-5
  - title: A measured right triangle
  - role: original_guided_example
  - question: A measured right triangle
  - setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
  - assumptions:
    - Use exactly the stated case givens: Opposite side 3, adjacent side 4, hypotenuse 5 for acute theta.
  - inputs:
    - description: Opposite side 3, adjacent side 4, hypotenuse 5 for acute theta.
  - steps:
    - Item:
      - index: 1
      - expression: \sin\theta=3/5,\quad\cos\theta=4/5
      - reason: Divide the two normalized projections.
    - Item:
      - index: 2
      - expression: \tan\theta=(3/5)/(4/5)=3/4
      - reason: The same ratios describe an arm of any proportional size.
  - result:
    - conclusion: \tan\theta=(3/5)/(4/5)=3/4
  - interpretation: The same ratios describe an arm of any proportional size.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \tan\theta=(3/5)/(4/5)=3/4
  - limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Angles are in radians.
    - The floor model is Euclidean.
    - Tangent requires cosine not equal to zero.
    - Right-triangle ratios refer to the selected acute angle.

## Glossary

- Item:
  - id: local-preparation-trigonometry-radian
  - title: Radian
  - definition: The angle unit given by arc length divided by circle radius.
  - example: A half-turn is pi radians.
  - symbols:
    []
- Item:
  - id: local-preparation-trigonometry-sine
  - title: Sine
  - definition: The vertical unit-circle coordinate for a specified angle.
  - example: Sine of pi/6 is one half.
  - symbols:
    []
- Item:
  - id: local-preparation-trigonometry-cosine
  - title: Cosine
  - definition: The horizontal unit-circle coordinate for a specified angle.
  - example: Cosine of zero is one.
  - symbols:
    []
- Item:
  - id: local-preparation-trigonometry-tangent
  - title: Tangent
  - definition: The quotient of sine by cosine wherever cosine is nonzero.
  - example: A three-four-five triangle gives tangent three quarters at the selected angle.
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
  - target: math:concept:pythagorean-theorem
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:circle-measurement
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:trigonometry
- renderer id: trigonometry-visual-model
- renderer version: 1
- model id: trigonometry-visual-model
- model revision: 1
- expression id: ast:trigonometry:expression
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
      - case-1: Arm along the floor
      - case-2: A one-sixth-pi angle
      - case-3: Equal projections
      - case-4: A vertical arm
      - case-5: A measured right triangle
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
  - The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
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
  - prompt: How does a rotating arm divide its length between horizontal reach and height?
  - answer: Sine and cosine give the vertical and horizontal coordinates of a unit-circle point at a declared angle. In a right triangle they become opposite-over-hypotenuse and adjacent-over-hypotenuse ratios. Tangent is their ratio where cosine is nonzero.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Arm along the floor
  - mapping: All the length is horizontal.
  - limitations: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - evidence kind: constructed_example
  - example ref: math:example:trigonometry:case-1
- Item:
  - context: A one-sixth-pi angle
  - mapping: The height is half the arm length.
  - limitations: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
  - evidence kind: constructed_example
  - example ref: math:example:trigonometry:case-2

## Source Refs

- source:local-completion:trigonometry

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:trigonometry. [Original offline authoring: Trigonometry](). Locator: content/planning/local-math-preparation-completion.json · trigonometry. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
