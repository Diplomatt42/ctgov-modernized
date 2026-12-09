// Common criteria library (rec. 2.5): a shared, versioned set of criteria that sponsors pick from.
import { LIBRARY_VERSION, CATEGORIES } from '../../data/concepts.js';
import { esc, code, CATEGORY_LABEL, dataNav } from './components.js?v=4';
import { unitSymbol, plainText, ruleText } from '../engine/render.js';

const PHRASINGS = [
  'Women who are pregnant or breastfeeding', 'Pregnant or lactating females', 'Female subjects who are pregnant, nursing, or planning pregnancy',
  'Positive serum β-hCG at screening', 'WOCBP with a positive pregnancy test', 'Pregnancy or breast-feeding',
  'Patients who are pregnant or intend to become pregnant during the study', 'Lactating women; women of childbearing potential not using contraception',
];

export function renderLibrary(root, route, ctx) {
  const use = {}; const example = {};
  for (const t of ctx.trials) for (const c of t.eligibility) { (use[c.concept] ||= new Set()).add(t.id); example[c.concept] ||= c; }
  const rows = ctx.conceptsList.map((c) => ({ c, n: use[c.code] ? use[c.code].size : 0 })).sort((a, b) => b.n - a.n || a.c.label.localeCompare(b.c.label));
  const totalCrit = ctx.trials.reduce((a, t) => a + t.eligibility.length, 0);
  const used = rows.filter((r) => r.n).length;
  const preg = example.pregnant_lactating;
  let cat = route.query.cat || '';
  const draw = () => {
    const list = rows.filter((r) => !cat || r.c.category === cat);
    root.querySelector('#lib-body').innerHTML = list.map(({ c, n }) => `<tr>
      <td><strong>${esc(c.label)}</strong> ${code(c.code)}<div class="hint">${esc(c.question)}</div></td>
      <td><span class="cat cat-${c.category}">${esc(CATEGORY_LABEL[c.category])}</span></td>
      <td class="nowrap">${esc(c.answer_type)}${c.unit && c.answer_type === 'number' ? ` · ${esc(unitSymbol(c.unit))}` : ''}</td>
      <td class="num"><span class="tnum">${n}</span><div class="mini-bar"><span style="width:${((100 * n) / ctx.trials.length).toFixed(0)}%"></span></div></td>
      <td>${example[c.code] ? `<code class="code rule">${esc(ruleText(example[c.code]))}</code><div class="hint">${esc(plainText(example[c.code], ctx))}</div>` : '<span class="muted">Not used yet</span>'}</td></tr>`).join('');
    root.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
  };
  root.innerHTML = `<div class="wrap">
    ${dataNav('library')}
    <header class="page-head"><h1>Criteria library</h1>
      <p class="lede">A shared, versioned list of the criteria that recur across trials. Sponsors pick from it when they register, so the same rule is written the same way everywhere, and one patient answer serves every trial that asks.</p></header>
    <div class="tiles">
      <div class="tile"><span class="tile-n">v${esc(LIBRARY_VERSION)}</span><span>library version</span></div>
      <div class="tile"><span class="tile-n">${ctx.conceptsList.length}</span><span>concepts</span></div>
      <div class="tile"><span class="tile-n">${totalCrit.toLocaleString()}</span><span>criteria across ${ctx.trials.length} demo trials</span></div>
      <div class="tile"><span class="tile-n">${used}</span><span>concepts cover all of them</span></div>
    </div>
    <section class="panel"><h2 class="panel-title">One concept replaces many phrasings</h2>
      <div class="render-pair">
        <div><h3 class="col-h">Free text (illustrative variants)</h3><ul class="plain-list legacy-list">${PHRASINGS.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <p class="hint">An analysis of about 8,500 cancer trials found more than 1,000 ways of writing this one rule.</p></div>
        <div><h3 class="col-h">Library entry</h3>
          <p><strong>Pregnant or breastfeeding</strong> ${code('pregnant_lactating')}</p>
          ${preg ? `<p><code class="code rule">${esc(ruleText(preg))}</code></p><p>${esc(plainText(preg, ctx))}</p>` : ''}
          <p class="hint">Used by ${use.pregnant_lactating ? use.pregnant_lactating.size : 0} of ${ctx.trials.length} demo trials, each with its own protocol wording kept beside the row.</p></div>
      </div></section>
    <div class="filter-row" role="group" aria-label="Filter by category">
      <button class="btn btn-sm" data-cat="" aria-pressed="true">All</button>
      ${CATEGORIES.map((k) => `<button class="btn btn-sm" data-cat="${k}" aria-pressed="false">${esc(CATEGORY_LABEL[k])}</button>`).join('')}
    </div>
    <div class="table-wrap"><table class="lib-table">
      <caption class="sr-only">Concepts in the criteria library with how many demo trials use each</caption>
      <thead><tr><th scope="col">Concept and patient question</th><th scope="col">Category</th><th scope="col">Answer</th><th scope="col" class="num">Trials using it</th><th scope="col">Example rule</th></tr></thead>
      <tbody id="lib-body"></tbody></table></div>
    <p class="hint">In a live registry the library would be maintained with standards bodies and patient groups, and each version would be kept so older records stay readable.</p>
  </div>`;
  root.querySelectorAll('[data-cat]').forEach((b) => { b.onclick = () => { cat = b.dataset.cat; draw(); }; });
  draw();
}
