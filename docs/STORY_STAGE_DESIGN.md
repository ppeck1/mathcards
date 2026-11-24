# Spatial story stage design

Local visual expansion, 2026-11-24, following checkpoint `19c8d02b`.
The work remains on the existing local branch; this document
does not authorize publishing or adoption of a third-party rendering engine.

The requested reference is a richer mathematical presentation: depth, coherent
surfaces and curves, meaningful color, and a camera that helps explain a change.
The presentation uses original SVG layers in the existing story host.
No source code, diagram, screenshot, shader or other asset is copied from the
referenced demonstrations.

## Presentation contract

The shell is an opt-in stylesheet, `src/story-stage.css`, selected only by
`data-story-stage="spatial"` on the existing `.life-story-host`. Other lessons
retain their current presentation. It uses the existing controls, chapter
buttons, focus state, readout, calculation stages and accessibility semantics.

| Principle | Implemented shell behavior | Mathematical ownership |
|---|---|---|
| One focal scene | A restrained dark frame contains the scene; a separate calculation panel follows the controls. | Separate pure hill, cost, geometry and vector adapters supply surfaces, points, vectors, curves and planes through shared drawing tools. |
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

The stage covers ten existing stories: partial derivative, gradient,
directional derivative, tangent plane, gradient descent, gradient flow,
cross product, sphere measurement, scalar triple product and vector projection.
`src/story-stage-tools.js` contains shared pure drawing, layout and projection
tools. `src/story-stage.js` retains the hill adapter and provides the facade;
`src/story-cost-stage.js` supplies the separate cost-story adapter, and
`src/story-geometry-stage.js` supplies the geometry-story adapter.
`src/story-vector-stage.js` supplies the separate volume/projection adapter. Each accepts
only its authored reference and declared bounds. Unsupported settings fall
back to the original provider.

The partial-derivative scene holds y fixed while exposing its section, local
tangent and signed rise. The descent scene lifts four actual discrete updates
onto the bowl and identifies the next endpoint. The flow scene uses the exact
continuous exponential response from `(2,1)`, its local velocity and cost-rate
tangent. Its time and two bowl-coefficient inputs remain available; changing
the camera cannot change their values or mathematical result.

The cross-product story retains the authored three-metre and two-metre edges.
Turning the second edge changes the actual parallelogram area and the sign of
the normal component. The normal arrow shows a normalized direction with a
declared display length; it does not turn square metres into an extra physical
edge. A zero-area configuration has no normal direction to display.

The sphere story uses the selected radius for the actual spherical surface and
its great-circle section. Diameter uses metres, the two areas use square metres,
and volume uses cubic metres. The flat great circle is a section of the sphere,
not a picture whose area measures the tank's capacity. Geometry fitting uses a
uniform three-axis scale and center translation, preserving raw model values
and spatial proportions. Framing stays fixed across the declared radius range.

The triple-product story uses actual metre-coordinate vertices of the sheared
solid. Its signed result and nonnegative volume remain distinct, with collapse
shown at zero height or base extent. The base normal is u×v, not the model's
separate v×w intermediate. Changing shear may alter the shape without altering
volume. All four declared mathematical inputs remain available.

The projection story uses the actual projected vector p and residual r so that
u=p+r and r·v=0. The scalar parallel reading is signed and distinct from p.
Reversing the guide changes that scalar sign while preserving the projection;
a zero guide has no defined direction and removes projection geometry. All six
component inputs remain available. Uniform framing preserves raw metre values;
camera movement changes their projection only.

Hill coordinates retain their declared world-unit interpretation. Cost x/y
coordinates are normalized, with a fixed 0–8 cost axis and a 0.45
height-display factor before projection. The cost image does not equate its
vertical display scale with metres. Every profile must state its units,
bounds and display factors rather than infer them from attractive geometry.

No additional mathematical model, public card, reference meaning, random
experiment or automatic background animation is introduced. The original
Geometry, Graph and general Spatial playground providers remain available.

## Current qualification

Current checks pass: 1,512 JavaScript tests, 35 Python tests, 60 focused
integration checks and 1,748 source-rendered scenes. All three fixed startup
gate attempts pass, with maximum 974.5 ms under 1,500 ms. The
[vector validation](STORY_VECTOR_STAGE_VALIDATION.md) records exact artifacts,
measured source and qualification boundaries. A fresh desktop volume-story
instance is open: height changes the signed output, while shear changes the
solid and preserves capacity. Its capture is retained in the validation.
Full manual browser, phone, touch, keyboard and
assistive-technology review remain open; adapters add no autonomous clock.

## Historical eight-story qualification

The `19c8d02b` eight-story feature passed 1,503 JavaScript tests and 35 Python tests. The final
readable-formula correction passed 62 focused integration tests, notation,
source/format checks and a deterministic rebuild. All three final startup
gate attempts pass, with maximum 937.2 ms under 1,500 ms.
Its [historical geometry validation](STORY_GEOMETRY_STAGE_VALIDATION.md) records the exact
artifact, test boundaries and preserved earlier measurement.

That checkpoint opened and preserved a local sphere-story instance.
The radius-to-volume update and readable reference formula were verified.
This desktop smoke check does not qualify the whole browser flow, physical
phone, touch or assistive technology. The shared host still owns the clock
and readable-number pacer; adapters start no autonomous loop.

## Historical six-story qualification

The six-story checkpoint `d2da2b50` (2026-11-15) passed 1,496 JavaScript tests,
34 Python tests, 31 focused checks and 372 source-rendered scenes. Its three
fixed startup attempts passed the 1,500 ms proxy gate, with maximum 1125.6 ms.
Those observations qualify that earlier artifact, not the added geometry
adapter or current fitting changes. Its [validation](STORY_STAGE_EXPANSION_VALIDATION.md)
and [startup report](STARTUP_STORY_STAGE_EXPANSION.json) remain historical.

## Historical three-story qualification

The results below describe the three-story checkpoint `da32094d`
(2026-11-13). They do not qualify the current extraction or added stories.

| Check | State |
|---|---|
| Opt-in stylesheet and existing-selector audit | Implemented; every selector is scoped to the spatial host. |
| Clock and numerical pacing | Shell introduces neither a timer nor a numerical formatter. |
| Source and build wiring | Implemented in the source entry, module sandbox and standalone builder. |
| Mathematical scene and quantity checks | Pass: 11 new adapter/controller tests and 15 focused existing tests. |
| Final source, generated artifact and startup identities | Recorded in the [validation record](STORY_STAGE_VALIDATION.md); three fixed startup attempts pass. |
| Browser, phone, touch, keyboard and screen-reader review | Open; source inspection does not qualify actual layout or interaction. |

Exact tests, source-generated proofs, startup measurements and artifact hashes
for that checkpoint are in the [historical validation record](STORY_STAGE_VALIDATION.md). Static SVG or CSS inspection alone is
not evidence of physical-device legibility or browser accessibility behavior.
