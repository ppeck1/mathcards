# Mathematical Expression Atlas

A visual field notebook for learning mathematics as a language of description.
Change an input, follow it through a story and formula, and see its effect in a
shape or graph. The application works in a browser without an account or API key.

**[Open the live atlas](https://ppeck.me/mathcards/)** ·
[Project story](https://ppeck.me/projects/mathematical-expression-atlas/) ·
[0.35.0 beta release notes](docs/RELEASE_0_35_0.md) · [Release history](CHANGELOG.md)

The **0.35.0 public beta** opens with [**Ratio & scale**](https://ppeck.me/mathcards/#card/ratio-scale). Try changing a recipe from
four portions to six, then open the lesson to see why the flour amount changes.
Choose a learning path to explore a different question, or search for
`math basics` to see the six starting lessons.

See the [current review matrix](docs/RELEASE_READINESS_MATRIX.md),
[earlier startup checks](docs/PHASE_17_READINESS_MATRIX.md),
[corrective build](docs/PHASE_16_READINESS_MATRIX.md),
[previous hands-on review](docs/PHASE_15_READINESS_MATRIX.md),
[device and accessibility checks](docs/PHASE_13_READINESS_MATRIX.md),
[previous startup pass](docs/PHASE_12_READINESS_MATRIX.md),
[UI and saving review](docs/PHASE_11_READINESS_MATRIX.md),
[discovery matrix](docs/PHASE_6_READINESS_MATRIX.md),
[accessibility and device checks](docs/PHASE_5_READINESS_MATRIX.md) and
[continuity checks](docs/PHASE_4_READINESS_MATRIX.md).

The collection includes **367 draft cards**, with 175 quantitative
lessons and 192 guided worked-case introductions. The library has 1,839 examples,
741 declared views and 3,613 searchable reference entries. All 295 subjects in
the supplied eight-book inventory have bounded draft introductions; that is
editorial coverage, not completion or independent review of those subjects.

Explore divides the collection into eight atlas territories and smaller topics,
with search and twelve-card batches. The map's elevation represents available
lesson count. The reference explains unfamiliar terms and symbols, includes a
collapsible visual notation catalog, and links to lessons that use each entry.

The Workbench opens with **one ready-to-run comparison**: the same two functions
in opposite orders on shared Graph axes. At x = 3, f(g(x)) = 49 and g(f(x)) = 19.
Inspect either module to change its input. This first-visit setup leaves existing
module settings and explicit saved-workspace restores in control. See the
[entry-point and comparison matrix](docs/READY_COMPARISON_MATRIX.md).

The Workbench mounts **one shared playground**. Switch modules without losing
inputs, views, cameras, pins or inspectors. Compatible Graph views share one set
of axes; typed connections let one module's quantity drive another. Personal
notebooks and workspaces stay in browser storage and can be exported.

Open **Card options → Compare** to bring the current lesson into module A.
**Resume a comparison** brings back an earlier pair, including unfinished edits.
This history lasts until you reload or close the tab. Use **Save workspace** to
keep both modules for another visit. **Keep experiment** records just the active
module in Notebook, where you can also link a related lesson.

Stories connect variables, calculations and visible changes. Quantitative
lessons include probability and information, number theory, geometry, calculus,
lattices, physical models and game theory. Duel Lab, mixed strategies and
repeated games use the same module contract. Guided introductions offer five
worked cases and three reasoning stages; their stage control changes reading
emphasis rather than a measured mathematical quantity.

![A mixed-strategy lesson with its connected story and formulas.](docs/lesson-state-proofs/desktop-companion.png)

The latest state checks keep unfinished numeric edits recoverable across page
visits, retain companion-story controls when folded, settle paused fractal
animations and release detached controls. Keyboard navigation covers Explore,
Atlas, Index, Subjects, search, Notebook and lesson tools within the recorded
scope. See the [lesson-state matrix](docs/LESSON_STATE_MATRIX.md) and
[validation](docs/LESSON_STATE_VALIDATION.md), alongside the
[application keyboard matrix](docs/APPLICATION_KEYBOARD_MATRIX.md).

Models, stories, visual adapters, definitions and map placement remain separate
modules. Shared hosts own controls, animation timing and readable numbers.
New content and future design work can reuse those contracts.

Physical-phone/Safari checks, actual screen-reader speech and independent
mathematical and learner review remain open. The cards remain teaching drafts.
Historical checkpoint matrices retain their original hashes and local-only
publication status; the release record identifies the current candidate.

The release version comes from [package.json](package.json). The
[build manifest](dist/build-manifest.json) records the artifact's version, counts
and hashes. [Canonical lessons](content/cards/) are rebuilt for every validated
push to main; GitHub Pages publishes that same build to the demo.

For a fresh local review, run `python tools/preview.py --web` after building and open
the printed loopback URL. The preview serves only the built app and its allowlisted assets and identity
endpoint. Local scratch directories, including `.local/`, are excluded from the ZIP.

## Explore

- Browse the eight atlas territories or search the collection.
- Search the 18-subject book inventory and distinguish available introductions
  from their source-evidence and review boundaries.
- Follow a real-life story into its calculation and visual. Geometry and Graph
  share the same inputs; selected lessons also have Spatial views.
- Look up unfamiliar words and symbols in the searchable reference, then open
  the cards that use them.
- Use one shared playground, compare module states and keep private notes.
- Play both sides of Duel Lab, ask for a best move and replay a recorded trial.
- Compare mixed choices and follow repeated-game rules through their actual history.

Stories, models, views, reference entries and map placement are separate
modules. Shared controls, animation timing, paced numbers and saved-state
contracts let the collection grow without rebuilding its interface.

## Run it

Use the live link above, or open `START_HERE.html` after downloading the repository.
That single file includes the app and works offline without an account or API key.

For source development, use Node.js 22.1.0 or newer and Python 3.11. The test
runner uses Node's exact-name `--test-skip-pattern` before the isolated startup gate:

```sh
npm ci --ignore-scripts
python -m pip install -r requirements-checks.txt
python tools/build.py
npm run check:format
python tools/check_source.py
npm run check:scenes
npm test
python tools/check.py
python -m http.server 4173 --bind 127.0.0.1 --directory src
```

Open `http://127.0.0.1:4173/`. `npm test` runs functional checks with two workers,
then runs the unchanged startup-budget case in a serial stage. Both stages must
pass; neither is retried. The [retained timing observation](docs/STARTUP_TEST_ISOLATION.json)
explains why the timed case is separated from the reference compilers.
To make a standalone ZIP, run `python tools/package.py`. Prettier is a pinned
development tool; the published app has no npm runtime dependency.
The [archive contract](docs/PACKAGING.md) lists public inputs and private-directory
boundaries; packaging validates the output before replacing an existing ZIP.
`npm run format` covers the declared incremental scope, excluding generated and
vendored files. `npm run measure:startup` runs three sequential background Node
measurements after a completed build; it does not launch a browser. Add
`--profile --runs=5` to the underlying Node command for five fixed attempts,
per-script CPU diagnostics and the separate built-prefix comparison. Failed
attempts remain in the JSON report and make the command fail.

For an optional real-browser smoke review, see the
[repository browser harness](docs/BROWSER_REVIEW.md). It uses an existing
Playwright installation and a fresh isolated profile, checks only the built
loopback preview, and can record all nine cold starts with `--startup`.
The [hands-on guide](docs/REVIEW_GUIDE.md) covers physical-device, speech and
independent reviews separately.

## Contribute a lesson

For these 192 guided cards, edit the six `content/planning/local-*-completion.json`
authoring datasets, then run `python tools/build_local_completion.py` before
`python tools/build.py`. The compiler preserves other coverage and source rows.
`python tools/build_local_completion.py --check` verifies the projection.

For quantitative lessons, edit canonical records in `content/` and add the model, connected story,
representations and reference entries through the shared playground contract.
Rebuild and commit generated files alongside source changes. CI rejects drift
in the offline app, index, formula projection and written exports before publishing.
Every validated push to `main` updates the hosted demo automatically.

The build-only `tools/reference_authoring.cjs` validator checks definition IDs,
related-definition links and definition source keys before the reference is
projected. These editorial links name indexed definitions, not lesson slugs;
actual card-use links remain separately derived from canonical evidence.

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Source layout and module boundaries |
| [Playground modules](docs/PLAYGROUND_MODULES.md) | Host, views and typed connections |
| [Reference index](docs/MATH_INDEX.md) | Definitions, symbols and actual card links |
| [Book roadmap](docs/BOOK_CONCEPT_ROADMAP.md) | Original 214 topic IDs, prerequisites and honest coverage |
| [Eight-book expansion](docs/EIGHT_BOOK_EXPANSION.md) | 295 supplied subjects, evidence boundaries and actual lesson links |
| [Complete roadmap progress](docs/ROADMAP_PROGRESS.md) | All 18 subject areas and every remaining planned subject |
| [Current state matrix](docs/LESSON_STATE_MATRIX.md) | Input recovery, module continuity and remaining device/learner review |
| [Measurement checkpoint](docs/MEASUREMENT_EXPANSION_MATRIX.md) | Earlier six measurement and distance experiments |
| [Essential checkpoint](docs/ESSENTIAL_LESSONS_MATRIX.md) | Earlier ten dedicated quantitative lessons and their bounded scope |
| [Current validation](docs/LESSON_STATE_VALIDATION.md) | Final browser, source boundary and startup evidence |
| [Measurement validation](docs/MEASUREMENT_EXPANSION_VALIDATION.md) | Earlier six-lesson artifact checks |
| [Signal/physics checkpoint](docs/SIGNAL_PHYSICS_EXPANSION_MATRIX_0_34_0.md) | Earlier six-lesson neural, information and physics extension |
| [Signal/physics validation](docs/VALIDATION_0_34_0_SIGNAL_PHYSICS.md) | Checks and qualification limits for that earlier artifact |
| [Insight checkpoint](docs/INSIGHT_EXPANSION_MATRIX_0_34_0.md) | Previous 142-card number and geometry continuation |
| [Number/geometry checkpoint](docs/NUMBER_GEOMETRY_EXPANSION_MATRIX_0_34_0.md) | Previous 130-card common-multiple, divisor and measurement continuation |
| [Comparison checkpoint](docs/COMPARISON_EXPANSION_MATRIX_0_34_0.md) | Previous 126-card covariance-matrix and rank-comparison continuation |
| [Covariance/planning checkpoint](docs/DESIGN_EXPANSION_MATRIX_0_34_0.md) | Previous covariance, variance interval and power-planning continuation |
| [Inference checkpoint](docs/SAMPLING_EXPANSION_MATRIX_0_34_0.md) | Previous Student, randomization and ANOVA continuation |
| [Previous roadmap checkpoint](docs/ROADMAP_EXPANSION_MATRIX_0_34_0.md) | Six preceding lessons and their recorded scope |
| [Startup optimization](docs/STARTUP_OPTIMIZATION_0_34_0.md) | Paired timing checkpoint, fixed attempts and measurement limits |
| [Release record](docs/RELEASE_0_34_0.md) | Published scope, validation and remaining review |
| [Earlier release checks](docs/RELEASE_CHECKS_0_34_0.md) | Historical background checkpoint |
| [Number/spatial checkpoint](docs/CONTINUATION_MATRIX_0_34_0.md) | Previous 18-lesson continuation |
| [Initial branch checkpoint](docs/EXPANSION_MATRIX_0_34_0.md) | First 23 lessons in the expansion |
| [Build and deployment](docs/DEPLOYMENT.md) | Reproducible checks and publishing |
| [Previous release review](docs/REVIEW_RESPONSE_0_33_0.md) | Historical 0.33.0 findings and repairs |
| [Previous release validation](docs/VALIDATION_0_33_0.md) | Recorded checks for the 0.33.0 baseline |

## Current limits

The lessons are drafts. Independent mathematical and learning review remains
open. Finite demonstrations do not establish general theorems, and constructed
stories are not empirical measurements. Written examples that require a different
function or data type stay distinct from executable presets.

The expansion scope is the entire eight-book roadmap. All 295 supplied subjects
now have bounded draft introductions; the crosswalk has no preparation-only or
unstarted planned rows. The [complete progress matrix](docs/ROADMAP_PROGRESS.md)
preserves their source-evidence and review boundaries. The 192 guided cards
select authored cases; broader quantitative experiments remain a separate
extension. The essential, measurement and duel extensions add such experiments without
claiming completion of their whole subjects. Calibration error is not an
uncertainty estimate, and the exact area bounds carry no confidence level.

The neural pair illustrates dimensionless signed computation, without claiming
membrane voltages or biological firing rates. Binary-channel capacity is a
model limit in bits per use; Hamming correction uses a stated single-error
family. Photon energy is per photon, and clock intervals refer to the same
events in specified frames. Other error patterns and broader quantum or
relativistic mechanics need their own lessons.

The earlier square-root lesson separates a parity proof from finite rational
estimates.
Golden rectangles solve a similarity condition without an aesthetic claim.
Circle edge length and disk area retain different units; floor and ceiling keep
exact decimal count thresholds. The geometric constructions remain bounded:
one perpendicular bisector, an ellipse family, five regular convex solids,
three regular tilings, an ideal camera and periodic cubic packing cells.

The earlier workshop signals use whole-minute periods from 1–8; proper-divisor strips
classify positive integers from 1–60, including the empty divisor set for one.
The pavilion uses 3–12 equal sides and a 1–4 metre circumradius. The full ideal
spherical tank uses a 0.25–5 metre radius, with its curved surface, equatorial
disk and enclosed volume kept distinct. These are original teaching constructions
with the existing shared controls, pacing and saved-state contracts.

The covariance ellipse describes constructed joint spread; it is not a
confidence or prediction region. Wilcoxon enumerates fair independent signs
conditional on the nonzero paired magnitudes under a symmetric paired null,
omitting zeros and averaging tied ranks. Mann–Whitney enumerates all twenty
balanced label allocations under an exchangeable equal-distribution null.
Both finite comparisons include ties in their two-sided tails; neither supplies
a general median-only or causal interpretation.

Startup removes duplicate reference-authoring data and repeated metadata work.
The [current validation](docs/LESSON_STATE_VALIDATION.md) tracks this
artifact's checks and remaining review under the unchanged 1500 ms gate. The
[paired optimization checkpoint](docs/STARTUP_OPTIMIZATION_0_34_0.md) retains its
baseline comparison and earlier slow samples. Browser and device qualification
remain open.

The app stores personal notebooks and workspaces in browser storage; export a
backup before clearing it. Build tools never read those private records.

Detailed release notes belong in the [changelog](CHANGELOG.md); per-release
checks and visual evidence are linked from the corresponding review records.
