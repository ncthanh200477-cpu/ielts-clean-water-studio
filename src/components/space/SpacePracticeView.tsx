import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Languages,
  Link2,
  RotateCcw,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import { normalizeAnswer } from '../../utils/quizEngine';
import { checkKeywordCoverage, gradeSpaceCloze } from '../../utils/spaceEngine';
import { AudioButton } from '../common/AudioButton';

export type SpacePracticeSubTab = 'ex1' | 'ex2' | 'ex3' | 'ex4';

export interface SpacePracticeViewProps {
  initialSubTab?: SpacePracticeSubTab;
  clozeBestScore: number;
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onRecordClozeScore: (score: number) => void;
}

export function SpacePracticeView({
  initialSubTab = 'ex1',
  clozeBestScore,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onRecordClozeScore,
}: SpacePracticeViewProps) {
  const [subTab, setSubTab] = useState<SpacePracticeSubTab>(initialSubTab);

  // Ex 1: 8 Error-fix questions
  const [ex1Inputs, setEx1Inputs] = useState<Record<string, string>>({});
  const [ex1Checked, setEx1Checked] = useState<Record<string, boolean>>({});

  // Ex 2: 6 Vietnamese -> English translate questions
  const [ex2Inputs, setEx2Inputs] = useState<Record<string, string>>({});
  const [ex2Checked, setEx2Checked] = useState<Record<string, boolean>>({});

  // Ex 3: 4 Sentence combination questions
  const [ex3Inputs, setEx3Inputs] = useState<Record<string, string>>({});
  const [ex3Checked, setEx3Checked] = useState<Record<string, boolean>>({});

  // Ex 4: 5-blank Cloze paragraph
  const [clozeInputs, setClozeInputs] = useState<string[]>(() =>
    intelligentLifeTopic.exercise4Cloze.blanks.map(() => '')
  );
  const [clozeSubmitted, setClozeSubmitted] = useState(false);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const clozeGrade = useMemo(
    () => gradeSpaceCloze(intelligentLifeTopic.exercise4Cloze, clozeInputs),
    [clozeInputs]
  );

  const usedBankWords = useMemo(() => {
    return new Set(clozeInputs.map((v) => normalizeAnswer(v)).filter(Boolean));
  }, [clozeInputs]);

  const handleClozeWordChipClick = (word: string) => {
    setClozeInputs((prev) => {
      const next = [...prev];
      const emptyIdx = next.findIndex((val) => val.trim().length === 0);
      if (emptyIdx !== -1) {
        next[emptyIdx] = word;
      } else {
        // Fallback: copy into last blank if all are filled
        next[next.length - 1] = word;
      }
      return next;
    });
    if (clozeSubmitted) setClozeSubmitted(false);
  };

  const handleSubmitCloze = () => {
    setClozeSubmitted(true);
    onRecordClozeScore(clozeGrade.correctCount);
  };

  const handleRevealCloze = () => {
    setClozeInputs(intelligentLifeTopic.exercise4Cloze.blanks.map((b) => b.answer));
    setClozeSubmitted(true);
  };

  const handleResetCloze = () => {
    setClozeInputs(intelligentLifeTopic.exercise4Cloze.blanks.map(() => ''));
    setClozeSubmitted(false);
  };

  const appendHintToEx2 = (id: string, hint: string) => {
    setEx2Inputs((prev) => {
      const cur = prev[id] ?? '';
      const sep = cur.trim().length > 0 && !cur.endsWith(' ') ? ' ' : '';
      return { ...prev, [id]: `${cur}${sep}${hint}` };
    });
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            4 Bài tập thực chiến nâng Band 5.0 → 6.5
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Sửa sạch 8 lỗi cơ bản, dịch 6 câu Việt → Anh theo từ khóa, nối 4 cặp câu phức, và điền
            đoạn văn 5 chỗ trống.
          </p>
        </div>

        <div
          className="no-scrollbar inline-flex w-full max-w-full overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:w-fit"
          role="tablist"
          aria-label="Chọn bài tập thực chiến"
        >
          {(
            [
              { id: 'ex1', label: 'Bài 1: Sửa 8 lỗi', icon: Wrench },
              { id: 'ex2', label: 'Bài 2: Dịch Việt→Anh', icon: Languages },
              { id: 'ex3', label: 'Bài 3: Nối câu', icon: Link2 },
              { id: 'ex4', label: 'Bài 4: Điền từ', icon: Sparkles },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* EXERCISE 1: 8 ERROR FIXES */}
      {subTab === 'ex1' && (
        <section className="space-y-4">
          <div className="surface-card rounded-2xl p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--ink-primary)]">
              Bài 1: Tìm và sửa 8 câu lỗi Band 5.0
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Viết lại câu đúng vào ô bên dưới, sau đó bấm “Kiểm tra & Xem đáp án” để hệ thống đối
              chiếu cụm từ khóa và hiện giải thích.
            </p>
          </div>

          {intelligentLifeTopic.exercise1ErrorFix.map((q) => {
            const userVal = ex1Inputs[q.id] ?? '';
            const isChecked = Boolean(ex1Checked[q.id]);
            const coverage = isChecked ? checkKeywordCoverage(userVal, q.acceptedKeyPhrases) : null;
            const audioSample = q.correctAnswer.split('(')[0].trim();

            return (
              <article key={q.id} className="surface-card rounded-2xl p-4 sm:p-5">
                <div className="flex items-start gap-2.5">
                  <span className="font-mono-tabular inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-danger-bg)] px-1.5 text-xs font-bold text-[var(--accent-danger)]">
                    {q.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="rounded-xl border border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] px-3.5 py-2.5">
                      <p className="text-[11px] font-bold text-[var(--accent-danger)]">Câu lỗi</p>
                      <p className="font-serif-essay mt-0.5 text-[15px] text-[var(--ink-primary)]">
                        {q.wrongSentence}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor={`ex1-input-${q.id}`}
                        className="block text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        Câu sửa lại của bạn
                      </label>
                      <input
                        id={`ex1-input-${q.id}`}
                        type="text"
                        value={userVal}
                        onChange={(e) =>
                          setEx1Inputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        placeholder="Nhập câu đã sửa đúng tại đây..."
                        className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEx1Checked((prev) => ({ ...prev, [q.id]: true }))}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-vocab)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Kiểm tra & Xem đáp án
                      </button>
                      {isChecked && (
                        <button
                          type="button"
                          onClick={() => {
                            setEx1Checked((prev) => ({ ...prev, [q.id]: false }));
                            setEx1Inputs((prev) => ({ ...prev, [q.id]: '' }));
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                        >
                          <RotateCcw size={13} aria-hidden="true" />
                          Làm lại
                        </button>
                      )}
                    </div>

                    {isChecked && coverage && (
                      <div className="space-y-2.5 rounded-xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] p-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-success)]">
                              {coverage.scoreRatio > 0 ? (
                                <CheckCircle2 size={14} aria-hidden="true" />
                              ) : (
                                <XCircle
                                  size={14}
                                  className="text-[var(--accent-danger)]"
                                  aria-hidden="true"
                                />
                              )}
                              Đáp án chuẩn (Khớp {coverage.matched.length}/
                              {q.acceptedKeyPhrases.length} cụm khóa)
                            </p>
                            <p className="font-serif-essay mt-1 text-sm font-medium text-[var(--ink-primary)]">
                              {q.correctAnswer}
                            </p>
                          </div>
                          <AudioButton
                            text={audioSample}
                            speakingText={speakingText}
                            isSupported={isSpeechSupported}
                            onSpeak={onSpeak}
                            label={`Nghe đáp án câu ${q.number}`}
                          />
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)]">
                          <strong className="text-[var(--ink-primary)]">Giải thích:</strong>{' '}
                          {q.explanationVi}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {coverage.matched.map((kw) => (
                            <span
                              key={`m-${kw}`}
                              className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-success)]"
                            >
                              ✓ {kw}
                            </span>
                          ))}
                          {coverage.missing.map((kw) => (
                            <span
                              key={`x-${kw}`}
                              className="rounded-md bg-[var(--accent-warning-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-warning)]"
                            >
                              Thiếu: {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* EXERCISE 2: 6 VIETNAMESE -> ENGLISH TRANSLATIONS */}
      {subTab === 'ex2' && (
        <section className="space-y-4">
          <div className="surface-card rounded-2xl p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--ink-primary)]">
              Bài 2: Dịch 6 câu Việt → Anh theo từ khóa
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Bấm vào chip gợi ý để chèn nhanh cụm từ vào câu, sau đó bấm “Kiểm tra gợi ý & Đáp án”
              để đối chiếu câu mẫu.
            </p>
          </div>

          {intelligentLifeTopic.exercise2Translate.map((q) => {
            const userVal = ex2Inputs[q.id] ?? '';
            const isChecked = Boolean(ex2Checked[q.id]);
            const coverage = isChecked ? checkKeywordCoverage(userVal, q.requiredKeywords) : null;

            return (
              <article key={q.id} className="surface-card rounded-2xl p-4 sm:p-5">
                <div className="flex items-start gap-2.5">
                  <span className="font-mono-tabular inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-vocab-bg)] px-1.5 text-xs font-bold text-[var(--accent-vocab)]">
                    {q.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <p className="text-sm font-semibold leading-relaxed text-[var(--ink-primary)] sm:text-base">
                      {q.vietnamese}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-[var(--ink-muted)]">Gợi ý:</span>
                      {q.hints.map((hint) => (
                        <button
                          key={hint}
                          type="button"
                          onClick={() => appendHintToEx2(q.id, hint)}
                          title="Bấm để chèn gợi ý vào ô dịch"
                          className="cursor-pointer rounded-md border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)] px-2 py-1 text-[11px] font-semibold text-[var(--accent-structure)] hover:opacity-85"
                        >
                          + {hint}
                        </button>
                      ))}
                    </div>

                    <textarea
                      value={userVal}
                      onChange={(e) =>
                        setEx2Inputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      rows={2}
                      aria-label={`Bản dịch câu ${q.number}`}
                      placeholder="Viết câu tiếng Anh của bạn tại đây..."
                      className="font-serif-essay w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-sm text-[var(--ink-primary)] placeholder:font-sans placeholder:text-xs placeholder:text-[var(--ink-muted)]"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEx2Checked((prev) => ({ ...prev, [q.id]: true }))}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-vocab)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Kiểm tra gợi ý & Đáp án
                      </button>
                      {isChecked && (
                        <button
                          type="button"
                          onClick={() => {
                            setEx2Checked((prev) => ({ ...prev, [q.id]: false }));
                            setEx2Inputs((prev) => ({ ...prev, [q.id]: '' }));
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                        >
                          <RotateCcw size={13} aria-hidden="true" />
                          Làm lại
                        </button>
                      )}
                    </div>

                    {isChecked && coverage && (
                      <div className="space-y-2.5 rounded-xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] p-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[var(--accent-success)]">
                              Câu mẫu gợi ý (Khớp {coverage.matched.length}/
                              {q.requiredKeywords.length} từ khóa)
                            </p>
                            <p className="font-serif-essay mt-1 text-sm font-medium text-[var(--ink-primary)]">
                              {q.sampleAnswer}
                            </p>
                          </div>
                          <AudioButton
                            text={q.sampleAnswer}
                            speakingText={speakingText}
                            isSupported={isSpeechSupported}
                            onSpeak={onSpeak}
                            label={`Nghe câu mẫu bài 2 câu ${q.number}`}
                          />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {coverage.matched.map((kw) => (
                            <span
                              key={`m-${kw}`}
                              className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-success)]"
                            >
                              ✓ {kw}
                            </span>
                          ))}
                          {coverage.missing.map((kw) => (
                            <span
                              key={`x-${kw}`}
                              className="rounded-md bg-[var(--accent-warning-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-warning)]"
                            >
                              Thiếu: {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* EXERCISE 3: 4 SENTENCE COMBINATIONS */}
      {subTab === 'ex3' && (
        <section className="space-y-4">
          <div className="surface-card rounded-2xl p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--ink-primary)]">
              Bài 3: Nối 4 cặp câu đơn thành câu phức Band 6.0–6.5
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Dùng liên từ gợi ý (Although, which, Because, If loại 2) để gộp 2 câu đơn ngắn thành 1
              câu phức mạch lạc.
            </p>
          </div>

          {intelligentLifeTopic.exercise3Combine.map((q) => {
            const userVal = ex3Inputs[q.id] ?? '';
            const isChecked = Boolean(ex3Checked[q.id]);
            const coverage = isChecked ? checkKeywordCoverage(userVal, q.requiredKeywords) : null;

            return (
              <article key={q.id} className="surface-card rounded-2xl p-4 sm:p-5">
                <div className="flex items-start gap-2.5">
                  <span className="font-mono-tabular inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-structure-bg)] px-1.5 text-xs font-bold text-[var(--accent-structure)]">
                    {q.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                      <p className="font-serif-essay text-[15px] text-[var(--ink-primary)]">
                        {q.sentences}
                      </p>
                      <p className="mt-1.5 inline-flex rounded-md bg-[var(--accent-structure-bg)] px-2 py-0.5 text-xs font-bold text-[var(--accent-structure)]">
                        {q.connectorHint}
                      </p>
                    </div>

                    <textarea
                      value={userVal}
                      onChange={(e) =>
                        setEx3Inputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      rows={2}
                      aria-label={`Câu ghép cho cặp ${q.number}`}
                      placeholder="Viết lại thành 1 câu phức hoàn chỉnh..."
                      className="font-serif-essay w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-sm text-[var(--ink-primary)] placeholder:font-sans placeholder:text-xs placeholder:text-[var(--ink-muted)]"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEx3Checked((prev) => ({ ...prev, [q.id]: true }))}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-structure)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Kiểm tra gợi ý & Đáp án
                      </button>
                      {isChecked && (
                        <button
                          type="button"
                          onClick={() => {
                            setEx3Checked((prev) => ({ ...prev, [q.id]: false }));
                            setEx3Inputs((prev) => ({ ...prev, [q.id]: '' }));
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                        >
                          <RotateCcw size={13} aria-hidden="true" />
                          Làm lại
                        </button>
                      )}
                    </div>

                    {isChecked && coverage && (
                      <div className="space-y-2.5 rounded-xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] p-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[var(--accent-success)]">
                              Câu mẫu gợi ý (Khớp {coverage.matched.length}/
                              {q.requiredKeywords.length} từ khóa)
                            </p>
                            <p className="font-serif-essay mt-1 text-sm font-medium text-[var(--ink-primary)]">
                              {q.sampleAnswer}
                            </p>
                          </div>
                          <AudioButton
                            text={q.sampleAnswer}
                            speakingText={speakingText}
                            isSupported={isSpeechSupported}
                            onSpeak={onSpeak}
                            label={`Nghe câu mẫu bài 3 câu ${q.number}`}
                          />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {coverage.matched.map((kw) => (
                            <span
                              key={`m-${kw}`}
                              className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-success)]"
                            >
                              ✓ {kw}
                            </span>
                          ))}
                          {coverage.missing.map((kw) => (
                            <span
                              key={`x-${kw}`}
                              className="rounded-md bg-[var(--accent-warning-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-warning)]"
                            >
                              Thiếu: {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* EXERCISE 4: 5-BLANK CLOZE PARAGRAPH */}
      {subTab === 'ex4' && (
        <section className="surface-card space-y-5 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                Bài 4: Điền từ hoàn thiện đoạn văn (5 chỗ trống)
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Bấm vào từ trong hộp gợi ý (Word Bank) để tự điền vào chỗ trống tiếp theo, hoặc gõ
                trực tiếp.
              </p>
            </div>
            <span className="font-mono-tabular rounded-lg bg-[var(--accent-vocab-bg)] px-3 py-1.5 text-xs font-bold text-[var(--accent-vocab)]">
              Kỷ lục: {clozeBestScore}/{intelligentLifeTopic.exercise4Cloze.blanks.length}
            </span>
          </div>

          {/* Word Bank */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
            <p className="text-xs font-bold text-[var(--ink-muted)]">
              Hộp từ gợi ý (bấm để điền vào ô trống kế tiếp)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {intelligentLifeTopic.exercise4Cloze.wordBank.map((word) => {
                const isUsed = usedBankWords.has(normalizeAnswer(word));
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => handleClozeWordChipClick(word)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isUsed
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] line-through'
                        : 'border-[var(--accent-vocab-border)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)] hover:opacity-85'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paragraph with 6 segments & 5 inline inputs */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 sm:p-5">
            <p className="font-serif-essay text-base leading-[2.4] text-[var(--ink-primary)]">
              {intelligentLifeTopic.exercise4Cloze.segments.map((seg, idx) => {
                const blank = intelligentLifeTopic.exercise4Cloze.blanks[idx];
                const gradeItem = clozeGrade.results[idx];
                const val = clozeInputs[idx] ?? '';
                return (
                  <span key={idx}>
                    {seg}
                    {blank && (
                      <span className="mx-1 inline-flex flex-col align-baseline">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => {
                            const nextVal = e.target.value;
                            setClozeInputs((prev) => {
                              const next = [...prev];
                              next[idx] = nextVal;
                              return next;
                            });
                            if (clozeSubmitted) setClozeSubmitted(false);
                          }}
                          placeholder={`(${blank.number})...`}
                          aria-label={`Chỗ trống số ${blank.number}`}
                          style={{ width: `${Math.max(blank.answer.length, 14) + 3}ch` }}
                          className={`max-w-full rounded-lg border px-2 py-1 font-sans text-xs font-semibold sm:text-sm ${
                            clozeSubmitted
                              ? gradeItem?.isCorrect
                                ? 'border-[var(--accent-success)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                                : 'border-[var(--accent-danger)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                          }`}
                        />
                        {clozeSubmitted && gradeItem && !gradeItem.isCorrect && (
                          <span className="mt-0.5 font-sans text-[10px] font-bold text-[var(--accent-vocab)]">
                            {gradeItem.expected}
                          </span>
                        )}
                      </span>
                    )}
                  </span>
                );
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSubmitCloze}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-vocab)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                Chấm bài
              </button>
              <button
                type="button"
                onClick={handleRevealCloze}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <Eye size={14} aria-hidden="true" />
                Xem đáp án
              </button>
              <button
                type="button"
                onClick={handleResetCloze}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Làm lại
              </button>
            </div>

            {clozeSubmitted && (
              <p className="font-mono-tabular text-base font-bold text-[var(--ink-primary)]">
                Kết quả: {clozeGrade.correctCount} / {clozeGrade.totalCount}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
