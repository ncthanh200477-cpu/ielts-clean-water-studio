import type { SpaceClozeParagraphExercise } from '../types/space';
import { normalizeAnswer } from './quizEngine';

export interface SpaceTrapWarning {
  id: string;
  severity: 'error' | 'warning';
  matchText: string;
  title: string;
  suggestion: string;
}

interface SpaceTrapRule {
  id: string;
  regex: RegExp;
  severity: 'error' | 'warning';
  title: string;
  suggestion: string;
}

const BAND_50_SPACE_TRAP_RULES: SpaceTrapRule[] = [
  {
    id: 'double-main-verb',
    regex:
      /\bthere\s+(?:are|is)\s+(?:many|some|several|lots\s+of|a\s+lot\s+of|millions\s+of)?\s*(?:people|scientists|experts|researchers|governments|critics)\s+(?:think|believe|argue|say|agree|oppose|know|want)\b/gi,
    severity: 'error',
    title: 'Lỗi 2 động từ chính trong 1 câu',
    suggestion:
      'Bỏ "There are" để viết thẳng "Many people/scientists think...", hoặc thêm "who" ("There are many people who think...").',
  },
  {
    id: 'missing-to-be-adj',
    regex:
      /\b(?:space\s+exploration|space\s+research|space\s+missions?|searching\s+for\s+(?:alien\s+)?life|it)\s+(?:very|so|too|extremely|quite)\s+(?:expensive|costly|dangerous|useful|important|risky|helpful|necessary|hard|difficult)\b/gi,
    severity: 'error',
    title: 'Quên động từ "to be" trước tính từ',
    suggestion:
      'Luôn đặt "is / are / can be" trước tính từ: ví dụ "Space exploration is very expensive".',
  },
  {
    id: 'spend-money-for',
    regex: /\bspend\s+(?:public\s+|taxpayers'?\s+)?money\s+for\b/gi,
    severity: 'error',
    title: 'Sai giới từ với "spend money"',
    suggestion: 'Cụm cố định đúng là "spend money ON + N/V-ing" (không dùng "for").',
  },
  {
    id: 'waste-money-phrase',
    regex: /\b(?:is|are|be|as)\s+(?:a\s+)?waste\s+money\b|\bwaste\s+of\s+a\s+money\b/gi,
    severity: 'error',
    title: 'Sai cụm "a waste of money"',
    suggestion: 'Dùng đúng cấu trúc "a waste OF money" (hoặc "a waste of public money").',
  },
  {
    id: 'article-on-the-earth',
    regex: /\bon\s+the\s+earth\b/gi,
    severity: 'error',
    title: 'Thừa mạo từ "the" trước "Earth"',
    suggestion: 'Viết ngắn gọn chuẩn xác là "on Earth" (không thêm "the").',
  },
  {
    id: 'article-in-the-outer-space',
    regex: /\bin\s+the\s+outer\s+space\b/gi,
    severity: 'error',
    title: 'Thừa mạo từ "the" trước "outer space"',
    suggestion: 'Không dùng "the" trước "outer space" — viết là "in outer space".',
  },
  {
    id: 'although-but',
    regex: /\b(?:although|even\s+though|while)\b[^.!?\n]{1,120},\s*but\b/gi,
    severity: 'error',
    title: 'Lỗi dùng "Although / While" kèm với "but"',
    suggestion: 'Đã có "Although / While" ở đầu câu thì tuyệt đối bỏ "but" ở vế sau.',
  },
];

// Detects independent-clause comma splice patterns like "Space research is costly, it helps science."
// Excludes sentences opened by subordinate conjunctions (Although, While, Because, If, When, Since, Even though, Instead of)
// and excludes ", which" / ", who" / ", where".
const SUBORDINATOR_START =
  /^\s*(?:although|while|because|if|when|since|even\s+though|whereas|unless|once|before|after|whether|in\s+conclusion|instead\s+of|on\s+the\s+one\s+hand|on\s+the\s+other\s+hand|for\s+example|for\s+instance|firstly|secondly|moreover|furthermore|additionally|however|therefore|in\s+addition|in\s+the\s+future|in\s+the\s+distant\s+future|nowadays|currently|around\s+the\s+world|from\s+this\s+perspective|in\s+human\s+history)\b/i;

const COMMA_SPLICE_REGEX =
  /,\s+(it|they|we|he|she)\s+(?:is|are|was|were|has|have|had|can|could|will|would|should|may|might|helps?|creates?|costs?|brings?|makes?|needs?|shows?)\b/i;

export function analyzeSpaceDraftForBand50Traps(text: string): SpaceTrapWarning[] {
  if (!text.trim()) return [];
  const warnings: SpaceTrapWarning[] = [];
  const seen = new Set<string>();

  for (const rule of BAND_50_SPACE_TRAP_RULES) {
    const matches = text.matchAll(new RegExp(rule.regex.source, rule.regex.flags));
    for (const match of matches) {
      const matchText = match[0].trim();
      const key = `${rule.id}:${matchText.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      warnings.push({
        id: key,
        severity: rule.severity,
        matchText,
        title: rule.title,
        suggestion: rule.suggestion,
      });
    }
  }

  // Sentence-level comma splice check to prevent false positives on subordinate-opened sentences
  const sentences = text.split(/(?<=[.!?])\s+|\n+/);
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed || SUBORDINATOR_START.test(trimmed)) continue;
    const match = trimmed.match(COMMA_SPLICE_REGEX);
    if (!match) continue;
    const matchText = match[0].trim();
    const key = `comma-splice:${trimmed.slice(0, 32).toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    warnings.push({
      id: key,
      severity: 'warning',
      matchText,
      title: 'Cảnh báo nối 2 câu bằng dấu phẩy (Comma splice)',
      suggestion:
        'Không nối 2 mệnh đề S+V chỉ bằng dấu phẩy. Hãy thêm liên từ (but, so, and, because, which) hoặc tách thành 2 câu riêng.',
    });
  }

  return warnings;
}

export interface SpaceClozeGradeItem {
  isCorrect: boolean;
  expected: string;
  userValue: string;
}

export interface SpaceClozeGradeResult {
  results: SpaceClozeGradeItem[];
  correctCount: number;
  totalCount: number;
}

export function gradeSpaceCloze(
  exercise: SpaceClozeParagraphExercise,
  userAnswers: string[]
): SpaceClozeGradeResult {
  const results: SpaceClozeGradeItem[] = exercise.blanks.map((blank, idx) => {
    const raw = userAnswers[idx] ?? '';
    const isCorrect =
      normalizeAnswer(raw).length > 0 && normalizeAnswer(raw) === normalizeAnswer(blank.answer);
    return {
      isCorrect,
      expected: blank.answer,
      userValue: raw,
    };
  });

  return {
    results,
    correctCount: results.filter((r) => r.isCorrect).length,
    totalCount: results.length,
  };
}

export interface KeywordCoverageResult {
  matched: string[];
  missing: string[];
  scoreRatio: number;
}

export function checkKeywordCoverage(
  userText: string,
  expectedKeywords: string[]
): KeywordCoverageResult {
  if (expectedKeywords.length === 0) {
    return { matched: [], missing: [], scoreRatio: 1 };
  }
  const normalizedUser = normalizeAnswer(userText);
  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of expectedKeywords) {
    const normalizedKw = normalizeAnswer(kw);
    if (normalizedKw && normalizedUser.includes(normalizedKw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  return {
    matched,
    missing,
    scoreRatio: matched.length / expectedKeywords.length,
  };
}
