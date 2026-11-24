import { VOCAB } from './cards.js';
import { shuffle } from './srs.js';

/**
 * @param {import('./cards.js').VocabCard} target
 * @param {import('./cards.js').VocabCard[]} pool
 */
export function makeQuiz(target, pool = VOCAB) {
  const distractors = pool
    .filter((c) => c.id !== target.id)
    .map((c) => c.zh);
  const options = shuffle([target.zh, ...shuffle(distractors).slice(0, 3)]);
  return { prompt: target.es, hint: target.hint, correct: target.zh, options };
}

/**
 * @param {string[]} ids
 * @param {import('./cards.js').VocabCard[]} pool
 */
export function quizDeck(ids, pool) {
  const map = new Map(pool.map((c) => [c.id, c]));
  return shuffle(ids.map((id) => map.get(id)).filter(Boolean));
}

/**
 * @param {string} answer
 * @param {string} correct
 */
export function normalizeAnswer(answer, correct) {
  return answer.trim().toLowerCase() === correct.trim().toLowerCase();
}
