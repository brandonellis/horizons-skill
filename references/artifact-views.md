# One artifact, several useful views

Read before building or updating a roadmap or assessment artifact. The audience
chooses a question, not a skill name. Keep one canonical URL and shared model
for a project, scope and audience. Separate artifacts remain appropriate for
different permissions, client audiences or explicitly requested snapshots.
Tabs are not an access control: hidden content is still published content.

Read in order: navigation/ownership; shared model; visual direction; copy-ready
shell; bounded verification. The shell's code is for building, not source scanning.

First inherit the creation-time `artifactBrief` per `stakeholder-story.md`.
Changing modes never changes the audience. Progress is a visual delivery story
with a readiness lens, not a technical audit pasted into the first tab.
For a combined stakeholder roadmap, order navigation Roadmap, Where we stand,
History and land on Roadmap. The board/Gantt and dated visual grade strip lead; audit
detail remains behind explicit drill-downs. An established brief may override
that order, and a grade-only artifact need not fabricate a roadmap.

## Contents

- Canonical workspace lifecycle
- Navigation and ownership
- Shared model, not separate interpretations
- Chart-to-detail navigation
- Visual direction: make the decisions easy to see
- Keep it short: one line visible, the rest one click away
- Freshness and one current copy
- Architecture figures
- Skill-pipeline views
- C4 architecture views
- Copy-ready view shell
- One bounded verification round, when browser tools are available
- Learning and evaluation evidence

## Canonical workspace lifecycle

Apply this workflow on every create, update, refresh, grade, score, Gantt and
WSJF run. A new assessment is a new history record, not a new working artifact.

1. Resolve the project, scope and audience from the existing brief and saved
   artifact/workspace pointers. Read the current entry file, shared model and
   ledger before writing. Do not select a dated export just because it is newer.
   If multiple copies exist with no authoritative pointer, ask which to update;
   do not guess, create another sibling or merge their histories automatically.
2. Keep the canonical directory, entry path, URL and current-data filenames stable.
   Append only the new evidence and immutable assessment records within that
   workspace, using its existing history/archive layout. Update the current model
   and render all affected views from that model. Do not recopy unchanged evidence
   or the entire hub for each run. Preserve the initial baseline and old links.
3. Validate the updated model and artifact before replacing the current entry
   file. Re-read its revision first and stop to reconcile concurrent changes
   instead of overwriting them. A failed validation must leave the last valid
   current artifact available; keep failed output out of the current pointers.
4. Verify the canonical artifact in place by default. Only create a separate
   export when requested or when an approved audience, scope or permission
   boundary needs one. Label exports with their purpose and revision, link back
   only where permissions allow, and never change the canonical pointer to them.
5. If authorized publication actually requires a bundle, stage it in an
   owner-only temporary location, not a persistent dated sibling of the hub.
   After successful publication and read-back, clean up only temporary files
   created by this run. If publication fails, retain the staged output only when
   needed for retry, report its path, and keep the hub authoritative. No publishing
   access means a verified local update, not an automatic export.
6. Finish with the same canonical path/URL and separate local/hosted status.
   Check the preserved history and evidence links. Existing duplicate folders
   are not cleanup authorization: inventory them and obtain permission before
   archiving, consolidating or deleting any of them.

## Navigation and ownership

| View | Reader's question | Content owner |
|---|---|---|
| Where we stand | What is true now, how old is each reading, and what blocks the next grade? | `grade` or its `score` alias, plus the current delivery and environment readings |
| Roadmap | What are we doing, preparing and exploring? | NNL synthesis, with opt-in Timeline format |
| History | What was the baseline, and what did earlier runs say? | Baseline, dated superseded snapshots, original sources and decisions |

Earlier artifacts called these views Progress and Evidence. Keep their anchor
IDs (`#view-overview`, `#view-history`) when renaming the tabs.

Use `progress-layout.md` for the combined artifact composition and reusable
assets. Code quality, staging operations and production operations are separate
assessment scopes within Progress, not additional primary tabs. NNL and the
explicitly requested Timeline are formats within Roadmap. Collapse complete
historical reports within Evidence; do not make them the current operating view.

Only include views with actual content. A grade-only artifact does not fabricate
a roadmap (and declares no `roadmapViews`), but say so in the handoff so a reader
expecting a board knows why there is none; a roadmap-only artifact does not imply it has been audited. One view
needs headings, not a ceremonial tab bar. No empty disabled tabs as upsells.
WSJF is a ranking overlay inside roadmap/timeline views, not a second maturity
scorecard. Show `Generated by grade / assessment ID / verified date` as provenance
near the content; a skill filter is optional metadata, not primary navigation.

Read the remote page before editing. Preserve unrelated views, title, favicon,
user decisions and the design contract. Each mode owns only its slice of data.
`refresh` reassesses relevant grading criteria on assessed artifacts, following
`refresh-reassessment.md`; `grade` does not move horizons or invent dates;
`gantt` does not rescore priorities. `grade`/`score` does reconcile roadmap
completion in the same revision, per `roadmap-reconciliation.md`; ownership of
assessment data is not permission to leave completed work looking unfinished.
Planning changes still need their own decisions. Keep planning, completion and
assessment verification dates separate. Never restamp unchecked views as freshly
verified. Old single-page artifacts can adopt the
shell without renaming existing anchor IDs or discarding their content.

## Shared model, not separate interpretations

For phones, the matrix renderer also emits a stacked, horizon-first overview
from the same placements. CSS exposes only one board at a time; both use the
same canonical item IDs, filter/search hooks and explanation links. Count unique
items, not rendered links. Preserve desktop matrix and print output, and avoid
CSS reordering that makes keyboard order disagree with the visual reading order.

Every Roadmap view carries a streams-by-horizons matrix as the NNL overview.
Detail cards, status paragraphs and lane lists are its drill-down, not a
substitute for its row/column structure. Preserve an established matrix and
mark its table `data-roadmap-matrix`; otherwise render one with
`scripts/render-roadmap-matrix.mjs` and `assets/roadmap-structure.css`. List
`now-next-later` (and `timeline` when a Gantt was requested) in the manifest's
`roadmapViews`; `verify-artifact.mjs` refuses a declared view that is absent;
its pills and theme key use the shared filter/deep-link hooks. Repeated placements
keep one canonical item ID. Keep a source-backed dependency/critical-path diagram
alongside it when the original artifact contains one. Preserve actual edges and
gates; lack of scheduling inputs means a strategic dependency map, not a newly
computed critical path. Do not drop either visual during grading or regeneration.

Preserve a clear Gantt as a time-scaled chart, not a list of status paragraphs.
`scripts/render-roadmap-timeline.mjs` with `assets/roadmap-structure.css` supplies
theme lanes down the left and one continuous quarter/month axis across the top.
Each colored bar contains its initiative title and concise current progress,
not a repeated quarter label with the useful content stranded in a second column.
Theme-lane headings are clickable filters. Non-overlapping windows can share a
track; overlapping work stacks inside the same lane. Pass original starts and
durations unchanged: packing is layout, not rescheduling. Source-stated and
scenario borders retain their distinct meanings, never completion percentages.

The renderer accepts the existing `groups[].items` planning input and an optional
ordered `themes` list. It groups by each item's primary `themeId`. Keep all
`throughlineIds` for cross-filtering; a multi-theme initiative appears once and
names its additional themes within the bar. Empty lanes/tracks collapse under
filters without changing unique counts. Show unknown progress explicitly and
keep full titles readable rather than clipping them to make narrow bars look tidy.
Long ticket explanations stay in the canonical details, with return navigation.

Where reconciliation finds an item whose cited work closed, reopened, or whose
stated gate cleared while its horizon stayed put, that is a prompt to the driver
naming the item and the tickets, not a row in the drift table. See
`unresolved-choices.md`. The horizon still does not move
without an answer.

A user-approved horizon change overrides the old planning snapshot in every
roadmap representation. Persist that decision outside the historical evidence
so regeneration cannot move the item back. Priority is not a promised date:
without replacement dates, use `windowType: "unscheduled"`, null start/duration
and an explicit priority/dates-not-set label on the theme lane's undated shelf.
This shelf has no calendar grid or positioned date bar. Keep the old window
in history, not as the current item's schedule. Grades and completion are unchanged.

Maintain one publish-safe model per artifact revision. It may be a local JSON
file used to generate static HTML; dynamic rendering is not required. Minimum:

```text
schemaVersion, projectId, artifactRevision, canonicalUrl
artifactBrief: audience, purpose, desiredDecision, disclosureBoundary,
               horizon, requestedViews[], visualDirection, confirmationRefs[]
viewProvenance[]: viewId, generatedBy, verifiedAt, sourceRevision
items[]: id, title, outcome, streamId, throughlineIds[], horizon
         status, owner, sourceRefs[], linkedIssueIds[], findingIds[], nextProof
         originalWindow, currentWindow, dateProvenance, confirmedWsjf
sources[]: id, authority, observedAt, safeReference
assessmentLedgerRef, originalBaselineId, currentAssessmentId
decisions[], risks[], sourceConflicts[]
deliveryObservations[]: observedAt, completionWindow, issueIds[], exclusions[]
roadmapCompletionObservations[]: id, itemId, observedAt, previousObservationRef,
  issueStates[], outcomeRefs[], reportedCompletion, verificationScope,
  completedWork, remainingWork, gradeCriterionIds[], gradeImpactReason, gaps[]
baselineCohorts[]: id, sourceRef, originalIds[], subsetLabel, trackerStates[]
```

Stable IDs join representations. A renamed theme keeps its ID. Every rendered
representation carries `data-roadmap-item="<id>"`; only the canonical detail has
the anchor `id`. Do not duplicate DOM IDs to make links seem to work. Card,
timeline row and scorecard finding links all lead to that same detail.

Derive counts from unique model IDs, not rendered pills. A multi-throughline
item still counts once. Roadmap filters live INSIDE the Roadmap primary panel,
above its NNL/Gantt subviews. They retain their state when returning to Roadmap,
but are not shown on Progress or Evidence and never filter those panels.
Throughline is the default filter; add owner, horizon
or status only when the source data makes them useful. Unknown is an explicit
option, not an invented owner. Do not ship unimplemented filter controls.

Put the theme controls immediately against the active chart. Headings, search,
format selectors and summary copy go above the filters; explanations and legends
go below the chart. No intervening section, card, heading or second theme key.
If using a shared filter bar, omit the matrix renderer's own heading/key via
`{ showHeading: false, showThemeKey: false }`. Where we stand and History have neither
roadmap theme controls nor roadmap filter effects.

Keep the visual theme key interactive. Use `scripts/render-theme-filters.mjs`
with `assets/theme-filters.css` and `assets/progress-shell.js`: the colored theme
buttons, inline item tags and Gantt tags share `data-roadmap-theme-choice` and
one selection. Clicking the active theme clears it; another theme replaces it.
Search intersects that selection. Counts use unique item IDs, never duplicate
representations. A legacy dropdown may coexist, but cannot replace an existing
clickable theme key with an inert color legend. Share controls across roadmap
formats only, inside the Roadmap primary panel. Preserve no-JavaScript labels.

For maintainer regression checks or optional artifact QA with an existing
browser-testing session, call `checkThemeFilters(page)` from
`scripts/check-theme-filters.mjs`. It exercises the actual colored controls and
item tags in both directions, switches NNL/Gantt and primary views, tests keyboard
activation and clearing, and checks that the ledger never changes. A test that
only selects a dropdown does not cover this interaction. The helper accepts an
existing page; it neither installs nor provides a browser. Do not require it of
skill users without that capability.

Show `Showing n of N items` for a filtered selection; empty results include a
clear action. The initial finding denominator and the overall operational grade
are **unfiltered scope facts**. Filtering to the best component must not turn the
project into an A+. A filtered grade is labelled `Selected components`, never
`Overall`. History is immutable and is not hidden by current-item filters.

## Chart-to-detail navigation

### Completed work remains accessible

Use a checked badge naming the completed scope and a muted neutral treatment
for completed work in desktop/mobile boards and the Gantt,
not literal disabled controls. Keep real links, normal keyboard access, focus,
theme memberships, search and return navigation. Use readable neutral tokens,
not reduced opacity, removed hrefs, `aria-disabled` or pointer-event blocking.

Both renderers accept an optional `completion` object with `state`, `label`,
`scope` and `evidenceHref` pointing to the canonical evidence detail. State is
`complete` only when the entire scoped initiative is evidenced complete. Use
`milestone-complete` for a delivered part with outstanding work, and include a
visible `remainingLabel`, such as `Follow-ups open`. Make `label` self-contained,
for example `Core migration done`, and keep open work on a separate line. Do not
repeat the completed scope in another status line or strike through the title;
the completion badge carries the state without suggesting cancellation. Use the
same scoped status in the canonical detail header.
Gray alone is not a status. The milestone badge must never claim the whole
initiative is finished. Keep titles readable and evidence links functional;
suppress the active theme hover outline while preserving keyboard focus.

`scripts/render-completion.mjs` supplies the shared validated presentation and
`assets/roadmap-structure.css` its light/dark neutral tokens. Canonical details
may use the same attributes. Do not infer completion from ticket counts, titles,
an empty ticket set or a word such as `migrated`. Completion styling changes
neither schedule geometry nor grades. Explain the muted state in the chart key
or caption, never between the theme filters and the chart.

### Return behavior

The canonical initiative disclosures belong below both format panels, inside
Roadmap, not inside NNL alone. Mark each with `data-roadmap-detail` and keep its
existing anchor ID and filter identity. Insert `renderRoadmapReturn()` from
`scripts/render-progress.mjs` after its summary. The native `#roadmap-nnl` link is
the fallback for shared detail URLs and readers without JavaScript.

`assets/progress-shell.js` remembers the originating chart or primary view,
format, theme/search selection, window and chart scroll positions, and clicked
link. The return control says **Back to Gantt**, **Back to Now / Next / Later**,
or the originating view. Optional `data-roadmap-origin-label="Critical path"`
names a diagram origin; `data-roadmap-scroll` includes a custom scroll region.
Opening a detail focuses its summary; returning restores the origin and focus.
Browser Back/Forward use the same state. Origin details live only in page memory,
not storage or a shared URL. A reload or shared link falls back to the roadmap.
Preserve modified-click/new-tab behavior, SVG diagram links, static/no-JS access
and existing deep links. Never put this control between theme filters and chart.

Maintainers with an existing browser can call `checkRoadmapNavigation(page)`
from `scripts/check-roadmap-navigation.mjs`. It is optional artifact QA, not a
browser install or test-framework requirement for people running the skill.

## Visual direction: make the decisions easy to see

Keep the incumbent palette/type world. The improvement is composition and
information quality, not a new theme on each run. Above the fold, put the project
title, one sentence describing the next meaningful outcome, freshness and one
decision or blocker if one exists. Use one compact evidence-backed status strip,
not an array of decorative KPI cards. The tab rail sits directly below it.

The roadmap has a clear three-horizon rhythm. The timeline has one aligned time
axis. The scorecard has a fixed **Initial / Current / Target A+** comparison and
a short ordered list of the remaining proof. Keep dates and denominator labels
adjacent to values. Charts annotate actual code/activation changes and show gaps
for unknown or incomparable observations; never smooth them into progress.

Use whitespace, type weight and meaningful grouping before adding borders.
Avoid nested cards, tiny all-caps paragraphs, decorative gauges and a rainbow of
status colors. Throughline color applies only to roadmap/timeline items. Grade
color applies only to grade chips, with a local legend and printed letters.
Risk/provenance use text and form. Color meanings never silently switch on the
same element when a reader changes tabs.

On mobile, stack NNL horizons in reading order and preserve their labels. Tables
may scroll inside a labelled region; the body must not. Keep controls comfortably
tappable, focus visible, long titles wrap-safe, and essential evidence available
without hover. The print view exposes all panels and all filtered/collapsed
content with section headings. A static/no-JavaScript reader sees the same full
document in source order.

## Keep it short: one line visible, the rest one click away

Each refresh adds dated material, and a page that shows all of it stops being
read. When a dated reading replaces an earlier one, show the new reading as one
sentence (letter, the point, what is missing) with the full text in a closed
`<details>`, and fold the previous reading under it. Evidence records start
closed. Long reference tables (item definitions, cohorts, baselines) sit behind a
one-line summary. Nothing is deleted: dated history moves, it is never rewritten.
Measure visible words per view after a refresh; if a view grew, fold before
publishing.

## Freshness and one current copy

Every dated block declares what it observes and when, and the page says how old
it is. Use `scripts/freshness.mjs` with `assets/freshness.css`:

- Give each dated block `freshnessAttributes({ id, kind, observedOn, label,
  family })`: `data-kind` from the closed set (`probe` 3 days, `delivery` 7,
  `grade` 30, `architecture` 30, `learning` 30), `data-observed-on` set to the
  date it was actually observed (never the build date), and its maximum age.
  A project overrides an age in the manifest's `freshness.maxAgeDays` and records
  the same value in its direction contract.
- Put `renderFreshnessBadge(block)` inside the block. It prints the observed date;
  `freshnessScript` replaces it with the age at view time ("Observed 14 days
  ago") and shows **Stale** past the maximum. Put `renderFreshnessStrip()` at the
  top of the page: it lists every stale block with a link that opens it.
- **Where we stand** holds the current copy of each section family: grades,
  delivery, environments, lenses, next proof. Each grade tile carries its own
  expandable evidence beside the letter: why, proof, next required proof and
  dates. Show one delivery block and one environments block.
- **History** holds the baseline, dated superseded snapshots and original
  sources. When a newer reading replaces a block, move the older copy to History
  with `supersededOn`; never leave it beside the current one or folded under it.
  Delete an exact duplicate of a current block rather than archiving it.
- `verify-artifact.mjs` fails a page with a dated block that lacks a kind, a
  date, its maximum age or a visible age, and fails two current copies of the
  same `data-section-family`. A block that is not current-dated content (a
  roadmap card, a pipeline view) carries no freshness attributes. A C4 view is
  dated content: `renderC4` gives it the `architecture` kind and its badge.

## Architecture figures

When the artifact explains how the system is built, hand-draw it as inline SVG on
the host's tokens (see the diagramming guidance). Three rules from real reviews:

- One column for who uses the system and how they get in. A "users" column next
  to a "ways in" column repeats every box.
- Shared layers are one box. If several surfaces call the same tools or commands,
  draw them all into one box; drawing a separate box per surface implies separate
  implementations. Runtime detail (where a copy runs) goes in the caption.
- Draw gaps honestly: a surface that does not use the shared layer gets a stopped
  line with a cross and its ticket, never an arrow into the box.

Motion is allowed only to show order or flow, labelled as illustration, paused
offscreen and off under reduced motion.

## Skill-pipeline views

A skill-pipeline flow (`references/skill-pipeline.md`) is its own view: one tab
per pipeline, named after it, beside the existing views. Render it with
`renderSkillFlowView` from `scripts/render-skill-flow.mjs` and declare each view
id in the manifest's `pipelineViews`; `verify-artifact.mjs` fails a declared
view with no tab or panel, and a pipeline view the manifest does not declare.
Add one only when the user named the mode or the artifact already carries it.

## C4 architecture views

A C4 view (`references/c4-diagrams.md`) is its own view: one tab beside the
existing ones, with System context, Containers, Components and, where it earns
its place, Deployment as levels inside it. Render it with `renderC4View` from
`scripts/render-c4.mjs` and `assets/c4.css`, and declare its id in the
manifest's `architectureViews`; `verify-artifact.mjs` fails a declared view with
no tab, panel, level or saved model, a view whose shown date differs from its
model's, and a C4 view the manifest does not declare. The view is a dated
`architecture` block, so it carries a freshness badge and joins the stale strip
after 30 days. Add one only when the user named the mode or the artifact already
carries it. On refresh, update the saved model; do not redraw it.

A hand-drawn figure under "Architecture figures" explains one point inside
another view. A C4 view is the standing map of the system. Use the C4 view when
the reader needs to find a part; use a figure when they need to see one idea.

## Copy-ready view shell

Use the following once per artifact. Substitute the available views; the two
panels here illustrate the contract, not required placeholder content. Include
the CSS/JS inline in the final self-contained artifact, **before** the chosen
interaction script. Use `assets/progress-shell.js` for the progress-first shell
or `interaction-layer.md` for a legacy roadmap, never both. Leave every panel
visible in source markup.

```html
<!-- The shell CSS names families the browser does not ship. Load them, or the
     page renders in the system UI font. See references/visual-identity.md, and
     swap in the project's own families where it has them. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap">

<nav class="view-tabs" aria-label="Roadmap views">
  <a id="tab-overview" href="#view-overview">Progress</a>
  <a id="tab-roadmap" href="#view-roadmap">Roadmap</a>
</nav>
<section id="view-overview" data-view="overview" aria-labelledby="tab-overview">
  <h2>Progress</h2>
</section>
<section id="view-roadmap" data-view="roadmap" aria-labelledby="tab-roadmap">
  <h2>Roadmap</h2>
</section>
```

```css
.view-tabs {
  display: flex; gap: .25rem; max-width: 100%; overflow-x: auto;
  padding: .375rem 0; border-bottom: 1px solid var(--rule);
  scrollbar-color: var(--ink-3) var(--panel);
}
.view-tabs a {
  display: inline-flex; align-items: center; flex: 0 0 auto;
  min-height: 44px; padding: .5rem .875rem;
  color: var(--ink); text-decoration: none; border-bottom: 2px solid transparent;
}
.view-tabs a[aria-selected="true"] {
  border-bottom-color: currentColor; font-weight: 700;
}
.view-tabs a:hover { background: var(--panel); }
.view-tabs a:focus-visible, [data-view]:focus-visible {
  outline: 2px solid var(--accent); outline-offset: -2px;
}
[data-view] { min-width: 0; scroll-margin-top: 1rem; }
@media screen { [data-view][hidden] { display: none !important; } }
@media print {
  .view-tabs { display: none !important; }
  [data-view][hidden] { display: block !important; }
  [data-view] { break-before: page; }
  [data-view]:first-of-type { break-before: auto; }
}
```

```js
(function () {
  "use strict";
  var navigation = document.querySelector(".view-tabs");
  if (!navigation) return;
  var tabs = Array.from(navigation.querySelectorAll('a[href^="#"]'));
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute("href").slice(1));
  });
  if (tabs.length < 2 || panels.some(function (panel) {
    return !panel || !panel.hasAttribute("data-view");
  }) || new Set(panels).size !== panels.length) return;

  function activate(index) {
    tabs.forEach(function (tab, position) {
      var selected = position === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    document.dispatchEvent(new Event("roadmap:viewchange"));
  }

  function reveal(element) {
    if (!element) return;
    var panel = element.closest("[data-view]");
    var index = panels.indexOf(panel);
    if (index >= 0) activate(index);
  }

  function hashTarget() {
    try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch (error) { return null; }
  }

  navigation.setAttribute("role", "tablist");
  tabs.forEach(function (tab, index) {
    if (!tab.id) tab.id = "roadmap-tab-" + index;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activate(index);
      try { history.pushState(null, "", tab.getAttribute("href")); }
      catch (error) { location.hash = tab.getAttribute("href"); }
    });
    tab.addEventListener("keydown", function (event) {
      var destination = index;
      if (event.key === "ArrowRight") destination = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") destination = (index + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") destination = 0;
      else if (event.key === "End") destination = tabs.length - 1;
      else if (event.key === " ") {
        event.preventDefault();
        tab.click();
        return;
      } else return;
      event.preventDefault();
      tabs[destination].focus();
      tabs[destination].scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  });

  window.roadmapViews = { reveal: reveal };
  activate(0);
  reveal(hashTarget());
  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    try { reveal(document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)))); }
    catch (error) {}
  });
  window.addEventListener("hashchange", function () {
    var target = hashTarget();
    if (target) {
      reveal(target);
      requestAnimationFrame(function () { target.scrollIntoView({ block: "start" }); });
    } else if (!location.hash) activate(0);
  });
})();
```

Tabs use manual activation: arrows/Home/End move focus, Enter/Space selects.
Tab moves into the active panel. This follows the W3C WAI-ARIA APG Tabs Pattern;
verify roles, selected state and keyboard behavior, not just appearance.
The original anchors remain the no-JS fallback. Fragment links open their owning
panel; the interaction layer then reveals filtered or collapsed detail content.

## One bounded verification round, when browser tools are available

Use the same built artifact for all available checks. Do not install a browser
or testing framework to satisfy this list. Without browser access, check the
source/model consistency and name the interaction and visual checks not run.
When inspecting in a browser, assert more than "the script ran":

- Tab order, arrows, Home/End, Enter/Space, selected state, cross-view detail
  links, initial deep links, Back/Forward and malformed hashes.
- A throughline filter survives a tab switch and affects timeline rows too.
  Clear restores all items. Repeated representations do not inflate counts.
  Overall grades and the original denominator never change with the filter.
- If collapse preferences are persisted, they survive reload, including
  explicitly expanded defaults. Denied storage still works. A link reveals
  both the panel and its detail.
- JavaScript disabled and print both expose complete readable content. Print
  does not preserve a hidden subset. No duplicate IDs, runtime exceptions,
  body-level horizontal overflow, inaccessible labels or contrast loss.
- Inspect desktop light, desktop dark and narrow mobile once, including the
  longest item title, unscheduled timeline, empty filter and unknown grade.

One consolidated cosmetic fix batch, then one confirming inspection. Failed
mandatory checks still block replacement/publication under `execution-contract.md`.
If artifact
tools or a browser are unavailable, return the local file and name exactly
which checks/publishing steps could not run; never claim a hosted result.

## Learning and evaluation evidence

When these systems are in scope, use `learning-system.md` for the shared model,
2D map, optional WebGL exploration, evaluation matrix and accessible evidence
trace. Link them to the roadmap through stable IDs. All projections use the same
dated observations, with historical assessments retained and runtime scope clear.
