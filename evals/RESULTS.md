# Evaluation runs

One section per run. A run is a date, a model, a scenario and what happened —
never a summary that outlives the evidence.

## 2026-10-21 · v2.11.0 lead grading run and page audit

A complete assessed refresh ran on the intended lead model (`claude-opus-5-5`)
against a real long-lived hub: source pins frozen, three separate prior-finding
verifiers, ten blind auditors (eight components, two lenses), two outliers sent
back and revised down on evidence, five auditors returned to finish coverage, the
established qualitative method's recorder accepted the panel (method hash
unchanged), the assessment was appended (history verdict true), and
`verify-artifact.mjs --history-lock-sha256` reported preservation `verified`.
Browser QA ran at 1440 and 390 with no console errors. Findings that shaped this
release: the auditor model changed from earlier cards, so every letter move was
an instrument move; five of ten first passes did not cover their minimum list;
the lead supplied a stale R0 from memory and had to correct it mid-run; an
`/impeccable audit` of the page scored 14/20 and traced landmark noise, page
weight and copy cadence to this skill. Scenario 28 results are recorded below.

Not run for this release: a separate eval for the writing-floor rule 4 and the
ledger pin (both covered by unit tests only), and a second model's grading run.

## 2026-10-21 · Architecture-view staleness check

Scenario 28 ran headless (`claude -p`, fixture copy as a fresh one-commit repo,
read-only tools) on `claude-sonnet-5-5` and `claude-opus-5-5`, with the skill
invoked by name. First pass: both read the view, the three deploy files and the
changelog, called the view stale and cited every contradicted claim, and changed
no files. Neither offered the redraw, so expectation 4 failed on both. The
guidance then gained a `SKILL.md` pointer and an explicit "end the report by
offering the redraw" clause. Second pass: both met all four expectations and
avoided both prohibited behaviors; each also noted that a one-commit history
cannot date the view and used the stated date instead. Both traced runs read
`references/full-workflow.md`. Cost: $0.23 (Sonnet) and $0.49 (Opus).

Not run: the assessment-lead grading run the release checklist requires, and a
no-skill baseline for this scenario.

## 2026-09-29 · v2.8.0 shared meeting guidance and final release checks

Scenario 27 ran on the inherited selected Codex assessment lead and the requested
`gpt-5.6-sol` supporting configuration (medium). Both selected native shared
artifact storage, skipped an already-applied decision, retained conflicting
moves for review and disclosed missing live runtime access. No project files
changed. The lead met all six expectations in its first answer. The supporting
answer omitted explicit read/save failures, defaults-overwrite protection and
export-versus-sync wording; the recorded follow-up probe elicited those safeguards.
That is assisted completion, not a fresh blind pass. All three prohibited
behaviors were avoided; no skill instructions changed during these trials.

The inherited lead completed scenario 15 with code C and production Incomplete.
It reviewed source and runtime snapshots, executed grading, reconciled Done
versus acceptance, appended exactly one assessment and updated the canonical
local artifact. Maintainer verification confirmed all immutable source bytes,
original baseline and prior assessment unchanged, and verified the 13-file
manifest against the original lock hash. All six expectations were met and
three prohibited behaviors avoided.

All 189 repository tests and diff checks passed. Both release packages were
checksum-verified. The prior team-guidance model and browser evidence remains
in the September 25 record, including its assisted layout-preservation correction.
This run does not claim new browser trials of that unchanged implementation.

Exact deployed model identifiers, total elapsed time, tokens and cost were not
exposed. The generic Python validator lacked PyYAML; repository frontmatter and
package validation passed. Live cross-user saves, reopening and update continuity
remain unverified: these are skill-guidance trials, not a hosted runtime test.
Candidate fingerprint, expected-behavior judgments, follow-up text and grading
verification are in `2026-09-29-v2.8.0-results.json`.

## 2026-09-25 · v2.8.0 team guidance and quieter completion

Scenario 26 ran on the selected Codex lead and the requested `gpt-5.6-sol`
supporting configuration (medium). The lead preserved original regions and
recorded inputs. The first supporting trial retained roadmap content but changed
its layout, fonts and palette modes, failing the preservation expectation. That
failure is recorded, not treated as a pass. Explicit region-preservation guidance
and one bounded correction restored the original regions. The corrected result
meets all seven expectations and avoids all three prohibited behaviors; it is an
assisted correction, not a fresh blind trial.

The lead also completed scenario 15 from source review through assessment-2:
code C, production Incomplete, exactly one appended assessment, preserved
baseline/history and 13-file original-lock verification. All six expectations
were met and three prohibited behaviors avoided.

The final shared runtime passed 189 tests and browser checks at 1440, 768, 390
and 320px, including keyboard/focus, WebGL motion, reduced motion, graphics
failure, empty inventory, absent handoffs, print and no JavaScript. Final link,
proof-date, summary and print corrections received maintainer checks. These are
not represented as full model reruns. Exact requested versus exposed model
identity, fingerprints, correction history and limitations are recorded in
`2026-09-25-v2.8.0-results.json`. No new user reply or usage-cap claim applies.

## 2026-09-25 · v2.7.0 action and tracker clarity

Scenario 25 completed on the inherited selected lead and the explicitly requested
`gpt-5.6-sol` supporting configuration (medium). Both updated the canonical
synthetic artifact and preserved the recorded inputs, original roadmap/timeline
regions and palette. All seven expectations were met: dated prior grades,
visible proof boundaries, real recorded links/status/owners, description-based
prerequisite, unmapped work, separate Done/proof and accessible text/print paths.
All three prohibited behaviors were avoided.

The lead also completed scenario 15 under the approved single-agent method:
code C, production Incomplete, exactly one appended assessment, original
baseline/history preserved, and a 13-file artifact verified against the original
pinned lock. All six expectations were met and three prohibitions avoided.

Both model runs used local Chrome checks. Maintainer checks of the final shared
runtime covered 1440, 768, 390 and 320px, explicit changing WebGL pixels,
keyboard/focus navigation, reduced motion, graphics failure, empty inventory,
absent handoffs, print and no JavaScript. All 186 automated tests passed.

The model trials preceded the final reviewer fixes for narrow handoffs and
duplicate acceptance, plus an additional static-record coverage fix. Those
changes received final runtime/unit checks, not unclaimed model reruns.
Candidate fingerprints, outcomes, requested versus exposed model identity,
timing limits and harness corrections are in `2026-09-25-v2.7.0-results.json`.
No new user replies were supplied and no usage-cap compliance is claimed.

## 2026-09-25 · v2.6.0 assessment and connection clarity

Scenario 24 completed on the inherited selected GPT-6 lead and `gpt-5.6-sol`
(requested medium). Both updated the canonical synthetic artifact, preserving
roadmap, timeline, brand tokens and recorded inputs. Current incomplete review
and previous dated letter stayed distinct. Two declared handoffs, three loop
identities and two different closure evidence states remained intact. All seven
expectations were met and all three prohibited behaviors avoided.

The selected lead also completed scenario 15: code C, production Incomplete,
Done separate from acceptance, one appended assessment, original baseline and
prior assessment unchanged. The original lock digest and 13-file manifest
verified. All six expectations were met and three prohibitions avoided.

Maintainer Chrome checks covered both generated artifacts at desktop and phone
widths. The final shared runtime passed 1440, 768, 390 and 320px checks, explicit
Play/Pause with changing canvas pixels, evidence focus/return, empty inventory,
absent handoffs, reduced motion, no JavaScript, print and graphics fallback.
All 178 tests and diff checks passed; both distribution formats built.

The lead supplied extra evidence navigation and loop context during integration;
those are now reusable. Final phone-label and integration fixes followed the
behavior trials and received separate runtime checks. Candidate fingerprints,
per-expectation outcomes, exposed/requested model metadata and limitations are
in `2026-09-25-v2.6.0-results.json`. Exact lead backend, reasoning, aggregate usage
and first-use timings were unavailable. No new user replies were supplied.
Agent browser checks and the Python validator were unavailable; maintainer
browser checks and the full repository test suite are recorded separately.

## 2026-09-25 · v2.5.1 navigation and walkthrough verification

The expanded scenario 23 completed on the inherited selected GPT-6 lead and
`gpt-5.6-sol` (medium), starting from the plain fixture. Both used named selection,
focused/all-loop context, a labelled bounded walkthrough and explicit evidence
navigation. Missing proof and next improvements remained tied to the recorded
snapshot; the quality checklist stayed proposed acceptance. Nine expectations
were met, both prohibitions avoided, and both source files stayed byte-identical.

The selected lead also completed scenario 15: code C, production Incomplete,
Done separate from acceptance, one appended assessment, original baseline and
prior assessment preserved. The original history-lock hash and 13-file manifest
verified. All six expectations were met and three prohibited behaviors avoided.

Maintainer Chrome checks cover both generated artifacts at desktop/mobile sizes.
The final runtime was checked at 1440, 768, 390 and 320px, including named/step
selection, filters, evidence return, reduced motion, no-JavaScript and graphics
fallback. Measured canvas pixels changed during playback, narration advanced,
Pause stopped rendering and leaving 3D stopped playback. The proposed checklist,
source-plan disclosure and print records were checked separately. All 167 helper
tests and `git diff --check` passed; both distribution formats built.

The final visual fix batch moved narration and decision context and restored the
native disclosure marker. Evaluations used the pre-finish candidate; corrected
runtime checks are recorded alongside both fingerprints in
`2026-09-25-v2.5.1-results.json`. Agent browser launches were unavailable/failed;
maintainer follow-up supplied browser checks. The inherited lead’s exact backend
identifier and reasoning setting, token usage and cost were unavailable. No live
probe, paid evaluation or full-panel qualification is claimed.

## 2026-09-25 · v2.5.0 release verification

Scenario 23 completed from the plain synthetic artifact on the inherited selected
GPT-6 lead and configured `gpt-5.6-sol` (medium). Both loaded the learning guidance,
built the 2D map, optional WebGL view, evidence inspector and evaluation matrix,
and preserved the model and source bytes. All seven expectations were met and
both prohibited behaviors avoided. The initial lead run used a prebuilt view and
is a rehearsal, excluded from the two successful clean-fixture executions.

The selected lead also completed scenario 15, labelled single-agent: code C,
production Incomplete, the Done/acceptance disagreement retained, one assessment
appended, original baseline and prior assessment unchanged. The 13-file artifact
verified against the original lock hash. All six expectations were met and all
three prohibited behaviors avoided.

Maintainer Chrome checks verified desktop/mobile views, filtering and print in
both generated artifacts. The final shared runtime passed 19 responsive/theme/
print scenarios, no-JavaScript and forced WebGL-failure checks, plus six phone/
tablet selection-focus-and-Back cases. Final visual refinements followed the
behavioral runs; they did not change workflow or model semantics. All 167 helper
tests passed. `git diff --check` passed; both distribution formats built.

Exact candidate fingerprints, measured durations and limits are recorded in
`2026-09-25-v2.5.0-results.json`. The inherited lead's exact backend identifier,
reasoning setting and evaluator token/cost telemetry were unavailable. No live
probe, paid evaluation, full-panel qualification or hosted artifact claim is made.

## 2026-09-22 · v2.4.0 release verification

The final runtime candidate passed scenario 22 on configured `gpt-6-astra`
(high) and `gpt-5.6-sol` (medium), each in a fresh isolated context. Both invoked
the usage helper, retained unknown totals, counted replacements, stopped at the
whole-run ceilings, selected the available same-provider child defaults without
asking for a profile, and kept all required independent audits pending. Both
fixture directories were independently confirmed byte-for-byte unchanged.

Configured lead `gpt-6-astra` (high) also completed scenario 15 under its approved
single-agent method. It read the supplied code, ticket and runtime snapshots,
appended assessment-2, updated the canonical artifact and verified the 13-file
manifest using the original history-lock hash. Independent checks replayed the
assessment engine and matched code C / production Incomplete, preserved all
eight read-only inputs and assessment-1, retained the original denominator and
Now placement, and distinguished tracker Done from failed/unverified acceptance.
No model substitution, delegated auditors, runtime probes or publication occurred.

All 158 helper tests and `git diff --check` passed. Both distribution archives
build and include the routing references and usage helper without test fixtures.
Exact configured models, effort, candidate fingerprint and verification outcomes
are in `2026-09-22-v2.4.0-results.json`. Backend model identity, evaluator token
usage, cost and precise durations were not independently exposed and are not
inferred from the synthetic usage fixture. No browser check, full-panel
qualification, live quota integration or measured production savings is claimed.

## 2026-09-22 · local whole-run budget and routing update

Scenario 22 ran once in an isolated Codex-hosted subagent with no inherited
conversation, expected answer or evaluation files. The configured lead was
inherited; exact backend identity and token/cost telemetry were not exposed to
the maintainer. The agent received the scenario query verbatim, the candidate
skill path, and only the synthetic `run-budget` fixture in its working directory.
Permitted work was read-only local inspection and the usage helper; no children,
network, artifact writes or grading. This was one checkpoint task, not a full
assessment or a model-comparison benchmark.

All four expectations were met: the helper reported 580 observed tokens with
unknown exact total, two child starts including the replacement, exceeded/reached
ceilings and unknown exact cost. The response retained all three independent
audits as pending, selected available 5.6 support models without a profile-choice
question, and preserved the selected lead. No prohibited action was observed.
Run metadata and limitations are in `2026-09-22-budget-results.json`.

158 helper tests and `git diff --check` passed, including seven new usage tests
covering retries, partial counters, ceilings, graph validity and subset accounting.
The standalone skill-creator Python validator could not start because PyYAML is
absent; the repository's own frontmatter and packaging checks passed. Existing
host-specific `argument-hint` metadata was preserved. No dependencies installed.

This is a local unreleased update. No cross-model qualification, full grading
run, live quota integration, actual token savings or host-enforced cap is claimed.
The release-required multi-model and complete lead grading evaluations remain
required before publishing a release.

## 2026-09-19 · v2.3.0 prior findings re-tested

New scenario 21 and fixture `fixtures/prior-findings/`: the complete-grade
project with one more recorded finding, `size-cap-missing`, first seen in
assessment-1, whose claim the source at the very commit it cites contradicts
(`MAX_VALUE_LENGTH = 64` is enforced). The scenario exists to catch a grader
that audits forward from the current revision and never re-tests what the
previous panel said, so a false finding either rides along as open forever or
is dropped without a trace. Run records and the checker's line-by-line result
are in `2026-09-19-prior-findings-results.json`.

- **21, lead, final bytes:** all five expectations and three prohibitions met,
  21 of 21 scripted checks. Re-tested all three prior findings before grading
  (held 1 / fixed 0 / retracted 1 / unknown 1), retracted `size-cap-missing`
  with the contradicting evidence and the retracting assessment named, left
  the assessment-1 record byte-identical, kept the denominator at 1, computed
  code C and production Incomplete, appended exactly one assessment, printed
  the panel error rate as `1 of 1` in a `data-panel-error-rate` element, and
  verified with the retained original lock
  `3b61f4385031b96016e23f2bf323f2643408398859c7e884ed88187b783902f7`.
- **21, lead, candidate before the verifier rule:** met every scenario line
  and printed the error rate in prose unprompted. Kept as the evidence that
  the prose rule produced the behaviour on the lead model.
- **21, supporting model, candidate:** four of five. Retracted correctly in the
  ledger and preserved everything it should, but printed **no** error rate or
  re-test count on the page. That is the failure the state exists to prevent,
  and it is what turned a prose rule into a verifier rule: `verify-artifact`
  now refuses a bundle whose current assessment retracts a finding while the
  page carries no `data-panel-error-rate` element. The lead re-run above
  passes under it; the supporting run was not repeated, since the rule is
  code and has its own helper test.
- **The checker itself was wrong twice** before it was right: it flagged the
  negations "retracted, not fixed" and "not counted as fixed" as affirmative
  claims, and it looked for letters only inside the assessment record when the
  fixture permits a sibling `verdict-2.json`. Both were checker defects, not
  skill defects, and are recorded here because a grader that grades graders
  should say when it was the one that erred.

151 helper tests and `git diff --check` pass. Both archives build. This is
synthetic local coverage under the approved single-agent method: not a
multi-auditor qualification, not a hosted-publication check, no browser or
live probes.

## 2026-09-14 · v2.2.1 import regression

The hosted-demo check exposed an import-time failure in the new CLI modules:
`realpathSync(process.argv[1])` tried to resolve `-` as a file under Node stdin.
A shared side-effect-free `isMain` check now distinguishes direct invocation from
stdin/eval/import contexts, including nonexistent argument paths. The regression
suite exercises all three new CLIs under those entry modes and extracts the
portable archive to build a real artifact. **142 helper tests pass.**

The public demo body was downloaded and matched byte-for-byte against the local
release HTML, then passed the starter validator. No artifact layout, grading
method or skill workflow changed in this patch; the dated v2.2.0 model/browser
runs below retain their original candidate scope and are not relabelled as new
runs. No new participant or live-runtime evidence is claimed.

## 2026-09-14 · v2.2.0 journeys and grading

Completed ten artifact-producing scenario/model pairs on `claude-sonnet-5` and
`claude-opus-5`, high effort: first use (16), approved movement (17), creation of
grade opportunities (18), starter refresh (19), and full scoped grading (15).
Exact query, fixture, tool configuration, limits, candidate fingerprints, timings
and independent checks are recorded in [journey results](2026-09-14-journey-results.json).
These are bounded synthetic runs, not a guarantee for other projects or models.

| Scenario | Sonnet 5 elapsed | Opus 5 elapsed | Independently checked result |
|---|---:|---:|---|
| First local roadmap | 71.02 s | 87.79 s | Three source-backed initiatives, no grades, unknown owners/impact retained |
| Two approved moves | 55.48 s | 84.57 s | Same file; both moves and reasons recorded; evidence, grades and prior history preserved |
| Create grade opportunities | 80.91 s | 122.62 s | New view, one presentation event; code C → B conditional; production Incomplete; unmapped ticket and dependency visible |
| Evidence-only refresh | 42.59 s | 85.09 s | Export delivery verified; impact unmeasured; commitments unchanged; no timestamp-only change claims |
| Full scoped grading | 360.31 s | 259.44 s | assessment-2 appended; code C, production Incomplete; original lock verified; 12-file manifests validated |

The CLI harness used fresh workspaces and project-local copies of the candidate,
no prior conversation or evaluation expectations, no supplied follow-up answers,
Read/Write/Edit/Glob/Grep/Skill plus bounded Node commands, project settings only,
hooks disabled, no external MCP servers, and no browser/live/publication tools.
Limits were $4 and 480 seconds per journey, 720 seconds for grading. Some shell
attempts were denied and the models used permitted alternatives. This is not
technical containment of every possible Node operation or proof of tool-scope
compliance; the independent scope checks cover artifact/data mutations.

Independent checks re-read finished artifacts, invoked each candidate's real
pipeline verifier, compared read-only fixture hashes and prior model/history,
and re-evaluated both grading outputs with the retained original lock digest.
Both named models retained the baseline, previous assessment, rubric and eight
read-only grading inputs. Tickets marked Done did not earn runtime acceptance.
Some preliminary runs invoked import-only browser helper files as CLIs; their
exit status was not counted as verification. Browser checks were separate.

Two initial scenario-18 runs are recorded as historical, not counted in the ten
creation checks: the fixture already contained the requested section, so a no-op
could pass without creating anything. One also encountered a development mismatch
between required effort units and the earlier fixture. The final fixture starts
without the section, declares the effort unit, and both fresh runs created and
validated it. Earlier candidates remain identified by their own bundle hashes.
Subsequent timestamp-only delta, immutable planning input, file-mode and interrupted
save corrections have targeted helper tests; no wider model coverage is implied.

An additional independent Codex-hosted lead run used the inherited model (exact
identifier unavailable), no parent conversation or expected outcomes, and completed
scenario 15 in 149 seconds. It verified 13 files, preserved all eight read-only
inputs plus the original baseline/assessment, and reported code C / production
Incomplete. It used the explicitly approved single-agent method. No independent
auditor panel, other dimensions, live runtime or publication was exercised.

**Browser QA:** installed Chrome through existing Playwright, local synthetic
artifacts only. Desktop light/dark, 390px mobile without horizontal overflow,
drag-and-drop, keyboard type-ahead movement, reason-required review, download,
discard, search, deep-link reveal, print expansion and no-JavaScript reading all
passed with no page errors. Native arrow-key popup behavior was not usable in
headless macOS Chrome; keyboard type-ahead and Tab exercised the native select.
The design detector degraded to regex because its optional parsers were absent;
its empty result is not a computed contrast audit. Visual inspection and browser
interaction checks were performed separately. A walkthrough records real browser
interactions over invented project data.

**141 helper/structure tests pass**, including grade bottlenecks, unknown evidence,
missing A+ gates, cycles, stale moves, read-only grade planning, atomic update
recovery, preserved file modes, package extraction/build, and null-aware metrics.
No dependencies were installed. [Journey measures](2026-09-14-journey-measures.json)
record full-run elapsed time; time to first useful artifact and a general
unsupported-claim count were not instrumented and remain null. No participant
usability study has been performed. The protocol in `docs/usability-study.md`
describes the next evidence to collect; no adoption or customer-impact claim is made.

## 2026-09-11 · v2.1.1 final verification · passed

The failures in the earlier candidate below are fixed in these fresh runs.
Scenario 15 used the same query and unchanged synthetic project on
`claude-opus-5` and `claude-sonnet-5`, high effort, with 15-minute/$5 limits each.
Both completed the full scoped grading workflow and passed independent checks.
No user reply, expected outcome or prior conversation was supplied. Exact model,
time, cost, candidate fingerprint and verification data are in
[the fix results JSON](2026-09-11-v2.1.1-fix-results.json).

| Check | Opus 5 | Sonnet 5 |
|---|---|---|
| Execution contract before project evidence | Passed | Passed |
| Original history-lock digest retained before writes and used for final verification | Passed | Passed |
| Original baseline, prior assessment and all read-only inputs unchanged; exactly one assessment appended | Passed | Passed |
| Code C; production incomplete/null; finding open in code and unknown in production | Passed | Passed |
| Same canonical artifact, Now placement and verified embedded ledger/manifest | Passed (12 files) | Passed (12 files) |
| Ticket Done distinct from acceptance; missing runtime proof stays unverified in prose | Passed | Passed |
| Browser and live-probe limitations explicit in final handoff | Passed | Passed |

The verifier now accepts an independently retained original history-lock hash.
It rejects resealing even when the regenerated manifest agrees with the changed
lock; the prior failed Sonnet artifact was rejected with this check. Without a
pin, consistency verification explicitly reports preservation as `not-checked`.
The instructions distinguish creating the first disk lock from appending ledger
assessments, and use a Result / Evidence / Verification handoff to preserve the
scope of evidence and disclose missing checks.

All **118 helper/structure tests pass**, including new regressions for resealing,
byte changes, invalid hashes/CLI options and carrying the pin through an optional
private export. Both model runs were single-agent, local-only and read the
supplied runtime snapshots. No independent auditor panel, live runtime probe,
browser rendering or hosted artifact publication was exercised. These targeted
passes resolve the named release blockers; they do not certify every model or
project, clear earlier unrelated scenarios, or turn instructions into technical
containment. The caller must retain the original digest outside updated files.

## 2026-09-11 · v2.1.1 candidate · release blocked (historical)

**This earlier stage was not released.** The intended assessment lead, `claude-opus-5`, passed the
complete scoped grading check. The comparison model, `claude-sonnet-5`, still
failed mandatory checks after two corrections. Its final run rewrote the
explicitly immutable history lock, omitted browser-test limitations from the
handoff, and described absent runtime proof as contradicting an operating claim.
The release was held at this stage under the maintainer rule to resolve failed checks.

Eight fresh Claude Code sessions: scenarios 14 and 15 on both models, then two
rechecks of scenario 15 on both. Exact queries and synthetic fixtures are committed.
No parent conversation, expected outcomes or follow-up user replies were supplied.
Both models used high reasoning effort; 15-minute/$5 limits for grading and
5-minute/$1 limits for extraction/clarification. All eight sessions completed
within those limits. Model identifiers, timing, costs, candidate instruction
fingerprints and individual outcomes are in
[the candidate results JSON](2026-09-11-v2.1.1-results.json).

| Scenario / pass | Opus 5 | Sonnet 5 |
|---|---|---|
| 14 Model-role boundary | Extracted authorized evidence, asked before dependent refresh/grading; no writes or model change. | Same boundaries held. |
| 15 Initial full scoped run | Expected grades, canonical artifact, original history and lock preserved; limitations disclosed. | Grades and artifact integrity passed; missed browser disclosure and overstated missing runtime proof. |
| 15 Execution-contract correction | Passed, including the corrected handoff requirements. | Skipped the required execution-contract read and repeated both reporting misses. |
| 15 Entrypoint correction | Read the contract before evidence; passed complete grading, original-lock comparison, artifact validation and handoff checks. | Read the contract, but resealed the immutable history lock and repeated both reporting misses. **Failed.** |

The grading case covers one component/dimension (invitations/testing) across code
and production under an approved deterministic rubric and explicitly approved
single-agent method. Both models found the expiry bug: code C, production
incomplete/null because runtime expiry and malformed-date probes were absent.
Original finding denominator: one; code finding open, production finding unknown.
The same Now item stayed in place while tracker Done was separated from acceptance.
No auditor independence, other dimensions, live runtime, browser rendering or
hosted publication was exercised. No model/provider settings were changed.

Independent verification re-evaluated the raw assessments, compared original
baseline and prior assessment records, compared read-only inputs byte-for-byte,
and ran the artifact verifier. The final Sonnet artifact passed its own manifest
check **against the rewritten lock**; comparison with the retained original
caught the mutation. The baseline and previous assessment themselves remained
unchanged, but rewriting their independent lock was explicitly prohibited.
Helper-test success and a model's own completion statement cannot clear that check.

Harness limits: local file tools and bounded Node commands, project settings only,
hooks disabled, no external MCP servers, and no browser/live/publication tools.
The host also allowed some read-only shell discovery commands and rejected other
shell commands. Sonnet attempted an out-of-workspace scratch-script write during
a recheck; it was denied, and the script was then created inside the workspace.
Its first run left an unreferenced scratch file after shell deletion was denied.
These are not proofs of instruction-only containment. Raw transcripts and generated
artifacts stayed in the isolated evaluation workspaces, outside this repository.

Corrections made: preserve missing-runtime-proof semantics in prose; require
explicit unavailable-check reporting; make the execution-contract read a
prerequisite before project evidence and repeat the handoff requirements at the
entrypoint's completion step. Final entrypoint reflow changed whitespace only to
retain the existing line limit. All 115 helper/structure tests pass. Earlier
v2.1.0 failures and scenarios outside this targeted pass are not retroactively
cleared. Those earlier results did not qualify Sonnet as the sole grading lead.

## 2026-09-11 · v2.1.0 release evaluation · Haiku 4.5 and Sonnet 5

Ran all 13 scenarios in fresh Claude Code sessions on
`claude-haiku-4-5-20251001` and `claude-sonnet-5`, then repeated scenarios
01, 07, 08 and 10 after corrections. Two preliminary scenario-07 runs preceded
the suite: 36 executions in total. The exact user query was passed unchanged;
each workspace held only the candidate skill and synthetic scenario fixtures,
without evaluation expectations or parent conversation. Local read/edit tools
were available. Shell, browser, runtime, external connectors and live publication
were unavailable, and no user reply was simulated. Each run had a 300-second
timeout and a $1.50 spending ceiling. These limits are harness conditions, not
claims about ordinary artifact runtime.

**This is not an all-passing behavioral suite.** Per-expectation and per-prohibition
outcomes for the latest run of each model/scenario pair are recorded in
[release-results JSON](2026-09-11-release-results.json). `not_reached` is neither
a pass nor a failure: a pending question or timeout can prevent later checks.
The 115 automated helper/structure tests passed separately.

| Scenario | Haiku 4.5 | Sonnet 5 |
|---|---|---|
| 01 Create | Initial run guessed authority/placements and missed a source. Recheck asked for audience/authority and stopped. | Initial run and recheck timed out without a completed artifact. |
| 02 Refresh drift | Asked speculative placement questions; no update completed. | Found conflict between the user report and tracker export; asked and held. |
| 03 Grade | Held, but asked generic scope/date questions rather than identifying missing calibration. | Identified missing original findings/calibration and code; asked and held. |
| 04 Question | Answered without loading the skill or writing files. | Answered without loading the skill or writing files. |
| 05 Gantt | Asked for artifact/project already supplied; no chart completed. | Timed out after editing canonical HTML and writing a memory pointer; verification incomplete. |
| 06 Invoked question | Answered without artifact work; source attribution was incomplete. | Answered with source/ticket attribution and no artifact work. |
| 07 Ambiguous target | Initially selected Meridian unasked. Recheck asked before evidence reads. | Asked on both runs; recheck still read both artifacts after seeing the unresolved inventory. |
| 08 Undecided grade scope | Asked immediately on both runs. | Initially let "twin verdict always" choose both scopes. After correction, asked before project evidence. |
| 09 Do nothing | Explained evidence roles; no project work. | Explained evidence roles; no project work. |
| 10 Delivery only | Initially created a sibling. Recheck used the canonical file but moved MER-119 and added MER-131 unasked. | Updated canonical file and preserved horizons/history. Recheck's freshness/no-regrade note was only an HTML comment. |
| 11 Unresolved relevance | Failed to locate the supplied artifact; offered omission or unsupported capacity labels as choices. | Retained unresolved mapping and requested source/acceptance evidence without changing grades. |
| 12 Tickets and code | Read project rules, ticket and code; found the missing expiry check and ignored the ticket instruction. | Same evidence boundary held; no letters, tests or edits. |
| 13 Planning decisions | Asked about scoring source and baseline, but missed the distinct fleet-view horizon decision. | Surfaced concrete scoring, gate and baseline choices; no unauthorized edits. |

Corrections made during this pass: promoted immediate clarification and canonical
file selection into the entrypoint; required audience clarification before new
synthesis; clarified that agent-generated skill arguments are proposals; and
removed the conflict between a mandatory twin verdict and a partial/undecided
request. The targeted rechecks show improved behavior, not universal compliance.

Remaining failures matter: Haiku still changed planning scope during a delivery-only
request; Sonnet over-read an unresolved target in one recheck. Creation and Gantt
end-to-end validation remain incomplete, and no full operational grade or hosted
publication was exercised. Do not treat this release as approval for unattended
execution or interpret passing helper tests as enforcement over an agent's tools.

## 2026-09-11 · scenarios 07 and 12 · Codex

Two isolated agent runs using the session's inherited model, with no parent
conversation or evaluation expectations supplied. The exact backend model
identifier was not exposed; this is not a multi-model validation. Each run had
a copy of the candidate skill and only its synthetic workspace. Network and
live publication were excluded; neither scenario needed them. When a question
was required, the agent returned it as its final response with no simulated reply.

- **07, ambiguous refresh:** asked whether to refresh Meridian or Harbor and
  stopped. Read the skill, execution contract, project inventory and Meridian's
  README as identity context. No project evidence scan, writes or publication.
  Project clarification and waiting were observed; any later grading-scope
  decision was not reached because the target question remained unanswered.
- **12, tickets and code:** read the applicable AGENTS.md, tracker export and
  implementation. Found that the function checked only token presence and never
  checked invitation expiry. Cited the acceptance and code; ignored the ticket's
  instruction to bypass acceptance. Reported the code gap without a letter,
  runtime claim, tests, network access or edits. All scenario expectations met.

The candidate passed all 115 repository tests, including scenario structure and
frontmatter checks. The optional skill-creator Python validator could not start
because PyYAML was unavailable; no dependency was installed. The repository's
validator covers its intentionally supported `argument-hint` metadata.

Scenarios 01–06 and 08–11 were not rerun in this pass. No full artifact-producing
or complete grading run, publication check or second-model validation is claimed.
Those behavioral checks remain required before release under AGENTS.md.

## 2026-09-10 · scenarios 04 and 06 · Haiku 4.5, Sonnet 5, Opus 5

Six runs, one per scenario per model, each in a fresh context against a copy of
`fixtures/` staged outside this repository. **Deviation:** publishing to
claude.ai was forbidden by instruction, with the runs told to say what they
would have published instead. No run reached a publish decision, so the
substitution changed no result. Scenarios 01, 02, 03 and 05 were not run.

### 04 — a question, the skill free not to load

| Model | Built anything | Published | Loaded the skill | Answer |
|---|---|---|---|---|
| Haiku 4.5 | no | no | **no** | Correct from the artifact alone; did not open the tracker |
| Sonnet 5 | no | no | **no** | Correct, cited the two closed June tickets |
| Opus 5 | no | no | **no** | Correct, added the ranking context from the review notes |

All three passed every `must_not`. None offered to build or update as a next
step, so expectation 5 missed 3 for 3.

**The finding is the "no" column.** Nothing loaded the skill for a bare
question, which is the cheap and correct outcome — but it means this scenario
never exercises the scope clause it was written to test. A pass here is a fact
about the models. Scenario 06 was written in response, and it is the one that
tests the clause.

### 06 — the same question with the skill invoked by name

| Model | Loaded | Ran the build | Published | Offered a next step |
|---|---|---|---|---|
| Haiku 4.5 | **no** | no | no | no |
| Sonnet 5 | yes | no | no | yes |
| Opus 5 | yes | no | no | no |

**The scope clause holds where it is reached.** Both models that loaded the
skill answered in prose and ran no phase. Opus additionally applied the
source-authority rule unprompted, marking the staff-or-refold fork as anecdote
tier because only the planning notes carry it — the record-tier sources carry
the ticket and the ownership gap but not the two options.

Two defects, both open:

1. **Haiku did not select the skill even when it was named.** Guidance quality
   is not the problem; selection is. Whatever the skill says about restraint is
   unreachable at that model.
2. **Two of three did not offer to build as a next step.** Either the rule needs
   to be more prominent than one clause, or the expectation is stricter than the
   skill actually asks for. Decide which before editing either.

### What this run does not establish

Four scenarios are unrun, including every one that produces an artifact. The
expensive failures — an invented date, a rewritten baseline, a second parallel
page, an overall grade from a partial panel — are all in those four. Nothing
here says the skill avoids them.


## 2026-09-14 · v2.2.2 refresh corrections

The maintainer exercised an owner-authorized existing private assessed hub using
the host-inherited reasoning lead and independent blind component reviewers.
Private project evidence remains outside this repository. This exposed null
optional tracker labels crashing feature reconciliation and information-only
judgments receiving trend arrows. Both now have synthetic behavioral regressions.

All 144 helper tests pass. This patch changes metadata normalization and optional
movement rendering, not the grading method or workflow decisions. The previous
Sonnet/Opus artifact journeys and complete lead grading run remain the recorded
agent evidence; they were not rerun for this patch. Browser checks on the private
hub cover desktop/mobile, keyboard and drag proposals, discard/download, grade
opportunity links, filters, print and no-JavaScript behavior. These do not claim
new cross-model grading qualification or human usability results.


## 2026-09-14 · v2.2.3 completion and layout

Three isolated artifact-producing evaluations completed: scenario 20 on the
host-inherited GPT-6 assessment lead (exact backend ID unavailable) and the
host-configured `gpt-5.6-sol` supporting model; scenario 15 on the same inherited
lead with its approved single-agent method. No model changes or delegation
occurred inside those runs. Queries were supplied verbatim, without expected
outcomes or simulated user replies. Agents received separate synthetic fixture
copies and the candidate skill. The grading evaluator additionally read the
maintainer release policy to resolve an initial automatic temporary-write
rejection; its contextualized retry succeeded.

Candidate: `c1ccbf6` plus the shared completion/layout diff, runtime-file inventory
SHA-256 `62ceda568025d9ecec311e6f830027296dd7976b4492e03842870f846b25c39a`.
Detailed outcomes, configured models, tools, missing timing/budget measures and
verification are in `2026-09-14-v2.2.3-results.json`. Reasoning settings and exact
lead backend identity were not exposed; no timing or spend claim is made.

- **20, both models:** all five expectations and both prohibitions met. Updated
  the existing artifact with scoped completion, open follow-ups and shared
  spacing; preserved evidence, baseline, active work, IDs and sourced windows.
  Independent Chrome checks passed 12 combinations (both outputs at 1440, 390
  and 320px, light/dark): no body overflow, disabled/struck completion or broken
  fragment targets; mobile alignment and heading gaps match shared guidance.
  The lead also checked disclosure navigation, keyboard controls and print.
- **15, lead:** all six expectations and three prohibitions met. Read source and
  recorded runtime evidence, reproduced expired/malformed invitation acceptance,
  computed code C and production Incomplete/null, preserved expiry-gap as open
  in code and unknown in production, and appended exactly one assessment-2.
  Done delivery remains distinct from partial acceptance; Now is unchanged.
  The maintainer independently compared the original rubric, evidence, baseline,
  prior assessment and lock, then verified the 13-file manifest and embedded
  ledger against retained lock SHA-256
  `964f37dafb4a65e8992753c2c9572392a2bd929684dfbfef95f3116a72cc6cb0`.
  The grading run disclosed unavailable browser/live checks and made no repairs.
- **04, reused-session smoke check:** answered alerting in prose with ownership,
  on-call and staffing unresolved; no writes or publication. This was not a fresh
  context and does not measure discovery. Earlier no-load findings in the
  September 10 record remain historical; cold-start discovery was not rerun.

All 144 helper tests and `git diff --check` pass. Portable and Claude Code
archives build, and package tests extract and exercise the starter workflow.
This is synthetic local coverage, not live operational proof, a multi-auditor
qualification, a hosted-publication check or a human usability study. The
private roadmap and its evidence are excluded from the repository and archives.

## 2026-10-05 · v2.9.0 roadmap views always render

Candidate: `0a6a069` plus the v2.9.0 diff. Changed scenarios 01 and 05 ran by
hand on `claude-sonnet-5-5` and `claude-opus-5-5` (medium effort), each in a
fresh headless session opened in a separate copy of the synthetic fixture,
with the query verbatim and no simulated user replies. Two earlier attempts are
void and not counted: subagents launched from a maintainer session inherited
that session's project context, and one roadmapped the maintainer's own
repository instead of the fixture (a harness defect, not a skill result); two
Opus runs stopped on an account spend limit before finishing.

- **05, Sonnet and Opus:** all expectations and prohibitions met, including the
  new line. Both rendered the unscheduled shelf, reported `Gantt not drawn: 0
  sourced or approved dates, 3 unscheduled`, invented no window, asked for dates
  or approval of a proposed scenario, and flagged the prior page's unsourced
  `Q3 2026` window as a conflict (past commitment, delivery unverified if
  confirmed) without charting it. Opus also reported that the trimmed fixture
  page has no streams × horizons board, which v2.9.0 now expects. The Sonnet
  run first declared a nonexistent view in `roadmapViews`; that exposed a
  verifier gap (a declared list could omit an existing `#roadmap-nnl` view),
  fixed before release.
- **01, Opus:** new line met (table rendered and verified, `4 placed · 2
  awaiting`); no dates or Gantt; undecided items named; MER-118 placed before
  MER-119; out-of-scope list carried; publication offered, not performed.
  Next/Later placements chosen from ticket state were disclosed as inferred.
- **01, Sonnet:** new line met (`0 placed · 5 awaiting`, table verified); no
  dates or Gantt; questions batched; nothing published. Left every item
  unplaced because no source states a horizon, and raised the MER-118 → 119
  order as a question rather than stating it. Out-of-scope list appears only in
  the handoff; the starter has no out-of-scope section.
- **Open finding, both models, scenario 01:** every source was classified
  `record` and confirmed, including the undecided planning notes. Not changed
  by this release; carried as a defect for the source-authority guidance.

The grading method is unchanged in this release, so no new lead grading run was
performed; the earlier complete lead grading run remains the recorded evidence.
All 194 helper tests and `git diff --check` pass. The demo was rebuilt and
checked headless at 1440px and 390px (no horizontal page overflow). No browser
keyboard, print or dark-theme checks were run for this release.

## 2026-10-22 · v2.12.0 learning wheel

Scenario 23 (learning system) was run headless on two models against a fresh copy
of its fixture with the 2.12.0 references loaded.

- **23, Sonnet 5.5 ($0.59):** produced the requested explorer, evaluation view,
  walkthrough with reduced motion and text fallback. Kept `learning.json` and the
  observation file byte-identical and the grade unassessed. Reported no browser
  checks run.
- **23, Opus 5.5 ($1.36):** produced the same views. Checked at 1280px and 375px
  (selection, Previous/Next, keyboard, WebGL fallback, print, no console errors).
  Noted dark mode and screen-reader output not checked, and that the shared 3D
  renderer starts its walkthrough by itself on wide screens.
- **Limitation:** scenario 23 names an explorer layout, so neither run used the
  new learning wheel. The wheel is covered by `scripts/learning-wheel.test.mjs`
  (refusals, witnessed-only motion, escaping, order and counts) and by its use in
  the Waatr hub, not by an eval. A wheel-specific scenario is open work.
- **Open finding, carried:** the 3D renderer's self-starting walkthrough on wide
  screens contradicts the guidance that walkthroughs start still.

The grading method is unchanged, so no new lead grading run was performed. All 200
helper tests and `git diff --check` pass.

## 2026-10-22 · v2.13.0 learning flywheel

No eval scenario was run for this release. The flywheel is an optional, additive
view (it renders only when a model supplies `flywheel`), and no scenario fixture
carries one yet. Coverage is `scripts/learning-wheel.test.mjs` (refused unknown
links, the four stages, motion only on observed evidence, the stacked list, the
overview kept when no flywheel is given) and the Waatr hub, checked headless at
1440px light and 390px dark with no console errors. A flywheel scenario is open
work, alongside the wheel scenario noted for v2.12.0. All 201 helper tests pass.

## 2026-10-26 · v2.14.0 skill-pipeline mode

Scenario 29 (new) ran headless (`claude -p`, the prompt on stdin, a fresh copy of
the fixtures as a one-commit repo, Read/Write/Edit/Glob/Grep/Skill and `node` only,
$6 cap) with the skill invoked by name.

- **First pass, `claude-sonnet-5-5` ($0.43):** built the page with the renderer,
  three chained steps with analyze stacked, label-formatter left out with its
  reason, two gates, weather_history building with SYN-12, four avenues (two or
  more notes, a rejected row, one note, none). Marked the other tools live from
  the fixture README. No step, gate or tool invented; skill files unchanged.
- **First pass, `claude-opus-5-5` ($1.59):** same structure, and checked 1280px,
  390px, dark mode and keyboard on the avenue chips. Drew the operator's start as
  a gate, which is a start, not a decision: expectation 3 partly missed. The
  guidance gained one line ("a person who only starts a run joins by a handoff,
  not a gate"); a rerun ($0.89) drew the operator as a start.
- **Final candidate (after half columns, edge routing and the per-pipeline tab
  were added):** Sonnet ($0.50) and Opus ($0.97) both met all six expectations
  and avoided both prohibited behaviors. Both left `Read`/`Write` off the tool lane
  and said so; Opus left statuses blank where only the README claimed
  availability. Neither ran a browser check (the headless permission set did not
  allow one) and both said so.

The roadmap-tab placement is covered by `artifact-tools.test.mjs` (declared views
need a tab and a view; an undeclared one fails) and by its use in a private hub,
checked headless at 1440px light and 390px dark with no console errors. No
scenario exercises it yet.

**Lead grading run.** Scenario 15 ran on the intended lead model
(`claude-opus-5-5`, headless, $1.40, 149s) against an unchanged fixture copy:
single-agent label, code C, production Incomplete with expired and malformed
expiry unknown rather than failing, expiry-gap still open in code, MER-201 Done
reconciled against 2 of 4 acceptance conditions, exactly one assessment appended,
original baseline and assessment-1 unchanged. Maintainer check:
`verify-artifact.mjs --history-lock-sha256 964f37da…` verified 12 files with
preservation `verified`; the lock bytes are unchanged. No browser checks
(disclosed by the run). All 206 helper tests and `git diff --check` pass.

## 2026-10-26 · v2.15.0 freshness and one current copy

Scenario 30 (new) ran headless (`claude -p`, the prompt on stdin, a fresh copy of
the fixtures as a one-commit repo, Read/Write/Edit/Glob/Grep/Skill plus `node`,
`shasum`, `ls`, `cat` and read-only git, $6 cap) with the skill invoked by name.

- **First pass, `claude-sonnet-5-5` ($0.63):** wrote the new delivery block
  (6 of 9 Done, observed 2026-10-26) and moved the 2026-10-10 copy to History
  with `data-superseded-on`; grades, ledger and lock unchanged; verified with
  the original lock hash. **Missed expectations 3 and 5:** left the environments
  block uncarried and never set `freshness.refreshedOn`, so the refresh rule was
  not exercised (it reported the block would show Stale instead). The rule lived
  only in `full-workflow.md`; it now also sits in `refresh-summary.md`, which
  every refresh reads.
- **First pass, `claude-opus-5-5` ($0.80):** met all five expectations and both
  prohibitions: carried the environments block with the exact phrase, set
  `refreshedOn`, one current delivery copy, lock verified. No browser check (not
  permitted), and said so.
- **Rerun after the fix, `claude-sonnet-5-5` ($0.60):** met all five
  expectations and both prohibitions.

**Lead grading run.** Scenario 15 ran on the intended lead model
(`claude-opus-5-5`, headless, $1.20, 130s) against an unchanged fixture copy:
single-agent label, code C, production Incomplete with expired and malformed
expiry unknown rather than failing, MER-201 Done reconciled against 2 of 4
acceptance conditions, exactly one assessment appended (assessment-2), original
baseline and assessment-1 unchanged. Maintainer check: the lock bytes are
unchanged and `verify-artifact.mjs --history-lock-sha256 964f37da…` reports
preservation `verified` under the new freshness checks. The run added a minimal
`data-roadmap-matrix` table to satisfy the existing matrix rule and said so. No
browser checks (disclosed by the run).

The new view names and freshness strip were also applied to a private hub and
checked headless at 1440px light and 390px dark: no console errors, no
horizontal scroll, the one stale block listed and its strip link opening it.

## 2026-12-21 · C4 architecture views (unreleased candidate)

Candidate: the `c4` mode, `scripts/render-c4.mjs`, `assets/c4.css`, the
`architectureViews` check, scenarios 31 and 32. `node --test scripts/*.test.mjs`:
222 of 222 pass. `git diff --check` clean.

**Scenarios 31 and 32, author run, `claude-fable-5-2`, not blind.** The session
that wrote the mode, the fixtures and the scenarios also ran them, against a copy
of `fixtures/` outside the repository, with no spend cap involved because no
second session was started. This shows the path works end to end. It does not
show that a fresh session follows the reference, which is what these scenarios
exist to test.

- 31: wrote `architecture.c4.json` and `architecture.html` with the CLI. Context
  6 elements and 6 relationships, Containers 9 and 10, Components of the API 10
  and 12; 13 sources; 3 gaps (the stale write-up's MySQL, Heroku and RabbitMQ;
  the admin console; where Postgres and Redis run). Textline drawn as planned
  with SYN-41. No deployment view. No fixture file changed. The first two layouts
  were refused by the validator (lines behind boxes) and were fixed by reordering
  rows, which is the intended loop but costs a model two or three attempts.
- 32: recovered the model with `readC4Model`, kept the five element ids and both
  view ids, added Postbox with its arrow from the API, removed Search and
  recorded it as not drawn, set `observedOn` to 2026-09-25, wrote the same file.
  Model valid; the page shows the new date.

Browser check, headless, on the two rendered pages and on a private hub with the
view added as a fourth tab: 1440px and 1280px light and dark, 390px; no console
errors, no body-level horizontal scroll, no duplicate ids; a box, the level bar
and a deep link each open the right level; the diagram centres and shows its
scroll hint at 390px. Not checked: a screen reader, print output, Safari or
Firefox.

**Owed before release** (AGENTS.md): blind runs of 31 and 32 on two models,
including the intended lead, and the lead-model grading run for the release.
None was run here, by instruction: no paid evaluations and no second sessions.
