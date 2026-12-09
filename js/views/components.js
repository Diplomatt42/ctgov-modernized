// Shared UI helpers. All markup is built from escaped strings.
import { freshness } from '../engine/freshness.js';
import { VERDICTS } from '../engine/eligibility.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const STATUS_LABEL = {
  recruiting: 'Recruiting', not_yet_recruiting: 'Not yet recruiting', active_not_recruiting: 'Active, not recruiting',
  completed: 'Completed', suspended: 'Suspended', terminated: 'Terminated', closed: 'Closed',
};
export const SPONSOR_TYPE_LABEL = { industry: 'Industry', academic: 'Academic / hospital', nih: 'NIH / federal', other: 'Other / nonprofit' };
export const CATEGORY_LABEL = { clinical: 'Clinical', demographic: 'Demographic', biometric: 'Biometric (labs)', treatment_history: 'Treatment history', administrative: 'Administrative' };

export function statusBadge(status, studyType = null) {
  if (studyType === 'expanded_access' && status === 'recruiting') return '<span class="badge badge-ok"><span class="dot" aria-hidden="true"></span>Available</span>';
  const cls = { recruiting: 'ok', not_yet_recruiting: 'info', active_not_recruiting: 'muted', completed: 'muted', suspended: 'warn', terminated: 'warn', closed: 'muted' }[status] || 'muted';
  return `<span class="badge badge-${cls}"><span class="dot" aria-hidden="true"></span>${esc(STATUS_LABEL[status] || status)}</span>`;
}

export function freshnessBadge(lastVerified, today, { long = false, status = 'recruiting' } = {}) {
  const f = freshness(lastVerified, today, status);
  const text = long ? f.label : f.short;
  const icon = { fresh: '●', aging: '◐', stale: '▲', unknown: '▲', closed: '■' }[f.level];
  const title = lastVerified ? `Sponsor last confirmed this record on ${fmtDate(lastVerified)}` : 'The sponsor has never confirmed this record';
  return `<span class="fresh fresh-${f.level}" title="${esc(title)}"><span aria-hidden="true">${icon}</span> ${esc(text)}</span>`;
}

export function verdictBadge(v) {
  return `<span class="verdict verdict-${v}">${esc(VERDICTS[v].label)}</span>`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fmtDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
export function fmtMiles(d) {
  if (d == null) return '—';
  return d < 10 ? `${d.toFixed(1)} mi` : `${Math.round(d).toLocaleString()} mi`;
}
export function slotsText(n, waitlist = null) {
  if (n === null || n === undefined) return '<span class="muted">Not reported</span>';
  if (n === 0) return `<span class="slots slots-0">0 open</span>${waitlist === true ? ' <span class="wl">Waitlist open</span>' : waitlist === false ? ' <span class="hint inline">no waitlist</span>' : ''}`;
  if (n <= 3) return `<span class="slots slots-low">${n} open</span>`;
  return `<span class="slots">${n} open</span>`;
}
export function contactCheck(check) {
  if (!check) return '';
  if (check.result === 'ok') return `<span class="chk chk-ok" title="Automated check on ${esc(fmtDate(check.checked_on))}">✓ Contact check passed</span>`;
  return `<span class="chk chk-bad">▲ ${check.result === 'bounced' ? 'Email bounced' : 'Phone not answered'} ${esc(fmtDate(check.checked_on))} · sponsor notified</span>`;
}
export const STUDY_TYPE_LABEL = { interventional: 'Interventional', observational: 'Observational', expanded_access: 'Expanded access' };
export function dataNav(active) {
  const items = [['api', 'API and standards'], ['library', 'Criteria library']];
  return `<nav class="subnav" aria-label="Open data">${items.map(([k, l]) => `<a href="#${k}" class="${k === active ? 'active' : ''}" ${k === active ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>`;
}
export function matchNote(m, ctx) {
  if (!m || !m.match) return '';
  const node = ctx.conditionByCode[m.code];
  if (m.match === 'broader') return `<span class="match match-broader" title="This trial is registered under a broader condition that includes your search">Broader trial · ${esc(node ? node.label : m.code)}</span>`;
  if (m.match === 'narrower') return `<span class="match match-narrower">More specific · ${esc(node ? node.label : m.code)}</span>`;
  return `<span class="match match-exact">Exact match</span>`;
}
export function conditionLabels(trial, ctx) {
  return trial.conditions.map((c) => (ctx.conditionByCode[c] ? ctx.conditionByCode[c].label : c));
}
export function code(s) { return `<code class="code">${esc(s)}</code>`; }

export function section(id, title, body, { open = true, focus = false, sub = '' } = {}) {
  return `<details class="sec${focus ? ' sec-focus' : ''}" id="sec-${id}" ${open ? 'open' : ''}>
    <summary><h2>${esc(title)}</h2>${sub ? `<span class="sec-sub">${sub}</span>` : ''}</summary>
    <div class="sec-body">${body}</div></details>`;
}
