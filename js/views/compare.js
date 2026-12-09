// "What changed": OpenRegistry measured against ClinicalTrials.gov as it works today
// (the modernized site and API v2). Part 1 uses live measurements from data/ctgov-baseline.js;
// part 2 compares one fictional record in both shapes; part 3 is a capability scorecard.
import { esc, statusBadge, freshnessBadge, fmtDate, slotsText, code } from './components.js';
import { plainText, legacyParagraph } from '../engine/render.js';
import { resolveTerm } from '../engine/taxonomy.js';
import { criteriaTable } from './trial.js?v=6';
import { openSlots } from '../engine/search.js';
import { daysAgo } from '../../data/build.js';
import { ctgovBaseline as B } from '../../data/ctgov-baseline.js';

const n = (x) => Number(x).toLocaleString('en-US');
const pct = (a, b) => `${Math.round((100 * a) / b)}%`;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = (ym) => { const [y, m] = ym.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };

function chip(kind, text) {
  return `<span class="sc sc-${kind}">${esc(text)}</span>`;
}

function findingSection(ctx) {
  const rows = B.conditions.filter((c) => c.term !== 'advanced solid tumor');
  const max = Math.max(...rows.map((r) => r.count));
  const tongue = B.conditions.find((c) => c.term === 'tongue cancer').count;
  const mouth = B.conditions.find((c) => c.term === 'mouth cancer').count;
  const solid = B.conditions.find((c) => c.term === 'advanced solid tumor').count;
  const f = B.freshness;
  const pembro = B.drugs.find((d) => d.generic === 'pembrolizumab');
  const nivo = B.drugs.find((d) => d.generic === 'nivolumab');
  const resolved = (term) => {
    const hit = resolveTerm(term, ctx.conditions, ctx.drugs);
    if (!hit) return '<span class="muted">—</span>';
    const node = ctx.conditionByCode[hit.code];
    return `${code(hit.code)} <span class="hint inline">${esc(node.label)}</span>`;
  };
  return `
  <section class="cmp-part" aria-labelledby="find-h">
    <header class="cmp-part-head"><span class="eyebrow">Part 2 · Finding studies · measured on the live registry</span>
      <h2 id="find-h">The same patient, described eight ways</h2>
      <p>A patient has cancer of the oral tongue. Here is how many open studies ClinicalTrials.gov returns for each common way of saying so, searched in its <em>Condition/disease</em> field and limited to recruiting and not-yet-recruiting studies.</p></header>
    <div class="panel">
      <div class="table-wrap"><table class="bars-table">
        <caption class="sr-only">Open studies returned by ClinicalTrials.gov for each phrasing, and the standardized concept this demo resolves it to</caption>
        <thead><tr><th scope="col">Search phrase</th><th scope="col" class="num">Open studies on ClinicalTrials.gov</th><th scope="col">This demo resolves it to</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td class="nowrap">“${esc(r.term)}”</td>
          <td class="bar-cell"><span class="bar" style="width:${((100 * r.count) / max).toFixed(1)}%" aria-hidden="true"></span><span class="bar-n">${n(r.count)}</span></td>
          <td>${resolved(r.term)}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="finding-grid">
        <div class="finding"><span class="finding-n">${n(B.tongue_vs_mouth.both)}</span><p>studies appear in both the “tongue cancer” (${n(tongue)}) and “mouth cancer” (${n(mouth)}) results. Two doctors using those words see almost entirely different lists.</p></div>
        <div class="finding"><span class="finding-n">${n(B.hnscc_missed_by_tongue.missed)} <span class="of">of ${n(B.hnscc_missed_by_tongue.of)}</span></span><p>broader open head and neck squamous cell carcinoma studies do not appear in a “tongue cancer” search.</p></div>
        <div class="finding"><span class="finding-n">${n(B.solid_missed_by_tongue.missed)} <span class="of">of ${n(solid)}</span></span><p>open “advanced solid tumor” studies do not appear in the same search.</p></div>
      </div>
      <p class="hint">Not every broader study will accept a tongue-cancer patient. That is the point of structured criteria: this demo includes broader trials, labels them “Broader trial”, and lets the eligibility rules decide, instead of hiding them because of wording.</p>
    </div>

    <div class="cmp-two">
      <div class="panel">
        <h3 class="panel-title">Drug codes: already fixed for some drugs, not others</h3>
        <div class="table-wrap"><table>
          <thead><tr><th scope="col">Intervention search</th><th scope="col" class="num">Open studies</th></tr></thead>
          <tbody>${[pembro, nivo].map((d) => d.terms.map((t, i) => `<tr class="${i === 0 ? 'grp-start' : ''}"><td>“${esc(t.term)}”${i ? '' : ` <span class="hint inline">generic name</span>`}</td><td class="num">${n(t.count)}</td></tr>`).join('')).join('')}</tbody>
        </table></div>
        <p class="hint">ClinicalTrials.gov maps pembrolizumab's development code and brand name to the same ${n(pembro.terms[0].count)} studies. Nivolumab's development codes return ${n(nivo.terms[1].count)} and ${n(nivo.terms[2].count)} of its ${n(nivo.terms[0].count)}. Here, every code is an identifier of one registry entry, so <a href="#drug--XR-158">XR-158</a> and <a href="#drug--toralimab">toralimab</a> are the same page by construction.</p>
      </div>
      <div class="panel">
        <h3 class="panel-title">“Recruiting” is often unconfirmed</h3>
        <div class="stack-bar" role="img" aria-label="${pct(f.verified_over_12_months, f.recruiting)} of recruiting studies were last verified more than a year ago">
          <span class="sb-fresh" style="width:${((100 * (f.recruiting - f.verified_over_12_months)) / f.recruiting).toFixed(1)}%"></span><span class="sb-12" style="width:${((100 * (f.verified_over_12_months - f.verified_over_24_months)) / f.recruiting).toFixed(1)}%"></span><span class="sb-24" style="width:${((100 * f.verified_over_24_months) / f.recruiting).toFixed(1)}%"></span></div>
        <dl class="kv kv-stats">
          <dt>Studies listed as Recruiting</dt><dd class="tnum">${n(f.recruiting)}</dd>
          <dt><span class="key key-12"></span>Last verified ${monthName(f.cutoff_12)} or earlier</dt><dd class="tnum">${n(f.verified_over_12_months)} (${pct(f.verified_over_12_months, f.recruiting)})</dd>
          <dt><span class="key key-24"></span>…of which ${monthName(f.cutoff_24)} or earlier</dt><dd class="tnum">${n(f.verified_over_24_months)} (${pct(f.verified_over_24_months, f.recruiting)})</dd>
        </dl>
        <p class="hint">Today's record shows a “Last Verified” month under Study Record Dates, but the status still reads Recruiting with no notification to patients looking at that trial. Under ClinicalTrials.gov's definitions a record turns to “Unknown status” only after its completion date has passed and it has gone two years unverified (${n(f.unknown_status_total)} records carry that status now). This modernized model asks sponsors to confirm open trials every 30 days and flags any record that misses the cycle.</p>
      </div>
    </div>
    <div class="panel">
      <h3 class="panel-title">One hospital, ${n(B.v2.facility_spellings.distinct_spellings)} spellings</h3>
      <div class="cmp-two cmp-two-flat">
        <div><p>Site names are typed as free text in every record. In ${n(B.v2.facility_spellings.open_studies)} open studies that list ${esc(B.v2.facility_spellings.institution)} in ${esc(B.v2.facility_spellings.city)}, its name is written ${n(B.v2.facility_spellings.distinct_spellings)} different ways. The most common:</p>
          <div class="table-wrap"><table><thead><tr><th scope="col">Facility name as entered</th><th scope="col" class="num">Open studies</th></tr></thead>
          <tbody>${B.v2.facility_spellings.top.slice(0, 6).map(([name, c]) => `<tr><td>${esc(name)}</td><td class="num">${n(c)}</td></tr>`).join('')}</tbody></table></div></div>
        <div><div class="finding"><span class="finding-n">${pct(B.v2.recruiting_sample.recruiting_sites_without_contact, B.v2.recruiting_sample.recruiting_sites)}</span><p>of recruiting sites list no local site contact (${n(B.v2.recruiting_sample.recruiting_sites_without_contact)} of ${n(B.v2.recruiting_sample.recruiting_sites)} sites in ${n(B.v2.recruiting_sample.studies)} sampled Recruiting studies, relying on a central study number instead). ${n(B.v2.recruiting_sample.no_site_level_contact)} of those studies list no site-level contact at all.</p></div>
          <p class="hint">Here, a site is picked from a registry and carries one ID, so <a href="#site--SITE-0001">every trial at a site</a> is in one list, and each open site must name a contact with a phone or email. The registry already does one thing right here: none of the sampled Recruiting studies lacked a recruiting site.</p></div>
      </div>
    </div>
  </section>`;
}

function recordSection(t, ctx) {
  const verifiedAgo = 760;
  const verified = daysAgo(verifiedAgo);
  const ctgovCriteria = `Inclusion Criteria:

- Histologically or cytologically confirmed squamous cell carcinoma of the oral cavity (including oral tongue), recurrent or metastatic, not amenable to curative local therapy
- Age ≥ 18 years
- ECOG performance status 0-1
- Measurable disease per RECIST v1.1
- Adequate organ and marrow function as defined in the protocol
- No more than 2 prior lines of systemic therapy for R/M disease

Exclusion Criteria:

- Pregnant or breastfeeding
- Systemic anticancer therapy within 2 weeks prior to first dose, or not recovered from adverse events
- Known active CNS metastases and/or carcinomatous meningitis
- Prior therapy with an anti-PD-1 or anti-PD-L1 agent
- Any condition that, in the opinion of the investigator, would interfere with evaluation`;
  const S = B.record_sample;
  const ok = (s) => `<span class="flag flag-good">${esc(s)}</span>`;
  const gap = (s) => `<span class="flag">${esc(s)}</span>`;
  return `
  <section class="cmp-part" aria-labelledby="rec-h">
    <header class="cmp-part-head"><span class="eyebrow">Part 3 · The study record · one fictional trial, two shapes</span>
      <h2 id="rec-h">What the record holds</h2>
      <p>Left: the trial as it would appear on ClinicalTrials.gov today, using the modern record's section names and fields. Right: the same trial in Completing clinicaltrials.gov Modernization. Green tags mark what today's registry already structures; amber tags mark what it leaves as free text or does not hold.</p></header>
    <div class="compare-grid">
      <article class="compare-col legacy-col" aria-labelledby="leg-h">
        <header class="compare-head"><span class="eyebrow">ClinicalTrials.gov today · illustrative</span><h3 id="leg-h">${esc(t.technical_title)}</h3></header>
        <h4 class="ct-sec">Study Overview</h4>
        <dl class="kv">
          <dt>Conditions</dt><dd><span class="kw">Oral Cancer</span> ${gap('free text as typed by the sponsor')}</dd>
          <dt>Keywords</dt><dd>immunotherapy, PD-1, EGFR</dd>
          <dt>Intervention / Treatment</dt><dd>Drug: XR-158<br>Drug: HN-0442 ${gap('code not linked to a drug entry')}</dd>
          <dt>Phase · Study type</dt><dd>Phase 2 · Interventional ${ok('structured')}</dd>
          <dt>Enrollment (estimated)</dt><dd class="tnum">${t.enrollment_target}</dd>
        </dl>
        <h4 class="ct-sec">Participation Criteria</h4>
        <dl class="kv">
          <dt>Ages eligible</dt><dd>18 years and older ${ok('structured')}</dd>
          <dt>Sexes eligible</dt><dd>All ${ok('structured')}</dd>
          <dt>Accepts healthy volunteers</dt><dd>No ${ok('structured')}</dd>
          <dt>Eligibility criteria</dt><dd>${gap(`free text · median ${n(S.criteria_chars_median)} characters in ${S.studies} live HNSCC records`)}</dd>
        </dl>
        <pre class="legacy">${esc(ctgovCriteria)}</pre>
        <h4 class="ct-sec">Contacts and Locations</h4>
        <ul class="ct-locs">${t.sites.map((s, i) => `<li><strong>${esc(s.name)}</strong>, ${esc(s.city)}, ${esc(s.state)} — ${s.status === 'recruiting' ? 'Recruiting' : 'Not yet recruiting'}${i < 3 && s.contact_name ? `<br><span class="hint inline">Contact: ${esc(s.contact_name)}</span>` : ''}</li>`).join('')}</ul>
        <p>${ok('per-site status is structured')} ${gap('no open-slot count')} ${gap('no date the contact was confirmed')}</p>
        <p class="hint">In ${S.studies} live HNSCC records, all ${n(S.locations_with_status)} locations carry a status. No location field records capacity, a site ID, or when the contact was last confirmed.</p>
        <h4 class="ct-sec">Study Record Dates</h4>
        <dl class="kv">
          <dt>Overall status</dt><dd>Recruiting</dd>
          <dt>Primary completion (estimated)</dt><dd>${fmtDate(daysAgo(-420))}</dd>
          <dt>Last update posted</dt><dd>${fmtDate(verified)}</dd>
          <dt>Last verified</dt><dd>${monthName(verified.slice(0, 7))} ${gap(`${Math.round(verifiedAgo / 30.44)} months ago, no patient notice`)}</dd>
        </dl>
      </article>
      <article class="compare-col structured-col" aria-labelledby="str-h">
        <header class="compare-head"><span class="eyebrow">Modernized structured record</span><h3 id="str-h"><a href="#trial--${t.id}">${esc(t.plain_title)}</a></h3></header>
        <dl class="kv">
          <dt>Conditions</dt><dd>${t.conditions.map((c) => `${esc(ctx.conditionByCode[c].label)} ${code(c)}<div class="hint">${esc(ctx.taxonomy.chain(c).map((x) => x.label).join(' › '))}</div>`).join('')}
            ${ok('found by “tongue cancer”, “mouth cancer”, “OSCC”, and broader HNSCC searches')}</dd>
          <dt>Interventions</dt><dd>${t.drugs.map((d) => `<a href="#drug--${d}">${esc(ctx.drugById[d].generic)}</a> ${ctx.drugById[d].codes.map(code).join(' ')}`).join('<br>')}</dd>
          <dt>Overall status</dt><dd>${statusBadge(t.status)}</dd>
          <dt>Last verified</dt><dd>${fmtDate(t.last_verified)} ${freshnessBadge(t.last_verified, ctx.today, { status: t.status })} ${ok('confirmed every 30 days; flagged when missed')}</dd>
          <dt>Open slots</dt><dd>${slotsText(openSlots(t))} across ${t.sites.length} sites</dd>
          <dt>Example site</dt><dd>${esc(t.sites[0].name)} · ${statusBadge(t.sites[0].status)} · ${slotsText(t.sites[0].slots_open)}<br>${esc(t.sites[0].contact_name || '')} (${esc(t.sites[0].contact_role || '')}), confirmed ${fmtDate(t.sites[0].contact_confirmed_on)}</dd>
        </dl>
        <h4 class="ct-sec">Eligibility · ${t.eligibility.length} computable rows</h4>
        ${criteriaTable(t.eligibility, ctx, { id: 'cmp-table', compact: true })}
        <h4 class="ct-sec">Same rows, in plain language</h4>
        <ul class="plain-list">${t.eligibility.slice(0, 5).map((c) => `<li>${esc(plainText(c, ctx))}</li>`).join('')}<li><a href="#trial--${t.id}">See all ${t.eligibility.length} →</a></li></ul>
        <details class="sub-details"><summary>Same rows, as free text</summary><pre class="legacy">${esc(legacyParagraph(t.eligibility, ctx))}</pre></details>
      </article>
    </div>
  </section>`;
}

// Scorecard rows: [rec, who, capability, [today chip], today detail, pilot detail, see-it link]
function scorecardRows() {
  const f = B.freshness; const v = B.v2; const rs = v.recruiting_sample; const fs = v.facility_spellings;
  return [
    { tier: 'Is this trial open, here, and whom do I call?', rows: [
      ['1.2', 'NLM · Rule', 'Regular re-confirmation, with a public “unverified” flag', 'partial', `A “Last Verified” month is shown, but ${pct(f.verified_over_12_months, f.recruiting)} of Recruiting records have not had their recruiting status re-verified in over a year, with no notification to patients`, 'Sponsors confirm open trials every 30 days; missed cycles show as overdue, then unverified', '#trial--DEMO-00439', 'An unverified record'],
      ['1.3', 'Rule', 'Working site contacts plus a study-specific sponsor contact', 'partial', `${pct(rs.recruiting_sites_without_contact, rs.recruiting_sites)} of recruiting sites list no local site contact, relying on a central study number (${n(rs.recruiting_sites_without_contact)} of ${n(rs.recruiting_sites)} sampled)`, 'A named site contact (phone or email) for every open site, plus a study-specific sponsor email & inquiry line', '#trial--DEMO-00412', 'Sites and contacts'],
      ['1.4', 'NLM', 'Contact checks and “report a problem”', 'no', 'Not offered', 'Automated bounce and no-answer checks; a report button on every record and site', '#trial--DEMO-01012', 'A failed contact check'],
      ['1.5', 'Rule', 'Open slots and waitlist per site', 'no', 'Not collected; “Recruiting” says nothing about capacity', 'Slot count and waitlist per site; search can require open slots', '#search', 'Has open slots filter'],
      ['1.6', 'NLM · Rule', 'One ID per site and per investigator', 'no', `Site names are free text: one cancer center appears under ${n(fs.distinct_spellings)} spellings in ${n(fs.open_studies)} open studies`, 'Persistent site and investigator IDs; every spelling resolves to one page', '#site--SITE-0001', 'A site page'],
      ['—', '', 'Per-site recruitment status', 'yes', 'Structured on each location', 'Structured on each site', '#trial--DEMO-00412', ''],
    ] },
    { tier: 'Is this patient eligible?', rows: [
      ['2.1', 'NLM · Rule', 'Structured eligibility criteria', 'no', `Free text; median ${n(B.record_sample.criteria_chars_median)} characters. Only age, sex and healthy volunteers are structured`, 'Every criterion is a coded row, with the protocol wording kept beside it', '#trial--DEMO-00412--clinician', 'Criteria table'],
      ['2.1', 'NLM', 'Check a patient against the criteria', 'no', 'Not possible from free text', 'Met, not met or unknown for each rule; the profile exports as JSON', '#match', 'Match tool'],
      ['2.2', 'Rule', 'Complete criteria', 'no', 'No way to tell a summary from the full list', 'Sponsor attests the list is the full protocol list; gaps are flagged', '#trial--DEMO-00450--clinician', 'A flagged record'],
      ['2.3', 'NLM · Rule', 'Coded conditions with hierarchy', 'partial', `Some synonyms expand, but “tongue cancer” does not return ${n(B.hnscc_missed_by_tongue.missed)} of ${n(B.hnscc_missed_by_tongue.of)} broader head and neck SCC studies or “advanced solid tumor” trials`, 'One code per condition; broader trials are included and labeled', '#search--condition--TONGUE-CA', 'Tongue cancer search'],
      ['2.3', 'NLM · Rule', 'Stage, biomarker and line of therapy', 'no', 'Appear only in titles and free-text criteria', 'Coded with the condition and offered as search filters', '#search', 'Disease details filter'],
      ['2.4', 'NLM · Rule', 'Coded drugs, including code names', 'partial', 'Works for pembrolizumab; not for nivolumab’s development codes', 'One entry per drug; every code and name resolves to it', '#drug--XR-158', 'A drug page'],
      ['2.5', 'NLM', 'Common criteria library', 'no', 'None; each sponsor writes its own wording', 'A shared, versioned library that sponsors pick from', '#library', 'Criteria library'],
      ['2.6', 'Rule', 'Plain-language summary', 'partial', 'A brief summary is written by the sponsor; no reading-level standard', 'Required, checked for reading level, shown beside the technical record', '#trial--DEMO-00412', 'Patient view'],
    ] },
    { tier: 'Can other systems use the data?', rows: [
      ['3.1', 'NLM · ONC', 'Data model aligned with FHIR and CDISC USDM', 'partial', 'A modern JSON API exists; fields are not mapped to health-record or protocol standards', 'Each field is mapped to FHIR and USDM', '#api', 'Standards mapping'],
      ['3.2', 'NLM · FDA', 'Register once from the structured protocol', 'partial', 'Records can be uploaded in the registry’s own format; there is no path from a standard structured protocol', 'A structured protocol fills the record, sites and criteria', '#register', 'Load sample protocol'],
      ['3.3', 'Rule', 'Structured schedule of visits, procedures & remote access', 'no', 'Not collected; patients must call sites to learn visit burden or telehealth screening options', 'Visits, procedures, telehealth pre-screening and local-lab options are structured and filterable', '#trial--DEMO-00412', 'What to expect'],
      ['3.4', 'NLM', 'Per-study change feed', 'partial', 'Each study has a record history, and the API can filter by update date; there is no structured feed of what changed inside a trial', 'A dated, filterable change feed inside each study record (status, site confirmations, contact checks, protocol versions)', '#trial--DEMO-00412--sponsor', 'Study change feed'],
      ['3.5', 'NLM · FDA', 'Links to publications and other registries', 'partial', 'Publications and secondary IDs are linked where available', 'Linked records shown with each trial’s history', '#trial--DEMO-00412--sponsor', 'Record history'],
      ['3.6', 'NLM', 'Validation at entry', 'partial', `Status and sites are already checked (0 of ${n(rs.studies)} sampled Recruiting records had no recruiting site); free-text fields cannot be checked`, 'Contacts, criteria, units, age ranges and reading level are checked too', '#register', 'Checks at entry'],
    ] },
    { tier: 'Are the rules followed?', rows: [
      ['4.1', 'NLM', 'Public compliance dashboard', 'no', 'No official per-sponsor view; independent trackers cover part of it', 'Per sponsor: on-cycle confirmations, failed contacts, late registration, overdue results', '#compliance', 'Compliance'],
      ['4.2–4.4', 'FDA · NIH · Statute', 'Enforcement of existing and data-quality duties', 'na', 'A policy change, not a software one', 'Not shown in the pilot; the dashboard supplies the evidence enforcement would need', '', ''],
    ] },
    { tier: 'Longer term', rows: [
      ['5', '', 'Search built on structured fields', 'partial', 'Filters for status, age, sex, phase and distance; conditions and criteria are still keyword matched', 'Filters for condition code, stage, biomarker, line of therapy, slots and freshness', '#search', 'Search'],
      ['5', '', 'Expanded access with the same structured fields', 'partial', 'Listed as a study type, with the same free-text limits', 'Listed with coded criteria, sites and slots', '#trial--DEMO-04014', 'An expanded access record'],
      ['5', '', 'Outcome measures from a core set', 'no', 'Free-text outcome measures', 'Outcomes are coded against a core set', '#trial--DEMO-00412--clinician', 'Outcomes'],
      ['5', '', 'Site-level performance data', 'no', 'Not possible without site IDs', 'Shown per site, with small numbers suppressed', '#site--SITE-0002', 'Site performance'],
    ] },
  ];
}

function scorecard() {
  const LABEL = { yes: 'Yes', partial: 'Partial', no: 'No', na: 'n/a' };
  const groups = scorecardRows();
  const all = groups.flatMap((g) => g.rows).filter((r) => r[3] !== 'na');
  const count = (k) => all.filter((r) => r[3] === k).length;
  return `
  <section class="cmp-part" aria-labelledby="sc-h">
    <header class="cmp-part-head"><span class="eyebrow">Part 1 · Scorecard</span><h2 id="sc-h">What is already solved, and what is not</h2>
      <p>The website rebuild fixed real problems: a usable search, per-site status, structured age and sex fields, entry checks on status, and a modern API. It did not change how conditions, criteria, contacts and availability are entered. Of ${all.length} capabilities below, ClinicalTrials.gov today has ${count('yes')} in full and ${count('partial')} in part; ${count('no')} are missing. Each row links to the working feature in this pilot.</p></header>
    <div class="table-wrap"><table class="scorecard">
      <thead><tr><th scope="col">Capability</th><th scope="col">ClinicalTrials.gov today</th><th scope="col">This pilot</th></tr></thead>
      ${groups.map((g) => `<tbody><tr class="sc-tier"><th colspan="3" scope="colgroup">${esc(g.tier)}</th></tr>
        ${g.rows.map(([rec, who, cap, k, today, pilot, href, see]) => `<tr><th scope="row">${esc(cap)}<span class="sc-meta">${rec !== '—' ? `<span class="rec">Rec. ${esc(rec)}</span>` : ''}${who ? ` <span class="who">${esc(who)}</span>` : ''}</span></th>
          <td>${chip(k, LABEL[k])} <span class="sc-d">${esc(today)}</span></td>
          <td>${k === 'na' && !href ? '' : chip('yes', 'Yes')} <span class="sc-d">${esc(pilot)}</span>${href ? `<a class="see" href="${href}">${esc(see || 'See it')} →</a>` : ''}</td></tr>`).join('')}</tbody>`).join('')}
    </table></div>
    <p class="hint">“Rec.” numbers and the “who can act” tags (NLM alone, an HHS rule change, or statute) follow the project's draft list of recommended changes, 14 November 2026. They are a draft assessment, not legal advice. Figures for ClinicalTrials.gov are measured; see the note at the top of the page.</p>
  </section>`;
}

function execSummary() {
  const f = B.freshness; const rs = B.v2.recruiting_sample; const fs = B.v2.facility_spellings;
  return `<section class="exec-strip" aria-label="Headline gaps measured on ClinicalTrials.gov">
    <div class="exec-card"><span class="exec-n">${n(B.hnscc_missed_by_tongue.missed)} <span class="of">of ${n(B.hnscc_missed_by_tongue.of)}</span></span><p>broader open HNSCC studies do not appear when searching “tongue cancer” on ClinicalTrials.gov</p></div>
    <div class="exec-card"><span class="exec-n">${pct(f.verified_over_12_months, f.recruiting)}</span><p>of “Recruiting” studies (${n(f.verified_over_12_months)}) have not had their recruiting status re-verified in over a year, with no patient warning</p></div>
    <div class="exec-card"><span class="exec-n">${n(fs.distinct_spellings)}</span><p>different free-text spellings used for a single major cancer center across ${n(fs.open_studies)} studies</p></div>
    <div class="exec-card"><span class="exec-n">${pct(rs.recruiting_sites_without_contact, rs.recruiting_sites)}</span><p>of recruiting sites list no local site contact, relying on a central study number (${n(rs.recruiting_sites_without_contact)} of ${n(rs.recruiting_sites)} sampled)</p></div>
  </section>`;
}

export function renderCompare(root, route, ctx) {
  const t = ctx.trialById['DEMO-00412'];
  root.innerHTML = `<div class="wrap">
    <header class="page-head"><h1>How does this compare to clinicaltrials.gov?</h1>
      <p class="lede">Completing clinicaltrials.gov Modernization is designed against ClinicalTrials.gov as it works today: the 2024 modernized site and its API v2. Below are the headline gaps measured on the live registry, followed by the full scorecard, empirical evidence, and one record in both shapes.</p>
      <p class="hint">Measured ${fmtDate(B.measured_on)} with the public ClinicalTrials.gov API v${esc(B.api_version)} (data as of ${fmtDate(B.data_timestamp.slice(0, 10))}). Counts change daily. Search counts include only studies whose status is ${esc(B.open_filter.toLowerCase())}. Reproduce with <code class="code">tools/measure_ctgov.py</code>. Site figures come from a sample of the ${n(B.v2.recruiting_sample.studies)} ${esc(B.v2.recruiting_sample.description)}. The trial in Part 3 is fictional.</p></header>
    ${execSummary()}
    ${scorecard()}
    ${findingSection(ctx)}
    ${recordSection(t, ctx)}
  </div>`;
}
