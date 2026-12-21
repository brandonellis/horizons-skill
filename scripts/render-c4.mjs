// C4 architecture views: System context, Container, Component and (where it earns its place) Deployment, each
// drawn from one cited model. Every box and every arrow names the source it was read from; a box with no source is
// refused. Static HTML + inline SVG on the host's --rm-* tokens. `c4Script` shows one level at a time and lets a
// box open the level below it; without JavaScript, and in print, every level is on the page in order.
//
//   import { renderC4View } from './render-c4.mjs'          // a tab in a roadmap hub
//   node scripts/render-c4.mjs MODEL.json OUT.html          // a standalone page

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { freshnessAttributes, renderFreshnessBadge, renderFreshnessStrip, freshnessScript } from './freshness.mjs';
import { isMain } from './is-main.mjs';

export const C4_LEVELS = ['context', 'container', 'component', 'deployment'];
export const C4_KINDS = ['person', 'system', 'external', 'container', 'store', 'queue', 'component'];
export const C4_LIMITS = Object.freeze({ name: 44, tech: 40, description: 96, columns: 5 });
const LEVEL_NAME = { context: 'System context', container: 'Containers', component: 'Components', deployment: 'Deployment' };
const LEVEL_QUESTION = {
  context: 'Who uses it, and which outside systems does it depend on?',
  container: 'Which separately running parts make it up, and how do they talk?',
  component: 'What is inside this container?',
  deployment: 'Where does each part run?',
};
const OPEN = { container: 'Open containers', component: 'Open components' };
const KIND_LABEL = { person: 'Person', system: 'Software system', external: 'External', container: 'Container', store: 'Data store', queue: 'Queue', component: 'Component' };
// sized to read at 100%: the svg never scales below MIN_SCALE (its region scrolls instead)
const BOX_W = 212, BOX_H = 148, GAP_X = 68, GAP_Y = 92, PAD = 44, BOUNDARY_PAD = 22, BOUNDARY_TOP = 14, MIN_SCALE = 0.72;
const ID = /^[a-z][a-z0-9-]*$/;
const DATE = /^\d{4}-\d{2}-\d{2}/;
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, word, many = word + 's') => `${n} ${n === 1 ? word : many}`;

function wrap(text, width, maxLines) {
  const lines = [];
  for (const word of String(text ?? '').split(/\s+/).filter(Boolean)) {
    const last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + word).length <= width) lines[lines.length - 1] = last + ' ' + word;
    else lines.push(word);
  }
  return lines.slice(0, maxLines);
}

const viewElements = view => (view.rows ?? []).flat().filter(id => id !== null);
/** Relationships whose two ends are both on the view, numbered in model order. */
export const viewRelationships = (model, view) => {
  const on = new Set(viewElements(view));
  return (model.relationships ?? []).filter(r => on.has(r.from) && on.has(r.to)).map((r, i) => ({ ...r, n: i + 1 }));
};

/** The boundaries a view draws: the scope's own for container and component views, `groups` for the rest. */
export function viewBoundaries(model, view) {
  const byId = Object.fromEntries((model.elements ?? []).map(e => [e.id, e]));
  if (view.groups?.length) return view.groups;
  if (view.level !== 'container' && view.level !== 'component') return [];
  const members = viewElements(view).filter(id => byId[id]?.parent === view.scope);
  return members.length ? [{ id: `${view.id}-boundary`, label: `${byId[view.scope]?.name ?? view.scope}`, members }] : [];
}

export function c4Layout(model, view) {
  const rows = view.rows, cols = Math.max(...rows.map(r => r.length));
  const width = PAD * 2 + cols * BOX_W + (cols - 1) * GAP_X;
  const boxes = {};
  rows.forEach((row, r) => {
    const rowW = row.length * BOX_W + (row.length - 1) * GAP_X, left = (width - rowW) / 2;
    row.forEach((id, c) => {
      if (id === null) return;
      const x = left + c * (BOX_W + GAP_X), y = PAD + r * (BOX_H + GAP_Y);
      boxes[id] = { x, y, w: BOX_W, h: BOX_H, cx: x + BOX_W / 2, cy: y + BOX_H / 2, row: r };
    });
  });
  // A boundary hugs its members row by row, so an outside system can sit at the end of a row the boundary passes.
  const boundaries = viewBoundaries(model, view).map(g => {
    const byRow = new Map();
    for (const m of g.members.map(id => boxes[id]).filter(Boolean)) {
      const s = byRow.get(m.row) ?? { x0: Infinity, x1: -Infinity, top: m.y, bottom: m.y + m.h };
      byRow.set(m.row, { ...s, x0: Math.min(s.x0, m.x), x1: Math.max(s.x1, m.x + m.w) });
    }
    const used = [...byRow.keys()].sort((p, q) => p - q).map(r => byRow.get(r));
    // Steps between rows hug the row above, and the top edge hugs its row, so the gap's middle stays free for labels.
    const top = (s, i) => (i ? used[i - 1].bottom + BOUNDARY_TOP : s.top - BOUNDARY_TOP);
    const spans = used.map((s, i) => ({
      x: s.x0 - BOUNDARY_PAD, w: s.x1 - s.x0 + BOUNDARY_PAD * 2, y: top(s, i),
      h: (used[i + 1] ? s.bottom + BOUNDARY_TOP : s.bottom + BOUNDARY_PAD + 12) - top(s, i),
    }));
    let d = `M${spans[0].x} ${spans[0].y} H${spans[0].x + spans[0].w}`;
    spans.forEach((s, i) => { d += ` V${s.y + s.h}`; if (spans[i + 1]) d += ` H${spans[i + 1].x + spans[i + 1].w}`; });
    for (let i = spans.length - 1; i >= 0; i--) d += ` H${spans[i].x} V${spans[i].y}`;
    return { ...g, spans, d: d + ' Z' };
  });
  return { width, height: PAD * 2 + rows.length * BOX_H + (rows.length - 1) * GAP_Y, boxes, boundaries };
}

// Liang-Barsky: does the segment pass through the rectangle (shrunk a little so a touching corner is not a hit)?
function crosses(p, q, box, inset = 4) {
  const x0 = box.x + inset, x1 = box.x + box.w - inset, y0 = box.y + inset, y1 = box.y + box.h - inset;
  let t0 = 0, t1 = 1; const dx = q.x - p.x, dy = q.y - p.y;
  for (const [pp, qq] of [[-dx, p.x - x0], [dx, x1 - p.x], [-dy, p.y - y0], [dy, y1 - p.y]]) {
    if (pp === 0) { if (qq < 0) return false; continue; }
    const t = qq / pp;
    if (pp < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
  }
  return t0 < t1;
}
const overlap = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/**
 * Edge geometry for one view. A line leaves the side of its box that faces the other end (bottom to top between
 * rows, side to side within a row) from its own port, so lines between neighbouring rows stay in the gap between
 * them and two lines never share an attachment point.
 */
export function c4Edges(model, view, layout = c4Layout(model, view)) {
  const rels = viewRelationships(model, view), byId = Object.fromEntries((model.elements ?? []).map(e => [e.id, e])), ports = {};
  const sides = rels.map(r => {
    const a = layout.boxes[r.from], b = layout.boxes[r.to];
    const [sa, sb] = a.row < b.row ? ['bottom', 'top'] : a.row > b.row ? ['top', 'bottom'] : a.cx < b.cx ? ['right', 'left'] : ['left', 'right'];
    // order ports by where the other end is, so lines from one side fan out without crossing each other
    (ports[`${r.from}:${sa}`] ??= []).push({ r, other: sa === 'left' || sa === 'right' ? b.cy : b.cx });
    (ports[`${r.to}:${sb}`] ??= []).push({ r, other: sb === 'left' || sb === 'right' ? a.cy : a.cx });
    return [sa, sb];
  });
  for (const list of Object.values(ports)) list.sort((p, q) => p.other - q.other);
  const port = (id, side, r) => {
    const box = layout.boxes[id], list = ports[`${id}:${side}`], t = (list.findIndex(p => p.r === r) + 1) / (list.length + 1);
    const top = byId[id]?.kind === 'person' ? box.y + 8 : box.y;
    if (side === 'top') return { x: box.x + box.w * t, y: top };
    if (side === 'bottom') return { x: box.x + box.w * t, y: box.y + box.h };
    return { x: side === 'left' ? box.x : box.x + box.w, y: top + (box.y + box.h - top) * t };
  };
  return rels.map((r, i) => {
    const from = port(r.from, sides[i][0], r), to = port(r.to, sides[i][1], r);
    return { rel: r, x1: from.x, y1: from.y, x2: to.x, y2: to.y };
  });
}

export function validateC4(model) {
  const problems = [], say = text => problems.push(text);
  if (!model || typeof model !== 'object') throw new Error('Invalid C4 model:\n- the model must be an object');
  if (!DATE.test(model.observedOn ?? '')) say('observedOn is required: the date the sources were read (YYYY-MM-DD)');
  const sources = model.sources ?? [], elements = model.elements ?? [], relationships = model.relationships ?? [], views = model.views ?? [];
  const sourceIds = new Set();
  if (!sources.length) say('sources[] is required: a C4 view with no cited source is a drawing, not evidence');
  for (const s of sources) {
    if (!ID.test(s.id ?? '') || sourceIds.has(s.id)) say(`source ids must be lowercase and unique (${s.id})`);
    sourceIds.add(s.id);
    if (!s.label || !s.locator) say(`source ${s.id}: label and locator (the file, path or document read) are required`);
    if (!['record', 'anecdote'].includes(s.kind)) say(`source ${s.id}: kind must be record or anecdote`);
    if (!DATE.test(s.observedAt ?? '')) say(`source ${s.id}: observedAt is required (when it was read)`);
    if (s.href != null && !/^https?:\/\/[^\s<>"']+$/i.test(s.href)) say(`source ${s.id}: href must be HTTP(S); local citations belong in locator`);
  }
  const cited = (what, refs) => {
    if (!Array.isArray(refs) || !refs.length) say(`${what}: sourceRefs is required. No source, no box and no arrow`);
    else for (const ref of refs) if (!sourceIds.has(ref)) say(`${what}: sourceRefs names an unknown source ${ref}`);
  };
  const byId = {};
  for (const e of elements) {
    if (!ID.test(e.id ?? '') || byId[e.id]) say(`element ids must be lowercase and unique (${e.id})`);
    byId[e.id] = e;
    if (!C4_KINDS.includes(e.kind)) say(`${e.id}: kind must be one of ${C4_KINDS.join(', ')}`);
    if (!e.name || e.name.length > C4_LIMITS.name) say(`${e.id}: name is required, at most ${C4_LIMITS.name} characters`);
    if (!e.description || e.description.length > C4_LIMITS.description) say(`${e.id}: description is required, at most ${C4_LIMITS.description} characters on the box (put the long form in detail)`);
    if (e.tech && e.tech.length > C4_LIMITS.tech) say(`${e.id}: tech is at most ${C4_LIMITS.tech} characters`);
    if (e.planned && !e.tag) say(`${e.id}: a planned element needs tag, the ticket or decision that plans it`);
    cited(e.id, e.sourceRefs);
  }
  for (const e of elements) if (e.parent !== undefined && !byId[e.parent]) say(`${e.id}: parent ${e.parent} does not exist`);
  relationships.forEach((r, i) => {
    const name = `relationship ${i + 1} (${r.from} -> ${r.to})`;
    if (!byId[r.from] || !byId[r.to]) { say(`${name}: names a missing element`); return; }
    if (r.from === r.to) say(`${name}: an element cannot relate to itself`);
    if (!r.label) say(`${name}: label is required. Say what flows, not "uses"`);
    cited(name, r.sourceRefs);
  });
  const system = byId[model.system];
  if (!system || system.kind !== 'system') say('system must name the element of kind system that the views are about');
  if (!views.length) say('views[] is required');
  if (views.length && views[0].level !== 'context') say('the first view must be the System context view: every drill-down starts there');
  const viewIds = new Set();
  for (const v of views) {
    const name = `view ${v.id}`;
    if (!ID.test(v.id ?? '') || viewIds.has(v.id)) say(`view ids must be lowercase and unique (${v.id})`);
    viewIds.add(v.id);
    if (!C4_LEVELS.includes(v.level)) { say(`${name}: level must be one of ${C4_LEVELS.join(', ')}`); continue; }
    if (!Array.isArray(v.rows) || !v.rows.length || v.rows.some(r => !Array.isArray(r) || !r.length)) { say(`${name}: rows[][] is required, top to bottom`); continue; }
    if (v.rows.some(r => r.length > C4_LIMITS.columns)) say(`${name}: at most ${C4_LIMITS.columns} boxes in a row; add a row`);
    const ids = viewElements(v), seen = new Set();
    for (const id of ids) {
      if (!byId[id]) say(`${name}: ${id} is not an element`);
      if (seen.has(id)) say(`${name}: ${id} appears twice`);
      seen.add(id);
    }
    if (ids.some(id => !byId[id])) continue;
    const scope = byId[v.scope];
    if (v.level === 'context') {
      if (v.scope !== model.system || !seen.has(model.system)) say(`${name}: a context view has scope ${model.system} and shows it as one box`);
      for (const id of ids) if (!['person', 'system', 'external'].includes(byId[id].kind)) say(`${name}: ${id} is a ${byId[id].kind}; a context view shows people and whole systems only`);
    }
    if (v.level === 'container') {
      if (v.scope !== model.system) say(`${name}: a container view has scope ${model.system}`);
      if (seen.has(model.system)) say(`${name}: the system is the boundary here, not a box`);
      if (!ids.some(id => byId[id].parent === v.scope)) say(`${name}: no element has parent ${v.scope}; a container view shows what runs inside the system`);
      for (const id of ids) if (byId[id].kind === 'component') say(`${name}: ${id} is a component; it belongs on a component view`);
    }
    if (v.level === 'component') {
      if (!scope || !['container', 'store', 'queue'].includes(scope.kind)) say(`${name}: a component view has scope set to one container`);
      else if (!views.some(o => o.level === 'container' && viewElements(o).includes(v.scope))) say(`${name}: its container ${v.scope} is on no container view, so nothing drills down to it`);
      if (!ids.some(id => byId[id].kind === 'component' && byId[id].parent === v.scope)) say(`${name}: no component has parent ${v.scope}`);
    }
    if (v.level === 'deployment' && !v.groups?.length) say(`${name}: a deployment view needs groups[], one per place the parts run`);
    for (const g of v.groups ?? []) {
      if (!g.label || !Array.isArray(g.members) || !g.members.length) say(`${name}: every group needs a label and members`);
      for (const m of g.members ?? []) if (!seen.has(m)) say(`${name}: group ${g.label} names ${m}, which is not on this view`);
      cited(`${name}: group ${g.label}`, g.sourceRefs);
    }
    const rels = viewRelationships(model, v), linked = new Set(rels.flatMap(r => [r.from, r.to]));
    for (const id of ids) if (!linked.has(id)) say(`${name}: ${id} has no relationship on this view. A box with no line is a list item; relate it or leave it out`);
    const L = c4Layout(model, v);
    for (const g of L.boundaries) for (const id of ids) {
      if (!g.members.includes(id) && g.spans.some(span => overlap(span, L.boxes[id]))) say(`${name}: the ${g.label} boundary would enclose ${id}, which is not a member. Put members in their own rows or pad a row with null`);
    }
    for (const e of c4Edges(model, v, L)) for (const id of ids) {
      if (id !== e.rel.from && id !== e.rel.to && crosses({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }, L.boxes[id])) say(`${name}: the line ${e.rel.from} -> ${e.rel.to} passes behind ${id}. Reorder the rows or pad a row with null`);
    }
  }
  if (views.filter(v => v.level === 'context').length > 1) say('one System context view only');
  for (const g of model.gaps ?? []) if (!g.claim || !g.reason) say('every gap needs claim (what was not drawn or not verified) and reason');
  if (problems.length) throw new Error('Invalid C4 model:\n- ' + problems.join('\n- '));
  return true;
}

/** Which view a box opens: the system opens its container view, a container its component view. */
export function drillTarget(model, view, elementId) {
  if (view.level === 'context' && elementId === model.system) return model.views.find(v => v.level === 'container') ?? null;
  if (view.level === 'container') return model.views.find(v => v.level === 'component' && v.scope === elementId) ?? null;
  return null;
}
const viewTitle = (model, view) => {
  const byId = Object.fromEntries(model.elements.map(e => [e.id, e]));
  return view.title ?? (view.level === 'component' ? `Components of ${byId[view.scope].name}` : LEVEL_NAME[view.level]);
};
const navLabel = (model, view) => {
  const byId = Object.fromEntries(model.elements.map(e => [e.id, e]));
  return view.level === 'component' ? `Components: ${byId[view.scope].name}` : (view.navLabel ?? LEVEL_NAME[view.level]);
};

function shape(e, b) {
  if (e.kind === 'store') {
    const ry = 9;
    return `<path class="c4-box" d="M${b.x} ${b.y + ry} a${b.w / 2} ${ry} 0 0 1 ${b.w} 0 v${b.h - ry * 2} a${b.w / 2} ${ry} 0 0 1 ${-b.w} 0 z"/>`
      + `<path class="c4-box-lid" d="M${b.x} ${b.y + ry} a${b.w / 2} ${ry} 0 0 0 ${b.w} 0"/>`;
  }
  if (e.kind === 'person') return `<circle class="c4-box" cx="${b.cx}" cy="${b.y - 4}" r="15"/><rect class="c4-box" x="${b.x}" y="${b.y + 8}" width="${b.w}" height="${b.h - 8}" rx="22"/>`;
  return `<rect class="c4-box" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${e.kind === 'queue' ? 34 : 8}"/>`;
}

export function renderC4Svg(model, view, { id = 'c4' } = {}) {
  const L = c4Layout(model, view), byId = Object.fromEntries(model.elements.map(e => [e.id, e]));
  const ids = viewElements(view), edges = c4Edges(model, view, L);
  const boundaries = L.boundaries.map(g => `<g class="c4-boundary"><path d="${g.d}"/><text x="${g.spans.at(-1).x + 12}" y="${g.spans.at(-1).y + g.spans.at(-1).h - 10}">${esc(g.label)}</text></g>`).join('');
  const lines = edges.map(e => `<line class="c4-edge${e.rel.async ? ' c4-async' : ''}" x1="${e.x1.toFixed(1)}" y1="${e.y1.toFixed(1)}" x2="${e.x2.toFixed(1)}" y2="${e.y2.toFixed(1)}" marker-end="url(#${esc(id)}-${esc(view.id)}-arrow)"/>`).join('');
  // Number badges sit on the line; a badge moves along its line until it is clear of the others. The words go
  // beside the badge only where they fit clear of every box and every other label; the list below always has them.
  const placed = [];
  const badges = edges.map(e => {
    let at;
    for (const t of [0.5, 0.36, 0.64, 0.26, 0.74]) {
      at = { x: e.x1 + (e.x2 - e.x1) * t, y: e.y1 + (e.y2 - e.y1) * t };
      if (!placed.some(p => Math.hypot(p.x - at.x, p.y - at.y) < 30)) break;
    }
    placed.push(at);
    return { e, at };
  });
  const taken = [...ids.map(i => L.boxes[i]), ...placed.map(p => ({ x: p.x - 13, y: p.y - 13, w: 26, h: 26 }))];
  const labels = badges.map(({ e, at }, i) => {
    const w = e.rel.label.length * 6.3 + 8, own = taken[ids.length + i];
    // right of the badge first, then left of it
    const rect = [{ x: at.x + 15, y: at.y - 9, w, h: 18 }, { x: at.x - 15 - w, y: at.y - 9, w, h: 18 }]
      .find(r => r.x > 4 && r.x + r.w < L.width - 4 && !taken.some(b => b !== own && overlap(r, b)));
    if (rect) taken.push(rect);
    return `<g class="c4-badge"><circle cx="${at.x.toFixed(1)}" cy="${at.y.toFixed(1)}" r="11"/><text class="c4-num" x="${at.x.toFixed(1)}" y="${(at.y + 4).toFixed(1)}" text-anchor="middle">${e.rel.n}</text>`
      + (rect ? `<text class="c4-elabel" x="${(rect.x > at.x ? at.x + 17 : at.x - 17).toFixed(1)}" y="${(at.y + 4).toFixed(1)}"${rect.x > at.x ? '' : ' text-anchor="end"'}>${esc(e.rel.label)}</text>` : '') + '</g>';
  }).join('');
  const nodes = ids.map(elementId => {
    const e = byId[elementId], b = L.boxes[elementId], target = drillTarget(model, view, elementId);
    const top = e.kind === 'person' ? b.y + 8 : b.y, h = e.kind === 'person' ? b.h - 8 : b.h;
    const name = wrap(e.name, 23, 2), meta = wrap(`[${KIND_LABEL[e.kind]}${e.tech ? ': ' + e.tech : ''}]`, 34, 2), desc = wrap(e.description, 31, 3);
    const tail = e.planned ? `Planned · ${e.tag}` : target ? OPEN[target.level] : '';
    const total = name.length * 19 + meta.length * 14 + 4 + desc.length * 16 + (tail ? 20 : 0);
    let y = top + (h - total) / 2 + 14;
    const text = [];
    for (const line of name) { text.push(`<text class="c4-name" x="${b.cx}" y="${y.toFixed(1)}" text-anchor="middle">${esc(line)}</text>`); y += 19; }
    for (const line of meta) { text.push(`<text class="c4-meta" x="${b.cx}" y="${(y - 2).toFixed(1)}" text-anchor="middle">${esc(line)}</text>`); y += 14; }
    y += 4;
    for (const line of desc) { text.push(`<text class="c4-desc" x="${b.cx}" y="${y.toFixed(1)}" text-anchor="middle">${esc(line)}</text>`); y += 16; }
    if (tail) text.push(`<text class="${target && !e.planned ? 'c4-open' : 'c4-plan'}" x="${b.cx}" y="${(y + 4).toFixed(1)}" text-anchor="middle">${esc(tail)}</text>`);
    const cls = ['c4-node', `c4-${e.kind}`, e.planned && 'c4-planned'].filter(Boolean).join(' ');
    const body = `<g class="${cls}">${shape(e, b)}${text.join('')}</g>`;
    // The same destination is a real link in the level bar and the element table; this one is the pointer shortcut.
    return target ? `<a href="#${esc(id)}-${esc(target.id)}" tabindex="-1" aria-hidden="true">${body}</a>` : body;
  }).join('');
  const rels = edges.length, count = kind => ids.filter(i => byId[i].kind === kind).length;
  const aria = `${viewTitle(model, view)} diagram: ${plural(ids.length, 'element')}${count('person') ? `, ${plural(count('person'), 'person', 'people')}` : ''}, ${plural(rels, 'relationship')}. The numbered list after the diagram gives every relationship in words.`;
  return `<svg class="c4-diagram" viewBox="0 0 ${L.width} ${L.height}" style="min-width:${Math.round(L.width * MIN_SCALE)}px;max-width:${L.width}px" role="img" aria-label="${esc(aria)}">`
    + `<defs><marker id="${esc(id)}-${esc(view.id)}-arrow" class="c4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>`
    + boundaries + lines + nodes + labels + '</svg>';
}

function refLinks(id, refs, sources) {
  return refs.map(ref => `<a class="c4-ref" href="#${esc(id)}-source-${esc(ref)}" title="${esc(sources[ref].label)}">S${sources[ref].n}</a>`).join('');
}

function renderLevel(model, view, { id }) {
  const byId = Object.fromEntries(model.elements.map(e => [e.id, e]));
  const sources = Object.fromEntries(model.sources.map((s, i) => [s.id, { ...s, n: i + 1 }]));
  const levelId = `${id}-${view.id}`, ids = viewElements(view), rels = viewRelationships(model, view);
  const relList = rels.map(r => `<li><span class="c4-rel"><strong>${esc(byId[r.from].name)}</strong> to <strong>${esc(byId[r.to].name)}</strong>: ${esc(r.label)}${r.tech ? ` <span class="c4-tech">${esc(r.tech)}</span>` : ''}${r.async ? ' <span class="c4-tech">asynchronous</span>' : ''}</span> <span class="c4-refs">${refLinks(id, r.sourceRefs, sources)}</span></li>`).join('');
  const rows = ids.map(elementId => {
    const e = byId[elementId], target = drillTarget(model, view, elementId);
    const more = [e.detail && esc(e.detail), e.planned && `Planned, not running: ${esc(e.tag)}.`,
      ...(e.roadmapItems ?? []).map(item => `On the roadmap: <a href="#${esc(item.id)}">${esc(item.title)}</a>.`),
      target && `<a href="#${esc(id)}-${esc(target.id)}">${OPEN[target.level]} of ${esc(e.name)}</a>`].filter(Boolean).join(' ');
    return `<tr><th scope="row">${esc(e.name)}</th><td>${esc(KIND_LABEL[e.kind])}${e.tech ? `<small>${esc(e.tech)}</small>` : ''}</td><td>${esc(e.description)}${more ? `<small>${more}</small>` : ''}</td><td class="c4-refs">${refLinks(id, e.sourceRefs, sources)}</td></tr>`;
  }).join('');
  return `<section class="c4-level" id="${esc(levelId)}" data-c4-level="${esc(view.level)}" aria-labelledby="${esc(levelId)}-heading">`
    + `<h3 id="${esc(levelId)}-heading">${esc(viewTitle(model, view))}</h3>`
    + `<p class="c4-question">${esc(view.question ?? LEVEL_QUESTION[view.level])}</p>`
    + `<figure class="c4-figure"><div class="c4-scroll" role="region" aria-label="${esc(viewTitle(model, view))} diagram. Scrolls sideways on a narrow screen." tabindex="0">${renderC4Svg(model, view, { id })}</div>`
    + `<p class="c4-hint">Scroll the diagram sideways to see all of it. The list below says the same in words.</p>`
    + (view.note ? `<figcaption>${esc(view.note)}</figcaption>` : '') + '</figure>'
    + (view.groups?.length ? `<div class="c4-key"><h4>Where each part runs</h4><ul class="c4-places">${view.groups.map(g =>
      `<li><span><strong>${esc(g.label)}</strong>: ${g.members.map(m => esc(byId[m].name)).join(', ')}</span> <span class="c4-refs">${refLinks(id, g.sourceRefs, sources)}</span></li>`).join('')}</ul></div>` : '')
    + `<div class="c4-key"><h4>Relationships, by number</h4><ol class="c4-rels">${relList}</ol></div>`
    + `<details class="c4-elements"><summary>${plural(ids.length, 'element')} on this diagram, with sources</summary>`
    + `<div class="c4-table-region" role="region" aria-label="${esc(viewTitle(model, view))} elements" tabindex="0"><table class="c4-table"><thead><tr><th scope="col">Element</th><th scope="col">Kind</th><th scope="col">What it does</th><th scope="col">Sources</th></tr></thead><tbody>${rows}</tbody></table></div></details>`
    + '</section>';
}

/** Counts for the handoff report. */
export function summarizeC4(model) {
  return {
    observedOn: model.observedOn, sources: model.sources.length, gaps: (model.gaps ?? []).length,
    views: model.views.map(v => ({ id: v.id, level: v.level, elements: viewElements(v).length, relationships: viewRelationships(model, v).length })),
  };
}

export function renderC4(model, { id = 'architecture', title = 'Architecture', lede = '', carried = false, maxAgeDays } = {}) {
  validateC4(model);
  if (!ID.test(id)) throw new Error('A C4 section needs a lowercase id');
  const byId = Object.fromEntries(model.elements.map(e => [e.id, e]));
  const sources = Object.fromEntries(model.sources.map((s, i) => [s.id, { ...s, n: i + 1 }]));
  const block = { id: `${id}-c4`, kind: 'architecture', observedOn: model.observedOn.slice(0, 10), label: title, family: `c4-${id}`, carried };
  const nav = `<nav class="c4-levels" aria-label="Diagram level"><ol>${model.views.map((v, i) => `<li><a href="#${esc(id)}-${esc(v.id)}"${i === 0 ? ' aria-current="true"' : ''}>${esc(navLabel(model, v))}</a></li>`).join('')}</ol></nav>`;
  const gaps = (model.gaps ?? []).length ? `<section class="c4-gaps" aria-labelledby="${esc(id)}-gaps-heading"><h3 id="${esc(id)}-gaps-heading">Not drawn, and why</h3><ul>${model.gaps.map(g =>
    `<li><strong>${esc(g.claim)}</strong> ${esc(g.reason)} <span class="c4-refs">${refLinks(id, g.sourceRefs ?? [], sources)}</span></li>`).join('')}</ul></section>` : '';
  const sourceList = `<section class="c4-sources" aria-labelledby="${esc(id)}-sources-heading"><h3 id="${esc(id)}-sources-heading">Sources</h3>`
    + `<p>Every box and arrow above cites what it was read from. A record is a file, configuration or tracker entry; an anecdote is a note or recollection and is marked.</p><ol>${model.sources.map(s =>
      `<li id="${esc(id)}-source-${esc(s.id)}"><strong>${s.href ? `<a href="${esc(s.href)}" rel="noreferrer">${esc(s.label)}</a>` : esc(s.label)}</strong> <code>${esc(s.locator)}</code>`
      + `<small>${esc(s.kind)}${s.kind === 'anecdote' ? ', not a record' : ''}${s.revision ? ` · revision ${esc(s.revision)}` : ''} · read ${esc(s.observedAt.slice(0, 10))}</small></li>`).join('')}</ol></section>`;
  const embedded = JSON.stringify(model).replace(/</g, '\\u003c');
  return `<section class="c4-section"${freshnessAttributes(block, { maxAgeDays })} aria-labelledby="${esc(id)}-heading">`
    + `<div class="rm-structure-heading"><h2 id="${esc(id)}-heading">${esc(title)}</h2><p>${esc(byId[model.system].name)}, drawn from ${plural(model.sources.length, 'source')}.</p></div>`
    + renderFreshnessBadge(block)
    + (lede ? `<p class="c4-lede">${esc(lede)}</p>` : '') + nav
    + model.views.map(v => renderLevel(model, v, { id })).join('')
    + `<p class="c4-legend" aria-hidden="true"><span><i class="c4-sw c4-sw-person"></i>Person</span><span><i class="c4-sw c4-sw-inside"></i>Inside the system</span><span><i class="c4-sw c4-sw-store"></i>Data store</span><span><i class="c4-sw c4-sw-outside"></i>Outside it</span><span><i class="c4-sw c4-sw-planned"></i>Planned</span><span><i class="c4-sw c4-sw-async"></i>Asynchronous</span></p>`
    + gaps + sourceList
    + `<script type="application/json" id="${esc(id)}-c4-model" data-c4-model>${embedded}</script>`
    + '</section>';
}

/** A C4 model as its own view: one tab beside the existing ones. Declare `id` in the manifest's `architectureViews`. */
export function renderC4View(model, { id = 'architecture', tabLabel = 'Architecture', ...options } = {}) {
  if (!ID.test(id)) throw new Error('A C4 view needs a lowercase id');
  return {
    tab: `<a id="tab-${id}" href="#view-${id}">${esc(tabLabel)}</a>`,
    view: `<section id="view-${id}" data-view="${id}" data-c4-view="${id}" aria-labelledby="tab-${id}" tabindex="0">${renderC4(model, { id, title: tabLabel, ...options })}${c4Script}</section>`,
  };
}

/** Recover the model a page carries, so a refresh starts from the saved view instead of redrawing it. */
export function readC4Model(html, id = 'architecture') {
  const match = html.match(new RegExp(`<script\\b(?=[^>]*\\bid="${id}-c4-model")(?=[^>]*\\btype="application/json")[^>]*>([\\s\\S]*?)</script>`));
  return match ? JSON.parse(match[1]) : null;
}

/** Shows one level at a time; a box, the level bar or a deep link opens a level. */
export const c4Script = '<script>(()=>{document.querySelectorAll(".c4-section:not([data-c4-ready])").forEach(sec=>{sec.dataset.c4Ready="1";const levels=[...sec.querySelectorAll(".c4-level")],links=[...sec.querySelectorAll(".c4-levels a")];if(!levels.length)return;'
  + 'const centre=lvl=>{const sc=lvl.querySelector(".c4-scroll");if(!sc||!sc.clientWidth)return;const over=sc.scrollWidth>sc.clientWidth+1;sc.parentNode.classList.toggle("c4-overflows",over);if(over&&!sc.dataset.c4Centred){sc.dataset.c4Centred="1";sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;}};const again=()=>{const lvl=levels.find(l=>!l.hidden);if(lvl)centre(lvl);};document.addEventListener("roadmap:viewchange",again);window.addEventListener("resize",again);const show=(lvl,focus)=>{levels.forEach(l=>{l.hidden=l!==lvl;});centre(lvl);links.forEach(a=>{if(a.getAttribute("href")==="#"+lvl.id)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");});if(focus){const h=lvl.querySelector("h3");h.tabIndex=-1;h.focus({preventScroll:true});sec.querySelector(".c4-levels").scrollIntoView({block:"nearest"});}};'
  + 'const owner=el=>{const lvl=el&&el.closest&&el.closest(".c4-level");return lvl&&sec.contains(lvl)?lvl:null;};'
  + 'const fromHash=()=>{let t=null;try{t=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}const lvl=owner(t);if(lvl)show(lvl);return!!lvl;};'
  + 'sec.addEventListener("click",ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;const a=ev.target.closest("a[href^=\\"#\\"]");if(!a)return;const t=document.getElementById(a.getAttribute("href").slice(1)),lvl=owner(t);if(!lvl)return;if(t===lvl){ev.preventDefault();show(lvl,true);try{history.pushState(null,"","#"+lvl.id);}catch(e){}}else show(lvl);});'
  + 'window.addEventListener("hashchange",fromHash);sec.classList.add("c4-live");if(!fromHash())show(levels[0]);});})();</script>';

/** A standalone page on the skill's default tokens, for a project with no hub to put the view in. */
export function renderC4Page(model, { title = 'Architecture', lede = '' } = {}) {
  const asset = name => readFileSync(new URL(`../assets/${name}`, import.meta.url), 'utf8');
  const section = renderC4(model, { title, lede });
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>`
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap">'
    + `<style>${asset('progress-shell.css')}${asset('roadmap-structure.css')}${asset('freshness.css')}${asset('c4.css')}body{margin:0}</style></head>`
    + `<body><div class="roadmap-shell"><main class="rm-container">${renderFreshnessStrip()}${section}</main></div>${c4Script}${freshnessScript}</body></html>`;
}

if (isMain(import.meta.url)) {
  try {
    const [input, output] = process.argv.slice(2);
    if (!input || !output) throw new Error('Usage: node render-c4.mjs MODEL.json OUT.html');
    const model = JSON.parse(readFileSync(input, 'utf8'));
    writeFileSync(output, renderC4Page(model, { title: model.title ?? 'Architecture', lede: model.lede ?? '' }));
    console.log(JSON.stringify({ written: fileURLToPath(new URL(output, `file://${process.cwd()}/`)), ...summarizeC4(model) }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
