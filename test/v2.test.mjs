// V2 engine: validation at entry, compliance, change feed, site lookup.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conceptByCode } from '../data/concepts.js';
import { conditions, conditionByCode } from '../data/conditions.js';
import { drugs, drugById } from '../data/drugs.js';
import { sites } from '../data/sites.js';
import { validateRecord, hasErrors } from '../js/engine/validate.js';
import { trialIssues, sponsorCompliance, registryTotals } from '../js/engine/compliance.js';
import { changeFeed } from '../js/engine/changes.js';
import { searchVocabulary } from '../js/engine/taxonomy.js';
import { filterTrials } from '../js/engine/search.js';
import { buildTaxonomy } from '../js/engine/taxonomy.js';

const TODAY = new Date('2026-11-16T12:00:00');
const ctx = { concepts: conceptByCode, conditionByCode, drugById };
const SUMMARY = 'This study is for adults with head and neck cancer. Everyone gets the study drug. We want to see if tumors shrink.';
const good = () => ({
  id: 'T1', sponsor_id: 'S1', conditions: ['HNSCC'], drugs: [], status: 'recruiting', status_history: [{ status: 'recruiting', date: '2026-01-01' }, { status: 'not_yet_recruiting', date: '2025-10-01' }],
  study_type: 'interventional', accepts_healthy_volunteers: false, plain_summary: SUMMARY, protocol: { version: '1.0', date: '2025-10-01', criteria_complete: true },
  schedule: { duration_weeks: 24, clinic_visits: 8 }, last_verified: '2026-11-01', registration: { first_enrolled_on: '2026-01-01', registered_on: '2025-10-01' }, results: null,
  eligibility: [{ kind: 'must', concept: 'age', operator: '>=', value: 18 }, { kind: 'must', concept: 'diagnosis', operator: '=', value: 'HNSCC' }, { kind: 'must', concept: 'ecog', operator: 'between', value: 0, value2: 1 }],
  sites: [{ site_id: 'SITE-0001', name: 'Site A', status: 'recruiting', slots_open: 2, contact_name: 'A B', contact_phone: '(402) 555-0100', contact_check: { result: 'ok', checked_on: '2026-11-10' }, contact_confirmed_on: '2026-11-05' }],
  plain_title: 'A study',
});
const rules = (t) => validateRecord(t, ctx).filter((i) => i.level === 'error').map((i) => i.rule);

test('validation: a consistent record passes', () => { assert.deepEqual(rules(good()), []); assert.equal(hasErrors(validateRecord(good(), ctx)), false); });
test('validation: recruiting trial with no recruiting site is rejected', () => {
  const t = good(); t.sites[0].status = 'not_yet_recruiting';
  assert.ok(rules(t).includes('status-sites'));
});
test('validation: a recruiting site in a completed trial is rejected', () => {
  const t = good(); t.status = 'completed'; t.status_history.unshift({ status: 'completed', date: '2026-06-01' });
  assert.ok(rules(t).includes('status-sites'));
});
test('validation: open site without a named contact is rejected', () => {
  const t = good(); t.sites[0].contact_name = null;
  assert.ok(rules(t).includes('site-contact'));
  const u = good(); u.sites[0].contact_phone = null; u.sites[0].contact_email = null;
  assert.ok(rules(u).includes('site-contact'));
});
test('validation: criteria must use the library, fit the type, and not contradict', () => {
  const t = good(); t.eligibility.push({ kind: 'must', concept: 'made_up', operator: '>=', value: 1 });
  assert.ok(rules(t).includes('criterion-concept'));
  const u = good(); u.eligibility.push({ kind: 'must', concept: 'age', operator: '<=', value: 12 });
  assert.ok(rules(u).includes('age-range'));
  const v = good(); v.eligibility[2] = { kind: 'must', concept: 'ecog', operator: 'between', value: 2, value2: 1 };
  assert.ok(rules(v).includes('criterion-value'));
  const w = good(); w.eligibility = w.eligibility.filter((c) => c.concept !== 'diagnosis'); w.eligibility.push({ kind: 'must', concept: 'measurable_disease', operator: 'present' });
  assert.ok(rules(w).includes('criterion-diagnosis'));
  const x = good(); x.eligibility.push({ kind: 'must', concept: 'creatinine', operator: '<=', value: 1.5, unit: 'furlongs' });
  assert.ok(rules(x).includes('criterion-unit'));
});
test('validation: plain summary must exist and read at grade 9 or lower; schedule required', () => {
  const t = good(); t.plain_summary = '';
  assert.ok(rules(t).includes('plain-summary'));
  const u = good(); u.plain_summary = 'Participants with histologically confirmed malignancy will undergo randomization to investigational immunotherapy administered intravenously with subsequent radiographic evaluation of progression.';
  assert.ok(rules(u).includes('plain-summary'));
  const v = good(); v.schedule = null;
  assert.ok(rules(v).includes('schedule'));
  const w = good(); w.protocol.criteria_complete = false;
  assert.ok(validateRecord(w, ctx).some((i) => i.level === 'warning' && i.rule === 'criteria-complete'));
});

test('compliance: issues per trial', () => {
  assert.deepEqual(trialIssues(good(), TODAY), []);
  const t = good(); t.last_verified = '2026-09-20';
  assert.deepEqual(trialIssues(t, TODAY).map((i) => i.type), ['overdue']);
  t.last_verified = '2026-05-01';
  assert.deepEqual(trialIssues(t, TODAY).map((i) => i.type), ['unverified']);
  const u = good(); u.sites[0].contact_check.result = 'bounced';
  assert.deepEqual(trialIssues(u, TODAY).map((i) => i.type), ['contacts']);
  const v = good(); v.registration = { first_enrolled_on: '2026-01-01', registered_on: '2026-03-15' };
  assert.deepEqual(trialIssues(v, TODAY).map((i) => i.type), ['late_registration']);
  const w = good(); w.status = 'completed'; w.results = { due_on: '2026-06-01', posted_on: null };
  assert.ok(trialIssues(w, TODAY).some((i) => i.type === 'results_overdue'));
  w.results.posted_on = '2026-05-01';
  assert.ok(!trialIssues(w, TODAY).some((i) => i.type === 'results_overdue'));
});
test('compliance: per-sponsor roll-up', () => {
  const a = good(); const b = good(); b.id = 'T2'; b.last_verified = '2026-01-01';
  const rows = sponsorCompliance([a, b], [{ id: 'S1', name: 'S', type: 'industry' }, { id: 'S2', name: 'Unused', type: 'other' }], TODAY);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].open, 2); assert.equal(rows[0].confirmed, 1); assert.equal(rows[0].on_cycle_pct, 50); assert.equal(rows[0].unverified, 1);
  assert.equal(registryTotals(rows).unverified, 1);
});

test('change feed: dated events, newest first, filtered by date and type', () => {
  const t = good(); t.sites[0].contact_check = { result: 'no_answer', checked_on: '2026-11-12' };
  const all = changeFeed([t]);
  assert.deepEqual(all.map((e) => e.type), ['contact_check', 'site_confirmed', 'confirmed', 'status', 'registered', 'protocol']);
  assert.equal(all.find((e) => e.type === 'status').from, 'not_yet_recruiting');
  assert.equal(changeFeed([t], { since: '2026-11-01' }).length, 3);
  assert.equal(changeFeed([t], { types: ['status'] }).length, 1);
});

test('site lookup: a spelling variant resolves to the site ID', () => {
  const hits = searchVocabulary('HUCC', conditions, drugs, 8, sites);
  assert.ok(hits.some((h) => h.type === 'site' && h.code === 'SITE-0001'));
  assert.ok(searchVocabulary('Heartland Univ. Cancer Ctr', conditions, drugs, 8, sites).some((h) => h.code === 'SITE-0001'));
});

test('search facets: biomarker, setting, study type, sponsor, site, waitlist', () => {
  const base = { ...good(), setting: 'recurrent_metastatic', biomarkers: ['PDL1-POS'], line_of_therapy: 'second_line_plus', phase: 'Phase 2', sponsor_type: 'industry', plain_title: 'x', technical_title: 'x', sponsor: 's' };
  const other = { ...good(), id: 'T2', sponsor_id: 'S2', setting: 'early_stage', biomarkers: [], line_of_therapy: 'first_line', study_type: 'observational', phase: 'N/A', sponsor_type: 'academic', plain_title: 'y', technical_title: 'y', sponsor: 't' };
  other.sites = [{ ...good().sites[0], site_id: 'SITE-0002', slots_open: 0, waitlist: true }];
  const c = { taxonomy: buildTaxonomy(conditions), today: TODAY, conditionByCode, drugById };
  const ids = (q) => filterTrials([base, other], q, c).map((r) => r.trial.id);
  assert.deepEqual(ids({}), ['T1', 'T2']);
  assert.deepEqual(ids({ biomarkers: ['PDL1-POS'] }), ['T1']);
  assert.deepEqual(ids({ settings: ['early_stage'] }), ['T2']);
  assert.deepEqual(ids({ studyTypes: ['observational'] }), ['T2']);
  assert.deepEqual(ids({ sponsor: 'S2' }), ['T2']);
  assert.deepEqual(ids({ site: 'SITE-0001' }), ['T1']);
  assert.deepEqual(ids({ hasSlots: true }), ['T1']);
  assert.deepEqual(ids({ hasSlots: true, waitlistOk: true }), ['T1', 'T2']);
  assert.deepEqual(ids({ lines: ['first_line'] }), ['T2']);
  base.access = { remote_screening: true, local_labs: false, travel_support: true };
  other.access = { remote_screening: false, local_labs: true, travel_support: false };
  assert.deepEqual(ids({ remoteScreening: true }), ['T1']);
  assert.deepEqual(ids({ localLabs: true }), ['T2']);
  assert.deepEqual(ids({ travelSupport: true }), ['T1']);
  const olderOnly = { ...good(), id: 'T3', plain_title: 'z', technical_title: 'z', sponsor: 's', eligibility: [{ kind: 'must', concept: 'age', operator: '>=', value: 70 }] };
  assert.deepEqual(filterTrials([base, olderOnly], { age: 64 }, c).map((r) => r.trial.id), ['T1']);
  assert.deepEqual(filterTrials([base, olderOnly], { age: 72 }, c).map((r) => r.trial.id), ['T1', 'T3']);
});

test('site performance math: non-suppressed sites reconcile trials, rate, and participants', () => {
  for (const st of sites) {
    const p = st.performance;
    if (p.participants_3y >= 20) {
      assert.ok(p.participants_3y >= Math.floor(p.trials_3y * p.enrolled_per_month * 4),
        `${st.id}: ${p.participants_3y} participants too low for ${p.trials_3y} trials × ${p.enrolled_per_month}/mo`);
    }
  }
});
