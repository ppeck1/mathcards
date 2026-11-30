# Subjects, global search and lesson tools validation

Date: 2026-11-30. Parent: `dea1d265`.
Local branch: `codex/local-roadmap-completion`.

The [matrix](APPLICATION_KEYBOARD_MATRIX.md) records this bounded pass. Canonical
mathematics, model defaults and saved-data schemas are unchanged: 367 draft
cards, 1,839 examples, 741 views and 3,613 reference entries. Earlier
[reference qualification](REFERENCE_KEYBOARD_VALIDATION.md) retains its own
hashes and measurements.

| Check | Final result / receipt |
|---|---|
| Functional regressions | 576 focused tests pass across 62 files: Subjects/search, story/calculation/lesson navigation, tools/inspectors, workspace/store/runtime, native/adapted graphs, games, recovery, history and startup contracts |
| Existing search contracts | Six additional existing small-fixture/lazy/header tests pass without an expensive reference compile; source hashes and name filter are retained in the browser receipt |
| Source and format | 308 authored JavaScript/CSS/Python files pass syntax/whitespace checks; app syntax and routing/search/startup-measurement contracts rechecked after relocating existing callback declarations; pinned format and diff checks pass |
| Final standalone browser | [28 cases / 272 checks pass](BROWSER_APPLICATION_KEYBOARD.json), against exact served bytes, fresh isolated Chrome profiles and blocked external HTTP/WebSockets/service workers |
| Subjects | 3 widths / 42 checks: stable controls/count, Clear/Enter/Escape, append-only Show more, final batch, first-new focus, preserved cards/disclosures, filter/batch retention through native links and Back |
| Global search | 3 widths / 36 checks: header/full search, arrows/endpoints/Tab/Escape/Clear, native modified links, same-hash/new-page handoffs and query-matched filter retention. Actual AX checks verify native role/name, open controls/region and available/closed polite status text |
| Lesson tools | 4 cases / 44 checks: generic/native graphs, derivative preset/reset, guided/repeated/mixed tools, Focus, fractal/chaos endpoint and hidden-action handoffs, duel actions and What changed result focus. Separate normal-animation case verifies rapid committed generation/cursor changes and refinement |
| Stories and sections | 12 cases / 84 checks: composition, linear model, compact crate and guided absolute-value stories at 1365/390/320. Steps/tokens/ranges/calculation, open disclosures, definition links, capture return and no overflow pass. Existing lab controller/node, exact parameters, graph/camera/pin and story values survive section links and browser Back |
| Cross-page continuity | 3 cases / 15 grouped checks: each width makes six round-trips through Subjects, header→full search and actual result→lesson. Both Workbench records retain fractal lens9×/compare, chaos trace, inputs/views/cameras/pins/inspectors, active B and overlay preference. Only two explicit Saves write storage; Restore overrides unsaved cache exactly |
| Workbench regression | 3 widths / 51 checks: native control names, overlay inertness, independent module state, dialog containment/Escape, restore/connect/delete focus, readable controls and route cleanup |
| Sampled contrast | Subjects focus ≥7.63:1/text ≥10.73:1; search focus ≥4.40:1/text ≥6.50:1; sampled lesson-tool outlines ≥4.26:1. Vocabulary paragraphs at 12 px improved from 3.47:1 to ≥6.07:1 on their actual surrounding background |
| Startup | [3/3 pass](STARTUP_APPLICATION_KEYBOARD.json): 648.3 / 592.6 / 668.8 ms; max 668.8 ms against unchanged 1,500 ms Node/V8 proxy, source stable |
| Offline artifact | [Resource/manifest/standalone/current-link/provenance audit passes](ARTIFACT_APPLICATION_KEYBOARD.json); tracked-public-file ZIP CRC, private path exclusions and current-source parity also pass |
| Publication | Existing local branch only; no push, PR update or deployment |

Standalone SHA-256:
`c5736ff2cf0bd982591373379f9c3523ab1106fce9b090f1a8327f82a11fbddd`.
Canonical content SHA-256:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

The full compiler rebuilt prepared data and the standalone document. Two later
corrections reused that full build only after exact reconstruction proved the
template, prepared data, every stylesheet and every other script unchanged:
first, native-search AX status in atlas-search.js; second, relocation of the two
existing header callback declarations into app.js's bootstrap prelude. The browser
receipt retains the full guarded assembly chain. Every browser suite was replayed
against the final byte hash.

The [first startup record](STARTUP_APPLICATION_KEYBOARD_PRE_CALLBACK_ORDER.json)
is retained: all three attempts stopped without an elapsed-time result because
the measurement's pre-storage app slice omitted the hoisted header callback
declarations. Those declarations are now colocated with their header setup before
the storage boundary. No budget or measurement cutoff was relaxed. After that
source correction, all browser/build jobs stopped and one fixed three-attempt
series produced the reported timings; no elapsed run was discarded or repeated
to obtain a pass. Machine/load variability prevents attributing a speedup to the
source reordering, and the proxy does not measure physical-phone download/paint.

An earlier native-search DOM flag changed but was absent from Chrome's AX tree.
It was removed; short accurate available/closed statuses now carry the state.
A legacy Workbench helper's URL-only wait also raced destination rendering. That
helper now waits for actual Explore content; all widths pass on the same final
artifact. Exploratory/failed helper receipts are not counted as acceptance cases.

Physical devices, Safari, actual NVDA/VoiceOver speech, native OS/browser
accelerators and exhaustive model/parameter/theme/zoom combinations remain open.
These representative story/tool families do not certify every possible lesson
state or accessibility conformance. [Selected visual proofs](application-keyboard-proofs)
use canonical data and fresh fixture state, never private user records.
