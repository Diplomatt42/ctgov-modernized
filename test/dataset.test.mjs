// Dataset-wide checks: every criterion renders to clean plain language, codes are valid.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trials } from '../data/trials.js';
import { conditions, conditionByCode } from '../data/conditions.js';
import { drugById } from '../data/drugs.js';
import { conceptByCode } from '../data/concepts.js';
import { buildTaxonomy } from '../js/engine/taxonomy.js';
import { plainText, technicalText, ruleText } from '../js/engine/render.js';

const ctx = { concepts: conceptByCode, conditionByCode, taxonomy: buildTaxonomy(conditions) };

test('150 trials with valid references', () => {
  assert.equal(trials.length, 150);
  const ids = new Set();
  for (const t of trials) {
    assert.ok(!ids.has(t.id), 'duplicate ' + t.id); ids.add(t.id);
    for (const c of t.conditions) assert.ok(conditionByCode[c], `${t.id}: unknown condition ${c}`);
    for (const d of t.drugs) assert.ok(drugById[d], `${t.id}: unknown drug ${d}`);
    assert.ok(t.eligibility.length >= 6 && t.eligibility.length <= 14, `${t.id}: ${t.eligibility.length} criteria`);
    assert.ok(t.sites.length >= 3 && t.sites.length <= 8, `${t.id}: ${t.sites.length} sites`);
  }
});

test('every criterion in the dataset renders to a clean plain-language sentence', () => {
  let n = 0;
  for (const t of trials) {
    for (const c of t.eligibility) {
      assert.ok(conceptByCode[c.concept], `${t.id}: unknown concept ${c.concept}`);
      const p = plainText(c, ctx);
      assert.ok(!/[{}]/.test(p), `${t.id} ${c.id}: placeholder left in "${p}"`);
      assert.ok(!/undefined|null|NaN/.test(p), `${t.id} ${c.id}: bad value in "${p}"`);
      assert.match(p, /^[A-Z].*[.]$/, `${t.id} ${c.id}: not a sentence "${p}"`);
      assert.ok(!/\s{2}/.test(p));
      assert.ok(technicalText(c, ctx).length > 3);
      assert.ok(!/undefined/.test(ruleText(c)));
      n++;
    }
  }
  assert.ok(n > 1000, `only ${n} criteria`);
});

import { siteById } from '../data/sites.js';
import { investigatorById } from '../data/investigators.js';
import { sponsorById } from '../data/sponsors.js';
import { drugs } from '../data/drugs.js';
import { SETTINGS, LINES, BIOMARKERS, STUDY_TYPES, PROCEDURES } from '../data/vocab.js';
import { validateRecord } from '../js/engine/validate.js';
import { fkGrade } from '../js/engine/readability.js';

test('V2 fields: registries, coded disease details, schedule', () => {
  for (const t of trials) {
    assert.ok(sponsorById[t.sponsor_id], `${t.id}: sponsor`);
    assert.ok(STUDY_TYPES[t.study_type] && SETTINGS[t.setting], `${t.id}: study type / setting`);
    if (t.line_of_therapy) assert.ok(LINES[t.line_of_therapy], `${t.id}: line`);
    for (const b of t.biomarkers) assert.ok(BIOMARKERS[b], `${t.id}: biomarker ${b}`);
    assert.ok(t.schedule && t.schedule.duration_weeks > 0, `${t.id}: schedule`);
    for (const p of t.schedule.procedures) assert.ok(PROCEDURES[p.code], `${t.id}: procedure ${p.code}`);
    assert.ok(t.registration && t.registration.registered_on && t.protocol, `${t.id}: registration / protocol`);
    for (const s of t.sites) {
      assert.ok(siteById[s.site_id], `${t.id}: site ${s.site_id}`);
      assert.ok(investigatorById[s.investigator_id], `${t.id}: investigator`);
      if (s.contact_phone) assert.match(s.contact_phone, /555-01\d\d$/, 'fictional phone range');
      if (s.contact_email) assert.match(s.contact_email, /@[a-z0-9-]+\.example\.org$/, 'reserved email domain');
    }
    if (t.status === 'completed' || t.status === 'terminated') assert.ok(t.results && t.results.due_on, `${t.id}: results due date`);
  }
});

test('every record passes validation at entry (no errors)', () => {
  const vctx = { concepts: conceptByCode, conditionByCode, drugById };
  for (const t of trials) {
    const errors = validateRecord(t, vctx).filter((i) => i.level === 'error');
    assert.deepEqual(errors, [], `${t.id}: ${errors.map((e) => e.message).join(' | ')}`);
    assert.ok(fkGrade(t.plain_summary) <= 9, `${t.id}: summary grade`);
  }
});

test('dataset mix: statuses, study types, every drug used', () => {
  const count = (f) => trials.filter(f).length;
  assert.ok(count((t) => t.status === 'recruiting') >= 85);
  assert.ok(count((t) => t.study_type === 'expanded_access') >= 3);
  assert.ok(count((t) => t.study_type === 'observational') >= 10);
  assert.ok(count((t) => t.conditions.includes('SOLID')) >= 3, 'basket trials');
  const used = new Set(trials.flatMap((t) => t.drugs));
  assert.deepEqual(drugs.filter((d) => !used.has(d.id)).map((d) => d.id), []);
});
