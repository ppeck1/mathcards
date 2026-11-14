# Spatial story stage design

Local prototype. The work remains on the existing local branch; this document
does not authorize publishing or adoption of a third-party rendering engine.

The requested reference is a richer mathematical presentation: depth, coherent
surfaces and curves, meaningful color, and a camera that helps explain a change.
The first implementation uses an original SVG layer in the existing story host.
No source code, diagram, screenshot, shader or other asset is copied from the
referenced demonstrations.

## Presentation contract

The shell is an opt-in stylesheet, `src/story-stage.css`, selected only by
`data-story-stage="spatial"` on the existing `.life-story-host`. Other lessons
retain their current presentation. It uses the existing controls, chapter
buttons, focus state, readout, calculation stages and accessibility semantics.

| Principle | Implemented shell behavior | Mathematical ownership |
|---|---|---|
| One focal scene | A restrained dark frame contains the scene; a separate calculation panel follows the controls. | A pure scene provider supplies the surface, point, vector, curve or plane. |
| A visible chapter path | Every chapter button stays available, with the selected chapter's text and formula expanded. | The story host owns `.is-current`, selected step and semantic focus. |
| Calm values | Stable tabular digits, readable formulas and a quiet readout avoid ornamental counters or flashes. | The existing readable-value pacer controls numerical updates. |
| Continuous geometry | The shell adds no CSS animation or ambient motion. | The host supplies time and validated parameter changes to the provider. |
| Semantic color | Existing input, intermediate, output and reference colors remain intact. | Declared quantity keys connect text and formula values to actual scene marks. |
| Responsive composition | Desktop text sits beside the wider stage; small screens place the scene before the text. | The SVG retains its intrinsic viewBox and is not cropped into a fixed-height box. |
| Useful controls | Variables use separate grid cells; a view-only slider turns the scene. Buttons and native disclosures retain visible focus. Duplicate reader and timeline presentations are hidden only in these stories. | The camera never changes model parameters, calculation traces or active clocks. |
| Reduced motion | The shell respects the existing preference and introduces no autonomous timer. | The shared clock retains pause, replay and cleanup ownership. |

The stylesheet corrects an opt-in compact-layout collision: multiple variable
labels no longer inherit the same fixed grid cell. It does not alter the
global compact story policy or the earlier guided introductions.

## Boundaries

Projection, lighting, surfaces and motion must explain declared quantities.
Depth is a viewing representation; projected lengths are not claimed to be
unprojected magnitudes. Camera movement must preserve the mathematical state.
Traces and flow must follow the same model used in the accompanying formula.
Colors and attractive meshes do not establish a theorem or replace readable
labels, explicit scales and an ordinary Graph view.

The implemented pilot covers the existing gradient, directional-derivative and
tangent-plane stories. `src/story-stage.js` exposes pure geometry, layout,
projection and rendering functions. It accepts the authored fixed hill and its
declared control bounds; unsupported settings fall back to the original view.
No additional mathematical model, public card, reference meaning, random
experiment or automatic background animation is introduced. The original
Geometry, Graph and general Spatial playground providers remain available.

## Qualification record

| Check | State |
|---|---|
| Opt-in stylesheet and existing-selector audit | Implemented; every selector is scoped to the spatial host. |
| Clock and numerical pacing | Shell introduces neither a timer nor a numerical formatter. |
| Source and build wiring | Implemented in the source entry, module sandbox and standalone builder. |
| Mathematical scene and quantity checks | Pass: 11 new adapter/controller tests and 15 focused existing tests. |
| Final source, generated artifact and startup identities | Recorded in the [validation record](STORY_STAGE_VALIDATION.md); three fixed startup attempts pass. |
| Browser, phone, touch, keyboard and screen-reader review | Open; source inspection does not qualify actual layout or interaction. |

Exact tests, source-generated proofs, startup measurements and artifact hashes
are in the [validation record](STORY_STAGE_VALIDATION.md). Static SVG or CSS inspection alone is
not evidence of physical-device legibility or browser accessibility behavior.
