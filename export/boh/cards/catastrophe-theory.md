---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:catastrophe-theory", "id": "math:concept:catastrophe-theory", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:catastrophe-theory", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5a6e5f7067319d96b21c91a2770bf114574e6ef6ceede687af698951339507db"}, "purpose": "How can a smooth parameter change remove a stable equilibrium?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5a6e5f7067319d96b21c91a2770bf114574e6ef6ceede687af698951339507db", "status": "draft", "title": "Catastrophe theory", "topics": ["mathematics", "dynamics", "catastrophe theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Catastrophe theory

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:catastrophe-theory; revision 0.1.0-draft. Setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one. Expression: $V(x;\mu)=x^3/3-\mu x,\qquad\dot x=-\partial V/\partial x=\mu-x^2$. Conditions required for a defined value (a case may test their violation): Use the smooth one-dimensional gradient flow shown. The model is local; its cubic potential is not a globally confining physical energy. Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable. At zero second derivative the linear test alone is inconclusive. Scope: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.

## Schema Version

0.1.0

## Id

math:concept:catastrophe-theory

## Slug

catastrophe-theory

## Type

concept

## Title

Catastrophe theory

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

- catastrophe theory

## Branches

- dynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a smooth parameter change remove a stable equilibrium?

## Meaning

Catastrophe theory studies qualitative changes in equilibria of parameterized smooth potentials. A fold is a local example: a stable and an unstable equilibrium meet and disappear as a parameter crosses a threshold. This card studies a single one-dimensional normal form, not a classification of every abrupt event.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:fold-bifurcation
  - math:concept:stability
- depth:
  []

## Definition

- setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
- formal latex: V(x;\mu)=x^3/3-\mu x,\qquad\dot x=-\partial V/\partial x=\mu-x^2
- signature:
  - x: dimensionless local state coordinate
  - \mu: dimensionless control parameter
  - V: declared local potential function
  - \dot x: time derivative of the state x; the dot is the derivative accent
  - t: time parameter of the model
  - x 0: initial state in the zero-parameter example
  - \partial V/\partial x: potential derivative with respect to x
  - V {xx}: second derivative of V with respect to x, evaluated at a state for the fixed parameter
  - \pm: both equilibrium candidates for positive mu
  - \sqrt\mu: principal nonnegative square root of mu when mu is nonnegative
- conditions:
  - Use the smooth one-dimensional gradient flow shown.
  - The model is local; its cubic potential is not a globally confining physical energy.
  - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
  - At zero second derivative the linear test alone is inconclusive.
- domain notes: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:catastrophe-theory

## Grammar

- pronunciation: Catastrophe theory
- expression latex: V(x;\mu)=x^3/3-\mu x,\qquad\dot x=-\partial V/\partial x=\mu-x^2
- formation rule: Catastrophe theory studies qualitative changes in equilibria of parameterized smooth potentials. A fold is a local example: a stable and an unstable equilibrium meet and disappear as a parameter crosses a threshold. This card studies a single one-dimensional normal form, not a classification of every abrupt event.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: dimensionless local state coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu
    - role: dimensionless control parameter
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: declared local potential function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \dot x
    - role: time derivative of the state x; the dot is the derivative accent
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: t
    - role: time parameter of the model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_0
    - role: initial state in the zero-parameter example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \partial V/\partial x
    - role: potential derivative with respect to x
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V_{xx}
    - role: second derivative of V with respect to x, evaluated at a state for the fixed parameter
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \pm
    - role: both equilibrium candidates for positive mu
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sqrt\mu
    - role: principal nonnegative square root of mu when mu is nonnegative
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:catastrophe-theory:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: V(x;\mu)=x^3/3-\mu x,\qquad\dot x=-\partial V/\partial x=\mu-x^2
      - scope ref: scope:catastrophe-theory
  - scopes:
    - Item:
      - id: scope:catastrophe-theory
      - kind: guidedConcept
      - domain condition: Use the smooth one-dimensional gradient flow shown. The model is local; its cubic potential is not a globally confining physical energy. Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable. At zero second derivative the linear test alone is inconclusive.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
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
  - claim: Equilibria solve mu minus x squared equals zero.
  - status: author-derived guided explanation; review pending
  - conditions: Use the smooth one-dimensional gradient flow shown. The model is local; its cubic potential is not a globally confining physical energy. Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable. At zero second derivative the linear test alone is inconclusive.
  - derivation: x^2=\mu
- Item:
  - claim: For positive mu, the positive root is a local minimum and the negative root a local maximum.
  - status: author-derived guided explanation; review pending
  - conditions: Use the smooth one-dimensional gradient flow shown. The model is local; its cubic potential is not a globally confining physical energy. Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable. At zero second derivative the linear test alone is inconclusive.
  - derivation: x=\pm\sqrt\mu,\quad V_{xx}=2x
- Item:
  - claim: At zero the roots meet; for negative mu there is no real equilibrium.
  - status: author-derived guided explanation; review pending
  - conditions: Use the smooth one-dimensional gradient flow shown. The model is local; its cubic potential is not a globally confining physical energy. Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable. At zero second derivative the linear test alone is inconclusive.
  - derivation: \mu<0\implies\{x\in\mathbb R:x^2=\mu\}=\varnothing

## Examples

- Item:
  - id: math:example:catastrophe-theory:case-1
  - title: Two separated equilibria
  - role: original_guided_example
  - question: Two separated equilibria
  - setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
  - assumptions:
    - Use exactly the stated case givens: Control parameter mu = 4.
  - inputs:
    - description: Control parameter mu = 4.
  - steps:
    - Item:
      - index: 1
      - expression: x^2=4\implies x=\pm2,\quad V_{xx}=2x
      - reason: Evaluate the second derivative at each root.
    - Item:
      - index: 2
      - expression: x=2\text{ stable},\quad x=-2\text{ unstable}
      - reason: The potential curvature signs distinguish the two stationary states.
  - result:
    - conclusion: x=2\text{ stable},\quad x=-2\text{ unstable}
  - interpretation: The potential curvature signs distinguish the two stationary states.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=2\text{ stable},\quad x=-2\text{ unstable}
  - limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use the smooth one-dimensional gradient flow shown.
    - The model is local; its cubic potential is not a globally confining physical energy.
    - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
    - At zero second derivative the linear test alone is inconclusive.
- Item:
  - id: math:example:catastrophe-theory:case-2
  - title: Closer branches
  - role: original_guided_example
  - question: Closer branches
  - setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
  - assumptions:
    - Use exactly the stated case givens: Control parameter mu = 1.
  - inputs:
    - description: Control parameter mu = 1.
  - steps:
    - Item:
      - index: 1
      - expression: x^2=1\implies x=\pm1
      - reason: Find both roots and classify their curvature.
    - Item:
      - index: 2
      - expression: V_{xx}(1)=2>0,\quad V_{xx}(-1)=-2<0
      - reason: The stable and unstable states are now two units apart.
  - result:
    - conclusion: V_{xx}(1)=2>0,\quad V_{xx}(-1)=-2<0
  - interpretation: The stable and unstable states are now two units apart.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: V_{xx}(1)=2>0,\quad V_{xx}(-1)=-2<0
  - limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use the smooth one-dimensional gradient flow shown.
    - The model is local; its cubic potential is not a globally confining physical energy.
    - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
    - At zero second derivative the linear test alone is inconclusive.
- Item:
  - id: math:example:catastrophe-theory:case-3
  - title: Near the threshold
  - role: original_guided_example
  - question: Near the threshold
  - setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
  - assumptions:
    - Use exactly the stated case givens: Control parameter mu = 1/4.
  - inputs:
    - description: Control parameter mu = 1/4.
  - steps:
    - Item:
      - index: 1
      - expression: x=\pm1/2,\quad V_{xx}(\pm1/2)=\pm1
      - reason: Take the positive square root of the parameter and retain both signs.
    - Item:
      - index: 2
      - expression: x=1/2\text{ stable},\quad x=-1/2\text{ unstable}
      - reason: The branch separation shrinks to one as the fold approaches.
  - result:
    - conclusion: x=1/2\text{ stable},\quad x=-1/2\text{ unstable}
  - interpretation: The branch separation shrinks to one as the fold approaches.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=1/2\text{ stable},\quad x=-1/2\text{ unstable}
  - limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use the smooth one-dimensional gradient flow shown.
    - The model is local; its cubic potential is not a globally confining physical energy.
    - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
    - At zero second derivative the linear test alone is inconclusive.
- Item:
  - id: math:example:catastrophe-theory:case-4
  - title: The degenerate meeting point
  - role: original_guided_example
  - question: The degenerate meeting point
  - setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
  - assumptions:
    - Use exactly the stated case givens: Set mu = 0; choose a nonzero initial state x0 and times where the denominator is positive.
  - inputs:
    - description: Set mu = 0; choose a nonzero initial state x0 and times where the denominator is positive.
  - steps:
    - Item:
      - index: 1
      - expression: \dot x=-x^2,\quad x(t)=x_0/(1+x_0t)
      - reason: Use the exact local solution, before its denominator vanishes.
    - Item:
      - index: 2
      - expression: x_0>0\implies x(t)\to0;\quad x_0<0\implies x(t)<x_0\text{ for }t>0
      - reason: The equilibrium zero attracts from the right but repels from the left; zero curvature alone did not classify it.
  - result:
    - conclusion: x_0>0\implies x(t)\to0;\quad x_0<0\implies x(t)<x_0\text{ for }t>0
  - interpretation: The equilibrium zero attracts from the right but repels from the left; zero curvature alone did not classify it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x_0>0\implies x(t)\to0;\quad x_0<0\implies x(t)<x_0\text{ for }t>0
  - limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use the smooth one-dimensional gradient flow shown.
    - The model is local; its cubic potential is not a globally confining physical energy.
    - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
    - At zero second derivative the linear test alone is inconclusive.
- Item:
  - id: math:example:catastrophe-theory:case-5
  - title: After the equilibria disappear
  - role: original_guided_example
  - question: After the equilibria disappear
  - setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
  - assumptions:
    - Use exactly the stated case givens: Control parameter mu = -1.
  - inputs:
    - description: Control parameter mu = -1.
  - steps:
    - Item:
      - index: 1
      - expression: x^2=-1\text{ has no real solution},\quad\dot x=-1-x^2<0
      - reason: Check both the equilibrium equation and the flow sign.
    - Item:
      - index: 2
      - expression: \text{no real equilibrium exists}
      - reason: The local state keeps moving downward in this model; no new stable branch is invented.
  - result:
    - conclusion: \text{no real equilibrium exists}
  - interpretation: The local state keeps moving downward in this model; no new stable branch is invented.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{no real equilibrium exists}
  - limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use the smooth one-dimensional gradient flow shown.
    - The model is local; its cubic potential is not a globally confining physical energy.
    - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
    - At zero second derivative the linear test alone is inconclusive.

## Glossary

- Item:
  - id: local-preparation-catastrophe-theory-parameterized-potential
  - title: Parameterized potential
  - definition: A smooth scalar function of state and one or more controls whose stationary points define candidate equilibria.
  - example: V(x;mu)=x cubed/3 - mu x is the stated local potential.
  - symbols:
    []
- Item:
  - id: local-preparation-catastrophe-theory-fold-catastrophe
  - title: Fold catastrophe
  - definition: A local equilibrium change where a stable and an unstable stationary branch meet and disappear under the stated nondegenerate one-parameter pattern.
  - example: The roots plus and minus square root of mu meet at mu zero.
  - symbols:
    []
- Item:
  - id: local-preparation-catastrophe-theory-degenerate-stationary-point
  - title: Degenerate stationary point
  - definition: A stationary point where the relevant second-derivative test vanishes.
  - example: At x=0, mu=0, both the first and second potential derivatives are zero.
  - symbols:
    []
- Item:
  - id: local-preparation-catastrophe-theory-one-sided-attraction
  - title: One-sided attraction
  - definition: Approach toward an equilibrium from one side of the state axis without two-sided stability.
  - example: At mu zero, positive initial states approach zero while negative ones move away.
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
  - target: math:concept:fold-bifurcation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:stability
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:catastrophe-theory
- renderer id: catastrophe-theory-visual-model
- renderer version: 1
- model id: catastrophe-theory-visual-model
- model revision: 1
- expression id: ast:catastrophe-theory:expression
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
      - case-1: Two separated equilibria
      - case-2: Closer branches
      - case-3: Near the threshold
      - case-4: The degenerate meeting point
      - case-5: After the equilibria disappear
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
  - This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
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
  - prompt: How can a smooth parameter change remove a stable equilibrium?
  - answer: Catastrophe theory studies qualitative changes in equilibria of parameterized smooth potentials. A fold is a local example: a stable and an unstable equilibrium meet and disappear as a parameter crosses a threshold. This card studies a single one-dimensional normal form, not a classification of every abrupt event.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Two separated equilibria
  - mapping: The potential curvature signs distinguish the two stationary states.
  - limitations: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - evidence kind: constructed_example
  - example ref: math:example:catastrophe-theory:case-1
- Item:
  - context: Closer branches
  - mapping: The stable and unstable states are now two units apart.
  - limitations: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
  - evidence kind: constructed_example
  - example ref: math:example:catastrophe-theory:case-2

## Source Refs

- source:local-completion:catastrophe-theory

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:catastrophe-theory. [Original offline authoring: Catastrophe theory](). Locator: content/planning/local-math-preparation-completion.json · catastrophe-theory. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
