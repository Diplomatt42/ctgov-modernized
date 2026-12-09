// Small controlled lists used by V2 records (recommendations 2.3, 3.3 and the Tier 5 core outcome set).
export const STUDY_TYPES = { interventional: 'Interventional', observational: 'Observational', expanded_access: 'Expanded access' };

// Disease stage or setting (coded with the condition).
export const SETTINGS = {
  early_stage: 'Early stage', locally_advanced: 'Locally advanced', recurrent_metastatic: 'Recurrent or metastatic',
  newly_diagnosed: 'Newly diagnosed', mild: 'Mild', moderate_severe: 'Moderate to severe', treatment_resistant: 'Treatment-resistant',
  prevention: 'Prevention (people without the condition)', any: 'Any stage',
};

// Line of therapy.
export const LINES = {
  first_line: 'First line (no prior treatment)', second_line_plus: 'Second line or later', adjuvant: 'After surgery (adjuvant)',
  neoadjuvant: 'Before surgery (neoadjuvant)', maintenance: 'Maintenance', add_on: 'Add-on to current treatment', any: 'Any line',
};

// Biomarkers a trial requires. Each maps to an eligibility concept where one exists.
export const BIOMARKERS = {
  'EGFR-MUT': { label: 'EGFR mutation', concept: 'egfr_mutation' },
  'ALK-POS': { label: 'ALK rearrangement', concept: 'alk_rearrangement' },
  'KRAS-G12C': { label: 'KRAS G12C mutation', concept: 'kras_g12c' },
  'KRAS-G12D': { label: 'KRAS G12D mutation', concept: null },
  'PDL1-POS': { label: 'PD-L1 positive', concept: 'pdl1_positive' },
  'HPV-POS': { label: 'HPV-positive (p16+)', concept: 'hpv_positive' },
  'HER2-POS': { label: 'HER2-positive', concept: 'her2_positive' },
  'HER2-NEG': { label: 'HER2-negative', concept: null },
  'HR-POS': { label: 'Hormone receptor-positive', concept: 'hr_positive' },
  'BRCA-MUT': { label: 'BRCA1/2 mutation', concept: 'brca_mutation' },
  'MSI-H': { label: 'MSI-high / mismatch repair deficient', concept: 'msi_high' },
  'TROP2': { label: 'TROP2-expressing', concept: null },
  'FLT3-MUT': { label: 'FLT3 mutation', concept: null },
  'CD19-POS': { label: 'CD19-positive', concept: null },
  'CD20-POS': { label: 'CD20-positive', concept: null },
  'BCMA': { label: 'BCMA-expressing', concept: null },
  'AMYLOID-POS': { label: 'Amyloid-positive (PET or CSF)', concept: null },
  'SOD1-MUT': { label: 'SOD1 mutation', concept: 'genetic_confirmed' },
  'LPA-HIGH': { label: 'Elevated lipoprotein(a)', concept: null },
  'EOS-HIGH': { label: 'High blood eosinophils', concept: 'eos_count' },
  'GENE-CONFIRMED': { label: 'Genetically confirmed diagnosis', concept: 'genetic_confirmed' },
};

// Procedures a participant may have (structured schedule of visits and procedures).
export const PROCEDURES = {
  blood_draw: 'Blood draw', infusion: 'Infusion through a vein', injection: 'Injection (shot)', ct_scan: 'CT scan', mri: 'MRI scan',
  pet_scan: 'PET scan', xray: 'X-ray', dexa: 'Bone density scan', biopsy: 'Tumor or tissue biopsy', bone_marrow_biopsy: 'Bone marrow biopsy',
  lumbar_puncture: 'Lumbar puncture (spinal tap)', ecg: 'ECG (heart tracing)', echo: 'Echocardiogram (heart ultrasound)',
  spirometry: 'Breathing test', endoscopy: 'Endoscopy or colonoscopy', eye_exam: 'Eye exam', skin_exam: 'Skin exam', physical_exam: 'Physical exam',
  cognitive_test: 'Memory and thinking tests', questionnaire: 'Questionnaire', walk_test: 'Walking or movement test', urine_test: 'Urine test',
  swab: 'Nose or throat swab', apheresis: 'Blood cell collection (apheresis)', surgery: 'Surgery', radiation_session: 'Radiation session',
  therapy_session: 'Therapy or counseling session', device_fitting: 'Device fitting or training', home_monitoring: 'Home monitoring (device or app)',
};

// Core outcome set. Outcome measures are coded by matching against these (first match wins).
export const OUTCOMES = [
  { code: 'OS', label: 'Overall survival', match: /overall survival|\bdeath from any cause/i },
  { code: 'PFS', label: 'Progression-free survival', match: /progression-free|event-free|disease-free|relapse-free|laryngectomy-free/i },
  { code: 'ORR', label: 'Tumor response rate', match: /response rate|objective response|complete response|complete remission|overall response|disease control/i },
  { code: 'DOR', label: 'Duration of response', match: /duration of response/i },
  { code: 'SAFETY', label: 'Safety and side effects', match: /adverse event|toxicit|safety|tolerab|reactogenicity|bleeding|hypoglyc|incidence of|injection site|cytokine release|ARIA/i },
  { code: 'PK', label: 'Drug levels in the body', match: /pharmacokinetic|\bAUC\b|Cmax/i },
  { code: 'QOL', label: 'Quality of life and daily function', match: /quality of life|questionnaire|inventory|index-10|KCCQ|ACQ|patient-reported|function|disability|fatigue/i },
  { code: 'HBA1C', label: 'Blood sugar control (HbA1c)', match: /hba1c|time in range|time below|glucose/i },
  { code: 'WEIGHT', label: 'Body weight', match: /body weight|weight loss|\bBMI\b/i },
  { code: 'LIPIDS', label: 'Cholesterol and blood fats', match: /LDL|lipoprotein|cholesterol|triglycerid/i },
  { code: 'BP', label: 'Blood pressure', match: /blood pressure|\bBP\b/i },
  { code: 'MACE', label: 'Heart attack, stroke or cardiovascular death', match: /cardiovascular death|major adverse cardiovascular|\bMACE\b|stroke or systemic embolism|heart failure (readmission|hospitali)/i },
  { code: 'KIDNEY', label: 'Kidney function', match: /eGFR|kidney failure|albumin|dialysis|renal/i },
  { code: 'LIVER', label: 'Liver fat and scarring', match: /MASH|fibrosis|liver fat|HBsAg|surface antigen/i },
  { code: 'COGNITION', label: 'Memory and thinking', match: /CDR|cognit|memory|ADAS|MMSE|MoCA|amyloid|tau PET/i },
  { code: 'MOTOR', label: 'Movement and muscle function', match: /UPDRS|ambulat|motor|walk|muscle|ALSFRS|EDSS|dystrophin|rise from floor/i },
  { code: 'MOOD', label: 'Mood and mental health symptoms', match: /MADRS|PHQ|GAD-7|CAPS|PCL|HAM-|PANSS|depress|anxiety|craving|opioid-negative|abstinen|sleep|insomnia/i },
  { code: 'INFECTION', label: 'Infection or viral control', match: /RNA|viral load|confirmed .* (disease|infection)|recurrence|culture conversion|RT-PCR|seroconver|antibody titer|infection/i },
  { code: 'LUNG', label: 'Breathing and lung function', match: /FEV1|FVC|exacerbation|sweat chloride|oxygen/i },
  { code: 'SKIN_JOINT', label: 'Skin or joint disease activity', match: /PASI|sPGA|EASI|ACR ?20|DAS28|SLEDAI|SRI-4|joint|cartilage|WOMAC|bone mineral|fracture/i },
  { code: 'GI', label: 'Bowel disease activity', match: /Mayo score|CDAI|endoscopic|clinical remission/i },
  { code: 'NEURO_EVENTS', label: 'Seizures, headaches or relapses', match: /seizure|migraine|headache|relapse rate|Rankin/i },
  { code: 'BLEED_SCD', label: 'Bleeds or pain crises', match: /bleed|vaso-occlusive|pain cris|hemoglobin|phenylalanine/i },
  { code: 'DOSE', label: 'Safe dose', match: /dose-limiting|maximum tolerated|recommended phase 2 dose/i },
  { code: 'USE', label: 'Completion and use of the program', match: /completion|adherence|uptake|engagement|proportion with|time to/i },
];
