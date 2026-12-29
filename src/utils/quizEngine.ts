import type { QuickExerciseItem, VocabItem } from '../types/study';

export function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:"'()]/g, '')
    .replace(/\s+/g, ' ');
}

export interface BlankGradeResult {
  isCorrect: boolean;
  userValue: string;
  displayAnswer: string;
}

export interface ExerciseGradeResult {
  itemId: string;
  blanks: BlankGradeResult[];
  correctCount: number;
  totalCount: number;
}

export function gradeFillExercise(
  item: QuickExerciseItem,
  userAnswers: string[]
): ExerciseGradeResult {
  const blanks: BlankGradeResult[] = item.blanks.map((blank, idx) => {
    const raw = userAnswers[idx] ?? '';
    const normalized = normalizeAnswer(raw);
    const isCorrect =
      normalized.length > 0 && blank.accepted.some((acc) => normalizeAnswer(acc) === normalized);
    return {
      isCorrect,
      userValue: raw,
      displayAnswer: blank.displayAnswer,
    };
  });

  return {
    itemId: item.id,
    blanks,
    correctCount: blanks.filter((b) => b.isCorrect).length,
    totalCount: blanks.length,
  };
}

export interface DynamicDrillItem {
  id: string;
  vocabId: string;
  group: VocabItem['group'];
  before: string;
  after: string;
  hintVi: string;
  displayAnswer: string;
  accepted: string[];
  fullSentence: string;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function generateDynamicVocabDrill(
  items: VocabItem[],
  count = 6,
  seedOffset = 0
): DynamicDrillItem[] {
  const pool = items.filter((item) => item.exampleEn && item.highlightText);
  if (pool.length === 0) return [];

  // Deterministic-friendly shuffle when seedOffset is used in tests; varied in UI
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const rand =
      seedOffset > 0 ? Math.abs(Math.sin((i + 1) * 9301 + seedOffset * 49297)) : Math.random();
    const j = Math.floor(rand * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, Math.min(count, copy.length)).map((item) => {
    const regex = new RegExp(escapeRegex(item.highlightText), 'i');
    const match = item.exampleEn.match(regex);
    const matchedText = match ? match[0] : item.highlightText;
    const index = match ? (match.index ?? 0) : -1;

    const before = index >= 0 ? item.exampleEn.slice(0, index) : '';
    const after = index >= 0 ? item.exampleEn.slice(index + matchedText.length) : '';

    const acceptedSet = new Set<string>([
      matchedText,
      item.highlightText,
      ...(item.aliases ?? []),
      ...item.term.split('/').map((part) => part.replace(/\[sb\]/gi, '').trim()),
    ]);

    return {
      id: `drill-${item.id}`,
      vocabId: item.id,
      group: item.group,
      before,
      after,
      hintVi: item.meaningVi,
      displayAnswer: matchedText,
      accepted: Array.from(acceptedSet).filter(Boolean),
      fullSentence: item.exampleEn,
    };
  });
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export interface DraftTrapWarning {
  id: string;
  severity: 'error' | 'warning';
  matchText: string;
  title: string;
  suggestion: string;
}

interface TrapRule {
  id: string;
  regex: RegExp;
  severity: 'error' | 'warning';
  title: string;
  suggestion: string;
}

const BAND_65_TRAP_RULES: TrapRule[] = [
  {
    id: 'uncountable-a-water',
    regex:
      /\b(?:a|an)\s+(?:clean|fresh|safe|potable|drinking)?\s*water\b(?!\s+(?:supply|source|system|plant|shortage|problem|issue|crisis|bill|pipe))/gi,
    severity: 'error',
    title: 'Lỗi danh từ không đếm được ("a water")',
    suggestion:
      'Không dùng "a/an" trước "water". Hãy đổi thành "clean water", "safe drinking water" hoặc "an adequate water supply".',
  },
  {
    id: 'uncountable-many-waters',
    regex: /\b(?:many|several|few)\s+waters\b/gi,
    severity: 'error',
    title: 'Lỗi số nhiều ("many waters")',
    suggestion:
      '"Water" không đếm được. Dùng "a large amount of water" hoặc "water sources" thay vì "waters".',
  },
  {
    id: 'number-of-water',
    regex:
      /\b(?:a\s+)?(?:large|huge|great|small)\s+number\s+of\s+(?:clean\s+|fresh\s+|safe\s+|potable\s+|drinking\s+)?water\b/gi,
    severity: 'error',
    title: 'Dùng sai "number of water"',
    suggestion: 'Thay "number of" bằng "amount of": ví dụ "a large amount of clean water".',
  },
  {
    id: 'lack-of-as-verb',
    regex:
      /\b(?:people|families|citizens|communities|children|countries|regions|millions|many|still)\s+lack\s+of\s+/gi,
    severity: 'error',
    title: 'Lỗi giới từ sau động từ "lack"',
    suggestion:
      'Khi là động từ, "lack" không đi với "of": viết "people lack clean water" (chỉ dùng "a lack of" khi là danh từ).',
  },
  {
    id: 'impose-fines-for',
    regex:
      /\bimpose\s+(?:heavy\s+|strict\s+)?fines?\s+for\s+(?:companies|factories|polluters|people|individuals|firms|industries|businesses)\b/gi,
    severity: 'error',
    title: 'Lỗi giới từ "impose fines for"',
    suggestion: 'Dùng giới từ "on" trước đối tượng bị phạt: "impose heavy fines on companies...".',
  },
  {
    id: 'access-to-as-verb',
    regex: /\b(?:cannot|can't|to|could\s+not|do\s+not|don't|easily)\s+access\s+to\s+/gi,
    severity: 'warning',
    title: 'Thừa giới từ "to" sau động từ "access"',
    suggestion:
      'Khi "access" là động từ thì không có "to": viết "cannot access clean water" (danh từ mới dùng "access to").',
  },
  {
    id: 'missing-to-after-access-noun',
    regex:
      /\b(?:have|has|limited|poor|equal|better|no)\s+access\s+(?:clean|safe|fresh|potable|drinking)\s+water\b/gi,
    severity: 'error',
    title: 'Thiếu giới từ "to" sau danh từ "access"',
    suggestion: 'Khi "access" là danh từ, bắt buộc có "to": viết "limited access to clean water".',
  },
];

export function analyzeDraftForBand65Traps(text: string): DraftTrapWarning[] {
  if (!text.trim()) return [];
  const warnings: DraftTrapWarning[] = [];
  const seen = new Set<string>();

  for (const rule of BAND_65_TRAP_RULES) {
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

  return warnings;
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
