# Architecture: the running application

This document describes the implemented application. The initial October 2026
framework proposal is historical; it is not a requirement to replace the working
browser-native stack. Release-specific counts and verification belong in the
build manifest and validation records rather than in architectural contracts.

## Runtime and delivery

Mathcards uses classic JavaScript, HTML, CSS and SVG. It has no runtime package
installation, framework, CDN, API key or server database. The source entry is
`src/index.html`. `tools/asset_manifest.py` declares the ordered `CSS_ASSETS`
and `JS_ASSETS` once. `python tools/build.py` uses that order to synchronize the
source page's development tags and produce both delivery formats:

| Artifact | Purpose |
|---|---|
| `dist/index.html` and `START_HERE.html` | Byte-identical standalone application with embedded styles, scripts and content; opens directly and works offline |
| `dist/web/index.html` | Small HTTP entry with one stylesheet and ordered classic deferred scripts |
| `dist/web/assets/` | Content-hashed CSS and JavaScript, with SHA-256 Subresource Integrity on the entry's tags |
| `dist/web/standalone.html` | Exact copy of the offline application, offered by the web entry's download link |

`tools/web_delivery.py` groups JavaScript at source-file boundaries with a
512 KiB target. An individual larger file remains intact. This changes delivery
and cache reuse; it does not introduce another runtime, model registry or lesson
collection. Deferred classic scripts retain the manifest's dependency order.
Reference compilation and other generated-data work still happen at build time.
The hosted entry needs its adjacent assets over HTTP; the downloaded standalone
document is the portable offline form.

The web manifest records entry/download hashes and each asset's path, hash,
byte count and source basenames. It retains assets from one previous different
build so cached prior HTML can finish loading after an update. Rebuilding
identical HTML and assets does not consume that retention generation. Cleanup
only removes older manifest-owned hash assets; unknown files are left untouched
by the builder and rejected by the package integrity gate. Individual generated
writes are atomic; a complete multi-file build is not a filesystem transaction.

The Pages workflow uploads only the validated `dist/web/` package on an eligible
`main` run. Feature branches and local builds do not change the live site. See
the [deployment guide](DEPLOYMENT.md) for preview commands and release checks.

Canonical TeX is compiled at build time by the pinned MIT-licensed Temml tool in
`tools/vendor/temml/`. Native MathML and its original TeX annotation ship in
`src/formula-data.js`. The compiler, remote fonts and formula execution do not
ship in the runtime. `src/math-display.js` and the page renderer retain readable
fallbacks. Native formula and assistive-technology behavior still require
physical-browser qualification.

## Public source and deterministic projections

| Source | Ownership |
|---|---|
| `content/cards/*.json` | Canonical lesson identity, definitions, assumptions, grammar, examples, sources and numeric fixtures |
| `content/sources.json` | Cited mathematical and historical source records |
| `content/coverage.csv` and book inventories | Editorial coverage and explicit planned/precursor/introduction distinctions |
| `schemas/` | Versioned public and private data contracts |
| `src/*-stories.js` | Original practical narratives and step/calculation bindings |
| `src/math-terms.js`, `src/math-notation.js` | Reference meanings, aliases and contextual symbols |

The build validates identities and allowlisted model/renderer bindings, then
produces `src/catalog.js`, prepared reference data, MathML, written exports and
the offline application. Generated files are committed with their source.
`tools/check_generated.py` checks their byte hashes, standalone parity and Git
drift after rebuilding. Explicit LF generation keeps Windows and Linux bytes
consistent. Never edit generated reference data or written exports as another
source of truth.

Installed continuation families keep their stable IDs, grammar bindings and
typed ports in explicit `content/planning/*-integration.json` records.
`tools/build_continuation_metadata.py` checks these against canonical cards and
projects them into inert, frozen `src/continuation-metadata.js`. This registry
data contains no executable formulas or downloaded module paths. Providers,
stories and views remain authored code in separate files.

## Explore collections

`src/explore-collection.js` projects the existing atlas regions and topics into
learner-ordered collections. It owns no DOM, search engine, model values or
animation state. Counts distinguish unique cards from overlapping territory
memberships. An unassigned-card fallback keeps future lessons discoverable.

`src/explore-browser.js` owns section/topic selection, query, pagination,
browse-path encoding, focus and listener cleanup. `src/app.js` supplies shared
search results and the existing card-preview renderer. The search field stays
mounted while the collection repaints; filtering does not remount the live hero.
The overview renders a small starter collection, and lists create more previews
only on request. Presentation rules live in `src/explore-browser.css`.

`src/explore-navigation.js` normalizes bounded browse paths and validates a
versioned `history.state.mathcardsExplore` record for the exact browser entry.
It uses the existing search callback to validate the saved visible collection.
Section/topic choices add useful history stops; query and page changes replace
the current stop. The application preserves valid collection context through
lesson-section links, restores a visible card or collection heading on return,
and leaves modified/new-tab links to the browser. These helpers write no
browser storage and own no mathematical state or animation clock.

`src/explore-card.js` renders the existing tile structure with one heading
identity per card, a named article and a story-link name containing the card
title. It escapes authored text and accepts trusted preview markup from the
existing renderer. `src/lesson-navigation.js` produces the native lesson outline
and its selected section from the route, worked-example identity or lab-first
profile. Explicit story-to-playground handoffs update the same section mark;
the outline does not track manual scrolling.

That module also resolves known section/example targets and safely decodes
encoded leaves. A per-card handoff in the application reveals the target,
updates its outline mark and focuses it. Direct entry and Explore entry use
the same handoff. Repeating the current section reveals its existing disclosure
without remounting its model or adding a history entry. Teardown invalidates
the old handoff. Definitions opens only the known vocabulary disclosure.

The Explore controller provides a persistent results jump and describes the
selected topic in search scope. Its single pending 300 ms announcement timeout
coalesces typing updates independently of immediate visual results. Deliberate
actions and teardown cancel pending speech updates; repeated settled messages
are suppressed. This presentation timeout owns no mathematical progression.
Empty-state recovery follows the scope: a whole-atlas query can clear, while a
narrower query can broaden without losing its text. Clear controls are not
duplicated when the empty state already provides one.

## Mathematics, representations and the shared host

`thermal-dynamics.js` and `neural-dynamics.js` add bounded conduction, engine,
passive-voltage and synaptic-current experiments. Stories, previews, reference
entries and independent Python oracles remain separate family files. Inputs
and intermediate/output quantities share the existing calculation and focus
contracts. No family owns an animation clock. A temperature profile does not
claim to depend on conductivity when its boundary temperatures are fixed;
synaptic current is explicitly inward-positive at a held driving difference.

The book inventory compiler accepts explicit `quantitative_extensions` on a
guide's crosswalk row. Each extension must name an actual quantitative card and
its own scope boundary. It appends links in the generated subject data without
rewriting frozen guide fields, changing lesson status or promoting attributed
book evidence. The guide authoring check continues to protect its original scope.

`src/model-registry.js` selects a trusted provider by a stable slug. A provider
supplies `has`, `defaults`, `controls`, `specs`, `validateParams`, `evaluate`,
`curveValue` and `render`. Parameter validation, domain failures and arithmetic
remain separate from drawing. Formula strings are display data, never executed.
Provider results retain numeric precision; presentation formatting does not
alter saved calculations.

The three original families now live in `src/legacy-models.js` behind this same
routing contract. `src/models.js` remains the stable application facade. Their
existing Geometry/Graph adapters in `src/visuals.js` and Spatial adapters in
`src/spatial.js` are resolved only when drawing, avoiding an evaluation-time
cycle. The special real-life scenes retain their declared patio, photography
and motion assumptions. Existing slugs, revision 1, control domains, exact-log
labels, composition orders and analytic/finite derivative distinctions survive.

`src/module-registry.js` validates trusted learning-module definitions;
`src/playground-modules.js` adapts the installed providers to it. The shared
`src/playground.js` host owns controls, input, animation, text pacing, comparison
pins and teardown. A provider starts no animation clock and does not modify
another slot. Discrete steps do not interpolate into invented mathematical states.
An optional provider interpolation guard can also exclude a singularity between
two valid endpoints, such as a stereographic chart's omitted pole.
Geometry and Graph describe the same state with distinct encodings. Spatial is
registered only when it represents a useful additional view.

Story text, calculation stages and scene marks use declared quantity keys via
`story-links.js`, `story-scenes.js`, `calculation-flow.js` and `semantic-links.js`.
An operator or logical binder need not have an invented geometric counterpart.
The host's readable-value pacer keeps numbers legible while the scene changes.

For a scene narrower than 480 CSS pixels, `story-scenes.js` can pass the same
evaluated result to `story-phone.js`. Its four families cover everyday examples,
linear algebra, discovery and change. A drawing supplies a title, SVG marks,
a caption and a height on a 320-unit grid. Use at least 14 units for labels,
keep positions independent of the length of a number and use `mark` for the
same quantity keys and focus roles as the full scene. Unsupported cases fall
through to the usual renderer. Providers with their own 360-unit narrow
drawings use at least 15 units for text, which renders at 12 CSS pixels
in the 288 px panel on a 320 px screen. List these cases in
[`compact_story_cases.json`](../tools/compact_story_cases.json) for both
the markup tests and the rendered phone sweep. The sliders, playback clock, inspector
and saved view belong to the existing player. A resize redraws the diagram
without remounting them. See [phone checks](BROWSER_REVIEW.md) for verification.

The Story player reuses a model's independent select controls for open
explorations. A fixed question keeps its authored choices. Trial replay stays
in the sandbox. If one input limits how far another can play, set
`timeline.maxKey` to the limiting parameter. Both playback and the progress
indicator use that bound. For example, a team can contain at most the available
number of people.

Guided lessons keep the selected example and stage as their only player state.
Each step displays the selected case's expression and reason together.
An optional case question can narrow the overall lesson question. Stereo Vision
also carries the camera measurements in each authored case so its bars use a
common depth scale. Guided figures bypass rounding for moving numeric labels,
preserving the authored precision of formulas and prose.

An authored story may opt into `presentation.stage: 'spatial'`. The pure
`src/story-stage.js` adapter uses existing model results and field geometry for
the partial-derivative, gradient, directional-derivative and tangent-plane
stories. It validates the fixed hill and story-control bounds, then returns
scoped SVG; unsupported settings return to the ordinary scene provider.
`src/story-cost-stage.js` separately adapts discrete gradient descent and exact
continuous gradient flow. Its surface and path values retain model precision;
the cost-height display scale is declared separately from normalized setting
coordinates. `src/story-geometry-stage.js` separately adapts the oriented frame
and sphere-measurement stories. Its uniform scale and center translation fit
actual metre coordinates to the viewport without changing their mathematical
values. Normal direction is a separate fixed-length orientation glyph, not an
edge with square-metre length. `src/story-vector-stage.js` adapts oriented
volume and vector projection with fixed uniform framing. Its signed height,
side face, parallel vector and residual come from the same model used by the
story formulas. A zero guide produces no projection geometry and returns to
the provider's explanation. All adapters reuse pure projection, surface and
SVG tools from `src/story-stage-tools.js`. `life-story.js`
retains parameters, clock, pacing, trace and teardown ownership. The camera
changes projection only and is excluded from mathematical slider handlers.
The story's default provider view remains one of that model's declared
playground views. `life-story.js` selects the separate spatial presentation
only when the stage opt-in is present; it does not register another model view.
`src/story-stage.css` scopes the larger scene and chapter presentation to the
opted-in host. General playground views remain independent. See the
[presentation matrix](STORY_STAGE_MATRIX.md) for scope and qualification.

`src/scene-tools.js` selects trusted, scoped interaction adapters for providers
whose actions need more than ordinary sliders. The sponge-duel adapter in
`src/duel-tools.js` calls the pure model's validated actions through the host;
it owns no timer, random source or second parameter store. Recorded throws,
trial IDs and replay positions remain ordinary saved parameters. A replay may
narrow the installed scalar replay interval after both endpoints validate;
each slot retains its own interval and shared-clock lifecycle.

Stories may declare `presentation.playgroundFirst` to start with a single open
sandbox and offer the guided text/formulas below it. The optional story mounts
when opened and is destroyed when closed. `AtlasStoryLibrary.forParameters`
copies a valid current setup into that guide and ends its declared numerical
timeline at the chosen input, without changing the authored story. This is a
presentation choice shared by the host, not a separate simulation application.

The `strategy` family installs mixed-strategy and repeated-game experiments
through `src/strategic-games.js`. `src/strategy-visuals.js` is a pure SVG/table
layer; stories, terms, previews and canonical records stay separate. The
mixed model computes independent joint probabilities and expected point
payoffs. The repeated model computes simultaneous decisions from an immutable
completed prefix. Its whole round count is discrete, while its discount factor
can follow continuously. Neither provider adds an action loop, random source,
inspector or second simulation host. The independent Python reference checks
outcome enumeration and full response traces rather than calling the renderer.

## Discovery and reference

`concept-atlas.js` and `atlas-regions.js` own the atlas memberships. Topography
represents declared lesson availability; overlapping territory membership does
not multiply the number of distinct cards. `learning-order.js` owns the
learner-facing sequence. Search and the symbol catalog derive actual card-use
links from public content. Reference-authoring files (`math-terms.js` and the
family `*-terms.js` files) are build dependencies, excluded from the runtime
bundle and module sandbox. The complete prepared reference is compiled before startup;
hydration deduplicates only repeated meaning text in private search rows, while
retaining all public contexts and card links. Browser compilation without
authoring data fails explicitly rather than scanning the corpus.
Query-local search reuse avoids repeated normalization without keeping an
unbounded history of unrelated queries.

`atlas-concept-routes.js` owns explicit paths from legacy map labels to
existing cards. Regions project these into separate introductory and planned
concept lists. A route never creates a canonical card, rewrites source coverage
or increases lesson-count elevation. A missing target remains a gap in partial
collections. Scope notes explain what an introduction covers; related starting
points remain distinct from a dedicated lesson. The route matrix is a build
projection. `atlas-route-terms.js` contributes reference definitions at build
time, without assigning their words to unrelated numerical glyphs.

Module registration reuses only immutable metadata branches verified by a full
descriptor/child walk. Mutable input, parameter validation and instance state
still use independent copies; registration still validates defaults and numeric
output ports immediately. Story lookup stops at the first matching provider.
These optimizations belong in their existing registry/reference boundaries.
See the [startup record](STARTUP_OPTIMIZATION_0_34_0.md) for the unchanged budget,
fixed-attempt diagnostics and browser qualification limits.

Book inventories are editorial planning evidence. A matching topic label does
not prove exact-edition coverage or that a finite demonstration teaches a whole
advanced subject. Preserve provisional mappings and page-level verification gaps.

## Private state and explicit connections

`notebook.js` stores individual observations; `workspace-store.js` stores named
two-slot configurations. `workspace-session.js` keeps those two independent
module records but mounts exactly one `playground.js` host. Selecting another
module pauses and captures the old view, destroys that host, then mounts and
restores the selected module in the same container. Stable controller proxies let
links update inactive inputs without mounting another playground. View state,
comparison pins and inspectors remain per module; saved slot IDs and backup
schemas remain compatible. `workspace-runtime.js` captures/restores both records;
`workspace-library.js` supplies their UI. Data stays in browser storage and
portable JSON backups. Corrupt raw bytes, unavailable revisions and failed writes
remain recoverable. Teaching builds and exports never read this personal state.

`workspace-links.js` permits one explicit directed connection through declared
quantity ports. Names alone do not establish compatibility; meaning, type and
units matter. Invalid source values preserve the last valid receiving state.
There is no arbitrary downloaded module execution, cloud account synchronization
or user-defined formula interpreter.

`plot-view.js` exposes an inert, versioned axis descriptor. The optional
`workspace-overlay.js` compares exact axes, units, ranges and scale under the
same model identity, then copies only peer curves/dots/current markers into the
selected graph's clipping group. Peer marks have distinct color, dash and quantity
namespaces, with no copied axes, backgrounds, IDs or input handles. Unsupported
or mismatched scenes use the same canvas one at a time. The overlay owns no
animation clock; it follows the single host's paint callback. Linked peer display
values follow the painted source without mutating the saved target.

Native graph renderers can now use `Plot.axesDescriptor(spec, rectangle)` to
describe their own coordinates without replacing their layout. Six adapters in
`visuals.js` and `everyday.js` expose only graph curves, series and actual marker
points to the shared overlay. The host supplies identical complete `graphPeers`
contexts to both renders, including current states and pins; the adapters derive
one symmetric viewing envelope without changing those states. A native input
rail is not a plotted observation and stays outside the copied series.

Read-only coordinates may have an empty input key when their axes have explicit
labels, units, scale and bounds. No input handle is inferred. A view can separately
declare that an inspector only changes UI presentation; chaos uses this for its
trace disclosure while preserving that saved setting. Peer series retain distinct
dash patterns and labels rather than losing tangent, secant or pinned-reference
roles. See the [overlay expansion matrix](OVERLAY_EXPANSION_MATRIX.md) and
[validation record](OVERLAY_EXPANSION_VALIDATION.md) for that checkpoint’s scope
and bounded qualification.

The completion batch routes eighteen remaining quantitative Graph views through
`remaining-numeric-graphs.js` and `remaining-structured-graphs.js`. They describe
existing numerical quantities rather than changing the models. Discrete samples
and explicit ticks retain whole case identities; inert endpoint markers preserve
holes and open/closed inclusion without input bindings. Inverse coordinates use
a square native projection so equal centimetre scales make reflection literal.
The source default census covers 175 quantitative views, while the 192 guided
relationship maps retain their conceptual presentation.

Compact Plot/native projections reserve portrait space for larger labels and
separate passive point artwork from the active hit layer. The shared host still
owns input, animation, paced values and complete per-module settings. Caption
collision and small-h touch fixes pass bounded native/browser qualification.
Phone reading rows keep long numerical strings intact.
The [completion matrix](GRAPH_ADAPTER_COMPLETION_MATRIX.md) and
[validation](GRAPH_ADAPTER_COMPLETION_VALIDATION.md) retain this batch's scope;
browser, startup and offline receipts qualify the local checkpoint.

The Workbench wraps optional guided experiments in a closed disclosure. At
narrow widths it moves the same control nodes next to the scene and restores
them to the desktop control column on resize, retaining listeners and focus.
Standalone lesson playgrounds retain their layout. See the
[shared Workbench matrix](WORKBENCH_SHARED_MATRIX.md).

## Verification and remaining qualification

Run the documented checks in `README.md`, including canonical schema/numeric
fixtures, notation ownership, standalone integrity, module lifecycle, story
bindings and private-state recovery. `tools/check_source.py` adds syntax and
nonsemantic source hygiene without reformatting mathematical strings or vendor
code. [.editorconfig](../.editorconfig) defines new-file conventions.

Automated controllers, DOM harnesses and static SVG renders provide specific
evidence. They do not establish real touch ergonomics, complete CSS layout,
screen-reader math, learning outcomes or independent mathematical review. Those
gates remain explicit in the current release/branch review matrix.

`npm test` uses `tools/run_tests.cjs` to run functional cases with two workers,
then the unchanged startup-budget case serially after those workers exit. Each
stage runs once, and either failure fails the overall command. The 1,500 ms
threshold remains in the original test. The registered-case guard rejects a
renamed or missing timing case instead of allowing an empty filtered run to pass.


## Incremental formatting policy

Prettier 3.6.2 is pinned as a development-only tool in `package-lock.json`.
`npm ci --ignore-scripts` installs it; `npm run check:format` checks the new
systems, inference, inventory, expansion, number/spatial foundations, dynamics,
algebra, algorithm, distribution, analysis, discrete, estimation, sampling,
design, comparison, number/geometry extensions, number insights, plane geometry,
spatial insights, neural/information/physics bridges and extracted legacy-provider
modules, their new tests, generated-write helpers, startup regression tests and measurement
harness. `npm run format` rewrites
only that declared scope. `.prettierignore` excludes generated projections,
release artifacts, original handoff material and the vendored formula compiler.
The published application does not include Prettier or require npm installation.

This is an incremental migration, not a claim that the entire historical source
already follows one formatter. Add a coherent file family to the explicit scope
when consolidating it; keep mass formatting separate from mathematical changes.
Syntax/whitespace checks continue to cover the broader authored source.

Algebra, algorithm, distribution, analysis, discrete, estimation, sampling,
design, comparison, number/geometry extensions, number/plane/spatial insights and
neural/information/physics bridges follow the same explicit
provider installation. Their metadata joins number/spatial foundations and dynamics through the
allowlisted build projection. New families add authored
files and data rather than another host or an external program loader.

The comparison family keeps covariance-matrix, Wilcoxon signed-rank and
Mann–Whitney models in `comparison-extensions.js`, narratives in
`comparison-extension-stories.js` and index meanings in
`comparison-extension-terms.js`. Its
integration record goes through the same allowlisted metadata projection; it
adds no host, clock or runtime dependency. The independent Python reference
uses exact rational observations and finite sign/label enumeration.

Covariance Geometry uses equal millimetre axes and principal radii from the
sample covariance eigenvalues. It draws exact rank one as a line, discloses
nonunique or unstable principal directions, and rejects lost positive
contributions rather than inventing a zero eigenvalue. This is descriptive
spread geometry, not confidence or prediction coverage. Individual matrix
cells and observation marks carry their actual input dependencies.

Rank comparisons retain midranks and integer-doubled ranks for inclusive tail
comparisons. Wilcoxon omits zero differences before conditioning on nonzero
magnitudes and enumerating independent fair signs under its symmetric paired
null. Mann–Whitney uses all balanced label allocations under its exchangeable
equal-distribution null, including observed ties. Positive common calibration
moves score strips without changing their order comparisons. Graph renders
finite probability samples and rank-change events as dots; it does not
interpolate a smooth probability through discontinuities. These declared
finite references carry no general median-only or causal interpretation.

The [comparison checkpoint](COMPARISON_EXPANSION_MATRIX_0_34_0.md) retains its
recorded scope and [validation](VALIDATION_0_34_0_COMPARISON.md).

`number-extensions.js` and `geometry-extensions.js` add their own pure providers,
with connected narratives in their respective `*-extension-stories.js` files
and reference meanings in `*-extension-terms.js`. Their two explicit integration
records go through the same allowlisted projection. They reuse the host, clock,
readable-value pacing, saved-state schemas and revision 1 provider contract.

The workshop signals compute exact positive integer common multiples; shared
zero is a starting event rather than the first reunion. The proper-divisor
exhibit preserves the empty set and zero sum for one. Whole periods and counts
remain discrete in both scenes and graphs. Physical radii can vary continuously:
the pavilion uses equal-scale vertices and center triangles, while the full
spherical tank distinguishes complete surface area, equatorial disk area and
enclosed volume. Independent references scan shared ticks or divisor pairs,
measure polygon vertices, and integrate spherical cross-sections.

The [number/geometry checkpoint](NUMBER_GEOMETRY_EXPANSION_MATRIX_0_34_0.md)
and its [validation record](VALIDATION_0_34_0_NUMBER_GEOMETRY.md) separate these
implemented contracts from remaining mathematical, browser and phone
qualification. A new module family does not imply a new timing result or a
completed device review.

`number-insights.js`, `plane-geometry.js` and `spatial-insights.js` install through
the same provider contract, each with separate stories, previews, build-only
terms and an allowlisted integration record. They add no host, animation clock,
runtime package or saved-state schema. At the 142-card checkpoint the continuation
registry has 58 lessons in seventeen explicit families; the full app includes the original
and earlier expansion providers as well.

The number family separates an exact ratio from finite rational comparisons.
Floor/ceiling thresholds use integer arithmetic on the entered decimal values;
approximate printed quotients do not decide a whole-container count. The plane
family preserves equal metre axes, perpendicular heights, uniform similarity,
equal-distance construction and an ellipse's focus-sum rule. The spatial
family preserves actual regular-solid topology, finite tiling patches, ideal
perspective ratios and one declared packing cell. A screen projection is not a
physical area, volume or proof of optimal packing.

The [142-card matrix](INSIGHT_EXPANSION_MATRIX_0_34_0.md) and
[its validation](VALIDATION_0_34_0_INSIGHTS.md) record this checkpoint's evidence.
The generated [complete roadmap](ROADMAP_PROGRESS.md) groups every planned
subject across all eighteen areas, while the crosswalk keeps preparation
distinct from an executable bounded introduction. These projections do not
upgrade source evidence or independent teaching review.

`neural-bridges.js`, `information-bridges.js` and `physics-bridges.js` add
three more explicitly installed providers, with their own story, preview,
reference and integration files. At that 148-card signal/physics checkpoint,
the continuation registry supplied 64 modules in twenty families. The host still
owns controls, time,
readable-value pacing, pins and independent slots; no family installs a new
animation clock, storage format or runtime package.

Neural Geometry marks the actual signed contributions. Changing the surround
gain highlights the four changing weights rather than the constant center
weight. The information family keeps channel capacity separate from the
information supplied by a chosen input mix, and Hamming parity/syndrome/correction
states remain distinct. The physics family uses physical length/energy/time
scales: a projected wave illustrates wavelength rather than photon energy,
and clock readings refer to the same events and specified reference frames.

`tools/reference_authoring.cjs` is a build-only guard, called before reference
projection. It rejects duplicate definition IDs, missing source keys and
unknown, self-referential or duplicate related-definition IDs. Editorial
related links name indexed definitions; they do not name arbitrary lesson
slugs. Actual lesson-use evidence remains a separate projection. This helper
does not ship in the runtime or change the public index API, and passing it
does not establish mathematical or teaching review.

The [signal/physics matrix](SIGNAL_PHYSICS_EXPANSION_MATRIX_0_34_0.md)
and [validation](VALIDATION_0_34_0_SIGNAL_PHYSICS.md) record that 148-card checkpoint.
The earlier matrices retain their own quantities and evidence.

`plot-view.js` also accepts an optional nonnegative vertical `log1p` scale.
The renderer transforms projection and tick positions while retaining original
point values and the horizontal input contract. ANOVA alone opts in; linear
defaults are unchanged. Unknown scales and numerically collapsed transformed
bounds return the existing finite fallback. The scale choice is view metadata,
not saved mathematical state or a new animation mechanism.

## Generated-artifact writes

The catalog and reference builders quote their original JSON text for eager
`JSON.parse` assignments. HTML-sensitive characters and line separators are
escaped in the outer JavaScript string. The catalog retains negative zero;
neither projection evaluates source text or postpones validation. The reference
compiler still validates authoring data before compiling and writing. Runtime
hydration keeps every use/context and deep-freezes object children while
avoiding recursive calls for primitive leaves.

`tools/generated_io.py` and `tools/generated_io.cjs` compare final bytes before
writing. Changed public artifacts are staged in an exclusive sibling temporary
file, closed and atomically replaced. Identical outputs keep their modification
times. UTF-8 bytes and LF generation remain deterministic across platforms.

Known Windows sharing, permission and invalid-argument failures receive at most
three attempts with short bounded delays. Persistent or unrelated errors fail
the build, and failed staging is cleaned without truncating the previous target.
Each file replacement is atomic; the complete multi-file build is not a
transaction and still requires manifest/parity validation. These tools serve
generated catalogs, formulas, subject data, written exports and offline builds;
personal browser notebooks and backups use their separate persistence contracts.

## Dedicated essential lessons

The essential-number, essential-space and essential-change families implement
the ten dedicated regional lessons through the existing model, story, preview,
reference and integration boundaries. Their Python oracles independently check
actual numerical quantities. The shared host owns controls, paced values,
animation and cleanup; the new providers introduce no clocks or runtime loader.

Quantitative and guided worked expressions share the build-only native MathML
cache. The page selects prepared notation and escapes uncached text; it never
compiles user strings. Introducing a dedicated canonical card supersedes its
legacy route automatically, including in the generated route matrix.

## Measurement experiments

The measurement-geometry and measurement-models families add six bounded
quantitative lessons to the same model, story, preview and reference registry.
Their metadata adds static typed ports without changing saved-state schemas.
The geometry family separates physical lengths from coordinates and distance
rules. Its open-ball comparisons use exact declared-decimal arithmetic; rendered
distances remain floating approximations. The measurement family distinguishes
unit conversion, signed calibration error and exact rectangle interval bounds.

The host remains the sole owner of controls, animation time and readable-value
pacing. Build-only reference compilation also joins existing reader IDs to
actual canonical glossary declarations; unknown IDs cannot create definitions.
The [measurement matrix](MEASUREMENT_EXPANSION_MATRIX.md) and
[validation record](MEASUREMENT_EXPANSION_VALIDATION.md) own this checkpoint.

Installed playground definitions are now backed by private per-module factories.
Availability checks use declared IDs; get, instance creation and symbol lookup
materialize and validate only the requested module. Complete listing materializes
all definitions in their original order. Generic registry validation remains
immediate, and retries/unregister/custom registration retain their contracts.
All code stays bundled for offline use; this defers registration work, not
network delivery. See the [local release review](LOCAL_RELEASE_REVIEW_MATRIX.md).
