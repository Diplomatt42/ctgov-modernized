// Computable eligibility: evaluate structured criteria against a patient profile.
// A profile is a flat map { conceptCode: value }. Dates are ISO strings; the string 'never'
// means "has never happened" (different from unknown). Missing keys are unknown.

const DAYS_PER = { day: 1, days: 1, week: 7, weeks: 7, month: 30.44, months: 30.44, year: 365.25, years: 365.25 };
const DAY = 86400000;

export const VERDICTS = {
  likely: { label: 'Likely eligible', rank: 0 },
  possibly: { label: 'Possibly eligible', rank: 1 },
  insufficient: { label: 'Not enough info', rank: 2 },
  unlikely: { label: 'Unlikely eligible', rank: 3 },
};

/** Threshold converted to the concept's base unit (e.g. 1.5 x ULN creatinine → 1.8 mg/dL). */
export function thresholdInBase(criterion, concept, v = criterion.value) {
  if (v === undefined || v === null || typeof v !== 'number') return v;
  if (criterion.unit && concept && criterion.unit !== concept.unit) {
    const f = concept.alt_units && concept.alt_units[criterion.unit];
    if (f) return +(v * f).toFixed(4);
  }
  return v;
}

function isBlank(v) { return v === undefined || v === null || v === ''; }

/**
 * Evaluate one criterion.
 * @returns {{status:'met'|'not_met'|'unknown'|'skipped', observed:any, truth:boolean|null, reason:string}}
 */
export function evaluateCriterion(criterion, profile, ctx = {}) {
  const { concepts = {}, taxonomy = null, today = new Date() } = ctx;
  const concept = concepts[criterion.concept] || {};
  const sex = profile.sex;
  if (criterion.applies_to && criterion.applies_to !== 'all' && !isBlank(sex) && sex !== criterion.applies_to) {
    return { status: 'skipped', observed: sex, truth: null, reason: `Applies to ${criterion.applies_to} participants only` };
  }
  const v = profile[criterion.concept];
  if (isBlank(v)) return { status: 'unknown', observed: null, truth: null, reason: 'Not in profile' };

  let truth = null;
  const op = criterion.operator || 'present';
  const type = concept.answer_type || (typeof v === 'number' ? 'number' : typeof v === 'boolean' ? 'boolean' : 'choice');

  if (criterion.concept === 'diagnosis') {
    truth = v === criterion.value || (taxonomy ? taxonomy.isDescendant(v, criterion.value) : false);
  } else if (type === 'date') {
    if (v === 'never') truth = false;
    else {
      const when = new Date(String(v).length === 10 ? v + 'T00:00:00' : v);
      if (Number.isNaN(when.getTime())) return { status: 'unknown', observed: v, truth: null, reason: 'Unreadable date' };
      if (criterion.temporal) {
        const t = new Date(today); t.setHours(0, 0, 0, 0);
        const ageDays = (t - when) / DAY;
        const windowDays = criterion.temporal.within * (DAYS_PER[criterion.temporal.unit] || 1);
        truth = ageDays <= windowDays;
      } else truth = true;
    }
  } else if (type === 'boolean') {
    const b = v === true || v === 'yes' || v === 'true';
    truth = op === 'present' ? b : b === criterion.value;
  } else if (type === 'number') {
    const n = Number(v);
    if (Number.isNaN(n)) return { status: 'unknown', observed: v, truth: null, reason: 'Not a number' };
    const a = thresholdInBase(criterion, concept, criterion.value);
    const b = thresholdInBase(criterion, concept, criterion.value2);
    switch (op) {
      case '>=': truth = n >= a; break;
      case '<=': truth = n <= a; break;
      case '=': truth = n === a; break;
      case 'between': truth = n >= a && n <= b; break;
      case 'present': truth = n > 0; break;
      default: return { status: 'unknown', observed: v, truth: null, reason: `Unsupported operator ${op}` };
    }
  } else {
    truth = op === 'present' ? !isBlank(v) : v === criterion.value;
  }
  const met = criterion.kind === 'must_not' ? !truth : truth;
  return { status: met ? 'met' : 'not_met', observed: v, truth, reason: '' };
}

/** Verdict from counts. Any not_met → unlikely; all met → likely; > half met → possibly; else insufficient. */
export function verdictFromCounts({ met, not_met, unknown }) {
  const total = met + not_met + unknown;
  if (not_met > 0) return 'unlikely';
  if (total > 0 && met === total) return 'likely';
  if (met > total / 2) return 'possibly';
  return 'insufficient';
}

export function evaluateTrial(trial, profile, ctx = {}) {
  const results = trial.eligibility.map((c) => ({ criterion: c, ...evaluateCriterion(c, profile, ctx) }));
  const counts = { met: 0, not_met: 0, unknown: 0, skipped: 0 };
  for (const r of results) counts[r.status] += 1;
  const verdict = verdictFromCounts(counts);
  return { trial, verdict, counts, results };
}

export function sortByVerdict(evaluations) {
  return [...evaluations].sort((a, b) =>
    VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank ||
    b.counts.met - a.counts.met || a.counts.unknown - b.counts.unknown);
}

/** Concepts asked by a set of trials, most-shared first — the "shared questions" for the match form. */
export function sharedConcepts(trials) {
  const freq = {};
  for (const t of trials) for (const c of new Set(t.eligibility.map((e) => e.concept))) freq[c] = (freq[c] || 0) + 1;
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).map(([code, n]) => ({ code, trials: n }));
}
