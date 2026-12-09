// Shared in-memory state + localStorage helpers (saved searches, saved trials, alerts, last profile).
const KEY = 'clinicaltrials20.demo.v1';
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage unavailable: demo continues */ }
}
export const persisted = Object.assign({ savedTrials: [], savedSearches: [], alerts: {}, profile: null, profileSource: null, reports: [], walkthroughDismissed: false }, load());
export function persist() {
  save(persisted);
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('ct20:persisted'));
}

export function toggleSavedTrial(id) {
  const i = persisted.savedTrials.indexOf(id);
  if (i >= 0) persisted.savedTrials.splice(i, 1); else persisted.savedTrials.push(id);
  persist();
  return i < 0;
}

// The live search query (not persisted unless the user saves it).
export const searchState = {
  text: '', condition: null, drug: null, includeBroader: true, includeClosed: false,
  phases: [], placeText: '', place: null, radius: null, ageMin: null, ageMax: null, sex: 'all',
  healthy: false, sponsorTypes: [], confirmedOnly: false, hasSlots: false, waitlistOk: false,
  remoteScreening: false, localLabs: false,
  studyTypes: [], settings: [], lines: [], biomarkers: [], sponsor: null, site: null, sort: 'relevance', dir: 1, shown: 25,
};
