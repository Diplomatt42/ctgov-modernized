// Faceted search over trials. Pure function: (trials, query, ctx) → rows.
import { nearestSite } from './geo.js';
import { freshness } from './freshness.js';

export const OPEN_STATUSES = ['recruiting', 'not_yet_recruiting'];
const OPEN_SITE = new Set(OPEN_STATUSES);
export const ALL_STATUSES = ['recruiting', 'not_yet_recruiting', 'active_not_recruiting', 'completed', 'suspended', 'terminated'];

export function ageBounds(trial) {
  let min = 0; let max = 120;
  for (const c of trial.eligibility) {
    if (c.concept !== 'age' || c.kind !== 'must') continue;
    if (c.operator === '>=') min = Math.max(min, c.value);
    if (c.operator === '<=') max = Math.min(max, c.value);
    if (c.operator === 'between') { min = Math.max(min, c.value); max = Math.min(max, c.value2); }
  }
  return { min, max };
}
export function trialSex(trial) {
  const c = trial.eligibility.find((e) => e.concept === 'sex' && e.kind === 'must' && e.operator === '=');
  return c ? c.value : trial.sex || 'all';
}
export function openSlots(trial) {
  const open = trial.sites.filter((s) => OPEN_STATUSES.includes(s.status));
  const known = open.filter((s) => typeof s.slots_open === 'number');
  if (!known.length) return null;
  return known.reduce((a, s) => a + s.slots_open, 0);
}

/**
 * query: { condition, includeBroader, drug, text, includeClosed, statuses[], phases[], place{lat,lng},
 *          radius, age, ageMin, ageMax, sex, healthy, sponsorTypes[], confirmedOnly, hasSlots, waitlistOk,
 *          remoteScreening, localLabs, travelSupport,
 *          studyTypes[], settings[], lines[], biomarkers[], sponsor, site }
 */
export function filterTrials(trials, query, ctx) {
  const { taxonomy, today = new Date(), conditionByCode = {}, drugById = {} } = ctx;
  const q = query || {};
  const statuses = q.includeClosed ? ALL_STATUSES : (q.statuses && q.statuses.length ? q.statuses : OPEN_STATUSES);
  const text = (q.text || '').trim().toLowerCase();
  const rows = [];
  for (const t of trials) {
    if (!statuses.includes(t.status)) continue;
    let conditionMatch = null;
    if (q.condition) {
      conditionMatch = taxonomy.matchCondition(t.conditions, q.condition, { includeBroader: q.includeBroader !== false });
      if (!conditionMatch.match) continue;
    }
    if (q.drug && !t.drugs.includes(q.drug)) continue;
    if (text) {
      const hay = [t.plain_title, t.technical_title, t.id, t.sponsor,
        ...t.conditions.flatMap((c) => { const n = conditionByCode[c]; return n ? [n.label, ...n.synonyms] : [c]; }),
        ...t.drugs.flatMap((d) => { const x = drugById[d]; return x ? [x.generic, ...x.codes, x.brand || ''] : [d]; }),
      ].join(' ').toLowerCase();
      if (!text.split(/\s+/).every((w) => hay.includes(w))) continue;
    }
    if (q.phases && q.phases.length && !q.phases.includes(t.phase)) continue;
    if (q.sponsorTypes && q.sponsorTypes.length && !q.sponsorTypes.includes(t.sponsor_type)) continue;
    if (q.healthy && !t.accepts_healthy_volunteers) continue;
    if (q.sex && q.sex !== 'all') { const s = trialSex(t); if (s !== 'all' && s !== q.sex) continue; }
    if (q.age != null) {
      const b = ageBounds(t);
      if (q.age < b.min || q.age > b.max) continue;
    } else if (q.ageMin != null || q.ageMax != null) {
      const b = ageBounds(t);
      const lo = q.ageMin ?? 0; const hi = q.ageMax ?? 120;
      if (b.max < lo || b.min > hi) continue;
    }
    if (q.studyTypes && q.studyTypes.length && !q.studyTypes.includes(t.study_type)) continue;
    if (q.settings && q.settings.length && !(q.settings.includes(t.setting) || t.setting === 'any')) continue;
    if (q.lines && q.lines.length && !(q.lines.includes(t.line_of_therapy) || t.line_of_therapy === 'any' || !t.line_of_therapy)) continue;
    if (q.biomarkers && q.biomarkers.length && !q.biomarkers.some((b) => t.biomarkers.includes(b))) continue;
    if (q.sponsor && t.sponsor_id !== q.sponsor) continue;
    if (q.site && !t.sites.some((s) => s.site_id === q.site)) continue;
    const fresh = freshness(t.last_verified, today, t.status);
    if (q.confirmedOnly && fresh.level !== 'fresh') continue;
    const slots = openSlots(t);
    const waitlist = t.sites.some((s) => OPEN_SITE.has(s.status) && s.waitlist === true);
    if (q.hasSlots && !(slots > 0) && !(q.waitlistOk && waitlist)) continue;
    if (q.remoteScreening && !(t.access && t.access.remote_screening)) continue;
    if (q.localLabs && !(t.access && t.access.local_labs)) continue;
    if (q.travelSupport && !(t.access && t.access.travel_support)) continue;
    const nearest = q.place ? nearestSite(t.sites, q.place) : null;
    if (q.place && q.radius && (!nearest || nearest.distance > q.radius)) continue;
    rows.push({ trial: t, conditionMatch, nearest, slots, waitlist, fresh });
  }
  return rows;
}

export function sortRows(rows, key = 'relevance', dir = 1) {
  const rank = { exact: 0, narrower: 1, broader: 2 };
  const statusRank = { recruiting: 0, not_yet_recruiting: 1, active_not_recruiting: 2, suspended: 3, terminated: 4, completed: 5 };
  const val = {
    relevance: (r) => [(r.conditionMatch ? rank[r.conditionMatch.match] * 10 + r.conditionMatch.depth : 0), statusRank[r.trial.status], r.fresh.days ?? 9999],
    title: (r) => [r.trial.plain_title.toLowerCase()],
    condition: (r) => [r.trial.conditions[0]],
    phase: (r) => [r.trial.phase],
    status: (r) => [statusRank[r.trial.status]],
    distance: (r) => [r.nearest ? r.nearest.distance : 1e9],
    slots: (r) => [-(r.slots ?? -1)],
    verified: (r) => [r.fresh.level === 'closed' ? 2e9 : r.fresh.days ?? 1e9],
  }[key] || (() => [0]);
  return [...rows].sort((a, b) => {
    const A = val(a); const B = val(b);
    for (let i = 0; i < A.length; i++) { if (A[i] < B[i]) return -dir; if (A[i] > B[i]) return dir; }
    return 0;
  });
}
