// Freshness is data, not decoration. V2 follows the recommended monthly re-confirmation cycle (rec. 1.2):
// open trials are confirmed by the sponsor every 30 days; a record that misses the cycle is "overdue",
// and one not confirmed for 90 days (or never) is flagged publicly as "unverified".
const DAY = 86400000;
export const CYCLE_DAYS = 30;
export const UNVERIFIED_DAYS = 90;
export const OPEN_STATUSES = ['recruiting', 'not_yet_recruiting'];
const NEEDS_CONFIRMATION = new Set(['recruiting', 'not_yet_recruiting', 'suspended']);

export function daysBetween(isoDate, today = new Date()) {
  if (!isoDate) return null;
  const d = new Date(isoDate + (isoDate.length === 10 ? 'T00:00:00' : ''));
  const t = new Date(today); t.setHours(0, 0, 0, 0);
  return Math.round((t - d) / DAY);
}

/**
 * level: 'fresh' (confirmed this cycle) | 'aging' (confirmation overdue) | 'stale' (unverified) |
 *        'unknown' (never confirmed) | 'closed' (trial no longer open; no confirmation duty)
 */
export function freshness(lastVerified, today = new Date(), status = 'recruiting') {
  const days = daysBetween(lastVerified, today);
  const known = !(days === null || Number.isNaN(days));
  if (!NEEDS_CONFIRMATION.has(status)) {
    return { level: 'closed', days: known ? days : null, label: known ? `Closed record · last verified ${humanAgo(days)}` : 'Closed record', short: 'Closed record' };
  }
  if (!known) return { level: 'unknown', days: null, label: 'Unverified · never confirmed', short: 'Unverified' };
  const ago = humanAgo(days);
  if (days <= CYCLE_DAYS) return { level: 'fresh', days, label: `Confirmed ${ago}`, short: ago };
  if (days <= UNVERIFIED_DAYS) return { level: 'aging', days, label: `Confirmation overdue · last confirmed ${ago}`, short: `Overdue · ${ago}` };
  return { level: 'stale', days, label: `Unverified · last confirmed ${ago}`, short: `Unverified · ${ago}` };
}
export function humanAgo(days) {
  if (days <= 0) return 'today';
  if (days === 1) return '1 day ago';
  if (days < 60) return `${days} days ago`;
  const months = Math.round(days / 30.44);
  if (months < 24) return `${months} months ago`;
  return `${(days / 365.25).toFixed(1)} years ago`;
}
