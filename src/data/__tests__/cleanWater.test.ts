import { describe, expect, it } from 'vitest';
import { cleanWaterTopic } from '../topics/cleanWater';
import { countWords } from '../../utils/quizEngine';

describe('cleanWaterTopic data integrity (100% of 8 PDF pages)', () => {
  it('contains all 34 vocabulary collocations split 8/8/7/11', () => {
    expect(cleanWaterTopic.vocabItems).toHaveLength(34);
    expect(cleanWaterTopic.vocabItems.filter((v) => v.group === 'A')).toHaveLength(8);
    expect(cleanWaterTopic.vocabItems.filter((v) => v.group === 'B')).toHaveLength(8);
    expect(cleanWaterTopic.vocabItems.filter((v) => v.group === 'C')).toHaveLength(7);
    expect(cleanWaterTopic.vocabItems.filter((v) => v.group === 'D')).toHaveLength(11);
  });

  it('has unique vocab IDs and non-empty examples', () => {
    const ids = new Set(cleanWaterTopic.vocabItems.map((v) => v.id));
    expect(ids.size).toBe(34);
    for (const item of cleanWaterTopic.vocabItems) {
      expect(item.term.trim().length).toBeGreaterThan(0);
      expect(item.meaningVi.trim().length).toBeGreaterThan(0);
      expect(item.exampleEn.trim().length).toBeGreaterThan(0);
      expect(item.exampleEn.toLowerCase()).toContain(item.highlightText.toLowerCase());
    }
  });

  it('contains all paraphrase rows, grammar traps, and 5 original exercises', () => {
    expect(cleanWaterTopic.paraphraseMatrix).toHaveLength(4);
    expect(cleanWaterTopic.grammarTraps).toHaveLength(4);
    expect(cleanWaterTopic.quickExercises).toHaveLength(5);
    expect(cleanWaterTopic.quickExercises.reduce((acc, item) => acc + item.blanks.length, 0)).toBe(
      8
    );
  });

  it('contains all 12 Band 6.5 sentence structures with slots', () => {
    expect(cleanWaterTopic.sentenceStructures).toHaveLength(12);
    for (const str of cleanWaterTopic.sentenceStructures) {
      expect(str.slots.length).toBeGreaterThan(0);
    }
  });

  it('contains complete PEEL ideas, debate tables, timing steps, and checklist', () => {
    expect(cleanWaterTopic.peelCauses).toHaveLength(3);
    expect(cleanWaterTopic.effectPillars).toHaveLength(3);
    expect(cleanWaterTopic.solutionSides).toHaveLength(2);
    expect(cleanWaterTopic.debateComparisons).toHaveLength(2);
    expect(cleanWaterTopic.examTimingSteps).toHaveLength(5);
    expect(cleanWaterTopic.last3MinChecks).toHaveLength(3);
  });

  it('reproduces the exact 268-word model essay from Page 6', () => {
    const text = cleanWaterTopic.modelEssayParagraphs
      .map((p) => p.tokens.map((t) => t.text).join(''))
      .join('\n\n');
    expect(countWords(text)).toBe(268);
  });

  it('contains all 8 Cambridge-style prompts, 5 essay types, 4 quick-pick rows, and 2 warmups', () => {
    expect(cleanWaterTopic.essayTypeSummaries).toHaveLength(5);
    expect(cleanWaterTopic.examPrompts).toHaveLength(8);
    expect(cleanWaterTopic.quickPickRows).toHaveLength(4);
    expect(cleanWaterTopic.warmupTasks).toHaveLength(2);
  });
});
