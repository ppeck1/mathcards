# Hands-on review guide

Use this with the [release readiness matrix](RELEASE_READINESS_MATRIX.md).
These are review instructions, not completed review results. Automated browser
checks do not replace physical-device use, spoken output or independent review.

## Prepare a review session

Record the candidate's version and manifest hashes, browser/OS/device, assistive
technology and date. Review the candidate rather than the unchanged live site.
Use a separate browser profile and invented observations, such as
`Review note — radius 2`; keep existing personal notes and backups separate.

For a served desktop review, run `python tools/preview.py --web` from the
repository root and open its printed URL. For an offline review, open
`START_HERE.html`. See [deployment](DEPLOYMENT.md) for the two formats.

The current preview binds to `127.0.0.1`; a phone cannot reach the PC through
that address. Use the offline file if the device's browser executes local HTML.
Otherwise phone review remains blocked until a device-accessible candidate
preview is arranged. Do not substitute the older live build or assume that a
phone's file preview executes the application.

## Physical phone and Safari

Use [the current candidate matrix](PHASE_18_READINESS_MATRIX.md) to identify
the exact build. If a device can run only the archived standalone file, mark
network startup and failed-download recovery as untested on that device.

See the [browser review](BROWSER_REVIEW.md) for tested settings.
Use a separate tab or profile for the checks below. Leave any
existing tab with an unfinished comparison open and avoid reloading it.

Use a real touch device in portrait and landscape. Include Safari on a supported
Apple device; a Windows WebKit test is separate engine evidence. Record actual
page-load conditions rather than applying the desktop loopback timing to a
phone. Repeat the main tasks with the device's larger-text setting.

| Task | Expected behavior |
|---|---|
| In Explore, select **Choose a learning path**, start **Ratio & scale**, use Next, then Back twice | The intended lessons open and Back returns to the open path list. Check for a lost filter or unexpected jump. |
| Ratio & scale: move the portion control from 4 to 6, then scroll through the story | The result moves from 300g to 450g. Story, formula and highlighted shape agree; ordinary page scrolling works beside the control |
| Sphere measurement: drag its radius and rotate the view | The shape changes continuously; paused numbers are legible. Rotation changes the view, not the mathematical values |
| Triangle area and shear: keep the base at 4m and height at 2m, then choose **Slide the upper anchor** | The sideways shift and perimeter change while the displayed area remains 4m² throughout. The base and perpendicular height stay fixed |
| Workbench: inspect A/B, change one x, then enable and disable **Use the same x** | Both modules share one canvas. Independent settings survive switching; sharing affects x, and disabling it restores each prior independent x |
| On B, type 5, share x, type 2, tap **Pin comparison** once and rotate the device | The first tap pins B. Closing the keyboard and rotating retain B, the pin and the shared value of 2. |
| Open Function composition, choose **Card options → Compare**, then **Resume a comparison** | The earlier pair opens on B with its pin. Turning off sharing restores A = 3 and B = 5. |
| Keep a Ratio observation in landscape with larger text and the software keyboard open | The focused field and typed line stay visible. Scroll to the remaining controls, connect Stereo Vision, save, then open that link from Notebook. Its heading should be in view. |
| Index: open **All symbols & notation**, browse a group, select δ, then return | Group/pager controls are usable by touch; the selected symbol opens its definition and any linked lessons. No clipped essential labels or sideways page overflow |
| Open a broken definition link, then search for `delta` or choose an available entry | The link is explicitly unavailable rather than showing an unrelated definition. Recovery preserves the usable search/list behavior |
| Search for `entropy`, then keep and reopen an invented experiment from Notebook | Results fit the screen. The reopened experiment retains its values and viewing state; a save error is visible rather than silently losing the note |

### Check the expanded calculations

Open **Inspect the numbers & tables** for each view below. Check the
formula, the intermediate result, the units and the graph together.

| Case | Expected detail |
|---|---|
| Workbench A at x = 3 | g(3) = 7 and f(g(3)) = 49 |
| Workbench B at x = 3 | f(3) = 9 and g(f(3)) = 19 |
| Real logarithm at base 2 and argument 8 | Exponent 3, with 2³ = 8 as the inverse check |
| Derivative at a point, cubic at 2 with h = 0.1 | Secant 12.61 and analytic derivative 12 |
| Ratio, Linear models and Exponential change | Per portion, added water and image height respectively |

On a fresh launch with reduced motion initially off, start **Play whole
story**. Switch on reduced motion while the input is changing. Check that
the value settles and stays fixed, that the button reflects the pause, and
that disabling reduced motion leaves playback paused until requested.
Repeat from a fresh page for Ratio and Sphere. Check the Workbench separately.

### First screens and saving

- Visit an empty Notebook and return to Explore. Check the six navigation
  links, the recipe slider and the first-lesson button at the narrowest width.
  Open Search, type a word, then press Escape to dismiss suggestions and
  Escape again to return to the Search button.
- On a phone, select a definition halfway down a filtered list. Choose
  Results and check the search, scroll position and keyboard focus.
- In a fresh Workbench, choose B, share x, hide the overlay and type a name.
  Choose Save pair. Check that the name is still there and the field has
  focus. Save, then open Save B to Notebook. Cancel a category change and
  confirm the next note starts as an Observation.
- With large text in landscape, expand the Workbench. On a hardware
  keyboard, press Shift+Tab from Geometry. The final disclosure should
  come into view with its focus ring. Press Tab to see Geometry again,
  then Escape. Verify the Focus button is on screen with keyboard focus.
- Reopen the pair in a separate test session on the same origin. Confirm
  both saved x values and independent controls. Check that the note
  opens only the captured module.

Also check browser Back/Forward, pinch/text zoom, an open select menu, the
on-screen keyboard over the save dialog, and reduced-motion mode. Enable reduced
motion during playback: motion should pause without losing the current values.
Log target misses, accidental drags, unreadable labels and motion discomfort
individually.

With enlarged text, tab to a Story's Play action and confirm it remains visible
inside the scene panel, including its focus outline. After a workspace save,
tab or click to Import: the passive notice should disappear and the control
should remain usable. Reveal curated Connections with the keyboard; focus
should move into the revealed section rather than return to the page header.

Drag a scene handle, interrupt or release the drag outside the scene, then return
without pressing. Hovering must not change the expression. On a physical device,
also observe app/tab switching during playback; headless window switching did
not establish actual operating-system visibility behavior in this review.

## Screen-reader speech

Use NVDA with a Windows browser and VoiceOver with Safari when available.
Record both browser and screen-reader versions. Listen to the application;
an accessibility-tree inspection alone does not complete this review.

| Task | Listen and check for |
|---|---|
| Enter a page, use **Skip to content**, then navigate headings and landmarks | A meaningful page title/heading, useful reading order, and one clear main content area |
| Operate the Ratio slider and a numeric Playground input using the keyboard | Quantity name, current value and relevant unit remain understandable. Moving values do not create an unusable stream of announcements |
| Follow the story steps and read the displayed formula | The selected step and calculation are understandable without color. Symbols, fractions and mathematical grouping retain their meaning in spoken output |
| Open the Playground, change view, enter **Focus**, then exit with Escape | Controls announce their names and selected state. Focus stays inside the expanded view and returns to its opener on exit |
| Try a prediction, run its example, read feedback, reveal another case, then **Return to my settings** | Selection and feedback are discoverable; the explanation refers to the actual answer. Restoring settings is announced without losing keyboard focus |
| Index: use result arrows/Home/End, symbol-group pages, a definition and its card links | Off-page entries remain reachable, selection/focus are understandable, and collapsed content is absent from the reading order |
| Save an invented note, cancel another, reopen it, delete it and undo | The dialog has a useful name and error/status feedback. Cancel returns safely; reopening and Undo retain the intended record |
| Workbench: switch module, toggle graph overlay/shared x, save and restore | The active module and connection state are distinguishable. Restoration leaves the experiment paused and preserves its settings |
| Choose **Resume a comparison** and return to the pinned B above | Listen for the selected module and shared input explanation. Arrow once on the graph handle and check the spoken value against the number input. |

Record confusing or repeated speech verbatim where practical. Include whether
the issue occurs in normal reading, form interaction or animation. Do not mark
all assistive technology supported after testing one combination.

## Independent learner review

Start a new tab at `#explore` with someone who did not help build the lessons.
Ask “Where would you start if you wanted to try one idea?” Let them decide
before mentioning the recipe, a path or search. Record their first choice,
time to open a lesson, wrong turns and any help needed. Keep the first trial
separate from the guided follow-up.

If they try the recipe, ask what each bowl represents and how much flour
two extra guests need. Check whether they can distinguish the extra 150 g
from the total 450 g. If they choose another lesson, use its own question.
After the first trial, ask them to find a different starting point without
knowing its mathematical name. Record which route they use.

Continue observing without coaching.

1. Find the first lesson and explain the story's question in their own words.
2. Predict what changing one variable will do. Ask them to point to the formula
   and the part of the picture they expect to change.
3. Change the variable, pause, and explain what actually changed and what stayed
   fixed. Note any reliance on color, animation or an unexplained symbol.
4. Look up one unfamiliar term in the Index and return to the lesson.
5. Try a different case, save an observation and reopen it. Ask what they would
   explore next before showing the suggested next lesson.

Record completion, hesitation, misunderstood terms and mistaken inferences,
including cases where the interface looks clear but the learner draws the wrong
conclusion. One successful session is usability evidence; it does not establish
learning outcomes across the library.

## Independent mathematical review

Use a reviewer other than the authoring team. Review each assigned card's
assumptions, domain, formula, worked examples, units, narration, notation links
and visual encodings together. Keep a per-card coverage ledger; a sample of a
learning path does not qualify all 367 teaching drafts.

Useful starting checks:

| Card | Checkable case or boundary |
|---|---|
| Ratio & scale | At a constant 75g per portion, 4 portions use 300g and 6 use 450g. The same physical scale should support comparing both batches |
| Function composition | For f(x)=x², g(x)=2x+1 and x=3, f(g(x))=49 and g(f(x))=19. Intermediate steps and both graphs must reflect the selected order |
| Real logarithm | Base 2 and argument 8 give 3. Base 1 must not produce a unique real logarithm or leave a stale valid graph |
| Derivative at a point | For absolute value at zero, positive/negative finite steps have slopes +1/−1. A secant is not an analytic tangent; h=0 leaves the finite quotient undefined |
| Sphere measurement | Doubling radius multiplies surface area by 4 and volume by 8. Camera changes should not alter either quantity |
| Triangle area and shear | With base 4m and perpendicular height 2m, moving the upper anchor sideways preserves area 4m². Changing boundary length must not be described or drawn as a change in area |
| Probability and information path | Check total probability, conditioning denominators, expectation versus a typical outcome, and the base/unit of entropy. Include zero-probability boundaries and distinguish information entropy from thermodynamic entropy |

For each failure, specify the exact inputs and whether the problem is the model,
example, story, notation or drawing. Check another legal input after an invalid
one to detect stale answers. Review numerical approximation claims separately
from exact identities. Record source/page or independent calculation used for
the decision; a matching automated fixture alone is not independent evidence.

## Record a finding

```text
Candidate version / manifest hash:
Reviewer / date:
Device, OS, browser; screen reader if used:
Delivery: served web / standalone file
Route / card / selected view:
Starting values and saved state:
Steps, including keyboard keys or touch gesture:
Expected behavior and reason:
Observed behavior / spoken output:
Repeatability; screenshot or short recording if helpful:
Impact: blocked task / wrong mathematical inference / difficult use / cosmetic
Review scope: cards or tasks actually checked; items still unreviewed
```

Report results as **passed**, **failed** or **not checked** for that specific
environment. Keep the original failure record when a fix is retested, and link
the new candidate's result. Publication remains a separate authorized step.
