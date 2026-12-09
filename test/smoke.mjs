// End-to-end smoke test + screenshots. Run: node test/smoke.mjs
// Starts a static server (python3 -m http.server), drives Chromium with Playwright.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8765 + Math.floor(Math.random() * 100);
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const SHOTS = path.join(root, 'screenshots');
mkdirSync(SHOTS, { recursive: true });
const NO_SHOTS = process.argv.includes('--no-shots');

let chromium;
try { ({ chromium } = await import('playwright')); } catch (e) {
  console.error('Playwright not available — use jsdom fallback (see README).'); process.exit(2);
}
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));

const results = [];
const step = async (name, fn) => {
  try { await fn(); results.push(['PASS', name]); console.log('PASS', name); }
  catch (e) { results.push(['FAIL', name, e.message]); console.log('FAIL', name, '\n   ', e.message.split('\n').slice(0, 4).join('\n    ')); }
};

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  const requests = [];
  page.on('request', (r) => { if (!r.url().startsWith(`http://127.0.0.1:${PORT}`) && !r.url().startsWith('data:')) requests.push(r.url()); });

  const rowIds = async () => page.$$eval('.results-table [data-row]', (rs) => rs.map((r) => r.dataset.row));
  const count = async () => Number(await page.textContent('#result-count'));

  await step('search page loads without console errors or external requests', async () => {
    await page.goto(BASE + '#/');
    await page.waitForSelector('.results-table');
    assert.deepEqual(errors, []);
    assert.deepEqual(requests, []);
  });

  await step('"tongue cancer" finds HNSCC-level and basket trials; broader toggle removes them', async () => {
    await page.fill('#q', 'tongue cancer');
    await page.press('#q', 'Enter');
    await page.waitForSelector('#broader');
    const ids = await rowIds();
    const tr = await page.evaluate(() => window.__openregistry.trialById);
    const conds = ids.map((id) => tr[id].conditions);
    assert.ok(conds.some((c) => c.includes('HNSCC')), 'expected an HNSCC-level trial');
    assert.ok(conds.some((c) => c.includes('SOLID')), 'expected a basket (solid tumors) trial');
    assert.ok(await page.locator('.results-table .match-broader').count() > 0, 'broader label shown');
    await page.uncheck('#broader');
    const ids2 = await rowIds();
    const conds2 = ids2.map((id) => tr[id].conditions);
    assert.ok(!conds2.some((c) => c.includes('HNSCC') && !c.includes('TONGUE-CA')), 'HNSCC-only trial should be gone');
    assert.ok(!conds2.some((c) => c.includes('SOLID')), 'basket trial should be gone');
    assert.ok(ids2.length < ids.length);
    await page.check('#broader');
  });

  await step('freshness and open-slots facets change counts', async () => {
    await page.click('#clear-term');
    const all = await count();
    await page.check('input[name=confirmedOnly]');
    const fresh = await count();
    assert.ok(fresh < all, `fresh ${fresh} < all ${all}`);
    await page.check('input[name=hasSlots]');
    const slots = await count();
    assert.ok(slots <= fresh);
    await page.uncheck('input[name=confirmedOnly]');
    const slotsOnly = await count();
    assert.ok(slotsOnly < all, `slots ${slotsOnly} < all ${all}`);
    await page.uncheck('input[name=hasSlots]');
    await page.fill('input[name=placeText]', 'Omaha');
    await page.selectOption('select[name=radius]', '250');
    const near = await count();
    assert.ok(near < all && near > 0, `near Omaha ${near}`);
    const ov = await page.$eval('.results .table-wrap', (w) => w.scrollWidth - w.clientWidth);
    assert.ok(ov <= 1, `results table overflows by ${ov}px at 1280`);
    assert.ok(await page.isHidden('.cards'), 'cards hidden on desktop');
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'search-1280.png'), fullPage: true });
    await page.click('#reset-facets');
  });

  await step('search banner links to the comparison; structured disease filters narrow results', async () => {
    assert.match(await page.textContent('#compare-banner'), /direct comparison of what this pilot solves that CT\.gov does not/);
    const all = await count();
    assert.ok(all >= 100, `default open trials ${all}`);
    await page.click('.facet-more:has(input[name=biomarker]) > summary');
    await page.check('input[name=biomarker][value="PDL1-POS"]');
    const bio = await count();
    assert.ok(bio > 0 && bio < all, `biomarker filter ${bio}`);
    await page.click('#reset-facets');
    await page.click('.facet-sec:has(input[name=studyType]) > summary');
    await page.check('input[name=studyType][value=expanded_access]');
    assert.ok(await count() >= 3, 'expanded access programs listed');
    assert.ok(await page.locator('.results-table .badge', { hasText: 'Available' }).count() >= 1);
    await page.click('#reset-facets');
    await page.check('input[name=travelSupport]');
    const travel = await count();
    assert.ok(travel > 0 && travel < all, `travelSupport filter ${travel}`);
    assert.ok(await page.locator('.results-table .tag-travel', { hasText: 'Travel support' }).count() >= 1);
    await page.click('#reset-facets');
    assert.ok(await page.locator('#show-more').count() === 1, 'results are paged');
    await page.click('#compare-banner');
    await page.waitForSelector('.scorecard');
    await page.goto(BASE + '#search');
    await page.waitForSelector('.results-table');
  });

  await step('site lookup by a spelling variant opens the site page; investigator page', async () => {
    await page.fill('#q', 'HUCC');
    await page.waitForSelector('#q-list:not([hidden]) .opt-site');
    await page.press('#q', 'ArrowDown'); await page.press('#q', 'Enter');
    await page.waitForFunction(() => location.hash === '#site--SITE-0001');
    await page.waitForSelector('.drug-trials [data-row]');
    assert.match(await page.textContent('main'), /Also written as/);
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'site-1280.png'), fullPage: true });
    await page.click('.inv-list a');
    await page.waitForFunction(() => location.hash.startsWith('#investigator--INV-'));
    await page.goto(BASE + '#search');
    await page.waitForSelector('.results-table');
  });

  await step('drug type-ahead by code', async () => {
    await page.fill('#q', 'XR-1');
    await page.waitForSelector('#q-list:not([hidden]) .combo-opt');
    const t = await page.textContent('#q-list');
    assert.match(t, /toralimab/);
    await page.press('#q', 'Escape');
  });

  await step('trial record: three view tabs reorder sections', async () => {
    await page.goto(BASE + '#/trial/DEMO-00412');
    await page.waitForSelector('#sec-summary');
    const firstOpen = async () => page.$eval('.trial-main details', (d) => d.id);
    assert.equal(await firstOpen(), 'sec-summary');
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'trial-patient-1280.png'), fullPage: true });
    await page.click('#tab-clinician');
    await page.waitForFunction(() => document.querySelector('.trial-main details').id === 'sec-elig_table');
    const ov = await page.$eval('#sec-elig_table .table-wrap', (w) => w.scrollWidth - w.clientWidth);
    assert.ok(ov <= 1, `criteria table overflows by ${ov}px at 1280`);
    assert.ok(await page.$('#sec-summary:not([open])'), 'summary collapsed in clinician view');
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'trial-clinician-1280.png'), fullPage: true });
    await page.click('#tab-sponsor');
    await page.waitForFunction(() => document.querySelector('.trial-main details').id === 'sec-sponsor_form');
    assert.ok(await page.locator('.sponsor-form input[disabled]').count() > 10);
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'trial-sponsor-1280.png'), fullPage: true });
    assert.deepEqual(errors, []);
  });

  await step('plain-hash links: clicking a path-style link lands on #trial--ID--view', async () => {
    await page.goto(BASE + '#trial--DEMO-00412--sponsor');
    await page.waitForFunction(() => document.querySelector('.trial-main details').id === 'sec-sponsor_form');
    await page.click('#tab-patient');
    await page.waitForFunction(() => location.hash === '#trial--DEMO-00412--patient');
    await page.goto(BASE + '#search--condition--TONGUE-CA');
    await page.waitForSelector('#broader');
    await page.click('#main-nav-probe, .main-nav a[data-nav=compare]');
    await page.waitForFunction(() => location.hash === '#compare');
  });

  await step('unverified record shows a warning; sites show IDs, contacts and checks; report a problem', async () => {
    await page.goto(BASE + '#/trial/DEMO-00439');
    await page.waitForSelector('.alert-warn');
    assert.match(await page.textContent('.alert-warn'), /Unverified record/);
    await page.goto(BASE + '#trial--DEMO-00412');
    await page.waitForSelector('.sites-table');
    const sitesText = await page.textContent('.sites-table');
    assert.match(sitesText, /SITE-0001/); assert.match(sitesText, /555-01\d\d/); assert.match(sitesText, /Contact check passed/); assert.match(sitesText, /INV-\d{4}/);
    assert.ok(await page.locator('.tiles .tile').count() >= 5, 'schedule tiles');
    await page.locator('.sites-table [data-report]').first().click();
    await page.waitForSelector('#report-dialog[open]');
    await page.selectOption('#report-kind', 'contact');
    await page.click('#report-dialog button[value=send]');
    await page.waitForFunction(() => !document.querySelector('#report-dialog').open);
    assert.match(await page.textContent('#report-log'), /Contact problem/);
    await page.locator('.sites-table [data-report]').first().click();
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('#report-dialog').open);
    assert.equal(await page.locator('#report-log li').count(), 1, 'Escape does not send a report');
  });

  await step('compliance, change feed and criteria library render from the data', async () => {
    await page.goto(BASE + '#compliance');
    await page.waitForSelector('#comp-table tbody tr');
    assert.ok(await page.locator('#comp-table tbody tr').count() >= 40);
    assert.ok(await page.locator('#comp-table .flag-list li').count() >= 10, 'flagged records listed');
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'compliance-1280.png'), fullPage: true });
    await page.goto(BASE + '#changes');
    await page.waitForSelector('#feed li');
    const before = await page.locator('#feed li').count();
    await page.click('[data-type=site_confirmed]');
    assert.ok(await page.locator('#feed li').count() < before, 'type filter narrows the feed');
    assert.ok(JSON.parse(await page.textContent('#feed-json')).count > 0);
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'changes-1280.png'), fullPage: true });
    await page.goto(BASE + '#library');
    await page.waitForSelector('#lib-body tr');
    assert.ok(await page.locator('#lib-body tr').count() >= 90);
    await page.click('[data-cat=biometric]');
    assert.ok(await page.locator('#lib-body tr').count() < 40);
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'library-1280.png'), fullPage: true });
  });

  await step('archived V1 still loads on its own', async () => {
    const v1 = await browser.newPage();
    const errs = []; v1.on('pageerror', (e) => errs.push(e.message));
    await v1.goto(BASE.replace('index.html', 'v1/index.html'));
    await v1.waitForSelector('.results-table');
    assert.match(await v1.textContent('.demo-banner'), /Archived V1/);
    assert.equal(Number(await v1.textContent('#result-count')), 27);
    assert.deepEqual(errs, []);
    await v1.close();
  });

  await step('match tool: temporal exclusion → Unlikely, and at least one Likely', async () => {
    await page.goto(BASE + '#/');
    await page.fill('#q', 'oral cavity squamous cell carcinoma');
    await page.press('#q', 'Enter');
    await page.waitForSelector('#broader');
    await page.click('#check-profile');
    await page.waitForSelector('#profile-form');
    const tenDaysAgo = new Date(Date.now() - 10 * 86400000).toISOString().slice(0, 10);
    await page.fill('#pf-age', '45');
    await page.selectOption('#pf-sex', 'male');
    await page.selectOption('#pf-diagnosis', 'ORAL-SCC');
    await page.fill('#pf-prior_lines', '2');
    await page.fill('#pf-ecog', '1');
    await page.fill('#pf-last_systemic_therapy', tenDaysAgo);
    // key labs (normal values), as a clinician would enter them or an EHR would supply them
    await page.selectOption('#pf-pregnant_lactating', 'no');
    for (const [k, v] of [['creatinine', '0.9'], ['bilirubin', '0.6'], ['anc', '3.2'], ['platelets', '220'], ['hemoglobin', '13.1']]) await page.fill('#pf-' + k, v);
    await page.click('#run-match');
    await page.waitForSelector('.match-item');
    const likely = await page.locator('.match-item[data-verdict=likely]').count();
    assert.ok(likely >= 1, 'at least one Likely');
    const unlikely = page.locator('.match-item[data-verdict=unlikely]');
    assert.ok(await unlikely.count() >= 1, 'at least one Unlikely');
    const why = await unlikely.locator('.mi-why').allTextContents();
    assert.ok(why.some((w) => /Last systemic anticancer therapy/.test(w)), 'temporal criterion caused Unlikely: ' + why.join(' | '));
    // verdict ordering
    const order = await page.$$eval('.match-item', (els) => els.map((e) => e.dataset.verdict));
    const rank = { likely: 0, possibly: 1, insufficient: 2, unlikely: 3 };
    assert.deepEqual(order, [...order].sort((a, b) => rank[a] - rank[b]));
    await page.locator('.match-item[data-verdict=unlikely] .mi-head').first().click();
    await page.click('#export-profile');
    const json = JSON.parse(await page.textContent('#profile-json-pre'));
    assert.equal(json.answers.age, 45);
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'match-1280.png'), fullPage: true });
  });

  await step('drug page by code and by generic name is the same page', async () => {
    await page.goto(BASE + '#/drug/XR-158');
    const a = await page.getAttribute('[data-drug-id]', 'data-drug-id');
    const rowsA = await page.$$eval('[data-row]', (r) => r.map((x) => x.dataset.row).join());
    await page.goto(BASE + '#/drug/toralimab');
    await page.waitForSelector('[data-drug-id]');
    const b = await page.getAttribute('[data-drug-id]', 'data-drug-id');
    const rowsB = await page.$$eval('[data-row]', (r) => r.map((x) => x.dataset.row).join());
    assert.equal(a, b); assert.equal(rowsA, rowsB); assert.ok(rowsA.length > 0);
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'drug-1280.png'), fullPage: true });
  });

  await step('register: three criteria update plain-language and legacy renderings', async () => {
    await page.goto(BASE + '#/register');
    await page.waitForSelector('#crit-form');
    assert.ok(await page.locator('#checks .ck-err').count() >= 3, 'an inconsistent draft shows errors');
    assert.ok(await page.isDisabled('#submit-record'), 'submit is blocked');
    assert.match(await page.textContent('#checks'), /no site is recruiting/);
    const add = async (concept, setup) => {
      await page.fill('#f-concept', concept);
      await page.dispatchEvent('#f-concept', 'input');
      await setup();
      await page.click('#add-crit');
    };
    await add('Age (age)', async () => { await page.selectOption('#f-operator', '>='); await page.fill('#f-value', '18'); });
    let plain = await page.textContent('#out-plain');
    assert.match(plain, /18 years old or older/);
    await add('Serum creatinine (creatinine)', async () => { await page.selectOption('#f-operator', '<='); await page.fill('#f-value', '1.5'); await page.selectOption('#f-unit', 'x ULN'); });
    await add('Last systemic anticancer therapy (last_systemic_therapy)', async () => { await page.check('input[name=kind][value=must_not]'); await page.fill('#f-within', '14'); });
    plain = await page.textContent('#out-plain');
    const legacy = await page.textContent('#out-legacy');
    assert.match(plain, /1.5 times the upper limit of normal/);
    assert.match(plain, /in the last 14 days/);
    assert.match(legacy, /Exclusion Criteria:\s*\* Last systemic anticancer therapy within 14 days/i);
    assert.equal(await page.locator('#reg-table tbody tr').count(), 3);
    await page.click('#load-legacy');
    await page.waitForSelector('.legacy-messy');
    await page.click('#import-protocol');
    await page.waitForSelector('#checks.checks-ok');
    assert.equal(await page.locator('#reg-table tbody tr').count(), 8, 'protocol criteria imported');
    assert.equal(await page.locator('.site-row').count(), 3, 'protocol sites imported');
    await page.click('#submit-record');
    assert.match(await page.textContent('#submit-note'), /Accepted/);
    await page.selectOption('.site-row select[data-k=status]', 'completed');
    await page.locator('.site-row select[data-k=status]').nth(1).selectOption('completed');
    await page.waitForSelector('#checks.checks-bad');
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'register-1280.png'), fullPage: true });
  });

  await step('comparison page renders both records', async () => {
    await page.goto(BASE + '#/compare');
    await page.waitForSelector('.legacy-col');
    await page.waitForSelector('.structured-col #cmp-table');
    await page.waitForSelector('.bars-table tbody tr');
    assert.ok(await page.locator('.scorecard tbody tr').count() >= 25, 'scorecard rows');
    assert.match(await page.textContent('.finding-grid'), /of/);
    assert.equal(await page.$eval('.cmp-part', (el) => el.querySelector('h2').id), 'sc-h', 'scorecard is the first part');
    assert.ok(await page.locator('.scorecard a.see').count() >= 18, 'scorecard rows link into the pilot');
    if (!NO_SHOTS) await page.screenshot({ path: path.join(SHOTS, 'compare-1280.png'), fullPage: true });
  });

  await step('api and saved pages render', async () => {
    await page.goto(BASE + '#/api');
    await page.waitForSelector('.json');
    await page.goto(BASE + '#/saved');
    await page.waitForSelector('.saved-grid');
  });

  if (!NO_SHOTS) {
    await step('dark theme: surfaces switch and screenshots', async () => {
      const d = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: 'dark' });
      d.on('pageerror', (e) => errors.push(e.message));
      for (const [hash, file, sel] of [['#search--condition--TONGUE-CA', 'dark-search-1280.png', '.results-table'], ['#trial--DEMO-00412--clinician', 'dark-trial-clinician-1280.png', '#sec-elig_table'], ['#compare', 'dark-compare-1280.png', '.scorecard'], ['#register', 'dark-register-1280.png', '#crit-form'], ['#compliance', 'dark-compliance-1280.png', '#comp-table tbody tr'], ['#trial--DEMO-00412', 'dark-trial-patient-1280.png', '.sites-table']]) {
        await d.goto(BASE + hash);
        await d.waitForSelector(sel);
        if (hash === '#register') await d.click('#load-legacy');
        const bg = await d.evaluate(() => getComputedStyle(document.body).backgroundColor);
        assert.equal(bg, 'rgb(14, 19, 25)', 'dark body background');
        await d.screenshot({ path: path.join(SHOTS, file), fullPage: true });
      }
      await d.close();
    });
  }

  await step('no console errors across the run', async () => { assert.deepEqual(errors, []); assert.deepEqual(requests, []); });

  // ---------- mobile (390px) ----------
  if (!NO_SHOTS) {
    const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    m.on('pageerror', (e) => errors.push(e.message));
    const noOverflow = async (label) => {
      const w = await m.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(w <= 391, `${label}: page scrollWidth ${w} > 390`);
    };
    await step('mobile: search uses cards and a filter drawer, no horizontal scroll', async () => {
      await m.goto(BASE + '#/');
      await m.fill('#q', 'tongue cancer'); await m.press('#q', 'Enter');
      await m.waitForSelector('.cards .card');
      assert.ok(await m.isHidden('.results-table'));
      await noOverflow('search');
      await m.screenshot({ path: path.join(SHOTS, 'search-390.png'), fullPage: true });
      await m.click('#filters-open');
      await m.waitForSelector('.facets.open');
      await m.waitForTimeout(250);
      await m.screenshot({ path: path.join(SHOTS, 'search-filters-390.png') });
      await m.click('#filters-close');
    });
    for (const [view, file] of [['patient', 'trial-patient-390.png'], ['clinician', 'trial-clinician-390.png'], ['sponsor', 'trial-sponsor-390.png']]) {
      await step(`mobile: trial ${view} view`, async () => {
        await m.goto(BASE + `#/trial/DEMO-00412?view=${view}`);
        await m.waitForSelector('.trial-main');
        await noOverflow(view);
        await m.screenshot({ path: path.join(SHOTS, file), fullPage: true });
      });
    }
    for (const [hash, file, sel] of [['#/match', 'match-390.png', '#profile-form'], ['#/register', 'register-390.png', '#crit-form'], ['#/drug/XR-158', 'drug-390.png', '.drug-head'], ['#/compare', 'compare-390.png', '.compare-grid'], ['#compliance', 'compliance-390.png', '#comp-table tbody tr'], ['#library', 'library-390.png', '#lib-body tr'], ['#changes', 'changes-390.png', '#feed li'], ['#site--SITE-0001', 'site-390.png', '.drug-trials']]) {
      await step(`mobile: ${hash}`, async () => {
        await m.goto(BASE + hash);
        await m.waitForSelector(sel);
        if (hash === '#/match') { await m.click('#run-match'); await m.waitForSelector('.match-item'); }
        if (hash === '#/register') { await m.click('#load-legacy'); }
        await noOverflow(hash);
        await m.screenshot({ path: path.join(SHOTS, file), fullPage: true });
      });
    }
  }
} finally {
  await browser.close();
  server.kill();
}
const failed = results.filter((r) => r[0] === 'FAIL');
console.log(`\n${results.length - failed.length}/${results.length} smoke steps passed`);
process.exit(failed.length ? 1 : 0);
