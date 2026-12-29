import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  BookOpenText,
} from 'lucide-react';
import { cleanWaterTopic, structureById, vocabById } from '../../data/topics/cleanWater';
import type { PromptDraft, VocabItem } from '../../types/study';
import {
  analyzeDraftForBand65Traps,
  countWords,
  formatTimeMMSS,
  normalizeAnswer,
} from '../../utils/quizEngine';
import { createEmptyDraft } from '../../hooks/useStudyProgress';
import { AudioButton } from '../common/AudioButton';

export type EssaySubTab = 'model' | 'exam';

interface EssayAndExamStudioViewProps {
  initialSubTab?: EssaySubTab;
  initialPromptId?: string;
  shortlistedIds: string[];
  completedChecklistIds: string[];
  draftsByPromptId: Record<string, PromptDraft>;
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onSelectVocab: (item: VocabItem) => void;
  onToggleChecklist: (id: string) => void;
  onUpdateDraft: (promptId: string, patch: Partial<PromptDraft>) => void;
}

const TOTAL_EXAM_SECONDS = 40 * 60;

export function EssayAndExamStudioView({
  initialSubTab = 'model',
  initialPromptId = 'prompt-2',
  shortlistedIds,
  completedChecklistIds,
  draftsByPromptId,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onSelectVocab,
  onToggleChecklist,
  onUpdateDraft,
}: EssayAndExamStudioViewProps) {
  const [subTab, setSubTab] = useState<EssaySubTab>(initialSubTab);

  // Model essay interactive controls
  const [showVocabHighlight, setShowVocabHighlight] = useState(true);
  const [showStructureHighlight, setShowStructureHighlight] = useState(true);
  const [clozeMode, setClozeMode] = useState(false);
  const [clozeInputs, setClozeInputs] = useState<Record<string, string>>({});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [activeStructureNote, setActiveStructureNote] = useState<string | null>(null);

  // Exam studio state
  const [activePromptId, setActivePromptId] = useState(initialPromptId);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_EXAM_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (initialPromptId) {
      setActivePromptId(initialPromptId);
    }
  }, [initialPromptId]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const modelEssayPlainText = useMemo(() => {
    return cleanWaterTopic.modelEssayParagraphs
      .map((p) => p.tokens.map((t) => t.text).join(''))
      .join('\n\n');
  }, []);

  const modelWordCount = useMemo(() => countWords(modelEssayPlainText), [modelEssayPlainText]);

  const clozeTokens = useMemo(() => {
    return cleanWaterTopic.modelEssayParagraphs.flatMap((p) =>
      p.tokens.filter((t) => Boolean(t.clozeId))
    );
  }, []);

  const clozeScore = useMemo(() => {
    if (!clozeChecked) return 0;
    return clozeTokens.filter((t) => {
      const val = normalizeAnswer(clozeInputs[t.clozeId!] ?? '');
      return val.length > 0 && val === normalizeAnswer(t.text);
    }).length;
  }, [clozeChecked, clozeInputs, clozeTokens]);

  // Active exam phase based on elapsed minutes
  const elapsedSeconds = TOTAL_EXAM_SECONDS - secondsLeft;
  const elapsedMinutes = elapsedSeconds / 60;
  const activeStepIndex = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < cleanWaterTopic.examTimingSteps.length; i += 1) {
      acc += cleanWaterTopic.examTimingSteps[i].minutes;
      if (elapsedMinutes < acc) return i;
    }
    return cleanWaterTopic.examTimingSteps.length - 1;
  }, [elapsedMinutes]);

  const jumpToPhase = (stepIdx: number) => {
    let startMin = 0;
    for (let i = 0; i < stepIdx; i += 1) {
      startMin += cleanWaterTopic.examTimingSteps[i].minutes;
    }
    setSecondsLeft(Math.max(0, (40 - startMin) * 60));
  };

  const activePrompt =
    cleanWaterTopic.examPrompts.find((p) => p.id === activePromptId) ??
    cleanWaterTopic.examPrompts[1];
  const draft: PromptDraft = draftsByPromptId[activePrompt.id] ?? createEmptyDraft();
  const draftWordCount = countWords(draft.essayText);
  const trapWarnings = useMemo(
    () => analyzeDraftForBand65Traps(draft.essayText),
    [draft.essayText]
  );

  const togglePhraseInDraft = (phrase: string) => {
    const exists = draft.selectedPhrases.includes(phrase);
    const next = exists
      ? draft.selectedPhrases.filter((p) => p !== phrase)
      : [...draft.selectedPhrases, phrase];
    onUpdateDraft(activePrompt.id, { selectedPhrases: next });
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Bài mẫu {modelWordCount} từ & Phòng luyện viết 40 phút
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Học thuộc khung câu trực tiếp trên bài mẫu chuẩn Band 6.5 rồi thực hành viết có đồng hồ
            & bộ quét lỗi tự động.
          </p>
        </div>

        <div
          className="inline-flex w-fit rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="tablist"
          aria-label="Chọn chế độ bài mẫu hoặc luyện viết"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'model'}
            onClick={() => setSubTab('model')}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              subTab === 'model'
                ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <BookOpenText size={15} aria-hidden="true" />
            Bài mẫu {modelWordCount} từ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'exam'}
            onClick={() => setSubTab('exam')}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              subTab === 'exam'
                ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <PenTool size={15} aria-hidden="true" />
            Phòng thi 40 phút
          </button>
        </div>
      </header>

      {/* MODEL ESSAY TAB */}
      {subTab === 'model' && (
        <div className="space-y-4">
          {/* Prompt Box */}
          <div className="surface-card rounded-2xl border-l-4 border-l-[var(--accent-vocab)] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[var(--accent-vocab)]">
                  Đề bài mẫu (Dạng Problem – Solution)
                </p>
                <p className="font-serif-essay mt-1.5 text-base font-medium italic text-[var(--ink-primary)]">
                  {cleanWaterTopic.modelEssayPrompt}
                </p>
              </div>
              <AudioButton
                text={modelEssayPlainText}
                speakingText={speakingText}
                isSupported={isSpeechSupported}
                onSpeak={onSpeak}
                label="Nghe đọc toàn bộ bài mẫu"
                size="md"
              />
            </div>
          </div>

          {/* Toggle Controls */}
          <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowVocabHighlight((v) => !v)}
                aria-pressed={showVocabHighlight}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  showVocabHighlight
                    ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                }`}
              >
                Cụm từ Band 6.5 (xanh đậm)
              </button>
              <button
                type="button"
                onClick={() => setShowStructureHighlight((v) => !v)}
                aria-pressed={showStructureHighlight}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  showStructureHighlight
                    ? 'border-[var(--accent-structure)] bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                }`}
              >
                Cấu trúc liên kết (xanh nghiêng)
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setClozeMode((c) => !c);
                  setClozeChecked(false);
                }}
                aria-pressed={clozeMode}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  clozeMode
                    ? 'border-[var(--accent-warning)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <Sparkles size={14} aria-hidden="true" />
                {clozeMode ? 'Tắt chế độ đục lỗ' : `Luyện đục lỗ (${clozeTokens.length} chỗ)`}
              </button>
              <span className="font-mono-tabular rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink-primary)]">
                {modelWordCount} từ
              </span>
            </div>
          </div>

          {activeStructureNote && !clozeMode && (
            <div className="rounded-xl border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)] px-4 py-2.5 text-xs text-[var(--ink-primary)]">
              {activeStructureNote}
            </div>
          )}

          {/* Essay Body */}
          <article className="surface-card space-y-5 rounded-2xl p-5 sm:p-8">
            {cleanWaterTopic.modelEssayParagraphs.map((para) => (
              <div
                key={para.id}
                className="grid gap-2 border-b border-[var(--border-subtle)] pb-5 last:border-b-0 last:pb-0 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6"
              >
                <div className="pt-1">
                  <span className="inline-flex rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-bold text-[var(--ink-secondary)]">
                    {para.label}
                  </span>
                </div>
                <p className="font-serif-essay max-w-[68ch] text-[16px] text-[var(--ink-primary)]">
                  {para.tokens.map((token, idx) => {
                    if (clozeMode && token.clozeId) {
                      const val = clozeInputs[token.clozeId] ?? '';
                      const isCorrect =
                        clozeChecked && normalizeAnswer(val) === normalizeAnswer(token.text);
                      const hint = token.vocabId ? vocabById.get(token.vocabId)?.meaningVi : '';
                      return (
                        <span key={idx} className="mx-1 inline-flex flex-col align-baseline">
                          <input
                            type="text"
                            value={val}
                            onChange={(e) =>
                              setClozeInputs((prev) => ({
                                ...prev,
                                [token.clozeId!]: e.target.value,
                              }))
                            }
                            placeholder={hint || 'điền cụm từ'}
                            aria-label={`Chỗ trống: ${hint || token.clozeId}`}
                            style={{ width: `${Math.max(token.text.length, 14) + 2}ch` }}
                            className={`max-w-full rounded border px-1.5 py-0.5 font-sans text-xs font-medium ${
                              clozeChecked
                                ? isCorrect
                                  ? 'border-[var(--accent-success)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                                  : 'border-[var(--accent-danger)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]'
                                : 'border-[var(--accent-warning)] bg-[var(--accent-warning-bg)] text-[var(--ink-primary)]'
                            }`}
                          />
                          {clozeChecked && !isCorrect && (
                            <span className="font-sans text-[10px] font-semibold text-[var(--accent-vocab)]">
                              {token.text}
                            </span>
                          )}
                        </span>
                      );
                    }

                    if (token.type === 'vocab' && showVocabHighlight) {
                      const vocab = token.vocabId ? vocabById.get(token.vocabId) : undefined;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => vocab && onSelectVocab(vocab)}
                          title={vocab ? `Bấm xem nghĩa: ${vocab.meaningVi}` : undefined}
                          className="inline cursor-pointer rounded px-0.5 font-semibold text-[var(--accent-vocab)] underline decoration-[var(--accent-vocab-border)] decoration-2 underline-offset-2 transition-colors hover:bg-[var(--accent-vocab-bg)]"
                        >
                          {token.text}
                        </button>
                      );
                    }

                    if (token.type === 'structure' && showStructureHighlight) {
                      const str = token.structureId
                        ? structureById.get(token.structureId)
                        : undefined;
                      return (
                        <span
                          key={idx}
                          onClick={() => {
                            if (str) {
                              setActiveStructureNote(
                                `Khung cấu trúc #${str.number} (${str.role}): ${str.pattern}`
                              );
                            }
                          }}
                          className={`font-medium text-[var(--accent-structure)] italic ${
                            str ? 'cursor-pointer hover:bg-[var(--accent-structure-bg)]' : ''
                          }`}
                          title={str ? `Khung #${str.number}: ${str.role}` : 'Từ nối liên kết'}
                        >
                          {token.text}
                        </span>
                      );
                    }

                    return <span key={idx}>{token.text}</span>;
                  })}
                </p>
              </div>
            ))}

            {clozeMode && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setClozeChecked(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-vocab)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-vocab-hover)]"
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    Chấm bài đục lỗ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const filled: Record<string, string> = {};
                      for (const t of clozeTokens) {
                        if (t.clozeId) filled[t.clozeId] = t.text;
                      }
                      setClozeInputs(filled);
                      setClozeChecked(true);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                  >
                    <Eye size={14} aria-hidden="true" />
                    Hiện hết đáp án
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setClozeInputs({});
                      setClozeChecked(false);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Xóa làm lại
                  </button>
                </div>

                {clozeChecked && (
                  <p className="font-mono-tabular text-sm font-bold text-[var(--ink-primary)]">
                    Đúng {clozeScore} / {clozeTokens.length} chỗ trống
                  </p>
                )}
              </div>
            )}
          </article>
        </div>
      )}

      {/* 40-MINUTE EXAM STUDIO TAB */}
      {subTab === 'exam' && (
        <div className="space-y-5">
          {/* Timer & Pacing Steps */}
          <section className="surface-card rounded-2xl p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  Đồng hồ luyện thi (Khung 4 đoạn chuẩn)
                </p>
                <p
                  className={`font-mono-tabular mt-1 text-4xl font-bold tracking-tight ${
                    secondsLeft <= 180 ? 'text-[var(--accent-danger)]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {formatTimeMMSS(secondsLeft)}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  Chặng hiện tại:{' '}
                  <strong className="text-[var(--accent-vocab)]">
                    {cleanWaterTopic.examTimingSteps[activeStepIndex].step}.{' '}
                    {cleanWaterTopic.examTimingSteps[activeStepIndex].title}
                  </strong>{' '}
                  — {cleanWaterTopic.examTimingSteps[activeStepIndex].tasks}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-vocab)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-vocab-hover)]"
                >
                  {timerRunning ? (
                    <>
                      <Pause size={16} aria-hidden="true" />
                      Tạm dừng
                    </>
                  ) : (
                    <>
                      <Play size={16} aria-hidden="true" />
                      {secondsLeft < TOTAL_EXAM_SECONDS ? 'Tiếp tục' : 'Bắt đầu 40p'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(TOTAL_EXAM_SECONDS);
                  }}
                  aria-label="Đặt lại đồng hồ 40 phút"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                >
                  <RotateCcw size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {cleanWaterTopic.examTimingSteps.map((step, idx) => {
                const active = idx === activeStepIndex;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => jumpToPhase(idx)}
                    className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors ${
                      active
                        ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="text-[11px] font-bold text-[var(--ink-primary)]">
                      {step.step}. {step.title}
                    </p>
                    <p className="font-mono-tabular mt-0.5 text-[11px] text-[var(--ink-muted)]">
                      {step.durationLabel} • {step.targetLength}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Prompt Selector */}
          <section className="surface-card rounded-2xl p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor="exam-prompt-select"
                className="text-xs font-bold text-[var(--ink-muted)]"
              >
                Chọn đề luyện viết
              </label>
              <select
                id="exam-prompt-select"
                value={activePrompt.id}
                onChange={(e) => setActivePromptId(e.target.value)}
                className="h-9 cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm font-medium text-[var(--ink-primary)]"
              >
                {cleanWaterTopic.examPrompts.map((p) => (
                  <option key={p.id} value={p.id}>
                    Đề {p.number}: {p.shortTitle} ({p.essayTypeLabel.split('(')[0].trim()})
                  </option>
                ))}
              </select>
            </div>
            <p className="font-serif-essay mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-base font-medium text-[var(--ink-primary)]">
              {activePrompt.promptEn}
            </p>
          </section>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
            {/* Editor + Quick Scratchpad */}
            <div className="space-y-4">
              {/* Quick Scratchpad */}
              <section className="surface-card rounded-2xl p-5">
                <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                  Góc tự ghi nháp / Lập dàn ý nhanh (5 phút đầu)
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="draft-keywords"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Dạng đề & từ khóa chính
                    </label>
                    <input
                      id="draft-keywords"
                      type="text"
                      value={draft.topicTypeAndKeywords}
                      onChange={(e) =>
                        onUpdateDraft(activePrompt.id, { topicTypeAndKeywords: e.target.value })
                      }
                      placeholder="VD: Causes & Solutions — lack clean water..."
                      className="mt-1 h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--ink-primary)]"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                      5 cụm từ tủ sẽ dùng ({draft.selectedPhrases.length}/5)
                    </span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {activePrompt.recommendedVocab.map((phrase) => {
                        const selected = draft.selectedPhrases.includes(phrase);
                        return (
                          <button
                            key={phrase}
                            type="button"
                            onClick={() => togglePhraseInDraft(phrase)}
                            className={`cursor-pointer rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                              selected
                                ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                            }`}
                          >
                            {phrase}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="draft-body1"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Body 1 (Ý 1 + Ý 2)
                    </label>
                    <input
                      id="draft-body1"
                      type="text"
                      value={draft.body1Notes}
                      onChange={(e) =>
                        onUpdateDraft(activePrompt.id, { body1Notes: e.target.value })
                      }
                      placeholder="VD: Ô nhiễm công nghiệp + Hạ tầng cũ..."
                      className="mt-1 h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--ink-primary)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="draft-body2"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Body 2 (Ý 1 + Ý 2)
                    </label>
                    <input
                      id="draft-body2"
                      type="text"
                      value={draft.body2Notes}
                      onChange={(e) =>
                        onUpdateDraft(activePrompt.id, { body2Notes: e.target.value })
                      }
                      placeholder="VD: Chính phủ xây nhà máy + Cá nhân tiết kiệm..."
                      className="mt-1 h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--ink-primary)]"
                    />
                  </div>
                </div>
                {shortlistedIds.length > 0 && (
                  <p className="mt-3 text-[11px] text-[var(--ink-muted)]">
                    Bạn đã ghim {shortlistedIds.length} cụm trong Tủ 5–7 cụm ở mục Từ vựng — hãy ưu
                    tiên dùng tự nhiên 4–6 cụm mỗi bài.
                  </p>
                )}
              </section>

              {/* Writing Textarea */}
              <section className="surface-card rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="exam-essay-textarea"
                    className="text-sm font-bold text-[var(--ink-primary)]"
                  >
                    Bài làm của bạn (tự lưu trên trình duyệt)
                  </label>
                  <span
                    className={`font-mono-tabular inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold ${
                      draftWordCount >= 260 && draftWordCount <= 290
                        ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                        : draftWordCount > 290
                          ? 'border-[var(--accent-vocab-border)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                          : 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                    }`}
                  >
                    {draftWordCount} / 260–290 từ
                  </span>
                </div>
                <textarea
                  id="exam-essay-textarea"
                  value={draft.essayText}
                  onChange={(e) => onUpdateDraft(activePrompt.id, { essayText: e.target.value })}
                  rows={14}
                  placeholder="Viết bài luận 4 đoạn của bạn tại đây (Introduction → Body 1 → Body 2 → Conclusion)..."
                  className="font-serif-essay mt-3 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-[15px] text-[var(--ink-primary)] placeholder:font-sans placeholder:text-sm placeholder:text-[var(--ink-muted)]"
                />
              </section>
            </div>

            {/* Right Sidebar: 3-Min Audit + Live Trap Detector */}
            <aside className="space-y-4">
              <section className="surface-card rounded-2xl border-t-4 border-t-[var(--accent-warning)] p-5">
                <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                  Checklist 3 lỗi nhỏ cần rà 3 phút cuối
                </h2>
                <div className="mt-3 space-y-2.5">
                  {cleanWaterTopic.last3MinChecks.map((chk) => {
                    const checked = completedChecklistIds.includes(chk.id);
                    return (
                      <label
                        key={chk.id}
                        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleChecklist(chk.id)}
                          className="mt-0.5 h-4 w-4 accent-[var(--accent-success)]"
                        />
                        <div className="text-xs leading-relaxed">
                          <p className="font-bold text-[var(--ink-primary)]">{chk.title}</p>
                          <p className="mt-0.5 text-[var(--ink-secondary)]">{chk.detail}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </section>

              <section className="surface-card rounded-2xl p-5">
                <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
                  <AlertTriangle
                    size={16}
                    className={
                      trapWarnings.length > 0
                        ? 'text-[var(--accent-danger)]'
                        : 'text-[var(--accent-success)]'
                    }
                    aria-hidden="true"
                  />
                  Bộ quét lỗi tự động Band 6.5
                </h2>
                {draft.essayText.trim().length === 0 ? (
                  <p className="mt-2 text-xs text-[var(--ink-muted)]">
                    Bắt đầu gõ bài viết — hệ thống sẽ tự kiểm tra lỗi “a clean water”, “many
                    waters”, “lack of”, “impose fines for”, và “access to”.
                  </p>
                ) : trapWarnings.length === 0 ? (
                  <p className="mt-2 flex items-center gap-2 rounded-xl bg-[var(--accent-success-bg)] p-3 text-xs font-medium text-[var(--accent-success)]">
                    <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
                    Chưa phát hiện bẫy giới từ hay danh từ không đếm được nào!
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {trapWarnings.map((w) => (
                      <li
                        key={w.id}
                        className="rounded-xl border border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] p-3 text-xs"
                      >
                        <p className="font-bold text-[var(--accent-danger)]">
                          {w.title}: “{w.matchText}”
                        </p>
                        <p className="mt-1 leading-relaxed text-[var(--ink-primary)]">
                          {w.suggestion}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
