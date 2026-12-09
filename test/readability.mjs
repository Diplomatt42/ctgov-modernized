// Flesch-Kincaid grade level for plain summaries, what-to-expect text and generated criterion sentences.
// Run: node test/readability.mjs   (exits 1 if any plain summary is above grade 9)
import { trials } from '../data/trials.js';
import { conceptByCode } from '../data/concepts.js';
import { conditionByCode } from '../data/conditions.js';
import { plainText } from '../js/engine/render.js';
import { fkGrade } from '../js/engine/readability.js';

const ctx = { concepts: conceptByCode, conditionByCode };
let bad = 0;
const rows = [];
for (const t of trials) {
  const g = fkGrade(t.plain_summary);
  const e = fkGrade(t.what_to_expect);
  rows.push([t.id, g.toFixed(1), e.toFixed(1)]);
  if (g > 9) { bad++; console.log(`ABOVE GRADE 9: ${t.id} summary grade ${g.toFixed(1)}`); }
}
const sentences = [...new Set(trials.flatMap((t) => t.eligibility.map((c) => plainText(c, ctx))))];
const crit = sentences.map((s) => [fkGrade(s), s]).sort((a, b) => b[0] - a[0]);
const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
console.log(`Plain summaries: ${trials.length}, mean grade ${avg(rows.map((r) => +r[1])).toFixed(1)}, max ${Math.max(...rows.map((r) => +r[1])).toFixed(1)}`);
console.log(`What to expect: mean grade ${avg(rows.map((r) => +r[2])).toFixed(1)}`);
console.log(`Generated criterion sentences: ${crit.length} unique, mean grade ${avg(crit.map((c) => c[0])).toFixed(1)}`);
console.log('Hardest 5 criterion sentences (informational; medical terms carry a lay gloss):');
for (const [g, s] of crit.slice(0, 5)) console.log(`  ${g.toFixed(1)}  ${s}`);
process.exit(bad ? 1 : 0);
