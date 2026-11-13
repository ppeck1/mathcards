---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:continuity", "id": "math:concept:continuity", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:continuity", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "90c4cb689b5a6873d1cd176b4bb04856381504182877e0484bcc7603472d9833"}, "purpose": "Does this one passing window prove a plotting rule is continuous?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "90c4cb689b5a6873d1cd176b4bb04856381504182877e0484bcc7603472d9833", "status": "draft", "title": "Continuity at a single point", "topics": ["mathematics", "analysis", "calculus", "continuity"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Continuity at a single point

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:continuity; revision 0.1.0-draft. Setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values. Expression: $\begin{gathered}f(0)=c,\quad B=\sup_{0<|x|<\delta}|f(x)-c|.\\ f\text{ continuous at }0\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists\delta>0\ \forall x:\quad 0<|x|<\delta\Rightarrow |f(x)-c|<\varepsilon.\end{gathered}$. Conditions required for a defined value (a case may test their violation): The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive. For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries. The sliders choose one current epsilon and delta. The quantified continuity definition ranges over all positive tolerances and some matching positive radius; it is not restricted to the finite slider window. The displayed quantified criterion is for a real function defined on a real neighborhood of zero. For continuity relative to a restricted domain, nearby inputs must also belong to that domain. Scope: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.

## Schema Version

0.1.0

## Id

math:concept:continuity

## Slug

continuity

## Type

concept

## Title

Continuity at a single point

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

- continuity

## Branches

- analysis
- calculus

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Does this one passing window prove a plotting rule is continuous?

## Meaning

A real function is continuous at a point when it is defined there and, for every positive output tolerance, some positive input radius makes all sufficiently nearby function values stay within that tolerance of the point value. The punctured form tests nearby inputs other than the point itself. This lesson separates the full quantified definition from one supplied window. For a line away from zero with assigned value c at zero, the window-distance supremum is delta plus the absolute value of c and is not attained. For a two-sided jump from minus one to plus one, it is one plus the absolute value of c and is attained. Equality with the tolerance therefore passes the open line window but fails the jump window. Only the line with c equal to zero is continuous at zero.

## Prerequisites

- required:
  - math:concept:function
  - math:concept:limit
- helpful:
  - math:concept:absolute-value
- depth:
  []

## Definition

- setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.
- formal latex: \begin{gathered}f(0)=c,\quad B=\sup_{0<|x|<\delta}|f(x)-c|.\\ f\text{ continuous at }0\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists\delta>0\ \forall x:\quad 0<|x|<\delta\Rightarrow |f(x)-c|<\varepsilon.\end{gathered}
- signature:
  - f: Chosen line-or-jump function with an independently assigned value at zero
  - x: Real input ranging through the punctured window
  - c: Assigned center value f(0)
  - B: Supremum of the output distances in the current punctured window
  - δ: Strictly positive input-neighborhood radius
  - ε: Strictly positive output tolerance
- conditions:
  - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
  - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - The sliders choose one current epsilon and delta. The quantified continuity definition ranges over all positive tolerances and some matching positive radius; it is not restricted to the finite slider window.
  - The displayed quantified criterion is for a real function defined on a real neighborhood of zero. For continuity relative to a restricted domain, nearby inputs must also belong to that domain.
- domain notes: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
- proof status: Original bounded derivation; independent mathematical and source review pending.
- source refs:
  - source:essential-change:continuity

## Grammar

- pronunciation: Continuity at a single point
- expression latex: \begin{gathered}f(0)=c,\quad B=\sup_{0<|x|<\delta}|f(x)-c|.\\ f\text{ continuous at }0\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists\delta>0\ \forall x:\quad 0<|x|<\delta\Rightarrow |f(x)-c|<\varepsilon.\end{gathered}
- formation rule: A real function is continuous at a point when it is defined there and, for every positive output tolerance, some positive input radius makes all sufficiently nearby function values stay within that tolerance of the point value. The punctured form tests nearby inputs other than the point itself. This lesson separates the full quantified definition from one supplied window. For a line away from zero with assigned value c at zero, the window-distance supremum is delta plus the absolute value of c and is not attained. For a two-sided jump from minus one to plus one, it is one plus the absolute value of c and is attained. Equality with the tolerance therefore passes the open line window but fails the jump window. Only the line with c equal to zero is continuous at zero.
- precedence: Read function application and powers before products and sums; keep each declared domain and strict inequality.
- symbols:
  - Item:
    - token: f
    - role: Chosen line-or-jump function with an independently assigned value at zero
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: x
    - role: Real input ranging through the punctured window
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: c
    - role: Assigned center value f(0)
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: B
    - role: Supremum of the output distances in the current punctured window
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: δ
    - role: Strictly positive input-neighborhood radius
    - type: Locally declared mathematical quantity, function or constant
  - Item:
    - token: ε
    - role: Strictly positive output tolerance
    - type: Locally declared mathematical quantity, function or constant
- ast:
  - id: ast:continuity:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:family
      - kind: variable
      - type: Declared bounded input
      - symbol: family
      - scope ref: scope:continuity
    - Item:
      - id: n:pointValue
      - kind: variable
      - type: Declared bounded input
      - symbol: c
      - scope ref: scope:continuity
    - Item:
      - id: n:delta
      - kind: variable
      - type: Declared bounded input
      - symbol: δ
      - scope ref: scope:continuity
    - Item:
      - id: n:epsilon
      - kind: variable
      - type: Declared bounded input
      - symbol: ε
      - scope ref: scope:continuity
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded mathematical model
      - ref: \begin{gathered}f(0)=c,\quad B=\sup_{0<|x|<\delta}|f(x)-c|.\\ f\text{ continuous at }0\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists\delta>0\ \forall x:\quad 0<|x|<\delta\Rightarrow |f(x)-c|<\varepsilon.\end{gathered}
    - Item:
      - id: n:bound-0
      - kind: apply
      - type: Partially specified bounded model
      - function: n:rule
      - argument: n:family
    - Item:
      - id: n:bound-1
      - kind: apply
      - type: Partially specified bounded model
      - function: n:bound-0
      - argument: n:pointValue
    - Item:
      - id: n:bound-2
      - kind: apply
      - type: Partially specified bounded model
      - function: n:bound-1
      - argument: n:delta
    - Item:
      - id: n:output
      - kind: apply
      - type: Primary scalar result under the declared model
      - function: n:bound-2
      - argument: n:epsilon
  - scopes:
    - Item:
      - id: scope:continuity
      - kind: modelExpression
      - free variables:
        - family
        - c
        - δ
        - ε
      - external parameters:
        - Declared analytic family and any categorical choice
      - domain condition: The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive. For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
- parse errors:
  - Item:
    - input: Use an undeclared domain or identify a finite check with a full theorem
    - status: model mismatch
    - reason: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
- ast coverage: Curried typed application outline: each declared parameter is applied once, with the primary scalar result at the final application. The formal expression and stated analytic conditions specify the bounded model.
- output symbol bindings:
  - c: pointValue
  - B: bound
  - δ: delta
  - ε: epsilon

## Properties

- Item:
  - claim: A real function is continuous at a point when it is defined there and, for every positive output tolerance, some positive input radius makes all sufficiently nearby function values stay within that tolerance of the point value. The punctured form tests nearby inputs other than the point itself. This lesson separates the full quantified definition from one supplied window. For a line away from zero with assigned value c at zero, the window-distance supremum is delta plus the absolute value of c and is not attained. For a two-sided jump from minus one to plus one, it is one plus the absolute value of c and is attained. Equality with the tolerance therefore passes the open line window but fails the jump window. Only the line with c equal to zero is continuous at zero.
  - conditions: The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive. For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - derivation: For the line, the triangle inequality bounds |x−c| by |x|+|c|, which is strictly smaller than δ+|c| inside the open input window. Points approaching the endpoint opposite the sign of c approach that supremum. Thus B≤ε is necessary and sufficient. For the jump, the two actual distances are |−1−c| and |1−c|; their maximum is 1+|c| and is attained, so B<ε is necessary and sufficient. The line limit is zero; the jump has distinct one-sided limits.
  - status: original bounded mathematical derivation; independent review pending
  - example ref: math:example:continuity:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independently check historical development and original exact-edition coverage before adding such claims.
- reader text: History has not been researched for this offline draft. The scenarios and examples are original.

## Connections

- Item:
  - target: math:concept:function
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: The point value, neighborhood test and analytic limit must agree to establish continuity.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []
- Item:
  - target: math:concept:limit
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: The point value, neighborhood test and analytic limit must agree to establish continuity.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []
- Item:
  - target: math:concept:absolute-value
  - type: supports
  - conditions: Retain the declared domain and distinguish the broad definition from the finite live family.
  - reason: The point value, neighborhood test and analytic limit must agree to establish continuity.
  - target status: available
  - evidence status: editorial mathematical connection; author-derived offline
  - source refs:
    []

## Examples

- Item:
  - id: math:example:continuity:case-1
  - title: An open line window passes at equality
  - role: applied_model
  - question: Does this one passing window prove a plotting rule is continuous?
  - setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.
  - assumptions:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - inputs:
    - family: line
    - pointValue: 0
    - delta: 0.5
    - epsilon: 0.5
  - steps:
    - Item:
      - index: 1
      - expression: B=\frac12+|0|=\frac12
      - reason: The farthest distances approach one half without attaining it.
    - Item:
      - index: 2
      - expression: 0<|x|<\frac12\ \Longrightarrow\ |f(x)-0|<\frac12
      - reason: Every distance is strictly inside the tolerance despite equality of the supremum.
  - result:
    - approximate: 0.5
  - interpretation: This window passes, and the line with center value zero is continuous at zero.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 0.5
  - limits: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - preset:
    - family: line
    - pointValue: 0
    - delta: 0.5
    - epsilon: 0.5
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
- Item:
  - id: math:example:continuity:case-2
  - title: One passing window hides a mismatched point
  - role: applied_model
  - question: Does this one passing window prove a plotting rule is continuous?
  - setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.
  - assumptions:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - inputs:
    - family: line
    - pointValue: 0.25
    - delta: 0.25
    - epsilon: 0.5
  - steps:
    - Item:
      - index: 1
      - expression: B=\frac14+\left|\frac14\right|=\frac12
      - reason: The supplied open neighborhood still has an unattained equality bound.
    - Item:
      - index: 2
      - expression: \lim_{x\to0}f(x)=0\ne\frac14=f(0)
      - reason: The separately assigned value disagrees with the limit.
  - result:
    - approximate: 0.5
  - interpretation: The current window passes, but the function is discontinuous. A tolerance of one eighth cannot be satisfied by any positive input radius.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 0.5
  - limits: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - preset:
    - family: line
    - pointValue: 0.25
    - delta: 0.25
    - epsilon: 0.5
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
- Item:
  - id: math:example:continuity:case-3
  - title: A continuous function can fail a wide supplied window
  - role: applied_model
  - question: Does this one passing window prove a plotting rule is continuous?
  - setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.
  - assumptions:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - inputs:
    - family: line
    - pointValue: 0
    - delta: 1
    - epsilon: 0.5
  - steps:
    - Item:
      - index: 1
      - expression: B=1+|0|=1>\frac12
      - reason: The chosen neighborhood is too wide for the chosen tolerance.
    - Item:
      - index: 2
      - expression: \delta=\frac12\ \Longrightarrow\ B=\frac12
      - reason: A narrower open neighborhood works for the same tolerance.
  - result:
    - approximate: 1.0
  - interpretation: This supplied window fails, although the function is continuous. The definition permits choosing a suitable radius for each tolerance.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 1.0
  - limits: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - preset:
    - family: line
    - pointValue: 0
    - delta: 1
    - epsilon: 0.5
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
- Item:
  - id: math:example:continuity:case-4
  - title: An attained jump bound fails at equality
  - role: applied_model
  - question: Does this one passing window prove a plotting rule is continuous?
  - setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.
  - assumptions:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - inputs:
    - family: jump
    - pointValue: 0
    - delta: 0.5
    - epsilon: 1
  - steps:
    - Item:
      - index: 1
      - expression: B=1+|0|=1
      - reason: Both sides of the jump attain distance one from the assigned center.
    - Item:
      - index: 2
      - expression: |f(1/4)-0|=1=\varepsilon
      - reason: An actual tested input violates the strict output requirement.
  - result:
    - approximate: 1.0
  - interpretation: The window fails at equality. Shrinking its radius cannot reduce this two-sided jump bound.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 1.0
  - limits: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - preset:
    - family: jump
    - pointValue: 0
    - delta: 0.5
    - epsilon: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
- Item:
  - id: math:example:continuity:case-5
  - title: A generous window does not repair a jump
  - role: applied_model
  - question: Does this one passing window prove a plotting rule is continuous?
  - setting: A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.
  - assumptions:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.
  - inputs:
    - family: jump
    - pointValue: 0
    - delta: 0.5
    - epsilon: 1.125
  - steps:
    - Item:
      - index: 1
      - expression: B=1<\frac98
      - reason: The attained distance lies strictly inside this generous tolerance.
    - Item:
      - index: 2
      - expression: \lim_{x\to0^-}f(x)=-1\ne1=\lim_{x\to0^+}f(x)
      - reason: Distinct one-sided limits rule out continuity independently of the supplied window.
  - result:
    - approximate: 1.0
  - interpretation: The current window passes, but the jump remains discontinuous for every assigned center value.
  - independent check:
    - method: Independent Python complex phase, exact rational comparison of binary inputs, or 75-digit Decimal bisection and candidate comparison.
    - expected: 1.0
  - limits: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - preset:
    - family: jump
    - pointValue: 0
    - delta: 0.5
    - epsilon: 1.125
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent subject review pending
    - external source refs:
      []
  - conditions to check:
    - The center value lies from −1 to 1, delta from 1/16 to 3/2, and epsilon from 1/16 to 2. Both radii are strictly positive.
    - For nonzero input the line is f(x)=x; the jump is −1 for negative input and +1 for positive input. Both assign f(0)=c. The punctured test excludes zero and both input boundaries.

## Interactive

- component id: component:continuity
- renderer id: continuity-visual-model
- renderer version: 1
- model id: continuity-visual-model
- model revision: 1
- expression id: ast:continuity:expression
- interaction status: implemented
- description: A real function is continuous at a point when it is defined there and, for every positive output tolerance, some positive input radius makes all sufficiently nearby function values stay within that tolerance of the point value. The punctured form tests nearby inputs other than the point itself. This lesson separates the full quantified definition from one supplied window. For a line away from zero with assigned value c at zero, the window-distance supremum is delta plus the absolute value of c and is not attained. For a two-sided jump from minus one to plus one, it is one plus the absolute value of c and is attained. Equality with the tolerance therefore passes the open line window but fails the jump window. Only the line with c equal to zero is continuous at zero.
- controls:
  - Item:
    - id: family
    - type: enum
    - default: line
    - values:
      - line
      - jump
    - value labels:
      - line: Punctured line
      - jump: Jump at zero
  - Item:
    - id: pointValue
    - type: number
    - default: 0
    - min: -1
    - max: 1
    - step: 0.125
  - Item:
    - id: delta
    - type: number
    - default: 0.5
    - min: 0.0625
    - max: 1.5
    - step: 0.0625
  - Item:
    - id: epsilon
    - type: number
    - default: 0.5
    - min: 0.0625
    - max: 2
    - step: 0.0625
- expected cases:
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: 0.5
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: 0.5
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - family: line
      - pointValue: 0.25
      - delta: 0.25
      - epsilon: 0.5
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 1
      - epsilon: 0.5
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - family: jump
      - pointValue: 0
      - delta: 0.5
      - epsilon: 1
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - family: jump
      - pointValue: 0
      - delta: 0.5
      - epsilon: 1.125
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - family: line
      - pointValue: -0.5
      - delta: 0.5
      - epsilon: 1
    - status: valid
    - output: 1.0
  - Item:
    - input:
      - family: jump
      - pointValue: -0.5
      - delta: 0.0625
      - epsilon: 1.5
    - status: valid
    - output: 1.5
  - Item:
    - input:
      - family: jump
      - pointValue: 0.5
      - delta: 1.5
      - epsilon: 2
    - status: valid
    - output: 1.5
  - Item:
    - input:
      - family: line
      - pointValue: 1
      - delta: 1.5
      - epsilon: 0.0625
    - status: valid
    - output: 2.5
  - Item:
    - input:
      - family: jump
      - pointValue: 0
      - delta: 0
      - epsilon: 1
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: 0
    - status: invalid_parameters
  - Item:
    - input:
      - family: unknown
      - pointValue: 0
      - delta: 0.5
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: true
      - delta: 0.5
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 2
      - delta: 0.5
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: null
      - delta: 0.5
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: true
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 2
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: null
      - epsilon: 0.5
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: true
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: 2
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: null
    - status: invalid_parameters
  - Item:
    - input:
      - family: line
      - pointValue: 0
      - delta: 0.5
      - epsilon: 0.03125
    - status: invalid_parameters
- compute: \begin{gathered}f(0)=c,\quad B=\sup_{0<|x|<\delta}|f(x)-c|.\\ f\text{ continuous at }0\ \Longleftrightarrow\ \forall\varepsilon>0\ \exists\delta>0\ \forall x:\quad 0<|x|<\delta\Rightarrow |f(x)-c|<\varepsilon.\end{gathered}
- numeric tolerance: 5e-12
- invariants:
  - Story, formula, readout and measured views evaluate the same shared input state.
  - All coordinate scales stay fixed across current and pinned cases.
  - For the line, the triangle inequality bounds |x−c| by |x|+|c|, which is strictly smaller than δ+|c| inside the open input window. Points approaching the endpoint opposite the sign of c approach that supremum. Thus B≤ε is necessary and sufficient. For the jump, the two actual distances are |−1−c| and |1−c|; their maximum is 1+|c| and is attained, so B<ε is necessary and sufficient. The line limit is zero; the jump has distinct one-sided limits.
- limits:
  - At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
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
  - prompt: Does this one passing window prove a plotting rule is continuous?
  - answer: A real function is continuous at a point when it is defined there and, for every positive output tolerance, some positive input radius makes all sufficiently nearby function values stay within that tolerance of the point value. The punctured form tests nearby inputs other than the point itself. This lesson separates the full quantified definition from one supplied window. For a line away from zero with assigned value c at zero, the window-distance supremum is delta plus the absolute value of c and is not attained. For a two-sided jump from minus one to plus one, it is one plus the absolute value of c and is attained. Equality with the tolerance therefore passes the open line window but fails the jump window. Only the line with c equal to zero is continuous at zero.
- Item:
  - prompt: What does each visual measure?
  - answer: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.

## Representations

- Item:
  - kind: geometry
  - description: A punctured input strip, strict output band and isolated center point expose the window test.
- Item:
  - kind: graph
  - description: The punctured-window supremum versus input radius, compared with the selected output tolerance.
- Item:
  - kind: substitution
  - description: For the line, the triangle inequality bounds |x−c| by |x|+|c|, which is strictly smaller than δ+|c| inside the open input window. Points approaching the endpoint opposite the sign of c approach that supremum. Thus B≤ε is necessary and sufficient. For the jump, the two actual distances are |−1−c| and |1−c|; their maximum is 1+|c| and is attained, so B<ε is necessary and sufficient. The line limit is zero; the jump has distinct one-sided limits.

## Applications

- Item:
  - context: An open line window passes at equality
  - mapping: This window passes, and the line with center value zero is continuous at zero.
  - limitations: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - evidence kind: constructed_example
  - example ref: math:example:continuity:case-1
- Item:
  - context: One passing window hides a mismatched point
  - mapping: The current window passes, but the function is discontinuous. A tolerance of one eighth cannot be satisfied by any positive input radius.
  - limitations: At nonzero x the line family is f(x)=x and the jump family is −1 left of zero and +1 right of zero; both assign f(0)=c. The test uses 0<|x|<δ. For the line, B=δ+|c| is not attained, so this window passes when B≤ε. For the jump, B=1+|c| is attained, so it requires B<ε. Continuity at zero holds exactly for the line with c=0. A single passing window is not a proof of the quantified definition.
  - evidence kind: constructed_example
  - example ref: math:example:continuity:case-2

## Source Refs

- source:essential-change:continuity

## Review Gaps

- Independent mathematical and teaching review is pending.
- External sources, historical development and exact-edition book coverage have not been verified.
- The live bounded family illustrates rather than exhausts the general concept.
- Desktop and phone visual review remains pending; this work used offline programmatic checks only.

## Change Log

- Local expansion: original connected story, five distinct worked cases and quantitative measured views.

## Referenced source registry

- Source ID: source:essential-change:continuity. [Original offline derivation: Continuity at a single point](). Locator: content/cards/continuity.json; tools/essential_change_reference.py. Verification: unverified-offline. Rights: Original scenarios, calculations and code-native quantitative diagrams; no book exercise, illustration or chapter text reproduced.
