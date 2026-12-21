import test from 'node:test';
import assert from 'node:assert/strict';
import { validateC4, renderC4, renderC4View, renderC4Svg, renderC4Page, readC4Model, c4Layout, c4Edges, viewRelationships, viewBoundaries, drillTarget, summarizeC4, c4Script, C4_LIMITS } from './render-c4.mjs';
import { auditFreshness } from './freshness.mjs';

// Synthetic: an invented booking product. Nothing here is a real system.
const model = () => ({
  observedOn: '2026-09-01',
  system: 'app',
  sources: [
    { id: 'compose', label: 'Compose file', kind: 'record', observedAt: '2026-09-01', locator: 'docker-compose.yml:3-20' },
    { id: 'readme', label: 'README <b>', kind: 'record', observedAt: '2026-09-01', locator: 'README.md:4' },
    { id: 'tracker', label: 'Tracker export', kind: 'record', observedAt: '2026-09-01', locator: 'tracker.json: SYN-41', revision: 'abc1234' },
  ],
  elements: [
    { id: 'renter', kind: 'person', name: 'Renter', description: 'Books and pays online.', sourceRefs: ['readme'] },
    { id: 'app', kind: 'system', name: 'Tidewater <i>', description: 'Booking and check-in.', sourceRefs: ['readme', 'compose'] },
    { id: 'pay', kind: 'external', name: 'Paylane', tech: 'payments API', description: 'Takes the card payment.', sourceRefs: ['compose'] },
    { id: 'sms', kind: 'external', name: 'Textline', description: 'Would send text reminders.', planned: true, tag: 'SYN-41', sourceRefs: ['tracker'] },
    { id: 'web', kind: 'container', parent: 'app', name: 'Web app', tech: 'React', description: 'What renters use.', sourceRefs: ['compose'] },
    { id: 'api', kind: 'container', parent: 'app', name: 'API', tech: 'Node', description: 'Bookings and payments.', sourceRefs: ['compose'], roadmapItems: [{ id: 'item-refunds', title: 'Refunds' }] },
    { id: 'db', kind: 'store', parent: 'app', name: 'Database', tech: 'Postgres 16', description: 'Bookings.', sourceRefs: ['compose'] },
    { id: 'jobs', kind: 'queue', parent: 'app', name: 'Job queue', tech: 'Redis list', description: 'Confirmation jobs.', sourceRefs: ['compose'] },
    { id: 'routes', kind: 'component', parent: 'api', name: 'Routes', description: 'HTTP entry points.', sourceRefs: ['compose'] },
    { id: 'payments', kind: 'component', parent: 'api', name: 'Payments', description: 'Charges through Paylane.', sourceRefs: ['compose'] },
  ],
  relationships: [
    { from: 'renter', to: 'app', label: 'books and pays', sourceRefs: ['readme'] },
    { from: 'app', to: 'pay', label: 'charges cards', tech: 'HTTPS', sourceRefs: ['compose'] },
    { from: 'pay', to: 'app', label: 'reports settlement', async: true, sourceRefs: ['compose'] },
    { from: 'app', to: 'sms', label: 'reminders, planned', sourceRefs: ['tracker'] },
    { from: 'renter', to: 'web', label: 'books and pays', sourceRefs: ['readme'] },
    { from: 'web', to: 'api', label: 'calls', sourceRefs: ['compose'] },
    { from: 'api', to: 'db', label: 'reads and writes', sourceRefs: ['compose'] },
    { from: 'api', to: 'jobs', label: 'pushes jobs', async: true, sourceRefs: ['compose'] },
    { from: 'api', to: 'pay', label: 'charges cards', sourceRefs: ['compose'] },
    { from: 'web', to: 'routes', label: 'requests', sourceRefs: ['compose'] },
    { from: 'routes', to: 'payments', label: 'charges', sourceRefs: ['compose'] },
    { from: 'payments', to: 'pay', label: 'charges cards', sourceRefs: ['compose'] },
  ],
  views: [
    { id: 'context', level: 'context', scope: 'app', rows: [['renter'], ['app'], ['pay', 'sms']] },
    { id: 'containers', level: 'container', scope: 'app', rows: [['renter'], ['web'], ['api', 'pay'], ['db', 'jobs']] },
    { id: 'api', level: 'component', scope: 'api', rows: [['web'], ['routes'], ['payments', 'pay']] },
    { id: 'deployment', level: 'deployment', scope: 'app', rows: [['web'], ['api'], ['db', 'jobs']],
      groups: [{ label: 'App host', members: ['web', 'api'], sourceRefs: ['compose'] }, { label: 'Data host', members: ['db', 'jobs'], sourceRefs: ['compose'] }] },
  ],
  gaps: [{ claim: 'An admin console.', reason: 'Only an older write-up names one.', sourceRefs: ['readme'] }],
});
const broken = (edit, pattern) => { const m = model(); edit(m); assert.throws(() => validateC4(m), pattern); };

test('no source, no box and no arrow: every element, relationship and group must cite a known source', () => {
  assert.equal(validateC4(model()), true);
  broken(m => { delete m.elements[4].sourceRefs; }, /web: sourceRefs is required/);
  broken(m => { m.elements[4].sourceRefs = ['ghost']; }, /unknown source ghost/);
  broken(m => { m.relationships[5].sourceRefs = []; }, /relationship 6 \(web -> api\): sourceRefs is required/);
  broken(m => { delete m.views[3].groups[0].sourceRefs; }, /group App host: sourceRefs is required/);
  broken(m => { m.sources = []; }, /sources\[\] is required/);
  broken(m => { delete m.sources[0].locator; }, /label and locator/);
  broken(m => { m.sources[0].kind = 'rumour'; }, /record or anecdote/);
  broken(m => { m.sources[0].href = 'javascript:alert(1)'; }, /href must be HTTP/);
  broken(m => { delete m.observedOn; }, /observedOn is required/);
});

test('refuses shapes the levels do not allow', () => {
  broken(m => { m.elements[0].kind = 'robot'; }, /kind must be one of/);
  broken(m => { m.elements[0].description = 'x'.repeat(C4_LIMITS.description + 1); }, /at most 96 characters/);
  broken(m => { m.elements[3].tag = undefined; }, /planned element needs tag/);
  broken(m => { m.relationships[0].to = 'nope'; }, /names a missing element/);
  broken(m => { m.relationships[0].label = ''; }, /label is required/);
  broken(m => { m.relationships[0].to = 'renter'; }, /cannot relate to itself/);
  broken(m => { m.views.reverse(); }, /first view must be the System context/);
  broken(m => { m.views[0].rows[1] = ['app', 'web']; }, /context view shows people and whole systems only/);
  broken(m => { m.views[1].rows[1] = ['web', 'app']; }, /the system is the boundary here/);
  broken(m => { m.views[1].rows[1] = ['web', 'routes']; }, /belongs on a component view/);
  broken(m => { m.views[2].scope = 'renter'; }, /scope set to one container/);
  broken(m => { m.views[1].rows[2] = ['pay']; m.views[1].rows[1] = ['web', 'api']; m.views[2].scope = 'db'; }, /no component has parent db/);
  broken(m => { m.views[3].groups = []; }, /deployment view needs groups/);
  broken(m => { m.views[0].rows[0] = ['renter', 'renter']; }, /appears twice/);
  broken(m => { m.views[0].rows[2] = ['pay', 'sms', 'web']; }, /context view shows people/);
  broken(m => { m.system = 'web'; }, /must name the element of kind system/);
  broken(m => { m.gaps = [{ claim: 'x' }]; }, /every gap needs claim/);
});

test('refuses a box with no line, and a layout it cannot draw cleanly', () => {
  broken(m => { m.relationships = m.relationships.filter(r => r.to !== 'sms'); }, /sms has no relationship on this view/);
  // a line that skips a row must not pass behind the box in between
  broken(m => { m.views[1].rows = [['renter'], ['web'], ['api'], ['db'], ['jobs', 'pay']]; }, /passes behind db/);
  // an outside system inside the system boundary's row span
  broken(m => { m.views[1].rows = [['renter'], ['web'], ['db', 'pay', 'api'], ['jobs']]; }, /boundary would enclose pay/);
  broken(m => { m.views[0].rows[2] = ['pay', 'sms', 'pay', 'sms', 'pay', 'sms']; }, /at most 5 boxes in a row/);
});

test('relationships show on every view with both ends, numbered per view', () => {
  const m = model();
  assert.deepEqual(viewRelationships(m, m.views[0]).map(r => `${r.n}:${r.from}>${r.to}`), ['1:renter>app', '2:app>pay', '3:pay>app', '4:app>sms']);
  assert.equal(viewRelationships(m, m.views[1]).length, 5);
  assert.deepEqual(summarizeC4(m).views.map(v => [v.level, v.elements, v.relationships]), [['context', 4, 4], ['container', 6, 5], ['component', 4, 3], ['deployment', 4, 3]]);
});

test('layout: rows top to bottom, a boundary around the scope, lines on their own ports', () => {
  const m = model(), L = c4Layout(m, m.views[1]);
  assert.ok(L.boxes.renter.y < L.boxes.web.y && L.boxes.web.y < L.boxes.api.y && L.boxes.api.y < L.boxes.db.y);
  assert.equal(L.boxes.db.y, L.boxes.jobs.y, 'same row, same top');
  assert.deepEqual(viewBoundaries(m, m.views[1])[0].members.sort(), ['api', 'db', 'jobs', 'web']);
  assert.equal(viewBoundaries(m, m.views[0]).length, 0, 'a context view has no boundary');
  const edges = c4Edges(m, m.views[0], c4Layout(m, m.views[0]));
  const [out, back] = [edges.find(e => e.rel.from === 'app' && e.rel.to === 'pay'), edges.find(e => e.rel.from === 'pay' && e.rel.to === 'app')];
  assert.notEqual(out.x1, back.x2, 'a call and its webhook do not share an attachment point');
});

test('drill-down: the system opens its containers, a container its components', () => {
  const m = model();
  assert.equal(drillTarget(m, m.views[0], 'app').id, 'containers');
  assert.equal(drillTarget(m, m.views[1], 'api').id, 'api');
  assert.equal(drillTarget(m, m.views[1], 'web'), null);
  const html = renderC4(m, { id: 'architecture' });
  assert.match(html, /<a href="#architecture-containers" tabindex="-1" aria-hidden="true"><g class="c4-node c4-system">/, 'the box is a pointer shortcut only');
  assert.match(html, /<a href="#architecture-containers">Open containers of Tidewater &lt;i&gt;<\/a>/, 'the same destination is a real link in the table');
  assert.match(html, /<nav class="c4-levels" aria-label="Diagram level"><ol><li><a href="#architecture-context" aria-current="true">System context<\/a><\/li><li><a href="#architecture-containers">Containers<\/a><\/li><li><a href="#architecture-api">Components: API<\/a>/);
  assert.match(c4Script, /c4-live/);
});

test('renders every level escaped, in words as well as pictures, usable without script', () => {
  const m = model(), html = renderC4(m, { id: 'architecture', title: 'Architecture', lede: 'Read on 2026-09-01.' });
  assert.doesNotMatch(html, /<i>|<b>/, 'model text is escaped');
  assert.match(html, /Tidewater &lt;i&gt;/);
  assert.equal((html.match(/<section class="c4-level"/g) ?? []).length, 4, 'all four levels are in the document');
  assert.doesNotMatch(html, /<section class="c4-level"[^>]*hidden/, 'no level is hidden until the script runs');
  assert.equal((html.match(/role="img"/g) ?? []).length, 4);
  assert.match(html, /aria-label="System context diagram: 4 elements, 1 person, 4 relationships\. The numbered list after the diagram gives every relationship in words\."/);
  assert.match(html, /<ol class="c4-rels"><li><span class="c4-rel"><strong>Renter<\/strong> to <strong>Tidewater &lt;i&gt;<\/strong>: books and pays<\/span> <span class="c4-refs"><a class="c4-ref" href="#architecture-source-readme"/);
  assert.match(html, /asynchronous/);
  assert.match(html, /Planned, not running: SYN-41\./);
  assert.match(html, /On the roadmap: <a href="#item-refunds">Refunds<\/a>/);
  assert.match(html, /<h4>Where each part runs<\/h4><ul class="c4-places"><li><span><strong>App host<\/strong>: Web app, API<\/span>/);
  assert.match(html, /Not drawn, and why<\/h3><ul><li><strong>An admin console\.<\/strong>/);
  assert.match(html, /<li id="architecture-source-tracker"><strong>Tracker export<\/strong> <code>tracker\.json: SYN-41<\/code><small>record · revision abc1234 · read 2026-09-01<\/small>/);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'no duplicate ids, including one arrow marker per diagram');
  assert.match(renderC4Svg(m, m.views[0], { id: 'x' }), /class="c4-node c4-external c4-planned"[\s\S]*Planned · SYN-41/);
});

test('the view is a dated architecture block and carries its model for the next refresh', () => {
  const m = model(), { tab, view } = renderC4View(m, { id: 'architecture', tabLabel: 'Architecture' });
  assert.equal(tab, '<a id="tab-architecture" href="#view-architecture">Architecture</a>');
  assert.match(view, /^<section id="view-architecture" data-view="architecture" data-c4-view="architecture" aria-labelledby="tab-architecture" tabindex="0">/);
  assert.match(view, /<section class="c4-section" id="architecture-c4" data-kind="architecture" data-observed-on="2026-09-01" data-max-age-days="30"/);
  assert.deepEqual(readC4Model(view, 'architecture'), m, 'the saved model round-trips');
  assert.equal(readC4Model('<html></html>'), null);
  assert.match(renderC4(m, { carried: true }), /data-carried="not rechecked since 2026-09-01"/);
  assert.throws(() => renderC4View(m, { id: 'Bad Id' }), /lowercase id/);
  const page = renderC4Page(m, { title: 'Tidewater architecture' });
  assert.match(page, /^<!doctype html><html lang="en">/);
  assert.equal(auditFreshness(page).length, 1, 'a standalone page passes the freshness contract');
});
