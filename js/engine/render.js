// Deterministic renderers for a structured criterion: plain language, technical text,
// computable rule and the legacy free-text paragraph.
import { UNIT_PLAIN } from '../../data/concepts.js';

const OP_SYM = { '>=': '≥', '<=': '≤', '=': '=', between: '–', present: '' };
const PROPER = /^(Alzheimer|Parkinson|Duchenne|Clostridioides|HIV|EGFR|HPV|COPD|AML|DLBCL)/;

export function fmtNum(v) {
  if (typeof v !== 'number') return String(v);
  return Number.isInteger(v) ? String(v) : String(+v.toFixed(2));
}
export function unitSymbol(u) {
  if (!u) return '';
  return u.replace('x ULN', '× ULN').replace('x10^9/L', '×10⁹/L').replace('kg/m2', 'kg/m²').replace('mL/min/1.73m2', 'mL/min/1.73 m²');
}
function unitPlain(u) {
  if (!u) return '';
  return u in UNIT_PLAIN ? UNIT_PLAIN[u] : u;
}
function lowerFirst(s) {
  if (!s) return s;
  if (PROPER.test(s) || /^[A-Z0-9]{2,}/.test(s)) return s;
  return s[0].toLowerCase() + s.slice(1);
}
function timeUnit(n, u) {
  const base = String(u || 'days').replace(/s$/, '');
  return n === 1 ? base : base + 's';
}

function valueLabel(c, concept, ctx) {
  if (c.concept === 'diagnosis') {
    const node = ctx.conditionByCode && ctx.conditionByCode[c.value];
    return node ? lowerFirst(node.label) : String(c.value);
  }
  if (Array.isArray(concept.choices)) {
    const ch = concept.choices.find((x) => x.value === c.value);
    if (ch) return ch.label.toLowerCase();
  }
  return String(c.value);
}

function defaultTemplate(c, concept) {
  const op = c.operator || 'present';
  const not = c.kind === 'must_not';
  const t = concept.answer_type;
  if (t === 'number') {
    const phrase = {
      '>=': 'at least {value} {unit}', '<=': 'no more than {value} {unit}',
      between: 'between {value} and {value2} {unit}', '=': 'exactly {value} {unit}',
    }[op] || '{value} {unit}';
    return `${concept.subject || 'Your ' + concept.label.toLowerCase()} must ${not ? 'not ' : ''}be ${phrase}.`;
  }
  if (t === 'boolean' || t === 'date') {
    const yes = concept.yes || `have ${concept.label.toLowerCase()}`;
    const when = c.temporal ? ' in the last {within} {within_unit}' : '';
    return `You must ${not ? 'not ' : ''}${yes}${when}.`;
  }
  return `${concept.subject || 'Your ' + concept.label.toLowerCase()} must ${not ? 'not ' : ''}be {value_label}.`;
}

/** Plain-language sentence for a criterion. */
export function plainText(c, ctx) {
  if (c.plain) return c.plain;
  const concept = (ctx.concepts && ctx.concepts[c.concept]) || { label: c.concept, answer_type: 'choice' };
  const key = `${c.kind}:${c.operator || 'present'}`;
  let tpl = (concept.plain && concept.plain[key]) || defaultTemplate(c, concept);
  const unit = unitPlain(c.unit || concept.unit);
  const within = c.temporal ? c.temporal.within : '';
  let s = tpl
    .replaceAll('{value_label}', valueLabel(c, concept, ctx))
    .replaceAll('{value2}', fmtNum(c.value2))
    .replaceAll('{value}', fmtNum(c.value))
    .replaceAll('{unit}', unit)
    .replaceAll('{within}', String(within))
    .replaceAll('{within_unit}', c.temporal ? timeUnit(within, c.temporal.unit) : '');
  s = s.replace(/\s+([.,)])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  if (c.applies_to === 'female') s = 'If you are a woman, ' + lowerFirst(s);
  if (c.applies_to === 'male') s = 'If you are a man, ' + lowerFirst(s);
  return s;
}

/** Technical text, as a protocol would phrase it. */
export function technicalText(c, ctx) {
  if (c.technical) return c.technical;
  const concept = (ctx.concepts && ctx.concepts[c.concept]) || { label: c.concept };
  const op = c.operator || 'present';
  const rawUnit = c.unit || concept.unit || '';
  const u = ['points', 'lines'].includes(rawUnit) ? '' : unitSymbol(rawUnit);
  let body = concept.label;
  if (c.concept === 'diagnosis') body = `Diagnosis of ${valueLabel(c, concept, ctx)}`;
  else if (op === 'between') body += ` ${fmtNum(c.value)}–${fmtNum(c.value2)} ${u}`;
  else if (op !== 'present') body += ` ${OP_SYM[op]} ${fmtNum(c.value)} ${u}`;
  if (c.temporal) body += ` within ${c.temporal.within} ${timeUnit(c.temporal.within, c.temporal.unit)}`;
  // Exclusions are phrased as the condition itself; the rule column / list heading says "must not".
  return body.replace(/\s+/g, ' ').trim();
}

/** Computable rule in the registry's small DSL. */
export function ruleText(c) {
  const parts = [];
  if (c.applies_to && c.applies_to !== 'all') parts.push(`IF sex = ${c.applies_to} THEN`);
  parts.push(c.kind === 'must_not' ? 'EXCLUDE' : 'REQUIRE');
  parts.push(c.concept);
  const op = c.operator || 'present';
  if (op === 'between') parts.push(`IN [${fmtNum(c.value)}, ${fmtNum(c.value2)}]`);
  else if (op === 'present') parts.push('PRESENT');
  else parts.push(`${op} ${typeof c.value === 'string' ? JSON.stringify(c.value) : fmtNum(c.value)}`);
  if (c.unit) parts.push(c.unit);
  if (c.temporal) parts.push(`WITHIN ${c.temporal.within} ${c.temporal.unit}`);
  return parts.join(' ');
}

/** Operator in words for the criteria table. */
export function operatorLabel(c) {
  const op = c.operator || 'present';
  return { '>=': '≥', '<=': '≤', '=': '=', between: 'between', present: 'present' }[op] || op;
}
export function valueCell(c) {
  const op = c.operator || 'present';
  if (op === 'present') return '—';
  if (op === 'between') return `${fmtNum(c.value)}–${fmtNum(c.value2)}`;
  return fmtNum(c.value);
}

/** The legacy-style free-text block that today's registry would hold. */
export function legacyParagraph(criteria, ctx) {
  const inc = criteria.filter((c) => c.kind === 'must').map((c) => technicalText(c, ctx));
  const exc = criteria.filter((c) => c.kind === 'must_not').map((c) => technicalText(c, ctx));
  let s = 'Inclusion Criteria:\n\n';
  s += inc.length ? inc.map((t) => '* ' + t).join('\n') : '* (none)';
  s += '\n\nExclusion Criteria:\n\n';
  s += exc.length ? exc.map((t) => '* ' + t).join('\n') : '* (none)';
  return s;
}
