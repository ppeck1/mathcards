---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:local-global-optimum", "id": "math:concept:local-global-optimum", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:local-global-optimum", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "36c97fa95d7aa6b6f607819290e80933182180f6ab6eb19536c3a59257063b54"}, "purpose": "Can a locally best planning choice still lose to another well?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "36c97fa95d7aa6b6f607819290e80933182180f6ab6eb19536c3a59257063b54", "status": "draft", "title": "Local wells and the global minimum", "topics": ["mathematics", "calculus", "optimization", "local global optimum"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Local wells and the global minimum

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:local-global-optimum; revision 0.1.0-draft. Setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions. Expression: $V(x)=(x^2-1)^2+tx,\quad V\prime(x)=4x^3-4x+t,\quad x\in[-2,2].$. Conditions required for a defined value (a case may test their violation): The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2. The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared. Scope: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.

## Schema Version

0.1.0

## Id

math:concept:local-global-optimum

## Slug

local-global-optimum

## Type

concept

## Title

Local wells and the global minimum

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-11T00:00:00Z

## Review

- mathematics: author-derived under the stated conditions; independent review pending
- history: unresearched; no priority assertions
- interaction: implemented quantitative bounded family; independent oracle fixtures do not replace subject review

## Source Policy

Original offline mathematical derivation and constructed scenarios. The book inventory guides sequence only. No external sources, exact editions or historical priority were checked.

## Aliases

- local global optimum

## Branches

- calculus
- optimization

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Can a locally best planning choice still lose to another well?

## Meaning

A local minimum has no smaller feasible values sufficiently nearby; a global minimum has no smaller values anywhere in the stated feasible domain. The live model is the continuous score V(x)=(x²−1)²+tx on the whole closed interval from minus two to two. For tilt between minus one half and plus one half, it has two local minima separated by a local maximum. All three stationary values and both endpoint values are compared to find the global minimum. Zero tilt makes both wells equally global; nonzero tilt favors one well. The derivative graph measures slope, whereas the landscape measures score. These quantities and the minimizing input must be read separately.

## Prerequisites

- required:
  - math:concept:derivative
- helpful:
  - math:concept:quadratic-optimization
  - math:concept:optimization
- depth:
  []

## Definition

- setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.
- formal latex: V(x)=(x^2-1)^2+tx,\quad V\prime(x)=4x^3-4x+t,\quad x\in[-2,2].
- signature:
  - V: Entire quartic score function on the closed feasible interval
  - V(x): Current objective score at the selected input
  - V′: Derivative of the score function
  - t: Dimensionless score tilt
  - x: Chosen feasible setting
- conditions:
  - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
  - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
- domain notes: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
- proof status: Original bounded derivation; independent mathematical and source review pending.
- source refs:
  - source:essential-change:local-global-optimum

## Grammar

- pronunciation: Local wells and the global minimum
- expression latex: V(x)=(x^2-1)^2+tx,\quad V\prime(x)=4x^3-4x+t,\quad x\in[-2,2].
- formation rule: A local minimum has no smaller feasible values sufficiently nearby; a global minimum has no smaller values anywhere in the stated feasible domain. The live model is the continuous score V(x)=(x²−1)²+tx on the whole closed interval from minus two to two. For tilt between minus one half and plus one half, it has two local minima separated by a local maximum. All three stationary values and both endpoint values are compared to find the global minimum. Zero tilt makes both wells equally global; nonzero tilt favors one well. The derivative graph measures slope, whereas the landscape measures score. These quantities and the minimizing input must be read separately.
- precedence: Read function application and powers before products and sums; keep each declared domain and strict inequality.
- symbols:
  - Item:
    - token: V
    - role: Entire quartic score function on the closed feasible interval
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: V(x)
    - role: Current objective score at the selected input
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: V′
    - role: Derivative of the score function
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: t
    - role: Dimensionless score tilt
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: x
    - role: Chosen feasible setting
    - type: Locally declared mathematical quantity, function or constant
- ast:
  - id: ast:local-global-optimum:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:tilt
      - kind: variable
      - type: Declared bounded input
      - symbol: t
      - scope ref: scope:local-global-optimum
    - Item:
      - id: n:probeX
      - kind: variable
      - type: Declared bounded input
      - symbol: x
      - scope ref: scope:local-global-optimum
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded mathematical model
      - ref: V(x)=(x^2-1)^2+tx,\quad V\prime(x)=4x^3-4x+t,\quad x\in[-2,2].
    - Item:
      - id: n:bound-0
      - kind: apply
      - type: Partially specified bounded model
      - function: n:rule
      - argument: n:tilt
    - Item:
      - id: n:output
      - kind: apply
      - type: Primary scalar result under the declared model
      - function: n:bound-0
      - argument: n:probeX
  - scopes:
    - Item:
      - id: scope:local-global-optimum
      - kind: modelExpression
      - free variables:
        - t
        - x
      - external parameters:
        - Declared analytic family and any categorical choice
      - domain condition: The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2. The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
- parse errors:
  - Item:
    - input: Use an undeclared domain or identify a finite check with a full theorem
    - status: model mismatch
    - reason: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
- ast coverage: Curried typed application outline: each declared parameter is applied once, with the primary scalar result at the final application. The formal expression and stated analytic conditions specify the bounded model.
- output symbol bindings:
  - V(x): cost
  - t: tilt
  - x: probeX

## Properties

- Item:
  - claim: A local minimum has no smaller feasible values sufficiently nearby; a global minimum has no smaller values anywhere in the stated feasible domain. The live model is the continuous score V(x)=(x²−1)²+tx on the whole closed interval from minus two to two. For tilt between minus one half and plus one half, it has two local minima separated by a local maximum. All three stationary values and both endpoint values are compared to find the global minimum. Zero tilt makes both wells equally global; nonzero tilt favors one well. The derivative graph measures slope, whereas the landscape measures score. These quantities and the minimizing input must be read separately.
  - conditions: The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2. The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
  - derivation: Differentiating gives 4x³−4x+t. The stationary cubic has three distinct real roots throughout the permitted tilt interval. The outside roots have positive second derivative and the middle root has negative second derivative. Continuity on a closed interval guarantees a global minimum; an interior differentiable minimum must be stationary, so all three roots and both endpoints suffice as candidates. At zero tilt the nonnegative squared factor vanishes at both wells. With positive tilt, reflecting a positive input to its negative lowers the score; negative tilt reverses that comparison.
  - status: original bounded mathematical derivation; independent review pending
  - example ref: math:example:local-global-optimum:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independently check historical development and original exact-edition coverage before adding such claims.
- reader text: History has not been researched for this offline draft. The scenarios and examples are original.

## Connections

- Item:
  - target: math:concept:derivative
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: Derivative zeros identify interior candidates; a global comparison also checks the declared boundary.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []
- Item:
  - target: math:concept:quadratic-optimization
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: Derivative zeros identify interior candidates; a global comparison also checks the declared boundary.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []
- Item:
  - target: math:concept:optimization
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: Derivative zeros identify interior candidates; a global comparison also checks the declared boundary.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []

## Examples

- Item:
  - id: math:example:local-global-optimum:case-1
  - title: Two equally global wells
  - role: applied_model
  - question: Can a locally best planning choice still lose to another well?
  - setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.
  - assumptions:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
  - inputs:
    - tilt: 0
    - probeX: 1
  - steps:
    - Item:
      - index: 1
      - expression: V(1)=(1^2-1)^2=0
      - reason: At zero tilt the square is nonnegative and vanishes at the selected well.
    - Item:
      - index: 2
      - expression: V(-1)=0,\quad V(-2)=V(2)=9
      - reason: The other well ties; the endpoints are worse.
  - result:
    - approximate: 0.0
  - interpretation: Both −1 and 1 are global minimizing inputs. The global score is zero, and the current gap is zero.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 0.0
  - limits: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - preset:
    - tilt: 0
    - probeX: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
- Item:
  - id: math:example:local-global-optimum:case-2
  - title: A local minimum that is not global
  - role: applied_model
  - question: Can a locally best planning choice still lose to another well?
  - setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.
  - assumptions:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
  - inputs:
    - tilt: 0.5
    - probeX: 0.9304029265558517
  - steps:
    - Item:
      - index: 1
      - expression: 4x^3-4x+\frac12=0,\quad x\approx0.9304029266
      - reason: Choose the right stationary root; the slope changes from negative to positive.
    - Item:
      - index: 2
      - expression: V(x)\approx0.4832514917> -0.5147536413
      - reason: Compare this local minimum with the lower left well.
  - result:
    - approximate: 0.48325149171475085
  - interpretation: The right well is a local minimum with positive gap above the lower global well. A locally improving search can stop here.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 0.48325149171475085
  - limits: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - preset:
    - tilt: 0.5
    - probeX: 0.9304029265558517
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
- Item:
  - id: math:example:local-global-optimum:case-3
  - title: Reverse the tilt to favor the right well
  - role: applied_model
  - question: Can a locally best planning choice still lose to another well?
  - setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.
  - assumptions:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
  - inputs:
    - tilt: -0.5
    - probeX: 1.057453770738378
  - steps:
    - Item:
      - index: 1
      - expression: 4x^3-4x-\frac12=0,\quad x\approx1.0574537707
      - reason: Choose the right stationary root after reversing the bias.
    - Item:
      - index: 2
      - expression: V(x)\approx-0.5147536413
      - reason: Compare all stationary values and both endpoints under the new score rule.
  - result:
    - approximate: -0.5147536412757056
  - interpretation: The right well is now the unique global minimum; changing the rule changes which well wins.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: -0.5147536412757056
  - limits: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - preset:
    - tilt: -0.5
    - probeX: 1.057453770738378
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
- Item:
  - id: math:example:local-global-optimum:case-4
  - title: A feasible endpoint is still a candidate
  - role: applied_model
  - question: Can a locally best planning choice still lose to another well?
  - setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.
  - assumptions:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
  - inputs:
    - tilt: 0.5
    - probeX: 2
  - steps:
    - Item:
      - index: 1
      - expression: V(2)=(4-1)^2+\frac12\cdot2=10
      - reason: Evaluate the right boundary directly; no zero derivative is required at the boundary.
    - Item:
      - index: 2
      - expression: V(-2)=9-1=8
      - reason: Compare both endpoints with the two wells before selecting the best value.
  - result:
    - approximate: 10.0
  - interpretation: The right endpoint is feasible but has score ten, well above the lower global well. Boundary candidates are checked rather than silently omitted.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 10.0
  - limits: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - preset:
    - tilt: 0.5
    - probeX: 2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
- Item:
  - id: math:example:local-global-optimum:case-5
  - title: Zero slope at the separating maximum
  - role: applied_model
  - question: Can a locally best planning choice still lose to another well?
  - setting: A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.
  - assumptions:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.
  - inputs:
    - tilt: 0
    - probeX: 0
  - steps:
    - Item:
      - index: 1
      - expression: V\prime(0)=0,\quad V(0)=1
      - reason: The central input is stationary.
    - Item:
      - index: 2
      - expression: V(-1)=V(1)=0<1
      - reason: Both neighboring wells defeat the central stationary score.
  - result:
    - approximate: 1.0
  - interpretation: The zero derivative identifies a local maximum here, not a minimum. Its gap above the global score is one.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 1.0
  - limits: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - preset:
    - tilt: 0
    - probeX: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The feasible domain is the whole closed real interval from −2 to 2. The tilt lies between −1/2 and 1/2.
    - The toy quartic is an exact declared mathematical score, not an empirical planning recommendation. All stationary points and both endpoints are compared.

## Interactive

- component id: component:local-global-optimum
- renderer id: local-global-optimum-visual-model
- renderer version: 1
- model id: local-global-optimum-visual-model
- model revision: 1
- expression id: ast:local-global-optimum:expression
- interaction status: implemented
- description: A local minimum has no smaller feasible values sufficiently nearby; a global minimum has no smaller values anywhere in the stated feasible domain. The live model is the continuous score V(x)=(x²−1)²+tx on the whole closed interval from minus two to two. For tilt between minus one half and plus one half, it has two local minima separated by a local maximum. All three stationary values and both endpoint values are compared to find the global minimum. Zero tilt makes both wells equally global; nonzero tilt favors one well. The derivative graph measures slope, whereas the landscape measures score. These quantities and the minimizing input must be read separately.
- controls:
  - Item:
    - id: tilt
    - type: number
    - default: 0.25
    - min: -0.5
    - max: 0.5
    - step: 0.01
  - Item:
    - id: probeX
    - type: number
    - default: 0.9
    - min: -2
    - max: 2
    - step: 0.01
- expected cases:
  - Item:
    - input:
      - tilt: 0.25
      - probeX: 0.9
    - status: valid
    - output: 0.2611
  - Item:
    - input:
      - tilt: 0
      - probeX: 1
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - tilt: 0.5
      - probeX: 0.9304029265558517
    - status: valid
    - output: 0.48325149171475085
  - Item:
    - input:
      - tilt: -0.5
      - probeX: 1.057453770738378
    - status: valid
    - output: -0.5147536412757056
  - Item:
    - input:
      - tilt: 0.5
      - probeX: 2
    - status: valid
    - output: 10.0
  - Item:
    - input:
      - tilt: 0
      - probeX: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - tilt: -0.5
      - probeX: -2
    - status: valid
    - output: 10.0
  - Item:
    - input:
      - tilt: -0.5
      - probeX: -1
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - tilt: -0.5
      - probeX: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - tilt: -0.5
      - probeX: 1
    - status: valid
    - output: -0.5
  - Item:
    - input:
      - tilt: -0.5
      - probeX: 2
    - status: valid
    - output: 8.0
  - Item:
    - input:
      - tilt: -0.25
      - probeX: -2
    - status: valid
    - output: 9.5
  - Item:
    - input:
      - tilt: -0.25
      - probeX: -1
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - tilt: -0.25
      - probeX: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - tilt: -0.25
      - probeX: 1
    - status: valid
    - output: -0.25
  - Item:
    - input:
      - tilt: -0.25
      - probeX: 2
    - status: valid
    - output: 8.5
  - Item:
    - input:
      - tilt: 0
      - probeX: -2
    - status: valid
    - output: 9.0
  - Item:
    - input:
      - tilt: 0
      - probeX: -1
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - tilt: 0
      - probeX: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - tilt: 0
      - probeX: 1
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - tilt: 0
      - probeX: 2
    - status: valid
    - output: 9.0
  - Item:
    - input:
      - tilt: 0.25
      - probeX: -2
    - status: valid
    - output: 8.5
  - Item:
    - input:
      - tilt: 0.25
      - probeX: -1
    - status: valid
    - output: -0.25
  - Item:
    - input:
      - tilt: 0.25
      - probeX: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - tilt: 0.25
      - probeX: 1
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - tilt: 0.25
      - probeX: 2
    - status: valid
    - output: 9.5
  - Item:
    - input:
      - tilt: 0.5
      - probeX: -2
    - status: valid
    - output: 8.0
  - Item:
    - input:
      - tilt: 0.5
      - probeX: -1
    - status: valid
    - output: -0.5
  - Item:
    - input:
      - tilt: 0.5
      - probeX: 0
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - tilt: 0.5
      - probeX: 1
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - tilt: 0.5
      - probeX: 2
    - status: valid
    - output: 10.0
  - Item:
    - input:
      - tilt: 0.5001
      - probeX: 0
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: 0
      - probeX: 2.001
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: true
      - probeX: 0.9
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: 2
      - probeX: 0.9
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: null
      - probeX: 0.9
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: 0.25
      - probeX: true
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: 0.25
      - probeX: 2
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: 0.25
      - probeX: null
    - status: invalid_parameters
  - Item:
    - input:
      - tilt: 0.75
      - probeX: 0.9
    - status: invalid_parameters
- compute: V(x)=(x^2-1)^2+tx,\quad V\prime(x)=4x^3-4x+t,\quad x\in[-2,2].
- numeric tolerance: 5e-12
- invariants:
  - Story, formula, readout and measured views evaluate the same shared input state.
  - All coordinate scales stay fixed across current and pinned cases.
  - Differentiating gives 4x³−4x+t. The stationary cubic has three distinct real roots throughout the permitted tilt interval. The outside roots have positive second derivative and the middle root has negative second derivative. Continuity on a closed interval guarantees a global minimum; an interior differentiable minimum must be stationary, so all three roots and both endpoints suffice as candidates. At zero tilt the nonnegative squared factor vanishes at both wells. With positive tilt, reflecting a positive input to its negative lowers the score; negative tilt reverses that comparison.
- limits:
  - This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
- fallback: Pause to read stable values. The staged calculation, five worked examples, Graph and data table provide complementary text and numeric routes.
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
  - prompt: Can a locally best planning choice still lose to another well?
  - answer: A local minimum has no smaller feasible values sufficiently nearby; a global minimum has no smaller values anywhere in the stated feasible domain. The live model is the continuous score V(x)=(x²−1)²+tx on the whole closed interval from minus two to two. For tilt between minus one half and plus one half, it has two local minima separated by a local maximum. All three stationary values and both endpoint values are compared to find the global minimum. Zero tilt makes both wells equally global; nonzero tilt favors one well. The derivative graph measures slope, whereas the landscape measures score. These quantities and the minimizing input must be read separately.
- Item:
  - prompt: What does each visual measure?
  - answer: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.

## Representations

- Item:
  - kind: geometry
  - description: A fixed quartic score landscape locates all five candidates and the current probe gap.
- Item:
  - kind: graph
  - description: The derivative versus input, showing the three stationary roots; this vertical scale measures slope, not objective score.
- Item:
  - kind: substitution
  - description: Differentiating gives 4x³−4x+t. The stationary cubic has three distinct real roots throughout the permitted tilt interval. The outside roots have positive second derivative and the middle root has negative second derivative. Continuity on a closed interval guarantees a global minimum; an interior differentiable minimum must be stationary, so all three roots and both endpoints suffice as candidates. At zero tilt the nonnegative squared factor vanishes at both wells. With positive tilt, reflecting a positive input to its negative lowers the score; negative tilt reverses that comparison.

## Applications

- Item:
  - context: Two equally global wells
  - mapping: Both −1 and 1 are global minimizing inputs. The global score is zero, and the current gap is zero.
  - limitations: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - evidence kind: constructed_example
  - example ref: math:example:local-global-optimum:case-1
- Item:
  - context: A local minimum that is not global
  - mapping: The right well is a local minimum with positive gap above the lower global well. A locally improving search can stop here.
  - limitations: This is one dimensionless quartic on the full closed interval [−2,2], with tilt t from −0.5 to 0.5. All three stationary points and both endpoints enter the global comparison. The two wells are equal global minima only at zero tilt. A zero derivative can also mark the central local maximum. This analytic finite family does not solve arbitrary optimization problems or model a real planning cost.
  - evidence kind: constructed_example
  - example ref: math:example:local-global-optimum:case-2

## Source Refs

- source:essential-change:local-global-optimum

## Review Gaps

- Independent mathematical and teaching review is pending.
- External sources, historical development and exact-edition book coverage have not been verified.
- The live bounded family illustrates rather than exhausts the general concept.
- Desktop and phone visual review remains pending; this work used offline programmatic checks only.

## Change Log

- Local expansion: original connected story, five distinct worked cases and quantitative measured views.

## Referenced source registry

- Source ID: source:essential-change:local-global-optimum. [Original offline derivation: Local wells and the global minimum](). Locator: content/cards/local-global-optimum.json; tools/essential_change_reference.py. Verification: unverified-offline. Rights: Original scenarios, calculations and code-native quantitative diagrams; no book exercise, illustration or chapter text reproduced.
