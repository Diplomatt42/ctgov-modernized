import { persisted, persist, toggleSavedTrial, searchState } from '../store.js';
import { evaluateTrial } from '../engine/eligibility.js';
import { plainText, technicalText, ruleText, operatorLabel, valueCell, unitSymbol, legacyParagraph } from '../engine/render.js';
import { openSlots, ageBounds, trialSex } from '../engine/search.js';
import { freshness, CYCLE_DAYS } from '../engine/freshness.js';
import { changeFeed, CHANGE_TYPES } from '../engine/changes.js';
import { trialIssues } from '../engine/compliance.js';
import { nearestSite } from '../engine/geo.js';
import { SETTINGS, LINES, BIOMARKERS, PROCEDURES, OUTCOMES } from '../../data/vocab.js';
import { esc, statusBadge, freshnessBadge, fmtDate, fmtMiles, slotsText, code, section, STATUS_LABEL, SPONSOR_TYPE_LABEL, CATEGORY_LABEL, verdictBadge, contactCheck, STUDY_TYPE_LABEL } from './components.js?v=2';
import { profileFormHtml, wireProfileForm, criterionResultsTable, countsLine, openDoctorSummaryDialog, summaryDialogHtml } from './match.js?v=7';
import { sponsorFormHtml } from './register.js?v=6';
import { siteMap } from './map.js';

const VIEWS = {
  patient: { label: 'Patient', hint: 'Plain language first', order: ['summary', 'expect', 'elig_plain', 'sites'] },
  clinician: { label: 'Clinician', hint: 'Criteria and match tool first', order: ['elig_table', 'match', 'design', 'sites'] },
  sponsor: { label: 'Sponsor', hint: 'How the record was entered', order: ['sponsor_form', 'history'] },
};
const ALL_SECTIONS = ['summary', 'expect', 'elig_plain', 'elig_table', 'match', 'sites', 'design', 'history', 'sponsor_form'];
const TITLES = {
  summary: 'Summary', expect: 'What to expect: visits and procedures', elig_plain: 'Who can join (plain language)', elig_table: 'Eligibility criteria (structured)',
  match: 'Check a patient against this trial', sites: 'Sites and contacts', design: 'Study design, arms and outcomes',
  history: 'Record history and study change feed', sponsor_form: 'Sponsor entry form (as submitted)',
};
const OUTCOME_LABEL = Object.fromEntries(OUTCOMES.map((o) => [o.code, o.label]));

export function renderTrial(root, route, ctx) {
  const t = ctx.trialById[route.params[0]];
  if (!t) { root.innerHTML = `<div class="wrap"><h1>Trial not found</h1><p><a href="#/">Back to search</a></p></div>`; return; }
  const view = VIEWS[route.query.view] ? route.query.view : 'patient';
  const f = freshness(t.last_verified, ctx.today, t.status);
  const slots = openSlots(t);
  const saved = persisted.savedTrials.includes(t.id);
  const alertOn = !!persisted.alerts[t.id];
  const order = [...VIEWS[view].order, ...ALL_SECTIONS.filter((s) => !VIEWS[view].order.includes(s))];

  const builders = {
    summary: () => summarySection(t, ctx),
    expect: () => expectSection(t),
    elig_plain: () => eligPlain(t, ctx),
    elig_table: () => eligTable(t, ctx),
    match: () => `<div id="trial-match"></div>`,
    sites: () => sitesSection(t, ctx),
    design: () => designSection(t, ctx),
    history: () => historySection(t, ctx),
    sponsor_form: () => sponsorFormHtml(t, ctx, { readonly: true }),
  };
  const subs = {
    elig_table: `${t.eligibility.length} criteria`, sites: `${t.sites.length} sites`,
    sponsor_form: 'read-only', elig_plain: `${t.eligibility.length} rules`,
    expect: t.schedule ? `${t.schedule.clinic_visits} clinic visits` : '',
  };
  const banner = f.level === 'stale' || f.level === 'unknown'
    ? `<div class="alert alert-warn" role="alert"><strong>Unverified record.</strong> ${f.level === 'stale' ? `The sponsor last confirmed this record ${f.days} days ago (${fmtDate(t.last_verified)}).` : 'The sponsor has never confirmed this record.'} Open trials are meant to be confirmed every ${CYCLE_DAYS} days. Status, sites and slots below may be wrong. Call a site contact before relying on it.</div>`
    : f.level === 'aging' ? `<div class="alert alert-note" role="status"><strong>Confirmation overdue.</strong> The sponsor last confirmed this record ${f.days} days ago. Open trials are meant to be confirmed every ${CYCLE_DAYS} days.</div>` : '';

  root.innerHTML = `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Search</a> › <span>${esc(t.id)}</span></nav>
    ${banner}
    <header class="trial-head">
      <div class="trial-ids">${code(t.id)} ${statusBadge(t.status, t.study_type)} <span class="phase">${esc(t.phase)}</span>
        ${t.study_type !== 'interventional' ? `<span class="tag tag-type">${esc(STUDY_TYPE_LABEL[t.study_type])}</span>` : ''}
        ${freshnessBadge(t.last_verified, ctx.today, { long: true, status: t.status })}</div>
      <h1>${esc(t.plain_title)}</h1>
      <p class="tech-title"><span class="label-sm">Official title</span> ${esc(t.technical_title)}</p>
      ${t.study_type === 'expanded_access' ? '<p class="alert alert-note">This is an expanded access program, not a trial. It offers an investigational drug to people who cannot join a study. It is listed with the same structured fields as trials.</p>' : ''}
      <div class="trial-actions">
        <button class="btn" id="save-trial" aria-pressed="${saved}">${saved ? '★ Saved' : '☆ Save trial'}</button>
        <button class="btn" id="alert-trial" aria-pressed="${alertOn}">${alertOn ? '🔔 Alert on' : 'Alert me to changes'}</button>
        <button class="btn" type="button" data-report="">Report a problem</button>
        <a class="btn btn-ghost" href="#/api/${t.id}">View as JSON</a>
      </div>
    </header>
    <div class="view-tabs" role="tablist" aria-label="Choose a view of this record">
      ${Object.entries(VIEWS).map(([k, v]) => `<a role="tab" href="#/trial/${t.id}?view=${k}" id="tab-${k}" aria-selected="${k === view}" class="tab ${k === view ? 'active' : ''}" data-view="${k}">
        <span class="tab-label">${v.label}</span><span class="tab-hint">${v.hint}</span></a>`).join('')}
    </div>
    <p class="view-note">Same record, three views. Sections outside this view's focus are collapsed below, never removed.</p>
    <div class="trial-layout">
      <div class="trial-main" role="tabpanel" aria-labelledby="tab-${view}">
        ${order.map((s) => section(s, TITLES[s], builders[s](), { open: VIEWS[view].order.includes(s), focus: VIEWS[view].order.includes(s), sub: subs[s] || '' })).join('')}
      </div>
      <aside class="trial-side" aria-label="Record facts">
        <div class="panel fresh-panel fresh-panel-${f.level}">
          <h2 class="panel-title">Record freshness</h2>
          <dl class="facts">
            <div><dt>Last confirmed</dt><dd>${fmtDate(t.last_verified)}<br>${freshnessBadge(t.last_verified, ctx.today, { status: t.status })}</dd></div>
            <div><dt>Overall status</dt><dd>${statusBadge(t.status)}</dd></div>
            <div><dt>Open slots</dt><dd>${slotsText(slots)}<span class="hint"> across ${t.sites.filter((s) => s.status === 'recruiting').length} recruiting sites</span></dd></div>
            <div><dt>Enrollment</dt><dd><span class="tnum">${t.enrolled_so_far.toLocaleString()} / ${t.enrollment_target.toLocaleString()}</span>
              <div class="meter" role="img" aria-label="${Math.round((100 * t.enrolled_so_far) / t.enrollment_target)}% enrolled"><span style="width:${Math.min(100, (100 * t.enrolled_so_far) / t.enrollment_target).toFixed(0)}%"></span></div></dd></div>
          </dl>
          <h3 class="panel-sub">Status history</h3>
          <ol class="history">${t.status_history.map((h) => `<li><time datetime="${h.date}">${fmtDate(h.date)}</time> ${statusBadge(h.status)}${h.note ? `<span class="hint">${esc(h.note)}</span>` : ''}</li>`).join('')}</ol>
          <p class="hint">${f.level === 'closed' ? 'This trial is no longer open, so it has no confirmation duty.' : `Sponsors confirm open trials every ${CYCLE_DAYS} days. Missed cycles are flagged here and on the sponsor's compliance record.`}</p>
        </div>
        <div class="panel">
          <h2 class="panel-title">At a glance</h2>
          <dl class="facts">
            <div><dt>Sponsor</dt><dd><a href="#search--sponsor--${t.sponsor_id}">${esc(t.sponsor)}</a> <span class="hint">(${esc(SPONSOR_TYPE_LABEL[t.sponsor_type])})</span></dd></div>
            ${t.sponsor_contact ? `<div><dt>Study email</dt><dd><span class="mono-s">${esc(t.sponsor_contact.email)}</span><span class="hint mono-s">${esc(t.sponsor_contact.phone)}</span></dd></div>` : ''}
            <div><dt>Conditions</dt><dd>${t.conditions.map((c) => `<a href="#/?condition=${c}">${esc(ctx.conditionByCode[c].label)}</a> ${code(c)}`).join('<br>')}</dd></div>
            ${t.setting !== 'any' ? `<div><dt>Stage or setting</dt><dd>${esc(SETTINGS[t.setting])}</dd></div>` : ''}
            ${t.line_of_therapy ? `<div><dt>Line of therapy</dt><dd>${esc(LINES[t.line_of_therapy])}</dd></div>` : ''}
            ${t.biomarkers.length ? `<div><dt>Biomarkers</dt><dd>${t.biomarkers.map((b) => `<span class="tag tag-bio">${esc(BIOMARKERS[b].label)}</span>`).join(' ')}</dd></div>` : ''}
            ${t.drugs.length ? `<div><dt>Drugs</dt><dd>${t.drugs.map((d) => `<a href="#/drug/${d}">${esc(ctx.drugById[d].generic)}</a> ${code(ctx.drugById[d].codes[0])}`).join('<br>')}</dd></div>` : ''}
            <div><dt>Ages</dt><dd>${(() => { const b = ageBounds(t); return b.max >= 120 ? `${b.min}+` : `${b.min}–${b.max}`; })()}</dd></div>
            <div><dt>Sex</dt><dd>${{ all: 'All', female: 'Female only', male: 'Male only' }[trialSex(t)]}</dd></div>
            <div><dt>Healthy volunteers</dt><dd>${t.accepts_healthy_volunteers ? 'Accepted' : 'No'}</dd></div>
            ${t.access && (t.access.remote_screening || t.access.local_labs || t.access.travel_support) ? `<div><dt>Remote access</dt><dd><div class="tags">${t.access.remote_screening ? '<span class="tag tag-access">Telehealth screening</span>' : ''}${t.access.local_labs ? '<span class="tag tag-access">Local labs allowed</span>' : ''}${t.access.travel_support ? '<span class="tag tag-travel">Travel support</span>' : ''}</div></dd></div>` : ''}
          </dl>
        </div>
        <p class="disclaimer">Listing a study here does not mean it has been evaluated or approved by the federal government. All data in this demo is fictional.</p>
      </aside>
    </div>
    ${reportDialogHtml()}
    ${summaryDialogHtml()}
  </div>`;

  root.querySelector('#save-trial').onclick = (e) => {
    const on = toggleSavedTrial(t.id);
    e.target.textContent = on ? '★ Saved' : '☆ Save trial'; e.target.setAttribute('aria-pressed', on);
  };
  root.querySelector('#alert-trial').onclick = (e) => {
    persisted.alerts[t.id] = !persisted.alerts[t.id]; persist();
    const on = persisted.alerts[t.id];
    e.target.textContent = on ? '🔔 Alert on' : 'Alert me to changes'; e.target.setAttribute('aria-pressed', on);
  };
  wireReportDialog(root, t);
  wireStudyFeed(root, t);
  drawTrialMatch(root, t, ctx);
}

// ---------- report a problem (rec. 1.4) ----------
function reportDialogHtml() {
  return `<dialog id="report-dialog" class="dialog" aria-labelledby="report-title" closedby="any">
    <form method="dialog" id="report-form">
      <h2 id="report-title">Report a problem with this record</h2>
      <p class="hint" id="report-about"></p>
      <label class="field" for="report-kind"><span>What is wrong?</span>
        <select id="report-kind" name="kind" autofocus>
          <option value="contact">The contact did not answer or the details are wrong</option>
          <option value="closed">The site says it is not enrolling</option>
          <option value="slots">The open-slot count is wrong</option>
          <option value="criteria">An eligibility rule is missing or wrong</option>
          <option value="other">Something else</option>
        </select></label>
      <label class="field" for="report-note"><span>Details (optional)</span><textarea id="report-note" name="note" rows="3"></textarea></label>
      <p class="hint">In a live registry this goes to the sponsor and is logged on the record. In this demo it is saved on this device only.</p>
      <div class="pf-actions"><button class="btn btn-primary" value="send">Send report</button><button class="btn" value="cancel" formnovalidate>Cancel</button></div>
    </form></dialog>`;
}
function wireReportDialog(root, t) {
  const dlg = root.querySelector('#report-dialog');
  let target = '';
  root.querySelectorAll('[data-report]').forEach((b) => { b.onclick = () => {
    target = b.dataset.report;
    root.querySelector('#report-about').textContent = target ? `About: ${target}` : `About: the whole record (${t.id})`;
    dlg.returnValue = '';
    dlg.showModal();
  }; });
  dlg.addEventListener('close', () => {
    if (dlg.returnValue === 'send') {
      const fd = new FormData(root.querySelector('#report-form'));
      persisted.reports.unshift({ trial_id: t.id, about: target || 'record', kind: fd.get('kind'), note: fd.get('note'), date: new Date().toISOString().slice(0, 10) });
      persist();
      const log = root.querySelector('#report-log'); if (log) log.innerHTML = reportLog(t);
      const live = root.querySelector('#report-live'); if (live) live.textContent = 'Report sent to the sponsor and logged (demo).';
    }
    dlg.returnValue = '';
    root.querySelector('#report-form').reset();
  });
  // light dismiss where closedby is not supported
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => { const r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    let pressedOutside = false;
    dlg.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dlg.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dlg.close(); });
  }
}
function reportLog(t) {
  const mine = persisted.reports.filter((r) => r.trial_id === t.id);
  const KIND = { contact: 'Contact problem', closed: 'Site not enrolling', slots: 'Slot count wrong', criteria: 'Eligibility rule', other: 'Other' };
  return mine.length ? `<ul class="report-list">${mine.map((r) => `<li><strong>${esc(KIND[r.kind] || r.kind)}</strong> · ${esc(r.about)} · ${fmtDate(r.date)}${r.note ? `<span class="hint">${esc(r.note)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="muted">No problem reports from this device.</p>';
}

function drawTrialMatch(root, t, ctx) {
  const box = root.querySelector('#trial-match');
  const draw = () => {
    const profile = persisted.profile || {};
    box.innerHTML = `<p class="hint">Answers are shared with the full match tool and update live as you edit. Nothing leaves this browser.</p>${profileFormHtml(ctx, profile, [t], { compact: true })}<div id="trial-match-out" class="trial-match-out"></div>`;
    const run = (p) => {
      const ev = evaluateTrial(t, p, ctx);
      const out = box.querySelector('#trial-match-out');
      out.innerHTML = `<div class="mi-head" data-verdict="${ev.verdict}">${verdictBadge(ev.verdict)} ${countsLine(ev.counts)}
        <button class="btn btn-sm" type="button" id="trial-print-summary">Print / share summary for doctor</button></div>
        <div class="table-wrap">${criterionResultsTable(ev, ctx)}</div>`;
      out.querySelector('#trial-print-summary').onclick = () => openDoctorSummaryDialog(root, ev, p, ctx);
    };
    wireProfileForm(box, ctx, run, draw);
    if (persisted.profile) run(persisted.profile);
  };
  draw();
}

function summarySection(t, ctx) {
  const d = t.design;
  return `<div class="two-col">
    <div class="col-plain"><h3 class="col-h">In plain language</h3><p class="plain-summary">${esc(t.plain_summary)}</p>
      <p class="hint">Written at about an 8th-grade reading level. It sits beside the technical record — it never replaces it.</p></div>
    <div class="col-tech"><h3 class="col-h">Technical record</h3>
      <dl class="kv">
        <dt>Official title</dt><dd>${esc(t.technical_title)}</dd>
        <dt>Conditions</dt><dd>${t.conditions.map((c) => `${esc(ctx.conditionByCode[c].label)} ${code(c)}`).join('<br>')}</dd>
        <dt>Interventions</dt><dd>${t.drugs.length ? t.drugs.map((x) => `${esc(ctx.drugById[x].generic)} ${ctx.drugById[x].codes.map(code).join(' ')}`).join('<br>') : 'Non-drug intervention or none'}</dd>
        <dt>Study type · Phase</dt><dd>${esc(STUDY_TYPE_LABEL[t.study_type])} · ${esc(t.phase)}</dd>
        <dt>Design</dt><dd>${esc(d.allocation)} · ${esc(d.masking)} · ${esc(d.model || '')}</dd>
        <dt>Primary outcome</dt><dd>${d.primary_outcomes.map((o) => `${esc(o.measure)} <span class="hint">(${esc(o.time_frame)})</span>`).join('<br>')}</dd>
        <dt>Enrollment</dt><dd class="tnum">${t.enrollment_target.toLocaleString()} planned</dd>
      </dl></div></div>`;
}

function expectSection(t) {
  const s = t.schedule;
  if (!s) return `<p>${esc(t.what_to_expect)}</p>`;
  const months = s.duration_weeks >= 9 ? `${Math.round(s.duration_weeks / 4.345)} months` : `${s.duration_weeks} weeks`;
  const hours = Math.round(s.clinic_visits * s.typical_visit_hours);
  const tile = (n, label) => `<div class="tile"><span class="tile-n nowrap">${n}</span><span>${label}</span></div>`;
  const a = t.access || {};
  const accessPills = [
    a.remote_screening ? '<span class="access-chip access-yes">✓ Remote telehealth pre-screening</span>' : '<span class="access-chip access-no">In-person screening required</span>',
    a.local_labs ? '<span class="access-chip access-yes">✓ Routine labs / monitoring allowed locally</span>' : '<span class="access-chip access-no">Study-site labs required</span>',
    a.travel_support ? '<span class="access-chip access-yes">✓ Travel &amp; lodging support available</span>' : '',
  ].filter(Boolean).join('');
  return `<p>${esc(t.what_to_expect)}</p>
    <div class="access-strip" aria-label="Remote and travel options">${accessPills}</div>
    <div class="tiles" aria-label="Time commitment">
      ${tile(esc(months), 'in the study')}${tile(s.clinic_visits, 'clinic visits')}${tile(`${s.typical_visit_hours} hrs`, 'typical visit')}
      ${s.remote_visits ? tile(s.remote_visits, 'phone or video visits') : ''}${tile(s.overnight_stays, s.overnight_stays === 1 ? 'overnight stay' : 'overnight stays')}${tile(`~${hours} hrs`, 'total time at the clinic')}
    </div>
    ${s.procedures.length ? `<div class="table-wrap"><table class="proc-table"><caption class="sr-only">Procedures during the study</caption>
      <thead><tr><th scope="col">Procedure</th><th scope="col" class="num">How many times</th></tr></thead>
      <tbody>${s.procedures.map((p) => `<tr><td>${esc(PROCEDURES[p.code] || p.code)}</td><td class="num">${p.count}</td></tr>`).join('')}</tbody></table></div>` : ''}
    <p class="hint">Visits, procedures and remote-access flags are entered as structured data, so patients and doctors can compare burden and travel before calling a site.</p>`;
}

function completeness(t) {
  const p = t.protocol;
  return p.criteria_complete
    ? `<p class="attest attest-ok">✓ <strong>Complete criteria.</strong> The sponsor attests this is the full protocol list (protocol version ${esc(p.version)}, ${fmtDate(p.date)}).</p>`
    : `<p class="attest attest-warn">▲ <strong>Criteria may be incomplete.</strong> The sponsor has not attested that this list matches the full protocol (version ${esc(p.version)}). Ask the study team about other exclusions.</p>`;
}

function eligPlain(t, ctx) {
  const inc = t.eligibility.filter((c) => c.kind === 'must');
  const exc = t.eligibility.filter((c) => c.kind === 'must_not');
  const li = (c) => `<li>${esc(plainText(c, ctx))}${c.note ? `<span class="note">Note: ${esc(c.note)}</span>` : ''}</li>`;
  return `${completeness(t)}<div class="two-col">
    <div><h3 class="col-h">You may be able to join if…</h3><ul class="plain-list plain-yes">${inc.map(li).join('')}</ul></div>
    <div><h3 class="col-h">You cannot join if…</h3><ul class="plain-list plain-no">${exc.map(li).join('') || '<li>No exclusions listed.</li>'}</ul></div></div>
    <p class="hint">Every sentence above is generated from the same structured rule a clinician sees, so the two can never disagree. A study team makes the final decision.</p>`;
}

export function criteriaTable(criteria, ctx, { id = 'crit-table', removable = false, compact = false, inlineCategory = false } = {}) {
  if (compact) {
    return `<div class="table-wrap"><table class="crit-table" id="${id}"><thead><tr><th scope="col">Rule</th><th scope="col">Concept</th><th scope="col">Condition</th></tr></thead><tbody>
    ${criteria.map((c) => `<tr><td><span class="kind kind-${c.kind}">${c.kind === 'must' ? 'Must' : 'Must not'}</span>${c.applies_to && c.applies_to !== 'all' ? `<br><span class="applies">${esc(c.applies_to)} only</span>` : ''}</td>
      <td><span class="concept-label">${esc(ctx.concepts[c.concept]?.label || c.concept)}</span><div><span class="cat cat-${c.category}">${esc(CATEGORY_LABEL[c.category] || c.category)}</span></div></td>
      <td><code class="code rule">${esc(ruleText(c).replace(/^(IF sex = \w+ THEN )?(REQUIRE|EXCLUDE) \S+ ?/, ''))}</code></td></tr>`).join('')}</tbody></table></div>`;
  }
  return `<div class="table-wrap"><table class="crit-table${inlineCategory ? ' crit-table-reg' : ''}" id="${id}">
    <caption class="sr-only">Structured eligibility criteria</caption>
    <thead><tr><th scope="col">#</th>${inlineCategory ? '' : '<th scope="col">Category</th>'}<th scope="col">Rule</th><th scope="col">Concept</th><th scope="col">Operator</th><th scope="col" class="num">Value</th><th scope="col">Unit</th><th scope="col">Window</th>${removable ? '<th scope="col"><span class="sr-only">Remove</span></th>' : ''}</tr></thead>
    <tbody>${criteria.map((c, i) => `<tr class="crit-row">
      <td class="tnum muted c-n">${i + 1}</td>
      ${inlineCategory ? '' : `<td class="c-cat"><span class="cat cat-${c.category}">${esc(CATEGORY_LABEL[c.category] || c.category)}</span></td>`}
      <td class="c-kind"><span class="kind kind-${c.kind}">${c.kind === 'must' ? 'Must' : 'Must not'}</span>${c.applies_to && c.applies_to !== 'all' ? `<br><span class="applies">${esc(c.applies_to)} only</span>` : ''}</td>
      <td class="col-concept"><span class="concept-label">${esc(ctx.concepts[c.concept]?.label || c.concept)}</span> <code class="code">${esc(c.concept)}</code>${inlineCategory ? ` <span class="cat cat-${c.category}">${esc(CATEGORY_LABEL[c.category] || c.category)}</span>` : ''}
        <div class="hint">${esc(technicalText(c, ctx))}</div>${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}</td>
      <td class="nowrap c-op" data-label="Operator">${esc(operatorLabel(c))}</td>
      <td class="num nowrap c-val" data-label="Value">${c.concept === 'diagnosis' ? code(c.value) : esc(valueCell(c))}</td>
      <td class="nowrap c-unit" data-label="Unit">${esc(unitSymbol(c.unit || (c.operator && c.operator !== 'present' ? ctx.concepts[c.concept]?.unit : '') || '')) || '—'}</td>
      <td class="nowrap c-win" data-label="Window">${c.temporal ? `≤ ${c.temporal.within} ${esc(c.temporal.unit)}` : '—'}</td>${removable ? `<td><button class="btn btn-ghost btn-sm" data-del="${i}" aria-label="Remove criterion ${i + 1}">✕</button></td>` : ''}
    </tr>`).join('')}</tbody></table></div>`;
}

function eligTable(t, ctx) {
  return `${completeness(t)}${criteriaTable(t.eligibility, ctx)}
    <p class="hint">Each row uses a concept from the <a href="#library">shared criteria library</a>. The protocol's own wording is kept beside every row.</p>
    <details class="sub-details"><summary>Computable rule set (${t.eligibility.length} rules)</summary>
      <pre class="json rules">${esc(t.eligibility.map(ruleText).join('\n'))}</pre></details>
    <details class="sub-details"><summary>Free-text rendering (how ClinicalTrials.gov stores criteria today)</summary><pre class="legacy">${esc(legacyParagraph(t.eligibility, ctx))}</pre></details>`;
}

function sitesSection(t, ctx) {
  const place = searchState.place;
  const sites = [...t.sites].map((s) => ({ s, d: place ? nearestSite([s], place).distance : null }))
    .sort((a, b) => (a.d ?? 0) - (b.d ?? 0));
  const open = (s) => s.status === 'recruiting' || s.status === 'not_yet_recruiting';
  const sc = t.sponsor_contact;
  const sponsorCard = sc ? `<div class="sponsor-contact-card" aria-label="Sponsor study contact">
    <div>
      <span class="eyebrow">Sponsor central contact · study-specific inbox</span>
      <h3>${esc(sc.team)}</h3>
      <div class="sponsor-contact-meta">
        <span><strong>Study email:</strong> <code class="code">${esc(sc.email)}</code></span>
        <span><strong>Phone:</strong> <span class="mono-s">${esc(sc.phone)}</span></span>
        ${sc.contact_check ? contactCheck(sc.contact_check) : ''}
      </div>
      <p class="hint">Use this study-specific sponsor inbox for general protocol questions or help locating an enrolling site. To schedule screening at a specific hospital, contact a site coordinator directly below.</p>
    </div>
    <div><button class="btn btn-ghost btn-sm" type="button" data-report="Sponsor contact (${esc(sc.email)})">Report a problem</button></div>
  </div>` : '';
  return `${sponsorCard}${siteMap(t.sites, { highlight: place })}
    <div class="table-wrap"><table class="sites-table">
      <caption class="sr-only">Study sites with status, open slots, contact and when each was confirmed</caption>
      <thead><tr><th scope="col">#</th><th scope="col">Site</th><th scope="col">Status and slots</th><th scope="col">Site contact</th><th scope="col">Confirmed</th></tr></thead>
      <tbody>${sites.map(({ s, d }) => `<tr>
        <td class="tnum muted">${t.sites.indexOf(s) + 1}</td>
        <td><a href="#site--${s.site_id}"><strong>${esc(s.name)}</strong></a> ${code(s.site_id)}
          <div class="hint">${esc(s.city)}, ${esc(s.state)}${d != null ? ` · ${fmtMiles(d)}` : ''}</div>
          <div class="hint">Investigator: <a href="#investigator--${s.investigator_id}">${esc(s.investigator_name)}</a> ${code(s.investigator_id)}</div></td>
        <td>${statusBadge(s.status)}<div class="site-slots">${s.status === 'recruiting' ? slotsText(s.slots_open, s.waitlist) : '<span class="muted">—</span>'}</div></td>
        <td>${s.contact_name ? `${esc(s.contact_name)}<div class="hint">${esc(s.contact_role)}</div>
            <div class="contact-lines"><span class="mono-s">${esc(s.contact_phone)}</span><span class="mono-s">${esc(s.contact_email)}</span></div>${open(s) ? contactCheck(s.contact_check) : ''}` : '<span class="muted">No contact listed (site closed)</span>'}</td>
        <td>${s.contact_confirmed_on ? `${fmtDate(s.contact_confirmed_on)}<div>${open(s) ? freshnessBadge(s.contact_confirmed_on, ctx.today, { status: s.status }) : ''}</div>` : '<span class="muted">—</span>'}
          ${open(s) ? `<button class="btn btn-ghost btn-sm" type="button" data-report="${esc(s.name)}">Report a problem</button>` : ''}</td>
      </tr>`).join('')}</tbody></table></div>
    <p class="hint">Phone numbers and emails are fictional. Every open trial lists both a study-specific sponsor contact and a named coordinator at each enrolling site; a central contact alone is not accepted. Contacts are checked automatically and anyone can report a problem.</p>
    <p class="hint" id="report-live" role="status" aria-live="polite"></p>`;
}

function designSection(t, ctx) {
  const d = t.design;
  const oc = (o) => (o.code ? ` <span class="tag" title="Core outcome set">${esc(OUTCOME_LABEL[o.code])}</span>` : '');
  return `<dl class="kv kv-inline"><dt>Allocation</dt><dd>${esc(d.allocation)}</dd><dt>Masking</dt><dd>${esc(d.masking)}</dd><dt>Model</dt><dd>${esc(d.model || '—')}</dd><dt>Enrollment</dt><dd class="tnum">${t.enrollment_target}</dd></dl>
    <h3 class="col-h">Arms</h3>
    <div class="table-wrap"><table><thead><tr><th scope="col">Arm</th><th scope="col">Type</th><th scope="col">Description</th></tr></thead><tbody>
      ${d.arms.map((a) => `<tr><td><strong>${esc(a.label)}</strong></td><td class="nowrap">${esc(a.type)}</td><td>${esc(a.description)}${(a.drugs || []).length ? `<div>${a.drugs.map((x) => ctx.drugById[x] ? `<a href="#/drug/${x}">${esc(ctx.drugById[x].generic)}</a>` : esc(x)).join(', ')}</div>` : ''}</td></tr>`).join('')}
    </tbody></table></div>
    <h3 class="col-h">Outcomes <span class="hint inline">coded against a core outcome set so results can be compared across trials</span></h3>
    <div class="table-wrap"><table><thead><tr><th scope="col">Type</th><th scope="col">Measure</th><th scope="col">Time frame</th></tr></thead><tbody>
      ${d.primary_outcomes.map((o) => `<tr><td>Primary</td><td>${esc(o.measure)}${oc(o)}</td><td>${esc(o.time_frame)}</td></tr>`).join('')}
      ${(d.secondary_outcomes || []).map((o) => `<tr><td>Secondary</td><td>${esc(o.measure)}${oc(o)}</td><td>${esc(o.time_frame)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

function historySection(t, ctx) {
  const all = changeFeed([t]);
  const presentTypes = Object.keys(CHANGE_TYPES).filter((k) => all.some((e) => e.type === k));
  const issues = trialIssues(t, ctx.today);
  const r = t.registration; const res = t.results; const l = t.linked;
  return `<div class="two-col">
    <div><h3 class="col-h">Registration and results</h3>
      <dl class="kv">
        <dt>Registered</dt><dd>${fmtDate(r.registered_on)}</dd>
        <dt>First participant</dt><dd>${r.first_enrolled_on ? fmtDate(r.first_enrolled_on) : 'Not yet enrolled'}</dd>
        <dt>Protocol</dt><dd>Version ${esc(t.protocol.version)}, ${fmtDate(t.protocol.date)}</dd>
        ${res ? `<dt>Results due</dt><dd>${fmtDate(res.due_on)}</dd><dt>Results posted</dt><dd>${res.posted_on ? fmtDate(res.posted_on) : '<span class="muted">Not posted</span>'}</dd>` : ''}
      </dl>
      <h3 class="col-h">Compliance flags</h3>
      ${issues.length ? `<ul class="flag-list">${issues.map((i) => `<li>▲ ${esc(i.detail)}</li>`).join('')}</ul>` : '<p class="attest attest-ok">✓ No open flags on this record.</p>'}
      <h3 class="col-h">Linked records</h3>
      ${l && ((l.other_ids || []).length || (l.publications || []).length) ? `<ul class="plain-list">${(l.other_ids || []).map((x) => `<li>Other registry: <code class="code">${esc(x)}</code></li>`).join('')}${(l.publications || []).map((x) => `<li>Publication: ${esc(x)}</li>`).join('')}</ul>` : '<p class="muted">No linked records.</p>'}
      <h3 class="col-h">Problem reports</h3><div id="report-log">${reportLog(t)}</div>
    </div>
    <div><h3 class="col-h">Study change feed <span class="hint inline" id="study-feed-count">(${all.length} events)</span></h3>
      <div class="filter-row" role="group" aria-label="Filter study changes">
        <button class="btn btn-sm" type="button" data-sfeed="all" aria-pressed="true">All</button>
        ${presentTypes.map((k) => `<button class="btn btn-sm" type="button" data-sfeed="${k}" aria-pressed="false">${esc(CHANGE_TYPES[k])}</button>`).join('')}
      </div>
      <ol class="feed" id="study-feed-list"></ol>
      <details class="sub-details"><summary>Machine-readable change feed (GET /v1/trials/${esc(t.id)}/changes)</summary>
        <pre class="json" id="study-feed-json" tabindex="0"></pre></details>
      <p class="hint">Changes stay scoped to this study record (including site confirmations and contact checks), so patients, clinicians, and matching tools following this trial can track updates without global noise.</p></div></div>`;
}

function wireStudyFeed(root, t) {
  const list = root.querySelector('#study-feed-list');
  const jsonEl = root.querySelector('#study-feed-json');
  const countEl = root.querySelector('#study-feed-count');
  if (!list) return;
  const all = changeFeed([t]);
  let active = 'all';
  const render = () => {
    const ev = active === 'all' ? all : all.filter((e) => e.type === active);
    if (countEl) countEl.textContent = `(${ev.length} ${ev.length === 1 ? 'event' : 'events'})`;
    list.innerHTML = ev.length ? ev.map((e) => `<li><time datetime="${e.date}">${fmtDate(e.date)}</time><span class="feed-type ft-${e.type}">${esc(CHANGE_TYPES[e.type])}</span>
      <span class="feed-d">${e.type === 'status' ? `${esc(STATUS_LABEL[e.from])} → ${esc(STATUS_LABEL[e.to])}${e.detail ? ` · ${esc(e.detail)}` : ''}` : esc(e.detail || '')}</span></li>`).join('')
      : '<li class="muted">No matching events.</li>';
    if (jsonEl) {
      const clean = ev.slice(0, 8).map(({ title, ...rest }) => rest);
      jsonEl.textContent = JSON.stringify({ trial_id: t.id, count: ev.length, changes: clean }, null, 2);
    }
  };
  root.querySelectorAll('[data-sfeed]').forEach((btn) => {
    btn.onclick = () => {
      active = btn.dataset.sfeed;
      root.querySelectorAll('[data-sfeed]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sfeed === active)));
      render();
    };
  });
  render();
}
export { STATUS_LABEL };
