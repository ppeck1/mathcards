# Essential lesson validation

This historical record qualifies the `290e8d8` checkpoint. Later measurement
lessons have a separate [validation record](MEASUREMENT_EXPANSION_VALIDATION.md).

Date: 2026-11-11. Local branch: `codex/local-roadmap-completion`.
This extension follows the route checkpoint at `bdcec12`. All authoring and
verification stayed offline, without browser, desktop or phone control. The
live site and remote branch are unchanged.

## Result and scope

The [lesson matrix](ESSENTIAL_LESSONS_MATRIX.md) records ten new quantitative
drafts: constants, natural numbers, integers, polynomials, vector spaces,
walks/paths/cycles, phase space, complex logarithms, continuity, and local/global
optima. Three providers reuse the existing host, controls, clock, story links,
Geometry/Graph slots, previews and reference compiler. No lesson-specific
application shell or runtime notation compiler was added.

Each lesson has five original worked examples and independently implemented
Python numerical references. Finite cases cover declared bounds, invalid inputs
and relevant counterexamples. The shared formula display now uses prepared
MathML for quantitative properties, grammar, worked steps and results as well
as guided content; malformed source TeX still fails generation. The compact
plot's x-axis labels have a lower baseline to avoid a corner-label collision.

The catalog contains **350 draft cards: 158 quantitative lessons and 192 guided
introductions**, with 1,754 examples and 707 declared views. There are 3,247
numerical fixtures and 2,880 separate guide-navigation fixtures, for 6,127
contract cases. Navigation checks are not numerical evidence. Generated written
exports total 2,104.

The prepared searchable index has 3,351 entries, 1,364 symbol forms and 2,093
distinct meanings. Scoped readers link actual prose, glossary definitions and
quantity marks. General phase space and this lesson's harmonic-cart state plane
retain distinct readers. The existing 295 supplied book-subject mappings keep
their bounded introductions and source-evidence states.

All 51 reviewed legacy atlas labels now have either a dedicated canonical card
(10) or an explicit bounded introductory route (41), with zero related-only gaps
in that scope. These counts do not imply complete treatment of every subject,
nor do they convert the 192 guides into quantitative experiments.

## Verification

| Check | Result | Scope |
|---|---|---|
| Full JavaScript suite | Pass: 1,390 tests; no skips | Models, stories, ports, views, notation, index compilation/hydration and application contracts |
| Full Python pipeline | Pass: 34 tests | Schema, independent references, deterministic exports and generated projections |
| Numerical and navigation contracts | Pass: 6,127 cases | 3,247 numerical and 2,880 separately classified navigation fixtures; nine negative contract mutations |
| Static written-export metadata | Pass: 2,104 documents | Pinned metadata lint; no remote ingestion or retrieval exercised |
| Formatting and authored syntax | Pass | Declared formatting scope and 243 authored source files |
| Public notation | Pass: 152,843 resolved occurrences | Zero unresolved records or review items in the finite declared audit |
| Prepared reference parity and glossary ownership | Pass | Existing readers link exact canonical glossary IDs; unknown IDs do not create readers or numerical bindings |
| Shared SVG references | Pass | 3,178 fragments; 1,414 isolated module-slot pairs |
| Artifact and local link audit | Pass | Standalone/manifest parity, embedded resources, local documentation targets and bundled notices/provenance |
| Fixed three-attempt startup proxy | Pass: 3/3 | Unchanged 1,500 ms gate; all predeclared attempts retained |

Exact glossary ownership is now projected automatically from existing reader
IDs, alongside actual prose and notation evidence. This repairs missing card
links without inventing symbol meanings. Per-model reference descriptions also
prevent graph-walk readers from linking to unrelated verification text.

## Startup and artifact identity

The [fixed startup report](STARTUP_ESSENTIAL_LESSONS.json) retains all three
attempts: 809.2, 807.4, 795.8 ms. The median is 807.4 ms and maximum 809.2 ms,
690.8 ms below the unchanged 1,500 ms gate. All attempts passed,
with stable source identities and no retries. The separate built
inline-script profile reached a 757.789 ms median
and 767.869 ms maximum; it does not replace the gate.

This is a Node/V8 proxy. It excludes delivery, HTML/CSS parsing, layout, paint,
main-view rendering, native MathML, storage restoration and physical device
interaction. A fresh process does not flush OS caches or establish fully cold
source compilation. These observations do not establish phone load time or a
causal speedup over prior checkpoints.

The standalone HTML is 23,815,643 bytes; its local
gzip estimate is 3,010,058 bytes. Actual transfer
compression and phone memory remain unqualified.

| Artifact identity | SHA-256 |
|---|---|
| `dist/index.html` and `START_HERE.html` | `4bcf5c22013698a518e19c1b21d782dbbbfc3ab1100a5bb88684218e399c672f` |
| Canonical catalog content | `f074e775a2c336da6cea08a70be21a4430fe979f933926a0b267ca21793c1630` |
| Measured source scripts | `2be4d9250b9b307ac48ddd8976be9e07ad026785c02337a29b77fef9c0dfb02b` |
| Measured qualification inputs | `b3d9e83de0b0b74408fbad9504990b5aec8a1ab80d164a08017286ea9c9979c3` |

## Static presentation evidence

The [seven source-generated proof boards](ESSENTIAL_LESSONS_MATRIX.md#validation-and-remaining-review)
were visually inspected locally. Actual preview and scene renderers produced
857 SVG fragments across defaults, bounds and selected modes; font-bound checks
covered 8,648 labels with no measured overlap, overflow or undersized text.
The [glyph-bound report](presentation-essential-lessons/glyph-audit.json) and
[shared markup report](presentation-essential-lessons/markup-audit.json) retain
the finite results. Shared markup checks cover 3,178 fragments, 8,157 IDs,
7,615 references and 1,414 isolated module-slot pairs.
The checks use local font outlines and fixed SVG coordinates. They do not
establish browser layout, native MathML rendering or phone interaction.

## Remaining qualification

Independent human mathematics and teaching review, original-source and
exact-edition verification, browser/phone/assistive-technology review, and deeper
quantitative experiments for guided topics remain open. New derivations are
explicitly original offline drafts, not externally verified book excerpts.
The separate canonical connection graph and historical coverage inventory may
still contain future endpoints outside these ten lessons.

This work does not push, update a pull request or deploy. The earlier
[roadmap checkpoint](LOCAL_ROADMAP_VALIDATION.md) and
[route checkpoint](ATLAS_ROUTE_VALIDATION.md) retain their own historical
artifact identities and measurements.
