import { useState } from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import { AudioButton } from '../common/AudioButton';

interface ParaphraseAndTrapsProps {
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
}

export function ParaphraseAndTraps({
  speakingText,
  isSpeechSupported,
  onSpeak,
}: ParaphraseAndTrapsProps) {
  const [activePhrases, setActivePhrases] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const row of cleanWaterTopic.paraphraseMatrix) {
      initial[row.id] = row.alternatives[0];
    }
    return initial;
  });

  const [trapAnswers, setTrapAnswers] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      {/* Paraphrase Matrix */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              Mẹo tránh lặp từ nhanh (Paraphrase Matrix)
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Bấm vào từng cụm thay thế để xem câu ví dụ biến đổi trực tiếp và nghe phát âm.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {cleanWaterTopic.paraphraseMatrix.map((row) => {
            const selected = activePhrases[row.id] ?? row.alternatives[0];
            const demoSentence = row.demoTemplate.replace('{{phrase}}', selected);
            const [before, after] = row.demoTemplate.split('{{phrase}}');
            return (
              <div
                key={row.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-[var(--ink-primary)] px-3 py-1 text-xs font-bold text-[var(--bg-surface)]">
                      {row.basePhrase}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {row.alternatives.map((alt) => {
                        const active = selected === alt;
                        return (
                          <button
                            key={alt}
                            type="button"
                            onClick={() => setActivePhrases((prev) => ({ ...prev, [row.id]: alt }))}
                            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-vocab-border)]'
                            }`}
                          >
                            {alt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                  <p className="font-serif-essay text-sm text-[var(--ink-primary)]">
                    {before}
                    <strong className="font-semibold text-[var(--accent-vocab)] underline decoration-[var(--accent-vocab-border)] decoration-2 underline-offset-2">
                      {selected}
                    </strong>
                    {after}
                  </p>
                  <AudioButton
                    text={demoSentence}
                    speakingText={speakingText}
                    isSupported={isSpeechSupported}
                    onSpeak={onSpeak}
                    label="Nghe câu đã paraphrase"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Preposition & Word-Form Traps */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <AlertTriangle
                size={20}
                className="text-[var(--accent-warning)]"
                aria-hidden="true"
              />
              Cụm giới từ & Từ loại dễ nhầm khi viết chủ đề nước sạch
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              4 bẫy mất điểm trực tiếp ở Trang 3 — làm bài kiểm tra nhanh ngay dưới mỗi thẻ.
            </p>
          </div>
          {Object.keys(trapAnswers).length > 0 && (
            <button
              type="button"
              onClick={() => setTrapAnswers({})}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <RefreshCw size={13} aria-hidden="true" />
              Làm lại
            </button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {cleanWaterTopic.grammarTraps.map((trap) => {
            const chosen = trapAnswers[trap.id];
            const isCorrect = chosen === trap.miniQuiz.answer;
            return (
              <article
                key={trap.id}
                className="surface-card flex flex-col justify-between rounded-2xl border-t-4 border-t-[var(--accent-warning)] p-5"
              >
                <div>
                  <h3 className="text-base font-bold text-[var(--ink-primary)]">{trap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {trap.rule}
                  </p>

                  <div className="mt-3 space-y-1.5 text-xs">
                    <p className="flex items-start gap-2 rounded-lg bg-[var(--accent-success-bg)] px-2.5 py-2 text-[var(--accent-success)]">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        <strong>Đúng:</strong> {trap.correctExample}
                      </span>
                    </p>
                    <p className="flex items-start gap-2 rounded-lg bg-[var(--accent-danger-bg)] px-2.5 py-2 text-[var(--accent-danger)]">
                      <XCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        <strong>Tránh:</strong> {trap.wrongExample}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Mini Quiz */}
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                  <p className="text-xs font-semibold text-[var(--ink-muted)]">Kiểm tra nhanh:</p>
                  <p className="font-serif-essay mt-1 text-sm text-[var(--ink-primary)]">
                    {trap.miniQuiz.sentence}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {trap.miniQuiz.options.map((opt) => {
                      const active = chosen === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTrapAnswers((prev) => ({ ...prev, [trap.id]: opt }))}
                          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? opt === trap.miniQuiz.answer
                                ? 'border-[var(--accent-success)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                                : 'border-[var(--accent-danger)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-vocab)]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && (
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isCorrect ? 'text-[var(--accent-success)]' : 'text-[var(--accent-danger)]'
                      }`}
                    >
                      <strong>{isCorrect ? 'Chính xác!' : 'Chưa đúng.'}</strong>{' '}
                      {trap.miniQuiz.explanation}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
