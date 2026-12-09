import { resolveDrug } from '../engine/taxonomy.js';
import { openSlots } from '../engine/search.js';
import { esc, statusBadge, freshnessBadge, slotsText, code } from './components.js';

export function renderDrug(root, route, ctx) {
  const key = route.params[0] || '';
  const d = resolveDrug(key, ctx.drugs);
  if (!d) {
    root.innerHTML = `<div class="wrap"><h1>Drug not found</h1><p>No drug matches <code class="code">${esc(key)}</code>.</p>
      <h2>All drugs</h2><ul class="drug-index">${ctx.drugs.map((x) => `<li><a href="#/drug/${x.id}">${esc(x.generic)}</a> ${x.codes.map(code).join(' ')}</li>`).join('')}</ul></div>`;
    return;
  }
  const trials = ctx.trials.filter((t) => t.drugs.includes(d.id));
  const aliasNote = key.toLowerCase() !== d.id ? `<p class="alias-note" role="status">You opened <code class="code">${esc(key)}</code>. It resolves to the same registry entry as <strong>${esc(d.generic)}</strong>.</p>` : '';
  root.innerHTML = `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Search</a> › Drugs › <span>${esc(d.generic)}</span></nav>
    ${aliasNote}
    <header class="page-head drug-head" data-drug-id="${d.id}">
      <p class="eyebrow">Drug registry entry · one page per drug</p>
      <h1>${esc(d.generic)}</h1>
      <p class="lede">${esc(d.class)}</p>
    </header>
    <div class="drug-layout">
      <section class="panel" aria-labelledby="ids-h"><h2 class="panel-title" id="ids-h">Identifiers</h2>
        <dl class="kv">
          <dt>Registry ID</dt><dd>${code(d.id)}</dd>
          <dt>Generic name</dt><dd>${esc(d.generic)}</dd>
          <dt>Development codes</dt><dd>${d.codes.map((c) => `<a href="#/drug/${encodeURIComponent(c)}">${code(c)}</a>`).join(' ')}</dd>
          <dt>Brand name</dt><dd>${d.brand ? esc(d.brand) : '<span class="muted">None</span>'}</dd>
          <dt>Other names</dt><dd>${d.synonyms.length ? d.synonyms.map(esc).join(', ') : '<span class="muted">None</span>'}</dd>
        </dl>
        <p class="hint">Any of these identifiers opens this page. Trials reference the registry ID, so a search for a code and a search for the generic name return the same trials.</p>
      </section>
      <section class="panel" aria-labelledby="mech-h"><h2 class="panel-title" id="mech-h">What it does</h2>
        <p>${esc(d.mechanism)}</p>
        <dl class="kv"><dt>Class</dt><dd>${esc(d.class)}</dd>
          <dt>Approval status</dt><dd><span class="badge ${d.approval_status.startsWith('Approved') ? 'badge-ok' : 'badge-info'}">${esc(d.approval_status)}</span></dd>
          <dt>Approved for</dt><dd>${d.is_approved_for.length ? d.is_approved_for.map((c) => `${esc(ctx.conditionByCode[c].label)} ${code(c)}`).join('<br>') : '<span class="muted">Not approved for any condition (investigational)</span>'}</dd></dl>
      </section>
    </div>
    <section aria-labelledby="dt-h" class="drug-trials">
      <h2 id="dt-h">Every trial of ${esc(d.generic)} <span class="muted">(${trials.length}, all statuses)</span></h2>
      <div class="table-wrap"><table class="results-table">
        <thead><tr><th scope="col">Trial</th><th scope="col">Condition</th><th scope="col">Phase</th><th scope="col">Status</th><th scope="col" class="num">Slots</th><th scope="col">Last verified</th></tr></thead>
        <tbody>${trials.map((t) => `<tr data-row="${t.id}"><td class="col-title"><a href="#/trial/${t.id}">${esc(t.plain_title)}</a><div class="row-meta">${code(t.id)}</div></td>
          <td>${t.conditions.map((c) => esc(ctx.conditionByCode[c].label)).join('; ')}</td><td class="nowrap">${esc(t.phase)}</td>
          <td>${statusBadge(t.status)}</td><td class="num">${slotsText(openSlots(t))}</td><td>${freshnessBadge(t.last_verified, ctx.today, { status: t.status })}</td></tr>`).join('')}</tbody>
      </table></div>
    </section></div>`;
}
