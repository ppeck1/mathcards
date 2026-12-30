---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:calculus", "id": "math:concept:calculus", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:calculus", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "329e6d3a8f0390983b02722455c5f790646008bf42d41de1543311caeb44975c"}, "purpose": "How are an instantaneous rate and an accumulated change connected?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "329e6d3a8f0390983b02722455c5f790646008bf42d41de1543311caeb44975c", "status": "draft", "title": "Calculus", "topics": ["mathematics", "analysis", "calculus"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Calculus

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:calculus; revision 0.1.0-draft. Setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement. Expression: $F^{\prime}(t)=v(t),\qquad\int_a^b v(t)\,dt=F(b)-F(a)$. Conditions required for a defined value (a case may test their violation): For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b). Instantaneous acceleration is used only where v is differentiable. Distance integrates absolute velocity, while displacement integrates signed velocity. Units must be compatible. Scope: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.

## Schema Version

0.1.0

## Id

math:concept:calculus

## Slug

calculus

## Type

concept

## Title

Calculus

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

- calculus

## Branches

- analysis

## Expressive Job

- describe
- relate
- reason

## Purpose

How are an instantaneous rate and an accumulated change connected?

## Meaning

Calculus studies limits, local rates, and accumulation. The fundamental theorem connects a continuous rate with an antiderivative: its definite integral over an interval equals the antiderivative’s endpoint difference. A signed accumulation can cancel even when motion occurs throughout the interval.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:function
  - math:concept:limit
- depth:
  []

## Definition

- setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
- formal latex: F^{\prime}(t)=v(t),\qquad\int_a^b v(t)\,dt=F(b)-F(a)
- signature:
  - t: time in seconds in the cart examples
  - a: initial integration time
  - b: final integration time
  - v: declared velocity function
  - F: an antiderivative of v on the stated interval
  - F^{\prime}: derivative of F; the rate v
  - f: real height-profile function in the last example
  - h: nonzero input increment tending to zero
  - \int: signed definite accumulation in this card
  - dt: integration with respect to time
  - x: real input of the quadratic height profile
  - v^{\prime}: derivative of the stated velocity function
  - f^{\prime}: derivative of the height-profile function
  - \prime: derivative mark used as a superscript on a function name
- conditions:
  - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
  - Instantaneous acceleration is used only where v is differentiable.
  - Distance integrates absolute velocity, while displacement integrates signed velocity.
  - Units must be compatible.
- domain notes: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:calculus

## Grammar

- pronunciation: Calculus
- expression latex: F^{\prime}(t)=v(t),\qquad\int_a^b v(t)\,dt=F(b)-F(a)
- formation rule: Calculus studies limits, local rates, and accumulation. The fundamental theorem connects a continuous rate with an antiderivative: its definite integral over an interval equals the antiderivative’s endpoint difference. A signed accumulation can cancel even when motion occurs throughout the interval.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: t
    - role: time in seconds in the cart examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: initial integration time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: final integration time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: v
    - role: declared velocity function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: an antiderivative of v on the stated interval
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F^{\prime}
    - role: derivative of F; the rate v
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: real height-profile function in the last example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: nonzero input increment tending to zero
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \int
    - role: signed definite accumulation in this card
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: dt
    - role: integration with respect to time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: real input of the quadratic height profile
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: v^{\prime}
    - role: derivative of the stated velocity function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f^{\prime}
    - role: derivative of the height-profile function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \prime
    - role: derivative mark used as a superscript on a function name
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:calculus:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: F^{\prime}(t)=v(t),\qquad\int_a^b v(t)\,dt=F(b)-F(a)
      - scope ref: scope:calculus
  - scopes:
    - Item:
      - id: scope:calculus
      - kind: guidedConcept
      - domain condition: For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b). Instantaneous acceleration is used only where v is differentiable. Distance integrates absolute velocity, while displacement integrates signed velocity. Units must be compatible.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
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
  - claim: For v(t)=1+2t the cart gains velocity linearly.
  - status: author-derived guided explanation; review pending
  - conditions: For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b). Instantaneous acceleration is used only where v is differentiable. Distance integrates absolute velocity, while displacement integrates signed velocity. Units must be compatible.
  - derivation: v(t)=1+2t
- Item:
  - claim: A position change function has this velocity as its derivative.
  - status: author-derived guided explanation; review pending
  - conditions: For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b). Instantaneous acceleration is used only where v is differentiable. Distance integrates absolute velocity, while displacement integrates signed velocity. Units must be compatible.
  - derivation: F(t)=t+t^2,\quad F^{\prime}(t)=1+2t
- Item:
  - claim: From zero to three seconds the displacement is twelve metres.
  - status: author-derived guided explanation; review pending
  - conditions: For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b). Instantaneous acceleration is used only where v is differentiable. Distance integrates absolute velocity, while displacement integrates signed velocity. Units must be compatible.
  - derivation: \int_0^3(1+2t)\,dt=F(3)-F(0)=12

## Examples

- Item:
  - id: math:example:calculus:case-1
  - title: A constant rate
  - role: original_guided_example
  - question: A constant rate
  - setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
  - assumptions:
    - Use exactly the stated case givens: v(t)=3 m/s on times 0 through 2 s.
  - inputs:
    - description: v(t)=3 m/s on times 0 through 2 s.
  - steps:
    - Item:
      - index: 1
      - expression: \int_0^2 3\,dt=[3t]_0^2
      - reason: Use antiderivative 3t.
    - Item:
      - index: 2
      - expression: \text{displacement}=6\ \mathrm m
      - reason: Constant rate times elapsed time is a special integral.
  - result:
    - conclusion: \text{displacement}=6\ \mathrm m
  - interpretation: Constant rate times elapsed time is a special integral.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{displacement}=6\ \mathrm m
  - limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
    - Instantaneous acceleration is used only where v is differentiable.
    - Distance integrates absolute velocity, while displacement integrates signed velocity.
    - Units must be compatible.
- Item:
  - id: math:example:calculus:case-2
  - title: An increasing rate
  - role: original_guided_example
  - question: An increasing rate
  - setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
  - assumptions:
    - Use exactly the stated case givens: v(t)=1+2t m/s on 0 through 3 s.
  - inputs:
    - description: v(t)=1+2t m/s on 0 through 3 s.
  - steps:
    - Item:
      - index: 1
      - expression: \int_0^3(1+2t)\,dt=[t+t^2]_0^3
      - reason: Evaluate the antiderivative at both endpoints.
    - Item:
      - index: 2
      - expression: \text{displacement}=12\ \mathrm m
      - reason: Both the initial velocity and its increase contribute area.
  - result:
    - conclusion: \text{displacement}=12\ \mathrm m
  - interpretation: Both the initial velocity and its increase contribute area.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{displacement}=12\ \mathrm m
  - limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
    - Instantaneous acceleration is used only where v is differentiable.
    - Distance integrates absolute velocity, while displacement integrates signed velocity.
    - Units must be compatible.
- Item:
  - id: math:example:calculus:case-3
  - title: The local rate of the rate
  - role: original_guided_example
  - question: The local rate of the rate
  - setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
  - assumptions:
    - Use exactly the stated case givens: The velocity is v(t) = 1 + 2t metres per second with t in seconds. Find the acceleration.
  - inputs:
    - description: The velocity is v(t) = 1 + 2t metres per second with t in seconds. Find the acceleration.
  - steps:
    - Item:
      - index: 1
      - expression: \frac{v(t+h)-v(t)}h=\frac{2h}h=2\quad(h\ne0)
      - reason: Take the limit of the exact difference quotient.
    - Item:
      - index: 2
      - expression: v^{\prime}(t)=2\ \mathrm{m/s^2}
      - reason: The acceleration is the derivative of velocity.
  - result:
    - conclusion: v^{\prime}(t)=2\ \mathrm{m/s^2}
  - interpretation: The acceleration is the derivative of velocity.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: v^{\prime}(t)=2\ \mathrm{m/s^2}
  - limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
    - Instantaneous acceleration is used only where v is differentiable.
    - Distance integrates absolute velocity, while displacement integrates signed velocity.
    - Units must be compatible.
- Item:
  - id: math:example:calculus:case-4
  - title: Motion that cancels
  - role: original_guided_example
  - question: Motion that cancels
  - setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
  - assumptions:
    - Use exactly the stated case givens: The velocity is v(t) = t − 1 metres per second for t from 0 to 2 seconds. Compare displacement and distance.
  - inputs:
    - description: The velocity is v(t) = t − 1 metres per second for t from 0 to 2 seconds. Compare displacement and distance.
  - steps:
    - Item:
      - index: 1
      - expression: \int_0^2(t-1)\,dt=[t^2/2-t]_0^2=0
      - reason: Split absolute-velocity area at the sign change t = 1.
    - Item:
      - index: 2
      - expression: \int_0^2|t-1|\,dt=1/2+1/2=1
      - reason: Net displacement is zero while total distance is one in the compatible units.
  - result:
    - conclusion: \int_0^2|t-1|\,dt=1/2+1/2=1
  - interpretation: Net displacement is zero while total distance is one in the compatible units.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \int_0^2|t-1|\,dt=1/2+1/2=1
  - limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
    - Instantaneous acceleration is used only where v is differentiable.
    - Distance integrates absolute velocity, while displacement integrates signed velocity.
    - Units must be compatible.
- Item:
  - id: math:example:calculus:case-5
  - title: A tangent from shrinking secants
  - role: original_guided_example
  - question: A tangent from shrinking secants
  - setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
  - assumptions:
    - Use exactly the stated case givens: Profile f(x)=x squared; calculate its derivative at 2.
  - inputs:
    - description: Profile f(x)=x squared; calculate its derivative at 2.
  - steps:
    - Item:
      - index: 1
      - expression: \frac{(2+h)^2-2^2}h=4+h\quad(h\ne0)
      - reason: Expand before taking the limit; do not divide by zero.
    - Item:
      - index: 2
      - expression: f^{\prime}(2)=\lim_{h\to0}(4+h)=4
      - reason: The finite secant tends to a definite local slope.
  - result:
    - conclusion: f^{\prime}(2)=\lim_{h\to0}(4+h)=4
  - interpretation: The finite secant tends to a definite local slope.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: f^{\prime}(2)=\lim_{h\to0}(4+h)=4
  - limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
    - Instantaneous acceleration is used only where v is differentiable.
    - Distance integrates absolute velocity, while displacement integrates signed velocity.
    - Units must be compatible.

## Glossary

- Item:
  - id: local-preparation-calculus-instantaneous-rate
  - title: Instantaneous rate
  - definition: A derivative obtained as the limit of rates over shrinking nonzero intervals.
  - example: The derivative of velocity is acceleration.
  - symbols:
    []
- Item:
  - id: local-preparation-calculus-antiderivative
  - title: Antiderivative
  - definition: A function whose derivative equals a specified function on the stated domain.
  - example: t + t squared is an antiderivative of 1 + 2t.
  - symbols:
    []
- Item:
  - id: local-preparation-calculus-signed-accumulation
  - title: Signed accumulation
  - definition: An integral in which negative contributions subtract from positive ones.
  - example: The integral of t - 1 from zero to two is zero.
  - symbols:
    []
- Item:
  - id: local-preparation-calculus-fundamental-theorem-link
  - title: Fundamental theorem link
  - definition: Under its continuity and derivative hypotheses, a definite integral equals an antiderivative endpoint difference.
  - example: The integral of 1 + 2t from zero to three is twelve.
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
  - target: math:concept:function
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:limit
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:calculus
- renderer id: calculus-visual-model
- renderer version: 1
- model id: calculus-visual-model
- model revision: 1
- expression id: ast:calculus:expression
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
      - case-1: A constant rate
      - case-2: An increasing rate
      - case-3: The local rate of the rate
      - case-4: Motion that cancels
      - case-5: A tangent from shrinking secants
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
  - The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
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
  - prompt: How are an instantaneous rate and an accumulated change connected?
  - answer: Calculus studies limits, local rates, and accumulation. The fundamental theorem connects a continuous rate with an antiderivative: its definite integral over an interval equals the antiderivative’s endpoint difference. A signed accumulation can cancel even when motion occurs throughout the interval.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A constant rate
  - mapping: Constant rate times elapsed time is a special integral.
  - limitations: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - evidence kind: constructed_example
  - example ref: math:example:calculus:case-1
- Item:
  - context: An increasing rate
  - mapping: Both the initial velocity and its increase contribute area.
  - limitations: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
  - evidence kind: constructed_example
  - example ref: math:example:calculus:case-2

## Source Refs

- source:local-completion:calculus

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:calculus. [Original offline authoring: Calculus](). Locator: content/planning/local-math-preparation-completion.json · calculus. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
