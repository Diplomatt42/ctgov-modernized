// Shared criterion snippets and role labels for the trial data files. Each call mints fresh criterion IDs.
import { daysAgo, site, at, must, mustNot, history, schedule, registration, protocol, results } from '../build.js';
export { daysAgo, site, at, must, mustNot, history, schedule, registration, protocol, results };

// ---------- shared criterion snippets (each call mints fresh criterion IDs) ----------
export const adult = () => must('age', '>=', 18, { technical: 'Age ≥ 18 years at the time of signing informed consent' });
export const consent = () => must('informed_consent', 'present', null, { technical: 'Able to understand and willing to sign a written informed consent document' });
export const notPregnant = () => mustNot('pregnant_lactating', 'present', null, { applies_to: 'female', technical: 'Pregnant or breastfeeding women are excluded; negative serum pregnancy test within 72 hours of first dose for women of childbearing potential' });
export const ecog01 = () => must('ecog', 'between', 0, { value2: 1, technical: 'ECOG performance status 0–1' });
export const crULN = (v = 1.5) => must('creatinine', '<=', v, { unit: 'x ULN', technical: `Serum creatinine ≤ ${v} × ULN` });
export const biliULN = (v = 1.5) => must('bilirubin', '<=', v, { unit: 'x ULN', technical: `Total bilirubin ≤ ${v} × ULN (≤ 3 × ULN if Gilbert syndrome)` });
export const anc = (v = 1.5) => must('anc', '>=', v, { unit: 'x10^9/L', technical: `Absolute neutrophil count ≥ ${v} × 10⁹/L without growth factor support within 7 days` });
export const plt = (v = 100) => must('platelets', '>=', v, { unit: 'x10^9/L', technical: `Platelet count ≥ ${v} × 10⁹/L without transfusion within 7 days` });
export const hgb = (v = 9) => must('hemoglobin', '>=', v, { unit: 'g/dL', technical: `Hemoglobin ≥ ${v} g/dL` });
export const washout = (d = 14) => mustNot('last_systemic_therapy', 'present', null, { temporal: { within: d, unit: 'days' }, technical: `No systemic anticancer therapy (chemotherapy, targeted therapy or immunotherapy) within ${d} days prior to first dose of study treatment` });
export const noInvestigational = (d = 30) => mustNot('investigational_drug', 'present', null, { temporal: { within: d, unit: 'days' }, technical: `Receipt of any investigational agent within ${d} days prior to randomization` });
export const measurable = () => must('measurable_disease', 'present', null, { technical: 'At least one measurable lesion per RECIST v1.1 by investigator assessment' });
export const noBrainMets = () => mustNot('active_brain_mets', 'present', null, { technical: 'Known active CNS metastases and/or carcinomatous meningitis; treated, stable brain metastases (≥ 4 weeks) permitted' });
export const noAutoimmune = () => mustNot('autoimmune_active', 'present', null, { technical: 'Active autoimmune disease that has required systemic treatment in the past 2 years' });
export const contraception = () => must('contraception', 'present', null, { technical: 'Participants of reproductive potential must agree to use highly effective contraception during treatment and for 120 days after the last dose' });
export const visits = () => must('able_to_attend', 'present', null, { technical: 'Willing and able to comply with scheduled visits, treatment plan, laboratory tests and other study procedures' });
export const priorLines = (v, note) => must('prior_lines', '<=', v, { technical: `No more than ${v} prior lines of systemic therapy for recurrent/metastatic disease`, note });
export const RECHALLENGE = 'Re-challenge with the same regimen counts as the same line. Adjuvant or neoadjuvant therapy counts as a line only if progression occurred within 6 months of completion.';

// Contacts are fictional people.
export const RN = 'Research nurse coordinator';
export const CRC = 'Clinical research coordinator';
export const PI = 'Principal investigator';

