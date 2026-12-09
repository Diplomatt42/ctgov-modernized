// Flesch-Kincaid grade level (used at entry-time validation and by the readability check).
export function syllables(word) {
  let w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const m = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, m ? m.length : 1);
}
export function fkGrade(text) {
  const sentences = Math.max(1, (String(text).match(/[.!?]+(\s|$)/g) || []).length);
  const words = String(text).split(/\s+/).filter((x) => /[a-z0-9]/i.test(x));
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  return 0.39 * (words.length / sentences) + 11.8 * (syl / Math.max(1, words.length)) - 15.59;
}
