// Validation at entry (rec. 3.6): the submission system rejects records that are internally inconsistent.
// validateRecord returns a list of { rule, level: 'error' | 'warning', message }. Errors block submission.
import { fkGrade } from './readability.js';

const OPEN_SITE = new Set(['recruiting', 'not_yet_recruiting']);
const OPS = { number: ['>=', '<=', '=', 'between'], boolean: ['present'], date: ['present'], choice: ['='] };
const ALLOWED_SITE_STATUS = {
  recruiting: ['recruiting', 'not_yet_recruiting', 'active_not_recruiting', 'completed', 'closed', 'suspended'],
  not_yet_recruiting: ['not_yet_recruiting'],
  active_not_recruiting: ['active_not_recruiting', 'completed', 'closed'],
  completed: ['completed', 'closed'], terminated: ['completed', 'closed'],
  suspended: ['active_not_recruiting', 'completed', 'closed', 'suspended', 'not_yet_recruiting'],
};

export function validateRecord(t, ctx) {
  const out = [];
  const err = (rule, message) => out.push({ rule, level: 'error', message });
  const warn = (rule, message) => out.push({ rule, level: 'warning', message });
  const { concepts = {}, conditionByCode = {}, drugById = {} } = ctx;
  const sites = t.sites || [];

  if (!t.conditions || !t.conditions.length) err('condition-coded', 'Pick at least one condition from the controlled vocabulary.');
  for (const c of t.conditions || []) if (!conditionByCode[c]) err('condition-coded', `Condition "${c}" is not in the controlled vocabulary.`);
  for (const d of t.drugs || []) if (!drugById[d]) err('drug-coded', `Drug "${d}" is not in the drug registry.`);

  if (t.status === 'recruiting' && !sites.some((s) => s.status === 'recruiting')) err('status-sites', 'The trial is marked Recruiting but no site is recruiting.');
  const allowed = ALLOWED_SITE_STATUS[t.status];
  if (allowed) for (const s of sites) if (!allowed.includes(s.status)) err('status-sites', `Site "${s.name}" is ${s.status.replace(/_/g, ' ')} but the trial is ${t.status.replace(/_/g, ' ')}.`);
  if (t.status_history && t.status_history.length && t.status_history[0].status !== t.status) err('status-history', 'The newest status history entry must match the current status.');

  for (const s of sites) {
    if (!OPEN_SITE.has(s.status)) continue;
    if (!s.contact_name || !(s.contact_phone || s.contact_email)) err('site-contact', `Open site "${s.name}" needs a named contact with a phone number or email. A central contact alone is not enough.`);
    if (s.status === 'recruiting' && s.slots_open == null) warn('site-slots', `Recruiting site "${s.name}" has not reported open slots.`);
    if (s.slots_open != null && (!Number.isInteger(s.slots_open) || s.slots_open < 0)) err('site-slots', `Site "${s.name}" has an invalid slot count.`);
  }

  let min = 0; let max = 200; let hasDiagnosis = false;
  for (const c of t.eligibility || []) {
    const concept = concepts[c.concept];
    if (!concept) { err('criterion-concept', `Criterion uses "${c.concept}", which is not in the shared criteria library.`); continue; }
    const type = concept.answer_type; const op = c.operator || 'present';
    if (!OPS[type].includes(op)) err('criterion-operator', `${concept.label}: operator "${op}" does not fit a ${type} concept.`);
    if (type === 'number') {
      if (typeof c.value !== 'number' || Number.isNaN(c.value)) err('criterion-value', `${concept.label}: a numeric value is required.`);
      if (op === 'between' && !(typeof c.value2 === 'number' && c.value2 >= c.value)) err('criterion-value', `${concept.label}: the upper value must be at least the lower value.`);
      if (c.unit && c.unit !== concept.unit && !(concept.alt_units && concept.alt_units[c.unit])) err('criterion-unit', `${concept.label}: unit "${c.unit}" is not allowed for this concept.`);
      if (c.kind !== 'must') err('criterion-kind', `${concept.label}: write numeric rules as "must" with the opposite comparison.`);
    }
    if (c.concept === 'diagnosis') { hasDiagnosis = true; if (!conditionByCode[c.value]) err('criterion-value', `Diagnosis criterion uses "${c.value}", which is not a condition code.`); }
    if (c.concept === 'sex' && !['female', 'male'].includes(c.value)) err('criterion-value', 'Sex criterion must be female or male.');
    if (c.temporal && !(c.temporal.within > 0 && ['days', 'weeks', 'months', 'years'].includes(c.temporal.unit))) err('criterion-window', `${concept.label}: the time window needs a positive number and a unit.`);
    if (c.concept === 'age' && c.kind === 'must') {
      if (op === '>=') min = Math.max(min, c.value); if (op === '<=') max = Math.min(max, c.value);
      if (op === 'between') { min = Math.max(min, c.value); max = Math.min(max, c.value2); }
    }
  }
  if (min > max) err('age-range', `The age rules contradict each other (minimum ${min}, maximum ${max}).`);
  if (!hasDiagnosis && !t.accepts_healthy_volunteers) err('criterion-diagnosis', 'Add a diagnosis criterion, or mark the trial as accepting healthy volunteers.');
  if ((t.eligibility || []).length < 3) err('criteria-complete', 'List the full protocol criteria (at least three).');
  if (t.protocol && t.protocol.criteria_complete === false) warn('criteria-complete', 'The sponsor has not attested that the criteria list is the complete protocol list.');

  if (!t.plain_summary || t.plain_summary.trim().length < 40) err('plain-summary', 'A plain-language summary is required.');
  else { const g = fkGrade(t.plain_summary); if (g > 9) err('plain-summary', `The plain-language summary reads at grade ${g.toFixed(1)}; the limit is grade 9.`); }

  if (t.study_type !== 'observational') {
    const s = t.schedule;
    if (!s || !(s.duration_weeks > 0) || s.clinic_visits == null) err('schedule', 'A structured schedule (duration, visits, procedures) is required.');
  }
  if (t.enrollment_target != null && t.enrolled_so_far != null && t.enrolled_so_far > t.enrollment_target * 1.1) warn('enrollment', 'Enrolled count is above the enrollment target.');
  return out;
}

export const hasErrors = (issues) => issues.some((i) => i.level === 'error');
