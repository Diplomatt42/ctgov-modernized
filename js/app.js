import { conditions, conditionByCode } from '../data/conditions.js';
import { drugs, drugById } from '../data/drugs.js';
import { concepts, conceptByCode } from '../data/concepts.js';
import { trials, trialById } from '../data/trials.js?v=5';
import { sites, siteById } from '../data/sites.js';
import { investigators, investigatorById } from '../data/investigators.js';
import { sponsors, sponsorById } from '../data/sponsors.js';
import { buildTaxonomy } from './engine/taxonomy.js';
import { startRouter, toPlainHash } from './router.js';
import { persisted, persist, searchState } from './store.js';
import { renderSearch, FACET_DEFAULTS } from './views/search.js?v=6';
import { renderTrial } from './views/trial.js?v=8';
import { renderMatch } from './views/match.js?v=7';
import { renderDrug } from './views/drug.js?v=2';
import { renderRegister } from './views/register.js?v=6';
import { renderCompare } from './views/compare.js?v=6';
import { renderApi } from './views/api.js?v=5';
import { renderSaved } from './views/saved.js?v=2';
import { renderSite, renderInvestigator } from './views/site.js?v=2';
import { renderLibrary } from './views/library.js?v=4';
import { renderCompliance } from './views/compliance.js?v=3';

const ctx = {
  conditions, conditionByCode, drugs, drugById, concepts: conceptByCode, conceptsList: concepts,
  trials, trialById, sites, siteById, investigators, investigatorById, sponsors, sponsorById,
  taxonomy: buildTaxonomy(conditions), today: new Date(), lastRows: null,
};
window.__openregistry = ctx; // handy for debugging and tests

const routes = {
  search: renderSearch, trial: renderTrial, match: renderMatch, drug: renderDrug, register: renderRegister,
  compare: renderCompare, api: renderApi, saved: renderSaved, site: renderSite, investigator: renderInvestigator,
  library: renderLibrary, compliance: renderCompliance,
  changes: (root, route, ctx) => { location.hash = '#trial--DEMO-00412--sponsor'; renderTrial(root, { name: 'trial', params: ['DEMO-00412'], query: { view: 'sponsor' } }, ctx); },
  notfound: (root) => { root.innerHTML = '<div class="wrap"><h1>Page not found</h1><p><a href="#/">Go to search</a></p></div>'; },
};
const TITLES = { search: 'Search', trial: 'Trial', match: 'Search for trials as a clinician', drug: 'Drug', register: 'Register a trial', compare: 'How does this compare to clinicaltrials.gov?', api: 'API and standards', saved: 'Saved', site: 'Site', investigator: 'Investigator', library: 'Criteria library', compliance: 'Compliance', changes: 'Study change feed' };
const NAV_GROUP = { changes: 'api', library: 'api', trial: 'search', drug: 'search', site: 'search', investigator: 'search' };

const main = document.getElementById('main');
const tourHost = document.getElementById('tour-host');
const visitedTourSteps = new Set();

function mountTour() {
  if (!tourHost || persisted.walkthroughDismissed) return;
  tourHost.innerHTML = `<section class="tour-strip" id="tour-strip" aria-label="2-minute guided demo">
    <div class="tour-head">
      <div><strong>New here? 2-minute tour of what ClinicalTrials.gov Modernization Phase 2 unlocks</strong>
        <span class="hint inline"> · Every trial is fictional; comparisons use live ClinicalTrials.gov API counts.</span></div>
      <button type="button" class="btn btn-ghost btn-sm" id="dismiss-tour" aria-label="Dismiss tour">Hide</button>
    </div>
    <ol class="tour-steps">
      <li><button type="button" class="tour-step" data-tour="pancreatic"><span class="tour-n">1</span><span><strong>Search “pancreatic cancer”</strong><span class="hint">See hierarchy + basket trials</span></span></button></li>
      <li><a class="tour-step" href="#match" id="tour-match" data-tour="match"><span class="tour-n">2</span><span><strong>Match a patient (EHR)</strong><span class="hint">Live computable eligibility</span></span></a></li>
      <li><a class="tour-step" href="#trial--DEMO-00412--patient" data-tour="trial"><span class="tour-n">3</span><span><strong>One record, three views</strong><span class="hint">Patient · Clinician · Sponsor</span></span></a></li>
      <li><a class="tour-step" href="#compare" data-tour="compare"><span class="tour-n">4</span><span><strong>Compare vs. CT.gov</strong><span class="hint">Measured scorecard &amp; gaps</span></span></a></li>
    </ol>
  </section>`;
  tourHost.querySelector('#dismiss-tour').onclick = () => {
    persisted.walkthroughDismissed = true;
    persist();
    tourHost.innerHTML = '';
  };
  tourHost.querySelector('[data-tour="pancreatic"]').onclick = () => {
    Object.assign(searchState, structuredClone(FACET_DEFAULTS), {
      condition: 'PANCREATIC', drug: null, sponsor: null, site: null, text: '', includeBroader: true, shown: 25,
    });
    if (location.hash === '#search--condition--PANCREATIC') {
      renderSearch(main, { name: 'search', params: [], query: { condition: 'PANCREATIC' } }, ctx);
      syncTour({ name: 'search', params: [], query: { condition: 'PANCREATIC' } });
    } else {
      location.hash = '#search--condition--PANCREATIC';
    }
  };
}

function syncTour(route) {
  if (!tourHost || !tourHost.firstElementChild) return;
  let active = null;
  if (route.name === 'search' && searchState.condition === 'PANCREATIC') active = 'pancreatic';
  else if (route.name === 'match') active = 'match';
  else if (route.name === 'trial' && route.params[0] === 'DEMO-00412') active = 'trial';
  else if (route.name === 'compare') active = 'compare';
  if (active) visitedTourSteps.add(active);
  tourHost.querySelectorAll('.tour-step').forEach((el) => {
    const key = el.dataset.tour;
    const isActive = key === active;
    el.classList.toggle('active', isActive);
    el.classList.toggle('visited', visitedTourSteps.has(key));
    if (isActive) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current');
  });
}

mountTour();
const updateSavedBadge = () => {
  const el = document.getElementById('nav-saved-count');
  if (!el) return;
  const total = (persisted.savedTrials?.length || 0) + (persisted.savedSearches?.length || 0);
  el.textContent = total ? String(total) : '';
};
window.addEventListener('ct20:persisted', updateSavedBadge);
updateSavedBadge();

// Internal links: the skip link focuses <main>; path-style links (#/trial/…) navigate via the plain form.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href === '#main') { e.preventDefault(); main.focus(); return; }
  if (href.startsWith('#/')) {
    const plain = toPlainHash(href);
    if (plain) { e.preventDefault(); if (location.hash !== plain) location.hash = plain; }
  }
});
let lastName = null;
let lastRoute = null;
window.addEventListener('ct20:search-state', () => { if (lastRoute) syncTour(lastRoute); });
startRouter(routes, (route, view) => {
  lastRoute = route;
  const sameTrial = route.name === 'trial' && lastName === `trial/${route.params[0]}`;
  view(main, route, ctx);
  syncTour(route);
  updateSavedBadge();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const on = a.dataset.nav === (NAV_GROUP[route.name] || route.name);
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const t = route.name === 'trial' && trialById[route.params[0]] ? `${route.params[0]} · ${trialById[route.params[0]].plain_title}` : TITLES[route.name] || 'Completing clinicaltrials.gov Modernization';
  document.title = `${t} — Completing clinicaltrials.gov Modernization`;
  if (!sameTrial) { window.scrollTo(0, 0); if (lastName !== null) main.focus({ preventScroll: true }); }
  lastName = route.name === 'trial' ? `trial/${route.params[0]}` : route.name;
});
