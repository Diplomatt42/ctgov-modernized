// Public compliance dashboard (rec. 4.1): per sponsor, what is on time and what is overdue.
import { freshness, daysBetween } from './freshness.js';

const OPEN = new Set(['recruiting', 'not_yet_recruiting']);
export const REGISTRATION_GRACE_DAYS = 21;

/** Issues on one trial, as a list of { type, detail }. */
export function trialIssues(t, today = new Date()) {
  const issues = [];
  const f = freshness(t.last_verified, today, t.status);
  if (f.level === 'aging') issues.push({ type: 'overdue', detail: `Confirmation overdue (last confirmed ${f.days} days ago)` });
  if (f.level === 'stale' || f.level === 'unknown') issues.push({ type: 'unverified', detail: f.level === 'unknown' ? 'Never confirmed' : `Unverified (last confirmed ${f.days} days ago)` });
  const badContacts = t.sites.filter((s) => OPEN.has(s.status) && (!s.contact_name || (s.contact_check && s.contact_check.result !== 'ok')));
  if (badContacts.length) issues.push({ type: 'contacts', detail: `${badContacts.length} open site${badContacts.length > 1 ? 's' : ''} with a contact that failed the automated check`, count: badContacts.length });
  const r = t.registration;
  if (r && r.first_enrolled_on && r.registered_on) {
    const late = daysBetween(r.first_enrolled_on, new Date(r.registered_on + 'T00:00:00'));
    if (late > REGISTRATION_GRACE_DAYS) issues.push({ type: 'late_registration', detail: `Registered ${late} days after the first participant enrolled` });
  }
  if (t.results && !t.results.posted_on && daysBetween(t.results.due_on, today) > 0) {
    issues.push({ type: 'results_overdue', detail: `Results overdue by ${daysBetween(t.results.due_on, today)} days` });
  }
  if (t.protocol && t.protocol.criteria_complete === false) issues.push({ type: 'criteria_incomplete', detail: 'Criteria not attested as the complete protocol list' });
  return issues;
}

export function sponsorCompliance(trials, sponsors, today = new Date()) {
  const rows = sponsors.map((s) => ({ sponsor: s, trials: 0, open: 0, confirmed: 0, overdue: 0, unverified: 0, contacts: 0, late_registration: 0, results_due: 0, results_overdue: 0, criteria_incomplete: 0, flagged: [] }));
  const by = Object.fromEntries(rows.map((r) => [r.sponsor.id, r]));
  for (const t of trials) {
    const r = by[t.sponsor_id]; if (!r) continue;
    r.trials += 1;
    const f = freshness(t.last_verified, today, t.status);
    if (f.level !== 'closed') { r.open += 1; if (f.level === 'fresh') r.confirmed += 1; }
    if (t.results) r.results_due += 1;
    const issues = trialIssues(t, today);
    for (const i of issues) r[i.type] += i.type === 'contacts' ? i.count : 1;
    const hard = issues.filter((i) => i.type !== 'criteria_incomplete'); // shown on the record, not counted against the sponsor here
    if (hard.length) r.flagged.push({ trial: t, issues: hard });
  }
  for (const r of rows) r.on_cycle_pct = r.open ? Math.round((100 * r.confirmed) / r.open) : null;
  return rows.filter((r) => r.trials > 0);
}

export function registryTotals(rows) {
  const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
  const open = sum('open');
  return { sponsors: rows.length, trials: sum('trials'), open, confirmed: sum('confirmed'), overdue: sum('overdue'), unverified: sum('unverified'),
    contacts: sum('contacts'), late_registration: sum('late_registration'), results_overdue: sum('results_overdue'), results_due: sum('results_due'),
    on_cycle_pct: open ? Math.round((100 * sum('confirmed')) / open) : null };
}
