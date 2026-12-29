import { describe, expect, it } from 'vitest';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import {
  analyzeDraftForBand65Traps,
  countWords,
  formatTimeMMSS,
  generateDynamicVocabDrill,
  gradeFillExercise,
  normalizeAnswer,
} from '../quizEngine';

describe('quizEngine', () => {
  it('normalizes answers cleanly', () => {
    expect(normalizeAnswer('  Industrial   Waste. ')).toBe('industrial waste');
    expect(normalizeAnswer('CONSERVE water!')).toBe('conserve water');
  });

  it('grades original exercises with accepted synonyms and case-insensitivity', () => {
    const ex1 = cleanWaterTopic.quickExercises[0];
    const r1 = gradeFillExercise(ex1, ['  Industrial Waste ', 'pollute']);
    expect(r1.correctCount).toBe(2);
    expect(r1.totalCount).toBe(2);

    const ex5 = cleanWaterTopic.quickExercises[4];
    const r5 = gradeFillExercise(ex5, ['collecting rainwater', 'save water']);
    expect(r5.correctCount).toBe(2);

    const wrong = gradeFillExercise(ex1, ['garbage', 'harm']);
    expect(wrong.correctCount).toBe(0);
  });

  it('generates dynamic vocab drills from the 34 collocations', () => {
    const drills = generateDynamicVocabDrill(cleanWaterTopic.vocabItems, 6, 42);
    expect(drills).toHaveLength(6);
    for (const d of drills) {
      expect(d.hintVi.length).toBeGreaterThan(0);
      expect(d.accepted.length).toBeGreaterThan(0);
      expect(d.fullSentence.toLowerCase()).toContain(d.displayAnswer.toLowerCase());
    }
  });

  it('counts words accurately', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('   ')).toBe(0);
    expect(countWords('One   two\nthree\tfour.')).toBe(4);
  });

  it('detects common Band 6.5 traps in student drafts', () => {
    const sample =
      'People lack of a clean water and waste many waters. Authorities should impose heavy fines for companies that limit access clean water.';
    const warnings = analyzeDraftForBand65Traps(sample);
    const ids = warnings.map((w) => w.id);
    expect(ids.some((id) => id.startsWith('uncountable-a-water'))).toBe(true);
    expect(ids.some((id) => id.startsWith('uncountable-many-waters'))).toBe(true);
    expect(ids.some((id) => id.startsWith('lack-of-as-verb'))).toBe(true);
    expect(ids.some((id) => id.startsWith('impose-fines-for'))).toBe(true);
  });

  it('formats clean drafts with zero false positives', () => {
    const modelText = cleanWaterTopic.modelEssayParagraphs
      .map((p) => p.tokens.map((t) => t.text).join(''))
      .join(' ');
    expect(analyzeDraftForBand65Traps(modelText)).toHaveLength(0);
  });

  it('formats countdown timer MM:SS', () => {
    expect(formatTimeMMSS(2400)).toBe('40:00');
    expect(formatTimeMMSS(65)).toBe('01:05');
    expect(formatTimeMMSS(-3)).toBe('00:00');
  });
});
