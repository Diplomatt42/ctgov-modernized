// Condition taxonomy + vocabulary lookup (conditions and drugs, with synonyms and codes).

export function buildTaxonomy(conditions) {
  const byCode = Object.fromEntries(conditions.map((c) => [c.code, c]));
  const children = {};
  for (const c of conditions) if (c.parent) (children[c.parent] ||= []).push(c.code);

  function ancestors(code) {
    const out = [];
    let cur = byCode[code];
    const seen = new Set();
    while (cur && cur.parent && !seen.has(cur.parent)) {
      seen.add(cur.parent);
      out.push(cur.parent);
      cur = byCode[cur.parent];
    }
    return out; // nearest first
  }
  function descendants(code) {
    const out = [];
    const stack = [...(children[code] || [])];
    while (stack.length) {
      const c = stack.pop();
      out.push(c);
      stack.push(...(children[c] || []));
    }
    return out;
  }
  const isAncestor = (a, b) => ancestors(b).includes(a); // a is an ancestor of b
  const isDescendant = (a, b) => ancestors(a).includes(b); // a is a descendant of b

  /**
   * Does a trial registered under `trialCodes` match the selected condition?
   * Returns { match: 'exact' | 'narrower' | 'broader' | null, code, depth }.
   *  exact    — trial code equals the selected code
   *  narrower — trial code is a descendant of the selected code (more specific trial)
   *  broader  — trial code is an ancestor of the selected code (basket / parent trial);
   *             only returned when includeBroader is true
   */
  function matchCondition(trialCodes, selected, { includeBroader = true } = {}) {
    let best = null;
    const rank = { exact: 3, narrower: 2, broader: 1 };
    for (const t of trialCodes) {
      let m = null;
      let depth = 0;
      if (t === selected) m = 'exact';
      else if (isDescendant(t, selected)) { m = 'narrower'; depth = ancestors(t).indexOf(selected) + 1; }
      else if (includeBroader && isAncestor(t, selected)) { m = 'broader'; depth = ancestors(selected).indexOf(t) + 1; }
      if (m && (!best || rank[m] > rank[best.match])) best = { match: m, code: t, depth };
    }
    return best || { match: null, code: null, depth: 0 };
  }

  function chain(code) {
    return [...ancestors(code)].reverse().concat(code).map((c) => byCode[c]).filter(Boolean);
  }

  return { byCode, children, ancestors, descendants, isAncestor, isDescendant, matchCondition, chain };
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+']+/g, ' ').trim();

/** Type-ahead over the condition taxonomy and the drug registry. */
export function searchVocabulary(query, conditions, drugs, limit = 10, sites = []) {
  const q = norm(query);
  if (!q) return [];
  const results = [];
  const score = (term) => {
    const t = norm(term);
    if (!t) return 0;
    if (t === q) return 100;
    if (t.startsWith(q)) return 80;
    if (t.split(' ').some((w) => w.startsWith(q))) return 60;
    if (t.includes(q)) return 40;
    // all query words present
    const words = q.split(' ');
    if (words.length > 1 && words.every((w) => t.includes(w))) return 30;
    return 0;
  };
  for (const c of conditions) {
    let best = { s: score(c.label), via: null };
    for (const syn of c.synonyms || []) {
      const s = score(syn) - 2; // prefer the canonical label on ties
      if (s > best.s) best = { s, via: syn };
    }
    const sc = score(c.code) - 1;
    if (sc > best.s) best = { s: sc, via: c.code };
    if (best.s > 0) results.push({ type: 'condition', code: c.code, label: c.label, via: best.via, score: best.s });
  }
  for (const d of drugs) {
    const terms = [d.generic, d.id, d.brand, ...(d.codes || []), ...(d.synonyms || [])].filter(Boolean);
    let best = { s: 0, via: null };
    for (const term of terms) {
      const s = score(term) - (term === d.generic ? 0 : 2);
      if (s > best.s) best = { s, via: term === d.generic ? null : term };
    }
    if (best.s > 0) results.push({ type: 'drug', code: d.id, label: d.generic, via: best.via, score: best.s });
  }
  for (const st of sites) {
    let best = { s: score(st.name), via: null };
    for (const al of st.aliases || []) { const x = score(al) - 2; if (x > best.s) best = { s: x, via: al }; }
    const sc = score(st.id) - 1; if (sc > best.s) best = { s: sc, via: st.id };
    if (best.s >= 60) results.push({ type: 'site', code: st.id, label: st.name, via: best.via, score: best.s - 5 });
  }
  results.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
  return results.slice(0, limit);
}

/** Resolve free text to a single vocabulary entry if it matches a label, synonym or code exactly. */
export function resolveTerm(query, conditions, drugs) {
  const top = searchVocabulary(query, conditions, drugs, 1)[0];
  return top && top.score >= 97 ? top : null;
}

/** Resolve any drug identifier (id, generic name, brand, development code, synonym) to a drug. */
export function resolveDrug(idOrCode, drugs) {
  const q = norm(idOrCode).replace(/ /g, '');
  if (!q) return null;
  return drugs.find((d) => [d.id, d.generic, d.brand, ...(d.codes || []), ...(d.synonyms || [])]
    .filter(Boolean).some((t) => norm(t).replace(/ /g, '') === q)) || null;
}
