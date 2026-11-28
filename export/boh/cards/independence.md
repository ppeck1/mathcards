---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:independence", "id": "math:concept:independence", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:independence", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3eb40dec50eefa9fc1b3add309bd1aecbf0bd502ed8e3b3ce536fccc23f7d408"}, "purpose": "Does learning one event change the probability of another?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3eb40dec50eefa9fc1b3add309bd1aecbf0bd502ed8e3b3ce536fccc23f7d408", "status": "draft", "title": "Independence", "topics": ["mathematics", "probability", "independence"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Independence

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:independence; revision 0.1.0-draft. Setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins. Expression: $P(A\cap B)=P(A)P(B),\qquad P(A\mid B)=P(A)\quad(P(B)>0)$. Conditions required for a defined value (a case may test their violation): The product identity defines pairwise event independence. The conditional expression requires positive P(B). Separate marginal probabilities do not determine the intersection. Scope: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.

## Schema Version

0.1.0

## Id

math:concept:independence

## Slug

independence

## Type

concept

## Title

Independence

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

- independence

## Branches

- probability

## Expressive Job

- describe
- relate
- reason

## Purpose

Does learning one event change the probability of another?

## Meaning

Two events are independent when the probability of their intersection equals the product of their probabilities. If the conditioning event has positive probability, this is equivalent to the conditional probability remaining unchanged. Independence is a property of a joint model, not a synonym for disjointness.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:events
  - math:concept:conditional-probability
- depth:
  []

## Definition

- setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
- formal latex: P(A\cap B)=P(A)P(B),\qquad P(A\mid B)=P(A)\quad(P(B)>0)
- signature:
  - P: probability of an event
  - P(A\mid B): conditional probability of A given B
  - A: first event in the declared joint probability model
  - B: second event in the declared joint probability model
- conditions:
  - The product identity defines pairwise event independence.
  - The conditional expression requires positive P(B).
  - Separate marginal probabilities do not determine the intersection.
- domain notes: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:independence

## Grammar

- pronunciation: Independence
- expression latex: P(A\cap B)=P(A)P(B),\qquad P(A\mid B)=P(A)\quad(P(B)>0)
- formation rule: Two events are independent when the probability of their intersection equals the product of their probabilities. If the conditioning event has positive probability, this is equivalent to the conditional probability remaining unchanged. Independence is a property of a joint model, not a synonym for disjointness.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: P
    - role: probability of an event
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P(A\mid B)
    - role: conditional probability of A given B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: first event in the declared joint probability model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second event in the declared joint probability model
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:independence:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: P(A\cap B)=P(A)P(B),\qquad P(A\mid B)=P(A)\quad(P(B)>0)
      - scope ref: scope:independence
  - scopes:
    - Item:
      - id: scope:independence
      - kind: guidedConcept
      - domain condition: The product identity defines pairwise event independence. The conditional expression requires positive P(B). Separate marginal probabilities do not determine the intersection.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: State the two event probabilities.
  - status: author-derived guided explanation; review pending
  - conditions: The product identity defines pairwise event independence. The conditional expression requires positive P(B). Separate marginal probabilities do not determine the intersection.
  - derivation: P(A),P(B)
- Item:
  - claim: Independence demands a specific intersection probability.
  - status: author-derived guided explanation; review pending
  - conditions: The product identity defines pairwise event independence. The conditional expression requires positive P(B). Separate marginal probabilities do not determine the intersection.
  - derivation: P(A\cap B)=P(A)P(B)
- Item:
  - claim: Divide by P(B) only when it is positive.
  - status: author-derived guided explanation; review pending
  - conditions: The product identity defines pairwise event independence. The conditional expression requires positive P(B). Separate marginal probabilities do not determine the intersection.
  - derivation: P(A\mid B)=P(A\cap B)/P(B)

## Examples

- Item:
  - id: math:example:independence:case-1
  - title: An independent table entry
  - role: original_guided_example
  - question: An independent table entry
  - setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
  - assumptions:
    - Use exactly the stated case givens: P(A)=0.4, P(B)=0.5 and supplied joint P(A∩B)=0.2.
  - inputs:
    - description: P(A)=0.4, P(B)=0.5 and supplied joint P(A∩B)=0.2.
  - steps:
    - Item:
      - index: 1
      - expression: P(A)P(B)=0.4(0.5)=0.2
      - reason: Compute the product predicted by independence.
    - Item:
      - index: 2
      - expression: P(A\mid B)=0.2/0.5=0.4
      - reason: The conditional probability equals the original margin.
  - result:
    - conclusion: The supplied events are independent.
  - interpretation: The conclusion uses the joint entry as well as both margins.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The supplied events are independent.
  - limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The product identity defines pairwise event independence.
    - The conditional expression requires positive P(B).
    - Separate marginal probabilities do not determine the intersection.
- Item:
  - id: math:example:independence:case-2
  - title: An associated table entry
  - role: original_guided_example
  - question: An associated table entry
  - setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
  - assumptions:
    - Use exactly the stated case givens: P(A)=0.4, P(B)=0.5 and supplied joint P(A∩B)=0.3.
  - inputs:
    - description: P(A)=0.4, P(B)=0.5 and supplied joint P(A∩B)=0.3.
  - steps:
    - Item:
      - index: 1
      - expression: 0.3\ne0.4(0.5)=0.2
      - reason: The intersection fails the product test.
    - Item:
      - index: 2
      - expression: P(A\mid B)=0.3/0.5=0.6
      - reason: Conditioning changes the probability from 0.4 to 0.6.
  - result:
    - conclusion: The supplied events are dependent.
  - interpretation: The difference describes a probability association, not its cause.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The supplied events are dependent.
  - limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The product identity defines pairwise event independence.
    - The conditional expression requires positive P(B).
    - Separate marginal probabilities do not determine the intersection.
- Item:
  - id: math:example:independence:case-3
  - title: Positive disjoint events
  - role: original_guided_example
  - question: Positive disjoint events
  - setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
  - assumptions:
    - Use exactly the stated case givens: P(A)=0.25, P(B)=0.5 and A∩B is empty.
  - inputs:
    - description: P(A)=0.25, P(B)=0.5 and A∩B is empty.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cap B)=0
      - reason: Disjoint events cannot occur together.
    - Item:
      - index: 2
      - expression: P(A)P(B)=0.25(0.5)=0.125\ne0
      - reason: Positive disjoint margins fail the independence product test.
  - result:
    - conclusion: The events are not independent.
  - interpretation: Knowing B occurred rules out A, so it changes A’s probability.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The events are not independent.
  - limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The product identity defines pairwise event independence.
    - The conditional expression requires positive P(B).
    - Separate marginal probabilities do not determine the intersection.
- Item:
  - id: math:example:independence:case-4
  - title: Recover a required joint entry
  - role: original_guided_example
  - question: Recover a required joint entry
  - setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
  - assumptions:
    - Use exactly the stated case givens: An independent model must have P(A)=0.3 and P(B)=0.2.
  - inputs:
    - description: An independent model must have P(A)=0.3 and P(B)=0.2.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cap B)=0.3(0.2)=0.06
      - reason: Independence specifies the joint weight.
    - Item:
      - index: 2
      - expression: P(A\cap B^c)=0.3-0.06=0.24
      - reason: Recover the remaining A row entry by subtracting the overlap.
  - result:
    - conclusion: Required joint entry 0.06 and A-without-B entry 0.24.
  - interpretation: This constructs a consistent independent model rather than inferring independence from margins alone.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required joint entry 0.06 and A-without-B entry 0.24.
  - limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The product identity defines pairwise event independence.
    - The conditional expression requires positive P(B).
    - Separate marginal probabilities do not determine the intersection.
- Item:
  - id: math:example:independence:case-5
  - title: Zero conditioning probability
  - role: original_guided_example
  - question: Zero conditioning probability
  - setting: A fictional two-label joint table tracks whether a tile is red and whether it is large. Its joint probability is compared with the product implied by the separate margins.
  - assumptions:
    - Use exactly the stated case givens: P(B)=0 and P(A)=0.6 in an otherwise valid model.
  - inputs:
    - description: P(B)=0 and P(A)=0.6 in an otherwise valid model.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cap B)=0=P(A)P(B)
      - reason: The null event satisfies the product definition with every A.
    - Item:
      - index: 2
      - expression: P(A\mid B)=0/0\quad\text{is undefined here}
      - reason: The elementary conditional formula cannot divide by a zero event probability.
  - result:
    - conclusion: Product independence holds, while this elementary conditional probability is undefined.
  - interpretation: The positive-conditioning assumption matters even when the product definition is valid.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Product independence holds, while this elementary conditional probability is undefined.
  - limits: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The product identity defines pairwise event independence.
    - The conditional expression requires positive P(B).
    - Separate marginal probabilities do not determine the intersection.

## Glossary

- Item:
  - id: local-prep-independence-event-independence
  - title: Event independence
  - definition: The factorization P(A∩B)=P(A)P(B) in a declared model.
  - example: Margins 0.4 and 0.5 require joint weight 0.2 for independence.
  - symbols:
    []
- Item:
  - id: local-prep-independence-conditional-probability
  - title: Conditional probability
  - definition: Probability within a specified positive-probability conditioning event.
  - example: Joint weight 0.2 divided by conditioning weight 0.5 gives 0.4.
  - symbols:
    []
- Item:
  - id: local-prep-independence-pairwise-versus-mutual
  - title: Pairwise and mutual independence
  - definition: Pairwise independence checks event pairs; mutual independence also requires factorization for larger intersections.
  - example: Passing three pairwise checks alone does not prove three events jointly independent.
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
  - target: math:concept:events
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:conditional-probability
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:independence
- renderer id: independence-visual-model
- renderer version: 1
- model id: independence-visual-model
- model revision: 1
- expression id: ast:independence:expression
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
      - case-1: An independent table entry
      - case-2: An associated table entry
      - case-3: Positive disjoint events
      - case-4: Recover a required joint entry
      - case-5: Zero conditioning probability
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
  - The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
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
  - prompt: Does learning one event change the probability of another?
  - answer: Two events are independent when the probability of their intersection equals the product of their probabilities. If the conditioning event has positive probability, this is equivalent to the conditional probability remaining unchanged. Independence is a property of a joint model, not a synonym for disjointness.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: An independent table entry
  - mapping: The conclusion uses the joint entry as well as both margins.
  - limitations: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - evidence kind: constructed_example
  - example ref: math:example:independence:case-1
- Item:
  - context: An associated table entry
  - mapping: The difference describes a probability association, not its cause.
  - limitations: The finite examples check the supplied joint model. They do not establish causal separation or independence in an unobserved population.
  - evidence kind: constructed_example
  - example ref: math:example:independence:case-2

## Source Refs

- source:local-completion:independence

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:independence. [Original offline authoring: Independence](). Locator: content/planning/local-physical-preparation-completion.json · independence. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
