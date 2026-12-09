# Authoring guide for V2 demo trials

Everything is fictional except condition names. Each author writes ONE file and touches nothing else.

## File shape

```js
// data/trials/batch-x.js
import { daysAgo, at, must, mustNot, history, schedule, registration, protocol, results,
  adult, consent, notPregnant, ecog01, crULN, biliULN, anc, plt, hgb, washout, noInvestigational, measurable,
  noBrainMets, noAutoimmune, contraception, visits, priorLines, RECHALLENGE } from './common.js';

export const trials = [ { ... }, { ... } ];
```

Read these before writing: `data/trials/common.js` (shared criterion snippets), `data/build.js` (builders),
`data/concepts.js` (the ONLY eligibility concepts you may use), `data/conditions.js` (condition codes),
`data/drugs.js` (the ONLY drugs you may use; match drug to condition by its class/mechanism), `data/sponsors.js`,
`data/vocab.js` (settings, lines, biomarkers, procedures), and 2–3 trials in `data/trials/core.js` as style examples
(core.js uses the old `site()` builder; you must use `at()`). To pick sites, list the registry:
`node -e "import('./data/sites.js').then(m=>m.sites.forEach(s=>console.log(s.id,s.name,'|',s.city,'|',s.type,'|',s.focus.join(','))))"`

## Trial fields (all required unless marked optional)

- `id`: 'DEMO-0NNNN' from your assigned range, in order.
- `plain_title`: plain words a patient would use. `technical_title`: protocol-style, names the drug and its code.
- `conditions`: 1–2 codes from conditions.js. `drugs`: ids from drugs.js ([] for device, behavioral or procedure studies).
- `study_type`: 'interventional' | 'observational' | 'expanded_access'.
- `phase`: 'Phase 1' | 'Phase 1/2' | 'Phase 2' | 'Phase 3' | 'Phase 4' | 'N/A' (observational, device, behavioral and expanded access use 'N/A').
- `setting`: a key of SETTINGS in vocab.js. `line_of_therapy`: a key of LINES or null. `biomarkers`: keys of BIOMARKERS ([] if none).
- `status`: recruiting | not_yet_recruiting | active_not_recruiting | completed | suspended | terminated.
- `status_history`: `history([[status, daysAgo, note?], ...])`, newest first; the first entry must equal `status`.
- `last_verified`: `daysAgo(N)` — when the sponsor last confirmed the record. `null` only for 1 trial per batch at most.
- `registration`: `registration(firstEnrolledDaysAgo | null, registeredDaysAgo)`. On time = registered before, or within 21 days after, first enrollment. Make about 1 trial in 10 late (registered 40–200 days after first enrollment). Use null for first enrolled if not yet recruiting.
- `protocol`: `protocol('2.0', datedDaysAgo, true)`; pass `false` as the third argument for about 1 trial in 12 (criteria not attested complete).
- `plain_summary`: 3–5 short sentences, Flesch-Kincaid grade under 8. Short words, short sentences, no jargon.
- `what_to_expect`: 2–4 short plain sentences.
- `schedule`: `schedule({ weeks, visits, remote, hours, overnights, procedures: { infusion: 8, ct_scan: 3, blood_draw: 10 } })` — procedure keys from PROCEDURES in vocab.js. Must agree with what_to_expect. Required for every trial (for observational studies describe the data-collection visits).
- `eligibility`: 6–14 criteria (see rules below).
- `sites`: 3–8 entries, each `at('SITE-0NNN', siteStatus, slotsOpen, opts?)`. Each site at most once per trial. Pick sites whose focus fits the condition (or 'general'); spread across cities.
- `design`: `{ allocation, masking, model, arms: [{ label, type, description, drugs: [] }], primary_outcomes: [{ measure, time_frame }], secondary_outcomes: [...] }`. allocation: 'Randomized' | 'Non-randomized' | 'N/A (single arm)'. Arm type: 'Experimental' | 'Active comparator' | 'Placebo comparator' | 'No intervention' | 'Observational cohort'.
- `sponsor`: a sponsor ID from sponsors.js, e.g. 'SPN-031'. Do not set sponsor_type.
- `enrollment_target`, `enrolled_so_far` (0 if not yet recruiting; never above target), `accepts_healthy_volunteers` (boolean), `sex`: 'all' | 'female' | 'male'.
- `results` (only for completed or terminated trials): `results(postedDaysAgo)` or `results(null)` if not posted.
- `linked` (optional, about 1 trial in 3): `{ other_ids: ['EUCT-DEMO-2025-501234'], publications: ['Fictional citation (demo journal), 2026'] }`. Every string must contain the word "demo".

## Site rules

- Site status must fit the trial status. Recruiting trial: at least one 'recruiting' site; others may be 'not_yet_recruiting', 'active_not_recruiting', 'completed', 'closed'. Not yet recruiting trial: all sites 'not_yet_recruiting'. Active-not-recruiting: sites 'active_not_recruiting' | 'completed' | 'closed'. Completed/terminated: 'completed' | 'closed'. Suspended: 'suspended' | 'closed' | 'active_not_recruiting'.
- `slotsOpen`: integer for recruiting sites (0 is allowed; pair 0 with `{ waitlist: true }` or `{ waitlist: false }`), `null` for a recruiting site that has not reported (rare, about 1 site in 15), `null` or 0 for sites that are not recruiting.
- opts: `{ waitlist: true|false, confirmed: days, check: 'bounced' | 'no_answer', inv: 'INV-0NNN' }`. Leave opts out for most sites. Use `check: 'bounced'` or `'no_answer'` on about 1 open site in 20. Use `confirmed: 45..200` on a few sites to show stale site data. Do not pass `contact` (the builder assigns a coordinator from the site's staff).

## Freshness mix for `last_verified` (open trials are meant to be re-confirmed monthly)

About 60% within 30 days, 15% 31–90 days, 15% 91–400 days, 8% over 400 days, at most one `null`.

## Eligibility rules

- Use `must(concept, operator, value, extra)` / `mustNot(...)` or the shared snippets. Concepts ONLY from concepts.js. If no concept fits a criterion, leave that criterion out. Do not invent concepts.
- number concepts: kind `must` only, operators '>=', '<=', '=', 'between' (with `extra.value2`). Unit is the concept's own unit, or 'x ULN' for creatinine, bilirubin and alt.
- boolean concepts: `must(x, 'present')` or `mustNot(x, 'present')` (value omitted/null).
- date concepts (last_systemic_therapy, investigational_drug, recent_mi_stroke, prior_radiation, major_surgery, live_vaccine, prior_glp1): `mustNot(x, 'present', null, { temporal: { within: 28, unit: 'days' } })`.
- diagnosis: `must('diagnosis', '=', 'CODE')` — required in every trial except healthy-volunteer studies. `mustNot('diagnosis', '=', 'CODE')` is allowed.
- sex: `must('sex', '=', 'female')` for single-sex trials (and set `sex`).
- prior_lines '=' only with value 0 (treatment-naive).
- Every criterion needs `technical` text in protocol wording (the snippets already have it). No real drug names in any text: say "platinum-based chemotherapy", "standard therapy", "a statin", "an SSRI", "background insulin" (drug classes are fine; named real drugs, real brands, real companies, real hospitals and NCT numbers are not).
- Pregnancy: `notPregnant()`; add `applies_to: 'female'` on any other sex-specific rule.
- If the trial has biomarkers with a mapped concept (see BIOMARKERS), include the matching criterion.

## Check your work

`node tools/check_batch.mjs data/trials/batch-x.js <expectedCount>` must print `OK: no problems`. Fix everything it reports.
Do not edit any file other than your own. Do not commit.
