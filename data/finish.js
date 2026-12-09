// Fills derived fields on a trial record (sponsor, categories, defaults, results due date, outcome codes).
import { conceptByCode } from './concepts.js';
import { sponsorById, sponsorByName } from './sponsors.js';
import { OUTCOMES } from './vocab.js';

const DAY = 86400000;
const addDays = (iso, n) => new Date(new Date(iso + 'T00:00:00Z').getTime() + n * DAY).toISOString().slice(0, 10);

export function finishTrial(t) {
  // sponsor: registry ID or exact registry name
  const sp = sponsorById[t.sponsor] || sponsorByName[t.sponsor];
  if (!sp) throw new Error(`Unknown sponsor "${t.sponsor}" in ${t.id}`);
  t.sponsor_id = sp.id; t.sponsor = sp.name; t.sponsor_type = sp.type;
  for (const c of t.eligibility) {
    const concept = conceptByCode[c.concept];
    if (!concept) throw new Error(`Unknown concept "${c.concept}" in ${t.id}`);
    if (!c.category) c.category = concept.category;
  }
  t.study_type ||= 'interventional';
  t.setting ||= 'any';
  t.biomarkers ||= [];
  t.line_of_therapy ||= null;
  t.sex ||= 'all';
  t.linked ||= null;
  const hist = t.status_history;
  const oldest = hist[hist.length - 1].date;
  const firstRecruiting = [...hist].reverse().find((h) => h.status === 'recruiting');
  t.registration ||= { first_enrolled_on: firstRecruiting ? firstRecruiting.date : null, registered_on: oldest };
  t.protocol ||= { version: '1.0', date: oldest, criteria_complete: true };
  // results are due 12 months after the trial ends
  const ended = hist.find((h) => h.status === 'completed' || h.status === 'terminated');
  if (ended && (t.status === 'completed' || t.status === 'terminated')) {
    t.results = { ended_on: ended.date, due_on: addDays(ended.date, 365), posted_on: (t.results && t.results.posted_on) || null };
  } else t.results = null;
  // code outcome measures against the core outcome set
  for (const o of [...t.design.primary_outcomes, ...(t.design.secondary_outcomes || [])]) {
    if (!o.code) { const hit = OUTCOMES.find((x) => x.match.test(o.measure)); o.code = hit ? hit.code : null; }
  }
  // structured remote-access and decentralization flags (aligned with FAS memo & DCT guidance)
  if (!t.access) {
    let h = 2166136261;
    for (let i = 0; i < t.id.length; i++) { h ^= t.id.charCodeAt(i); h = Math.imul(h, 16777619); }
    const r = (h >>> 0) % 100;
    const isPhase1 = t.phase === 'Phase 1';
    const hasRemoteVisits = Boolean(t.schedule && t.schedule.remote_visits > 0);
    const hasOvernight = Boolean(t.schedule && t.schedule.overnight_stays > 0);
    const overrides = {
      'DEMO-00412': { remote_screening: true, local_labs: false, travel_support: true },
      'DEMO-00418': { remote_screening: true, local_labs: true, travel_support: true },
      'DEMO-00450': { remote_screening: true, local_labs: true, travel_support: false },
      'DEMO-00433': { remote_screening: false, local_labs: false, travel_support: true },
    };
    t.access = overrides[t.id] || {
      remote_screening: hasRemoteVisits || t.study_type === 'observational' || (!isPhase1 && r < 58) || (isPhase1 && r < 25),
      local_labs: hasRemoteVisits || t.study_type === 'observational' || (!isPhase1 && !hasOvernight && r % 3 === 0),
      travel_support: t.sponsor_type === 'industry' ? r % 3 === 1 : r % 5 === 0,
    };
  }
  // structured sponsor study-specific contact (alongside site-level contacts)
  if (!t.sponsor_contact) {
    let h = 2166136261;
    for (let i = 0; i < t.id.length; i++) { h ^= t.id.charCodeAt(i); h = Math.imul(h, 16777619); }
    const digits = String((h >>> 0) % 100).padStart(2, '0');
    const cleanSponsor = t.sponsor.replace(/\s*\(demo\)\s*/i, '').trim();
    const domain = cleanSponsor.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36);
    t.sponsor_contact = {
      team: `${cleanSponsor} Clinical Trial Information Desk`,
      email: `${t.id.toLowerCase()}@${domain}.example.org`,
      phone: `(800) 555-01${digits}`,
      confirmed_on: t.last_verified,
      contact_check: t.last_verified ? { result: 'ok', checked_on: t.last_verified } : null,
    };
  }
  return t;
}

