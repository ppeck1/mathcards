---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:lattice-identities:case-5", "id": "math:example:lattice-identities:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:lattice-identities", "example_id": "math:example:lattice-identities:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "85236fc743dc1195899d6277a1518e131b51dab3d3723db990d5705a7403d69c"}, "purpose": "Which equations hold in every lattice, and which require distributivity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "85236fc743dc1195899d6277a1518e131b51dab3d3723db990d5705a7403d69c", "status": "draft", "title": "Distributivity can fail", "topics": ["mathematics", "order-theory", "lattice identities"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Distributivity can fail

Parent card: math:concept:lattice-identities; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:lattice-identities; revision 0.1.0-draft. Setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets. Expression: $a\wedge(a\vee b)=a,\qquad a\vee(a\wedge b)=a$. Conditions required for a defined value (a case may test their violation): An identity quantifies over every variable assignment in the stated class. Set examples use intersection for meet and union for join. The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r. Scope: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.

Case unit math:example:lattice-identities:case-5. Setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets. Inputs: {"description": "Use lattice 0 < p,q,r < 1, with distinct middle elements pairwise incomparable."}. Result: {"conclusion": "p\\wedge(q\\vee r)=p\\ne0=(p\\wedge q)\\vee(p\\wedge r)"}. Limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.

## Complete worked case

- id: math:example:lattice-identities:case-5
- title: Distributivity can fail
- role: original_guided_example
- question: Distributivity can fail
- setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
- assumptions:
  - Use exactly the stated case givens: Use lattice 0 < p,q,r < 1, with distinct middle elements pairwise incomparable.
- inputs:
  - description: Use lattice 0 < p,q,r < 1, with distinct middle elements pairwise incomparable.
- steps:
  - Item:
    - index: 1
    - expression: q\vee r=1,\quad p\wedge q=p\wedge r=0
    - reason: Use the least upper and greatest lower bounds in the specified order.
  - Item:
    - index: 2
    - expression: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)
    - reason: This one substitution disproves a universal distributivity claim for all lattices.
- result:
  - conclusion: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)
- interpretation: This one substitution disproves a universal distributivity claim for all lattices.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)
- limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - An identity quantifies over every variable assignment in the stated class.
  - Set examples use intersection for meet and union for join.
  - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.

## Written exploration recipe

- component id: component:lattice-identities
- renderer id: lattice-identities-visual-model
- renderer version: 1
- model id: lattice-identities-visual-model
- model revision: 1
- expression id: ast:lattice-identities:expression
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
      - case-1: Absorb a union
      - case-2: Commute a join
      - case-3: Repeat a meet
      - case-4: Distribute in sets
      - case-5: Distributivity can fail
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
  - Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:lattice-identities. [Original offline authoring: Lattice identities](). Locator: content/planning/local-math-completion.json · lattice-identities. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
