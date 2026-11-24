import { CATEGORIES } from './data/categories.js';
export { CATEGORIES } from './data/categories.js';
export { VOCAB } from './data/vocab.js';
export { CONJUGATION } from './data/conjugation.js';

import { VOCAB } from './data/vocab.js';
import { CONJUGATION } from './data/conjugation.js';

/**
 * @param {string|null} cat
 */
export function filterVocab(cat) {
  if (!cat || cat === 'all') return [...VOCAB];
  return VOCAB.filter((c) => c.cat === cat);
}

/**
 * @param {string|null} cat
 */
export function filterConjugation(cat) {
  if (!cat || cat === 'all' || cat === 'verbos') return [...CONJUGATION];
  const verbs = new Set(filterVocab(cat).filter((c) => c.cat === 'verbos').map((c) => c.es));
  if (!verbs.size) return [...CONJUGATION];
  return CONJUGATION.filter((c) => verbs.has(c.infinitive));
}

export function listCategories() {
  return Object.entries(CATEGORIES).map(([id, meta]) => ({ id, ...meta }));
}
