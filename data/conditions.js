// OpenRegistry condition taxonomy (demo). Codes are fictional OpenRegistry codes;
// labels are real condition names. Each node: code, label, synonyms[], parent.
// V2 adds an illustrative ICD-10 crosswalk (ICD10 below) for nodes with a clear ICD-10 category.
// A real deployment would also map each node to SNOMED CT and MeSH.
export const conditions = [
  // ---------- Oncology ----------
  { code: 'NEO', label: 'Cancer (neoplasms)', synonyms: ['cancer', 'tumor', 'tumour', 'malignancy', 'oncology'], parent: null },
  { code: 'SOLID', label: 'Solid tumors', synonyms: ['solid tumor', 'solid tumours', 'advanced solid tumors', 'basket'], parent: 'NEO' },
  { code: 'HN', label: 'Head and neck cancer', synonyms: ['head & neck cancer', 'H&N cancer', 'throat cancer'], parent: 'SOLID' },
  { code: 'HNSCC', label: 'Head and neck squamous cell carcinoma', synonyms: ['HNSCC', 'SCCHN', 'squamous cell carcinoma of the head and neck', 'head and neck SCC'], parent: 'HN' },
  { code: 'ORAL-SCC', label: 'Oral cavity squamous cell carcinoma', synonyms: ['oral cancer', 'mouth cancer', 'oral cavity cancer', 'OSCC', 'cancer of the mouth'], parent: 'HNSCC' },
  { code: 'TONGUE-CA', label: 'Tongue cancer', synonyms: ['cancer of the tongue', 'oral tongue squamous cell carcinoma', 'OTSCC', 'tongue carcinoma'], parent: 'ORAL-SCC' },
  { code: 'OROPH-SCC', label: 'Oropharyngeal squamous cell carcinoma', synonyms: ['oropharyngeal cancer', 'tonsil cancer', 'HPV-positive throat cancer', 'base of tongue cancer'], parent: 'HNSCC' },
  { code: 'LARYNX-CA', label: 'Laryngeal cancer', synonyms: ['larynx cancer', 'voice box cancer', 'cancer of the larynx'], parent: 'HNSCC' },
  { code: 'NPC', label: 'Nasopharyngeal carcinoma', synonyms: ['NPC', 'nasopharynx cancer'], parent: 'HN' },
  { code: 'LUNG', label: 'Lung cancer', synonyms: ['lung carcinoma', 'cancer of the lung'], parent: 'SOLID' },
  { code: 'NSCLC', label: 'Non-small cell lung cancer', synonyms: ['NSCLC', 'non small cell lung carcinoma'], parent: 'LUNG' },
  { code: 'NSCLC-EGFR', label: 'EGFR-mutant non-small cell lung cancer', synonyms: ['EGFR NSCLC', 'EGFR-positive lung cancer', 'EGFR mutation lung cancer'], parent: 'NSCLC' },
  { code: 'SCLC', label: 'Small cell lung cancer', synonyms: ['SCLC', 'oat cell carcinoma'], parent: 'LUNG' },
  { code: 'BREAST', label: 'Breast cancer', synonyms: ['breast carcinoma', 'cancer of the breast'], parent: 'SOLID' },
  { code: 'BREAST-HR', label: 'Hormone receptor-positive breast cancer', synonyms: ['HR+ breast cancer', 'ER-positive breast cancer', 'HR+/HER2- breast cancer'], parent: 'BREAST' },
  { code: 'TNBC', label: 'Triple-negative breast cancer', synonyms: ['TNBC', 'triple negative breast cancer'], parent: 'BREAST' },
  { code: 'CRC', label: 'Colorectal cancer', synonyms: ['colon cancer', 'rectal cancer', 'bowel cancer', 'CRC'], parent: 'SOLID' },
  { code: 'MCRC', label: 'Metastatic colorectal cancer', synonyms: ['mCRC', 'stage IV colon cancer', 'advanced colorectal cancer'], parent: 'CRC' },
  { code: 'HEME', label: 'Blood cancers (hematologic malignancies)', synonyms: ['blood cancer', 'hematologic cancer', 'liquid tumors'], parent: 'NEO' },
  { code: 'AML', label: 'Acute myeloid leukemia', synonyms: ['AML', 'acute myelogenous leukemia'], parent: 'HEME' },
  { code: 'DLBCL', label: 'Diffuse large B-cell lymphoma', synonyms: ['DLBCL', 'large B cell lymphoma'], parent: 'HEME' },

  // ---------- Cardiology ----------
  { code: 'CVD', label: 'Heart and blood vessel disease', synonyms: ['cardiovascular disease', 'heart disease', 'cardiology'], parent: null },
  { code: 'HF', label: 'Heart failure', synonyms: ['congestive heart failure', 'CHF', 'weak heart'], parent: 'CVD' },
  { code: 'HFREF', label: 'Heart failure with reduced ejection fraction', synonyms: ['HFrEF', 'systolic heart failure'], parent: 'HF' },
  { code: 'AFIB', label: 'Atrial fibrillation', synonyms: ['AFib', 'AF', 'irregular heartbeat'], parent: 'CVD' },
  { code: 'CAD', label: 'Coronary artery disease', synonyms: ['CAD', 'coronary heart disease', 'blocked arteries'], parent: 'CVD' },
  { code: 'HTN', label: 'Hypertension', synonyms: ['high blood pressure', 'HTN'], parent: 'CVD' },
  { code: 'HYPERCHOL', label: 'High cholesterol (hypercholesterolemia)', synonyms: ['high cholesterol', 'hyperlipidemia', 'high LDL'], parent: 'CVD' },

  // ---------- Metabolic ----------
  { code: 'METAB', label: 'Diabetes, obesity and metabolism', synonyms: ['metabolic disease', 'endocrine'], parent: null },
  { code: 'DM', label: 'Diabetes', synonyms: ['diabetes mellitus', 'sugar diabetes'], parent: 'METAB' },
  { code: 'T2D', label: 'Type 2 diabetes', synonyms: ['T2D', 'T2DM', 'type II diabetes', 'adult-onset diabetes'], parent: 'DM' },
  { code: 'T1D', label: 'Type 1 diabetes', synonyms: ['T1D', 'type I diabetes', 'juvenile diabetes'], parent: 'DM' },
  { code: 'OBESITY', label: 'Obesity', synonyms: ['overweight', 'high BMI', 'weight loss'], parent: 'METAB' },
  { code: 'NASH', label: 'Metabolic fatty liver disease (MASH)', synonyms: ['NASH', 'MASH', 'fatty liver', 'NAFLD'], parent: 'METAB' },

  // ---------- Neurology ----------
  { code: 'NEURO', label: 'Brain and nerve disorders', synonyms: ['neurology', 'neurological disorder'], parent: null },
  { code: 'NEURODEG', label: 'Neurodegenerative disease', synonyms: ['dementia and movement disorders'], parent: 'NEURO' },
  { code: 'ALZ', label: "Alzheimer's disease", synonyms: ['Alzheimers', 'Alzheimer disease', 'AD', 'memory loss', 'dementia'], parent: 'NEURODEG' },
  { code: 'PD', label: "Parkinson's disease", synonyms: ['Parkinsons', 'PD', 'tremor'], parent: 'NEURODEG' },
  { code: 'MIGRAINE', label: 'Migraine', synonyms: ['migraine headache', 'chronic migraine'], parent: 'NEURO' },
  { code: 'EPILEPSY', label: 'Epilepsy', synonyms: ['seizure disorder', 'seizures'], parent: 'NEURO' },

  // ---------- Mental health ----------
  { code: 'MH', label: 'Mental health conditions', synonyms: ['psychiatry', 'mental illness', 'behavioral health'], parent: null },
  { code: 'MDD', label: 'Major depressive disorder', synonyms: ['depression', 'MDD', 'clinical depression'], parent: 'MH' },
  { code: 'TRD', label: 'Treatment-resistant depression', synonyms: ['TRD', 'refractory depression'], parent: 'MDD' },
  { code: 'PTSD', label: 'Post-traumatic stress disorder', synonyms: ['PTSD', 'trauma'], parent: 'MH' },
  { code: 'GAD', label: 'Generalized anxiety disorder', synonyms: ['GAD', 'anxiety', 'chronic worry'], parent: 'MH' },

  // ---------- Infectious disease ----------
  { code: 'ID', label: 'Infections', synonyms: ['infectious disease', 'infection'], parent: null },
  { code: 'RSV', label: 'Respiratory syncytial virus infection', synonyms: ['RSV'], parent: 'ID' },
  { code: 'HIV', label: 'HIV infection', synonyms: ['HIV', 'human immunodeficiency virus', 'HIV-1'], parent: 'ID' },
  { code: 'CDIFF', label: 'Clostridioides difficile infection', synonyms: ['C. diff', 'C diff', 'CDI', 'C. difficile colitis'], parent: 'ID' },
  { code: 'FLU', label: 'Influenza', synonyms: ['flu', 'seasonal flu'], parent: 'ID' },

  // ---------- Rare / pediatric ----------
  { code: 'RARE-PED', label: 'Rare childhood diseases', synonyms: ['rare pediatric disease', 'orphan disease in children'], parent: null },
  { code: 'DMD', label: 'Duchenne muscular dystrophy', synonyms: ['DMD', 'Duchenne'], parent: 'RARE-PED' },
  { code: 'SMA', label: 'Spinal muscular atrophy', synonyms: ['SMA'], parent: 'RARE-PED' },
  { code: 'CF', label: 'Cystic fibrosis', synonyms: ['CF'], parent: 'RARE-PED' },
  { code: 'NEUROBLASTOMA', label: 'Neuroblastoma', synonyms: ['pediatric neuroblastoma'], parent: 'RARE-PED' },

  // ---------- Other ----------
  { code: 'RESP', label: 'Lung and breathing conditions', synonyms: ['respiratory disease', 'pulmonary'], parent: null },
  { code: 'ASTHMA', label: 'Asthma', synonyms: ['severe asthma', 'reactive airway disease'], parent: 'RESP' },
  { code: 'COPD', label: 'Chronic obstructive pulmonary disease', synonyms: ['COPD', 'emphysema', 'chronic bronchitis'], parent: 'RESP' },
  { code: 'AUTOIMM', label: 'Autoimmune and inflammatory conditions', synonyms: ['autoimmune disease', 'immunology'], parent: null },
  { code: 'RA', label: 'Rheumatoid arthritis', synonyms: ['RA', 'inflammatory arthritis'], parent: 'AUTOIMM' },
  { code: 'PSO', label: 'Plaque psoriasis', synonyms: ['psoriasis', 'PsO'], parent: 'AUTOIMM' },
  { code: 'CKD', label: 'Chronic kidney disease', synonyms: ['CKD', 'kidney disease', 'renal insufficiency'], parent: 'KIDNEY' },
  { code: 'HEALTHY', label: 'Healthy volunteers', synonyms: ['healthy participants', 'no condition', 'normal volunteers'], parent: null },
  // ---------- V2 additions ----------
  { code: 'PROSTATE', label: 'Prostate cancer', synonyms: ['prostate carcinoma', 'cancer of the prostate'], parent: 'SOLID' },
  { code: 'MCRPC', label: 'Metastatic castration-resistant prostate cancer', synonyms: ['mCRPC', 'CRPC', 'hormone-refractory prostate cancer'], parent: 'PROSTATE' },
  { code: 'OVARIAN', label: 'Ovarian cancer', synonyms: ['ovarian carcinoma', 'cancer of the ovary', 'fallopian tube cancer'], parent: 'SOLID' },
  { code: 'PANCREATIC', label: 'Pancreatic cancer', synonyms: ['pancreatic adenocarcinoma', 'PDAC', 'cancer of the pancreas'], parent: 'SOLID' },
  { code: 'MELANOMA', label: 'Melanoma', synonyms: ['skin melanoma', 'malignant melanoma', 'cutaneous melanoma'], parent: 'SOLID' },
  { code: 'GBM', label: 'Glioblastoma', synonyms: ['GBM', 'glioblastoma multiforme', 'grade 4 glioma', 'brain cancer'], parent: 'SOLID' },
  { code: 'BLADDER', label: 'Bladder cancer', synonyms: ['urothelial carcinoma', 'urothelial cancer', 'transitional cell carcinoma'], parent: 'SOLID' },
  { code: 'MM', label: 'Multiple myeloma', synonyms: ['myeloma', 'MM', 'plasma cell myeloma'], parent: 'HEME' },
  { code: 'CLL', label: 'Chronic lymphocytic leukemia', synonyms: ['CLL', 'small lymphocytic lymphoma', 'SLL'], parent: 'HEME' },
  { code: 'HFPEF', label: 'Heart failure with preserved ejection fraction', synonyms: ['HFpEF', 'diastolic heart failure'], parent: 'HF' },
  { code: 'PAD', label: 'Peripheral artery disease', synonyms: ['PAD', 'peripheral vascular disease', 'poor leg circulation', 'claudication'], parent: 'CVD' },
  { code: 'STROKE', label: 'Ischemic stroke', synonyms: ['stroke', 'cerebral infarction', 'brain attack'], parent: 'NEURO' },
  { code: 'MS', label: 'Multiple sclerosis', synonyms: ['MS', 'relapsing multiple sclerosis', 'RRMS'], parent: 'NEURO' },
  { code: 'ALS', label: 'Amyotrophic lateral sclerosis', synonyms: ['ALS', "Lou Gehrig's disease", 'motor neuron disease'], parent: 'NEURODEG' },
  { code: 'BIPOLAR', label: 'Bipolar disorder', synonyms: ['bipolar depression', 'manic depression', 'bipolar I'], parent: 'MH' },
  { code: 'SCZ', label: 'Schizophrenia', synonyms: ['schizoaffective disorder', 'psychosis'], parent: 'MH' },
  { code: 'OUD', label: 'Opioid use disorder', synonyms: ['OUD', 'opioid addiction', 'opioid dependence'], parent: 'MH' },
  { code: 'INSOMNIA', label: 'Insomnia disorder', synonyms: ['insomnia', 'chronic insomnia', 'trouble sleeping'], parent: 'MH' },
  { code: 'COVID', label: 'COVID-19', synonyms: ['coronavirus', 'SARS-CoV-2 infection', 'long COVID'], parent: 'ID' },
  { code: 'HBV', label: 'Chronic hepatitis B', synonyms: ['hepatitis B', 'HBV', 'hep B'], parent: 'ID' },
  { code: 'TB', label: 'Tuberculosis', synonyms: ['TB', 'pulmonary tuberculosis', 'drug-resistant TB'], parent: 'ID' },
  { code: 'LYME', label: 'Lyme disease', synonyms: ['Lyme borreliosis', 'tick-borne disease'], parent: 'ID' },
  { code: 'SCD', label: 'Sickle cell disease', synonyms: ['SCD', 'sickle cell anemia'], parent: 'RARE-PED' },
  { code: 'HEMOPHILIA-A', label: 'Hemophilia A', synonyms: ['haemophilia A', 'factor VIII deficiency'], parent: 'RARE-PED' },
  { code: 'PKU', label: 'Phenylketonuria', synonyms: ['PKU', 'phenylalanine hydroxylase deficiency'], parent: 'RARE-PED' },
  { code: 'IPF', label: 'Idiopathic pulmonary fibrosis', synonyms: ['IPF', 'pulmonary fibrosis', 'lung scarring'], parent: 'RESP' },
  { code: 'IBD', label: 'Inflammatory bowel disease', synonyms: ['IBD'], parent: 'AUTOIMM' },
  { code: 'CROHN', label: "Crohn's disease", synonyms: ['Crohns', 'Crohn disease', 'regional enteritis'], parent: 'IBD' },
  { code: 'UC', label: 'Ulcerative colitis', synonyms: ['UC', 'colitis'], parent: 'IBD' },
  { code: 'LUPUS', label: 'Systemic lupus erythematosus', synonyms: ['lupus', 'SLE'], parent: 'AUTOIMM' },
  { code: 'ATOPIC-DERM', label: 'Atopic dermatitis', synonyms: ['eczema', 'atopic eczema', 'AD (skin)'], parent: 'AUTOIMM' },
  { code: 'MSK', label: 'Bone, joint and muscle conditions', synonyms: ['musculoskeletal', 'orthopedic conditions'], parent: null },
  { code: 'OA', label: 'Osteoarthritis', synonyms: ['OA', 'knee osteoarthritis', 'degenerative joint disease', 'wear-and-tear arthritis'], parent: 'MSK' },
  { code: 'OSTEOPOROSIS', label: 'Osteoporosis', synonyms: ['low bone density', 'brittle bones'], parent: 'MSK' },
  { code: 'KIDNEY', label: 'Kidney conditions', synonyms: ['renal disease', 'nephrology'], parent: null },
];

export const conditionByCode = Object.fromEntries(conditions.map((c) => [c.code, c]));

// Illustrative ICD-10 crosswalk. Only nodes with a clear ICD-10 category are listed.
export const ICD10 = {
  'TONGUE-CA': 'C01–C02', 'ORAL-SCC': 'C00–C06', HN: 'C00–C14, C30–C32', 'OROPH-SCC': 'C10', 'LARYNX-CA': 'C32', NPC: 'C11',
  LUNG: 'C34', BREAST: 'C50', CRC: 'C18–C20', PROSTATE: 'C61', OVARIAN: 'C56', PANCREATIC: 'C25', MELANOMA: 'C43', GBM: 'C71', BLADDER: 'C67',
  AML: 'C92.0', DLBCL: 'C83.3', MM: 'C90.0', CLL: 'C91.1',
  HF: 'I50', AFIB: 'I48', CAD: 'I25', HTN: 'I10', HYPERCHOL: 'E78.0', PAD: 'I73.9',
  T2D: 'E11', T1D: 'E10', OBESITY: 'E66', NASH: 'K75.81',
  ALZ: 'G30', PD: 'G20', MIGRAINE: 'G43', EPILEPSY: 'G40', STROKE: 'I63', MS: 'G35', ALS: 'G12.21',
  MDD: 'F32–F33', PTSD: 'F43.1', GAD: 'F41.1', BIPOLAR: 'F31', SCZ: 'F20', OUD: 'F11',
  HIV: 'B20', CDIFF: 'A04.7', FLU: 'J09–J11', COVID: 'U07.1', HBV: 'B18.1', TB: 'A15', LYME: 'A69.2',
  DMD: 'G71.01', SMA: 'G12.0–G12.1', CF: 'E84', SCD: 'D57', 'HEMOPHILIA-A': 'D66', PKU: 'E70.0',
  ASTHMA: 'J45', COPD: 'J44', IPF: 'J84.112', RA: 'M05–M06', PSO: 'L40.0', CROHN: 'K50', UC: 'K51', LUPUS: 'M32', 'ATOPIC-DERM': 'L20',
  OA: 'M15–M19', OSTEOPOROSIS: 'M81', CKD: 'N18',
};
