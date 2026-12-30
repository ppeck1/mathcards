# Repeatable local browser review

The optional [browser review harness](../tools/review_browser.cjs) checks the
built web package in fresh isolated Chromium profiles. It creates only synthetic
notes, closes its browsers, blocks outside requests and never opens the user's
browser profile. Application code gains no runtime dependency.

Use an existing Playwright installation and its Chromium browser, or provide a
Chrome/Chromium executable explicitly. This review was tested with the available
Playwright 1.62.1 installation and local Chrome. The tool does not install or
download browsers.

Build first, then run a bounded preview from another terminal:

```powershell
python tools/build.py
python tools/preview.py --web --port 58617
```

If that preview already belongs to this project, reuse it. The harness checks its
identity and requires its web-entry hash to match `dist/web`; it refuses another
local application or a stale artifact before performing review actions.

```powershell
node tools/review_browser.cjs --playwright "C:/path/to/node_modules/playwright" --browser-path "C:/Program Files/Google/Chrome/Application/chrome.exe"
```

Alternatively set `MATHCARDS_PLAYWRIGHT_MODULE` and `MATHCARDS_BROWSER_PATH` to
those existing paths and run `npm run review:browser`. Use `--url` only for a
different IPv4 loopback preview port. The root URL must be HTTP on `127.0.0.1`,
without credentials, query, hash or another application path.

The [discovery review](../tools/review_discovery.cjs) starts on a fresh 320 × 568
screen. It changes four portions to six, enters the Story, changes the quantity
again and checks that a second preview leaves the existing lesson alone. It
also checks the six paths, the two search surfaces and the Subjects suggestion.
The [Phase 6 matrix](PHASE_6_READINESS_MATRIX.md) records the results.

The normal review checks native learning-path activation, Story input and save,
Notebook reopen, one shared Workbench host, expanded-view Escape, bounded Index
results, symbol-catalog laziness, search, primary page routes and 320 CSS-pixel
reflow. It also checks Connections focus, a doubled root font, tall Story controls
and fallback-notice visibility. Search checks cover the first lesson for
`area` and `ratio`, paging with the keyboard and returning from a lesson.
Ideal Mixing Entropy checks cover the equal mixture and the zero-amount
explanation. The review fails on unexpected application errors or failed/outside requests.
The [continuity checks](../tools/review_continuity.cjs) use the same isolated
profile at 320 CSS pixels. They take a pinned graph through Compare, save a note
with a lesson connection, reopen the note and return to earlier settings. They
also exercise a paused shared input, its correction, independent values, a saved
workspace and resuming an edited pair with a working quantity link. They revisit
that unsaved pair after opening a first lesson from Explore. See the
[Phase 4 matrix](PHASE_4_READINESS_MATRIX.md) for the scope of the results.

The [backup checks](../tools/review_backup.cjs) follow the continuity checks.
They use disposable notes, a second test tab and in-memory downloads. They
check recovery, duplicates and conflicting imports while keeping the working
comparison independent of its saved version.

Use `npm run review:browser -- --delivery` separately to review the web
entry at 390 × 844 with simulated 10 Mbps down, 2 Mbps up and 80 ms latency.
The [delivery review](../tools/review_delivery.cjs) records first progress,
application readiness and the second frame on Explore, Ratio & scale,
Workbench, Stereo vision and the Absolute value definition. It checks the
mounted content, exact requests and compressed entry plus asset bytes. The
first three routes share a 3.1 MB ceiling. The last two allow an additional
250 KB for a lesson group or 1.1 MB for the index. It also interrupts
one script and the stylesheet in separate profiles, verifies the offline
download digest and retries the original lesson using the keyboard.
[On-demand checks](../tools/review_lazy_data.cjs) interrupt a lesson and
search, delay an Index response until after returning to an edited comparison
and change a query during a shared download. These checks leave the served
files alone. The measurements are separate from the unthrottled
startup budget. Run timing checks with builds and other tests finished.
The Workbench check requires the graph itself at readiness. It uses the
keyboard to open both module lists and checks their order and selections
before leaving the page with an edited comparison.

Run [the accessibility checks](../tools/review_accessibility.cjs) separately.
Choose `chromium` for Chrome or Edge, `firefox` for the Playwright Firefox
build or `webkit` for Playwright WebKit. Supply a matching installed driver
and engine. For example, after setting the paths above, run

```powershell
npm run review:browser -- --accessibility webkit
```

This review doubles the root font size and switches between 320 × 740,
740 × 320, 768 × 1,024 and 1,024 × 768 CSS pixels. It checks the skip link,
keyboard and touch navigation, the focused field inside the capture dialog,
forward and reverse Tab wrap, Escape and the input value on a resumed graph.
It carries a comparison through tablet rotation and an Index visit.
Chromium also checks the accessibility tree, forced colors, drag
cancellation and changing the motion preference during playback. The
[hands-on review](REVIEW_GUIDE.md) covers actual devices and spoken output.

Add `--stories` for the [phone label sweep](../tools/review_story_labels.cjs).
It exercises 53 compact Story diagrams at viewport widths of 320, 375, 390
and 430 CSS pixels. These include 32 dedicated phone drawings and
[21 lessons with their own narrow layouts](../tools/compact_story_cases.json).
It checks opening values, both ends of each slider, two
intermediate positions and the playback result with reduced motion. It also
checks the expanded chaos step and the three edge comparisons at 9× zoom.
At 320 and 390 pixels it opens every lesson in the library and fails if
any visible opening Story label measures under 10 px.

The check uses each SVG label's screen transform and font size. Compact
diagrams must keep visible labels at least 12 CSS pixels tall, with a 0.001 px
tolerance for fractional SVG dimensions. The sweep checks that a group of marks
does not fade its labels and that slider values clear the 7 px focus outline.
It flags label
boxes that exceed their SVG bounds by over half a pixel, pairs that overlap
by over a pixel in both dimensions and horizontal page overflow. Inspect the
diagrams too. A label can clear other text while obscuring a line or point.
Device fonts, touch accuracy and actual screen reader speech need separate
review.

Add `--lessons` for the [lesson alignment check](../tools/review_lesson_alignment.cjs).
The [expanded calculations check](../tools/review_lesson_details.cjs) first
opens both orders of composition in Workbench and verifies the displayed
steps, answers and units in six lessons. It also starts Ratio & scale and
Sphere on fresh pages and requests reduced motion during the first playback.
The controls must pause and the input must stay fixed.

The alignment check then runs on the same local build.
It opens every Story at 320 CSS pixels with reduced motion, including the
companion stories in the three sandboxes. For quantitative stories it compares
the final control, choices, visible conclusion and goal status with the authored
endpoint. For guided stories it selects all five examples in turn, visits the
first two stages and plays to the third. The stage highlight, case question,
givens, visible expression and explanation must all agree. This checks what
the app presents. A reviewer still needs to assess the mathematics and try
the lesson with a learner.

Run all three checks on one local package with
`npm run review:browser -- --lessons --stories --startup`.

Add `--startup` to include three predetermined fresh browser launches for each
of Explore, Ratio & Scale and Workbench:

```powershell
npm run review:browser -- --startup
```

For a full 108-launch series, set the browser and Playwright environment
variables described above, then run `python tools/qualify_startup.py` from
the project root. This starts and closes its own bounded preview. It runs
twelve independent nine-launch batches sequentially, including the functional
checks each time. One failure fails the series. The command prints the entry
digest, batch timings and a summary. Keep all the receipts and finish other
builds and tests before timing the browser.

All nine attempts are retained, including failed or slow attempts. The unchanged
1,500ms budget measures the second native animation-frame callback after the
app's ready mutation, including loopback delivery and parsing. Each launch
also requires the Explore starter, lesson control or Workbench graph at
readiness. The receipt records the document, last asset, ready mark, both
frames and compressed bytes. Phone and slow-network checks are separate.

Each new cold launch also reports `hostBusyPercent` across the machine from
before starting Chrome to collecting the frame result. This includes Chrome
and other activity. Missing or inconsistent counters give `null`. Load never
changes the budget or removes a trial. When comparing builds, run sequentially
on the same hardware and report any heavy concurrent load.

For each [36-launch series](PHASE_14_READINESS_MATRIX.md), run the command
four times in sequence against the same artifact. Record each trial,
including failures, and the preview process's one-time `prepareMs`
separately. Each trial opens a fresh browser against a running server.
The server can reuse compressed files. The browser starts with an empty
cache. Hosted compression, bandwidth and device speed require separate
checks.

Every invocation writes a separate timestamped JSON receipt under the ignored
`qa-browser-review/` directory and prints its path. It exits nonzero on a failed
check. Reports identify the app/web manifests, browser version, checks and errors;
they do not certify actual screen-reader speech, physical touch or Safari.

Pure CLI/origin/identity/startup-summary regressions run with `npm test`. Browser
execution remains an explicit optional step because the repository does not
install a browser automation package. The
[hands-on review guide](REVIEW_GUIDE.md) covers the separate human reviews.
