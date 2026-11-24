import { CONJUGATION } from './cards.js';
import { shuffle } from './srs.js';
import { normalizeAnswer } from './quiz.js';

const PERSON_LABEL = {
  yo: 'yo',
  tú: 'tú',
  'él/ella': 'él/ella',
  nosotros: 'nosotros',
  ellos: 'ellos',
};

/**
 * @param {import('./cards.js').ConjCard} card
 */
export function conjPrompt(card) {
  const person = PERSON_LABEL[card.person] ?? card.person;
  return {
    line1: `${card.infinitive} (${card.zh})`,
    line2: `${card.tense} · ${person}`,
    placeholder: '输入变位形式',
    answer: card.answer,
  };
}

/**
 * @param {string[]} ids
 * @param {import('./cards.js').ConjCard[]} pool
 */
export function conjDeck(ids, pool = CONJUGATION) {
  const map = new Map(pool.map((c) => [c.id, c]));
  return shuffle(ids.map((id) => map.get(id)).filter(Boolean));
}

export function checkConjugation(input, expected) {
  return normalizeAnswer(input, expected);
}
