import { esc, code, dataNav } from './components.js?v=4';
import { plainText, ruleText } from '../engine/render.js';
import { ICD10 } from '../../data/conditions.js';

export function renderApi(root, route, ctx) {
  const t = ctx.trialById[route.params[0]] || ctx.trialById['DEMO-00412'];
  const record = { ...t, eligibility: t.eligibility.map((c) => ({ ...c, plain: plainText(c, ctx), rule: ruleText(c) })) };
  const tree = ctx.conditions.map(({ code: c, label, synonyms, parent }) => ({ code: c, label, parent, icd10: ICD10[c] || null, synonyms }));
  // [OpenRegistry field, FHIR R5, CDISC USDM]
  const map = [
    ['id', 'ResearchStudy.identifier', 'Study.versions.studyIdentifiers'],
    ['plain_title / technical_title', 'ResearchStudy.title / .label', 'StudyVersion.titles (brief, official)'],
    ['status, status_history[]', 'ResearchStudy.status, .progressStatus', '— (operational data, registry only)'],
    ['phase, study_type', 'ResearchStudy.phase, .studyDesign', 'StudyDesign.studyPhase, .studyType'],
    ['conditions[] + setting, biomarkers[], line_of_therapy', 'ResearchStudy.condition (CodeableConcept)', 'StudyDesign.indications, .characteristics'],
    ['drugs[]', 'ResearchStudy.comparisonGroup.intervention → MedicationKnowledge', 'StudyIntervention, AdministrableProduct'],
    ['eligibility[] (concept, operator, value, unit, window)', 'ResearchStudy.recruitment.eligibility → Group.characteristic', 'StudyDesignPopulation → EligibilityCriterion'],
    ['design.arms[], outcomes (core set code)', 'ResearchStudy.comparisonGroup, .outcomeMeasure', 'StudyArm, Objective, Endpoint'],
    ['schedule (visits, procedures)', 'PlanDefinition / ActivityDefinition', 'ScheduleTimeline, Encounter, Activity, Procedure'],
    ['access (remote_screening, local_labs, travel_support)', 'ResearchStudy.site + PlanDefinition extensions', 'StudyDesign.characteristics (DCT / telehealth flags)'],
    ['sites[] (site_id, status, slots_open, waitlist)', 'ResearchStudy.site → Location / Organization', 'StudySite (operational fields are registry only)'],
    ['sponsor_contact (team, study email, phone)', 'ResearchStudy.contact → ContactDetail', 'Study.associatedParty (central study contact)'],
    ['sites[].investigator_id, contact', 'PractitionerRole, ContactDetail', 'AssignedPerson'],
    ['last_verified, contact_confirmed_on, contact_check', 'meta.lastUpdated + extensions', '— (registry only)'],
    ['protocol (version, criteria_complete)', 'ResearchStudy.version + extension', 'StudyVersion.versionIdentifier, StudyDefinitionDocument'],
    ['plain_summary', 'ResearchStudy.descriptionSummary', 'NarrativeContent (plain-language synopsis)'],
  ];
  root.innerHTML = `<div class="wrap">
    ${dataNav('api')}
    <header class="page-head"><h1>API and standards</h1>
      <p class="lede">The page a person reads and the data a machine reads are the same record. These are the objects the site renders from. In this demo they are static files; a live registry would serve them over HTTPS with per-study change feeds (see <a href="#trial--DEMO-00412--sponsor">Record history on a trial</a>).</p></header>
    <section class="panel"><h2 class="panel-title">One data model, mapped to the standards that health records and protocols already use</h2>
      <p>Each field has a home in HL7 FHIR (for health records) and in CDISC USDM (for structured protocols). With shared definitions, a health record system can query the registry directly, and a sponsor's protocol can fill the registry record without retyping (see <a href="#register">Register a trial</a>).</p>
      <div class="table-wrap"><table><thead><tr><th scope="col">Demo schema field</th><th scope="col">HL7 FHIR R5</th><th scope="col">CDISC USDM</th></tr></thead>
      <tbody>${map.map(([a, b, c]) => `<tr><td>${code(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table></div>
      <p class="hint">The mapping is illustrative and has not been reviewed by HL7 or CDISC. Condition and drug codes here are demo codes with an illustrative ICD-10 crosswalk; a live registry would use SNOMED CT, MeSH, RxNorm or UNII.</p></section>
    <div class="api-grid">
      <section class="panel"><h2 class="panel-title">GET <code class="code">/v1/trials/${esc(t.id)}</code></h2>
        <p class="hint">Criteria include the computed <code class="code">plain</code> and <code class="code">rule</code> renderings. Other trials: ${['DEMO-00412', 'DEMO-00418', 'DEMO-00450'].map((id) => `<a href="#/api/${id}">${id}</a>`).join(' · ')}</p>
        <pre class="json json-tall" tabindex="0">${esc(JSON.stringify(record, null, 2))}</pre></section>
      <section class="panel"><h2 class="panel-title">GET <code class="code">/v1/conditions</code></h2>
        <p class="hint">${tree.length} nodes. Search expands a code to its ancestors and descendants using <code class="code">parent</code>.</p>
        <pre class="json json-tall" tabindex="0">${esc(JSON.stringify(tree, null, 2))}</pre></section>
    </div></div>`;
}
