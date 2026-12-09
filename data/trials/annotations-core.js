// V2 fields for the original 36 trials, keyed by trial ID. Merged onto the trial objects in data/trials.js.
// ALL DATA IS FICTIONAL. Registration dates follow each trial's status_history (first 'recruiting' entry and
// oldest entry); three trials are deliberately registered late to exercise the compliance views.
import { schedule, registration, protocol, results } from '../build.js';

export const annotations = {
  // ---------------------------------------------------------------- Oncology
  'DEMO-00412': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: [],
    schedule: schedule({ weeks: 104, visits: 35, remote: 0, hours: 3.5, overnights: 0, procedures: { infusion: 35, ct_scan: 12, blood_draw: 35, physical_exam: 35 } }),
    protocol: protocol('3.0', 300, true),
    registration: registration(410, 520),
    linked: { other_ids: ['EUCT-DEMO-2025-500412'], publications: [] },
  },
  'DEMO-00418': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: [],
    schedule: schedule({ weeks: 52, visits: 18, remote: 0, hours: 3, overnights: 0, procedures: { infusion: 18, blood_draw: 18, physical_exam: 18, ct_scan: 7, ecg: 4 } }),
    protocol: protocol('2.1', 280, true),
    registration: registration(300, 390),
  },
  'DEMO-00427': {
    setting: 'locally_advanced', line_of_therapy: 'first_line', biomarkers: ['HPV-POS'],
    schedule: schedule({ weeks: 104, visits: 33, remote: 0, hours: 1.5, overnights: 0, procedures: { radiation_session: 25, infusion: 5, blood_draw: 10, physical_exam: 13, ct_scan: 4, questionnaire: 9 } }),
    protocol: protocol('1.0', 65, true),
    registration: registration(null, 60),
  },
  'DEMO-00433': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: [],
    schedule: schedule({ weeks: 48, visits: 48, remote: 0, hours: 2.5, overnights: 0, procedures: { infusion: 48, skin_exam: 48, blood_draw: 48, ct_scan: 6 } }),
    protocol: protocol('2.0', 200, true),
    registration: registration(240, 300),
  },
  'DEMO-00439': {
    setting: 'locally_advanced', line_of_therapy: 'first_line', biomarkers: [],
    schedule: schedule({ weeks: 104, visits: 48, remote: 0, hours: 2, overnights: 0, procedures: { infusion: 10, radiation_session: 35, blood_draw: 15, endoscopy: 4, questionnaire: 6, ct_scan: 6 } }),
    protocol: protocol('4.0', 450, true),
    registration: registration(900, 1000),
    linked: { other_ids: ['EUCT-DEMO-2023-500439'], publications: ['Larynx preservation trial design (demo journal of head and neck studies), 2024'] },
  },
  'DEMO-00450': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: ['TROP2'],
    schedule: schedule({ weeks: 24, visits: 14, remote: 0, hours: 6, overnights: 0, procedures: { infusion: 8, blood_draw: 14, ecg: 8, ct_scan: 4, eye_exam: 3, physical_exam: 14 } }),
    protocol: protocol('1.2', 120, false),
    registration: registration(180, 260),
  },
  'DEMO-00461': {
    setting: 'recurrent_metastatic', line_of_therapy: 'first_line', biomarkers: ['EGFR-MUT'],
    schedule: schedule({ weeks: 96, visits: 20, remote: 0, hours: 2, overnights: 0, procedures: { blood_draw: 20, physical_exam: 20, ct_scan: 16, ecg: 4 } }),
    protocol: protocol('2.0', 360, true),
    registration: registration(420, 480),
    linked: { other_ids: ['EUCT-DEMO-2025-500461'], publications: [] },
  },
  'DEMO-00466': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: ['KRAS-G12C'],
    schedule: schedule({ weeks: 52, visits: 17, remote: 0, hours: 2, overnights: 0, procedures: { blood_draw: 17, physical_exam: 17, ct_scan: 9 } }),
    protocol: protocol('3.1', 500, true),
    registration: registration(700, 760),
    linked: { other_ids: [], publications: ['Interim activity of a KRAS G12C inhibitor in lung cancer (demo oncology reports), 2026'] },
  },
  'DEMO-00472': {
    setting: 'early_stage', line_of_therapy: 'adjuvant', biomarkers: ['HR-POS', 'HER2-NEG'],
    schedule: schedule({ weeks: 104, visits: 12, remote: 0, hours: 1.5, overnights: 0, procedures: { blood_draw: 12, physical_exam: 12, questionnaire: 5 } }),
    protocol: protocol('2.0', 420, true),
    registration: registration(500, 560),
    linked: { other_ids: ['EUCT-DEMO-2024-500472'], publications: [] },
  },
  'DEMO-00481': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: ['KRAS-G12C'],
    schedule: schedule({ weeks: 48, visits: 24, remote: 0, hours: 3, overnights: 0, procedures: { infusion: 24, blood_draw: 24, skin_exam: 24, ct_scan: 6 } }),
    protocol: protocol('1.1', 300, true),
    registration: registration(330, 380),
  },
  'DEMO-00488': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: ['CD20-POS'],
    schedule: schedule({ weeks: 52, visits: 20, remote: 0, hours: 4, overnights: 2, procedures: { infusion: 20, blood_draw: 24, pet_scan: 4, ecg: 3, physical_exam: 20 } }),
    protocol: protocol('2.2', 220, true),
    registration: registration(250, 310),
  },
  'DEMO-00493': {
    setting: 'newly_diagnosed', line_of_therapy: 'first_line', biomarkers: [],
    schedule: schedule({ weeks: 24, visits: 30, remote: 0, hours: 3, overnights: 0, procedures: { infusion: 20, blood_draw: 30, bone_marrow_biopsy: 3, physical_exam: 12 } }),
    protocol: protocol('1.3', 150, false),
    registration: registration(400, 460),
  },
  // ---------------------------------------------------------------- Heart and metabolism
  'DEMO-00502': {
    setting: 'moderate_severe', line_of_therapy: 'add_on', biomarkers: [],
    schedule: schedule({ weeks: 52, visits: 5, remote: 3, hours: 1, overnights: 0, procedures: { blood_draw: 5, ecg: 2, echo: 2, questionnaire: 4 } }),
    protocol: protocol('1.0', 245, true),
    registration: registration(200, 240),
  },
  'DEMO-00507': {
    setting: 'any', line_of_therapy: 'add_on', biomarkers: [],
    schedule: schedule({ weeks: 78, visits: 5, remote: 0, hours: 1, overnights: 0, procedures: { injection: 4, blood_draw: 5 } }),
    protocol: protocol('2.0', 400, true),
    registration: registration(380, 420),
    linked: { other_ids: ['EUCT-DEMO-2025-500507'], publications: [] },
  },
  'DEMO-00511': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 130, visits: 10, remote: 0, hours: 1, overnights: 0, procedures: { blood_draw: 10, ecg: 4, physical_exam: 10 } }),
    protocol: protocol('3.0', 600, true),
    registration: registration(800, 850),
    linked: { other_ids: ['EUCT-DEMO-2023-500511'], publications: ['Rationale and design of a factor XI inhibitor trial in atrial fibrillation (demo cardiology letters), 2024'] },
  },
  'DEMO-00515': {
    setting: 'any', line_of_therapy: 'add_on', biomarkers: [],
    schedule: schedule({ weeks: 52, visits: 2, remote: 0, hours: 1, overnights: 0, procedures: { home_monitoring: 150, device_fitting: 1, questionnaire: 2, blood_draw: 2 } }),
    protocol: protocol('1.0', 640, true),
    registration: registration(700, 620), // late: registered 80 days after first enrollment
  },
  'DEMO-00521': {
    setting: 'moderate_severe', line_of_therapy: 'second_line_plus', biomarkers: [],
    schedule: schedule({ weeks: 52, visits: 7, remote: 0, hours: 1.5, overnights: 0, procedures: { device_fitting: 1, blood_draw: 7, home_monitoring: 52, questionnaire: 2 } }),
    protocol: protocol('1.1', 230, true),
    registration: registration(210, 250),
  },
  'DEMO-00524': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 78, visits: 20, remote: 0, hours: 1.5, overnights: 0, procedures: { blood_draw: 20, physical_exam: 20, questionnaire: 4 } }),
    protocol: protocol('1.0', 45, true),
    registration: registration(null, 40),
  },
  'DEMO-00528': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 26, visits: 6, remote: 4, hours: 2, overnights: 0, procedures: { device_fitting: 2, blood_draw: 4, home_monitoring: 2, questionnaire: 3 } }),
    protocol: protocol('2.0', 1000, true),
    registration: registration(1100, 1100),
    results: results(null),
    linked: { other_ids: ['DEMO-REG-T1D-0528'], publications: [] },
  },
  'DEMO-00533': {
    setting: 'moderate_severe', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 52, visits: 5, remote: 0, hours: 2, overnights: 0, procedures: { biopsy: 2, blood_draw: 5, mri: 2, physical_exam: 5 } }),
    protocol: protocol('1.0', 310, true),
    registration: registration(290, 330),
  },
  // ---------------------------------------------------------------- Brain, rare disease, mental health
  'DEMO-00541': {
    setting: 'mild', line_of_therapy: null, biomarkers: ['AMYLOID-POS'],
    schedule: schedule({ weeks: 78, visits: 20, remote: 0, hours: 4, overnights: 0, procedures: { infusion: 18, mri: 6, cognitive_test: 7, pet_scan: 2, blood_draw: 8 } }),
    protocol: protocol('2.0', 300, true),
    registration: registration(330, 380),
    linked: { other_ids: ['EUCT-DEMO-2025-500541'], publications: [] },
  },
  'DEMO-00546': {
    setting: 'newly_diagnosed', line_of_therapy: 'first_line', biomarkers: [],
    schedule: schedule({ weeks: 78, visits: 7, remote: 0, hours: 2.5, overnights: 0, procedures: { physical_exam: 7, walk_test: 7, pet_scan: 2, blood_draw: 7, questionnaire: 7 } }),
    protocol: protocol('1.0', 280, true),
    registration: registration(260, 300),
  },
  'DEMO-00549': {
    setting: 'moderate_severe', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 16, visits: 4, remote: 4, hours: 1, overnights: 0, procedures: { device_fitting: 1, home_monitoring: 112, questionnaire: 4 } }),
    protocol: protocol('1.0', 880, true),
    registration: registration(900, 840), // late: registered 60 days after first enrollment
    results: results(120),
    linked: { other_ids: [], publications: ['Remote neuromodulation for chronic migraine: a sham-controlled demo trial (demo headache journal), 2026'] },
  },
  'DEMO-00553': {
    setting: 'early_stage', line_of_therapy: null, biomarkers: ['GENE-CONFIRMED'],
    schedule: schedule({ weeks: 104, visits: 20, remote: 0, hours: 3, overnights: 0, procedures: { infusion: 1, blood_draw: 20, walk_test: 8, echo: 2, mri: 2 } }),
    protocol: protocol('2.0', 170, true),
    registration: registration(150, 210),
  },
  'DEMO-00557': {
    setting: 'any', line_of_therapy: null, biomarkers: ['GENE-CONFIRMED'],
    schedule: schedule({ weeks: 26, visits: 7, remote: 0, hours: 2, overnights: 0, procedures: { blood_draw: 7, physical_exam: 7, questionnaire: 4 } }),
    protocol: protocol('1.0', 35, true),
    registration: registration(null, 30),
  },
  'DEMO-00560': {
    setting: 'recurrent_metastatic', line_of_therapy: 'second_line_plus', biomarkers: [],
    schedule: schedule({ weeks: 24, visits: 10, remote: 0, hours: 5, overnights: 0, procedures: { infusion: 8, blood_draw: 10, ct_scan: 4, bone_marrow_biopsy: 2, physical_exam: 10 } }),
    protocol: protocol('3.0', 400, true),
    registration: registration(600, 650),
  },
  'DEMO-00564': {
    setting: 'treatment_resistant', line_of_therapy: 'add_on', biomarkers: [],
    schedule: schedule({ weeks: 12, visits: 8, remote: 0, hours: 2, overnights: 0, procedures: { questionnaire: 8, physical_exam: 8, blood_draw: 4, ecg: 2 } }),
    protocol: protocol('1.0', 240, true),
    registration: registration(220, 260),
  },
  'DEMO-00568': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 24, visits: 2, remote: 6, hours: 1, overnights: 0, procedures: { therapy_session: 5, questionnaire: 4 } }),
    protocol: protocol('1.0', 1150, true),
    registration: registration(1200, 1200),
    results: results(200),
    linked: { other_ids: [], publications: ['App-delivered written exposure therapy for veterans with PTSD (demo trauma studies), 2025'] },
  },
  'DEMO-00571': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 22, visits: 1, remote: 10, hours: 1, overnights: 0, procedures: { therapy_session: 10, questionnaire: 4 } }),
    protocol: protocol('1.0', 420, true),
    registration: registration(400, 310), // late: registered 90 days after first enrollment
  },
  // ---------------------------------------------------------------- Infection, lungs, skin, kidney, healthy volunteers
  'DEMO-00575': {
    setting: 'prevention', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 100, visits: 3, remote: 8, hours: 1, overnights: 0, procedures: { injection: 1, swab: 2, blood_draw: 2 } }),
    protocol: protocol('1.0', 110, true),
    registration: registration(70, 120),
  },
  'DEMO-00579': {
    setting: 'any', line_of_therapy: 'first_line', biomarkers: [],
    schedule: schedule({ weeks: 52, visits: 7, remote: 0, hours: 1, overnights: 0, procedures: { injection: 2, blood_draw: 7, physical_exam: 3 } }),
    protocol: protocol('1.0', 160, true),
    registration: registration(140, 180),
  },
  'DEMO-00583': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 24, visits: 5, remote: 2, hours: 1, overnights: 0, procedures: { blood_draw: 3, questionnaire: 5 } }),
    protocol: protocol('2.0', 480, true),
    registration: registration(500, 560),
    results: results(null),
    linked: { other_ids: ['EUCT-DEMO-2024-500583'], publications: [] },
  },
  'DEMO-00586': {
    setting: 'moderate_severe', line_of_therapy: 'add_on', biomarkers: [],
    what_to_expect: 'People in this study get a shot every four weeks. They do a breathing test every six months.',
    schedule: schedule({ weeks: 156, visits: 39, remote: 0, hours: 1, overnights: 0, procedures: { injection: 39, spirometry: 6, questionnaire: 6 } }),
    protocol: protocol('1.0', 880, true),
    registration: registration(900, 900),
  },
  'DEMO-00590': {
    setting: 'moderate_severe', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 20, visits: 6, remote: 0, hours: 1, overnights: 0, procedures: { injection: 4, skin_exam: 6, blood_draw: 4 } }),
    protocol: protocol('0.9', 480, false),
    registration: registration(null, 470),
  },
  'DEMO-00594': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 156, visits: 10, remote: 0, hours: 1.5, overnights: 0, procedures: { blood_draw: 10, urine_test: 10, physical_exam: 10 } }),
    protocol: protocol('1.0', 25, true),
    registration: registration(null, 20),
  },
  'DEMO-00598': {
    setting: 'any', line_of_therapy: null, biomarkers: [],
    schedule: schedule({ weeks: 6, visits: 3, remote: 1, hours: 4, overnights: 8, procedures: { blood_draw: 30, ecg: 6, physical_exam: 3, urine_test: 3 } }),
    protocol: protocol('1.0', 50, true),
    registration: registration(25, 45),
  },
};
