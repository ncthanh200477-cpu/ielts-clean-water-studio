import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenText,
  CheckCircle2,
  Columns2,
  Eye,
  EyeOff,
  Pause,
  PenTool,
  Play,
  RotateCcw,
} from 'lucide-react';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import { countWords, formatTimeMMSS } from '../../utils/quizEngine';
import { analyzeSpaceDraftForBand50Traps } from '../../utils/spaceEngine';
import { AudioButton } from '../common/AudioButton';

export type SpaceEssaysSubTab = 'essays' | 'exam';

export interface SpaceEssaysViewProps {
  initialSubTab?: SpaceEssaysSubTab;
  initialPromptId?: 'space-main' | 'space-bonus';
  completedChecklistIds: string[];
  draftsByPromptId: Record<string, string>;
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onToggleChecklist: (id: string) => void;
  onUpdateDraft: (promptId: string, text: string) => void;
}

type EssaySelection = 'essay-a' | 'essay-b' | 'compare' | 'essay-c';

const TOTAL_EXAM_SECONDS = 40 * 60;

export function SpaceEssaysView({
  initialSubTab = 'essays',
  initialPromptId = 'space-main',
  completedChecklistIds,
  draftsByPromptId,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onToggleChecklist,
  onUpdateDraft,
}: SpaceEssaysViewProps) {
  const [subTab, setSubTab] = useState<SpaceEssaysSubTab>(initialSubTab);
  const [selectedEssay, setSelectedEssay] = useState<EssaySelection>('essay-a');
  const [reverseTranslateMode, setReverseTranslateMode] = useState(false);
  const [revealedParagraphIds, setRevealedParagraphIds] = useState<string[]>([]);

  // Exam timer & prompt state
  const [activePromptId, setActivePromptId] = useState<'space-main' | 'space-bonus'>(
    initialPromptId
  );
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_EXAM_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    setActivePromptId(initialPromptId);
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

  const activeModelEssay =
    selectedEssay === 'essay-b' ? intelligentLifeTopic.essayB : intelligentLifeTopic.essayA;

  const activeModelFullText = useMemo(
    () => activeModelEssay.paragraphs.map((p) => p.en).join('\n\n'),
    [activeModelEssay]
  );

  const activeModelWordCount = useMemo(
    () => countWords(activeModelFullText),
    [activeModelFullText]
  );

  const essayCFullText = useMemo(() => intelligentLifeTopic.essayC.paragraphs.join('\n\n'), []);

  const essayCWordCount = useMemo(() => countWords(essayCFullText), [essayCFullText]);

  const activePrompt =
    intelligentLifeTopic.examPrompts.find((p) => p.id === activePromptId) ??
    intelligentLifeTopic.examPrompts[0];

  const draftText = draftsByPromptId[activePrompt.id] ?? '';
  const draftWordCount = useMemo(() => countWords(draftText), [draftText]);
  const trapWarnings = useMemo(() => analyzeSpaceDraftForBand50Traps(draftText), [draftText]);

  const toggleRevealParagraph = (id: string) => {
    setRevealedParagraphIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleReverseMode = () => {
    setReverseTranslateMode((prev) => {
      if (!prev) {
        setRevealedParagraphIds([]);
      }
      return !prev;
    });
  };

  const checkedCount = intelligentLifeTopic.selfCheckList.filter((item) =>
    completedChecklistIds.includes(item.id)
  ).length;

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            3 Bài mẫu song ngữ & Phòng thi 40 phút
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Đối chiếu trực tiếp bài Band 6.0 và 6.5, luyện tập dịch ngược Việt → Anh (Ngày 3), và
            viết bài hoàn chỉnh có bộ quét 6 lỗi Vietlish.
          </p>
        </div>

        <div
          className="no-scrollbar inline-flex w-full max-w-full shrink-0 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 lg:w-fit"
          role="tablist"
          aria-label="Chọn bài mẫu hoặc phòng thi 40 phút"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'essays'}
            onClick={() => setSubTab('essays')}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
              subTab === 'essays'
                ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <BookOpenText size={15} aria-hidden="true" />3 Bài mẫu song ngữ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'exam'}
            onClick={() => setSubTab('exam')}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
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

      {/* ESSAYS SUB-TAB */}
      {subTab === 'essays' && (
        <div className="space-y-4">
          {/* Essay Selector */}
          <div className="surface-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="no-scrollbar flex gap-1.5 overflow-x-auto"
              role="tablist"
              aria-label="Chọn bài mẫu"
            >
              {(
                [
                  { id: 'essay-a', label: 'Bài A (6.0)' },
                  { id: 'essay-b', label: 'Bài B (6.5)' },
                  { id: 'compare', label: 'So sánh 6.0 vs 6.5' },
                  { id: 'essay-c', label: 'Bài C (Đề phụ)' },
                ] as const
              ).map((item) => {
                const active = selectedEssay === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedEssay(item.id);
                      setRevealedParagraphIds([]);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {item.id === 'compare' && <Columns2 size={14} aria-hidden="true" />}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {(selectedEssay === 'essay-a' || selectedEssay === 'essay-b') && (
              <button
                type="button"
                onClick={handleToggleReverseMode}
                aria-pressed={reverseTranslateMode}
                className={`inline-flex w-fit cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  reverseTranslateMode
                    ? 'border-[var(--accent-warning)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {reverseTranslateMode ? (
                  <Eye size={14} aria-hidden="true" />
                ) : (
                  <EyeOff size={14} aria-hidden="true" />
                )}
                Chế độ Tập dịch ngược (Che tiếng Anh)
              </button>
            )}
          </div>

          {/* Prompt box for Essay A, B, Compare */}
          {selectedEssay !== 'essay-c' && (
            <section className="surface-card rounded-2xl border-l-4 border-l-[var(--accent-vocab)] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[var(--accent-vocab)]">
                    {intelligentLifeTopic.mainPrompt.essayTypeLabel}
                  </p>
                  <p className="font-serif-essay mt-1.5 text-base font-medium italic text-[var(--ink-primary)]">
                    {intelligentLifeTopic.mainPrompt.promptEn}
                  </p>
                </div>
                <AudioButton
                  text={intelligentLifeTopic.mainPrompt.promptEn}
                  speakingText={speakingText}
                  isSupported={isSpeechSupported}
                  onSpeak={onSpeak}
                  label="Nghe đề bài chính"
                />
              </div>
            </section>
          )}

          {/* Essay A or Essay B single bilingual view */}
          {(selectedEssay === 'essay-a' || selectedEssay === 'essay-b') && (
            <article className="surface-card space-y-5 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                      {activeModelEssay.title}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        selectedEssay === 'essay-b'
                          ? 'bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                          : 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                      }`}
                    >
                      {activeModelEssay.bandLabel}
                    </span>
                    <span className="font-mono-tabular rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-muted)]">
                      {activeModelWordCount} từ ({activeModelEssay.approxWords})
                    </span>
                  </div>
                  {activeModelEssay.introNote && (
                    <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                      {activeModelEssay.introNote}
                    </p>
                  )}
                </div>

                <AudioButton
                  text={activeModelFullText}
                  speakingText={speakingText}
                  isSupported={isSpeechSupported}
                  onSpeak={onSpeak}
                  label={`Nghe toàn bộ ${activeModelEssay.title}`}
                  size="md"
                />
              </div>

              {reverseTranslateMode && (
                <div className="rounded-xl border border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] p-3 text-xs leading-relaxed text-[var(--ink-primary)]">
                  <strong className="text-[var(--accent-warning)]">
                    Gợi ý Ngày 3 (Tập dịch ngược):
                  </strong>{' '}
                  Nhìn cột tiếng Việt, tự nói hoặc viết lại câu tiếng Anh của từng đoạn rồi bấm
                  “Hiện tiếng Anh” để đối chiếu.
                </div>
              )}

              <div className="space-y-4">
                {activeModelEssay.paragraphs.map((para) => {
                  const isHidden = reverseTranslateMode && !revealedParagraphIds.includes(para.id);
                  return (
                    <div
                      key={para.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-bold text-[var(--accent-vocab)]">
                          {para.label}
                        </span>
                        <div className="flex items-center gap-2">
                          {reverseTranslateMode && (
                            <button
                              type="button"
                              onClick={() => toggleRevealParagraph(para.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--accent-warning-border)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-warning)] hover:bg-[var(--accent-warning-bg)]"
                            >
                              {isHidden ? (
                                <>
                                  <Eye size={13} aria-hidden="true" />
                                  Hiện tiếng Anh
                                </>
                              ) : (
                                <>
                                  <EyeOff size={13} aria-hidden="true" />
                                  Che lại
                                </>
                              )}
                            </button>
                          )}
                          {!isHidden && (
                            <AudioButton
                              text={para.en}
                              speakingText={speakingText}
                              isSupported={isSpeechSupported}
                              onSpeak={onSpeak}
                              label={`Nghe đoạn ${para.label}`}
                            />
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-2">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                          <p className="text-[11px] font-bold text-[var(--ink-muted)]">
                            Tiếng Anh (Model)
                          </p>
                          {isHidden ? (
                            <div className="mt-2 flex min-h-[84px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] p-4 text-center">
                              <EyeOff
                                size={18}
                                className="text-[var(--accent-warning)]"
                                aria-hidden="true"
                              />
                              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                                Đã che tiếng Anh để bạn tập dịch từ bản tiếng Việt bên cạnh.
                              </p>
                            </div>
                          ) : (
                            <p className="font-serif-essay mt-1.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                              {para.en}
                            </p>
                          )}
                        </div>

                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                          <p className="text-[11px] font-bold text-[var(--ink-muted)]">
                            Bản dịch tiếng Việt
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {para.vi}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          )}

          {/* Side-by-side Compare 6.0 vs 6.5 */}
          {selectedEssay === 'compare' && (
            <div className="space-y-4">
              <div className="surface-card rounded-2xl p-4">
                <p className="text-sm text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Gợi ý Ngày 4:</strong> So sánh từng
                  cặp đoạn giữa Bài A (6.0) và Bài B (6.5) để thấy ý tưởng giữ nguyên, chỉ nâng cấp
                  từ vựng Tầng 2 và gộp câu mượt hơn.
                </p>
              </div>

              {intelligentLifeTopic.essayA.paragraphs.map((paraA, idx) => {
                const paraB = intelligentLifeTopic.essayB.paragraphs[idx];
                return (
                  <article key={paraA.id} className="surface-card rounded-2xl p-4 sm:p-5">
                    <p className="mb-3 text-xs font-bold text-[var(--ink-primary)]">
                      {paraA.label}
                    </p>
                    <div className="grid gap-4 lg:grid-cols-2">
                      <div className="rounded-xl border border-[var(--accent-vocab-border)] bg-[var(--bg-subtle)] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--accent-vocab-bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-vocab)]">
                            Bài A — Band 6.0
                          </span>
                          <AudioButton
                            text={paraA.en}
                            speakingText={speakingText}
                            isSupported={isSpeechSupported}
                            onSpeak={onSpeak}
                            label={`Nghe Bài A ${paraA.label}`}
                          />
                        </div>
                        <p className="font-serif-essay mt-2.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                          {paraA.en}
                        </p>
                      </div>

                      {paraB && (
                        <div className="rounded-xl border border-[var(--accent-success-border)] bg-[var(--bg-subtle)] p-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[var(--accent-success-bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-success)]">
                              Bài B — Band 6.5
                            </span>
                            <AudioButton
                              text={paraB.en}
                              speakingText={speakingText}
                              isSupported={isSpeechSupported}
                              onSpeak={onSpeak}
                              label={`Nghe Bài B ${paraB.label}`}
                            />
                          </div>
                          <p className="font-serif-essay mt-2.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                            {paraB.en}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Essay C (Bonus Agree/Disagree) */}
          {selectedEssay === 'essay-c' && (
            <div className="space-y-4">
              <section className="surface-card rounded-2xl border-l-4 border-l-[var(--accent-structure)] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[var(--accent-structure)]">
                      {intelligentLifeTopic.essayC.essayTypeLabel}
                    </p>
                    <p className="font-serif-essay mt-1.5 text-base font-medium italic text-[var(--ink-primary)]">
                      {intelligentLifeTopic.essayC.promptEn}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-muted)]">
                      {essayCWordCount} từ
                    </span>
                    <AudioButton
                      text={essayCFullText}
                      speakingText={speakingText}
                      isSupported={isSpeechSupported}
                      onSpeak={onSpeak}
                      label="Nghe toàn bộ Bài C"
                      size="md"
                    />
                  </div>
                </div>
              </section>

              <article className="surface-card space-y-4 rounded-2xl p-5 sm:p-6">
                <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                  {intelligentLifeTopic.essayC.title}
                </h2>
                <div className="space-y-3">
                  {intelligentLifeTopic.essayC.paragraphs.map((para, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-structure)]">
                          Đoạn {idx + 1}
                        </span>
                        <AudioButton
                          text={para}
                          speakingText={speakingText}
                          isSupported={isSpeechSupported}
                          onSpeak={onSpeak}
                          label={`Nghe đoạn ${idx + 1} Bài C`}
                        />
                      </div>
                      <p className="font-serif-essay text-[15px] leading-relaxed text-[var(--ink-primary)]">
                        {para}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)] p-4">
                  <p className="text-xs font-bold text-[var(--accent-structure)]">
                    Tóm tắt dàn ý tiếng Việt
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {intelligentLifeTopic.essayC.summaryVi}
                  </p>
                </div>
              </article>
            </div>
          )}
        </div>
      )}

      {/* 40-MINUTE EXAM STUDIO SUB-TAB */}
      {subTab === 'exam' && (
        <div className="space-y-5">
          {/* Timer Banner */}
          <section className="surface-card flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                Đồng hồ luyện viết 40 phút — Chủ đề Intelligent Life Forms
              </p>
              <p
                className={`font-mono-tabular mt-1 text-4xl font-bold tracking-tight ${
                  secondsLeft <= 180 ? 'text-[var(--accent-danger)]' : 'text-[var(--ink-primary)]'
                }`}
              >
                {formatTimeMMSS(secondsLeft)}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                Gợi ý phân bổ: 5p lập dàn ý • 5p Mở bài • 22p hai Thân bài • 3p Kết bài • 5p rà lỗi
                Checklist 6 mục.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-vocab)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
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
          </section>

          {/* Prompt Switcher */}
          <section className="surface-card rounded-2xl p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-bold text-[var(--ink-muted)]">Chọn đề luyện viết</p>
              <div
                className="no-scrollbar flex gap-1.5 overflow-x-auto"
                role="tablist"
                aria-label="Chọn đề thi chủ đề Space"
              >
                {intelligentLifeTopic.examPrompts.map((p) => {
                  const active = p.id === activePrompt.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActivePromptId(p.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {p.id === 'space-main' ? 'Đề chính (Discuss)' : 'Đề phụ (Agree/Disagree)'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--accent-vocab)]">
                  {activePrompt.essayTypeLabel}
                </p>
                <p className="font-serif-essay mt-1 text-base font-medium italic text-[var(--ink-primary)]">
                  {activePrompt.promptEn}
                </p>
              </div>
              <AudioButton
                text={activePrompt.promptEn}
                speakingText={speakingText}
                isSupported={isSpeechSupported}
                onSpeak={onSpeak}
                label="Nghe đề thi hiện tại"
              />
            </div>
          </section>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
            {/* Writing Area */}
            <section className="surface-card rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="space-exam-textarea"
                  className="text-sm font-bold text-[var(--ink-primary)]"
                >
                  Bài làm của bạn (tự lưu theo từng đề)
                </label>
                <span
                  className={`font-mono-tabular inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold ${
                    draftWordCount >= 250 && draftWordCount <= 290
                      ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                      : draftWordCount > 290
                        ? 'border-[var(--accent-vocab-border)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                        : 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                  }`}
                >
                  {draftWordCount} / 250–290 từ
                </span>
              </div>

              <textarea
                id="space-exam-textarea"
                value={draftText}
                onChange={(e) => onUpdateDraft(activePrompt.id, e.target.value)}
                rows={16}
                placeholder="Viết bài luận 4 đoạn của bạn tại đây (Mở bài → Thân bài 1 → Thân bài 2 → Kết bài)..."
                className="font-serif-essay mt-3 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-[15px] leading-relaxed text-[var(--ink-primary)] placeholder:font-sans placeholder:text-sm placeholder:text-[var(--ink-muted)]"
              />
            </section>

            {/* Right Sidebar: Checklist + Live Trap Scanner */}
            <aside className="space-y-4">
              <section className="surface-card rounded-2xl border-t-4 border-t-[var(--accent-warning)] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                    Checklist tự kiểm tra (6 mục)
                  </h2>
                  <span className="font-mono-tabular rounded-md bg-[var(--accent-warning-bg)] px-2 py-0.5 text-xs font-bold text-[var(--accent-warning)]">
                    {checkedCount}/{intelligentLifeTopic.selfCheckList.length}
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {intelligentLifeTopic.selfCheckList.map((chk) => {
                    const checked = completedChecklistIds.includes(chk.id);
                    return (
                      <label
                        key={chk.id}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors ${
                          checked
                            ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleChecklist(chk.id)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-success)]"
                        />
                        <div className="min-w-0 text-xs leading-relaxed">
                          <p className="font-bold text-[var(--ink-primary)]">{chk.category}</p>
                          <p className="mt-0.5 text-[var(--ink-secondary)]">{chk.question}</p>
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
                  Bộ quét 6 lỗi Vietlish Band 5.0
                </h2>

                {draftText.trim().length === 0 ? (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                    Bắt đầu gõ bài viết — hệ thống sẽ tự quét lỗi 2 động từ chính, thiếu “to be”,
                    “spend money for / waste money”, “on the Earth / in the outer space”, “Although
                    ... but”, và lỗi nối câu bằng dấu phẩy.
                  </p>
                ) : trapWarnings.length === 0 ? (
                  <p className="mt-2 flex items-center gap-2 rounded-xl bg-[var(--accent-success-bg)] p-3 text-xs font-medium text-[var(--accent-success)]">
                    <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
                    Tuyệt vời! Chưa phát hiện lỗi Vietlish Band 5.0 nào trong bản nháp.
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
