// Hash router. Canonical links are plain names made of letters, digits and hyphens, with "--"
// between parts, so they survive hosts that only pass simple fragments:
//   #search  #search--condition--TONGUE-CA  #trial--DEMO-00412--clinician  #drug--XR-158  #api--DEMO-00412
// The older path form (#/trial/DEMO-00412?view=clinician) is still accepted, and links written
// that way are converted to the plain form when clicked.
const SAFE = /^[A-Za-z0-9-]+$/;

export function parseHash(hash = location.hash) {
  const raw = String(hash || '').replace(/^#/, '');
  if (raw === '' || raw.startsWith('/')) {
    const [path, qs] = raw.replace(/^\/?/, '').split('?');
    const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
    const query = Object.fromEntries(new URLSearchParams(qs || ''));
    return { name: parts[0] || 'search', params: parts.slice(1), query };
  }
  const parts = raw.split('--').map(decodeURIComponent);
  const name = parts[0] || 'search';
  if (name === 'trial') return { name, params: parts.slice(1, 2), query: parts[2] ? { view: parts[2] } : {} };
  if (name === 'search') return { name, params: [], query: parts.length >= 3 ? { [parts[1]]: parts[2] } : {} };
  return { name, params: parts.slice(1), query: {} };
}

/** Convert any internal link to the plain form, or null if it cannot be expressed safely. */
export function toPlainHash(href) {
  const r = parseHash(href);
  const parts = [r.name, ...r.params];
  if (r.name === 'trial' && r.query.view) parts.push(r.query.view);
  if (r.name === 'search') {
    const k = ['condition', 'drug'].find((x) => r.query[x]);
    if (k) parts.push(k, r.query[k]);
  }
  if (!parts.every((p) => SAFE.test(p) && !p.includes('--'))) return null;
  return '#' + parts.join('--');
}

export function startRouter(routes, onRoute) {
  const go = () => {
    const r = parseHash();
    const view = routes[r.name] || routes.notfound;
    onRoute(r, view);
  };
  window.addEventListener('hashchange', go);
  go();
}
