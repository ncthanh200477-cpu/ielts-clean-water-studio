import { describe, expect, it } from 'vitest';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import {
  analyzeSpaceDraftForBand50Traps,
  checkKeywordCoverage,
  gradeSpaceCloze,
} from '../spaceEngine';

describe('spaceEngine', () => {
  it('detects all 6 Vietlish Band 5.0 traps cleanly', () => {
    const sample = [
      'There are many people think aliens exist.',
      'Space exploration very expensive for developing countries.',
      'Governments spend money for space. It is waste money.',
      'There are many problems on the Earth and in the outer space.',
      'Space research is costly, it helps science.',
      'Although it is expensive, but we should do it.',
    ].join(' ');

    const warnings = analyzeSpaceDraftForBand50Traps(sample);
    const ids = warnings.map((w) => w.id);

    expect(ids.some((id) => id.startsWith('double-main-verb:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('missing-to-be-adj:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('spend-money-for:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('waste-money-phrase:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('article-on-the-earth:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('article-in-the-outer-space:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('although-but:'))).toBe(true);
    expect(ids.some((id) => id.startsWith('comma-splice:'))).toBe(true);
  });

  it('produces zero false positives on Essays A, B, and C', () => {
    const essayAText = intelligentLifeTopic.essayA.paragraphs.map((p) => p.en).join(' ');
    const essayBText = intelligentLifeTopic.essayB.paragraphs.map((p) => p.en).join(' ');
    const essayCText = intelligentLifeTopic.essayC.paragraphs.join(' ');

    expect(analyzeSpaceDraftForBand50Traps(essayAText)).toHaveLength(0);
    expect(analyzeSpaceDraftForBand50Traps(essayBText)).toHaveLength(0);
    expect(analyzeSpaceDraftForBand50Traps(essayCText)).toHaveLength(0);
  });

  it('detects Band 5.0 sample paragraph issues in paragraphEvolution[0]', () => {
    const band50 = intelligentLifeTopic.paragraphEvolution[0].textEn;
    const warnings = analyzeSpaceDraftForBand50Traps(band50);
    expect(warnings.length).toBeGreaterThanOrEqual(2);
  });

  it('grades Exercise 4 cloze paragraph accurately', () => {
    const fullScore = gradeSpaceCloze(intelligentLifeTopic.exercise4Cloze, [
      '  Long-Term Benefits ',
      'push the boundaries',
      'everyday technologies',
      'habitable planet',
      'Survival.',
    ]);
    expect(fullScore.correctCount).toBe(5);
    expect(fullScore.totalCount).toBe(5);

    const partial = gradeSpaceCloze(intelligentLifeTopic.exercise4Cloze, [
      'long-term benefits',
      'wrong answer',
      'everyday technologies',
      '',
      'survival',
    ]);
    expect(partial.correctCount).toBe(3);
    expect(partial.results[1].isCorrect).toBe(false);
    expect(partial.results[1].expected).toBe('push the boundaries');
  });

  it('checks keyword coverage case-insensitively and ignores punctuation', () => {
    const result = checkKeywordCoverage(
      'It is widely believed that humans are not alone in the vast universe.',
      ['widely believed', 'alone', 'vast universe', 'missing term']
    );
    expect(result.matched).toEqual(['widely believed', 'alone', 'vast universe']);
    expect(result.missing).toEqual(['missing term']);
    expect(result.scoreRatio).toBeCloseTo(0.75);
  });
});
