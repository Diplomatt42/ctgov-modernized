// Builders used by the trial data files so the dataset stays readable. Dates are stored relative to
// "today" so the demo never goes stale by itself. Sites come from the site registry (data/sites.js).
import { siteById, siteByName } from './sites.js';
import { investigatorById } from './investigators.js';
import { PROCEDURES } from './vocab.js';

const DAY = 86400000;
export const TODAY = new Date();
export function daysAgo(n) {
  const d = new Date(TODAY.getTime() - n * DAY);
  return d.toISOString().slice(0, 10);
}

const OPEN = new Set(['recruiting', 'not_yet_recruiting']);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let siteCalls = 0;

function siteEntry(reg, status, slots_open, o = {}) {
  siteCalls += 1;
  const open = OPEN.has(status);
  let contact = null;
  if (Array.isArray(o.contact)) {
    const name = o.contact[0];
    const staff = reg.staff.find((s) => s.name === name);
    contact = staff ? { ...staff, role: o.contact[1] || staff.role }
      : { name, role: o.contact[1], phone: reg.phone, email: `${slug(name.replace(/^Dr\. /, '').replace(/, RN$/, '')).replace(/-/g, '.')}@${slug(reg.name)}.example.org` };
  } else if (open && o.contact !== null) {
    contact = reg.staff[siteCalls % reg.staff.length]; // every open site must list a working contact (rec. 1.3)
  }
  const confirmed = o.confirmed ?? (open ? 2 + ((siteCalls * 7) % 24) : null);
  // a principal investigator named as the contact is also the site's investigator of record
  const piContact = contact && /principal investigator/i.test(contact.role || '') ? reg.investigators.find((id) => investigatorById[id].name === contact.name) : null;
  const invId = o.inv || piContact || reg.investigators[siteCalls % reg.investigators.length];
  if (!investigatorById[invId]) throw new Error('Unknown investigator ' + invId);
  const check = o.check || 'ok';
  return {
    site_id: reg.id, name: reg.name, city: reg.city, state: reg.state, lat: reg.lat, lng: reg.lng, status,
    slots_open: slots_open === undefined ? null : slots_open,
    waitlist: o.waitlist ?? null,
    investigator_id: invId, investigator_name: investigatorById[invId].name,
    contact_name: contact ? contact.name : null, contact_role: contact ? contact.role : null,
    contact_phone: contact ? contact.phone : null, contact_email: contact ? contact.email : null,
    contact_confirmed_on: confirmed == null ? null : daysAgo(confirmed),
    // automated contact check (rec. 1.4): ok | bounced | no_answer
    contact_check: contact ? { result: check, checked_on: daysAgo(check === 'ok' ? Math.min(confirmed ?? 3, 1 + (siteCalls % 6)) : 3 + (siteCalls % 9)) } : null,
  };
}

/**
 * V2 site builder: at('SITE-0012', 'recruiting', 3, { waitlist, inv, contact, confirmed, check })
 *   slots: integer, or null when the site has not reported.
 *   waitlist: true | false | null (optional).   inv: 'INV-0007' (optional; defaults to an investigator at the site).
 *   contact: ['Name', 'Role'] to override, or null for no contact (closed sites only).
 *   confirmed: days since the site confirmed status, slots and contact (default: within the last 25 days for open sites).
 *   check: 'ok' (default) | 'bounced' | 'no_answer' — result of the automated contact check.
 */
export function at(siteId, status, slots_open, opts = {}) {
  const reg = siteById[siteId];
  if (!reg) throw new Error('Unknown site ' + siteId);
  return siteEntry(reg, status, slots_open, opts);
}

/** V1-style site builder, kept for the original 36 trials: site(cityKey, name, status, slots, [contact, role], confirmedDaysAgo) */
export function site(cityKey, name, status, slots_open, contact, confirmedDaysAgo) {
  const reg = siteByName[name];
  if (!reg || reg.city_key !== cityKey) throw new Error(`Site not in registry: ${name} (${cityKey})`);
  return siteEntry(reg, status, slots_open, { contact: contact || undefined, confirmed: confirmedDaysAgo ?? undefined });
}

// Criterion builders.
let n = 0;
export function crit(kind, concept, operator, value, extra = {}) {
  n += 1;
  const out = { id: extra.id || `EC-${String(n).padStart(4, '0')}`, category: extra.category, kind, concept };
  if (operator !== undefined && operator !== null) out.operator = operator;
  if (value !== undefined && value !== null) out.value = value;
  for (const k of ['value2', 'unit', 'temporal', 'applies_to', 'technical', 'plain', 'note']) if (extra[k] !== undefined) out[k] = extra[k];
  return out;
}
export const must = (concept, op, value, extra) => crit('must', concept, op, value, extra);
export const mustNot = (concept, op, value, extra) => crit('must_not', concept, op, value, extra);

// history: [['recruiting', 400, 'note'], ['not_yet_recruiting', 520]] → dated entries, newest first
export function history(pairs) {
  return pairs.map(([status, ago, note]) => ({ date: daysAgo(ago), status, note: note || null }));
}

/**
 * Structured schedule of visits and procedures (rec. 3.3).
 * schedule({ weeks: 24, visits: 12, remote: 2, hours: 3, overnights: 0, procedures: { infusion: 8, ct_scan: 3, blood_draw: 12 } })
 */
export function schedule({ weeks, visits, remote = 0, hours, overnights = 0, procedures = {} }) {
  for (const k of Object.keys(procedures)) if (!PROCEDURES[k]) throw new Error('Unknown procedure ' + k);
  return { duration_weeks: weeks, clinic_visits: visits, remote_visits: remote, typical_visit_hours: hours, overnight_stays: overnights,
    procedures: Object.entries(procedures).map(([code, count]) => ({ code, count })) };
}

/** When the first participant enrolled and when the trial was registered (both in days ago). */
export function registration(firstEnrolledDaysAgo, registeredDaysAgo) {
  return { first_enrolled_on: firstEnrolledDaysAgo == null ? null : daysAgo(firstEnrolledDaysAgo), registered_on: daysAgo(registeredDaysAgo) };
}
/** Protocol the record was built from; `complete` = sponsor attests the criteria list is the full protocol list (rec. 2.2). */
export function protocol(version, datedDaysAgo, complete = true) {
  return { version, date: daysAgo(datedDaysAgo), criteria_complete: complete };
}
/** Results posting for finished trials: results(postedDaysAgo) or results(null) when not posted. */
export function results(postedDaysAgo) {
  return { posted_on: postedDaysAgo == null ? null : daysAgo(postedDaysAgo) };
}
