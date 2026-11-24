import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { gradeCard, defaultState, dueQueue, stats } from '../src/srs.js';
import { makeQuiz } from '../src/quiz.js';
import { checkConjugation } from '../src/conjugation.js';
import { VOCAB } from '../src/cards.js';

describe('SRS', () => {
  it('grades good increases interval', () => {
    const s0 = defaultState();
    const s1 = gradeCard(s0, 'good', 1_000_000);
    assert.equal(s1.reps, 1);
    assert.equal(s1.interval, 1);
    const s2 = gradeCard(s1, 'good', 1_000_000 + 86_400_000);
    assert.equal(s2.reps, 2);
    assert.equal(s2.interval, 3);
  });

  it('again resets reps', () => {
    const s = gradeCard({ ...defaultState(), reps: 3, interval: 10 }, 'again', 5_000_000);
    assert.equal(s.reps, 0);
    assert.equal(s.interval, 0);
  });

  it('dueQueue prioritizes due then fresh', () => {
    const ids = ['a', 'b', 'c'];
    const srs = {
      a: { ...defaultState(), reps: 2, nextReview: 100 },
      b: { ...defaultState(), reps: 1, nextReview: 9_999_999_999 },
    };
    const q = dueQueue(ids, srs, 1_000);
    assert.ok(q.includes('a'));
    assert.ok(q.includes('c'));
    assert.ok(!q.includes('b'));
  });

  it('stats counts learned and due', () => {
    const ids = ['x', 'y'];
    const srs = {
      x: { ...defaultState(), reps: 2, nextReview: 50 },
      y: { ...defaultState(), reps: 1, nextReview: 9_999 },
    };
    const s = stats(ids, srs, 100);
    assert.equal(s.learned, 2);
    assert.equal(s.due, 1);
  });
});

describe('quiz', () => {
  it('makeQuiz includes correct answer in options', () => {
    const card = VOCAB[0];
    const q = makeQuiz(card, VOCAB);
    assert.equal(q.correct, card.zh);
    assert.ok(q.options.includes(card.zh));
    assert.equal(q.options.length, 4);
  });
});

describe('conjugation', () => {
  it('checkConjugation is case insensitive', () => {
    assert.ok(checkConjugation('Soy', 'soy'));
    assert.ok(!checkConjugation('eres', 'soy'));
  });
});
