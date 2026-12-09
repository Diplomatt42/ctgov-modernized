// Generates data/sites.js and data/investigators.js: one persistent ID per research site and per investigator
// (recommendation 1.6). All names are invented. Run: node tools/gen_registry.mjs
import { writeFileSync } from 'node:fs';
import { cities } from '../data/geo.js';

// [cityKey, name, type, focus[]]; type: academic | community | clinic | children | veterans | phase1
const S = (city, name, type, ...focus) => ({ city, name, type, focus });
const LEGACY = `Heartland University Cancer Center|omaha|academic|onc; Lakeshore Comprehensive Cancer Institute|chicago|academic|onc; Gulf Coast Oncology Research Hospital|houston|academic|onc; Northfield Clinic Cancer Program|rochester|academic|onc; Commonwealth Head and Neck Institute|boston|clinic|onc; Cascade Cancer Alliance|seattle|academic|onc; Cumberland Medical Research Center|nashville|academic|onc,general; Twin Rivers Cancer Research Unit|minneapolis|academic|onc; Front Range Oncology Partners|denver|community|onc; Peachtree Clinical Cancer Center|atlanta|academic|onc; Hudson Valley Cancer Institute|newyork|academic|onc; Schuylkill Radiation Oncology Center|philadelphia|clinic|onc; Prairie Cancer Research Center|kansascity|community|onc; Riverbend University Hospital|iowacity|academic|general,onc,cardio,neuro,metab; Desert Sky Cancer Center|phoenix|community|onc; Pacific Crest Medical Center|losangeles|academic|general,onc,cardio,metab; Commonwealth Early Drug Development Unit|boston|phase1|onc,phase1; Schuylkill Women's Cancer Center|philadelphia|clinic|onc; Missouri Valley Heart Institute|omaha|clinic|cardio; Plaza Cardiology Research|kansascity|clinic|cardio; Southern Heart Research Center|atlanta|clinic|cardio; Lakeview Cardiovascular Group|chicago|clinic|cardio; Bayou Heart and Vascular|houston|clinic|cardio; Music City Cardiovascular Research|nashville|clinic|cardio; Valley Heart Research Partners|phoenix|clinic|cardio; Gotham Lipid Clinic|newyork|clinic|cardio,metab; North Star Heart Center|minneapolis|clinic|cardio; Back Bay Heart Rhythm Center|boston|clinic|cardio; Rocky Mountain Arrhythmia Research|denver|clinic|cardio; Puget Sound Heart Institute|seattle|clinic|cardio; Westside Community Health Network|atlanta|community|general,cardio,metab,mh; South Shore Family Health Center|chicago|community|general,metab,mh; East End Community Clinic|houston|community|general,metab; Sonoran Diabetes Research Institute|phoenix|clinic|metab; Music City Endocrine Research|nashville|clinic|metab; Mile High Metabolic Center|denver|clinic|metab; Back Bay Metabolic Research|boston|clinic|metab; Bayou Weight Management Center|houston|clinic|metab; Puget Sound Metabolism Clinic|seattle|clinic|metab; Front Range Children's Diabetes Center|denver|children|metab,peds; North Star Children's Hospital|minneapolis|children|peds; Harborline Pediatric Endocrinology|boston|children|metab,peds; Bayou Liver Research Center|houston|clinic|metab,gi; Southern Liver Institute|atlanta|clinic|metab,gi; Northfield Clinic Memory Center|rochester|clinic|neuro; Charles River Memory Research Unit|boston|clinic|neuro; Desert Memory and Aging Institute|phoenix|clinic|neuro; Peachtree Brain Health Center|atlanta|clinic|neuro; Puget Sound Memory Clinic|seattle|clinic|neuro; Heartland Alzheimer Research|kansascity|clinic|neuro; Cumberland Movement Disorders Clinic|nashville|clinic|neuro; Lakeview Neurology Research|chicago|clinic|neuro; North Star Movement Center|minneapolis|clinic|neuro; Rocky Mountain Neuroscience Center|denver|clinic|neuro; Puget Sound Headache Center|seattle|clinic|neuro; Schuylkill Headache Institute|philadelphia|clinic|neuro; Gotham Neurology Associates|newyork|clinic|neuro; Cumberland Children's Neuromuscular Center|nashville|children|peds,neuro; Pacific Children's Hospital|losangeles|children|peds; Lakeshore Children's Research Institute|chicago|children|peds; Gulf Coast Children's Hospital|houston|children|peds; Front Range Children's Hospital|denver|children|peds; Harborline Children's CF Center|boston|children|peds,resp; Schuylkill Children's Cancer Center|philadelphia|children|peds,onc; Puget Sound Children's Oncology|seattle|children|peds,onc; Gotham Mood Disorders Center|newyork|clinic|mh; Westwood Psychiatry Research|losangeles|clinic|mh; Peachtree Behavioral Research|atlanta|clinic|mh; Missouri Valley Behavioral Health|omaha|clinic|mh; North Star Veterans Research Center|minneapolis|veterans|mh,general; Rocky Mountain Veterans Health|denver|veterans|mh,general; Desert Veterans Wellness Center|phoenix|veterans|mh,general; Plaza Primary Care Research|kansascity|community|general,mh,metab; Missouri Valley Vaccine Research|omaha|clinic|id; Valley Vaccine Center|phoenix|clinic|id; Northfield Clinic Vaccine Research|rochester|clinic|id; Southern Infectious Disease Research|atlanta|clinic|id; Puget Sound Vaccine Unit|seattle|clinic|id; Gotham Vaccine Trials Unit|newyork|clinic|id; Bayou Vaccine Research|houston|clinic|id; North Star Vaccine Clinic|minneapolis|clinic|id; Midtown HIV Research Clinic|atlanta|clinic|id; Gotham Infectious Disease Center|newyork|clinic|id; Westwood HIV Research|losangeles|clinic|id; Bayou Infectious Disease Associates|houston|clinic|id; Northfield Clinic Infectious Diseases|rochester|clinic|id; Schuylkill GI Research|philadelphia|clinic|gi,id; Plaza Digestive Health Research|kansascity|clinic|gi; Mile High Respiratory Research|denver|clinic|resp; Lakeview Asthma Center|chicago|clinic|resp; Music City Allergy and Asthma|nashville|clinic|resp,immuno; Back Bay Dermatology Research|boston|clinic|immuno; Desert Skin Research Center|phoenix|clinic|immuno; Gotham Dermatology Trials|newyork|clinic|immuno; Plaza Kidney Research|kansascity|clinic|kidney; Music City Nephrology|nashville|clinic|kidney; Puget Sound Kidney Center|seattle|clinic|kidney; Heartland Clinical Pharmacology Unit|omaha|phase1|phase1; Prairie Phase 1 Research Unit|kansascity|phase1|phase1; Desert Clinical Pharmacology|phoenix|phase1|phase1`
  .split('; ').map((r) => { const [name, city, type, focus] = r.split('|'); return { name, city, type, focus: focus.split(',') }; });

const NEW = [
  S('miami', 'Biscayne University Medical Center', 'academic', 'general', 'onc', 'cardio', 'neuro', 'id'),
  S('miami', 'Coral Coast Clinical Research', 'clinic', 'general', 'metab', 'immuno', 'resp'),
  S('miami', "Tropic Shores Children's Hospital", 'children', 'peds'),
  S('dallas', 'Trinity Plains Medical Center', 'academic', 'general', 'onc', 'cardio', 'kidney'),
  S('dallas', 'Lone Prairie Research Institute', 'clinic', 'general', 'metab', 'mh', 'neuro'),
  S('dallas', 'Trinity Plains Heart and Lung Research', 'clinic', 'cardio', 'resp'),
  S('sanfrancisco', 'Golden Coast University Hospital', 'academic', 'general', 'onc', 'neuro', 'id', 'immuno'),
  S('sanfrancisco', 'Bayfront Clinical Trials Center', 'phase1', 'phase1', 'general'),
  S('sanfrancisco', 'Mission Heights Community Clinic', 'community', 'general', 'id', 'mh'),
  S('detroit', 'Great Lakes University Medical Center', 'academic', 'general', 'onc', 'cardio', 'kidney'),
  S('detroit', 'Motor City Clinical Research', 'clinic', 'general', 'metab', 'resp', 'immuno'),
  S('saltlake', 'High Desert University Hospital', 'academic', 'general', 'onc', 'neuro', 'peds'),
  S('saltlake', 'Canyon View Clinical Research', 'clinic', 'general', 'metab', 'mh', 'immuno'),
  S('pittsburgh', 'Three Rivers Academic Medical Center', 'academic', 'general', 'onc', 'cardio', 'neuro', 'resp'),
  S('pittsburgh', 'Steel Valley Research Clinic', 'clinic', 'general', 'metab', 'mh', 'immuno'),
  S('portland', 'Rose City University Hospital', 'academic', 'general', 'onc', 'neuro', 'id'),
  S('portland', 'Columbia Gorge Clinical Research', 'clinic', 'general', 'metab', 'resp', 'mh'),
  S('stlouis', 'Gateway University Medical Center', 'academic', 'general', 'onc', 'cardio', 'neuro', 'kidney'),
  S('stlouis', 'Mississippi Bend Research Clinic', 'clinic', 'general', 'metab', 'immuno', 'id'),
  S('raleigh', 'Carolina Pines University Hospital', 'academic', 'general', 'onc', 'cardio', 'id', 'peds'),
  S('raleigh', 'Oak City Clinical Research', 'clinic', 'general', 'metab', 'mh', 'resp'),
  S('baltimore', 'Chesapeake University Medical Center', 'academic', 'general', 'onc', 'id', 'neuro', 'peds'),
  S('baltimore', 'Harbor East Research Clinic', 'clinic', 'general', 'mh', 'id', 'metab'),
  S('washington', 'Capital District Research Hospital', 'academic', 'general', 'onc', 'cardio', 'id'),
  S('washington', 'Potomac Valley Clinical Trials Unit', 'phase1', 'phase1', 'general'),
  S('washington', 'Capital District Veterans Research Center', 'veterans', 'mh', 'general', 'cardio'),
  S('sandiego', 'Mission Bay Medical Research Institute', 'academic', 'general', 'onc', 'immuno', 'neuro'),
  S('sandiego', 'Sunset Cliffs Community Clinic', 'community', 'general', 'metab', 'mh'),
  S('cleveland', 'Erie Shore University Hospital', 'academic', 'general', 'cardio', 'onc', 'neuro', 'kidney'),
  S('cleveland', 'Cuyahoga Valley Research Center', 'clinic', 'general', 'resp', 'immuno', 'metab'),
  S('columbus', 'Scioto Valley Medical Center', 'academic', 'general', 'onc', 'cardio', 'peds'),
  S('columbus', 'Scioto River Clinical Research', 'clinic', 'general', 'mh', 'metab', 'immuno'),
  S('tampa', 'Bayshore Palms Medical Center', 'academic', 'general', 'onc', 'cardio', 'neuro'),
  S('tampa', 'Pelican Coast Research Institute', 'clinic', 'general', 'metab', 'resp', 'immuno', 'id'),
  S('albuquerque', 'Sandia Foothills Medical Center', 'academic', 'general', 'onc', 'id', 'kidney'),
  S('albuquerque', 'High Mesa Clinical Research', 'clinic', 'general', 'metab', 'mh', 'resp'),
  S('omaha', 'Platte River General Hospital', 'community', 'general', 'cardio', 'resp', 'kidney', 'immuno'),
  S('chicago', 'Lakeshore University Medical Center', 'academic', 'general', 'cardio', 'neuro', 'immuno', 'id', 'kidney'),
  S('houston', 'Gulf Coast University Hospital', 'academic', 'general', 'cardio', 'neuro', 'immuno', 'kidney', 'resp'),
  S('boston', 'Commonwealth General Hospital', 'academic', 'general', 'onc', 'neuro', 'immuno', 'kidney', 'resp', 'id'),
  S('phoenix', 'Desert Sky University Medical Center', 'academic', 'general', 'cardio', 'kidney', 'resp', 'immuno'),
  S('rochester', 'Northfield Clinic', 'academic', 'general', 'cardio', 'immuno', 'kidney', 'resp', 'metab', 'neuro'),
  S('denver', 'Front Range University Hospital', 'academic', 'general', 'onc', 'immuno', 'kidney', 'id'),
  S('seattle', 'Cascade University Medical Center', 'academic', 'general', 'immuno', 'resp', 'id', 'mh'),
  S('newyork', 'Gotham General Hospital', 'academic', 'general', 'onc', 'cardio', 'kidney', 'resp', 'immuno'),
  S('atlanta', 'Peachtree University Hospital', 'academic', 'general', 'kidney', 'resp', 'immuno', 'peds'),
  S('minneapolis', 'Twin Rivers University Medical Center', 'academic', 'general', 'cardio', 'neuro', 'immuno', 'kidney', 'mh'),
  S('nashville', 'Cumberland University Medical Center', 'academic', 'general', 'neuro', 'immuno', 'id'),
  S('losangeles', 'Pacific Crest Rheumatology and Immunology', 'clinic', 'immuno', 'resp'),
  S('philadelphia', 'Schuylkill University Hospital', 'academic', 'general', 'onc', 'cardio', 'neuro', 'mh', 'immuno'),
  S('kansascity', 'Prairie University Medical Center', 'academic', 'general', 'neuro', 'immuno', 'resp', 'id'),
  S('losangeles', 'Westwood Sleep and Mood Research', 'clinic', 'mh', 'neuro'),
  S('seattle', 'Puget Sound Recovery Research Center', 'clinic', 'mh'),
  S('baltimore', 'Harbor East Recovery Clinic', 'community', 'mh'),
];

// Spelling variants that free-text entry produces today; the ID makes them one site.
const ALIASES = {
  'Heartland University Cancer Center': ['Heartland Univ. Cancer Ctr', 'HUCC', 'Heartland University Cancer Center - Omaha', 'University Cancer Center (Heartland)'],
  'Lakeshore Comprehensive Cancer Institute': ['Lakeshore Cancer Institute', 'LCCI', 'Lakeshore Comp. Cancer Inst.'],
  'Gulf Coast Oncology Research Hospital': ['Gulf Coast Oncology', 'GCORH', 'Gulf Coast Onc. Research Hosp.'],
  'Riverbend University Hospital': ['Riverbend Univ Hospital', 'RUH', 'University Hospital, Riverbend', 'Riverbend University Hospitals and Clinics'],
  'Northfield Clinic': ['The Northfield Clinic', 'Northfield Clinic Rochester', 'Northfield Clinic Foundation'],
  'Pacific Crest Medical Center': ['Pacific Crest Med Ctr', 'PCMC', 'Pacific Crest Medical Centre'],
  'Commonwealth General Hospital': ['Commonwealth General', 'CGH', 'Commonwealth Gen. Hosp.'],
  'Three Rivers Academic Medical Center': ['Three Rivers AMC', 'Three Rivers Medical Center'],
  'Golden Coast University Hospital': ['Golden Coast Univ. Hospital', 'GCUH', 'University Hospital (Golden Coast)'],
  'Chesapeake University Medical Center': ['Chesapeake Univ Med Ctr', 'CUMC'],
  'Gotham General Hospital': ['Gotham General', 'GGH'],
  'Cumberland Medical Research Center': ['Cumberland Med Research Ctr', 'CMRC'],
};

const FIRST = ['Dana', 'Marcus', 'Priya', 'Ellen', 'Lena', 'Jordan', 'Hannah', 'Carlos', 'Rebecca', 'Tess', 'Miguel', 'Kenji', 'Imani', 'Laura', 'Nora', 'Rachel', 'Derek', 'Tamara', 'Ana', 'Kelly', 'Rosa', 'Brian', 'Owen', 'Sara', 'Monique', 'Luis', 'Gabriela', 'Ethan', 'Molly', 'Claire', 'Grace', 'Felix', 'Tyler', 'Aisha', 'Wei', 'Sofia', 'Andre', 'Fatima', 'Noah', 'Mei', 'Ravi', 'Elena', 'Jamal', 'Yuki', 'Omar', 'Ingrid', 'Mateo', 'Chloe', 'Darius', 'Leila', 'Victor', 'Naomi', 'Samuel', 'Irene', 'Paul', 'Leah', 'Anthony', 'Joanna', 'Kwame', 'Anika'];
const LAST = ['Ruiz', 'Bell', 'Natarajan', 'Sorensen', 'Hart', 'Pike', 'Lindqvist', 'Medina', 'Stein', 'Olafsen', 'Ortega', 'Watanabe', 'Brooks', 'Chen', 'Feld', 'Novak', 'Hollis', 'Greene', 'Lopez', 'Ward', 'Delgado', 'Halvorsen', 'Fitzgerald', 'Kim', 'Carter', 'Herrera', 'Cole', 'Grant', 'Dunn', 'Lindgren', 'Romero', 'Brandt', 'Okonkwo', 'Petrov', 'Nakamura', 'Alvarez', 'Haddad', 'Jensen', 'Mbeki', 'Rossi', 'Tanaka', 'Silva', 'Kowalczyk', 'Dubois', 'Reyes', 'Banerjee', 'Whitaker', 'Castellanos', 'Yamada', 'Okafor', 'Whitfield', 'Russo', 'Kessler', 'Han', 'Kowalski', 'Moran', 'Price', 'Abara', 'Lindholm', 'Vasquez'];
const AREA = { omaha: '402', chicago: '312', houston: '713', boston: '617', phoenix: '602', rochester: '507', denver: '303', seattle: '206', newyork: '212', atlanta: '404', minneapolis: '612', nashville: '615', losangeles: '310', philadelphia: '215', kansascity: '816', iowacity: '319', miami: '305', dallas: '214', sanfrancisco: '415', detroit: '313', saltlake: '801', pittsburgh: '412', portland: '503', stlouis: '314', raleigh: '919', baltimore: '410', washington: '202', sandiego: '619', cleveland: '216', columbus: '614', tampa: '813', albuquerque: '505' };
const SPECIALTY = { onc: 'Medical oncology', cardio: 'Cardiology', metab: 'Endocrinology', neuro: 'Neurology', mh: 'Psychiatry', id: 'Infectious diseases', resp: 'Pulmonology', immuno: 'Rheumatology and immunology', kidney: 'Nephrology', peds: 'Pediatrics', gi: 'Gastroenterology', phase1: 'Clinical pharmacology', general: 'Internal medicine' };

let seed = 20261116;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const usedNames = new Set();
const person = () => { for (;;) { const n = `${pick(FIRST)} ${pick(LAST)}`; if (!usedNames.has(n)) { usedNames.add(n); return n; } } };

const all = [...LEGACY, ...NEW];
const names = new Set();
const sites = []; const investigators = [];
all.forEach((s, i) => {
  if (names.has(s.name)) throw new Error('duplicate site ' + s.name); names.add(s.name);
  const id = `SITE-${String(i + 1).padStart(4, '0')}`;
  const c = cities[s.city]; if (!c) throw new Error('city ' + s.city);
  const domain = `${slug(s.name)}.example.org`;
  const staff = [0, 1, 2].slice(0, s.type === 'academic' ? 3 : 2).map((k) => {
    const name = person(); const role = k === 0 ? 'Research nurse coordinator' : 'Clinical research coordinator';
    return { name: k === 0 ? `${name}, RN` : name, role, phone: `(${AREA[s.city]}) 555-01${String(Math.floor(rnd() * 100)).padStart(2, '0')}`, email: `${slug(name).replace(/-/g, '.')}@${domain}` };
  });
  const nInv = s.type === 'academic' ? Math.min(4, s.focus.length + 1) : 2;
  const invIds = [];
  for (let k = 0; k < nInv; k++) {
    const invId = `INV-${String(investigators.length + 1).padStart(4, '0')}`;
    const focus = s.focus[k % s.focus.length];
    investigators.push({ id: invId, name: `Dr. ${person()}`, specialty: SPECIALTY[focus] || 'Internal medicine', focus, site_id: id });
    invIds.push(invId);
  }
  // Site performance over the last 3 years (Tier 5). Small numbers are suppressed, not published.
  const participants = Math.floor(rnd() * rnd() * (s.type === 'academic' ? 420 : 160));
  const perf = { trials_3y: 2 + Math.floor(rnd() * (s.type === 'academic' ? 22 : 9)), participants_3y: participants,
    median_startup_days: 45 + Math.floor(rnd() * 120), enrolled_per_month: +(0.4 + rnd() * 4.2).toFixed(1), retention_pct: 72 + Math.floor(rnd() * 25) };
  sites.push({ id, name: s.name, aliases: ALIASES[s.name] || [], type: s.type, focus: s.focus, city_key: s.city, city: c.city, state: c.state, lat: c.lat, lng: c.lng,
    phone: `(${AREA[s.city]}) 555-01${String(Math.floor(rnd() * 100)).padStart(2, '0')}`, staff, investigators: invIds, performance: perf });
});

// Principal investigators named as site contacts in the original 36 trials keep their names and get one ID each,
// reused across sites (an investigator ID follows the person).
const LEGACY_PI = { 'Commonwealth Head and Neck Institute': 'Dr. Samuel Okafor', 'Peachtree Clinical Cancer Center': 'Dr. Grace Whitfield', 'Schuylkill Radiation Oncology Center': 'Dr. Anthony Russo',
  'Riverbend University Hospital': 'Dr. Paul Kessler', 'Lakeview Cardiovascular Group': 'Dr. Victor Han', 'Gotham Lipid Clinic': 'Dr. Irene Kowalski', 'Puget Sound Heart Institute': 'Dr. Leah Moran',
  'Peachtree Brain Health Center': 'Dr. Naomi Price', 'Puget Sound Memory Clinic': 'Dr. Leah Moran', "Pacific Children's Hospital": 'Dr. Felix Romero', 'Gotham Mood Disorders Center': 'Dr. Irene Kowalski',
  'Puget Sound Vaccine Unit': 'Dr. Leah Moran', 'Gotham Infectious Disease Center': 'Dr. Irene Kowalski', 'Lakeview Asthma Center': 'Dr. Victor Han' };
const piId = {};
for (const st of sites) {
  const pi = LEGACY_PI[st.name]; if (!pi) continue;
  if (piId[pi]) { st.investigators.unshift(piId[pi]); continue; }
  const inv = investigators.find((x) => x.id === st.investigators[0]);
  const clash = investigators.find((x) => x.name === pi && x.id !== inv.id);
  if (clash) clash.name = `Dr. ${person()}`;
  inv.name = pi; piId[pi] = inv.id;
}

const head = '// GENERATED by tools/gen_registry.mjs. All sites, people, phone numbers and emails are fictional.\n// Phone numbers use the reserved 555-01xx range and emails use the reserved example.org domain.\n';
writeFileSync(new URL('../data/sites.js', import.meta.url), `${head}export const sites = ${JSON.stringify(sites, null, 1)};\nexport const siteById = Object.fromEntries(sites.map((s) => [s.id, s]));\nexport const siteByName = Object.fromEntries(sites.map((s) => [s.name, s]));\n`);
writeFileSync(new URL('../data/investigators.js', import.meta.url), `${head}export const investigators = ${JSON.stringify(investigators, null, 1)};\nexport const investigatorById = Object.fromEntries(investigators.map((s) => [s.id, s]));\n`);
console.log(sites.length, 'sites', investigators.length, 'investigators');
