---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:vector-calculus", "id": "math:concept:vector-calculus", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vector-calculus", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "09d45c44db807e4069040fabcc1fe4f550a9dc69dfb06b222728992acbf2bc06"}, "purpose": "How do a field’s uphill direction, local expansion, and local turning differ?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "09d45c44db807e4069040fabcc1fe4f550a9dc69dfb06b222728992acbf2bc06", "status": "draft", "title": "Vector calculus", "topics": ["mathematics", "analysis", "vector calculus"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Vector calculus

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:vector-calculus; revision 0.1.0-draft. Setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location. Expression: $\nabla\phi=(\partial\phi/\partial x,\partial\phi/\partial y),\quad\nabla\cdot F=\partial F_1/\partial x+\partial F_2/\partial y$. Conditions required for a defined value (a case may test their violation): Fields have continuous first partial derivatives on an open region containing the calculation points. The coordinates are Cartesian and the metric Euclidean. For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential. A scalar potential and an independently chosen flow field are different model inputs. Scope: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.

## Schema Version

0.1.0

## Id

math:concept:vector-calculus

## Slug

vector-calculus

## Type

concept

## Title

Vector calculus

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

- vector calculus

## Branches

- analysis

## Expressive Job

- describe
- relate
- reason

## Purpose

How do a field’s uphill direction, local expansion, and local turning differ?

## Meaning

Vector calculus differentiates scalar and vector fields over space. Where a gradient is nonzero, its direction gives the fastest scalar increase in the Euclidean metric. Divergence measures local outflow density, while the planar curl component measures local circulation density. These operations answer different questions about a specified field.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:partial-derivative
  - math:concept:vector-field
  - math:concept:calculus
- depth:
  []

## Definition

- setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
- formal latex: \nabla\phi=(\partial\phi/\partial x,\partial\phi/\partial y),\quad\nabla\cdot F=\partial F_1/\partial x+\partial F_2/\partial y
- signature:
  - x: horizontal Euclidean coordinate
  - y: vertical Euclidean coordinate
  - φ: declared scalar potential function
  - F: declared planar vector field
  - F 1: horizontal component of F
  - F 2: vertical component of F
  - G: rotational example field
  - G 1: horizontal component of G
  - G 2: vertical component of G
  - H: constant example field
  - C: piecewise continuously differentiable path with the specified endpoints
  - \partial: partial derivative with respect to the indicated coordinate
  - \nabla: Euclidean spatial derivative operator; gradient on a scalar
  - \nabla\cdot F: divergence of the vector field F
  - dr: vector path differential in the line integral
  - \mathrm{curl} z: out-of-plane scalar curl component of a planar field
  - H 1: horizontal component of the constant vector field H
  - H 2: vertical component of H
- conditions:
  - Fields have continuous first partial derivatives on an open region containing the calculation points.
  - The coordinates are Cartesian and the metric Euclidean.
  - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
  - A scalar potential and an independently chosen flow field are different model inputs.
- domain notes: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:vector-calculus

## Grammar

- pronunciation: Vector calculus
- expression latex: \nabla\phi=(\partial\phi/\partial x,\partial\phi/\partial y),\quad\nabla\cdot F=\partial F_1/\partial x+\partial F_2/\partial y
- formation rule: Vector calculus differentiates scalar and vector fields over space. Where a gradient is nonzero, its direction gives the fastest scalar increase in the Euclidean metric. Divergence measures local outflow density, while the planar curl component measures local circulation density. These operations answer different questions about a specified field.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: horizontal Euclidean coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: vertical Euclidean coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: φ
    - role: declared scalar potential function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: declared planar vector field
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F_1
    - role: horizontal component of F
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F_2
    - role: vertical component of F
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: G
    - role: rotational example field
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: G_1
    - role: horizontal component of G
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: G_2
    - role: vertical component of G
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H
    - role: constant example field
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C
    - role: piecewise continuously differentiable path with the specified endpoints
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \partial
    - role: partial derivative with respect to the indicated coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \nabla
    - role: Euclidean spatial derivative operator; gradient on a scalar
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \nabla\cdot F
    - role: divergence of the vector field F
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: dr
    - role: vector path differential in the line integral
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathrm{curl}_z
    - role: out-of-plane scalar curl component of a planar field
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H_1
    - role: horizontal component of the constant vector field H
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H_2
    - role: vertical component of H
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:vector-calculus:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \nabla\phi=(\partial\phi/\partial x,\partial\phi/\partial y),\quad\nabla\cdot F=\partial F_1/\partial x+\partial F_2/\partial y
      - scope ref: scope:vector-calculus
  - scopes:
    - Item:
      - id: scope:vector-calculus
      - kind: guidedConcept
      - domain condition: Fields have continuous first partial derivatives on an open region containing the calculation points. The coordinates are Cartesian and the metric Euclidean. For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential. A scalar potential and an independently chosen flow field are different model inputs.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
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
  - claim: Potential phi = x squared + y squared has a gradient at every point.
  - status: author-derived guided explanation; review pending
  - conditions: Fields have continuous first partial derivatives on an open region containing the calculation points. The coordinates are Cartesian and the metric Euclidean. For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential. A scalar potential and an independently chosen flow field are different model inputs.
  - derivation: \phi(x,y)=x^2+y^2,\quad\nabla\phi=(2x,2y)
- Item:
  - claim: Field F=(x,y) expands locally with constant divergence.
  - status: author-derived guided explanation; review pending
  - conditions: Fields have continuous first partial derivatives on an open region containing the calculation points. The coordinates are Cartesian and the metric Euclidean. For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential. A scalar potential and an independently chosen flow field are different model inputs.
  - derivation: \nabla\cdot F=1+1=2
- Item:
  - claim: A different field G=(-y,x) has nonzero planar curl.
  - status: author-derived guided explanation; review pending
  - conditions: Fields have continuous first partial derivatives on an open region containing the calculation points. The coordinates are Cartesian and the metric Euclidean. For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential. A scalar potential and an independently chosen flow field are different model inputs.
  - derivation: \partial G_2/\partial x-\partial G_1/\partial y=1-(-1)=2

## Examples

- Item:
  - id: math:example:vector-calculus:case-1
  - title: Find the uphill vector
  - role: original_guided_example
  - question: Find the uphill vector
  - setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
  - assumptions:
    - Use exactly the stated case givens: φ(x,y)=x squared + y squared at point (1,2).
  - inputs:
    - description: φ(x,y)=x squared + y squared at point (1,2).
  - steps:
    - Item:
      - index: 1
      - expression: \nabla\phi(x,y)=(2x,2y)
      - reason: Differentiate each coordinate and substitute the point.
    - Item:
      - index: 2
      - expression: \nabla\phi(1,2)=(2,4)
      - reason: This vector specifies the local steepest-increase direction; it is not the scalar potential value five.
  - result:
    - conclusion: \nabla\phi(1,2)=(2,4)
  - interpretation: This vector specifies the local steepest-increase direction; it is not the scalar potential value five.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \nabla\phi(1,2)=(2,4)
  - limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fields have continuous first partial derivatives on an open region containing the calculation points.
    - The coordinates are Cartesian and the metric Euclidean.
    - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
    - A scalar potential and an independently chosen flow field are different model inputs.
- Item:
  - id: math:example:vector-calculus:case-2
  - title: An expanding field
  - role: original_guided_example
  - question: An expanding field
  - setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
  - assumptions:
    - Use exactly the stated case givens: F(x,y)=(x,y).
  - inputs:
    - description: F(x,y)=(x,y).
  - steps:
    - Item:
      - index: 1
      - expression: \partial F_1/\partial x=1,\quad\partial F_2/\partial y=1
      - reason: Add the indicated component derivatives.
    - Item:
      - index: 2
      - expression: \nabla\cdot F=2
      - reason: The local outward flux density is positive.
  - result:
    - conclusion: \nabla\cdot F=2
  - interpretation: The local outward flux density is positive.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \nabla\cdot F=2
  - limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fields have continuous first partial derivatives on an open region containing the calculation points.
    - The coordinates are Cartesian and the metric Euclidean.
    - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
    - A scalar potential and an independently chosen flow field are different model inputs.
- Item:
  - id: math:example:vector-calculus:case-3
  - title: A rotating field
  - role: original_guided_example
  - question: A rotating field
  - setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
  - assumptions:
    - Use exactly the stated case givens: G(x,y)=(-y,x).
  - inputs:
    - description: G(x,y)=(-y,x).
  - steps:
    - Item:
      - index: 1
      - expression: \partial G_2/\partial x=1,\quad\partial G_1/\partial y=-1
      - reason: Subtract cross-component derivatives in the stated order.
    - Item:
      - index: 2
      - expression: \mathrm{curl}_zG=2
      - reason: The positive component indicates the chosen counterclockwise planar orientation.
  - result:
    - conclusion: \mathrm{curl}_zG=2
  - interpretation: The positive component indicates the chosen counterclockwise planar orientation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \mathrm{curl}_zG=2
  - limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fields have continuous first partial derivatives on an open region containing the calculation points.
    - The coordinates are Cartesian and the metric Euclidean.
    - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
    - A scalar potential and an independently chosen flow field are different model inputs.
- Item:
  - id: math:example:vector-calculus:case-4
  - title: Uniform translation
  - role: original_guided_example
  - question: Uniform translation
  - setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
  - assumptions:
    - Use exactly the stated case givens: H(x,y)=(2,0).
  - inputs:
    - description: H(x,y)=(2,0).
  - steps:
    - Item:
      - index: 1
      - expression: \partial H_1/\partial x=\partial H_2/\partial y=\partial H_2/\partial x=\partial H_1/\partial y=0
      - reason: Differentiate the constant components.
    - Item:
      - index: 2
      - expression: \nabla\cdot H=0,\quad\mathrm{curl}_zH=0
      - reason: A nonzero field can have both zero divergence and zero curl.
  - result:
    - conclusion: \nabla\cdot H=0,\quad\mathrm{curl}_zH=0
  - interpretation: A nonzero field can have both zero divergence and zero curl.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \nabla\cdot H=0,\quad\mathrm{curl}_zH=0
  - limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fields have continuous first partial derivatives on an open region containing the calculation points.
    - The coordinates are Cartesian and the metric Euclidean.
    - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
    - A scalar potential and an independently chosen flow field are different model inputs.
- Item:
  - id: math:example:vector-calculus:case-5
  - title: Accumulate a potential gradient
  - role: original_guided_example
  - question: Accumulate a potential gradient
  - setting: A workshop floor has a declared scalar potential and several alternative flow fields. Keep their maps in the same coordinate space while distinguishing a scalar landscape from a vector pointing at every location.
  - assumptions:
    - Use exactly the stated case givens: φ(x,y)=x+y; path C goes from (0,0) to (2,3).
  - inputs:
    - description: φ(x,y)=x+y; path C goes from (0,0) to (2,3).
  - steps:
    - Item:
      - index: 1
      - expression: \nabla\phi=(1,1),\quad\phi(2,3)-\phi(0,0)=5
      - reason: Apply the gradient line-integral theorem under the stated path conditions.
    - Item:
      - index: 2
      - expression: \int_C\nabla\phi\cdot dr=5
      - reason: For this continuously differentiable global potential, the line integral depends only on the endpoints.
  - result:
    - conclusion: \int_C\nabla\phi\cdot dr=5
  - interpretation: For this continuously differentiable global potential, the line integral depends only on the endpoints.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \int_C\nabla\phi\cdot dr=5
  - limits: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Fields have continuous first partial derivatives on an open region containing the calculation points.
    - The coordinates are Cartesian and the metric Euclidean.
    - For the potential line-integral example, the entire piecewise smooth path lies in the domain of the stated scalar potential.
    - A scalar potential and an independently chosen flow field are different model inputs.

## Glossary

- Item:
  - id: local-preparation-vector-calculus-scalar-field
  - title: Scalar field
  - definition: A real-valued quantity assigned to each point of a region.
  - example: φ(x,y)=x squared + y squared is a scalar field.
  - symbols:
    []
- Item:
  - id: local-preparation-vector-calculus-gradient
  - title: Gradient
  - definition: The vector of scalar partial derivatives in Cartesian Euclidean coordinates.
  - example: The gradient of x squared + y squared is (2x,2y).
  - symbols:
    []
- Item:
  - id: local-preparation-vector-calculus-divergence
  - title: Divergence
  - definition: The sum of the derivatives of matching vector components with respect to their coordinates.
  - example: The planar field (x,y) has divergence two.
  - symbols:
    []
- Item:
  - id: local-preparation-vector-calculus-planar-curl-component
  - title: Planar curl component
  - definition: The cross-component derivative difference measuring oriented local circulation density.
  - example: The field (-y,x) has curl component two.
  - symbols:
    []
- Item:
  - id: local-preparation-vector-calculus-line-integral
  - title: Line integral
  - definition: Accumulation of a field along an oriented path, with the integrand and differential specified.
  - example: A gradient dotted with the path differential integrates to the potential endpoint difference.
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
  - target: math:concept:partial-derivative
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:vector-field
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:calculus
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:vector-calculus
- renderer id: vector-calculus-visual-model
- renderer version: 1
- model id: vector-calculus-visual-model
- model revision: 1
- expression id: ast:vector-calculus:expression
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
      - case-1: Find the uphill vector
      - case-2: An expanding field
      - case-3: A rotating field
      - case-4: Uniform translation
      - case-5: Accumulate a potential gradient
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
  - A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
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
  - prompt: How do a field’s uphill direction, local expansion, and local turning differ?
  - answer: Vector calculus differentiates scalar and vector fields over space. Where a gradient is nonzero, its direction gives the fastest scalar increase in the Euclidean metric. Divergence measures local outflow density, while the planar curl component measures local circulation density. These operations answer different questions about a specified field.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Find the uphill vector
  - mapping: This vector specifies the local steepest-increase direction; it is not the scalar potential value five.
  - limitations: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - evidence kind: constructed_example
  - example ref: math:example:vector-calculus:case-1
- Item:
  - context: An expanding field
  - mapping: The local outward flux density is positive.
  - limitations: A zero curl does not imply a global potential without domain conditions. No general divergence or Stokes theorem is proved, and no measured physical flow is inferred from these invented fields.
  - evidence kind: constructed_example
  - example ref: math:example:vector-calculus:case-2

## Source Refs

- source:local-completion:vector-calculus

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:vector-calculus. [Original offline authoring: Vector calculus](). Locator: content/planning/local-math-preparation-completion.json · vector-calculus. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
