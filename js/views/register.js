// Sponsor entry: criteria are built structurally and rendered live three ways.
import { plainText, technicalText, ruleText, legacyParagraph, unitSymbol } from '../engine/render.js';
import { CATEGORIES } from '../../data/concepts.js';
import { esc, CATEGORY_LABEL, code } from './components.js';
import { criteriaTable } from './trial.js?v=5';
import { validateRecord, hasErrors } from '../engine/validate.js';

const OPS_BY_TYPE = {
  number: [['>=', '≥ at least'], ['<=', '≤ at most'], ['between', 'between'], ['=', '= exactly']],
  boolean: [['present', 'present']],
  date: [['present', 'present']],
  choice: [['=', '= equals']],
};

/** Read-only version of the entry form, pre-filled with an existing record (Sponsor view). */
export function sponsorFormHtml(t, ctx, { readonly = true } = {}) {
  const f = (label, value, { mono = false, wide = false } = {}) => `<div class="ro-field${wide ? ' field-wide' : ''}"><span class="ro-label">${esc(label)}</span><div class="ro-val${mono ? ' mono' : ''}">${esc(value || '—')}</div></div>`;
  const valStr = (c) => {
    if (c.operator === 'between') return `${c.value} – ${c.value2}`;
    return c.value ?? '—';
  };
  return `<div class="sponsor-form" aria-label="Structured entry form (read-only)">
    <p class="hint">This is the structured submission the sponsor entered. Conditions and drugs were picked from controlled lists; each criterion is a row of typed fields, not a free-text paragraph. The patient and clinician views are generated from exactly these values.</p>
    <fieldset class="pf-group"><legend>1 · Identification</legend><div class="ro-grid">
      ${f('Registry ID', t.id, { mono: true })}${f('Phase', t.phase)}${f('Sponsor type', t.sponsor_type)}
      ${f('Sponsor', t.sponsor, { wide: true })}
      ${f('Brief title (plain language)', t.plain_title, { wide: true })}
      ${f('Official title', t.technical_title, { wide: true })}</div></fieldset>
    <fieldset class="pf-group"><legend>2 · Conditions (controlled vocabulary)</legend>
      <ul class="token-list">${t.conditions.map((c) => `<li class="token">${esc(ctx.conditionByCode[c].label)} ${code(c)}<span class="hint">${esc(ctx.taxonomy.chain(c).slice(0, -1).map((n) => n.label).join(' › '))}</span></li>`).join('')}</ul></fieldset>
    <fieldset class="pf-group"><legend>3 · Interventions (drug registry)</legend>
      <ul class="token-list">${t.drugs.map((d) => `<li class="token">${esc(ctx.drugById[d].generic)} ${ctx.drugById[d].codes.map(code).join(' ')}</li>`).join('') || '<li class="hint">No drug intervention</li>'}</ul></fieldset>
    <fieldset class="pf-group"><legend>4 · Eligibility criteria (${t.eligibility.length} typed rows)</legend>
      <div class="table-wrap"><table class="ro-table"><thead><tr><th scope="col">Rule</th><th scope="col">Concept &amp; Category</th><th scope="col">Operator</th><th scope="col" class="num">Value</th><th scope="col">Unit</th><th scope="col">Window</th></tr></thead>
      <tbody>${t.eligibility.map((c) => `<tr>
        <td class="nowrap"><span class="kind kind-${c.kind}">${c.kind === 'must' ? 'Must' : 'Must not'}</span>${c.applies_to && c.applies_to !== 'all' ? `<div><span class="applies">${esc(c.applies_to)} only</span></div>` : ''}</td>
        <td><code class="code">${esc(c.concept)}</code> <span class="cat cat-${c.category}">${esc(CATEGORY_LABEL[c.category] || c.category)}</span></td>
        <td class="mono nowrap">${esc(c.operator || 'present')}</td>
        <td class="mono num nowrap">${esc(valStr(c))}</td>
        <td class="mono nowrap">${esc(c.unit || '—')}</td>
        <td class="mono nowrap">${c.temporal ? esc(`${c.temporal.within} ${c.temporal.unit}`) : '—'}</td></tr>`).join('')}</tbody></table></div></fieldset>
    <fieldset class="pf-group"><legend>5 · Sites (${t.sites.length})</legend>
      <div class="table-wrap"><table class="ro-table"><thead><tr><th scope="col">Site</th><th scope="col">Status</th><th scope="col" class="num">Slots</th><th scope="col">Contact</th><th scope="col">Confirmed</th></tr></thead>
      <tbody>${t.sites.map((s) => `<tr>
        <td><div><strong>${esc(s.name)}</strong></div><div>${code(s.site_id)}</div></td>
        <td class="mono nowrap">${esc(s.status)}</td>
        <td class="mono num nowrap">${s.slots_open ?? '—'}</td>
        <td>${esc(s.contact_name || '—')}${s.contact_phone ? `<div class="mono-s">${esc(s.contact_phone)}</div>` : ''}</td>
        <td class="mono nowrap">${esc(s.contact_confirmed_on || '—')}</td></tr>`).join('')}</tbody></table></div></fieldset>
  </div>`;
}

const LEGACY_TEXT = `INCLUSION CRITERIA: Pts must be >/= 18 yrs of age at time of consent. Histologically or cytologically confirmed SCC of oral cavity (incl. oral tongue), recurrent/metastatic, not amenable to curative tx. ECOG PS 0 or 1 (Karnofsky >= 70 may be acceptable per PI discretion). Measurable dz per RECIST v1.1. Adequate organ function: ANC >=1.5 x 10^9/L, PLT >= 100,000/mcL, Hgb >9, Cr </= 1.5x institutional ULN OR CrCl >= 50, T.bili ≤1.5 ULN (except Gilbert's). Up to 2 prior lines of systemic therapy for R/M disease (rechallenge w/ same regimen = same line; adjuvant/neoadjuvant within 6 mo counts as a line). EXCLUSION: Pregnant or breast-feeding or expecting to conceive. WOCBP must have neg pregnancy test. No chemo, targeted tx, or immunotherapy w/in 14d of C1D1 (or 5 half lives whichever is shorter). Pts w/ active/untreated CNS mets are excluded unless stable x4 wks. No prior anti-PD-1/PD-L1 for R/M dz.`;

function legacyExample() {
  const mk = (kind, concept, operator, value, extra = {}) => ({ id: `R-${Math.random().toString(36).slice(2, 7)}`, kind, concept, operator, value, ...extra });
  return [
    mk('must', 'age', '>=', 18),
    mk('must', 'diagnosis', '=', 'ORAL-SCC'),
    mk('must', 'ecog', 'between', 0, { value2: 1 }),
    mk('must', 'measurable_disease', 'present', null),
    mk('must', 'anc', '>=', 1.5, { unit: 'x10^9/L' }),
    mk('must', 'platelets', '>=', 100, { unit: 'x10^9/L' }),
    mk('must', 'hemoglobin', '>=', 9, { unit: 'g/dL' }),
    mk('must', 'creatinine', '<=', 1.5, { unit: 'x ULN' }),
    mk('must', 'bilirubin', '<=', 1.5, { unit: 'x ULN' }),
    mk('must', 'prior_lines', '<=', 2, { note: 'Re-challenge with the same regimen counts as the same line.' }),
    mk('must_not', 'pregnant_lactating', 'present', null, { applies_to: 'female' }),
    mk('must_not', 'last_systemic_therapy', 'present', null, { temporal: { within: 14, unit: 'days' } }),
    mk('must_not', 'active_brain_mets', 'present', null),
    mk('must_not', 'prior_pd1', 'present', null),
  ];
}

// A structured protocol, as a sponsor's own system would hold it (illustrative, shaped after CDISC USDM).
const SAMPLE_PROTOCOL = {
  usdmVersion: '3.x (illustrative)',
  study: { name: 'ORX-2210-305', sponsor: 'SPN-006',
    titles: { brief: 'A daily pill for lung cancer with an EGFR gene change, after surgery', official: 'A Phase 3 Study of Adjuvant Velnertinib (ORX-2210) in Resected EGFR-Mutant NSCLC' },
    design: { indications: ['NSCLC-EGFR'], interventions: ['velnertinib'], phase: 'Phase 3',
      schedule: { durationWeeks: 156, encounters: 22 },
      population: [
        { concept: 'age', kind: 'must', operator: '>=', value: 18 },
        { concept: 'diagnosis', kind: 'must', operator: '=', value: 'NSCLC-EGFR' },
        { concept: 'egfr_mutation', kind: 'must', operator: 'present' },
        { concept: 'ecog', kind: 'must', operator: 'between', value: 0, value2: 1 },
        { concept: 'major_surgery', kind: 'must', operator: 'present', temporal: { within: 10, unit: 'weeks' } },
        { concept: 'creatinine', kind: 'must', operator: '<=', value: 1.5, unit: 'x ULN' },
        { concept: 'ild', kind: 'must_not', operator: 'present' },
        { concept: 'pregnant_lactating', kind: 'must_not', operator: 'present', applies_to: 'female' },
      ] },
    plainSummary: 'This study is for adults who had surgery for lung cancer with an EGFR gene change. Everyone takes one pill a day for up to three years. Half get the study drug and half get a dummy pill. We want to learn if the drug keeps the cancer from coming back.',
    sites: [{ id: 'SITE-0011', status: 'recruiting', slots: 4 }, { id: 'SITE-0106', status: 'recruiting', slots: 2 }, { id: 'SITE-0113', status: 'not_yet_recruiting', slots: null }] },
};

export function renderRegister(root, route, ctx) {
  const state = {
    criteria: [], legacy: false, imported: false, submitted: false,
    record: { status: 'recruiting', condition: '', summary: '', weeks: '', visits: '', complete: false,
      sites: [{ site_id: 'SITE-0001', status: 'not_yet_recruiting', slots: null, contact: false }] },
  };
  const conceptOptions = ctx.conceptsList.map((c) => `<option value="${esc(c.label)} (${c.code})"></option>`).join('');
  const SITE_STATUS = ['recruiting', 'not_yet_recruiting', 'active_not_recruiting', 'completed', 'closed'];
  root.innerHTML = `<div class="wrap">
    <header class="page-head"><h1>Register a trial</h1>
      <p class="lede">Sponsors enter structured data once. The form checks the record as it is typed and refuses records that contradict themselves. Nothing here is saved.</p></header>
    <section class="panel once-panel" aria-labelledby="once-h">
      <div class="once-text"><h2 class="panel-title" id="once-h">Register once: fill this form from the structured protocol</h2>
        <p>A sponsor already holds the protocol as structured data. Loading it fills the record, the sites and the criteria below, so nothing is typed twice. Duplicate entry is where many registry errors start.</p>
        <div class="pf-actions"><button class="btn btn-primary" type="button" id="import-protocol">Load sample protocol</button><span class="hint inline" id="import-note" role="status"></span></div></div>
      <details class="sub-details"><summary>View the sample protocol (JSON)</summary><pre class="json" tabindex="0">${esc(JSON.stringify(SAMPLE_PROTOCOL, null, 2))}</pre></details>
    </section>
    <div class="register-layout">
      <div class="register-left">
      <section class="panel" aria-labelledby="rec-h">
        <h2 class="panel-title" id="rec-h">1 · Record and sites</h2>
        <form id="rec-form" class="crit-form" autocomplete="off">
          <label class="field" for="r-status"><span>Overall status</span><select id="r-status" name="status">${['recruiting', 'not_yet_recruiting', 'active_not_recruiting', 'completed'].map((x) => `<option value="${x}">${x.replace(/_/g, ' ')}</option>`).join('')}</select></label>
          <label class="field" for="r-condition"><span>Condition <span class="hint">from the vocabulary</span></span><input id="r-condition" name="condition" list="cond-list" placeholder="e.g. HNSCC">
            <datalist id="cond-list">${ctx.conditions.map((c) => `<option value="${c.code}">${esc(c.label)}</option>`).join('')}</datalist></label>
          <label class="field field-wide" for="r-summary"><span>Plain-language summary</span><textarea id="r-summary" name="summary" rows="3"></textarea></label>
          <label class="field" for="r-weeks"><span>Weeks in study</span><input id="r-weeks" name="weeks" type="number" min="1" inputmode="numeric"></label>
          <label class="field" for="r-visits"><span>Clinic visits</span><input id="r-visits" name="visits" type="number" min="0" inputmode="numeric"></label>
          <label class="check field-wide"><input type="checkbox" name="complete" id="r-complete"> <span>I attest the criteria below are the complete protocol list</span></label>
        </form>
        <h3 class="col-h">Sites</h3>
        <div id="site-rows"></div>
        <button class="btn btn-sm" type="button" id="add-site">Add a site</button>
      </section>
      <section class="panel" aria-labelledby="add-h">
        <h2 class="panel-title" id="add-h">2 · Add a criterion</h2>
        <form id="crit-form" class="crit-form" autocomplete="off">
          <label class="field"><span>Category</span><select name="category" id="f-category">${CATEGORIES.map((c) => `<option value="${c}">${esc(CATEGORY_LABEL[c])}</option>`).join('')}</select></label>
          <fieldset class="seg"><legend>Rule</legend>
            <label><input type="radio" name="kind" value="must" checked> Must</label><label><input type="radio" name="kind" value="must_not"> Must not</label></fieldset>
          <label class="field field-wide"><span>Concept <span class="hint">type to search the <a href="#library">criteria library</a></span></span>
            <input name="concept" id="f-concept" list="concept-list" placeholder="e.g. Serum creatinine" required>
            <datalist id="concept-list">${conceptOptions}</datalist></label>
          <p class="hint field-wide" id="concept-help"></p>
          <label class="field"><span>Operator</span><select name="operator" id="f-operator"></select></label>
          <label class="field" id="w-value"><span>Value</span><input name="value" id="f-value" inputmode="decimal"></label>
          <label class="field" id="w-value2" hidden><span>and</span><input name="value2" id="f-value2" inputmode="decimal"></label>
          <label class="field" id="w-unit"><span>Unit</span><select name="unit" id="f-unit"></select></label>
          <div class="field-row field-wide">
            <label class="field"><span>Time window: within</span><input name="within" id="f-within" type="number" min="1" inputmode="numeric" placeholder="—"></label>
            <label class="field"><span>Window unit</span><select name="within_unit"><option>days</option><option>weeks</option><option>months</option><option>years</option></select></label>
            <label class="field"><span>Applies to</span><select name="applies_to"><option value="all">All</option><option value="female">Female</option><option value="male">Male</option></select></label>
          </div>
          <p class="form-error" id="crit-error" role="alert" hidden></p>
          <div class="pf-actions field-wide"><button class="btn btn-primary" type="submit" id="add-crit">Add criterion</button>
            <button class="btn" type="button" id="load-legacy">Load legacy example</button>
            <button class="btn btn-ghost" type="button" id="clear-crit">Clear all</button></div>
        </form>
      </section>
      </div>
      <section aria-labelledby="out-h" class="register-out">
        <h2 id="out-h" class="sr-only">Checks and live renderings</h2>
        <div class="panel checks-panel" id="checks" aria-live="polite"></div>
        <div id="legacy-compare"></div>
        <div class="panel"><h3 class="panel-title">Structured table <span class="muted" id="n-crit">(0)</span></h3><div id="out-table"></div></div>
        <div class="render-pair">
          <div class="panel"><h3 class="panel-title">Plain language (generated)</h3><ul class="plain-list" id="out-plain"></ul></div>
          <div class="panel"><h3 class="panel-title">Free text, as ClinicalTrials.gov stores it today</h3><pre class="legacy" id="out-legacy"></pre></div>
        </div>
        <div class="panel"><h3 class="panel-title">Computable rules</h3><pre class="json rules" id="out-rules"></pre></div>
      </section>
    </div></div>`;

  const form = root.querySelector('#crit-form');
  const recForm = root.querySelector('#rec-form');
  const $ = (s) => root.querySelector(s);
  const parseConcept = () => {
    const v = $('#f-concept').value.trim();
    const m = v.match(/\(([a-z0-9_]+)\)\s*$/i);
    const codeV = m ? m[1] : v;
    return ctx.concepts[codeV] || ctx.conceptsList.find((c) => c.label.toLowerCase() === v.toLowerCase()) || null;
  };
  const syncConcept = () => {
    const c = parseConcept();
    const type = c ? c.answer_type : 'number';
    $('#f-operator').innerHTML = OPS_BY_TYPE[type].map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
    const units = c ? [c.unit, ...Object.keys(c.alt_units || {})].filter(Boolean) : [];
    $('#f-unit').innerHTML = units.length ? units.map((u) => `<option value="${esc(u)}">${esc(unitSymbol(u))}</option>`).join('') : '<option value="">—</option>';
    $('#w-unit').hidden = !units.length || type !== 'number';
    $('#w-value').hidden = type === 'boolean' || type === 'date';
    if (c) $('#f-category').value = c.category;
    if (c && c.code === 'diagnosis') $('#f-value').setAttribute('placeholder', 'condition code, e.g. HNSCC');
    else if (c && c.code === 'sex') $('#f-value').setAttribute('placeholder', 'female or male');
    else $('#f-value').removeAttribute('placeholder');
    $('#concept-help').textContent = c ? `${c.code} · ${c.answer_type}${c.unit ? ' · ' + unitSymbol(c.unit) : ''} · asks patients: “${c.question}”` : '';
    syncOp();
  };
  const syncOp = () => { $('#w-value2').hidden = $('#f-operator').value !== 'between'; };
  $('#f-concept').addEventListener('input', syncConcept);
  $('#f-operator').addEventListener('change', syncOp);
  syncConcept();

  // ---- record, sites and validation at entry (rec. 3.6) ----
  const draft = () => {
    const r = state.record;
    const node = ctx.conditionByCode[String(r.condition).toUpperCase()];
    return {
      conditions: r.condition ? [node ? node.code : r.condition] : [], drugs: [], status: r.status, status_history: [{ status: r.status }], study_type: 'interventional',
      accepts_healthy_volunteers: false, plain_summary: r.summary, protocol: { criteria_complete: r.complete },
      schedule: r.weeks ? { duration_weeks: Number(r.weeks), clinic_visits: r.visits === '' ? null : Number(r.visits) } : null,
      eligibility: state.criteria,
      sites: r.sites.map((x) => { const reg = ctx.siteById[x.site_id]; const staff = reg && x.contact ? reg.staff[0] : null;
        return { name: reg ? reg.name : x.site_id, status: x.status, slots_open: x.slots, contact_name: staff ? staff.name : null, contact_phone: staff ? staff.phone : null, contact_email: staff ? staff.email : null }; }),
    };
  };
  const drawSites = () => {
    $('#site-rows').innerHTML = state.record.sites.map((x, i) => `<div class="site-row" data-i="${i}">
      <label class="field site-pick"><span>Site (from the registry)</span><select data-k="site_id" aria-label="Site ${i + 1}">${ctx.sites.slice(0, 154).map((st) => `<option value="${st.id}" ${st.id === x.site_id ? 'selected' : ''}>${st.id} · ${esc(st.name)}</option>`).join('')}</select></label>
      <label class="field site-stat"><span>Status</span><select data-k="status" aria-label="Site ${i + 1} status">${SITE_STATUS.map((v) => `<option value="${v}" ${v === x.status ? 'selected' : ''}>${v.replace(/_/g, ' ')}</option>`).join('')}</select></label>
      <label class="field site-slot"><span>Slots open</span><input data-k="slots" type="number" min="0" inputmode="numeric" value="${x.slots ?? ''}" aria-label="Site ${i + 1} slots open"></label>
      <div class="site-foot"><label class="check"><input type="checkbox" data-k="contact" ${x.contact ? 'checked' : ''}> <span>Named contact with phone</span></label>
      <button class="btn btn-ghost btn-sm" type="button" data-rm="${i}" aria-label="Remove site ${i + 1}">Remove</button></div></div>`).join('');
  };
  $('#site-rows').addEventListener('change', (e) => {
    const row = e.target.closest('[data-i]'); if (!row) return;
    const x = state.record.sites[+row.dataset.i]; const k = e.target.dataset.k;
    if (k === 'contact') x.contact = e.target.checked; else if (k === 'slots') x.slots = e.target.value === '' ? null : Number(e.target.value); else x[k] = e.target.value;
    state.submitted = false; drawChecks();
  });
  $('#site-rows').addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (!b) return; state.record.sites.splice(+b.dataset.rm, 1); state.submitted = false; drawSites(); drawChecks(); });
  $('#add-site').onclick = () => { state.record.sites.push({ site_id: ctx.sites[state.record.sites.length % ctx.sites.length].id, status: 'recruiting', slots: null, contact: false }); state.submitted = false; drawSites(); drawChecks(); };
  recForm.addEventListener('input', () => {
    const fd = new FormData(recForm);
    Object.assign(state.record, { status: fd.get('status'), condition: fd.get('condition').trim(), summary: fd.get('summary'), weeks: fd.get('weeks'), visits: fd.get('visits'), complete: fd.has('complete') });
    state.submitted = false; drawChecks();
  });
  recForm.addEventListener('submit', (e) => e.preventDefault());
  const syncRecForm = () => { const r = state.record; $('#r-status').value = r.status; $('#r-condition').value = r.condition; $('#r-summary').value = r.summary; $('#r-weeks').value = r.weeks; $('#r-visits').value = r.visits; $('#r-complete').checked = r.complete; };
  const drawChecks = () => {
    const issues = validateRecord(draft(), ctx);
    const errors = issues.filter((i) => i.level === 'error'); const warns = issues.filter((i) => i.level === 'warning');
    const ok = !hasErrors(issues);
    $('#checks').className = `panel checks-panel ${ok ? 'checks-ok' : 'checks-bad'}`;
    $('#checks').innerHTML = `<h3 class="panel-title">Checks at entry <span class="muted">· ${errors.length} ${errors.length === 1 ? 'error' : 'errors'}, ${warns.length} ${warns.length === 1 ? 'warning' : 'warnings'}</span></h3>
      ${ok ? '<p class="attest attest-ok">✓ The record is consistent and can be submitted.</p>' : '<p class="hint">The record cannot be submitted until every error is fixed.</p>'}
      <ul class="check-list">${errors.map((i) => `<li class="ck-err"><span aria-hidden="true">✕</span> ${esc(i.message)}</li>`).join('')}${warns.map((i) => `<li class="ck-warn"><span aria-hidden="true">▲</span> ${esc(i.message)}</li>`).join('')}</ul>
      <div class="pf-actions"><button class="btn btn-primary" type="button" id="submit-record" ${ok ? '' : 'disabled'}>Submit record</button>
        <span class="hint inline" id="submit-note" role="status">${state.submitted ? 'Accepted. In this demo nothing is saved.' : ''}</span></div>`;
    const sb = $('#submit-record'); if (sb) sb.onclick = () => { state.submitted = true; drawChecks(); };
  };
  $('#import-protocol').onclick = () => {
    const st = SAMPLE_PROTOCOL.study;
    state.criteria = st.design.population.map((c, i) => ({ id: `P-${i + 1}`, category: ctx.concepts[c.concept].category, ...c }));
    state.record = { status: 'recruiting', condition: st.design.indications[0], summary: st.plainSummary, weeks: String(st.design.schedule.durationWeeks), visits: String(st.design.schedule.encounters), complete: true,
      sites: st.sites.map((x) => ({ site_id: x.id, status: x.status, slots: x.slots, contact: true })) };
    state.legacy = false; state.imported = true; state.submitted = false;
    syncRecForm(); drawSites(); draw();
    $('#import-note').textContent = `Loaded ${st.name}: ${state.criteria.length} criteria and ${state.record.sites.length} sites, with nothing retyped.`;
  };

  const draw = () => {
    const cs = state.criteria;
    $('#n-crit').textContent = `(${cs.length})`;
    $('#out-table').innerHTML = cs.length ? criteriaTable(cs, ctx, { id: 'reg-table', removable: true, inlineCategory: true }) : '<p class="muted">No criteria yet. Add one, load the sample protocol, or load the legacy example.</p>';
    $('#out-plain').innerHTML = cs.length ? cs.map((c) => `<li>${esc(plainText(c, ctx))}</li>`).join('') : '<li class="muted">Plain-language sentences appear here.</li>';
    $('#out-legacy').textContent = cs.length ? legacyParagraph(cs, ctx) : '—';
    $('#out-rules').textContent = cs.length ? cs.map(ruleText).join('\n') : '—';
    root.querySelectorAll('#out-table [data-del]').forEach((b) => { b.onclick = () => { state.criteria.splice(+b.dataset.del, 1); state.submitted = false; draw(); }; });
    $('#legacy-compare').innerHTML = state.legacy ? `<div class="panel legacy-panel"><h3 class="panel-title">Legacy example: what a sponsor types today</h3>
      <div class="render-pair"><div><h4 class="col-h">Free text as registered</h4><p class="legacy legacy-messy">${esc(LEGACY_TEXT)}</p>
        <p class="hint">Abbreviations (“pts”, “dz”, “w/in”), mixed units (“100,000/mcL” vs “×10⁹/L”), escape hatches (“per PI discretion”) and an “OR” that no computer can resolve.</p></div>
      <div><h4 class="col-h">Same rules, structured</h4><p class="hint">${state.criteria.length} rows below. Ambiguities were resolved at entry: one unit per lab, one definition of a line of therapy, and an explicit 14-day window.</p>
        <ul class="plain-list">${state.criteria.slice(0, 6).map((c) => `<li><code class="code">${esc(ruleText(c))}</code></li>`).join('')}<li class="muted">…and ${Math.max(0, state.criteria.length - 6)} more in the table</li></ul></div></div></div>` : '';
    drawChecks();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const c = parseConcept();
    const err = $('#crit-error');
    const fail = (m) => { err.textContent = m; err.hidden = false; };
    err.hidden = true;
    if (!c) return fail('Pick a concept from the criteria library. Free text is not accepted — that is the point.');
    const crit = { id: `R-${state.criteria.length + 1}`, category: fd.get('category'), kind: fd.get('kind'), concept: c.code, operator: fd.get('operator') };
    if (c.answer_type === 'number') {
      const v = Number(fd.get('value'));
      if (fd.get('value') === '' || Number.isNaN(v)) return fail('Enter a number for the value.');
      crit.value = v;
      if (crit.operator === 'between') {
        const v2 = Number(fd.get('value2'));
        if (fd.get('value2') === '' || Number.isNaN(v2) || v2 < v) return fail('Enter an upper value that is at least the lower value.');
        crit.value2 = v2;
      }
      if (fd.get('unit')) crit.unit = fd.get('unit');
      if (crit.kind !== 'must') return fail('Write number rules as “Must”, with the comparison you need (for example, Must be ≤ 1.5).');
    } else if (c.answer_type === 'choice') {
      const v = String(fd.get('value') || '').trim();
      if (c.code === 'diagnosis') {
        const node = ctx.conditionByCode[v.toUpperCase()] || ctx.conditions.find((n) => n.label.toLowerCase() === v.toLowerCase() || n.synonyms.some((s) => s.toLowerCase() === v.toLowerCase()));
        if (!node) return fail('Enter a condition code or name from the taxonomy (e.g. HNSCC or “mouth cancer”).');
        crit.value = node.code;
      } else {
        if (!v) return fail('Enter a value.');
        crit.value = v.toLowerCase();
      }
    }
    const within = Number(fd.get('within'));
    if (within > 0) crit.temporal = { within, unit: fd.get('within_unit') };
    if (fd.get('applies_to') !== 'all') crit.applies_to = fd.get('applies_to');
    state.criteria.push(crit);
    state.submitted = false;
    form.reset(); syncConcept();
    draw();
    $('#f-concept').focus();
  });
  $('#load-legacy').onclick = () => {
    state.criteria = legacyExample().map((c) => ({ ...c, category: ctx.concepts[c.concept].category }));
    state.legacy = true; state.imported = false; state.submitted = false;
    $('#import-note').textContent = `Loaded legacy free-text example (${state.criteria.length} structured criteria).`;
    draw();
  };
  $('#clear-crit').onclick = () => {
    state.criteria = []; state.legacy = false; state.imported = false; state.submitted = false;
    $('#import-note').textContent = '';
    draw();
  };
  syncRecForm(); drawSites(); draw();
}
