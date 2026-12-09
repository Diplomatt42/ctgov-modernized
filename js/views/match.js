// The match tool: live patient profile form + EHR/patient presets + clickable verdict filters + doctor handoff packet.
import { persisted, persist, searchState } from '../store.js';
import { evaluateTrial, sortByVerdict, sharedConcepts, VERDICTS } from '../engine/eligibility.js';
import { plainText, ruleText, technicalText, unitSymbol } from '../engine/render.js';
import { esc, verdictBadge, statusBadge, freshnessBadge, fmtDate, slotsText, code } from './components.js';
import { currentRows, describeSearch } from './search.js?v=3';
import { daysAgo } from '../../data/build.js';

const CORE = ['age', 'sex', 'diagnosis', 'prior_lines', 'ecog', 'pregnant_lactating', 'last_systemic_therapy', 'creatinine', 'bilirubin', 'anc', 'platelets', 'hemoglobin'];

export const EXAMPLE_PROFILE = () => ({
  age: 45, sex: 'male', diagnosis: 'ORAL-SCC', prior_lines: 2, ecog: 1, pregnant_lactating: false,
  creatinine: 0.9, bilirubin: 0.6, anc: 3.2, platelets: 220, hemoglobin: 13.1, last_systemic_therapy: daysAgo(10),
});

export const PATIENT_NO_LABS_PROFILE = () => ({
  age: 58, sex: 'female', diagnosis: 'NSCLC-EGFR', prior_lines: 1, ecog: 1, pregnant_lactating: false,
  last_systemic_therapy: daysAgo(35),
});

const HINTS_SKIP = new Set(['age', 'sex', 'diagnosis', 'pregnant_lactating']);

function conditionOptions(ctx, selected) {
  const out = [];
  const walk = (c, depth) => {
    const n = ctx.conditionByCode[c];
    out.push(`<option value="${n.code}" ${selected === n.code ? 'selected' : ''}>${'\u00a0\u00a0'.repeat(depth)}${esc(n.label)}</option>`);
    for (const ch of ctx.taxonomy.children[c] || []) walk(ch, depth + 1);
  };
  ctx.conditions.filter((c) => !c.parent).forEach((c) => walk(c.code, 0));
  return out.join('');
}

function inputFor(concept, value, ctx) {
  const id = `pf-${concept.code}`;
  const label = `<span>${esc(concept.label)}${concept.unit && concept.answer_type === 'number' && concept.unit !== 'points' ? ` <span class="unit">${esc(unitSymbol(concept.unit))}</span>` : ''}</span>`;
  const help = HINTS_SKIP.has(concept.code) ? '' : `<span class="hint">${esc(concept.question)}</span>`;
  if (concept.code === 'diagnosis') {
    return `<label class="field field-wide" for="${id}">${label}<select id="${id}" name="diagnosis"><option value="">Unknown</option>${conditionOptions(ctx, value)}</select></label>`;
  }
  if (concept.code === 'sex') {
    return `<label class="field" for="${id}">${label}<select id="${id}" name="sex"><option value="">Unknown</option>
      <option value="female" ${value === 'female' ? 'selected' : ''}>Female</option><option value="male" ${value === 'male' ? 'selected' : ''}>Male</option></select></label>`;
  }
  if (concept.answer_type === 'boolean') {
    const v = value === true ? 'yes' : value === false ? 'no' : '';
    return `<label class="field" for="${id}">${label}<select id="${id}" name="${concept.code}"><option value="">Unknown</option>
      <option value="yes" ${v === 'yes' ? 'selected' : ''}>Yes</option><option value="no" ${v === 'no' ? 'selected' : ''}>No</option></select>${help}</label>`;
  }
  if (concept.answer_type === 'date') {
    const never = value === 'never';
    const isWashout = concept.code === 'last_systemic_therapy';
    const d10 = daysAgo(10); const d15 = daysAgo(15);
    const nudge = isWashout
      ? `<div class="washout-nudge"><button type="button" class="nudge-btn" data-shift-date="${value === d15 ? d10 : d15}">${value === d15 ? 'Reset to 10 days ago (blocked)' : 'Try 15 days ago (watch washout flip live →)'}</button><span class="nudge-feedback" role="status" aria-live="polite"></span></div>`
      : '';
    return `<div class="field field-wide"><label for="${id}">${label}</label>
      <div class="date-row"><input id="${id}" type="date" name="${concept.code}" value="${never ? '' : esc(value || '')}">
      <label class="check small nowrap"><input type="checkbox" name="${concept.code}__never" ${never ? 'checked' : ''}> Never</label></div>
      ${nudge}${help}</div>`;
  }
  return `<label class="field" for="${id}">${label}<input id="${id}" type="number" step="any" inputmode="decimal" name="${concept.code}" value="${value ?? ''}">${help}</label>`;
}

export function readProfile(form, ctx) {
  const fd = new FormData(form);
  const p = {};
  for (const [k, raw] of fd.entries()) {
    if (k.endsWith('__never')) continue;
    const concept = ctx.concepts[k];
    if (!concept || raw === '') continue;
    if (concept.answer_type === 'number') p[k] = Number(raw);
    else if (concept.answer_type === 'boolean') p[k] = raw === 'yes';
    else p[k] = raw;
  }
  for (const k of Object.keys(ctx.concepts)) if (fd.has(`${k}__never`) && !p[k]) p[k] = 'never';
  return p;
}

export function profileFormHtml(ctx, profile, trials, { compact = false } = {}) {
  const extra = sharedConcepts(trials).map((x) => x.code).filter((c) => !CORE.includes(c) && ctx.concepts[c]).slice(0, 14);
  const srcBanner = persisted.profileSource === 'ehr'
    ? '<div class="source-pill source-ehr">✓ Simulated FHIR EHR import · Patient, Condition, Observation &amp; MedicationAdministration</div>'
    : persisted.profileSource === 'patient'
      ? '<div class="source-pill source-patient">Patient self-entry (no lab values) · Unknown labs stay “Unknown”, never “Not met”</div>'
      : '';
  return `<form class="profile-form${compact ? ' profile-form-compact' : ''}" id="profile-form" autocomplete="off">
    <div class="pf-presets">
      <div class="pf-presets-head"><span class="eyebrow">Quick start · updates verdicts live</span></div>
      <div class="pf-preset-btns">
        <button class="btn btn-primary btn-sm" type="button" id="load-example">Import sample EHR (FHIR)</button>
        <button class="btn btn-sm" type="button" id="load-patient-only">Patient self-entry (no labs)</button>
      </div>
      ${srcBanner}
    </div>
    <div class="pf-scroll">
      <fieldset class="pf-group"><legend>Patient</legend><div class="pf-grid">
        ${['age', 'sex', 'diagnosis', 'prior_lines', 'ecog', 'pregnant_lactating', 'last_systemic_therapy'].map((c) => inputFor(ctx.concepts[c], profile[c], ctx)).join('')}
      </div></fieldset>
      <fieldset class="pf-group"><legend>Key labs <span class="hint inline">(optional)</span></legend><div class="pf-grid pf-labs">
        ${['creatinine', 'bilirubin', 'anc', 'platelets', 'hemoglobin'].map((c) => inputFor(ctx.concepts[c], profile[c], ctx)).join('')}
      </div><p class="hint">Creatinine and bilirubin “× ULN” rules use a 1.2 mg/dL demo ULN; a live EHR feed uses each lab's own ULN.</p></fieldset>
      ${extra.length ? `<details class="pf-group pf-more"><summary>More questions these trials ask <span class="count-pill">${extra.length}</span></summary>
        <p class="hint">Each question comes from the shared criteria library, so one answer is reused by every trial that asks it.</p>
        <div class="pf-grid">${extra.map((c) => inputFor(ctx.concepts[c], profile[c], ctx)).join('')}</div></details>` : ''}
      <div id="profile-json" hidden></div>
    </div>
    <div class="pf-actions pf-sticky-foot">
      <button class="btn btn-primary btn-sm" type="submit" id="run-match">Re-check</button>
      <button class="btn btn-sm" type="button" id="export-profile">View FHIR / JSON</button>
      <button class="btn btn-ghost btn-sm" type="button" id="clear-profile">Clear</button>
    </div>
  </form>`;
}

export function wireProfileForm(container, ctx, onRun, rerender, { onPreset } = {}) {
  const form = container.querySelector('#profile-form');
  const triggerLive = () => {
    const p = readProfile(form, ctx);
    persisted.profile = p; persist();
    onRun(p);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); triggerLive(); });
  form.addEventListener('change', (e) => {
    if (e.target.name && e.target.name.endsWith('__never') && e.target.checked) {
      const base = e.target.name.slice(0, -7);
      const dateInput = form.querySelector(`[name="${base}"]`);
      if (dateInput) dateInput.value = '';
    }
    triggerLive();
  });
  form.addEventListener('input', (e) => {
    if (e.target.type === 'number' || e.target.type === 'date') triggerLive();
  });
  container.querySelectorAll('[data-shift-date]').forEach((btn) => {
    btn.onclick = () => {
      const targetDate = btn.dataset.shiftDate;
      const input = form.querySelector('[name="last_systemic_therapy"]');
      const neverCb = form.querySelector('[name="last_systemic_therapy__never"]');
      const before = new Map([...container.querySelectorAll('.match-item[data-trial]')].map((el) => [el.dataset.trial, el.dataset.verdict]));
      if (neverCb) neverCb.checked = false;
      if (input) input.value = targetDate;
      const d10 = daysAgo(10); const d15 = daysAgo(15);
      btn.dataset.shiftDate = targetDate === d15 ? d10 : d15;
      btn.textContent = targetDate === d15 ? 'Reset to 10 days ago (blocked)' : 'Try 15 days ago (watch washout flip live →)';
      triggerLive();
      const fb = btn.closest('.washout-nudge')?.querySelector('.nudge-feedback');
      if (fb) {
        let changed = 0;
        if (before.size) {
          container.querySelectorAll('.match-item[data-trial]').forEach((el) => {
            if (before.get(el.dataset.trial) && before.get(el.dataset.trial) !== el.dataset.verdict) changed++;
          });
        }
        const resultsEl = container.querySelector('#match-results');
        const msg = changed
          ? `${changed} ${changed === 1 ? 'trial verdict' : 'trial verdicts'} changed`
          : 'Verdicts updated';
        fb.innerHTML = resultsEl
          ? `${esc(msg)} · <button type="button" class="nudge-jump">See results ↓</button>`
          : esc(msg);
        const jump = fb.querySelector('.nudge-jump');
        if (jump && resultsEl) jump.onclick = () => resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  });
  container.querySelector('#load-example').onclick = () => {
    persisted.profile = EXAMPLE_PROFILE();
    persisted.profileSource = 'ehr';
    persist();
    if (onPreset) onPreset('ehr');
    rerender(true);
  };
  const patBtn = container.querySelector('#load-patient-only');
  if (patBtn) patBtn.onclick = () => {
    persisted.profile = PATIENT_NO_LABS_PROFILE();
    persisted.profileSource = 'patient';
    persist();
    if (onPreset) onPreset('patient');
    rerender(true);
  };
  container.querySelector('#clear-profile').onclick = () => {
    persisted.profile = null; persisted.profileSource = null; persist(); rerender(false);
  };
  container.querySelector('#export-profile').onclick = () => {
    const p = readProfile(form, ctx);
    const box = container.querySelector('#profile-json');
    const json = JSON.stringify({
      resourceType: 'ClinicalTrials20PatientProfile',
      fhirMapping: ['Patient', 'Condition', 'Observation', 'MedicationAdministration'],
      version: '0.2',
      generated: new Date().toISOString(),
      answers: p,
    }, null, 2);
    box.hidden = false;
    box.innerHTML = `<div class="json-head"><strong>Profile as JSON (FHIR-aligned)</strong><span class="hint">An EHR populates these fields from FHIR Patient, Condition, Observation and MedicationAdministration resources. Nothing is sent anywhere.</span></div><pre class="json" tabindex="0" id="profile-json-pre">${esc(json)}</pre>`;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
}

export function criterionResultsTable(ev, ctx) {
  const icon = { met: '✓', not_met: '✕', unknown: '?', skipped: '–' };
  const label = { met: 'Met', not_met: 'Not met', unknown: 'Unknown', skipped: 'Does not apply' };
  return `<table class="crit-results"><thead><tr><th scope="col">Result</th><th scope="col">Criterion</th><th scope="col">Rule</th><th scope="col">Patient value</th></tr></thead><tbody>
    ${ev.results.map((r) => `<tr class="cr-${r.status}">
      <td class="nowrap"><span class="cr-icon" aria-hidden="true">${icon[r.status]}</span> ${label[r.status]}</td>
      <td>${esc(technicalText(r.criterion, ctx))}<div class="hint">${esc(plainText(r.criterion, ctx))}</div></td>
      <td><code class="code rule">${esc(ruleText(r.criterion))}</code></td>
      <td class="nowrap">${r.observed === null || r.observed === undefined ? '<span class="muted">—</span>' : esc(displayValue(r.criterion.concept, r.observed, ctx))}</td>
    </tr>`).join('')}</tbody></table>`;
}

function displayValue(concept, v, ctx) {
  if (concept === 'diagnosis') return ctx.conditionByCode[v]?.label || v;
  if (v === true) return 'Yes'; if (v === false) return 'No';
  if (v === 'never') return 'Never';
  const c = ctx.concepts[concept];
  if (c && c.answer_type === 'date') return fmtDate(v);
  return `${v}${c && c.unit && c.answer_type === 'number' && c.unit !== 'points' ? ' ' + unitSymbol(c.unit) : ''}`;
}

export function countsLine(c) {
  return `<span class="counts"><span class="c-met">${c.met} met</span> · <span class="c-not">${c.not_met} not met</span> · <span class="c-unk">${c.unknown} unknown</span>${c.skipped ? ` · <span class="muted">${c.skipped} n/a</span>` : ''}</span>`;
}

// ---------- Printable / Shareable Doctor Summary Packet ----------
export function summaryDialogHtml() {
  return `<dialog id="summary-dialog" class="dialog dialog-wide" aria-labelledby="sum-title" closedby="any">
    <div id="sum-content"></div>
    <div class="pf-actions sum-actions no-print">
      <button type="button" class="btn btn-primary" id="sum-print">Print / Save PDF</button>
      <button type="button" class="btn" id="sum-copy">Copy text for doctor</button>
      <span class="hint inline" id="sum-status" role="status"></span>
      <button type="button" class="btn btn-ghost" id="sum-close" style="margin-left:auto">Close</button>
    </div>
  </dialog>`;
}

export function openDoctorSummaryDialog(root, ev, profile, ctx) {
  const dlg = root.querySelector('#summary-dialog');
  if (!dlg) return;
  const t = ev.trial;
  const met = ev.results.filter((r) => r.status === 'met');
  const notMet = ev.results.filter((r) => r.status === 'not_met');
  const unk = ev.results.filter((r) => r.status === 'unknown');
  const openSites = t.sites.filter((s) => s.status === 'recruiting').slice(0, 3);
  const profileLines = Object.entries(profile || {}).map(([k, v]) => {
    const c = ctx.concepts[k];
    return `${c ? c.label : k}: ${displayValue(k, v, ctx)}`;
  });

  const plainReport = [
    `CLINICAL TRIAL MATCH SUMMARY (Demo — Completing clinicaltrials.gov Modernization)`,
    `Trial: ${t.plain_title} (${t.id} · ${t.phase})`,
    `Official title: ${t.technical_title}`,
    `Preliminary verdict: ${VERDICTS[ev.verdict].label} (${ev.counts.met} met, ${ev.counts.not_met} not met, ${ev.counts.unknown} needs verification)`,
    ``,
    `PATIENT DETAILS ENTERED:`,
    ...(profileLines.length ? profileLines.map((l) => `- ${l}`) : ['- None entered']),
    ``,
    ...(notMet.length ? [`POTENTIAL BLOCKERS (${notMet.length}):`, ...notMet.map((r) => `- [NOT MET] ${technicalText(r.criterion, ctx)} (Patient: ${displayValue(r.criterion.concept, r.observed, ctx)})`), ``] : []),
    ...(unk.length ? [`ITEMS TO VERIFY WITH ONCOLOGIST / LABS (${unk.length}):`, ...unk.map((r) => `- [VERIFY] ${technicalText(r.criterion, ctx)}`), ``] : []),
    `CRITERIA MET (${met.length}):`,
    ...met.map((r) => `- [MET] ${technicalText(r.criterion, ctx)}`),
    ``,
    `SPONSOR CENTRAL CONTACT:`,
    ...(t.sponsor_contact ? [`- ${t.sponsor_contact.team} · Email: ${t.sponsor_contact.email} · Phone: ${t.sponsor_contact.phone}`] : ['- See trial record']),
    ``,
    `OPEN STUDY SITES (up to 3 recruiting sites):`,
    ...(openSites.length ? openSites.map((s) => `- ${s.name} (${s.city}, ${s.state}) · ${s.slots_open ?? '?'} open slots · ${s.contact_confirmed_on ? `Confirmed ${fmtDate(s.contact_confirmed_on)}` : 'Confirmation date unrecorded'} · Contact: ${s.contact_name || 'See record'} ${s.contact_phone || ''}`) : ['- See trial page for site list']),
    ``,
    `Note: Fictional demo record. Final eligibility is always confirmed by the study team.`,
  ].join('\n');

  dlg.querySelector('#sum-content').innerHTML = `
    <div class="sum-packet">
      <div class="sum-head">
        <span class="eyebrow">Clinical match summary packet · for doctor / trial coordinator review</span>
        <h2 id="sum-title">${esc(t.plain_title)}</h2>
        <p class="hint">${code(t.id)} · ${esc(t.phase)} · ${esc(t.sponsor)} · ${verdictBadge(ev.verdict)} ${countsLine(ev.counts)}</p>
      </div>
      <div class="sum-sec"><h3>Patient profile entered</h3>
        <p class="sum-chips">${profileLines.length ? profileLines.map((l) => `<span class="syn-item">${esc(l)}</span>`).join(' ') : '<span class="muted">No patient values entered.</span>'}</p>
      </div>
      ${notMet.length ? `<div class="sum-sec sum-sec-bad"><h3>Potential blockers to discuss (${notMet.length})</h3>
        <ul class="plain-list plain-no">${notMet.map((r) => `<li><strong>${esc(technicalText(r.criterion, ctx))}</strong> <span class="hint inline">(Patient: ${esc(displayValue(r.criterion.concept, r.observed, ctx))})</span></li>`).join('')}</ul></div>` : ''}
      ${unk.length ? `<div class="sum-sec sum-sec-unk"><h3>Needs verification / missing labs (${unk.length})</h3>
        <ul class="plain-list">${unk.map((r) => `<li>${esc(technicalText(r.criterion, ctx))}</li>`).join('')}</ul></div>` : ''}
      <div class="sum-sec"><h3>Criteria met (${met.length})</h3>
        <ul class="plain-list plain-yes">${met.map((r) => `<li>${esc(technicalText(r.criterion, ctx))}</li>`).join('')}</ul></div>
      <div class="sum-sec"><h3>Open sites &amp; direct contacts</h3>
        ${t.sponsor_contact ? `<p class="hint" style="margin-bottom:8px"><strong>Sponsor study contact:</strong> ${esc(t.sponsor_contact.team)} · <span class="mono-s">${esc(t.sponsor_contact.email)}</span> · <span class="mono-s">${esc(t.sponsor_contact.phone)}</span></p>` : ''}
        ${openSites.length ? `<ul class="sum-sites">${openSites.map((s) => `<li><strong>${esc(s.name)}</strong> (${esc(s.city)}, ${esc(s.state)}) · ${slotsText(s.slots_open, s.waitlist)} · <span class="hint inline">${s.contact_confirmed_on ? `Confirmed ${esc(fmtDate(s.contact_confirmed_on))}` : 'Confirmation unrecorded'}</span><div class="hint">${esc(s.contact_name || '')} · <span class="mono-s">${esc(s.contact_phone || '')}</span> · <span class="mono-s">${esc(s.contact_email || '')}</span></div></li>`).join('')}</ul>` : '<p class="muted">See full trial record for site contacts.</p>'}
      </div>
      <p class="hint">Generated from structured eligibility criteria in Completing clinicaltrials.gov Modernization (demo). Final eligibility is always confirmed by the study team.</p>
    </div>`;

  const status = dlg.querySelector('#sum-status');
  status.textContent = '';
  dlg.querySelector('#sum-print').onclick = () => { window.print(); };
  dlg.querySelector('#sum-copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(plainReport);
      status.textContent = 'Copied to clipboard ✓';
    } catch {
      status.textContent = 'Copy unavailable in this browser — use Print / Save PDF.';
    }
  };
  dlg.querySelector('#sum-close').onclick = () => dlg.close();
  dlg.showModal();
}

/** Full-page match tool (#/match): runs against the current search result set (with inline scope switcher). */
export function renderMatch(root, route, ctx) {
  let activeVerdictFilter = null;
  const SCOPE_PRESETS = [
    { key: 'PANCREATIC', label: 'Pancreatic cancer' },
    { key: 'TONGUE-CA', label: 'Head & neck / Oral cancer' },
    { key: 'NSCLC-EGFR', label: 'EGFR lung cancer' },
    { key: 'BREAST', label: 'Breast cancer' },
    { key: '', label: 'All open trials' },
  ];

  const draw = (autoRun) => {
    const rows = currentRows(ctx);
    const trials = rows.map((r) => r.trial);
    const profile = persisted.profile || {};
    root.innerHTML = `<div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Search</a> › Search for trials as a clinician</nav>
      <header class="page-head"><h1>Search for trials as a clinician</h1>
        <p class="lede">Import a sample EHR summary or enter what you know. Every field updates eligibility verdicts live—and unknown answers stay unknown, never disqualifying the patient.</p>
        <div class="scope-bar" aria-label="Trials being checked">
          <span class="scope-label">Testing against <strong>${esc(describeSearch(ctx))}</strong> (${trials.length} trials):</span>
          <div class="scope-btns">
            ${SCOPE_PRESETS.map((sp) => `<button type="button" class="scope-btn${(searchState.condition || '') === sp.key && !searchState.drug && !searchState.text ? ' active' : ''}" data-scope="${sp.key}">${esc(sp.label)}</button>`).join('')}
          </div>
        </div>
      </header>
      <div class="match-layout">
        <section aria-labelledby="pf-h" class="panel match-panel"><h2 id="pf-h" class="panel-title">Patient profile</h2>${profileFormHtml(ctx, profile, trials)}</section>
        <section aria-labelledby="mr-h" class="match-results" id="match-results"><h2 id="mr-h" class="panel-title">Results</h2>
          <div class="empty"><p><strong>Pick a quick-start preset</strong> (or enter any patient detail) to see live trial-by-trial eligibility verdicts.</p>
          <p class="hint">Try <strong>Import sample EHR (FHIR)</strong> to see a head-and-neck cancer patient matched across 10 trials, then click <em>Try 15 days ago</em> to watch two washout-blocked trials flip from Unlikely to Likely / Possibly eligible in real time.</p></div></section>
      </div>
      ${summaryDialogHtml()}
    </div>`;

    root.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.onclick = () => {
        Object.assign(searchState, { condition: btn.dataset.scope || null, drug: null, sponsor: null, site: null, text: '', includeBroader: true });
        activeVerdictFilter = null;
        draw(!!persisted.profile);
      };
    });

    const run = (p) => drawResults(root, root.querySelector('#match-results'), trials, p, ctx, activeVerdictFilter, (nextFilter) => {
      activeVerdictFilter = nextFilter;
      run(p);
    });
    wireProfileForm(root, ctx, run, draw, {
      onPreset: (kind) => {
        // Align search scope with preset so visitors immediately see rich matches without empty noise
        if (kind === 'ehr') Object.assign(searchState, { condition: 'TONGUE-CA', drug: null, sponsor: null, site: null, text: '', includeBroader: true });
        else if (kind === 'patient') Object.assign(searchState, { condition: 'NSCLC-EGFR', drug: null, sponsor: null, site: null, text: '', includeBroader: true });
        activeVerdictFilter = null;
      },
    });
    if (autoRun && persisted.profile) run(persisted.profile);
  };
  draw(!!persisted.profile);
}

function drawResults(root, el, trials, profile, ctx, activeFilter, onFilter) {
  const evs = sortByVerdict(trials.map((t) => evaluateTrial(t, profile, ctx)));
  const tally = {}; for (const e of evs) tally[e.verdict] = (tally[e.verdict] || 0) + 1;
  const shown = activeFilter ? evs.filter((e) => e.verdict === activeFilter) : evs;
  el.innerHTML = `<div class="mr-head-row">
      <h2 id="mr-h" class="panel-title">Results <span class="muted">· ${shown.length}${activeFilter ? ` of ${evs.length}` : ''} trials</span></h2>
      ${activeFilter ? `<button type="button" class="btn btn-ghost btn-sm" id="clear-vfilter">Showing ${esc(VERDICTS[activeFilter].label)} · Show all</button>` : '<span class="hint inline">Click a verdict card to filter</span>'}
    </div>
    <div class="verdict-tally" role="group" aria-label="Filter results by verdict">${Object.keys(VERDICTS).map((v) => `
      <button type="button" class="tally tally-${v}${activeFilter === v ? ' tally-active' : ''}" data-vfilter="${v}" aria-pressed="${activeFilter === v}">
        <span class="tally-n">${tally[v] || 0}</span><span>${VERDICTS[v].label}</span>
      </button>`).join('')}</div>
    ${shown.length ? `<ol class="match-list">${shown.map((e) => `<li class="match-item" data-verdict="${e.verdict}" data-trial="${e.trial.id}">
      <details>
        <summary>
          <div class="mi-head">${verdictBadge(e.verdict)} ${countsLine(e.counts)}</div>
          <div class="mi-title"><a href="#/trial/${e.trial.id}?view=clinician">${esc(e.trial.plain_title)}</a> <code class="code">${e.trial.id}</code></div>
          <div class="mi-meta">${statusBadge(e.trial.status, e.trial.study_type)} <span class="phase">${esc(e.trial.phase)}</span> ${freshnessBadge(e.trial.last_verified, ctx.today, { status: e.trial.status })}
            ${e.trial.access && e.trial.access.remote_screening ? '<span class="tag tag-access">Telehealth screening</span>' : ''}
            ${e.verdict === 'unlikely' ? `<span class="mi-why">Blocked by: ${esc(e.results.filter((r) => r.status === 'not_met').map((r) => ctx.concepts[r.criterion.concept]?.label || r.criterion.concept).join(', '))}</span>` : ''}</div>
        </summary>
        <div class="mi-detail-bar">
          <a class="btn btn-sm" href="#/trial/${e.trial.id}?view=clinician">Open full trial record →</a>
          <button type="button" class="btn btn-sm" data-print-trial="${e.trial.id}">Print / share summary for doctor</button>
        </div>
        <div class="table-wrap">${criterionResultsTable(e, ctx)}</div>
      </details></li>`).join('')}</ol>` : `<div class="empty"><p><strong>No trials with verdict “${esc(VERDICTS[activeFilter].label)}”.</strong></p><button type="button" class="btn btn-sm" id="empty-vfilter">Show all ${evs.length} trials</button></div>`}`;

  el.querySelectorAll('[data-vfilter]').forEach((b) => {
    b.onclick = () => onFilter(activeFilter === b.dataset.vfilter ? null : b.dataset.vfilter);
  });
  const clr = el.querySelector('#clear-vfilter') || el.querySelector('#empty-vfilter');
  if (clr) clr.onclick = () => onFilter(null);
  const byId = Object.fromEntries(evs.map((e) => [e.trial.id, e]));
  el.querySelectorAll('[data-print-trial]').forEach((b) => {
    b.onclick = () => openDoctorSummaryDialog(root, byId[b.dataset.printTrial], profile, ctx);
  });
}
