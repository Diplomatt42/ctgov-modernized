// Change feed (rec. 3.4).
import { changeFeed, CHANGE_TYPES } from '../engine/changes.js';
import { daysAgo } from '../../data/build.js';
import { esc, code, fmtDate, STATUS_LABEL, dataNav } from './components.js';

export function renderChanges(root, route, ctx) {
  const state = { days: 30, types: new Set(Object.keys(CHANGE_TYPES)) };
  const draw = () => {
    const since = daysAgo(state.days);
    const ev = changeFeed(ctx.trials, { since, types: [...state.types] });
    const shown = ev.slice(0, 200);
    root.querySelector('#feed-count').textContent = `${ev.length.toLocaleString()} changes since ${fmtDate(since)}`;
    root.querySelector('#feed').innerHTML = shown.map((e) => `<li><time datetime="${e.date}">${fmtDate(e.date)}</time><span class="feed-type ft-${e.type}">${esc(CHANGE_TYPES[e.type])}</span>
      <span class="feed-d"><a href="#trial--${e.trial_id}">${esc(e.trial_id)}</a> ${e.type === 'status' ? `${esc(STATUS_LABEL[e.from])} → ${esc(STATUS_LABEL[e.to])}${e.detail ? ` · ${esc(e.detail)}` : ''}` : esc(e.detail || '')}
      <span class="hint">${esc(e.title)}</span></span></li>`).join('') + (ev.length > shown.length ? `<li class="muted">…and ${ev.length - shown.length} more (use the API to page through them)</li>` : '');
    const sample = ev.slice(0, 3).map(({ title, ...rest }) => rest);
    root.querySelector('#feed-json').textContent = JSON.stringify({ since, count: ev.length, next: ev.length > 3 ? `/v1/changes?since=${since}&after=${ev[2].date}` : null, changes: sample }, null, 2);
    root.querySelector('#feed-url').textContent = `/v1/changes?since=${since}`;
  };
  root.innerHTML = `<div class="wrap">
    ${dataNav('changes')}
    <header class="page-head"><h1>Change feed</h1>
      <p class="lede">What changed and when. A matching tool or health record system asks for changes since its last visit, so it stays current without downloading the whole registry again.</p></header>
    <div class="feed-layout">
      <section aria-labelledby="feed-h">
        <div class="filter-row"><label class="inline-select">Period <select id="feed-days"><option value="7">Last 7 days</option><option value="30" selected>Last 30 days</option><option value="90">Last 90 days</option><option value="365">Last 12 months</option></select></label>
          <span class="filter-row" role="group" aria-label="Change types">${Object.entries(CHANGE_TYPES).map(([k, l]) => `<button class="btn btn-sm" data-type="${k}" aria-pressed="true">${esc(l)}</button>`).join('')}</span></div>
        <h2 id="feed-h" class="panel-title"><span id="feed-count"></span></h2>
        <ol class="feed feed-full" id="feed"></ol>
      </section>
      <aside class="panel"><h2 class="panel-title">GET ${code('')}<code class="code" id="feed-url"></code></h2>
        <pre class="json" id="feed-json" tabindex="0"></pre>
        <p class="hint">Events are derived from dated fields on each record: status history, sponsor and site confirmations, contact checks, protocol versions and results posting.</p></aside>
    </div></div>`;
  root.querySelector('#feed-days').onchange = (e) => { state.days = Number(e.target.value); draw(); };
  root.querySelectorAll('[data-type]').forEach((b) => { b.onclick = () => {
    const k = b.dataset.type; if (state.types.has(k)) state.types.delete(k); else state.types.add(k);
    b.setAttribute('aria-pressed', String(state.types.has(k))); draw();
  }; });
  draw();
}
