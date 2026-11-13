---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:central-limit-theorem", "id": "math:concept:central-limit-theorem", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:central-limit-theorem", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3d5bdd2e5013efb5e3becefd61e7c9ddc71783a251901b05f7f678ba07e35a0b"}, "purpose": "Why can averages approach a common shape without every individual value being normal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3d5bdd2e5013efb5e3becefd61e7c9ddc71783a251901b05f7f678ba07e35a0b", "status": "draft", "title": "Central limit theorem", "topics": ["mathematics", "probability", "central limit theorem"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Central limit theorem

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:central-limit-theorem; revision 0.1.0-draft. Setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist. Expression: $Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1),\qquad \mathrm{SE}(\bar X_n)=\sigma/\sqrt n$. Conditions required for a defined value (a case may test their violation): Independent identically distributed observations with finite mean and finite strictly positive variance. Convergence concerns distribution as n tends to infinity. No universal finite sample-size cutoff or approximation error is claimed. Scope: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.

## Schema Version

0.1.0

## Id

math:concept:central-limit-theorem

## Slug

central-limit-theorem

## Type

concept

## Title

Central limit theorem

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

- central limit theorem

## Branches

- probability

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can averages approach a common shape without every individual value being normal?

## Meaning

The classical central limit theorem says that a properly centered and scaled mean of iid variables with finite positive variance converges in distribution to a standard normal law. It is an asymptotic statement, while the standard-error formula follows exactly from independence and finite variance.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:sampling-distribution
  - math:concept:normal-distribution
  - math:concept:variance
- depth:
  []

## Definition

- setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
- formal latex: Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1),\qquad \mathrm{SE}(\bar X_n)=\sigma/\sqrt n
- signature:
  - Z n: standardized sample mean
  - \bar X n: mean statistic of n readings
  - \mu: common finite population mean
  - \sigma: positive finite individual standard deviation
  - n: number of independent identically distributed observations
  - SE: standard error of the specified statistic
  - N: normal distribution family notation
  - \bar X: random sample mean; a following n labels its sample size
- conditions:
  - Independent identically distributed observations with finite mean and finite strictly positive variance.
  - Convergence concerns distribution as n tends to infinity.
  - No universal finite sample-size cutoff or approximation error is claimed.
- domain notes: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:central-limit-theorem

## Grammar

- pronunciation: Central limit theorem
- expression latex: Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1),\qquad \mathrm{SE}(\bar X_n)=\sigma/\sqrt n
- formation rule: The classical central limit theorem says that a properly centered and scaled mean of iid variables with finite positive variance converges in distribution to a standard normal law. It is an asymptotic statement, while the standard-error formula follows exactly from independence and finite variance.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: Z_n
    - role: standardized sample mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X_n
    - role: mean statistic of n readings
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu
    - role: common finite population mean
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma
    - role: positive finite individual standard deviation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: number of independent identically distributed observations
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SE
    - role: standard error of the specified statistic
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N
    - role: normal distribution family notation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar X
    - role: random sample mean; a following n labels its sample size
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:central-limit-theorem:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1),\qquad \mathrm{SE}(\bar X_n)=\sigma/\sqrt n
      - scope ref: scope:central-limit-theorem
  - scopes:
    - Item:
      - id: scope:central-limit-theorem
      - kind: guidedConcept
      - domain condition: Independent identically distributed observations with finite mean and finite strictly positive variance. Convergence concerns distribution as n tends to infinity. No universal finite sample-size cutoff or approximation error is claimed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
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
  - claim: Remove the common mean from the average.
  - status: author-derived guided explanation; review pending
  - conditions: Independent identically distributed observations with finite mean and finite strictly positive variance. Convergence concerns distribution as n tends to infinity. No universal finite sample-size cutoff or approximation error is claimed.
  - derivation: \bar X_n-\mu
- Item:
  - claim: Independent averaging has standard deviation σ divided by √n.
  - status: author-derived guided explanation; review pending
  - conditions: Independent identically distributed observations with finite mean and finite strictly positive variance. Convergence concerns distribution as n tends to infinity. No universal finite sample-size cutoff or approximation error is claimed.
  - derivation: Z_n=(\bar X_n-\mu)/(\sigma/\sqrt n)
- Item:
  - claim: The standardized mean converges in distribution to the standard normal law.
  - status: author-derived guided explanation; review pending
  - conditions: Independent identically distributed observations with finite mean and finite strictly positive variance. Convergence concerns distribution as n tends to infinity. No universal finite sample-size cutoff or approximation error is claimed.
  - derivation: Z_n\xrightarrow{d}N(0,1)

## Examples

- Item:
  - id: math:example:central-limit-theorem:case-1
  - title: Mean of 4 independent readings
  - role: original_guided_example
  - question: Mean of 4 independent readings
  - setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
  - assumptions:
    - Use exactly the stated case givens: Independent identically distributed readings have μ=10 and σ=3 in a common unit; sample size n=4; a normal population is not assumed.
  - inputs:
    - description: Independent identically distributed readings have μ=10 and σ=3 in a common unit; sample size n=4; a normal population is not assumed.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{SE}=3/\sqrt{4}=1.5
      - reason: Finite variance and independence fix the mean’s standard deviation exactly.
    - Item:
      - index: 2
      - expression: Z_n=(\bar X_{4}-10)/(1.5)
      - reason: Center and scale the sample mean using its actual standard error.
  - result:
    - conclusion: Mean standard error 1.5 units; asymptotic standardized shape approaches N(0,1).
  - interpretation: The central limit theorem gives a limit as n grows. This finite sample size alone does not guarantee an accurate normal approximation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean standard error 1.5 units; asymptotic standardized shape approaches N(0,1).
  - limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed observations with finite mean and finite strictly positive variance.
    - Convergence concerns distribution as n tends to infinity.
    - No universal finite sample-size cutoff or approximation error is claimed.
- Item:
  - id: math:example:central-limit-theorem:case-2
  - title: Mean of 25 independent readings
  - role: original_guided_example
  - question: Mean of 25 independent readings
  - setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
  - assumptions:
    - Use exactly the stated case givens: Independent identically distributed readings have μ=10 and σ=3 in a common unit; sample size n=25; a normal population is not assumed.
  - inputs:
    - description: Independent identically distributed readings have μ=10 and σ=3 in a common unit; sample size n=25; a normal population is not assumed.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{SE}=3/\sqrt{25}=0.6
      - reason: Finite variance and independence fix the mean’s standard deviation exactly.
    - Item:
      - index: 2
      - expression: Z_n=(\bar X_{25}-10)/(0.6)
      - reason: Center and scale the sample mean using its actual standard error.
  - result:
    - conclusion: Mean standard error 0.6 units; asymptotic standardized shape approaches N(0,1).
  - interpretation: The central limit theorem gives a limit as n grows. This finite sample size alone does not guarantee an accurate normal approximation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean standard error 0.6 units; asymptotic standardized shape approaches N(0,1).
  - limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed observations with finite mean and finite strictly positive variance.
    - Convergence concerns distribution as n tends to infinity.
    - No universal finite sample-size cutoff or approximation error is claimed.
- Item:
  - id: math:example:central-limit-theorem:case-3
  - title: Mean of 100 independent readings
  - role: original_guided_example
  - question: Mean of 100 independent readings
  - setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
  - assumptions:
    - Use exactly the stated case givens: Independent identically distributed readings have μ=10 and σ=3 in a common unit; sample size n=100; a normal population is not assumed.
  - inputs:
    - description: Independent identically distributed readings have μ=10 and σ=3 in a common unit; sample size n=100; a normal population is not assumed.
  - steps:
    - Item:
      - index: 1
      - expression: \mathrm{SE}=3/\sqrt{100}=0.3
      - reason: Finite variance and independence fix the mean’s standard deviation exactly.
    - Item:
      - index: 2
      - expression: Z_n=(\bar X_{100}-10)/(0.3)
      - reason: Center and scale the sample mean using its actual standard error.
  - result:
    - conclusion: Mean standard error 0.3 units; asymptotic standardized shape approaches N(0,1).
  - interpretation: The central limit theorem gives a limit as n grows. This finite sample size alone does not guarantee an accurate normal approximation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean standard error 0.3 units; asymptotic standardized shape approaches N(0,1).
  - limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed observations with finite mean and finite strictly positive variance.
    - Convergence concerns distribution as n tends to infinity.
    - No universal finite sample-size cutoff or approximation error is claimed.
- Item:
  - id: math:example:central-limit-theorem:case-4
  - title: Solve for a standard-error target
  - role: original_guided_example
  - question: Solve for a standard-error target
  - setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
  - assumptions:
    - Use exactly the stated case givens: Independent finite-variance readings have σ=3; require mean standard error 0.5 units.
  - inputs:
    - description: Independent finite-variance readings have σ=3; require mean standard error 0.5 units.
  - steps:
    - Item:
      - index: 1
      - expression: 3/\sqrt n=0.5\ \Rightarrow\ \sqrt n=6
      - reason: Invert the exact independent-mean standard-error relation.
    - Item:
      - index: 2
      - expression: n=36
      - reason: Square the required root sample size.
  - result:
    - conclusion: n=36 gives the requested standard error under the stated model.
  - interpretation: A precision calculation does not determine whether a normal approximation is accurate for a particular skewed or heavy-tailed population.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: n=36 gives the requested standard error under the stated model.
  - limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed observations with finite mean and finite strictly positive variance.
    - Convergence concerns distribution as n tends to infinity.
    - No universal finite sample-size cutoff or approximation error is claimed.
- Item:
  - id: math:example:central-limit-theorem:case-5
  - title: A missing finite-variance premise
  - role: original_guided_example
  - question: A missing finite-variance premise
  - setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
  - assumptions:
    - Use exactly the stated case givens: A supplied iid Cauchy model has no finite mean or variance; averaging remains Cauchy under its stable-law property.
  - inputs:
    - description: A supplied iid Cauchy model has no finite mean or variance; averaging remains Cauchy under its stable-law property.
  - steps:
    - Item:
      - index: 1
      - expression: \mu,\sigma^2\quad\text{are not finite model parameters}
      - reason: The displayed finite-variance normalization is unavailable.
    - Item:
      - index: 2
      - expression: Z_n=\sqrt n(\bar X_n-\mu)/\sigma\quad\text{is not defined by this model}
      - reason: The classical iid finite-variance theorem cannot be invoked.
  - result:
    - conclusion: The classical central limit theorem’s premises fail.
  - interpretation: A large sample count alone does not repair undefined mean and variance; no normal-error claim follows here.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The classical central limit theorem’s premises fail.
  - limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent identically distributed observations with finite mean and finite strictly positive variance.
    - Convergence concerns distribution as n tends to infinity.
    - No universal finite sample-size cutoff or approximation error is claimed.

## Glossary

- Item:
  - id: local-prep-central-limit-theorem-iid
  - title: Independent and identically distributed
  - definition: Observations sharing one distribution and independent joint behavior.
  - example: Each reading uses the same model and contributes independent sampling information.
  - symbols:
    []
- Item:
  - id: local-prep-central-limit-theorem-distributional-limit
  - title: Convergence in distribution
  - definition: Convergence of cumulative probabilities at continuity points of the limiting distribution.
  - example: The CLT arrow describes convergence in distribution rather than equality of finite-sample laws.
  - symbols:
    - \xrightarrow{d}
- Item:
  - id: local-prep-central-limit-theorem-finite-variance
  - title: Finite variance premise
  - definition: The existence of a finite second centered moment for the stated probability model.
  - example: A Cauchy model does not supply the finite variance used by the classical theorem.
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
  - target: math:concept:sampling-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:normal-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:variance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:central-limit-theorem
- renderer id: central-limit-theorem-visual-model
- renderer version: 1
- model id: central-limit-theorem-visual-model
- model revision: 1
- expression id: ast:central-limit-theorem:expression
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
      - case-1: Mean of 4 independent readings
      - case-2: Mean of 25 independent readings
      - case-3: Mean of 100 independent readings
      - case-4: Solve for a standard-error target
      - case-5: A missing finite-variance premise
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
  - This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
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
  - prompt: Why can averages approach a common shape without every individual value being normal?
  - answer: The classical central limit theorem says that a properly centered and scaled mean of iid variables with finite positive variance converges in distribution to a standard normal law. It is an asymptotic statement, while the standard-error formula follows exactly from independence and finite variance.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Mean of 4 independent readings
  - mapping: The central limit theorem gives a limit as n grows. This finite sample size alone does not guarantee an accurate normal approximation.
  - limitations: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - evidence kind: constructed_example
  - example ref: math:example:central-limit-theorem:case-1
- Item:
  - context: Mean of 25 independent readings
  - mapping: The central limit theorem gives a limit as n grows. This finite sample size alone does not guarantee an accurate normal approximation.
  - limitations: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
  - evidence kind: constructed_example
  - example ref: math:example:central-limit-theorem:case-2

## Source Refs

- source:local-completion:central-limit-theorem

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:central-limit-theorem. [Original offline authoring: Central limit theorem](). Locator: content/planning/local-physical-preparation-completion.json · central-limit-theorem. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
