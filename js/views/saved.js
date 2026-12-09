import { persisted, persist, searchState } from '../store.js';
import { esc, statusBadge, freshnessBadge, code } from './components.js';

export function renderSaved(root, route, ctx) {
  const draw = () => {
    const trials = persisted.savedTrials.map((id) => ctx.trialById[id]).filter(Boolean);
    root.innerHTML = `<div class="wrap">
      <header class="page-head"><h1>Saved</h1><p class="lede">Stored in this browser only (localStorage). Alerts are a mock: a real registry would notify you when status, slots, sites or eligibility change.</p></header>
      <div class="saved-grid">
      <section class="panel" aria-labelledby="ss-h"><h2 class="panel-title" id="ss-h">Saved searches (${persisted.savedSearches.length})</h2>
        ${persisted.savedSearches.length ? `<ul class="saved-list">${persisted.savedSearches.map((s, i) => `<li>
          <div><strong>${esc(s.name)}</strong><div class="hint">Saved ${esc(s.created)}</div></div>
          <div class="saved-actions"><button class="btn btn-sm" data-run="${i}">Run</button>
          <label class="check small"><input type="checkbox" data-alert="${i}" ${s.alert ? 'checked' : ''}> Weekly alert</label>
          <button class="btn btn-ghost btn-sm" data-del-s="${i}" aria-label="Delete saved search">Delete</button></div></li>`).join('')}</ul>` : '<p class="muted">No saved searches yet. Use “Save search” on the search page.</p>'}
      </section>
      <section class="panel" aria-labelledby="st-h"><h2 class="panel-title" id="st-h">Saved trials (${trials.length})</h2>
        ${trials.length ? `<ul class="saved-list">${trials.map((t) => `<li><div><a href="#/trial/${t.id}">${esc(t.plain_title)}</a><div>${code(t.id)} ${statusBadge(t.status)} ${freshnessBadge(t.last_verified, ctx.today, { status: t.status })}</div></div>
          <div class="saved-actions"><label class="check small"><input type="checkbox" data-talert="${t.id}" ${persisted.alerts[t.id] ? 'checked' : ''}> Alert on change</label>
          <button class="btn btn-ghost btn-sm" data-del-t="${t.id}">Remove</button></div></li>`).join('')}</ul>` : '<p class="muted">No saved trials yet. Use “Save trial” on any trial page.</p>'}
      </section></div></div>`;
    root.querySelectorAll('[data-run]').forEach((b) => { b.onclick = () => { Object.assign(searchState, persisted.savedSearches[+b.dataset.run].state); location.hash = '#search'; }; });
    root.querySelectorAll('[data-alert]').forEach((b) => { b.onchange = () => { persisted.savedSearches[+b.dataset.alert].alert = b.checked; persist(); }; });
    root.querySelectorAll('[data-del-s]').forEach((b) => { b.onclick = () => { persisted.savedSearches.splice(+b.dataset.delS, 1); persist(); draw(); }; });
    root.querySelectorAll('[data-talert]').forEach((b) => { b.onchange = () => { persisted.alerts[b.dataset.talert] = b.checked; persist(); }; });
    root.querySelectorAll('[data-del-t]').forEach((b) => { b.onclick = () => { persisted.savedTrials = persisted.savedTrials.filter((x) => x !== b.dataset.delT); persist(); draw(); }; });
  };
  draw();
}
