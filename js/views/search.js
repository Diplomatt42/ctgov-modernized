import { searchState, persisted, persist } from '../store.js';
import { filterTrials, sortRows } from '../engine/search.js?v=2';
import { searchVocabulary, resolveTerm } from '../engine/taxonomy.js';
import { lookupPlace, cities } from '../../data/geo.js';
import { ICD10 } from '../../data/conditions.js';
import { SETTINGS, LINES, BIOMARKERS, STUDY_TYPES } from '../../data/vocab.js';
import { esc, statusBadge, freshnessBadge, fmtMiles, slotsText, matchNote, conditionLabels, SPONSOR_TYPE_LABEL, STATUS_LABEL, code } from './components.js?v=2';

const PHASES = ['Phase 1', 'Phase 1/2', 'Phase 2', 'Phase 3', 'Phase 4', 'N/A'];
const PAGE = 25;
const FACET_DEFAULTS = { includeClosed: false, hasSlots: false, confirmedOnly: false, remoteScreening: false, localLabs: false, travelSupport: false, healthy: false, phases: [], sponsorTypes: [], sex: 'all',
  age: null, ageMin: null, ageMax: null, placeText: '', place: null, radius: null, studyTypes: [], settings: [], lines: [], biomarkers: [] };

export function currentRows(ctx) {
  const s = searchState;
  return sortRows(filterTrials(ctx.trials, s, ctx), s.sort, s.dir);
}

export function renderSearch(root, route, ctx) {
  const s = searchState;
  if (route.query.condition) { Object.assign(s, { condition: route.query.condition, drug: null, text: '', sponsor: null, site: null }); }
  if (route.query.drug) { Object.assign(s, { drug: route.query.drug, condition: null, text: '', sponsor: null, site: null }); }
  if (route.query.sponsor) { Object.assign(s, { sponsor: route.query.sponsor, condition: null, drug: null, text: '', site: null, includeClosed: true }); }
  if (route.query.site) { Object.assign(s, { site: route.query.site, condition: null, drug: null, text: '', sponsor: null, includeClosed: true }); }
  s.shown = PAGE;
  root.innerHTML = `
  <div class="wrap">
    ${persisted.walkthroughDismissed ? '' : `<section class="tour-strip" id="tour-strip" aria-label="2-minute guided demo">
      <div class="tour-head">
        <div><strong>New here? 2-minute tour of what ClinicalTrials.gov Modernization Phase 2 unlocks</strong>
          <span class="hint inline"> · Every trial is fictional; comparisons use live ClinicalTrials.gov API counts.</span></div>
        <button type="button" class="btn btn-ghost btn-sm" id="dismiss-tour" aria-label="Dismiss tour">Hide</button>
      </div>
      <ol class="tour-steps">
        <li><button type="button" class="tour-step" data-demo="pancreatic"><span class="tour-n">1</span><span><strong>Search “pancreatic cancer”</strong><span class="hint">See hierarchy + basket trials</span></span></button></li>
        <li><a class="tour-step" href="#match" id="tour-match"><span class="tour-n">2</span><span><strong>Match a patient (EHR)</strong><span class="hint">Live computable eligibility</span></span></a></li>
        <li><a class="tour-step" href="#trial--DEMO-00412--patient"><span class="tour-n">3</span><span><strong>One record, three views</strong><span class="hint">Patient · Clinician · Sponsor</span></span></a></li>
        <li><a class="tour-step" href="#compare"><span class="tour-n">4</span><span><strong>Compare vs. CT.gov</strong><span class="hint">Measured scorecard &amp; gaps</span></span></a></li>
      </ol>
    </section>`}
    <section class="search-hero" aria-labelledby="search-h">
      <div class="hero-text">
        <h1 id="search-h">Find a clinical trial</h1>
        <p class="lede">Search ${ctx.trials.length} structured demo trials by condition, drug or site. Standardized vocabularies mean “pancreatic cancer”, “PDAC” and “pancreatic adenocarcinoma” all land on the same records—not ten different lists.</p>
      </div>
      <form class="searchbar" role="search" id="search-form" autocomplete="off">
        <label for="q" class="sr-only">Condition, drug, drug code, site or keyword</label>
        <div class="combo">
          <input id="q" name="q" type="search" placeholder="Condition, drug, code or site (e.g. pancreatic cancer, XR-158, HUCC)" value="${esc(s.text)}"
            role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="q-list">
          <ul id="q-list" role="listbox" class="combo-list" hidden></ul>
        </div>
        <button class="btn btn-primary" type="submit">Search</button>
        <a class="btn" href="#/match" id="check-profile">Search for trials as a clinician</a>
      </form>
      <div class="demo-chips" aria-label="Try a demo scenario">
        <span class="demo-chips-label">Try a scenario:</span>
        <button type="button" class="demo-chip" data-demo="pancreatic"><strong>“pancreatic cancer”</strong> · hierarchy &amp; basket trials</button>
        <button type="button" class="demo-chip" data-demo="drug"><strong>“XR-158”</strong> · drug code → all trials</button>
        <button type="button" class="demo-chip" data-demo="site"><strong>“HUCC”</strong> · hospital alias → one site page</button>
        <button type="button" class="demo-chip" data-demo="remote"><strong>Telehealth screening</strong> · remote-ready trials</button>
      </div>
      <div id="term-panel"></div>
    </section>
    <div class="search-layout">
      <button class="btn filters-toggle" id="filters-open" aria-controls="facets" aria-expanded="false">Filters <span id="filter-count" class="count-pill"></span></button>
      <aside class="facets" id="facets" aria-label="Filters">
        <div class="facets-head">
          <h2>Filters</h2>
          <div class="facets-head-actions">
            <button type="button" class="btn btn-ghost btn-sm" id="reset-facets" hidden>Reset</button>
            <button class="btn btn-ghost btn-sm facets-close" id="filters-close" type="button">Done</button>
          </div>
        </div>
        ${facetsHtml(ctx)}
      </aside>
      <div class="drawer-scrim" id="scrim" hidden></div>
      <section class="results" aria-labelledby="results-h">
        <div class="results-head">
          <h2 id="results-h" aria-live="polite"><span id="result-count">0</span> trials</h2>
          <div class="results-tools">
            <label class="inline-select">Sort
              <select id="sort">
                ${[['relevance', 'Best match'], ['distance', 'Distance'], ['slots', 'Open slots'], ['verified', 'Recently confirmed'], ['phase', 'Phase'], ['title', 'Title']]
                  .map(([v, l]) => `<option value="${v}" ${s.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
              </select></label>
            <button class="btn" id="save-search" type="button">Save search</button>
            <button class="btn btn-ghost" id="reset-search" type="button">Reset search</button>
          </div>
        </div>
        <div id="results"></div>
      </section>
    </div>
  </div>`;

  wireCombo(root, ctx);
  wireFacets(root, ctx);
  wireDemoScenarios(root, ctx);
  renderTermPanel(root, ctx);
  renderResults(root, ctx);
}

function wireDemoScenarios(root, ctx) {
  const dismiss = root.querySelector('#dismiss-tour');
  if (dismiss) dismiss.onclick = () => {
    persisted.walkthroughDismissed = true; persist();
    root.querySelector('#tour-strip')?.remove();
  };
  root.querySelectorAll('[data-demo]').forEach((btn) => {
    btn.onclick = () => {
      const mode = btn.dataset.demo;
      if (mode === 'site') { location.hash = '#site--SITE-0001'; return; }
      Object.assign(searchState, structuredClone(FACET_DEFAULTS), { condition: null, drug: null, sponsor: null, site: null, text: '', includeBroader: true, shown: PAGE });
      if (mode === 'pancreatic') searchState.condition = 'PANCREATIC';
      else if (mode === 'drug') searchState.drug = 'toralimab';
      else if (mode === 'remote') { searchState.remoteScreening = true; }
      const form = root.querySelector('#facet-form');
      if (form) { form.outerHTML = facetsHtml(ctx).trim(); wireFacets(root, ctx); }
      const q = root.querySelector('#q'); if (q) q.value = '';
      renderTermPanel(root, ctx);
      renderResults(root, ctx);
    };
  });
}

function sectionCounts(s = searchState) {
  return {
    settings: s.settings.length,
    lines: s.lines.length,
    biomarkers: s.biomarkers.length,
    participant: (s.age != null || s.ageMin != null || s.ageMax != null ? 1 : 0) + (s.sex !== 'all' ? 1 : 0) + (s.healthy ? 1 : 0),
    studyDesign: s.phases.length + s.studyTypes.length,
    sponsorType: s.sponsorTypes.length,
  };
}

function facetsHtml(ctx) {
  const s = searchState;
  const c = sectionCounts(s);
  const cnt = (n) => (n ? String(n) : '');
  const cb = (name, value, label, checked) => `<label class="check"><input type="checkbox" name="${name}" value="${esc(value)}" ${checked ? 'checked' : ''}> <span>${esc(label)}</span></label>`;
  const usedBio = Object.keys(BIOMARKERS).filter((b) => ctx.trials.some((t) => t.biomarkers.includes(b)));
  const usedSet = Object.keys(SETTINGS).filter((k) => k !== 'any' && ctx.trials.some((t) => t.setting === k));
  const usedLine = Object.keys(LINES).filter((k) => k !== 'any' && ctx.trials.some((t) => t.line_of_therapy === k));
  return `
  <form id="facet-form" class="facet-form">
    <fieldset><legend>Location</legend>
      <label class="field"><span>From city or ZIP</span>
        <input name="placeText" list="place-list" value="${esc(s.placeText)}" placeholder="e.g. Omaha or 68102" inputmode="search"></label>
      <datalist id="place-list">${Object.values(cities).map((ci) => `<option value="${esc(ci.city)}, ${ci.state}">`).join('')}</datalist>
      <label class="field"><span>Within</span>
        <select name="radius">
          ${[['', 'Any distance'], ['50', '50 miles'], ['100', '100 miles'], ['250', '250 miles'], ['500', '500 miles'], ['1000', '1,000 miles']]
            .map(([v, l]) => `<option value="${v}" ${String(s.radius ?? '') === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select></label>
      <p class="hint" id="place-hint"></p>
    </fieldset>
    <fieldset><legend>Availability &amp; freshness</legend>
      ${cb('confirmedOnly', '1', 'Confirmed within 30 days', s.confirmedOnly)}
      ${cb('hasSlots', '1', 'Has open slots now', s.hasSlots)}
      ${cb('includeClosed', '1', 'Include closed & paused trials', s.includeClosed)}
    </fieldset>
    <fieldset><legend>Remote &amp; travel access</legend>
      ${cb('remoteScreening', '1', 'Telehealth screening', s.remoteScreening)}
      ${cb('localLabs', '1', 'Local labs / decentralized visits', s.localLabs)}
      ${cb('travelSupport', '1', 'Travel & lodging support', s.travelSupport)}
    </fieldset>
    <fieldset><legend>Disease details</legend>
      <p class="hint">Coded with condition at entry.</p>
      <details class="facet-more" ${c.settings ? 'open' : ''}><summary><span>Stage / severity</span><span class="facet-count" data-count="settings">${cnt(c.settings)}</span></summary>${usedSet.map((k) => cb('setting', k, SETTINGS[k], s.settings.includes(k))).join('')}</details>
      <details class="facet-more" ${c.lines ? 'open' : ''}><summary><span>Line of therapy</span><span class="facet-count" data-count="lines">${cnt(c.lines)}</span></summary>${usedLine.map((k) => cb('line', k, LINES[k], s.lines.includes(k))).join('')}</details>
      <details class="facet-more" ${c.biomarkers ? 'open' : ''}><summary><span>Biomarker</span><span class="facet-count" data-count="biomarkers">${cnt(c.biomarkers)}</span></summary>${usedBio.map((k) => cb('biomarker', k, BIOMARKERS[k].label, s.biomarkers.includes(k))).join('')}</details>
    </fieldset>
    <details class="facet-sec" ${c.participant ? 'open' : ''}>
      <summary><span>Participant</span><span class="facet-count" data-count="participant">${cnt(c.participant)}</span></summary>
      <div class="facet-sec-body">
        <label class="field"><span>Patient age <span class="unit">(years)</span></span>
          <input name="age" type="number" min="0" max="120" inputmode="numeric" placeholder="e.g. 64" value="${s.age ?? ''}"></label>
        <label class="field"><span>Sex</span>
          <select name="sex">${[['all', 'Any'], ['female', 'Female'], ['male', 'Male']].map(([v, l]) => `<option value="${v}" ${s.sex === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        ${cb('healthy', '1', 'Accepts healthy volunteers', s.healthy)}
      </div>
    </details>
    <details class="facet-sec" ${c.studyDesign ? 'open' : ''}>
      <summary><span>Study type &amp; phase</span><span class="facet-count" data-count="studyDesign">${cnt(c.studyDesign)}</span></summary>
      <div class="facet-sec-body">
        <div class="facet-subhead">Phase</div>
        <div class="check-grid">${PHASES.map((p) => cb('phase', p, p, s.phases.includes(p))).join('')}</div>
        <div class="facet-subhead">Study type</div>
        ${Object.entries(STUDY_TYPES).map(([k, l]) => cb('studyType', k, l, s.studyTypes.includes(k))).join('')}
      </div>
    </details>
    <details class="facet-sec" ${c.sponsorType ? 'open' : ''}>
      <summary><span>Sponsor type</span><span class="facet-count" data-count="sponsorType">${cnt(c.sponsorType)}</span></summary>
      <div class="facet-sec-body">
        ${Object.entries(SPONSOR_TYPE_LABEL).map(([v, l]) => cb('sponsorType', v, l, s.sponsorTypes.includes(v))).join('')}
      </div>
    </details>
  </form>`;
}

function readFacets(form) {
  const s = searchState;
  const fd = new FormData(form);
  for (const k of ['includeClosed', 'hasSlots', 'confirmedOnly', 'remoteScreening', 'localLabs', 'travelSupport', 'healthy']) s[k] = fd.has(k);
  s.phases = fd.getAll('phase');
  s.sponsorTypes = fd.getAll('sponsorType');
  s.studyTypes = fd.getAll('studyType');
  s.settings = fd.getAll('setting');
  s.lines = fd.getAll('line');
  s.biomarkers = fd.getAll('biomarker');
  s.sex = fd.get('sex') || 'all';
  const num = (v) => {
    if (v === '' || v == null) return null;
    const n = Number(v);
    return Number.isNaN(n) ? null : n;
  };
  s.age = num(fd.get('age'));
  s.ageMin = null; s.ageMax = null;
  s.placeText = fd.get('placeText') || '';
  s.place = lookupPlace(s.placeText);
  s.radius = num(fd.get('radius'));
  s.shown = PAGE;
}

function activeFilterCount() {
  const s = searchState;
  return [s.includeClosed, s.hasSlots, s.confirmedOnly, s.remoteScreening, s.localLabs, s.travelSupport, s.healthy, s.phases.length, s.sponsorTypes.length, s.studyTypes.length, s.settings.length, s.lines.length,
    s.biomarkers.length, s.sex !== 'all', s.age != null || s.ageMin != null || s.ageMax != null, !!s.place].filter(Boolean).length;
}

function wireFacets(root, ctx) {
  const form = root.querySelector('#facet-form');
  const update = () => { readFacets(form); renderResults(root, ctx); };
  form.addEventListener('change', update);
  form.addEventListener('input', (e) => { if (['placeText', 'age'].includes(e.target.name)) update(); });
  form.addEventListener('submit', (e) => e.preventDefault());
  const resetFacetsBtn = root.querySelector('#reset-facets');
  if (resetFacetsBtn) resetFacetsBtn.onclick = () => {
    Object.assign(searchState, structuredClone(FACET_DEFAULTS), { shown: PAGE });
    const f = root.querySelector('#facet-form');
    if (f) { f.outerHTML = facetsHtml(ctx).trim(); wireFacets(root, ctx); }
    renderResults(root, ctx);
  };
  root.querySelector('#sort').onchange = (e) => { searchState.sort = e.target.value; searchState.dir = 1; renderResults(root, ctx); };
  const facets = root.querySelector('#facets');
  const openBtn = root.querySelector('#filters-open');
  const scrim = root.querySelector('#scrim');
  const setOpen = (open) => {
    facets.classList.toggle('open', open); scrim.hidden = !open; openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
    if (open) facets.querySelector('input:not([hidden]),select:not([hidden]),button:not([hidden])')?.focus(); else openBtn.focus();
  };
  openBtn.onclick = () => setOpen(true);
  root.querySelector('#filters-close').onclick = () => setOpen(false);
  scrim.onclick = () => setOpen(false);
  facets.onkeydown = (e) => { if (e.key === 'Escape' && facets.classList.contains('open')) setOpen(false); };
  const resetBtn = root.querySelector('#reset-search');
  if (resetBtn) resetBtn.onclick = () => {
    Object.assign(searchState, structuredClone(FACET_DEFAULTS), {
      text: '', condition: null, drug: null, sponsor: null, site: null,
      includeBroader: true, sort: 'relevance', dir: 1, shown: PAGE,
    });
    const q = root.querySelector('#q'); if (q) q.value = '';
    const sortSel = root.querySelector('#sort'); if (sortSel) sortSel.value = 'relevance';
    const f = root.querySelector('#facet-form');
    if (f) { f.outerHTML = facetsHtml(ctx).trim(); wireFacets(root, ctx); }
    renderTermPanel(root, ctx);
    renderResults(root, ctx);
    if (location.hash && location.hash !== '#search' && location.hash !== '#/') {
      history.replaceState(null, '', '#search');
    }
  };
  root.querySelector('#save-search').onclick = (e) => {
    const name = describeSearch(ctx);
    persisted.savedSearches.unshift({ id: Date.now().toString(36), name, created: new Date().toISOString().slice(0, 10), alert: false, state: JSON.parse(JSON.stringify(searchState)) });
    persist();
    e.target.textContent = 'Saved ✓';
    setTimeout(() => { e.target.textContent = 'Save search'; }, 1600);
  };
}

export function describeSearch(ctx, s = searchState) {
  const parts = [];
  if (s.condition) parts.push(ctx.conditionByCode[s.condition]?.label || s.condition);
  if (s.drug) parts.push(ctx.drugById[s.drug]?.generic || s.drug);
  if (s.sponsor) parts.push(ctx.sponsorById[s.sponsor]?.name || s.sponsor);
  if (s.site) parts.push(ctx.siteById[s.site]?.name || s.site);
  if (s.text) parts.push(`“${s.text}”`);
  if (s.place) parts.push(`near ${s.place.label}${s.radius ? ` (${s.radius} mi)` : ''}`);
  if (s.biomarkers.length) parts.push(s.biomarkers.map((b) => BIOMARKERS[b].label).join(', '));
  if (s.hasSlots) parts.push('open slots');
  if (s.confirmedOnly) parts.push('confirmed ≤30 days');
  if (s.remoteScreening) parts.push('telehealth screening');
  if (s.localLabs) parts.push('local labs');
  if (s.travelSupport) parts.push('travel support');
  if (s.age != null) parts.push(`age ${s.age}`);
  return parts.join(' · ') || 'All recruiting trials';
}

function wireCombo(root, ctx) {
  const input = root.querySelector('#q');
  const list = root.querySelector('#q-list');
  let items = []; let active = -1;
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; input.removeAttribute('aria-activedescendant'); };
  const TYPE = { condition: 'Condition', drug: 'Drug', site: 'Site' };
  const show = () => {
    items = searchVocabulary(input.value, ctx.conditions, ctx.drugs, 8, ctx.sites);
    if (!items.length || !input.value.trim()) return close();
    list.innerHTML = items.map((it, i) => {
      const sub = it.type === 'condition' ? ctx.taxonomy.chain(it.code).slice(0, -1).map((n) => n.label).join(' › ')
        : it.type === 'drug' ? (ctx.drugById[it.code]?.codes || []).join(', ') : `${ctx.siteById[it.code].city}, ${ctx.siteById[it.code].state} · ${it.code}`;
      return `<li role="option" id="opt-${i}" data-i="${i}" class="combo-opt" aria-selected="${i === active}">
        <span class="opt-type opt-${it.type}">${TYPE[it.type]}</span>
        <span class="opt-main"><span class="opt-label">${esc(it.label)}</span>${it.via ? ` <span class="opt-via">matched “${esc(it.via)}”</span>` : ''}
        <span class="opt-chain">${esc(sub)}</span></span></li>`;
    }).join('');
    list.hidden = false; input.setAttribute('aria-expanded', 'true');
  };
  const choose = (it) => {
    close();
    if (it.type === 'site') { location.hash = `#site--${it.code}`; return; }
    Object.assign(searchState, { condition: null, drug: null, sponsor: null, site: null, text: '', shown: PAGE });
    if (it.type === 'condition') searchState.condition = it.code; else searchState.drug = it.code;
    input.value = '';
    renderTermPanel(root, ctx); renderResults(root, ctx);
  };
  input.addEventListener('input', () => { active = -1; show(); });
  input.addEventListener('keydown', (e) => {
    if (list.hidden && e.key === 'ArrowDown') { show(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      list.querySelectorAll('[role=option]').forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
      input.setAttribute('aria-activedescendant', `opt-${active}`);
    } else if (e.key === 'Enter' && !list.hidden && active >= 0) { e.preventDefault(); choose(items[active]); }
    else if (e.key === 'Escape') close();
  });
  list.addEventListener('mousedown', (e) => { const li = e.target.closest('[data-i]'); if (li) { e.preventDefault(); choose(items[+li.dataset.i]); } });
  input.addEventListener('blur', () => setTimeout(close, 120));
  root.querySelector('#search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) { searchState.text = ''; renderResults(root, ctx); return; }
    const hit = resolveTerm(v, ctx.conditions, ctx.drugs) || (items.length && items[0].score >= 60 ? items[0] : null);
    if (hit) choose(hit);
    else { close(); Object.assign(searchState, { text: v, condition: null, drug: null, sponsor: null, site: null, shown: PAGE }); renderTermPanel(root, ctx); renderResults(root, ctx); }
  });
}

function renderTermPanel(root, ctx) {
  const s = searchState;
  const el = root.querySelector('#term-panel');
  const x = (label) => `<button class="chip-x" id="clear-term" aria-label="Clear ${label}">×</button>`;
  if (s.condition) {
    const chain = ctx.taxonomy.chain(s.condition);
    const node = ctx.conditionByCode[s.condition];
    el.innerHTML = `<div class="term-panel">
      <div class="term-main">
        <span class="opt-type opt-condition">Condition</span>
        <strong>${esc(node.label)}</strong> ${code(node.code)}${ICD10[node.code] ? ` <span class="xref" title="Illustrative ICD-10 crosswalk">ICD-10 ${esc(ICD10[node.code])}</span>` : ''}
        ${x('condition')}
      </div>
      <nav class="chain" aria-label="Condition hierarchy"><ol>${chain.map((n) => `<li>${n.code === s.condition ? `<span aria-current="true">${esc(n.label)}</span>` : `<button class="linklike" data-cond="${esc(n.code)}">${esc(n.label)}</button>`}</li>`).join('')}</ol></nav>
      ${node.synonyms.length ? `<p class="syn">Also searched: ${node.synonyms.map((y) => `<span class="syn-item">${esc(y)}</span>`).join('')}</p>` : ''}
      <label class="check toggle"><input type="checkbox" id="broader" ${s.includeBroader ? 'checked' : ''}> <span>Include broader trials (basket / parent conditions)</span></label>
      <div id="term-insight"></div>
    </div>`;
    el.querySelector('#broader').onchange = (e) => { s.includeBroader = e.target.checked; s.shown = PAGE; renderResults(root, ctx); };
    el.querySelectorAll('[data-cond]').forEach((b) => { b.onclick = () => { s.condition = b.dataset.cond; renderTermPanel(root, ctx); renderResults(root, ctx); }; });
  } else if (s.drug) {
    const d = ctx.drugById[s.drug];
    el.innerHTML = `<div class="term-panel"><div class="term-main">
      <span class="opt-type opt-drug">Drug</span> <strong>${esc(d.generic)}</strong> ${d.codes.map(code).join(' ')}
      <a href="#/drug/${esc(d.id)}">Drug page →</a>${x('drug')}</div></div>`;
  } else if (s.sponsor) {
    const sp = ctx.sponsorById[s.sponsor];
    el.innerHTML = `<div class="term-panel"><div class="term-main"><span class="opt-type opt-site">Sponsor</span> <strong>${esc(sp.name)}</strong> ${code(sp.id)}
      <span class="hint inline">all statuses shown</span> <a href="#compliance">Compliance record →</a>${x('sponsor')}</div></div>`;
  } else if (s.site) {
    const st = ctx.siteById[s.site];
    el.innerHTML = `<div class="term-panel"><div class="term-main"><span class="opt-type opt-site">Site</span> <strong>${esc(st.name)}</strong> ${code(st.id)}
      <a href="#site--${st.id}">Site page →</a>${x('site')}</div></div>`;
  } else if (s.text) {
    el.innerHTML = `<div class="term-panel term-free"><div class="term-main">Keyword search for <strong>“${esc(s.text)}”</strong> — no standard term matched exactly, so this is a plain text search. ${x('search')}</div></div>`;
  } else el.innerHTML = '';
  const clr = el.querySelector('#clear-term');
  if (clr) clr.onclick = () => { Object.assign(s, { condition: null, drug: null, sponsor: null, site: null, text: '', shown: PAGE }); renderTermPanel(root, ctx); renderResults(root, ctx); };
}

function tags(t) {
  const out = [];
  if (t.study_type !== 'interventional') out.push(`<span class="tag tag-type">${esc(STUDY_TYPES[t.study_type])}</span>`);
  for (const b of t.biomarkers) out.push(`<span class="tag tag-bio">${esc(BIOMARKERS[b].label)}</span>`);
  if (t.access && t.access.remote_screening) out.push('<span class="tag tag-access" title="Offers remote telehealth pre-screening">Telehealth screening</span>');
  if (t.access && t.access.local_labs) out.push('<span class="tag tag-access" title="Routine labs or monitoring allowed locally">Local labs</span>');
  if (t.access && t.access.travel_support) out.push('<span class="tag tag-travel" title="Travel or lodging support available">Travel support</span>');
  return out.length ? `<div class="tags">${out.join('')}</div>` : '';
}

function renderResults(root, ctx) {
  const s = searchState;
  const all = currentRows(ctx);
  ctx.lastRows = all;
  const rows = all.slice(0, s.shown);
  root.querySelector('#result-count').textContent = all.length;
  const ins = root.querySelector('#term-insight');
  if (ins && s.condition) {
    const exact = all.filter((r) => r.conditionMatch && r.conditionMatch.match === 'exact').length;
    const broader = all.filter((r) => r.conditionMatch && r.conditionMatch.match === 'broader').length;
    if (broader > 0) {
      ins.innerHTML = `<p class="term-insight"><strong>Why structured hierarchy matters:</strong> Showing ${exact} exact ${exact === 1 ? 'match' : 'matches'} plus <strong>${broader} broader parent/basket ${broader === 1 ? 'trial' : 'trials'}</strong> that a literal keyword search hides. <a href="#match">Check a patient against these ${all.length} trials →</a></p>`;
    } else ins.innerHTML = '';
  }
  const fc = activeFilterCount();
  root.querySelector('#filter-count').textContent = fc ? fc : '';
  const resetFacetsBtn = root.querySelector('#reset-facets');
  if (resetFacetsBtn) resetFacetsBtn.hidden = fc === 0;
  const counts = sectionCounts(s);
  root.querySelectorAll('#facet-form [data-count]').forEach((badge) => {
    const n = counts[badge.dataset.count] || 0;
    badge.textContent = n ? String(n) : '';
  });
  const resetBtn = root.querySelector('#reset-search');
  if (resetBtn) {
    const dirty = Boolean(fc || s.condition || s.drug || s.sponsor || s.site || s.text || s.sort !== 'relevance' || s.dir !== 1 || !s.includeBroader);
    resetBtn.disabled = !dirty;
  }
  const hint = root.querySelector('#place-hint');
  if (hint) hint.textContent = s.placeText && !s.place ? 'Not recognized. Try a listed city or ZIP.' : s.place ? `Distances from ${s.place.label}` : '';
  const el = root.querySelector('#results');
  if (!all.length) {
    el.innerHTML = `<div class="empty"><p><strong>No trials match.</strong></p><p>Try including broader trials, closed trials, or removing a filter.</p></div>`;
    return;
  }
  const th = (key, label, cls = '') => {
    const sorted = s.sort === key;
    return `<th scope="col" class="${cls}" aria-sort="${sorted ? (s.dir === 1 ? 'ascending' : 'descending') : 'none'}"><button class="th-sort" data-sort="${key}">${label}${sorted ? (s.dir === 1 ? ' ↑' : ' ↓') : ''}</button></th>`;
  };
  const near = (r) => r.nearest ? `${esc(r.nearest.site.city)}, ${esc(r.nearest.site.state)}<span class="dist">${fmtMiles(r.nearest.distance)}</span>` : `${esc(r.trial.sites[0].city)}, ${esc(r.trial.sites[0].state)}${r.trial.sites.length > 1 ? `<span class="dist">+${r.trial.sites.length - 1} sites</span>` : ''}`;
  const slots = (r) => `${slotsText(r.slots)}${r.waitlist && !(r.slots > 0) ? ' <span class="wl">Waitlist</span>' : ''}`;
  const sub = (r) => `${esc(conditionLabels(r.trial, ctx).join('; '))}${r.trial.setting !== 'any' ? `<span class="dist">${esc(SETTINGS[r.trial.setting])}</span>` : ''}`;
  const saved = (id) => persisted.savedTrials.includes(id);
  el.innerHTML = `
  <div class="table-wrap desktop-only">
  <table class="results-table">
    <caption class="sr-only">Matching trials. Column headers sort the table.</caption>
    <thead><tr>
      ${th('title', 'Trial')}${th('condition', 'Condition')}${th('phase', 'Phase')}${th('status', 'Status')}
      ${th('distance', s.place ? 'Nearest site' : 'Sites')}${th('slots', 'Slots', 'num')}${th('verified', 'Confirmed')}
    </tr></thead>
    <tbody>${rows.map((r) => `<tr data-row="${r.trial.id}" class="${r.fresh.level === 'stale' || r.fresh.level === 'unknown' ? 'row-stale' : ''}">
      <td class="col-title"><a href="#/trial/${r.trial.id}">${esc(r.trial.plain_title)}</a>
        <div class="row-meta">${code(r.trial.id)} ${esc(r.trial.sponsor)}</div>${tags(r.trial)}</td>
      <td class="col-cond">${sub(r)}${matchNote(r.conditionMatch, ctx) ? `<div>${matchNote(r.conditionMatch, ctx)}</div>` : ''}</td>
      <td class="nowrap">${esc(r.trial.phase)}</td>
      <td>${statusBadge(r.trial.status, r.trial.study_type)}</td>
      <td class="col-site">${near(r)}</td>
      <td class="num">${slots(r)}</td>
      <td>${freshnessBadge(r.trial.last_verified, ctx.today, { status: r.trial.status })}</td>
    </tr>`).join('')}</tbody>
  </table></div>
  <ol class="cards mobile-only">${rows.map((r) => `<li class="card ${r.fresh.level === 'stale' || r.fresh.level === 'unknown' ? 'card-stale' : ''}" data-card="${r.trial.id}">
    <div class="card-top">${statusBadge(r.trial.status, r.trial.study_type)} <span class="phase">${esc(r.trial.phase)}</span> ${freshnessBadge(r.trial.last_verified, ctx.today, { status: r.trial.status })}</div>
    <h3><a href="#/trial/${r.trial.id}">${esc(r.trial.plain_title)}</a></h3>
    <p class="card-cond">${esc(conditionLabels(r.trial, ctx).join('; '))}${r.trial.setting !== 'any' ? ` · ${esc(SETTINGS[r.trial.setting])}` : ''}</p>
    ${tags(r.trial)}
    ${matchNote(r.conditionMatch, ctx) ? `<p>${matchNote(r.conditionMatch, ctx)}</p>` : ''}
    <dl class="card-facts">
      <div><dt>${s.place ? 'Nearest' : 'Site'}</dt><dd>${near(r)}</dd></div>
      <div><dt>Slots</dt><dd>${slots(r)}</dd></div>
    </dl>
    <p class="row-meta">${code(r.trial.id)} ${saved(r.trial.id) ? '· ★ Saved' : ''}</p>
  </li>`).join('')}</ol>
  ${all.length > rows.length ? `<div class="more-row"><button class="btn" id="show-more">Show ${Math.min(PAGE, all.length - rows.length)} more</button><span class="hint inline">Showing ${rows.length} of ${all.length}</span></div>` : ''}`;
  el.querySelectorAll('[data-sort]').forEach((b) => { b.onclick = () => {
    const k = b.dataset.sort;
    if (s.sort === k) s.dir = -s.dir; else { s.sort = k; s.dir = 1; }
    root.querySelector('#sort').value = ['relevance', 'distance', 'slots', 'verified', 'phase', 'title'].includes(k) ? k : 'relevance';
    renderResults(root, ctx);
  }; });
  const more = el.querySelector('#show-more');
  if (more) more.onclick = () => { s.shown += PAGE; renderResults(root, ctx); };
}

export { STATUS_LABEL };
