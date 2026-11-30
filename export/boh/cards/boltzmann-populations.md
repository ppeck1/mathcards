---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:boltzmann-populations", "id": "math:concept:boltzmann-populations", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:boltzmann-populations", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d72854d74a7756da2564c011f589ce43b2f1dd00c57602b55af4c3e1238c295e"}, "purpose": "Can an upper energy group be more likely than the lower group?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d72854d74a7756da2564c011f589ce43b2f1dd00c57602b55af4c3e1238c295e", "status": "draft", "title": "Boltzmann populations: a group and its microstates", "topics": ["mathematics", "statistical-mechanics", "probability", "boltzmann populations"], "type": "reference", "updated": "2026-11-30T00:00:00Z", "version": "0.1.0-draft"}
---

# Boltzmann populations: a group and its microstates

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:boltzmann-populations; revision 0.1.0-draft. Setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts. Expression: $\theta=\Delta E/k_B,\quad q=\exp(-\theta/T),\quad Z=1+gq,\quad p_0=1/Z,\quad p_s=q/Z,\quad p_u=gq/Z,\quad M=\theta p_u$. Conditions required for a defined value (a case may test their violation): Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure. Scope: Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure.

## Schema Version

0.1.0

## Id

math:concept:boltzmann-populations

## Slug

boltzmann-populations

## Type

concept

## Title

Boltzmann populations: a group and its microstates

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-30T00:00:00Z

## Review

- mathematics: Original derivations with independent high-precision reference cases; independent mathematical and teaching review pending.
- history: Primary academic formulas/constants checked; no historical priority or exact-edition book-page claim.
- interaction: Quantitative Geometry and Graph on fixed scales; browser, phone and assistive-technology review pending.

## Source Policy

Original fictional laboratories, worked examples and code-native diagrams. Primary references support stated formulas; no book exercise or figure is reproduced and no whole-theory qualification is claimed.

## Aliases

- boltzmann populations

## Branches

- statistical-mechanics
- probability

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Can an upper energy group be more likely than the lower group?

## Meaning

For one unit in a thermal bath, each microstate receives a weight exp(−energy/(k_B T)). This model has one lower state and g equally energetic upper states. The partition function normalizes all state weights. Upper-group probability adds the g upper probabilities, while one upper microstate has only one of those equal shares. The mean energy divided by k_B is an energy coordinate in kelvin units, not a temperature.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:expected-value
  - math:concept:exponential-change
  - math:concept:statistical-mechanics
- depth:
  []

## Definition

- setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
- formal latex: \theta=\Delta E/k_B,\quad q=\exp(-\theta/T),\quad Z=1+gq,\quad p_0=1/Z,\quad p_s=q/Z,\quad p_u=gq/Z,\quad M=\theta p_u
- signature:
  - T: Bath temperature
  - θ: Energy gap divided by the Boltzmann constant
  - g: Whole number of equally energetic upper states
  - q: Weight of one upper state relative to the lower state
  - Z: Single-unit canonical partition function
  - p₀: Probability of the single lower state
  - pₛ: Probability of one upper microstate
  - pᵤ: Probability of the entire upper energy group
  - M: Mean energy divided by the Boltzmann constant
- conditions:
  - Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure.
- domain notes: Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure.
- proof status: Exact bounded model formula with finite floating presentation; human review pending.
- source refs:
  - source:statistical-physics:boltzmann-populations
  - source:statistical-physics:boltzmann-background
  - source:statistical-physics:constants-background

## Grammar

- pronunciation: Boltzmann populations: a group and its microstates
- expression latex: \theta=\Delta E/k_B,\quad q=\exp(-\theta/T),\quad Z=1+gq,\quad p_0=1/Z,\quad p_s=q/Z,\quad p_u=gq/Z,\quad M=\theta p_u
- formation rule: For one unit in a thermal bath, each microstate receives a weight exp(−energy/(k_B T)). This model has one lower state and g equally energetic upper states. The partition function normalizes all state weights. Upper-group probability adds the g upper probabilities, while one upper microstate has only one of those equal shares. The mean energy divided by k_B is an energy coordinate in kelvin units, not a temperature.
- precedence: Form dimensionless exponential or logarithm arguments, normalize probabilities or composition, then apply physical scaling.
- symbols:
  - Item:
    - token: T
    - role: Bath temperature
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: θ
    - role: Energy gap divided by the Boltzmann constant
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: g
    - role: Whole number of equally energetic upper states
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: q
    - role: Weight of one upper state relative to the lower state
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: Z
    - role: Single-unit canonical partition function
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: p₀
    - role: Probability of the single lower state
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: pₛ
    - role: Probability of one upper microstate
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: pᵤ
    - role: Probability of the entire upper energy group
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: M
    - role: Mean energy divided by the Boltzmann constant
    - type: Declared physical quantity, state count or normalized probability
- ast:
  - id: ast:boltzmann-populations:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:temperature
      - kind: variable
      - type: Real physical input
      - symbol: T
      - scope ref: scope:boltzmann-populations
    - Item:
      - id: n:gap
      - kind: variable
      - type: Real physical input
      - symbol: θ
      - scope ref: scope:boltzmann-populations
    - Item:
      - id: n:degeneracy
      - kind: variable
      - type: Whole microstate count
      - symbol: g
      - scope ref: scope:boltzmann-populations
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded physical state rule
      - ref: \theta=\Delta E/k_B,\quad q=\exp(-\theta/T),\quad Z=1+gq,\quad p_0=1/Z,\quad p_s=q/Z,\quad p_u=gq/Z,\quad M=\theta p_u
    - Item:
      - id: n:bound-temperature
      - kind: apply
      - type: Partially specified physical state
      - function: n:rule
      - argument: n:temperature
    - Item:
      - id: n:bound-gap
      - kind: apply
      - type: Partially specified physical state
      - function: n:bound-temperature
      - argument: n:gap
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical output
      - function: n:bound-gap
      - argument: n:degeneracy
  - scopes:
    - Item:
      - id: scope:boltzmann-populations
      - kind: modelExpression
      - free variables:
        - T
        - θ
        - g
      - domain condition: Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure.
- parse errors:
  - Item:
    - input: A fractional state count or out-of-range physical value
    - status: invalid_parameters
    - reason: Use every declared input domain; state degeneracy is an integer.
- ast coverage: Typed curried application of every actual live control; pure evaluation implements the declared physical model.
- output symbol bindings:
  - T: temperature
  - θ: gap
  - g: degeneracy
  - q: boltzmannFactor
  - Z: partitionFunction
  - p₀: lowerProbability
  - pₛ: perUpperProbability
  - pᵤ: output
  - M: meanEnergyOverKb

## Properties

- Item:
  - claim: Zero gap makes all microstates equally likely
  - conditions: The declared fixed-parameter physical model and its stated zero extensions.
  - derivation: \theta=0\implies p_0=p_s=1/(1+g),\qquad p_u=g/(1+g)
  - status: Original consequence of the stated equations.
  - example ref: math:example:boltzmann-populations:case-1
- Item:
  - claim: Group probabilities normalize to one
  - conditions: The declared fixed-parameter physical model and its stated zero extensions.
  - derivation: p_0+p_u=1,\qquad p_u=gp_s
  - status: Original consequence of the stated equations.
  - example ref: math:example:boltzmann-populations:case-1
- Item:
  - claim: The mean lies between the two level energies
  - conditions: The declared fixed-parameter physical model and its stated zero extensions.
  - derivation: 0\le M=\theta p_u\le\theta
  - status: Original consequence of the stated equations.
  - example ref: math:example:boltzmann-populations:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independent teaching review and original-edition book alignment before adding historical claims.
- reader text: Primary formulas are linked; no historical priority or exact-edition claim is made.

## Connections

- Item:
  - target: math:concept:probability-distribution
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:expected-value
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:exponential-change
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:statistical-mechanics
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []

## Examples

- Item:
  - id: math:example:boltzmann-populations:case-1
  - title: One upper state with no energy gap
  - role: original_worked_derivation
  - question: One upper state with no energy gap
  - setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
  - assumptions:
    - The bath remains at 400 K; the independent units have one lower state and exactly 1 equal-energy upper states.
  - inputs:
    - temperature: 400
    - gap: 0
    - degeneracy: 1
  - steps:
    - Item:
      - index: 1
      - expression: q=\exp(0)=1,\quad Z=1+1=2
      - reason: The two states have equal energy and equal weight.
    - Item:
      - index: 2
      - expression: p_u=1/2,\quad M=0
      - reason: The upper group is one of two equally likely states.
  - result:
    - exact: 1/2
  - interpretation: The upper group has probability one half; the zero energy reference makes the mean energy zero.
  - independent check:
    - method: Independent 450-digit Decimal state enumeration.
    - expected: Reference output: 0.5 dimensionless probability
  - limits: Use the declared formal model.
  - preset:
    - temperature: 400
    - gap: 0
    - degeneracy: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:boltzmann-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Temperature 400 K, gap 0 K and whole degeneracy 1 lie in the declared ranges.
- Item:
  - id: math:example:boltzmann-populations:case-2
  - title: Four upper states at the same energy as the lower state
  - role: original_worked_derivation
  - question: Four upper states at the same energy as the lower state
  - setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
  - assumptions:
    - The bath remains at 700 K; the independent units have one lower state and exactly 4 equal-energy upper states.
  - inputs:
    - temperature: 700
    - gap: 0
    - degeneracy: 4
  - steps:
    - Item:
      - index: 1
      - expression: q=1,\quad Z=1+4=5
      - reason: Count five microstates, not two groups.
    - Item:
      - index: 2
      - expression: p_s=1/5,\quad p_u=4/5
      - reason: Sum the four disjoint upper-state probabilities.
  - result:
    - exact: 4/5
  - interpretation: The upper group is more likely because it contains four states, although every individual state is equally likely.
  - independent check:
    - method: Independent 450-digit Decimal state enumeration.
    - expected: Reference output: 0.8 dimensionless probability
  - limits: Use the declared formal model.
  - preset:
    - temperature: 700
    - gap: 0
    - degeneracy: 4
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:boltzmann-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Temperature 700 K, gap 0 K and whole degeneracy 4 lie in the declared ranges.
- Item:
  - id: math:example:boltzmann-populations:case-3
  - title: A gap twice the bath energy scale
  - role: original_worked_derivation
  - question: A gap twice the bath energy scale
  - setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
  - assumptions:
    - The bath remains at 300 K; the independent units have one lower state and exactly 1 equal-energy upper states.
  - inputs:
    - temperature: 300
    - gap: 600
    - degeneracy: 1
  - steps:
    - Item:
      - index: 1
      - expression: \theta/T=600/300=2,\quad q=\exp(-2)
      - reason: Compare the energy gap with the bath energy scale.
    - Item:
      - index: 2
      - expression: p_u=\frac{\exp(-2)}{1+\exp(-2)}
      - reason: Normalize the single upper-state weight with both groups.
  - result:
    - exact: exp(−2)/(1+exp(−2))
  - interpretation: The expected upper fraction is about 0.1192. No random particle count is sampled.
  - independent check:
    - method: Independent 450-digit Decimal state enumeration.
    - expected: Reference output: 0.11920292202211756 dimensionless probability
  - limits: Use the declared formal model.
  - preset:
    - temperature: 300
    - gap: 600
    - degeneracy: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:boltzmann-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Temperature 300 K, gap 600 K and whole degeneracy 1 lie in the declared ranges.
- Item:
  - id: math:example:boltzmann-populations:case-4
  - title: Two upper states share a 600 K energy coordinate
  - role: original_worked_derivation
  - question: Two upper states share a 600 K energy coordinate
  - setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
  - assumptions:
    - The bath remains at 500 K; the independent units have one lower state and exactly 2 equal-energy upper states.
  - inputs:
    - temperature: 500
    - gap: 600
    - degeneracy: 2
  - steps:
    - Item:
      - index: 1
      - expression: q=\exp(-1.2),\quad Z=1+2\exp(-1.2)
      - reason: The group weight includes the two distinct upper states.
    - Item:
      - index: 2
      - expression: p_u=\frac{2\exp(-1.2)}{1+2\exp(-1.2)},\quad M=600p_u
      - reason: Use total group probability in the mean energy.
  - result:
    - exact: 2 exp(−1.2)/(1+2 exp(−1.2))
  - interpretation: Each upper state has half the upper-group probability; the mean energy marker uses their combined expected share.
  - independent check:
    - method: Independent 450-digit Decimal state enumeration.
    - expected: Reference output: 0.37593158741542193 dimensionless probability
  - limits: Use the declared formal model.
  - preset:
    - temperature: 500
    - gap: 600
    - degeneracy: 2
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:boltzmann-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Temperature 500 K, gap 600 K and whole degeneracy 2 lie in the declared ranges.
- Item:
  - id: math:example:boltzmann-populations:case-5
  - title: The largest gap in the coldest allowed bath
  - role: original_worked_derivation
  - question: The largest gap in the coldest allowed bath
  - setting: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
  - assumptions:
    - The bath remains at 200 K; the independent units have one lower state and exactly 4 equal-energy upper states.
  - inputs:
    - temperature: 200
    - gap: 2000
    - degeneracy: 4
  - steps:
    - Item:
      - index: 1
      - expression: \theta/T=2000/200=10
      - reason: Use the declared viewing boundaries.
    - Item:
      - index: 2
      - expression: p_u=\frac{4\exp(-10)}{1+4\exp(-10)}
      - reason: Retain the small nonzero group weight rather than labeling it zero.
  - result:
    - exact: 4 exp(−10)/(1+4 exp(−10))
  - interpretation: Even four upper states together have a small but nonzero expected share in this cold-bath case.
  - independent check:
    - method: Independent 450-digit Decimal state enumeration.
    - expected: Reference output: 0.00018156674657977172 dimensionless probability
  - limits: Use the declared formal model.
  - preset:
    - temperature: 200
    - gap: 2000
    - degeneracy: 4
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:boltzmann-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Temperature 200 K, gap 2000 K and whole degeneracy 4 lie in the declared ranges.

## Glossary

- Item:
  - id: statistical-physics-boltzmann-populations-state-degeneracy
  - title: Upper-level degeneracy
  - definition: The number g of distinct microstates at the same upper energy. The lower group in this model has one microstate.
  - example: At zero gap and g=4, each of the five states has probability one fifth, so the upper group has probability four fifths.
  - symbols:
    []
- Item:
  - id: statistical-physics-boltzmann-populations-partition-function
  - title: Single-unit partition function
  - definition: The sum of the weights of all microstates of one unit, used to normalize its thermal probabilities. Independent units do not interact in this construction.
  - example: One lower weight and g equal upper weights sum to Z=1+gq.
  - symbols:
    []
- Item:
  - id: statistical-physics-boltzmann-populations-group-probability
  - title: Energy-group probability
  - definition: The probability of any state in the named energy group. Sum the probabilities of its disjoint microstates rather than confusing the group with one microstate.
  - example: The upper group has g times the probability of one upper state.
  - symbols:
    []
- Item:
  - id: statistical-physics-boltzmann-populations-energy-over-kb
  - title: Energy in kelvin coordinates
  - definition: An energy divided by the Boltzmann constant, with unit kelvin. This rescaling does not make the quantity a bath temperature.
  - example: A level height of 600 K means an energy of 600 times the Boltzmann constant.
  - symbols:
    []
- Item:
  - id: statistical-physics-boltzmann-populations-boltzmann-constant
  - title: Boltzmann constant
  - definition: The physical constant k_B relating temperature and energy scales. Its SI value is exactly 1.380649×10⁻²³ J/K; computed representations use ordinary floating arithmetic.
  - example: The energy gap divided by the Boltzmann constant defines θ.
  - symbols:
    - k_B
- Item:
  - id: statistical-physics-boltzmann-populations-energy-gap
  - title: Physical energy gap
  - definition: The upper-state energy minus the lower-state energy. Its physical unit is joule; this lesson controls and plots the scaled value θ=ΔE/k_B in kelvin energy units.
  - example: The lower energy is chosen as zero and all g upper states share one gap.
  - symbols:
    - ΔE
    - \Delta E

## Interactive

- component id: component:boltzmann-populations
- renderer id: boltzmann-populations-visual-model
- renderer version: 1
- model id: boltzmann-populations-visual-model
- model revision: 1
- expression id: ast:boltzmann-populations:expression
- interaction status: implemented
- description: A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.
- controls:
  - Item:
    - id: temperature
    - type: number
    - default: 500
    - min: 200
    - max: 1000
    - step: 5
  - Item:
    - id: gap
    - type: number
    - default: 600
    - min: 0
    - max: 2000
    - step: 5
  - Item:
    - id: degeneracy
    - type: number
    - default: 2
    - min: 1
    - max: 4
    - step: 1
- expected cases:
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 2
    - status: valid
    - output: 0.37593158741542193
  - Item:
    - input:
      - temperature: 400
      - gap: 0
      - degeneracy: 1
    - status: valid
    - output: 0.5
  - Item:
    - input:
      - temperature: 700
      - gap: 0
      - degeneracy: 4
    - status: valid
    - output: 0.8
  - Item:
    - input:
      - temperature: 300
      - gap: 600
      - degeneracy: 1
    - status: valid
    - output: 0.11920292202211756
  - Item:
    - input:
      - temperature: 200
      - gap: 2000
      - degeneracy: 4
    - status: valid
    - output: 0.00018156674657977172
  - Item:
    - input:
      - temperature: 200
      - gap: 600
      - degeneracy: 2
    - status: valid
    - output: 0.09055700148725813
  - Item:
    - input:
      - temperature: 1000
      - gap: 600
      - degeneracy: 2
    - status: valid
    - output: 0.5232699726119603
  - Item:
    - input:
      - temperature: 199
      - gap: 600
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 1001
      - gap: 600
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: true
      - gap: 600
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 2
      - gap: 600
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: null
      - gap: 600
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 0
      - degeneracy: 2
    - status: valid
    - output: 0.6666666666666666
  - Item:
    - input:
      - temperature: 500
      - gap: 2000
      - degeneracy: 2
    - status: valid
    - output: 0.0353368440280961
  - Item:
    - input:
      - temperature: 500
      - gap: -1
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 2001
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: true
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 2
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: null
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 1
    - status: valid
    - output: 0.23147521650098235
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 4
    - status: valid
    - output: 0.5464393591277013
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 0
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 5
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: true
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 2
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: null
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 600
      - degeneracy: 1.5
    - status: invalid_parameters
  - Item:
    - input:
      - temperature: 500
      - gap: 5e-324
      - degeneracy: 2
    - status: precision_failure
  - Item:
    - input:
      - temperature: 500
      - gap: 2.2250738585072014e-308
      - degeneracy: 2
    - status: precision_failure
  - Item:
    - input:
      - temperature: 500
      - gap: 4.450147717014403e-308
      - degeneracy: 2
    - status: valid
    - output: 0.6666666666666666
- invariants:
  - Each view and pin keeps the same physical scale.
  - Whole degeneracy is never interpolated through fractional states.
  - The primary quantity agrees with an independent high-precision reference within stated floating precision.
- limits:
  - Independent distinguishable, noninteracting units in thermal equilibrium with a bath at 200–1000 K. The lower group has one state at zero energy; the upper group has integer degeneracy g=1–4 and gap θ=ΔE/k_B from 0–2000 K. The partition function here belongs to one unit. Upper-group probability sums all g upper states; each individual upper state has probability q/Z. Energy divided by k_B has kelvin units but is not a bath temperature. At zero gap all individual states are equally likely. Quantum exclusion, interactions, transitions and empirical predictions are outside this constructed model. A positive unresolved gap ratio or mean energy below the normal numeric range returns precision_failure.
- fallback: Read the declared physical quantities, formulas and five worked examples without motion.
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
  - prompt: Can an upper energy group be more likely than the lower group?
  - answer: Compare the gap with bath temperature, assign a weight to each state, then add the g upper states before normalizing.

## Representations

- Item:
  - kind: geometry
  - description: Actual probability areas, energy levels or amount ledgers use fixed physical scales and quantity marks.
- Item:
  - kind: graph
  - description: The primary output follows the declared axis, with fixed scale and a separately evaluated pinned family.

## Applications

- Item:
  - context: One upper state with no energy gap
  - mapping: The upper group has probability one half; the zero energy reference makes the mean energy zero.
  - limitations: Use the bounded formal model.
  - evidence kind: constructed_example
  - example ref: math:example:boltzmann-populations:case-1
- Item:
  - context: Four upper states at the same energy as the lower state
  - mapping: The upper group is more likely because it contains four states, although every individual state is equally likely.
  - limitations: Use the bounded formal model.
  - evidence kind: constructed_example
  - example ref: math:example:boltzmann-populations:case-2

## Source Refs

- source:statistical-physics:boltzmann-populations
- source:statistical-physics:boltzmann-background
- source:statistical-physics:constants-background

## Review Gaps

- Independent human mathematical and teaching review.
- Browser, phone and assistive-technology qualification.

## Change Log

- Original bounded statistical-physics experiment, connected quantity story, independent high-precision cases and scoped reference readers.

## Referenced source registry

- Source ID: source:statistical-physics:boltzmann-background. [David Tong, Statistical Physics: canonical ensemble and partition function](https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html). Locator: David Tong, Statistical Physics, §1.3 The Canonical Ensemble and §1.3.1 The Partition Function, Eqs. (1.20)–(1.22), plus the degeneracy-weighted energy-level sum in §1.3.. Verification: checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending. Rights: Linked primary reference; no source passage, exercise or diagram reproduced.

- Source ID: source:statistical-physics:constants-background. [NIST CODATA 2022 fundamental constants table](https://physics.nist.gov/cuu/Constants/Table/allascii.txt). Locator: 2022 CODATA complete listing, retrieved rows 50 (Avogadro constant), 57 (Boltzmann constant) and 201 (molar gas constant).. Verification: checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending. Rights: Linked primary reference; no source passage, exercise or diagram reproduced.

- Source ID: source:statistical-physics:boltzmann-populations. [Mathcards · Original Boltzmann populations: a group and its microstates](). Locator: content/cards/boltzmann-populations.json. Verification: unverified-offline. Rights: Original constructed laboratory scenarios, worked calculations and code-native diagrams. No textbook exercise, figure or passage reproduced.
