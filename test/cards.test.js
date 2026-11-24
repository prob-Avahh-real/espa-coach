import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { VOCAB, CONJUGATION, CATEGORIES, filterVocab, listCategories } from '../src/cards.js';

describe('curriculum', () => {
  it('has substantial vocabulary coverage', () => {
    assert.ok(VOCAB.length >= 300, `expected >=300 cards, got ${VOCAB.length}`);
    assert.ok(CONJUGATION.length >= 60, `expected >=60 conj, got ${CONJUGATION.length}`);
  });

  it('all vocab ids are unique and categories valid', () => {
    const ids = new Set();
    const catKeys = new Set(Object.keys(CATEGORIES));
    for (const card of VOCAB) {
      assert.ok(!ids.has(card.id), `duplicate id ${card.id}`);
      ids.add(card.id);
      assert.ok(catKeys.has(card.cat), `invalid cat ${card.cat} on ${card.id}`);
      assert.ok(card.es.trim().length > 0);
      assert.ok(card.zh.trim().length > 0);
    }
  });

  it('all conjugation ids are unique', () => {
    const ids = new Set();
    for (const card of CONJUGATION) {
      assert.ok(!ids.has(card.id), `duplicate id ${card.id}`);
      ids.add(card.id);
      assert.ok(card.answer.trim().length > 0);
    }
  });

  it('listCategories matches CATEGORIES', () => {
    assert.equal(listCategories().length, Object.keys(CATEGORIES).length);
  });

  it('filterVocab returns subset by category', () => {
    const saludos = filterVocab('saludos');
    assert.ok(saludos.length >= 20);
    assert.ok(saludos.every((c) => c.cat === 'saludos'));
  });
});
