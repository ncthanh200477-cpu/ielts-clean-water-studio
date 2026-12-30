import { describe, expect, it } from 'vitest';
import { intelligentLifeTopic, spaceVocabById } from '../topics/intelligentLife';
import { countWords } from '../../utils/quizEngine';

describe('intelligentLifeTopic data integrity (100% of 14 PDF pages)', () => {
  it('contains exact core diagnosis, comparison table, and 3-sentence rule', () => {
    expect(intelligentLifeTopic.id).toBe('intelligent-life-forms');
    expect(intelligentLifeTopic.whyStuckMistake.length).toBeGreaterThan(20);
    expect(intelligentLifeTopic.goldenRule.length).toBeGreaterThan(20);
    expect(intelligentLifeTopic.bandComparisons).toHaveLength(4);
    expect(intelligentLifeTopic.threeSentenceRule).toHaveLength(3);
  });

  it('contains all 6 Vietlish errors and 5 sentence formulas with slots', () => {
    expect(intelligentLifeTopic.vietlishErrors).toHaveLength(6);
    expect(intelligentLifeTopic.formulas).toHaveLength(5);
    for (const f of intelligentLifeTopic.formulas) {
      expect(f.examples).toHaveLength(2);
      expect(f.slots.length).toBeGreaterThan(0);
    }
  });

  it('contains 8 Band 5.0 upgrade rows and 26 vocab items (16 Tier 1 + 10 Tier 2)', () => {
    expect(intelligentLifeTopic.bandUpgrades).toHaveLength(8);
    expect(intelligentLifeTopic.vocabItems).toHaveLength(26);
    expect(intelligentLifeTopic.vocabItems.filter((v) => v.tier === 1)).toHaveLength(16);
    expect(intelligentLifeTopic.vocabItems.filter((v) => v.tier === 2)).toHaveLength(10);
    expect(spaceVocabById.size).toBe(26);

    for (const item of intelligentLifeTopic.vocabItems) {
      expect(item.term.trim().length).toBeGreaterThan(0);
      expect(item.meaningVi.trim().length).toBeGreaterThan(0);
      expect(item.exampleEn.toLowerCase()).toContain(item.highlightText.toLowerCase());
    }

    for (const row of intelligentLifeTopic.bandUpgrades) {
      expect(row.demoTemplate).toContain('{{phrase}}');
      expect(row.upgradedOptions.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('contains 3 paragraph evolution stages and 4 fill-in templates', () => {
    expect(intelligentLifeTopic.paragraphEvolution).toHaveLength(3);
    expect(intelligentLifeTopic.paragraphEvolution.map((s) => s.id)).toEqual([
      'band-50',
      'band-60',
      'band-65',
    ]);
    expect(intelligentLifeTopic.templateParagraphs).toHaveLength(4);
    for (const tpl of intelligentLifeTopic.templateParagraphs) {
      expect(tpl.slots.length).toBeGreaterThan(0);
      for (const slot of tpl.slots) {
        expect(tpl.templateRaw).toContain(`{${slot.id}}`);
      }
    }
  });

  it('contains Essay A, Essay B (bilingual 4 paragraphs), and Essay C (4 paragraphs)', () => {
    expect(intelligentLifeTopic.essayA.paragraphs).toHaveLength(4);
    expect(intelligentLifeTopic.essayB.paragraphs).toHaveLength(4);
    expect(intelligentLifeTopic.essayC.paragraphs).toHaveLength(4);
    expect(intelligentLifeTopic.examPrompts).toHaveLength(2);

    const essayAWords = countWords(
      intelligentLifeTopic.essayA.paragraphs.map((p) => p.en).join(' ')
    );
    const essayBWords = countWords(
      intelligentLifeTopic.essayB.paragraphs.map((p) => p.en).join(' ')
    );
    const essayCWords = countWords(intelligentLifeTopic.essayC.paragraphs.join(' '));
    expect(essayAWords).toBeGreaterThanOrEqual(235);
    expect(essayBWords).toBeGreaterThanOrEqual(240);
    expect(essayCWords).toBeGreaterThanOrEqual(215);
  });

  it('contains complete 5-day plan, 4 exercises (8+6+4+5), and 6-item checklist', () => {
    expect(intelligentLifeTopic.fiveDayPlan).toHaveLength(5);
    expect(intelligentLifeTopic.exercise1ErrorFix).toHaveLength(8);
    expect(intelligentLifeTopic.exercise2Translate).toHaveLength(6);
    expect(intelligentLifeTopic.exercise3Combine).toHaveLength(4);
    expect(intelligentLifeTopic.exercise4Cloze.blanks).toHaveLength(5);
    expect(intelligentLifeTopic.exercise4Cloze.segments).toHaveLength(6);
    expect(intelligentLifeTopic.exercise4Cloze.wordBank).toHaveLength(5);
    expect(intelligentLifeTopic.selfCheckList).toHaveLength(6);
  });
});
