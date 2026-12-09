// Check one trial data file against the V2 contract. Usage: node tools/check_batch.mjs data/trials/batch-a.js [expectedCount]
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { conceptByCode } from '../data/concepts.js';
import { conditions, conditionByCode } from '../data/conditions.js';
import { drugById } from '../data/drugs.js';
import { SETTINGS, LINES, BIOMARKERS, STUDY_TYPES } from '../data/vocab.js';
import { finishTrial } from '../data/finish.js';
import { validateRecord } from '../js/engine/validate.js';
import { plainText } from '../js/engine/render.js';
import { fkGrade } from '../js/engine/readability.js';
import { buildTaxonomy } from '../js/engine/taxonomy.js';

const file = process.argv[2]; const expected = Number(process.argv[3] || 0);
const mod = await import(pathToFileURL(path.resolve(file)).href);
const trials = mod.trials;
if (/core\.js$/.test(file)) { const { annotations } = await import('../data/trials/annotations-core.js'); for (const t of trials) Object.assign(t, annotations[t.id] || {}); }
const ctx = { concepts: conceptByCode, conditionByCode, drugById, taxonomy: buildTaxonomy(conditions) };
const problems = []; const P = (id, m) => problems.push(`${id}: ${m}`);
const ids = new Set();
const STATUS = ['recruiting', 'not_yet_recruiting', 'active_not_recruiting', 'completed', 'suspended', 'terminated'];
const PHASES = ['Phase 1', 'Phase 1/2', 'Phase 2', 'Phase 3', 'Phase 4', 'N/A'];
const REAL = /cisplatin|carboplatin|oxaliplatin|paclitaxel|docetaxel|pembrolizumab|nivolumab|metformin|insulin (glargine|degludec|lispro|aspart)|semaglutide|tirzepatide|warfarin|aspirin|atorvastatin|rosuvastatin|prednisone|dexamethasone|methotrexate|rituximab|trastuzumab|bevacizumab|osimertinib|levodopa|lithium|sertraline|fluoxetine|ketamine|buprenorphine|naloxone|methadone|adalimumab|ustekinumab|dupilumab|tenofovir|rifampin|isoniazid|vancomycin|oseltamivir|nusinersen|hydroxyurea|lenalidomide|bortezomib|venetoclax|ibrutinib|enzalutamide|olaparib|tamoxifen|letrozole|fulvestrant|cetuximab|5-FU|fluorouracil|capecitabine|gemcitabine|temozolomide|cytarabine|azacitidine|empagliflozin|dapagliflozin|apixaban|rivaroxaban|sacubitril|lecanemab|donanemab|ocrelizumab|psilocybin|MDMA|esketamine|botulinum|keytruda|opdivo|ozempic|\bmayo\b|johns hopkins|cleveland clinic|pfizer|\bmerck\b|novartis|\broche\b|\blilly\b|astrazeneca|\bNCT\d/i;
for (const raw of trials) {
  let t; try { t = finishTrial(structuredClone(raw)); } catch (e) { P(raw.id, e.message); continue; }
  if (!/^DEMO-\d{5}$/.test(t.id)) P(t.id, 'bad id'); if (ids.has(t.id)) P(t.id, 'duplicate id'); ids.add(t.id);
  for (const k of ['plain_title', 'technical_title', 'plain_summary', 'what_to_expect', 'phase', 'status', 'enrollment_target']) if (t[k] == null || t[k] === '') P(t.id, `missing ${k}`);
  if (!STATUS.includes(t.status)) P(t.id, 'bad status ' + t.status);
  if (!PHASES.includes(t.phase)) P(t.id, 'bad phase ' + t.phase);
  if (!STUDY_TYPES[t.study_type]) P(t.id, 'bad study_type');
  if (!SETTINGS[t.setting]) P(t.id, 'bad setting ' + t.setting);
  if (t.line_of_therapy && !LINES[t.line_of_therapy]) P(t.id, 'bad line_of_therapy ' + t.line_of_therapy);
  for (const b of t.biomarkers) if (!BIOMARKERS[b]) P(t.id, 'bad biomarker ' + b);
  if (t.eligibility.length < 6 || t.eligibility.length > 14) P(t.id, `${t.eligibility.length} criteria (need 6–14)`);
  if (t.sites.length < 3 || t.sites.length > 8) P(t.id, `${t.sites.length} sites (need 3–8)`);
  if (new Set(t.sites.map((s) => s.site_id)).size !== t.sites.length) P(t.id, 'same site listed twice');
  if (typeof t.accepts_healthy_volunteers !== 'boolean') P(t.id, 'accepts_healthy_volunteers must be boolean');
  if (!t.design || !t.design.arms?.length || !t.design.primary_outcomes?.length) P(t.id, 'design needs arms and primary_outcomes');
  for (const a of t.design?.arms || []) for (const d of a.drugs || []) if (!drugById[d]) P(t.id, 'arm drug not in registry: ' + d);
  for (const c of t.eligibility) {
    if (!c.technical) P(t.id, `criterion ${c.concept} has no technical text`);
    try { const p = plainText(c, ctx); if (/[{}]|undefined|null|NaN/.test(p) || !/^[A-Z].*[.]$/.test(p)) P(t.id, `bad plain text: "${p}"`); } catch (e) { P(t.id, 'plain text error ' + e.message); }
  }
  const sens = (t.plain_summary.match(/[.!?]+(\s|$)/g) || []).length; if (sens < 3 || sens > 5) P(t.id, `plain_summary has ${sens} sentences (need 3–5)`);
  const g = fkGrade(t.what_to_expect); if (g > 9) P(t.id, `what_to_expect grade ${g.toFixed(1)} > 9`);
  for (const i of validateRecord(t, ctx)) if (i.level === 'error') P(t.id, `[${i.rule}] ${i.message}`);
  const text = JSON.stringify(raw); const m = text.match(REAL); if (m) P(t.id, `real-world name not allowed: "${m[0]}"`);
  if (t.linked) for (const x of [...(t.linked.publications || []), ...(t.linked.other_ids || [])]) if (!/demo/i.test(x)) P(t.id, 'linked records must contain the word "demo": ' + x);
}
if (expected && trials.length !== expected) problems.push(`expected ${expected} trials, found ${trials.length}`);
const tally = (f) => trials.reduce((a, t) => { const k = f(t); a[k] = (a[k] || 0) + 1; return a; }, {});
console.log('trials:', trials.length, 'status:', JSON.stringify(tally((t) => t.status)), 'type:', JSON.stringify(tally((t) => t.study_type || 'interventional')));
console.log(problems.length ? problems.join('\n') : 'OK: no problems');
process.exit(problems.length ? 1 : 0);
