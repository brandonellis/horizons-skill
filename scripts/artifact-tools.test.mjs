import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm, symlink, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { sealHistory } from './assessment-engine.mjs';
import { verifyArtifact, stagePrivateBundle } from './verify-artifact.mjs';
import { renderOutcomeStory, renderNextChecks, renderDeliveryMilestones } from './render-progress.mjs';

async function fixture(context) {
  const root = await mkdtemp(join(tmpdir(), 'roadmap-bundle-'));
  context.after(() => rm(root, { recursive: true, force: true }));
  const ledger = { originalBaselineId: 'initial', originalBaseline: { grade: 'B+' }, currentAssessmentId: 'first', assessments: [{ id: 'first', grade: 'B+' }], presentation: { artifactBrief: { audience: 'Private reviewers' } } };
  const files = {
    'ledger.json': JSON.stringify(ledger),
    'history.json': JSON.stringify(sealHistory(ledger)),
    'index.html': `<html><script type="application/json" id="roadmap-history">${JSON.stringify(ledger)}</script></html>`,
  };
  for (const [name, content] of Object.entries(files)) await writeFile(join(root, name), content);
  const manifest = { schemaVersion: 1, visibility: 'private', audience: 'Private reviewers', assessmentId: 'first', artifactFile: 'index.html', ledgerFile: 'ledger.json', historyLockFile: 'history.json', files: Object.entries(files).map(([path, content]) => ({ path, sha256: createHash('sha256').update(content).digest('hex') })) };
  const path = join(root, 'publication-manifest.json');
  const save = () => writeFile(path, JSON.stringify(manifest));
  await save();
  return { root, ledger, files, manifest, path, save };
}

test('verified private bundle copies only the allowlist and reports no upload', async context => {
  const data = await fixture(context);
  await writeFile(join(data.root, 'do-not-share.txt'), 'not allowlisted');
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 3);
  const target = join(data.root, 'bundle');
  const result = await stagePrivateBundle(data.path, target);
  assert.equal(result.uploaded, false);
  await assert.rejects(readFile(join(target, 'do-not-share.txt')), /ENOENT/);
  assert.equal((await stat(target)).mode & 0o777, 0o700);
  assert.equal((await stat(join(target, 'index.html'))).mode & 0o777, 0o600);
  await assert.rejects(stagePrivateBundle(data.path, target), /EEXIST/);
});

test('file tampering, publication scope changes and stale manifest fail closed', async context => {
  const data = await fixture(context);
  data.manifest.visibility = 'public'; await data.save();
  await assert.rejects(verifyArtifact(data.path), /explicitly private/);
  data.manifest.visibility = 'private'; data.manifest.assessmentId = 'different'; await data.save();
  await assert.rejects(verifyArtifact(data.path), /disagree/);
  data.manifest.assessmentId = 'first'; await data.save();
  await writeFile(join(data.root, 'index.html'), 'changed');
  await assert.rejects(verifyArtifact(data.path), /Changed or stale/);
});

test('a freshly hashed HTML file cannot hide a different embedded assessment', async context => {
  const data = await fixture(context);
  const html = data.files['index.html'].replace('"currentAssessmentId":"first"', '"currentAssessmentId":"other"');
  await writeFile(join(data.root, 'index.html'), html);
  data.manifest.files.find(file => file.path === 'index.html').sha256 = createHash('sha256').update(html).digest('hex');
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /different revisions/);
});

test('a reassessment appends history and updates both ledger and embedded current identity', async context => {
  const data = await fixture(context);
  const history = await readFile(join(data.root, 'history.json'), 'utf8');
  data.ledger.assessments.push({ id: 'second', grade: 'A-' });
  data.ledger.currentAssessmentId = 'second';
  data.manifest.assessmentId = 'second';
  const update = async (file, content) => {
    await writeFile(join(data.root, file), content);
    data.manifest.files.find(entry => entry.path === file).sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  await update('ledger.json', JSON.stringify(data.ledger));
  await assert.rejects(verifyArtifact(data.path), /different revisions/);
  await update('index.html', `<html><script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`);
  assert.equal((await verifyArtifact(data.path)).manifest.assessmentId, 'second');
  assert.equal(await readFile(join(data.root, 'history.json'), 'utf8'), history);
  assert.equal(data.ledger.originalBaselineId, 'initial');
  assert.deepEqual(data.ledger.assessments[0], { id: 'first', grade: 'B+' });
});

test('a retraction recorded in the ledger must be printed on the page as the panel error rate', async context => {
  const data = await fixture(context);
  data.ledger.assessments.push({ id: 'second', grade: 'B+', findings: [{ id: 'phantom', scope: 'code', status: 'retracted', blocking: false, contradictedBy: ['src/limits.mjs at the cited commit enforces the cap'], retractedInAssessmentId: 'second' }] });
  data.ledger.currentAssessmentId = 'second';
  data.manifest.assessmentId = 'second';
  const update = async (file, content) => {
    await writeFile(join(data.root, file), content);
    data.manifest.files.find(entry => entry.path === file).sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  await update('ledger.json', JSON.stringify(data.ledger));
  const page = body => `<html>${body}<script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`;
  // Ledger says retracted, page says nothing: the register would be indistinguishable from one cleaned by remediation.
  await update('index.html', page('<p>Findings: 0 open.</p>'));
  await assert.rejects(verifyArtifact(data.path), /retracts phantom but the artifact prints no panel error rate/);
  // An empty attribute is not a printed rate.
  await update('index.html', page('<p data-panel-error-rate="">Panel error rate</p>'));
  await assert.rejects(verifyArtifact(data.path), /prints no panel error rate/);
  await update('index.html', page('<p data-panel-error-rate="1 of 1">Panel error rate: 1 of 1 findings first seen on the previous card retracted (instrument, not project).</p>'));
  assert.equal((await verifyArtifact(data.path)).manifest.assessmentId, 'second');
  // A current assessment with no retraction owes no such line.
  data.ledger.assessments[1].findings[0].status = 'open';
  delete data.ledger.assessments[1].findings[0].contradictedBy;
  await update('ledger.json', JSON.stringify(data.ledger));
  await update('index.html', page('<p>Findings: 1 open.</p>'));
  assert.equal((await verifyArtifact(data.path)).manifest.assessmentId, 'second');
});

test('creation-time audience cannot change silently', async context => {
  const data = await fixture(context); data.manifest.audience = 'Public investors'; await data.save();
  await assert.rejects(verifyArtifact(data.path), /audience changed/);
});

test('a retained lock hash rejects resealing even when the rewritten manifest and history agree', async context => {
  const data = await fixture(context);
  const original = await verifyArtifact(data.path);
  assert.equal(original.historyLockPreservation, 'not-checked');
  const options = { expectedHistoryLockSha256: original.historyLockSha256 };
  data.ledger.assessments.push({ id: 'second', grade: 'A' });
  data.ledger.currentAssessmentId = 'second';
  data.manifest.assessmentId = 'second';
  const update = async (file, content) => {
    await writeFile(join(data.root, file), content);
    data.manifest.files.find(entry => entry.path === file).sha256 = createHash('sha256').update(content).digest('hex');
  };
  await update('ledger.json', JSON.stringify(data.ledger));
  await update('index.html', `<html><script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`);
  await data.save();
  assert.equal((await verifyArtifact(data.path, options)).historyLockPreservation, 'verified');
  // This was the observed failure: the model extended the lock and rehashed the
  // manifest, allowing a self-consistency check to claim history was preserved.
  await update('history.json', JSON.stringify(sealHistory(data.ledger)));
  await data.save();
  assert.equal((await verifyArtifact(data.path)).historyLockPreservation, 'not-checked');
  await assert.rejects(verifyArtifact(data.path, options), /Original history lock changed/);
  await assert.rejects(stagePrivateBundle(data.path, join(data.root, 'export'), options), /Original history lock changed/);
  await assert.rejects(stat(join(data.root, 'export')), /ENOENT/);
});

test('lock preservation compares bytes, and refuses malformed expected hashes', async context => {
  const data = await fixture(context);
  const options = { expectedHistoryLockSha256: (await verifyArtifact(data.path)).historyLockSha256 };
  const content = `${data.files['history.json']}\n`;
  await writeFile(join(data.root, 'history.json'), content);
  data.manifest.files.find(file => file.path === 'history.json').sha256 = createHash('sha256').update(content).digest('hex');
  await data.save();
  await assert.rejects(verifyArtifact(data.path, options), /Original history lock changed/);
  for (const value of ['', null, 'abc', 'A'.repeat(64), 123]) {
    await assert.rejects(verifyArtifact(data.path, { expectedHistoryLockSha256: value }), /64 lowercase hexadecimal/);
  }
});

test('CLI carries the original lock pin through verification and optional export', async context => {
  const data = await fixture(context);
  const script = fileURLToPath(new URL('./verify-artifact.mjs', import.meta.url));
  const run = promisify(execFile);
  const initial = JSON.parse((await run(process.execPath, [script, data.path])).stdout);
  assert.equal(initial.historyLockPreservation, 'not-checked');
  const verified = JSON.parse((await run(process.execPath, [script, data.path, '--history-lock-sha256', initial.historyLockSha256])).stdout);
  assert.equal(verified.historyLockPreservation, 'verified');
  const exported = JSON.parse((await run(process.execPath, [script, data.path, '--private-bundle', join(data.root, 'export'), '--history-lock-sha256', initial.historyLockSha256])).stdout);
  assert.equal(exported.historyLockPreservation, 'verified');
  assert.equal(exported.uploaded, false);
  await assert.rejects(run(process.execPath, [script, data.path, '--history-lock-sha256', '0'.repeat(64)]), /Original history lock changed/);
  for (const args of [['--history-lock-sha256'], ['--private-bundle'], ['--unknown', 'x'], ['--history-lock-sha256', initial.historyLockSha256, '--history-lock-sha256', initial.historyLockSha256]]) {
    await assert.rejects(run(process.execPath, [script, data.path, ...args]), /Usage:/);
  }
});

test('a registered scale lens cannot disappear during component-only regeneration', async context => {
  const data = await fixture(context);
  data.ledger.assessmentLenses = [{ id: 'scalability', sourceFile: 'scale.json' }];
  const source = JSON.stringify({ id: 'scalability', lastAssessedOn: '2026-01-01' });
  await writeFile(join(data.root, 'scale.json'), source);
  data.manifest.files.push({ path: 'scale.json', sha256: createHash('sha256').update(source).digest('hex') });
  const update = async (file, content) => {
    await writeFile(join(data.root, file), content);
    data.manifest.files.find(entry => entry.path === file).sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  await update('ledger.json', JSON.stringify(data.ledger));
  const history = `<script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script>`;
  await update('index.html', `<html>${history}</html>`);
  await assert.rejects(verifyArtifact(data.path), /Standing assessment lens missing/);
  await update('index.html', `<html>${history}<section data-assessment-lens="scalability">Dated scale grade</section></html>`);
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 4);
  data.manifest.files = data.manifest.files.filter(file => file.path !== 'scale.json');
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /evidence must be allowlisted/);
});

test('path traversal and symlink escapes cannot add files to a bundle', async context => {
  const data = await fixture(context);
  data.manifest.files.push({ path: '../outside', sha256: 'unused' }); await data.save();
  await assert.rejects(verifyArtifact(data.path), /inside the artifact/);
  data.manifest.files.pop();
  await symlink('/etc/hosts', join(data.root, 'outside'));
  data.manifest.files.push({ path: 'outside', sha256: 'unused' }); await data.save();
  await assert.rejects(verifyArtifact(data.path), /escapes artifact/);
});

test('outcome renderer escapes content, requires proof and rejects script links', () => {
  const story = { baselineId: 'initial', assessmentId: 'current', observedAt: '2026-01-01T00:00:00Z', heading: 'Verified outcomes', summary: 'Meaningful progress', observationLabel: 'Evidence', evidenceHref: '#evidence', sincePreviousLabel: 'Unavailable', wins: [{ id: 'win', title: '<script>bad</script>', outcome: 'A real outcome', proofLabel: 'Observed', scopeLabel: 'Staging', evidenceHref: '#evidence' }] };
  assert.match(renderOutcomeStory(story), /&lt;script&gt;/);
  story.wins[0].evidenceHref = 'javascript:alert(1)'; assert.throws(() => renderOutcomeStory(story), /Unsafe evidence/);
  story.wins[0].evidenceHref = ''; assert.throws(() => renderOutcomeStory(story), /proof and scope/);
});

test('next checks disclose owner, acceptance and environment with native details', () => {
  const components = [{ id: 'component', name: 'Component', grade: 'B', nextOutcome: 'Safer operation', auditHref: '#audit', actions: [{ title: 'Exercise recovery', acceptance: 'Prove restored data matches the backup', owner: 'Unassigned', scope: 'Staging first', status: 'Proposed', evidenceHref: '#evidence' }] }];
  const html = renderNextChecks(components);
  assert.match(html, /<details[^>]+id="next-component"/);
  assert.match(html, /Unassigned · Staging first/);
  assert.doesNotMatch(html, /<details[^>]+\bopen\b/);
  delete components[0].actions[0].owner; assert.throws(() => renderNextChecks(components), /need acceptance, owner/);
});

test('milestone renderer retains unscheduled commitments and observation labels', () => {
  const html = renderDeliveryMilestones([{ title: 'Reliable releases', plannedLabel: 'No committed date', observedLabel: 'Observed January 2', scopeLabel: 'Production', stateLabel: 'Verified', evidenceHref: '#evidence' }]);
  assert.match(html, /No committed date/); assert.match(html, /Observed January 2/);
  assert.match(html, /not an invented completion date/);
});

test('declared roadmap views must render: a matrix for Now / Next / Later, a coverage-stated timeline for Gantt', async context => {
  const data = await fixture(context);
  const update = async (file, content) => {
    await writeFile(join(data.root, file), content);
    data.manifest.files.find(entry => entry.path === file).sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  const page = body => `<html>${body}<script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`;
  // A grade-only artifact declares no roadmap views and owes none.
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 3);
  // Legacy manifests: an NNL anchor of status paragraphs is not a roadmap.
  await update('index.html', page('<section id="roadmap-nnl"><p>Now: telemetry. Next: alerting.</p></section>'));
  await assert.rejects(verifyArtifact(data.path), /no streams × horizons table/);
  await update('index.html', page('<section id="roadmap-nnl"><table class="rm-matrix"></table></section>'));
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 3);
  await update('index.html', page('<section id="roadmap-nnl"><table data-roadmap-matrix></table></section>'));
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 3);
  // A requested Gantt that silently vanished fails.
  data.manifest.roadmapViews = ['now-next-later', 'timeline'];
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /Requested timeline is missing/);
  await update('index.html', page('<table class="rm-matrix"></table><div class="rm-gantt-region"></div>'));
  await assert.rejects(verifyArtifact(data.path), /scheduling coverage/);
  await update('index.html', page('<table class="rm-matrix"></table><p data-schedule-coverage="committed:0 proposed:0 unscheduled:4">Gantt not drawn</p><div class="rm-gantt-region is-unscheduled-only"></div>'));
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 3);
  data.manifest.roadmapViews = ['timeline'];
  await data.save();
  await update('index.html', page('<section id="roadmap-nnl"><p>Now: telemetry.</p></section><p data-schedule-coverage="committed:0 proposed:0 unscheduled:4">Gantt not drawn</p><div class="rm-gantt-region"></div>'));
  await assert.rejects(verifyArtifact(data.path), /does not declare/);
  data.manifest.roadmapViews = ['gantt'];
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /roadmapViews must be/);
});

test('each declared pipeline view has its own tab and view, and an undeclared one fails', async context => {
  const { renderSkillFlowView } = await import('./render-skill-flow.mjs');
  const data = await fixture(context);
  const update = async content => {
    await writeFile(join(data.root, 'index.html'), content);
    data.manifest.files.find(entry => entry.path === 'index.html').sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  const flow = { lanes: [{ id: 'r', label: 'Steps' }], nodes: [{ id: 'a', kind: 'run', lane: 'r', col: 0, label: 'A' }, { id: 'b', kind: 'run', lane: 'r', col: 1, label: 'B' }], edges: [{ from: 'a', to: 'b', kind: 'handoff' }] };
  const { tab, view } = renderSkillFlowView(flow, { id: 'intake-flow', tabLabel: 'Intake flow' });
  const page = body => `<html>${body}<script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`;
  await update(page(`<nav class="view-tabs">${tab}</nav>${view}`));
  await assert.rejects(verifyArtifact(data.path), /does not declare/);
  data.manifest.pipelineViews = ['intake-flow', 'review-flow'];
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /review-flow has no tab/);
  data.manifest.pipelineViews = ['intake-flow'];
  await data.save();
  assert.equal((await verifyArtifact(data.path)).verifiedFiles, 3);
  await update(page(view));
  await assert.rejects(verifyArtifact(data.path), /intake-flow has no tab/);
});

test('a declared architecture view has its tab, every level, its saved model and its date, and an undeclared one fails', async context => {
  const { renderC4View } = await import('./render-c4.mjs');
  const { renderFreshnessStrip, freshnessScript } = await import('./freshness.mjs');
  const data = await fixture(context);
  const update = async content => {
    await writeFile(join(data.root, 'index.html'), content);
    data.manifest.files.find(entry => entry.path === 'index.html').sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  const src = ['notes'];
  const c4 = {
    observedOn: '2026-09-01', system: 'app',
    sources: [{ id: 'notes', label: 'Synthetic notes', kind: 'record', observedAt: '2026-09-01', locator: 'notes.md' }],
    elements: [
      { id: 'user', kind: 'person', name: 'User', description: 'Uses it.', sourceRefs: src },
      { id: 'app', kind: 'system', name: 'App', description: 'The system.', sourceRefs: src },
      { id: 'web', kind: 'container', parent: 'app', name: 'Web', description: 'The only part.', sourceRefs: src },
    ],
    relationships: [{ from: 'user', to: 'app', label: 'uses', sourceRefs: src }, { from: 'user', to: 'web', label: 'opens', sourceRefs: src }],
    views: [{ id: 'context', level: 'context', scope: 'app', rows: [['user'], ['app']] }, { id: 'containers', level: 'container', scope: 'app', rows: [['user'], ['web']] }],
  };
  const { tab, view } = renderC4View(c4, { id: 'architecture', tabLabel: 'Architecture' });
  const page = body => `<html>${renderFreshnessStrip()}${body}${freshnessScript}<script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`;
  await update(page(`<nav class="view-tabs">${tab}</nav>${view}`));
  await assert.rejects(verifyArtifact(data.path), /architecture view architecture that architectureViews does not declare/);
  data.manifest.architectureViews = ['architecture'];
  await data.save();
  assert.equal((await verifyArtifact(data.path)).datedBlocks, 1);
  await update(page(view));
  await assert.rejects(verifyArtifact(data.path), /Architecture view architecture has no tab/);
  await update(page(`<nav class="view-tabs">${tab}</nav>${view.replace(/<script type="application\/json" id="architecture-c4-model"[\s\S]*?<\/script>/, '')}`));
  await assert.rejects(verifyArtifact(data.path), /does not carry its model/);
  await update(page(`<nav class="view-tabs">${tab}</nav>${view.replace('id="architecture-containers"', 'id="architecture-gone"')}`));
  await assert.rejects(verifyArtifact(data.path), /missing its container level/);
  await update(page(`<nav class="view-tabs">${tab}</nav>${view.replace('"observedOn":"2026-09-01"', '"observedOn":"2026-09-20"')}`));
  await assert.rejects(verifyArtifact(data.path), /different observation date from its model/);
  data.manifest.architectureViews = 'architecture';
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /architectureViews must be/);
});

test('a page may pin the ledger by hash instead of embedding it, and a stale pin fails', async context => {
  const data = await fixture(context);
  const sha = createHash('sha256').update(data.files['ledger.json']).digest('hex');
  const write = async html => {
    await writeFile(join(data.root, 'index.html'), html);
    data.manifest.files.find(entry => entry.path === 'index.html').sha256 = createHash('sha256').update(html).digest('hex');
    await data.save();
  };
  const ref = value => `<script type="application/json" id="roadmap-history-ref">${JSON.stringify(value)}</script>`;
  await write(`<html>${ref({ ledgerFile: 'ledger.json', sha256: sha, assessmentId: 'first' })}</html>`);
  const result = await verifyArtifact(data.path);
  assert.equal(result.verifiedFiles, 3);
  assert.ok(result.pageBytes > 0);
  await write(`<html>${ref({ ledgerFile: 'ledger.json', sha256: '0'.repeat(64), assessmentId: 'first' })}</html>`);
  await assert.rejects(verifyArtifact(data.path), /different revisions/);
  await write(`<html>${ref({ ledgerFile: 'ledger.json', sha256: sha, assessmentId: 'older' })}</html>`);
  await assert.rejects(verifyArtifact(data.path), /different revisions/);
  await write(`<html>${ref({ ledgerFile: 'ledger.json', sha256: sha, assessmentId: 'first' })}<script type="application/json" id="roadmap-history">${data.files['ledger.json']}</script></html>`);
  await assert.rejects(verifyArtifact(data.path), /not both/);
});

test('verification refuses an untagged dated block, and a refresh that silently carries a stale one', async context => {
  const { freshnessAttributes, renderFreshnessBadge, renderFreshnessStrip, freshnessScript } = await import('./freshness.mjs');
  const data = await fixture(context);
  const update = async content => {
    await writeFile(join(data.root, 'index.html'), content);
    data.manifest.files.find(entry => entry.path === 'index.html').sha256 = createHash('sha256').update(content).digest('hex');
    await data.save();
  };
  const envs = { id: 'envs', kind: 'probe', observedOn: '2026-10-12', label: 'Environments', family: 'environments' };
  const page = (...blocks) => `<html>${renderFreshnessStrip()}${blocks.map(b => `<section${freshnessAttributes(b)}>${renderFreshnessBadge(b)}</section>`).join('')}${freshnessScript}<script type="application/json" id="roadmap-history">${JSON.stringify(data.ledger)}</script></html>`;
  await update(page(envs));
  assert.equal((await verifyArtifact(data.path)).datedBlocks, 1);
  await update(page(envs).replace(' data-kind="probe"', ''));
  await assert.rejects(verifyArtifact(data.path), /envs needs data-kind/);
  await update(page(envs));
  data.manifest.freshness = { refreshedOn: '2026-10-26' };
  await data.save();
  await assert.rejects(verifyArtifact(data.path), /refreshed 2026-10-26 but still observed 2026-10-12/);
  await update(page({ ...envs, carried: true }));
  assert.equal((await verifyArtifact(data.path)).datedBlocks, 1);
  await update(page({ ...envs, carried: true }, { ...envs, id: 'envs-copy', carried: true }));
  await assert.rejects(verifyArtifact(data.path), /environments has 2 current copies/);
});
