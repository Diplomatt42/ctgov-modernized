// Public compliance dashboard (rec. 4.1).
import { sponsorCompliance, registryTotals, REGISTRATION_GRACE_DAYS } from '../engine/compliance.js';
import { CYCLE_DAYS, UNVERIFIED_DAYS } from '../engine/freshness.js';
import { esc, code, SPONSOR_TYPE_LABEL } from './components.js';

let sortKey = 'flags'; let sortDir = -1;

export function renderCompliance(root, route, ctx) {
  const rows = sponsorCompliance(ctx.trials, ctx.sponsors, ctx.today);
  const T = registryTotals(rows);
  const flags = (r) => r.overdue + r.unverified + r.contacts + r.late_registration + r.results_overdue;
  const val = { name: (r) => r.sponsor.name.toLowerCase(), trials: (r) => r.trials, cycle: (r) => r.on_cycle_pct ?? -1, overdue: (r) => r.overdue, unverified: (r) => r.unverified,
    contacts: (r) => r.contacts, late: (r) => r.late_registration, results: (r) => r.results_overdue, flags };
  const n = (x, bad = true) => (x ? `<span class="${bad ? 'n-bad' : ''} tnum">${x}</span>` : '<span class="muted tnum">0</span>');
  const tile = (v, label, cls = '') => `<div class="tile ${cls}"><span class="tile-n">${v}</span><span>${label}</span></div>`;
  const draw = () => {
    const list = [...rows].sort((a, b) => { const A = val[sortKey](a); const B = val[sortKey](b); return (A < B ? -1 : A > B ? 1 : 0) * sortDir || a.sponsor.name.localeCompare(b.sponsor.name); });
    const th = (k, label, cls = '') => `<th scope="col" class="${cls}" aria-sort="${sortKey === k ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'}"><button class="th-sort" data-sort="${k}">${label}${sortKey === k ? (sortDir === 1 ? ' ↑' : ' ↓') : ''}</button></th>`;
    root.querySelector('#comp-table').innerHTML = `<thead><tr>${th('name', 'Sponsor')}${th('trials', 'Trials', 'num')}${th('cycle', 'Confirmed on cycle', 'num')}${th('overdue', 'Overdue', 'num')}${th('unverified', 'Unverified', 'num')}${th('contacts', 'Failed contacts', 'num')}${th('late', 'Late registration', 'num')}${th('results', 'Results overdue', 'num')}</tr></thead>
      <tbody>${list.map((r) => `<tr data-sponsor="${r.sponsor.id}">
        <th scope="row"><a href="#search--sponsor--${r.sponsor.id}">${esc(r.sponsor.name)}</a><div class="row-meta">${code(r.sponsor.id)} ${esc(SPONSOR_TYPE_LABEL[r.sponsor.type])}</div>
          ${r.flagged.length ? `<details class="sub-details"><summary>${r.flagged.length} flagged ${r.flagged.length === 1 ? 'record' : 'records'}</summary><ul class="flag-list">${r.flagged.map((f) => `<li><a href="#trial--${f.trial.id}--sponsor">${esc(f.trial.id)}</a> ${f.issues.map((i) => esc(i.detail)).join('; ')}</li>`).join('')}</ul></details>` : ''}</th>
        <td class="num tnum">${r.trials}</td>
        <td class="num">${r.on_cycle_pct == null ? '<span class="muted">no open trials</span>' : `<span class="tnum ${r.on_cycle_pct < 60 ? 'n-bad' : ''}">${r.on_cycle_pct}%</span><div class="mini-bar ${r.on_cycle_pct < 60 ? 'mb-bad' : ''}"><span style="width:${r.on_cycle_pct}%"></span></div><span class="hint">${r.confirmed} of ${r.open} open</span>`}</td>
        <td class="num">${n(r.overdue)}</td><td class="num">${n(r.unverified)}</td><td class="num">${n(r.contacts)}</td><td class="num">${n(r.late_registration)}</td>
        <td class="num">${n(r.results_overdue)}${r.results_due ? `<span class="hint">of ${r.results_due} due</span>` : ''}</td></tr>`).join('')}</tbody>`;
    root.querySelectorAll('#comp-table [data-sort]').forEach((b) => { b.onclick = () => { if (sortKey === b.dataset.sort) sortDir = -sortDir; else { sortKey = b.dataset.sort; sortDir = b.dataset.sort === 'name' ? 1 : -1; } draw(); }; });
  };
  root.innerHTML = `<div class="wrap">
    <header class="page-head"><h1>Compliance</h1>
      <p class="lede">A public record, per sponsor, of what is on time and what is overdue. It is computed from the same dated fields the registry already holds, so it costs little to run and needs no new reporting.</p></header>
    <div class="tiles">
      ${tile(`${T.on_cycle_pct}%`, `of ${T.open} open trials confirmed in the last ${CYCLE_DAYS} days`)}
      ${tile(T.overdue, 'confirmations overdue', T.overdue ? 'tile-warn' : '')}
      ${tile(T.unverified, `unverified records (over ${UNVERIFIED_DAYS} days)`, T.unverified ? 'tile-bad' : '')}
      ${tile(T.contacts, 'open-site contacts that failed a check', T.contacts ? 'tile-bad' : '')}
      ${tile(T.late_registration, `registered >${REGISTRATION_GRACE_DAYS} days after enrollment`, T.late_registration ? 'tile-warn' : '')}
      ${tile(`${T.results_overdue} of ${T.results_due}`, 'finished trials with results overdue', T.results_overdue ? 'tile-bad' : '')}
    </div>
    <div class="table-wrap"><table class="comp-table" id="comp-table"><caption class="sr-only">Compliance by sponsor. Column headers sort the table.</caption></table></div>
    <div class="panel"><h2 class="panel-title">How each column is worked out</h2>
      <dl class="kv">
        <dt>Confirmed on cycle</dt><dd>Share of the sponsor's open trials (recruiting, not yet recruiting, or suspended) confirmed in the last ${CYCLE_DAYS} days.</dd>
        <dt>Overdue</dt><dd>Open trials last confirmed ${CYCLE_DAYS + 1} to ${UNVERIFIED_DAYS} days ago.</dd>
        <dt>Unverified</dt><dd>Open trials not confirmed for more than ${UNVERIFIED_DAYS} days, or never. These carry a public flag.</dd>
        <dt>Failed contacts</dt><dd>Open sites whose contact email bounced or whose phone was not answered in the automated check.</dd>
        <dt>Late registration</dt><dd>Trials registered more than ${REGISTRATION_GRACE_DAYS} days after the first participant enrolled.</dd>
        <dt>Results overdue</dt><dd>Finished trials with no results posted 12 months after they ended.</dd>
      </dl>
      <p class="hint">All sponsors and figures are fictional. The deadlines used here are this demo's settings, not statements of current law.</p></div>
  </div>`;
  draw();
}
