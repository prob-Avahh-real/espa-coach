import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseVoiceCommand,
  normalizeSpanish,
  matchPronunciation,
} from '../src/smart-devices.js';

describe('smart-devices voice', () => {
  it('parseVoiceCommand recognizes bilingual commands', () => {
    assert.equal(parseVoiceCommand('下一个'), 'next');
    assert.equal(parseVoiceCommand('siguiente tarjeta'), 'next');
    assert.equal(parseVoiceCommand('flip card'), 'flip');
    assert.equal(parseVoiceCommand('跟读'), 'pronounce');
    assert.equal(parseVoiceCommand('modo quiz'), 'mode-quiz');
    assert.equal(parseVoiceCommand('hola mundo'), null);
  });

  it('normalizeSpanish strips accents and punctuation', () => {
    assert.equal(normalizeSpanish('¿Cómo estás?'), 'como estas');
    assert.equal(normalizeSpanish('Buenos días'), 'buenos dias');
  });

  it('matchPronunciation tolerates partial recognition', () => {
    assert.ok(matchPronunciation('hola', 'Hola'));
    assert.ok(matchPronunciation('muy bien gracias', 'Muy bien, gracias'));
    assert.ok(!matchPronunciation('adios', 'Hola'));
  });
});
