// One page per research site and per investigator, keyed by a persistent ID (rec. 1.6).
import { esc, statusBadge, freshnessBadge, slotsText, code, contactCheck } from './components.js';
import { siteMap } from './map.js';

const TYPE = { academic: 'Academic medical center', community: 'Community hospital or clinic', clinic: 'Specialty research clinic', children: "Children's hospital", veterans: 'Veterans health center', phase1: 'Phase 1 research unit' };
const SMALL_N = 20;

export function renderSite(root, route, ctx) {
  const st = ctx.siteById[route.params[0]];
  if (!st) { root.innerHTML = `<div class="wrap"><h1>Site not found</h1><p><a href="#search">Back to search</a></p></div>`; return; }
  const rows = ctx.trials.flatMap((t) => t.sites.filter((s) => s.site_id === st.id).map((s) => ({ t, s })));
  const order = { recruiting: 0, not_yet_recruiting: 1, active_not_recruiting: 2, suspended: 3, completed: 4, closed: 5 };
  rows.sort((a, b) => order[a.s.status] - order[b.s.status]);
  const open = rows.filter((r) => r.s.status === 'recruiting');
  const slots = open.reduce((a, r) => a + (r.s.slots_open || 0), 0);
  const p = st.performance; const small = p.participants_3y < SMALL_N;
  const invs = st.investigators.map((id) => ctx.investigatorById[id]);
  root.innerHTML = `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#search">Search</a> › Sites › <span>${esc(st.id)}</span></nav>
    <header class="page-head">
      <p class="eyebrow">Site registry entry · one persistent ID per research site</p>
      <h1>${esc(st.name)}</h1>
      <p class="lede">${code(st.id)} · ${esc(TYPE[st.type])} · ${esc(st.city)}, ${esc(st.state)}</p>
    </header>
    <div class="drug-layout">
      <section class="panel" aria-labelledby="sid-h"><h2 class="panel-title" id="sid-h">Identity</h2>
        <dl class="kv">
          <dt>Site ID</dt><dd>${code(st.id)}</dd>
          <dt>Research office</dt><dd class="mono-s">${esc(st.phone)}</dd>
          <dt>Also written as</dt><dd>${st.aliases.length ? st.aliases.map((a) => `<span class="syn-item">${esc(a)}</span>`).join(' ') : '<span class="muted">No other spellings on file</span>'}</dd>
          <dt>Open now</dt><dd>${open.length} recruiting ${open.length === 1 ? 'trial' : 'trials'} · ${slots} open ${slots === 1 ? 'slot' : 'slots'}</dd>
        </dl>
        <p class="hint">Today a site's name is typed as free text in every record, so one hospital appears under many spellings. With an ID, every spelling above resolves to this page, and all of the site's trials are in one list.</p>
      </section>
      <section class="panel" aria-labelledby="perf-h"><h2 class="panel-title" id="perf-h">Site performance, last 3 years</h2>
        ${small ? `<p class="attest attest-warn">Not shown. This site enrolled fewer than ${SMALL_N} participants in the period, so rates would be unreliable and could identify people.</p>
          <dl class="kv"><dt>Trials hosted</dt><dd class="tnum">${p.trials_3y}</dd></dl>`
        : `<div class="tiles tiles-5">
            <div class="tile"><span class="tile-n">${p.trials_3y}</span><span>trials hosted</span></div>
            <div class="tile"><span class="tile-n">${p.participants_3y.toLocaleString()}</span><span>participants enrolled</span></div>
            <div class="tile"><span class="tile-n">${p.median_startup_days} d</span><span>median time to first enrollment</span></div>
            <div class="tile"><span class="tile-n">${p.enrolled_per_month}</span><span>enrolled per trial per month</span></div>
            <div class="tile"><span class="tile-n">${p.retention_pct}%</span><span>participants who completed</span></div></div>`}
        <p class="hint">Fictional figures. Site-level performance becomes possible only once sites have IDs. Small numbers are suppressed.</p>
      </section>
    </div>
    <section class="panel" aria-labelledby="inv-h"><h2 class="panel-title" id="inv-h">Investigators at this site</h2>
      <ul class="inv-list">${invs.map((i) => `<li><a href="#investigator--${i.id}">${esc(i.name)}</a> ${code(i.id)} <span class="hint inline">${esc(i.specialty)}</span></li>`).join('')}</ul></section>
    <section aria-labelledby="st-h" class="drug-trials">
      <h2 id="st-h">Every trial at this site <span class="muted">(${rows.length}, all statuses)</span></h2>
      ${rows.length ? `<div class="table-wrap"><table class="results-table">
        <thead><tr><th scope="col">Trial</th><th scope="col">Site status</th><th scope="col" class="num">Slots here</th><th scope="col">Contact</th><th scope="col">Site confirmed</th></tr></thead>
        <tbody>${rows.map(({ t, s }) => `<tr data-row="${t.id}"><td class="col-title"><a href="#trial--${t.id}">${esc(t.plain_title)}</a><div class="row-meta">${code(t.id)} ${esc(t.phase)}</div></td>
          <td>${statusBadge(s.status)}</td><td class="num">${s.status === 'recruiting' ? slotsText(s.slots_open, s.waitlist) : '<span class="muted">—</span>'}</td>
          <td>${s.contact_name ? `${esc(s.contact_name)}<div class="hint mono-s">${esc(s.contact_phone)}</div>${s.status === 'recruiting' || s.status === 'not_yet_recruiting' ? contactCheck(s.contact_check) : ''}` : '<span class="muted">—</span>'}</td>
          <td>${s.contact_confirmed_on && (s.status === 'recruiting' || s.status === 'not_yet_recruiting') ? freshnessBadge(s.contact_confirmed_on, ctx.today, { status: s.status }) : '<span class="muted">—</span>'}</td></tr>`).join('')}</tbody>
      </table></div>` : '<p class="muted">No demo trials list this site.</p>'}
    </section>
    ${siteMap([{ ...st, status: open.length ? 'recruiting' : 'closed' }])}
  </div>`;
}

export function renderInvestigator(root, route, ctx) {
  const inv = ctx.investigatorById[route.params[0]];
  if (!inv) { root.innerHTML = `<div class="wrap"><h1>Investigator not found</h1><p><a href="#search">Back to search</a></p></div>`; return; }
  const st = ctx.siteById[inv.site_id];
  const rows = ctx.trials.flatMap((t) => t.sites.filter((s) => s.investigator_id === inv.id).map((s) => ({ t, s })));
  root.innerHTML = `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#search">Search</a> › Investigators › <span>${esc(inv.id)}</span></nav>
    <header class="page-head"><p class="eyebrow">Investigator registry entry · one persistent ID per investigator</p>
      <h1>${esc(inv.name)}</h1><p class="lede">${code(inv.id)} · ${esc(inv.specialty)} · <a href="#site--${st.id}">${esc(st.name)}</a>, ${esc(st.city)}, ${esc(st.state)}</p>
      <p class="hint">A fictional person. An investigator ID follows the person across trials and sites, the way a site ID follows the hospital.</p></header>
    <section aria-labelledby="it-h" class="drug-trials"><h2 id="it-h">Trials this investigator leads at a site <span class="muted">(${rows.length})</span></h2>
      ${rows.length ? `<div class="table-wrap"><table class="results-table"><thead><tr><th scope="col">Trial</th><th scope="col">Site</th><th scope="col">Site status</th><th scope="col" class="num">Slots</th></tr></thead>
        <tbody>${rows.map(({ t, s }) => `<tr><td class="col-title"><a href="#trial--${t.id}">${esc(t.plain_title)}</a><div class="row-meta">${code(t.id)}</div></td><td><a href="#site--${s.site_id}">${esc(s.name)}</a></td><td>${statusBadge(s.status)}</td><td class="num">${s.status === 'recruiting' ? slotsText(s.slots_open, s.waitlist) : '<span class="muted">—</span>'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No demo trials list this investigator.</p>'}
    </section></div>`;
}
