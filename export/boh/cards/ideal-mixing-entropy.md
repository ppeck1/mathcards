---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:ideal-mixing-entropy", "id": "math:concept:ideal-mixing-entropy", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:ideal-mixing-entropy", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e58a3b4a8927b34fd4d6effae94fa9a2e31d7584f9dcc97accea14034e957472"}, "purpose": "Which prepared mixture gives the largest entropy gain?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e58a3b4a8927b34fd4d6effae94fa9a2e31d7584f9dcc97accea14034e957472", "status": "draft", "title": "Ideal mixing entropy and its free-energy change", "topics": ["mathematics", "thermodynamics", "statistical-mechanics", "ideal mixing entropy"], "type": "reference", "updated": "2026-11-30T00:00:00Z", "version": "0.1.0-draft"}
---

# Ideal mixing entropy and its free-energy change

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:ideal-mixing-entropy; revision 0.1.0-draft. Setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another. Expression: $n_A=nx,\quad n_B=n(1-x),\quad C=-[x\ln x+(1-x)\ln(1-x)],\quad\Delta S=nRC,\quad\Delta G=-T\Delta S,\qquad 0\ln0=0$. Conditions required for a defined value (a case may test their violation): Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure. Scope: Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure.

## Schema Version

0.1.0

## Id

math:concept:ideal-mixing-entropy

## Slug

ideal-mixing-entropy

## Type

concept

## Title

Ideal mixing entropy and its free-energy change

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

- ideal mixing entropy

## Branches

- thermodynamics
- statistical-mechanics

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Which prepared mixture gives the largest entropy gain?

## Meaning

Mixing distinct ideal gases initially at the same temperature and pressure increases each present species’ accessible volume. The entropy gain is −nR times the natural-log composition sum. With no ideal-gas enthalpy change, the Gibbs-energy change is minus temperature times that entropy gain. At fixed amounts and composition the entropy does not depend on temperature, while free energy does. Pure-species and empty boundaries have zero changes.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:ideal-gas
  - math:concept:gibbs-free-energy
  - math:concept:entropy
  - math:concept:ideal-solutions
- depth:
  []

## Definition

- setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
- formal latex: n_A=nx,\quad n_B=n(1-x),\quad C=-[x\ln x+(1-x)\ln(1-x)],\quad\Delta S=nRC,\quad\Delta G=-T\Delta S,\qquad 0\ln0=0
- signature:
  - x: Prepared mole fraction of species A
  - n: Total amount of the two gases
  - T: Common initial and final temperature
  - n A: Amount of species A
  - n B: Amount of species B
  - C: Dimensionless natural-log composition factor
  - R: Molar gas constant
  - ΔS: Thermodynamic entropy change on mixing
  - ΔG: Gibbs-energy change on mixing
- conditions:
  - Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure.
- domain notes: Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure.
- proof status: Exact bounded model formula with finite floating presentation; human review pending.
- source refs:
  - source:statistical-physics:ideal-mixing-entropy
  - source:statistical-physics:mixing-background
  - source:statistical-physics:constants-background

## Grammar

- pronunciation: Ideal mixing entropy and its free-energy change
- expression latex: n_A=nx,\quad n_B=n(1-x),\quad C=-[x\ln x+(1-x)\ln(1-x)],\quad\Delta S=nRC,\quad\Delta G=-T\Delta S,\qquad 0\ln0=0
- formation rule: Mixing distinct ideal gases initially at the same temperature and pressure increases each present species’ accessible volume. The entropy gain is −nR times the natural-log composition sum. With no ideal-gas enthalpy change, the Gibbs-energy change is minus temperature times that entropy gain. At fixed amounts and composition the entropy does not depend on temperature, while free energy does. Pure-species and empty boundaries have zero changes.
- precedence: Form dimensionless exponential or logarithm arguments, normalize probabilities or composition, then apply physical scaling.
- symbols:
  - Item:
    - token: x
    - role: Prepared mole fraction of species A
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: n
    - role: Total amount of the two gases
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: T
    - role: Common initial and final temperature
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: n_A
    - role: Amount of species A
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: n_B
    - role: Amount of species B
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: C
    - role: Dimensionless natural-log composition factor
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: R
    - role: Molar gas constant
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: ΔS
    - role: Thermodynamic entropy change on mixing
    - type: Declared physical quantity, state count or normalized probability
  - Item:
    - token: ΔG
    - role: Gibbs-energy change on mixing
    - type: Declared physical quantity, state count or normalized probability
- ast:
  - id: ast:ideal-mixing-entropy:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:fraction
      - kind: variable
      - type: Real physical input
      - symbol: x
      - scope ref: scope:ideal-mixing-entropy
    - Item:
      - id: n:moles
      - kind: variable
      - type: Real physical input
      - symbol: n
      - scope ref: scope:ideal-mixing-entropy
    - Item:
      - id: n:temperature
      - kind: variable
      - type: Real physical input
      - symbol: T
      - scope ref: scope:ideal-mixing-entropy
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded physical state rule
      - ref: n_A=nx,\quad n_B=n(1-x),\quad C=-[x\ln x+(1-x)\ln(1-x)],\quad\Delta S=nRC,\quad\Delta G=-T\Delta S,\qquad 0\ln0=0
    - Item:
      - id: n:bound-fraction
      - kind: apply
      - type: Partially specified physical state
      - function: n:rule
      - argument: n:fraction
    - Item:
      - id: n:bound-moles
      - kind: apply
      - type: Partially specified physical state
      - function: n:bound-fraction
      - argument: n:moles
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical output
      - function: n:bound-moles
      - argument: n:temperature
  - scopes:
    - Item:
      - id: scope:ideal-mixing-entropy
      - kind: modelExpression
      - free variables:
        - x
        - n
        - T
      - domain condition: Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure.
- parse errors:
  - Item:
    - input: A fractional state count or out-of-range physical value
    - status: invalid_parameters
    - reason: Use every declared input domain; state degeneracy is an integer.
- ast coverage: Typed curried application of every actual live control; pure evaluation implements the declared physical model.
- output symbol bindings:
  - x: fraction
  - n: moles
  - T: temperature
  - n A: amountA
  - n B: amountB
  - C: compositionFactor
  - R: gasConstant
  - ΔS: output
  - ΔG: freeEnergy

## Properties

- Item:
  - claim: Pure and empty endpoints have zero changes
  - conditions: The declared fixed-parameter physical model and its stated zero extensions.
  - derivation: x=0\ \text{or}\ x=1\ \text{or}\ n=0\implies\Delta S=0,\ \Delta G=0
  - status: Original consequence of the stated equations.
  - example ref: math:example:ideal-mixing-entropy:case-1
- Item:
  - claim: A balanced mixture maximizes entropy at fixed amount
  - conditions: The declared fixed-parameter physical model and its stated zero extensions.
  - derivation: 0\le\Delta S\le nR\ln2
  - status: Original consequence of the stated equations.
  - example ref: math:example:ideal-mixing-entropy:case-1
- Item:
  - claim: Temperature scales free energy, not this mixing entropy
  - conditions: The declared fixed-parameter physical model and its stated zero extensions.
  - derivation: \Delta G=-T\Delta S
  - status: Original consequence of the stated equations.
  - example ref: math:example:ideal-mixing-entropy:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independent teaching review and original-edition book alignment before adding historical claims.
- reader text: Primary formulas are linked; no historical priority or exact-edition claim is made.

## Connections

- Item:
  - target: math:concept:ideal-gas
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:gibbs-free-energy
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:entropy
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:ideal-solutions
  - type: uses
  - conditions: Retain the linked lesson’s distinct quantities and model limits.
  - reason: Connect this physical state comparison to its mathematical preparation.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []

## Examples

- Item:
  - id: math:example:ideal-mixing-entropy:case-1
  - title: One mole split equally between two species
  - role: original_worked_derivation
  - question: One mole split equally between two species
  - setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
  - assumptions:
    - The distinct, nonreacting ideal species begin at the same pressure and at 300 K, which remains the common comparison temperature.
  - inputs:
    - fraction: 0.5
    - moles: 1
    - temperature: 300
  - steps:
    - Item:
      - index: 1
      - expression: n_A=n_B=0.5\,\mathrm{mol},\quad C=\ln2
      - reason: The equal fractions maximize the natural-log factor.
    - Item:
      - index: 2
      - expression: \Delta S=R\ln2,\quad\Delta G=-300R\ln2
      - reason: Apply the physical entropy scale and the common temperature.
  - result:
    - exact: R ln2 J/K
  - interpretation: The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.
  - independent check:
    - method: Independent 450-digit Decimal sum of the separate ideal-gas isothermal expansion entropies.
    - expected: Reference output: 5.76314632164398 J/K
  - limits: Use the declared formal model.
  - preset:
    - fraction: 0.5
    - moles: 1
    - temperature: 300
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:mixing-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Requested composition 0.5, total amount 1 mol and temperature 300 K lie in the declared ranges.
    - Use the continuous zero-log endpoint; if the total amount is zero, do not interpret x as an observed ratio.
- Item:
  - id: math:example:ideal-mixing-entropy:case-2
  - title: A smaller A share in a three-mole preparation
  - role: original_worked_derivation
  - question: A smaller A share in a three-mole preparation
  - setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
  - assumptions:
    - The distinct, nonreacting ideal species begin at the same pressure and at 400 K, which remains the common comparison temperature.
  - inputs:
    - fraction: 0.2
    - moles: 3
    - temperature: 400
  - steps:
    - Item:
      - index: 1
      - expression: n_A=0.6\,\mathrm{mol},\quad n_B=2.4\,\mathrm{mol}
      - reason: The amount ledger keeps both species totals unchanged by mixing.
    - Item:
      - index: 2
      - expression: \Delta S=-3R[0.2\ln0.2+0.8\ln0.8],\quad\Delta G=-400\Delta S
      - reason: Weight each natural logarithm by its species fraction.
  - result:
    - exact: −3R[0.2 ln0.2 + 0.8 ln0.8] J/K
  - interpretation: The after ledger retains 0.6 mol A and 2.4 mol B; it is not a spatial concentration drawing.
  - independent check:
    - method: Independent 450-digit Decimal sum of the separate ideal-gas isothermal expansion entropies.
    - expected: Reference output: 12.481731733624645 J/K
  - limits: Use the declared formal model.
  - preset:
    - fraction: 0.2
    - moles: 3
    - temperature: 400
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:mixing-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Requested composition 0.2, total amount 3 mol and temperature 400 K lie in the declared ranges.
    - Use the continuous zero-log endpoint; if the total amount is zero, do not interpret x as an observed ratio.
- Item:
  - id: math:example:ideal-mixing-entropy:case-3
  - title: The balanced maximum at the amount and temperature bounds
  - role: original_worked_derivation
  - question: The balanced maximum at the amount and temperature bounds
  - setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
  - assumptions:
    - The distinct, nonreacting ideal species begin at the same pressure and at 600 K, which remains the common comparison temperature.
  - inputs:
    - fraction: 0.5
    - moles: 4
    - temperature: 600
  - steps:
    - Item:
      - index: 1
      - expression: C=\ln2,\quad\Delta S=4R\ln2
      - reason: Use the largest total amount and the maximizing composition.
    - Item:
      - index: 2
      - expression: \Delta G=-600(4R\ln2)
      - reason: The higher temperature magnifies the free-energy decrease without changing entropy.
  - result:
    - exact: 4R ln2 J/K
  - interpretation: Entropy is about 23.05 J/K, and the free-energy magnitude remains inside the fixed 15000 J ruler.
  - independent check:
    - method: Independent 450-digit Decimal sum of the separate ideal-gas isothermal expansion entropies.
    - expected: Reference output: 23.05258528657592 J/K
  - limits: Use the declared formal model.
  - preset:
    - fraction: 0.5
    - moles: 4
    - temperature: 600
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:mixing-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Requested composition 0.5, total amount 4 mol and temperature 600 K lie in the declared ranges.
    - Use the continuous zero-log endpoint; if the total amount is zero, do not interpret x as an observed ratio.
- Item:
  - id: math:example:ideal-mixing-entropy:case-4
  - title: Only A is present
  - role: original_worked_derivation
  - question: Only A is present
  - setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
  - assumptions:
    - The distinct, nonreacting ideal species begin at the same pressure and at 250 K, which remains the common comparison temperature.
  - inputs:
    - fraction: 1
    - moles: 2
    - temperature: 250
  - steps:
    - Item:
      - index: 1
      - expression: n_A=2\,\mathrm{mol},\quad n_B=0\,\mathrm{mol}
      - reason: There is no second species to mix.
    - Item:
      - index: 2
      - expression: C=-[1\ln1+0\ln0]=0,\quad\Delta S=\Delta G=0
      - reason: Use the continuous zero contribution for the absent species.
  - result:
    - exact: 0 J/K
  - interpretation: The pure endpoint has zero mixing changes; ln0 is never evaluated as a finite logarithm.
  - independent check:
    - method: Independent 450-digit Decimal sum of the separate ideal-gas isothermal expansion entropies.
    - expected: Reference output: 0.0 J/K
  - limits: Use the declared formal model.
  - preset:
    - fraction: 1
    - moles: 2
    - temperature: 250
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:mixing-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Requested composition 1, total amount 2 mol and temperature 250 K lie in the declared ranges.
    - Use the continuous zero-log endpoint; if the total amount is zero, do not interpret x as an observed ratio.
- Item:
  - id: math:example:ideal-mixing-entropy:case-5
  - title: An empty preparation has no material to mix
  - role: original_worked_derivation
  - question: An empty preparation has no material to mix
  - setting: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
  - assumptions:
    - The distinct, nonreacting ideal species begin at the same pressure and at 500 K, which remains the common comparison temperature.
  - inputs:
    - fraction: 0.35
    - moles: 0
    - temperature: 500
  - steps:
    - Item:
      - index: 1
      - expression: n_A=n_B=0\,\mathrm{mol}
      - reason: The selected x is a requested ratio, not an observed mole fraction.
    - Item:
      - index: 2
      - expression: \Delta S=0RC=0,\quad\Delta G=0
      - reason: The continuous empty-system extension has zero extensive changes.
  - result:
    - exact: 0 J/K
  - interpretation: Both before and after amount ledgers are empty; no particles or concentrations are invented.
  - independent check:
    - method: Independent 450-digit Decimal sum of the separate ideal-gas isothermal expansion entropies.
    - expected: Reference output: 0.0 J/K
  - limits: Use the declared formal model.
  - preset:
    - fraction: 0.35
    - moles: 0
    - temperature: 500
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived; independent numerical reference is not independent human teaching review.
    - external source refs:
      - source:statistical-physics:mixing-background
      - source:statistical-physics:constants-background
  - conditions to check:
    - Requested composition 0.35, total amount 0 mol and temperature 500 K lie in the declared ranges.
    - Use the continuous zero-log endpoint; if the total amount is zero, do not interpret x as an observed ratio.

## Glossary

- Item:
  - id: statistical-physics-ideal-mixing-entropy-distinct-ideal-species
  - title: Distinct ideal-gas species
  - definition: Two distinguishable gas species that do not react and whose ideal-gas model excludes intermolecular interaction energy. Mixing identical gas with itself is not the experiment described here.
  - example: The original scenario labels the two fictional species A and B.
  - symbols:
    []
- Item:
  - id: statistical-physics-ideal-mixing-entropy-mole-fraction
  - title: Prepared mole fraction
  - definition: The amount of one species divided by the total amount when material is present. With n=0, x is only a chosen preparation parameter, not a measured ratio of two zeros.
  - example: For 2 mol total and x=0.25, the A amount is 0.5 mol.
  - symbols:
    []
- Item:
  - id: statistical-physics-ideal-mixing-entropy-physical-mixing-entropy
  - title: Thermodynamic entropy of ideal mixing
  - definition: The physical entropy change in J/K from the stated ideal-gas state comparison. Its natural-log composition factor resembles an information expression, but the physical amount and gas constant determine its units.
  - example: Equal amounts give an entropy gain of nR ln2, not a value in bits.
  - symbols:
    []
- Item:
  - id: statistical-physics-ideal-mixing-entropy-zero-log-limit
  - title: Continuous zero-log endpoint convention
  - definition: The continuous extension of x ln x at x=0 is zero. It does not assert that ln0 itself is finite or defined.
  - example: A missing species contributes zero to the entropy sum.
  - symbols:
    []
- Item:
  - id: statistical-physics-ideal-mixing-entropy-isothermal-state-comparison
  - title: Isothermal mixing state comparison
  - definition: Compare separated pure ideal gases and their mixture at the same common temperature and pressure. A composition sweep selects different preparations, not species conversion during one closed experiment.
  - example: Changing only T changes ΔG while ΔS stays fixed.
  - symbols:
    []
- Item:
  - id: statistical-physics-ideal-mixing-entropy-gas-constant
  - title: Molar gas constant in mixing
  - definition: The SI molar gas constant equals the Avogadro constant times the Boltzmann constant. The model uses 8.31446261815324 J/(mol K), with floating representation of that value.
  - example: Multiplying nR by the dimensionless composition factor gives entropy in J/K.
  - symbols:
    []
- Item:
  - id: statistical-physics-gas-constant-unit
  - title: Joules per mole per kelvin
  - definition: The SI unit of molar entropy and of the molar gas constant. Multiplication by an amount in moles and a dimensionless logarithm gives physical entropy in J/K, not bits.
  - example: The gas constant R has unit J/(mol·K); multiplying by n in mol gives J/K.
  - symbols:
    - J/(mol·K)

## Interactive

- component id: component:ideal-mixing-entropy
- renderer id: ideal-mixing-entropy-visual-model
- renderer version: 1
- model id: ideal-mixing-entropy-visual-model
- model revision: 1
- expression id: ast:ideal-mixing-entropy:expression
- interaction status: implemented
- description: A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.
- controls:
  - Item:
    - id: fraction
    - type: number
    - default: 0.25
    - min: 0
    - max: 1
    - step: 0.01
  - Item:
    - id: moles
    - type: number
    - default: 2
    - min: 0
    - max: 4
    - step: 0.05
  - Item:
    - id: temperature
    - type: number
    - default: 300
    - min: 250
    - max: 600
    - step: 5
- expected cases:
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 300
    - status: valid
    - output: 9.351029077613756
  - Item:
    - input:
      - fraction: 0.5
      - moles: 1
      - temperature: 300
    - status: valid
    - output: 5.76314632164398
  - Item:
    - input:
      - fraction: 0.2
      - moles: 3
      - temperature: 400
    - status: valid
    - output: 12.481731733624645
  - Item:
    - input:
      - fraction: 0.5
      - moles: 4
      - temperature: 600
    - status: valid
    - output: 23.05258528657592
  - Item:
    - input:
      - fraction: 1
      - moles: 2
      - temperature: 250
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - fraction: 0.35
      - moles: 0
      - temperature: 500
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - fraction: 0
      - moles: 2
      - temperature: 300
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - fraction: 1
      - moles: 2
      - temperature: 300
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - fraction: -1
      - moles: 2
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 2
      - moles: 2
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: true
      - moles: 2
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 2
      - moles: 2
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: null
      - moles: 2
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 0
      - temperature: 300
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - fraction: 0.25
      - moles: 4
      - temperature: 300
    - status: valid
    - output: 18.702058155227512
  - Item:
    - input:
      - fraction: 0.25
      - moles: -1
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 5
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: true
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: null
      - temperature: 300
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 250
    - status: valid
    - output: 9.351029077613756
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 600
    - status: valid
    - output: 9.351029077613756
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 249
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 601
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: true
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: 2
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.25
      - moles: 2
      - temperature: null
    - status: invalid_parameters
  - Item:
    - input:
      - fraction: 0.9999999999999999
      - moles: 4
      - temperature: 600
    - status: valid
    - output: 1.3933797123456955e-13
  - Item:
    - input:
      - fraction: 1e-300
      - moles: 2
      - temperature: 300
    - status: valid
    - output: 1.1503483533725843e-296
  - Item:
    - input:
      - fraction: 0.5
      - moles: 2.2250738585072014e-308
      - temperature: 300
    - status: precision_failure
  - Item:
    - input:
      - fraction: 0.5
      - moles: 4.450147717014403e-308
      - temperature: 300
    - status: valid
    - output: 2.564685244608391e-307
  - Item:
    - input:
      - fraction: 5e-324
      - moles: 2
      - temperature: 300
    - status: precision_failure
  - Item:
    - input:
      - fraction: 0.5
      - moles: 0
      - temperature: 600
    - status: valid
    - output: 0.0
- invariants:
  - Each view and pin keeps the same physical scale.
  - Temperature does not alter entropy or species amounts at fixed composition and total amount.
  - The primary quantity agrees with an independent high-precision reference within stated floating precision.
- limits:
  - Two distinct, nonreacting ideal gas species start at the same T and pressure, with amounts nx and n(1−x). Here 0≤x≤1, 0≤n≤4 mol and 250≤T≤600 K. Initial volumes are proportional to amounts; each present species can access the common total volume after mixing. The state comparison has ΔH_mix=0 and ΔG_mix=−TΔS_mix. Natural logarithms and R=8.31446261815324 J/(mol K) are used, with ordinary floating approximation. Define 0 ln0=0 by its continuous limit. Pure endpoints and the empty n=0 extension give exact zero changes; at n=0, x is a requested preparation ratio rather than an observed mole fraction. These are thermodynamic entropy changes in J/K, not Shannon bits. The amount diagrams are ledgers, not spatial concentration maps or particle samples. Nonzero species amounts, entropy or free-energy contributions below the normal numeric range return precision_failure.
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
  - prompt: Which prepared mixture gives the largest entropy gain?
  - answer: Prepare the species amounts, form the natural-log composition factor, then scale it into entropy and free energy.

## Representations

- Item:
  - kind: geometry
  - description: Actual probability areas, energy levels or amount ledgers use fixed physical scales and quantity marks.
- Item:
  - kind: graph
  - description: The primary output follows the declared axis, with fixed scale and a separately evaluated pinned family.

## Applications

- Item:
  - context: One mole split equally between two species
  - mapping: The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.
  - limitations: Use the bounded formal model.
  - evidence kind: constructed_example
  - example ref: math:example:ideal-mixing-entropy:case-1
- Item:
  - context: A smaller A share in a three-mole preparation
  - mapping: The after ledger retains 0.6 mol A and 2.4 mol B; it is not a spatial concentration drawing.
  - limitations: Use the bounded formal model.
  - evidence kind: constructed_example
  - example ref: math:example:ideal-mixing-entropy:case-2

## Source Refs

- source:statistical-physics:ideal-mixing-entropy
- source:statistical-physics:mixing-background
- source:statistical-physics:constants-background

## Review Gaps

- Independent human mathematical and teaching review.
- Browser, phone and assistive-technology qualification.

## Change Log

- Original bounded statistical-physics experiment, connected quantity story, independent high-precision cases and scoped reference readers.

## Referenced source registry

- Source ID: source:statistical-physics:mixing-background. [J. Carstensen, Thermodynamics and Kinetics II: ideal-gas mixing](https://www.tf.uni-kiel.de/matwis/amat/td_kin_ii/kap_1/backbone/r_se4.html). Locator: J. Carstensen, Thermodynamics and Kinetics II, §1.4 Free classical particles: The ideal gas, Eqs. (1.37)–(1.39).. Verification: checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending. Rights: Linked primary reference; no source passage, exercise or diagram reproduced.

- Source ID: source:statistical-physics:constants-background. [NIST CODATA 2022 fundamental constants table](https://physics.nist.gov/cuu/Constants/Table/allascii.txt). Locator: 2022 CODATA complete listing, retrieved rows 50 (Avogadro constant), 57 (Boltzmann constant) and 201 (molar gas constant).. Verification: checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending. Rights: Linked primary reference; no source passage, exercise or diagram reproduced.

- Source ID: source:statistical-physics:ideal-mixing-entropy. [Mathcards · Original Ideal mixing entropy and its free-energy change](). Locator: content/cards/ideal-mixing-entropy.json. Verification: unverified-offline. Rights: Original constructed laboratory scenarios, worked calculations and code-native diagrams. No textbook exercise, figure or passage reproduced.
