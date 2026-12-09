// Change feed (rec. 3.4): what changed and when, so downstream tools stay current without re-downloading everything.
// Events are derived from dated fields on the records.
export const CHANGE_TYPES = {
  status: 'Status change', confirmed: 'Record confirmed', site_confirmed: 'Site confirmed', contact_check: 'Contact check failed',
  registered: 'Trial registered', results: 'Results posted', protocol: 'Protocol version',
};

export function changeFeed(trials, { since = null, types = null, limit = 0 } = {}) {
  const ev = [];
  const push = (date, type, t, detail, extra = {}) => { if (date) ev.push({ date, type, trial_id: t.id, title: t.plain_title, detail, ...extra }); };
  for (const t of trials) {
    t.status_history.forEach((h, i) => {
      const prev = t.status_history[i + 1];
      if (!prev) push(h.date, 'registered', t, 'Record first posted', { to: h.status });
      else push(h.date, 'status', t, h.note || null, { from: prev.status, to: h.status });
    });
    push(t.last_verified, 'confirmed', t, 'Sponsor confirmed status, sites and contacts');
    if (t.protocol) push(t.protocol.date, 'protocol', t, `Protocol version ${t.protocol.version}`);
    if (t.results && t.results.posted_on) push(t.results.posted_on, 'results', t, 'Results posted');
    for (const s of t.sites) {
      if (s.contact_confirmed_on && (s.status === 'recruiting' || s.status === 'not_yet_recruiting')) {
        push(s.contact_confirmed_on, 'site_confirmed', t, `${s.name}: ${s.slots_open == null ? 'slots not reported' : s.slots_open + ' slots open'}${s.waitlist ? ', waitlist open' : ''}`, { site_id: s.site_id });
      }
      if (s.contact_check && s.contact_check.result !== 'ok') {
        push(s.contact_check.checked_on, 'contact_check', t, `${s.name}: ${s.contact_check.result === 'bounced' ? 'email bounced' : 'phone not answered'}; sponsor notified`, { site_id: s.site_id });
      }
    }
  }
  let out = ev.filter((e) => (!since || e.date >= since) && (!types || types.includes(e.type)));
  out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.trial_id.localeCompare(b.trial_id)));
  if (limit) out = out.slice(0, limit);
  return out;
}
