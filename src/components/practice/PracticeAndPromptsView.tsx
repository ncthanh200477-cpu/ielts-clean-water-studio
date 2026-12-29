import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Eye,
  Flame,
  Info,
  Pause,
  PenTool,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { cleanWaterTopic, vocabById } from '../../data/topics/cleanWater';
import type { EssayTypeId, QuizStats, VocabGroupId, VocabItem } from '../../types/study';
import {
  countWords,
  formatTimeMMSS,
  generateDynamicVocabDrill,
  gradeFillExercise,
  normalizeAnswer,
  type DynamicDrillItem,
} from '../../utils/quizEngine';
import { AudioButton } from '../common/AudioButton';

export type PracticeSubTab = 'quiz' | 'prompts' | 'warmup';

interface PracticeAndPromptsViewProps {
  initialSubTab?: PracticeSubTab;
  initialEssayTypeFilter?: 'all' | EssayTypeId;
  shortlistedIds: string[];
  quizStats: QuizStats;
  warmupDrafts: Record<string, string>;
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onSelectVocab: (item: VocabItem) => void;
  onOpenPromptInExam: (promptId: string) => void;
  onRecordOriginalQuiz: (correct: number, total: number) => void;
  onRecordDrillResult: (correct: number, answered: number) => void;
  onUpdateWarmupDraft: (warmupId: string, text: string) => void;
}

const WARMUP_TOTAL_SECONDS = 5 * 60;

export function PracticeAndPromptsView({
  initialSubTab = 'quiz',
  initialEssayTypeFilter = 'all',
  shortlistedIds,
  quizStats,
  warmupDrafts,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onSelectVocab,
  onOpenPromptInExam,
  onRecordOriginalQuiz,
  onRecordDrillResult,
  onUpdateWarmupDraft,
}: PracticeAndPromptsViewProps) {
  const [subTab, setSubTab] = useState<PracticeSubTab>(initialSubTab);
  const [typeFilter, setTypeFilter] = useState<'all' | EssayTypeId>(initialEssayTypeFilter);

  // Original 5-question quiz state
  const [originalAnswers, setOriginalAnswers] = useState<Record<string, string[]>>({});
  const [originalSubmitted, setOriginalSubmitted] = useState(false);

  // Dynamic drill state
  const [drillScope, setDrillScope] = useState<'all' | 'shortlist' | VocabGroupId>('all');
  const [drillSeed, setDrillSeed] = useState(1);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState(false);

  // 5-min warmup timer
  const [warmupSeconds, setWarmupSeconds] = useState(WARMUP_TOTAL_SECONDS);
  const [warmupRunning, setWarmupRunning] = useState(false);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    setTypeFilter(initialEssayTypeFilter);
  }, [initialEssayTypeFilter]);

  useEffect(() => {
    if (!warmupRunning) return;
    const id = window.setInterval(() => {
      setWarmupSeconds((s) => {
        if (s <= 1) {
          setWarmupRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [warmupRunning]);

  const originalResults = useMemo(() => {
    return cleanWaterTopic.quickExercises.map((item) =>
      gradeFillExercise(item, originalAnswers[item.id] ?? [])
    );
  }, [originalAnswers]);

  const originalCorrectTotal = originalResults.reduce((acc, r) => acc + r.correctCount, 0);
  const originalBlankTotal = originalResults.reduce((acc, r) => acc + r.totalCount, 0);

  const setOriginalBlank = (itemId: string, blankIdx: number, value: string) => {
    setOriginalAnswers((prev) => {
      const existing = [...(prev[itemId] ?? [])];
      existing[blankIdx] = value;
      return { ...prev, [itemId]: existing };
    });
  };

  const handleSubmitOriginal = () => {
    setOriginalSubmitted(true);
    onRecordOriginalQuiz(originalCorrectTotal, originalBlankTotal);
  };

  const handleRevealOriginal = () => {
    const filled: Record<string, string[]> = {};
    for (const ex of cleanWaterTopic.quickExercises) {
      filled[ex.id] = ex.blanks.map((b) => b.accepted[0]);
    }
    setOriginalAnswers(filled);
    setOriginalSubmitted(true);
  };

  const drillItems: DynamicDrillItem[] = useMemo(() => {
    const pool = cleanWaterTopic.vocabItems.filter((item) => {
      if (drillScope === 'shortlist') return shortlistedIds.includes(item.id);
      if (drillScope === 'A' || drillScope === 'B' || drillScope === 'C' || drillScope === 'D') {
        return item.group === drillScope;
      }
      return true;
    });
    return generateDynamicVocabDrill(pool, 6, drillSeed);
  }, [drillScope, drillSeed, shortlistedIds]);

  const drillScore = useMemo(() => {
    return drillItems.filter((d) => {
      const val = normalizeAnswer(drillAnswers[d.id] ?? '');
      return val.length > 0 && d.accepted.some((acc) => normalizeAnswer(acc) === val);
    }).length;
  }, [drillAnswers, drillItems]);

  const handleCheckDrill = () => {
    setDrillChecked(true);
    onRecordDrillResult(drillScore, drillItems.length);
  };

  const regenerateDrill = (nextScope = drillScope) => {
    setDrillScope(nextScope);
    setDrillSeed((s) => s + 1);
    setDrillAnswers({});
    setDrillChecked(false);
  };

  const filteredPrompts = useMemo(() => {
    if (typeFilter === 'all') return cleanWaterTopic.examPrompts;
    return cleanWaterTopic.examPrompts.filter((p) => p.essayType === typeFilter);
  }, [typeFilter]);

  const introStructures = useMemo(() => {
    return cleanWaterTopic.sentenceStructures.filter((s) => s.category === 'Mở bài');
  }, []);

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Luyện điền từ & 8 Đề dạng Cambridge
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            5 câu gốc trang 4, bài tập mở rộng từ 34 cụm từ, 8 đề dạng Cam kèm dàn ý và chế độ Khởi
            động 5 phút trước giờ thi.
          </p>
        </div>

        <div
          className="inline-flex w-fit flex-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="tablist"
          aria-label="Chọn phần luyện tập"
        >
          {(
            [
              { id: 'quiz', label: 'Điền từ', icon: Sparkles },
              { id: 'prompts', label: '8 Đề dạng Cam', icon: ClipboardList },
              { id: 'warmup', label: 'Khởi động 5p', icon: Flame },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(t.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: FILL-IN-THE-BLANK LAB */}
      {subTab === 'quiz' && (
        <div className="space-y-6">
          {/* Original 5 Questions (Page 4) */}
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                  Bài tập tự kiểm tra nhanh (5 câu gốc — Trang 4)
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Che cột trái và điền cụm từ Band 6.5 thích hợp vào chỗ trống. Hỗ trợ nhận diện đáp
                  án tương đương (ví dụ: conserve / save water).
                </p>
              </div>
              <span className="font-mono-tabular rounded-lg bg-[var(--accent-vocab-bg)] px-3 py-1.5 text-xs font-bold text-[var(--accent-vocab)]">
                Kỷ lục: {quizStats.originalBestScore}/{originalBlankTotal}
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {cleanWaterTopic.quickExercises.map((ex, exIdx) => {
                const res = originalResults[exIdx];
                return (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                  >
                    <p className="font-serif-essay text-base leading-loose text-[var(--ink-primary)]">
                      <span className="font-mono-tabular mr-2 font-sans text-sm font-bold text-[var(--accent-vocab)]">
                        {ex.number}.
                      </span>
                      {ex.segments.map((seg, sIdx) => {
                        const blank = ex.blanks[sIdx];
                        const val = originalAnswers[ex.id]?.[sIdx] ?? '';
                        const bRes = res.blanks[sIdx];
                        return (
                          <span key={sIdx}>
                            {seg}
                            {blank && (
                              <input
                                type="text"
                                value={val}
                                onChange={(e) => setOriginalBlank(ex.id, sIdx, e.target.value)}
                                aria-label={`Câu ${ex.number} chỗ trống ${sIdx + 1}`}
                                placeholder="..."
                                style={{
                                  width: `${Math.max(blank.accepted[0].length, 16) + 2}ch`,
                                }}
                                className={`mx-1.5 max-w-full rounded-lg border px-2.5 py-1 font-sans text-sm font-medium ${
                                  originalSubmitted
                                    ? bRes.isCorrect
                                      ? 'border-[var(--accent-success)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                                      : 'border-[var(--accent-danger)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]'
                                    : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                                }`}
                              />
                            )}
                          </span>
                        );
                      })}
                    </p>
                    <p className="mt-2 text-xs text-[var(--ink-muted)] italic">
                      Gợi ý: ({ex.hintVi})
                    </p>

                    {originalSubmitted && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                        {res.correctCount === res.totalCount ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-success)]">
                            <CheckCircle2 size={14} aria-hidden="true" />
                            Chính xác!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-danger)]">
                            <XCircle size={14} aria-hidden="true" />
                            Đáp án đúng:{' '}
                            <strong className="text-[var(--accent-vocab)]">
                              {ex.blanks.map((b) => b.displayAnswer).join('  /  ')}
                            </strong>
                          </span>
                        )}
                        <span className="text-[var(--ink-secondary)]">— {ex.explanationVi}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSubmitOriginal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-vocab)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-vocab-hover)]"
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Chấm bài
                </button>
                <button
                  type="button"
                  onClick={handleRevealOriginal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                >
                  <Eye size={14} aria-hidden="true" />
                  Xem đáp án
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOriginalAnswers({});
                    setOriginalSubmitted(false);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Làm lại
                </button>
              </div>

              {originalSubmitted && (
                <p className="font-mono-tabular text-base font-bold text-[var(--ink-primary)]">
                  Kết quả: {originalCorrectTotal} / {originalBlankTotal} chỗ trống
                </p>
              )}
            </div>
          </section>

          {/* Dynamic Drill Generator */}
          <section className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                  Luyện tập mở rộng (Tự sinh từ 34 cụm từ)
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Chọn nhóm muốn ôn rồi điền trực tiếp vào câu ví dụ gốc.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'shortlist', 'A', 'B', 'C', 'D'] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => regenerateDrill(sc)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      drillScope === sc
                        ? 'border-[var(--accent-structure)] bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {sc === 'all' ? 'Tất cả' : sc === 'shortlist' ? 'Tủ ghim' : `Nhóm ${sc}`}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => regenerateDrill(drillScope)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  <RefreshCw size={13} aria-hidden="true" />
                  Đề mới
                </button>
              </div>
            </div>

            {drillItems.length === 0 ? (
              <p className="mt-4 text-sm text-[var(--ink-muted)]">
                Nhóm này chưa có cụm từ nào để sinh bài tập.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {drillItems.map((item, idx) => {
                  const val = drillAnswers[item.id] ?? '';
                  const isCorrect =
                    drillChecked &&
                    normalizeAnswer(val).length > 0 &&
                    item.accepted.some((acc) => normalizeAnswer(acc) === normalizeAnswer(val));
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-serif-essay text-sm leading-loose text-[var(--ink-primary)] sm:text-base">
                          <span className="font-mono-tabular mr-2 font-sans text-xs font-bold text-[var(--accent-structure)]">
                            {idx + 1}.
                          </span>
                          {item.before}
                          <input
                            type="text"
                            value={val}
                            onChange={(e) =>
                              setDrillAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                            }
                            placeholder={item.hintVi}
                            aria-label={`Bài mở rộng câu ${idx + 1}: ${item.hintVi}`}
                            style={{
                              width: `${Math.max(item.displayAnswer.length, 16) + 2}ch`,
                            }}
                            className={`mx-1 max-w-full rounded-lg border px-2 py-1 font-sans text-xs font-semibold sm:text-sm ${
                              drillChecked
                                ? isCorrect
                                  ? 'border-[var(--accent-success)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                                  : 'border-[var(--accent-danger)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]'
                                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                            }`}
                          />
                          {item.after}
                        </p>
                        <AudioButton
                          text={item.fullSentence}
                          speakingText={speakingText}
                          isSupported={isSpeechSupported}
                          onSpeak={onSpeak}
                          label="Nghe câu ví dụ"
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                        Nhóm {item.group} • Gợi ý nghĩa: <em>{item.hintVi}</em>
                        {drillChecked && !isCorrect && (
                          <span className="ml-2 font-semibold text-[var(--accent-vocab)]">
                            → Đáp án: {item.displayAnswer}
                          </span>
                        )}
                      </p>
                    </div>
                  );
                })}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCheckDrill}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-structure)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    Kiểm tra bộ câu hỏi
                  </button>
                  <p className="font-mono-tabular text-xs font-semibold text-[var(--ink-secondary)]">
                    {drillChecked ? `Vòng này: ${drillScore}/${drillItems.length} • ` : ''}
                    Tích lũy: {quizStats.drillTotalCorrect}/{quizStats.drillTotalAnswered} câu đúng
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: 8 CAMBRIDGE-STYLE PROMPTS */}
      {subTab === 'prompts' && (
        <div className="space-y-5">
          {/* Transparency Note */}
          <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] p-4 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
            <Info
              size={18}
              className="mt-0.5 shrink-0 text-[var(--accent-warning)]"
              aria-hidden="true"
            />
            <p>
              <strong className="text-[var(--accent-warning)]">Lưu ý minh bạch về nguồn đề:</strong>{' '}
              {cleanWaterTopic.cambridgeNote}
            </p>
          </div>

          {/* 5-Type Matrix */}
          <section className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {cleanWaterTopic.essayTypeSummaries.map((t) => {
              const active = typeFilter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTypeFilter(active ? 'all' : t.id)}
                  className={`surface-card cursor-pointer rounded-xl p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)]'
                      : 'hover:border-[var(--border-strong)]'
                  }`}
                >
                  <p className="text-xs font-bold text-[var(--accent-vocab)]">{t.name}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                    {t.shortGuide}
                  </p>
                </button>
              );
            })}
          </section>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[var(--ink-secondary)]">
              Đang hiển thị {filteredPrompts.length} / {cleanWaterTopic.examPrompts.length} đề
            </p>
            {typeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className="cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-vocab)]"
              >
                Hiện tất cả 8 đề
              </button>
            )}
          </div>

          {/* Prompt Cards */}
          <div className="space-y-4">
            {filteredPrompts.map((p) => (
              <article
                key={p.id}
                className="surface-card overflow-hidden rounded-2xl border border-[var(--border-subtle)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#0c2d48] px-5 py-2.5 text-white">
                  <span className="text-xs font-bold">
                    ĐỀ {p.number} • {p.essayTypeLabel}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      p.priorityTier === 'top'
                        ? 'bg-amber-400 text-slate-950'
                        : p.priorityTier === 'high'
                          ? 'bg-sky-300 text-slate-950'
                          : 'bg-white/20 text-white'
                    }`}
                  >
                    {p.priorityLabel}
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-serif-essay text-base font-medium italic text-[var(--ink-primary)]">
                      {p.promptEn}
                    </p>
                    <AudioButton
                      text={p.promptEn}
                      speakingText={speakingText}
                      isSupported={isSpeechSupported}
                      onSpeak={onSpeak}
                      label={`Nghe đề bài số ${p.number}`}
                    />
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_270px]">
                    <div className="space-y-2.5 text-sm leading-relaxed">
                      <p className="text-[var(--ink-primary)]">
                        <strong className="text-[var(--accent-structure)]">
                          Hướng chọn & Mở bài:
                        </strong>{' '}
                        {p.strategy}
                      </p>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed">
                          <p className="font-bold text-[var(--accent-vocab)]">Body 1</p>
                          <p className="mt-1 text-[var(--ink-primary)]">{p.body1}</p>
                        </div>
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed">
                          <p className="font-bold text-[var(--accent-structure)]">Body 2</p>
                          <p className="mt-1 text-[var(--ink-primary)]">{p.body2}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                      <div>
                        <p className="text-[11px] font-bold text-[var(--ink-muted)]">
                          Cụm từ tủ nên dùng
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {p.vocabIds.map((vid, i) => {
                            const item = vocabById.get(vid);
                            const label = p.recommendedVocab[i] ?? item?.term ?? vid;
                            return (
                              <button
                                key={`${p.id}-${vid}`}
                                type="button"
                                onClick={() => item && onSelectVocab(item)}
                                className="cursor-pointer rounded-md border border-[var(--accent-vocab-border)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] font-semibold text-[var(--accent-vocab)] hover:bg-[var(--accent-vocab-bg)]"
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenPromptInExam(p.id)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-vocab)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-vocab-hover)]"
                      >
                        <PenTool size={14} aria-hidden="true" />
                        Luyện viết đề này (40p)
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 5-MINUTE PRE-EXAM WARMUP */}
      {subTab === 'warmup' && (
        <div className="space-y-5">
          {/* 5-min Countdown */}
          <section className="surface-card flex flex-col gap-4 rounded-2xl border-l-4 border-l-[var(--accent-warning)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold text-[var(--accent-warning)]">
                Khởi động 5 phút trước giờ thi
              </p>
              <p className="font-mono-tabular mt-1 text-4xl font-bold text-[var(--ink-primary)]">
                {formatTimeMMSS(warmupSeconds)}
              </p>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Tự viết nhanh 2 câu Mở bài (Paraphrase + Thesis Statement) cho Đề 1 & Đề 6.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWarmupRunning((r) => !r)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-warning)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                {warmupRunning ? (
                  <>
                    <Pause size={16} aria-hidden="true" />
                    Tạm dừng
                  </>
                ) : (
                  <>
                    <Play size={16} aria-hidden="true" />
                    {warmupSeconds < WARMUP_TOTAL_SECONDS ? 'Tiếp tục' : 'Bắt đầu 5 phút'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setWarmupRunning(false);
                  setWarmupSeconds(WARMUP_TOTAL_SECONDS);
                }}
                aria-label="Đặt lại đồng hồ 5 phút"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <RotateCcw size={16} aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* 3 Intro Frames Reference */}
          <section className="grid gap-3 md:grid-cols-3">
            {introStructures.map((str) => (
              <div key={str.id} className="surface-card rounded-2xl p-4">
                <p className="text-xs font-bold text-[var(--accent-structure)]">
                  Khung #{str.number}: {str.role}
                </p>
                <p className="font-mono-tabular mt-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  {str.pattern}
                </p>
                <p className="font-serif-essay mt-1.5 text-xs text-[var(--ink-secondary)] italic">
                  {str.example}
                </p>
              </div>
            ))}
          </section>

          {/* 2 Warmup Editors */}
          <div className="grid gap-5 lg:grid-cols-2">
            {cleanWaterTopic.warmupTasks.map((task) => {
              const prompt = cleanWaterTopic.examPrompts.find((p) => p.id === task.promptId);
              const text = warmupDrafts[task.id] ?? '';
              const wc = countWords(text);
              return (
                <article key={task.id} className="surface-card flex flex-col gap-3 rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-[var(--ink-primary)]">{task.title}</h2>
                    <span
                      className={`font-mono-tabular rounded-lg px-2 py-1 text-xs font-bold ${
                        wc >= 30 && wc <= 55
                          ? 'bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                          : 'bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {wc} từ (~40 từ chuẩn)
                    </span>
                  </div>
                  {prompt && (
                    <p className="font-serif-essay rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-sm italic text-[var(--ink-primary)]">
                      {prompt.promptEn}
                    </p>
                  )}
                  <p className="text-xs text-[var(--ink-secondary)]">{task.instruction}</p>
                  <textarea
                    value={text}
                    onChange={(e) => onUpdateWarmupDraft(task.id, e.target.value)}
                    rows={5}
                    aria-label={task.title}
                    placeholder="Viết 2 câu Mở bài tại đây (tự lưu)..."
                    className="font-serif-essay w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--ink-primary)] placeholder:font-sans placeholder:text-xs placeholder:text-[var(--ink-muted)]"
                  />
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
