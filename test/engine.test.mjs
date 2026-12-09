import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conditions, conditionByCode } from '../data/conditions.js';
import { drugs } from '../data/drugs.js';
import { conceptByCode } from '../data/concepts.js';
import { buildTaxonomy, searchVocabulary, resolveDrug, resolveTerm } from '../js/engine/taxonomy.js';
import { evaluateCriterion, evaluateTrial, verdictFromCounts, thresholdInBase } from '../js/engine/eligibility.js';
import { plainText, technicalText, ruleText, legacyParagraph } from '../js/engine/render.js';
import { haversineMiles, nearestSite } from '../js/engine/geo.js';
import { freshness } from '../js/engine/freshness.js';

const tax = buildTaxonomy(conditions);
const TODAY = new Date('2026-11-05T12:00:00');
const ctx = { concepts: conceptByCode, taxonomy: tax, today: TODAY, conditionByCode };

test('taxonomy: ancestors of tongue cancer reach solid tumors', () => {
  assert.deepEqual(tax.ancestors('TONGUE-CA'), ['ORAL-SCC', 'HNSCC', 'HN', 'SOLID', 'NEO']);
  assert.ok(tax.descendants('HNSCC').includes('TONGUE-CA'));
  assert.ok(tax.isAncestor('HNSCC', 'TONGUE-CA'));
  assert.ok(tax.isDescendant('TONGUE-CA', 'HNSCC'));
});

test('condition match: exact, broader (toggle on/off), narrower', () => {
  assert.equal(tax.matchCondition(['TONGUE-CA'], 'TONGUE-CA').match, 'exact');
  assert.equal(tax.matchCondition(['HNSCC'], 'TONGUE-CA', { includeBroader: true }).match, 'broader');
  assert.equal(tax.matchCondition(['SOLID'], 'TONGUE-CA', { includeBroader: true }).match, 'broader');
  assert.equal(tax.matchCondition(['HNSCC'], 'TONGUE-CA', { includeBroader: false }).match, null);
  assert.equal(tax.matchCondition(['SOLID'], 'TONGUE-CA', { includeBroader: false }).match, null);
  assert.equal(tax.matchCondition(['TONGUE-CA'], 'HNSCC', { includeBroader: false }).match, 'narrower');
  assert.equal(tax.matchCondition(['NSCLC'], 'TONGUE-CA').match, null);
  // best match wins when several codes registered
  assert.equal(tax.matchCondition(['SOLID', 'TONGUE-CA'], 'TONGUE-CA').match, 'exact');
});

test('vocabulary: synonyms and abbreviations resolve to the same node', () => {
  assert.equal(resolveTerm('tongue cancer', conditions, drugs).code, 'TONGUE-CA');
  assert.equal(resolveTerm('cancer of the tongue', conditions, drugs).code, 'TONGUE-CA');
  assert.equal(resolveTerm('HNSCC', conditions, drugs).code, 'HNSCC');
  assert.equal(resolveTerm('mouth cancer', conditions, drugs).code, 'ORAL-SCC');
  const r = searchVocabulary('tong', conditions, drugs);
  assert.ok(r.some((x) => x.code === 'TONGUE-CA'));
});

test('drug lookup: code, generic name and brand resolve to the same drug', () => {
  const a = resolveDrug('XR-158', drugs);
  const b = resolveDrug('toralimab', drugs);
  const c = resolveDrug('xr158', drugs);
  const d = resolveDrug('Toralvo', drugs);
  assert.equal(a.id, 'toralimab');
  assert.equal(a, b); assert.equal(b, c); assert.equal(c, d);
  assert.equal(resolveDrug('nonexistent', drugs), null);
  assert.equal(searchVocabulary('XR-158', conditions, drugs)[0].code, 'toralimab');
});

const C = (kind, concept, operator, value, extra = {}) => ({ id: 'x', kind, concept, operator, value, ...extra });

test('operators: >=, <=, =, between, present', () => {
  assert.equal(evaluateCriterion(C('must', 'age', '>=', 18), { age: 45 }, ctx).status, 'met');
  assert.equal(evaluateCriterion(C('must', 'age', '>=', 18), { age: 17 }, ctx).status, 'not_met');
  assert.equal(evaluateCriterion(C('must', 'age', '<=', 75), { age: 80 }, ctx).status, 'not_met');
  assert.equal(evaluateCriterion(C('must', 'prior_lines', '=', 0), { prior_lines: 0 }, ctx).status, 'met');
  assert.equal(evaluateCriterion(C('must', 'ecog', 'between', 0, { value2: 1 }), { ecog: 1 }, ctx).status, 'met');
  assert.equal(evaluateCriterion(C('must', 'ecog', 'between', 0, { value2: 1 }), { ecog: 2 }, ctx).status, 'not_met');
  assert.equal(evaluateCriterion(C('must', 'measurable_disease', 'present'), { measurable_disease: true }, ctx).status, 'met');
  assert.equal(evaluateCriterion(C('must_not', 'pregnant_lactating', 'present'), { pregnant_lactating: false }, ctx).status, 'met');
  assert.equal(evaluateCriterion(C('must_not', 'pregnant_lactating', 'present'), { pregnant_lactating: true }, ctx).status, 'not_met');
  assert.equal(evaluateCriterion(C('must', 'age', '>=', 18), {}, ctx).status, 'unknown');
});

test('units: x ULN thresholds convert to base units', () => {
  const c = C('must', 'creatinine', '<=', 1.5, { unit: 'x ULN' });
  assert.equal(thresholdInBase(c, conceptByCode.creatinine), 1.8);
  assert.equal(evaluateCriterion(c, { creatinine: 1.7 }, ctx).status, 'met');
  assert.equal(evaluateCriterion(c, { creatinine: 1.9 }, ctx).status, 'not_met');
});

test('diagnosis: descendant diagnoses satisfy a broader requirement', () => {
  const c = C('must', 'diagnosis', '=', 'HNSCC');
  assert.equal(evaluateCriterion(c, { diagnosis: 'TONGUE-CA' }, ctx).status, 'met');
  assert.equal(evaluateCriterion(c, { diagnosis: 'NSCLC' }, ctx).status, 'not_met');
});

test('applies_to: criteria for the other sex are skipped', () => {
  const c = C('must_not', 'pregnant_lactating', 'present', null, { applies_to: 'female' });
  assert.equal(evaluateCriterion(c, { sex: 'male' }, ctx).status, 'skipped');
  assert.equal(evaluateCriterion(c, { sex: 'female', pregnant_lactating: false }, ctx).status, 'met');
  assert.equal(evaluateCriterion(c, { sex: 'female' }, ctx).status, 'unknown');
});

test('temporal: last therapy inside / outside the window; never', () => {
  const c = C('must_not', 'last_systemic_therapy', 'present', null, { temporal: { within: 14, unit: 'days' } });
  assert.equal(evaluateCriterion(c, { last_systemic_therapy: '2026-10-26' }, ctx).status, 'not_met'); // 10 days
  assert.equal(evaluateCriterion(c, { last_systemic_therapy: '2026-10-01' }, ctx).status, 'met'); // 35 days
  assert.equal(evaluateCriterion(c, { last_systemic_therapy: 'never' }, ctx).status, 'met');
  const m = C('must_not', 'recent_mi_stroke', 'present', null, { temporal: { within: 6, unit: 'months' } });
  assert.equal(evaluateCriterion(m, { recent_mi_stroke: '2026-08-01' }, ctx).status, 'not_met');
  assert.equal(evaluateCriterion(m, { recent_mi_stroke: '2025-08-01' }, ctx).status, 'met');
});

test('verdict thresholds', () => {
  assert.equal(verdictFromCounts({ met: 5, not_met: 1, unknown: 0 }), 'unlikely');
  assert.equal(verdictFromCounts({ met: 6, not_met: 0, unknown: 0 }), 'likely');
  assert.equal(verdictFromCounts({ met: 4, not_met: 0, unknown: 3 }), 'possibly');
  assert.equal(verdictFromCounts({ met: 3, not_met: 0, unknown: 3 }), 'insufficient');
  assert.equal(verdictFromCounts({ met: 0, not_met: 0, unknown: 0 }), 'insufficient');
  const t = { eligibility: [C('must', 'age', '>=', 18), C('must_not', 'pregnant_lactating', 'present', null, { applies_to: 'female' })] };
  const e = evaluateTrial(t, { age: 40, sex: 'male' }, ctx);
  assert.equal(e.verdict, 'likely');
  assert.deepEqual(e.counts, { met: 1, not_met: 0, unknown: 0, skipped: 1 });
});

test('renderers: plain, technical, rule, legacy', () => {
  const c = C('must_not', 'last_systemic_therapy', 'present', null, { temporal: { within: 14, unit: 'days' } });
  assert.equal(plainText(c, ctx), 'You must not have had chemotherapy or other cancer drugs in the last 14 days.');
  assert.equal(plainText(C('must', 'age', '>=', 18), ctx), 'You must be 18 years old or older.');
  assert.equal(plainText(C('must', 'creatinine', '<=', 1.5, { unit: 'x ULN' }), ctx),
    'Your creatinine (a kidney blood test) must be no more than 1.5 times the upper limit of normal.');
  assert.equal(plainText(C('must_not', 'pregnant_lactating', 'present', null, { applies_to: 'female' }), ctx),
    'If you are a woman, you must not be pregnant or breastfeeding.');
  assert.match(plainText(C('must', 'diagnosis', '=', 'HNSCC'), ctx), /head and neck squamous cell carcinoma/);
  assert.equal(ruleText(c), 'EXCLUDE last_systemic_therapy PRESENT WITHIN 14 days');
  assert.match(technicalText(C('must', 'age', '>=', 18), ctx), /Age ≥ 18/);
  assert.match(legacyParagraph([C('must', 'age', '>=', 18)], ctx), /Inclusion Criteria/);
});

test('haversine sanity', () => {
  const omaha = { lat: 41.2565, lng: -95.9345 };
  const chicago = { lat: 41.8781, lng: -87.6298 };
  const d = haversineMiles(omaha, chicago);
  assert.ok(d > 420 && d < 445, `Omaha–Chicago ${d}`);
  assert.equal(haversineMiles(omaha, omaha), 0);
  assert.equal(nearestSite([{ ...chicago, status: 'recruiting' }, { ...omaha, status: 'recruiting' }], omaha).distance, 0);
});

test('freshness follows the 30-day confirmation cycle', () => {
  assert.equal(freshness('2026-10-20', TODAY).level, 'fresh'); // 16 days
  assert.equal(freshness('2026-09-01', TODAY).level, 'aging'); // overdue
  assert.equal(freshness('2026-03-01', TODAY).level, 'stale'); // unverified
  assert.equal(freshness(null, TODAY).level, 'unknown');
  assert.equal(freshness('2024-09-01', TODAY, 'completed').level, 'closed'); // closed trials have no confirmation duty
  assert.equal(freshness('2026-03-01', TODAY, 'suspended').level, 'stale');
});
