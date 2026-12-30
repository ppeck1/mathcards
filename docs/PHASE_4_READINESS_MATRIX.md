# Phase 4 · Moving between lessons, Workbench and Notebook

Reviewed December 28, 2026 on the local 0.34.0 candidate. This follows the
[lesson review](PHASE_3_READINESS_MATRIX.md). All 367 lessons, 741 declared
views and 3,613 reference entries remain in place. The live site and portfolio
are unchanged.

## Try it

1. In [Workbench](../START_HERE.html#workbench), select B, set x to 5 and turn
   on **Use the same x**. Set x to 2.
2. In the same tab, open Function composition through Explore. In the
   playground, select **Graph**, pin the current result and change x. Choose
   **Card options → Compare**. Module A shows your graph and its pin. B
   applies the functions in the opposite order.
3. Open **Resume a comparison** and choose the earlier pair. B is selected
   at x = 2. Turning off shared x brings back A = 3 and B = 5.

Use **Save workspace** to keep both modules for another visit. **Keep
experiment** captures the active module for Notebook. Earlier comparisons,
unfinished fields and the return to earlier lesson settings last until you
reload or close this tab. A saved workspace records the visible values of a
temporary shared x. It reopens with independent inputs. An explicit quantity
link is saved with the pair.

## Continuity matrix

| Journey | What stays with you | Evidence |
|---|---|---|
| Lesson → Compare | A opens with the selected values, view, camera, inspector, pin and any prediction state. B starts independently without a second pin. | All 741 playground views passed a transfer through the workspace session. A previously selected B no longer determines which module opens. |
| Story → Compare | Workbench uses the Story values and a compatible module view. The lesson retains its own step and focus. | All 367 opening Stories produced accepted settings. The Workbench camera uses its supported range of 0.15–1. |
| Prediction → another comparison → Resume | The answer choice, example result and the option to return to the original settings travel with A. | A completed Function composition prediction survived a detour to stage two of Stereo Vision. Returning to the original settings restored the pinned graph at x = −2. |
| Workbench → another page → Workbench | Both sets of inputs, the active module, overlay preference, quantity link, shared x and working title return with the comparison. | The linked peer followed a new edit after navigation. An unfinished shared input stayed blank and editable. Correcting it updated both graphs. |
| Compare or restore a saved workspace → Resume | Selecting a previous pair also keeps the one you are leaving. Only one playground mounts. | The previous pair retained an unsaved x of 4 and a draft name after a saved workspace reopened at 3. Keyboard focus returned to the inspected module. |
| Workbench → Notebook → lesson | The saved experiment reopens with its own settings. Later changes to Workbench stay separate. | An experiment from B reopened at −3 in the recorded order while the edited B remained at −1. The standalone file retained independent fractal zooms of 9× and 27× with networking disabled. |
| Notebook replay → earlier lesson | The return control keeps one earlier setup per lesson for Story and one for Playground. Opening another note keeps the original return point. | A graph replay returned to a pinned spatial view at camera 0.74 with a blank field. Stereo Vision returned from the recorded second case to the earlier fourth case. |
| Notebook → connected lesson | The saved target is a direct link. Connection notes show the filled roles, preserved features, counterexample and open conditions. | Stereo Vision opened by keyboard and emulated touch. A retired target stays readable without a broken link. |

## Backups

The changes add no storage keys or new backup schema. The
[backup tests](../tests/backup-continuity.test.mjs) use public fixtures and
isolated stores. A separate local comparison used the earlier reader at
`334289d3`. Both builds identify themselves as 0.34.0.

| Export | Current reader | Earlier reader |
|---|---|---|
| Workspace 1.0.0 | Linked and independent pairs, pins, camera and inputs round-trip. | The same workspace fixtures reopen and can be exported back to the current reader. |
| Notebook 0.1.0 with earlier numeric or empty viewports | Values and connection data round-trip. | Both examples round-trip, including the chosen lesson. |
| Notebook containing a named Graph or Story snapshot | The current reader restores the visual state. | The earlier reader refuses the entire mixed import, even in merge mode. Keep the original backup and use the current reader for these notes. |

## Local validation

| Check | Result |
|---|---|
| Browser | All 55 packaged checks passed. The 14 continuity checks also passed at 320, 390 and 1,365 CSS pixels. Resume controls were at least 44 pixels tall. The browser recorded zero runtime errors, outside requests or failed requests. |
| Lessons and layout | Playback covered 175 quantitative stories and 2,880 stages across 960 guided cases. All 367 opening lessons fit at 320 and 390 pixels. The 53 compact diagrams passed at 320, 375, 390 and 430 pixels. |
| Startup | Nine local desktop launches reached the second frame in 757.3–935.8 ms against a 1,500 ms budget. The separate JavaScript bootstrap measurement was 519.1 ms. |
| Automated tests | All 2,074 JavaScript checks and 65 pipeline tests passed. The pipeline verified 3,981 numeric cases and 2,880 guided navigation cases. All 166,610 notation occurrences resolved. |
| Build | Standalone and packaged offline bytes match. The canonical content hash is unchanged. Formatting, source syntax and whitespace passed. |

See the [browser evidence](PHASE_4_BROWSER.json) and
[repeatable browser review](BROWSER_REVIEW.md). These checks used isolated
Chrome profiles and synthetic notes.

## Remaining review

| Area | Next check |
|---|---|
| Accessibility and devices | [Phase 5](PHASE_5_READINESS_MATRIX.md) covers browser reflow, keyboard focus, touch emulation and the remaining physical-device and speech reviews. |
| Discovery | Watch new learners find a first lesson and distinguish saving a pair from keeping a single experiment. |
| Independent review | Have learners explain conclusions and ask reviewers to check mathematics, assumptions and source gaps. |
| Delivery | Measure startup on target hardware and constrained networks. Choose a release version before publication. |
