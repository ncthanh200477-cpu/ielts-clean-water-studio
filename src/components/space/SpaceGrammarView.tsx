import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  GitBranch,
  Lightbulb,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import type { CustomSentence } from '../../types/study';
import { AudioButton } from '../common/AudioButton';

export type SpaceGrammarSubTab = 'errors' | 'formulas';

export interface SpaceGrammarViewProps {
  initialSubTab?: SpaceGrammarSubTab;
  customSentences: CustomSentence[];
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onSaveSentence: (entry: Omit<CustomSentence, 'id' | 'createdAt'>) => void;
  onRemoveSentence: (id: string) => void;
}

export function SpaceGrammarView({
  initialSubTab = 'errors',
  customSentences,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onSaveSentence,
  onRemoveSentence,
}: SpaceGrammarViewProps) {
  const [subTab, setSubTab] = useState<SpaceGrammarSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const [activeFormulaId, setActiveFormulaId] = useState<string>(
    intelligentLifeTopic.formulas[0].id
  );
  const [slotValues, setSlotValues] = useState<Record<string, Record<string, string>>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!savedNotice) return;
    const timer = window.setTimeout(() => setSavedNotice(false), 2000);
    return () => window.clearTimeout(timer);
  }, [savedNotice]);

  const activeFormula =
    intelligentLifeTopic.formulas.find((f) => f.id === activeFormulaId) ??
    intelligentLifeTopic.formulas[0];

  const currentValues = useMemo(
    () => slotValues[activeFormula.id] ?? {},
    [activeFormula.id, slotValues]
  );

  const assembledSentence = useMemo(() => {
    let text = activeFormula.template;
    for (const slot of activeFormula.slots) {
      const value = currentValues[slot.id]?.trim() || slot.placeholder;
      text = text.replace(`{${slot.id}}`, value);
    }
    return text;
  }, [activeFormula, currentValues]);

  const setSlot = (slotId: string, value: string) => {
    setSlotValues((prev) => ({
      ...prev,
      [activeFormula.id]: {
        ...(prev[activeFormula.id] ?? {}),
        [slotId]: value,
      },
    }));
  };

  const handleSave = () => {
    onSaveSentence({
      structureId: activeFormula.id,
      structureRole: `#${activeFormula.number} ${activeFormula.title}`,
      text: assembledSentence,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Chẩn đoán lỗi & 5 Công thức câu lõi
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Sửa dứt điểm 6 lỗi Vietlish kẹt Band 5.0 và luyện lắp ghép 5 công thức câu ăn điểm Band
            6.5.
          </p>
        </div>

        <div
          className="no-scrollbar inline-flex max-w-full shrink-0 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="tablist"
          aria-label="Chế độ học ngữ pháp Space Topic"
        >
          {(
            [
              { id: 'errors', label: '6 Lỗi Vietlish', icon: AlertTriangle },
              { id: 'formulas', label: '5 Công thức câu', icon: GitBranch },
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
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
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

      {/* SUB-TAB 1: 6 VIETLISH ERRORS */}
      {subTab === 'errors' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] p-4">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-[var(--ink-primary)]">
              <Lightbulb
                size={18}
                className="mt-0.5 shrink-0 text-[var(--accent-warning)]"
                aria-hidden="true"
              />
              <span>
                <strong>2.1 Mẹo rà soát phòng thi:</strong> Chỉ cần loại bỏ hết 6 lỗi dịch thô
                Vietlish bên dưới trong 3 phút đọc lại bài, điểm Grammatical Range & Accuracy sẽ
                tăng rõ rệt ngay cả khi bạn dùng câu ngắn.
              </span>
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {intelligentLifeTopic.vietlishErrors.map((err) => (
              <article
                key={err.id}
                className="surface-card flex flex-col justify-between rounded-2xl border-t-4 border-t-[var(--accent-danger)] p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[var(--accent-danger-bg)] px-1.5 text-xs font-bold text-[var(--accent-danger)]">
                      {err.number}
                    </span>
                    <h2 className="text-base font-bold text-[var(--ink-primary)]">{err.title}</h2>
                  </div>

                  <div className="mt-4 space-y-2.5 text-sm">
                    <div className="flex items-start gap-2 rounded-xl border border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] p-3">
                      <XCircle
                        size={16}
                        className="mt-0.5 shrink-0 text-[var(--accent-danger)]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block text-[11px] font-bold text-[var(--accent-danger)]">
                          Câu sai Band 5.0
                        </span>
                        <p className="font-serif-essay mt-0.5 text-sm text-[var(--ink-primary)] line-through decoration-[var(--accent-danger)]/60">
                          {err.wrongEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-2 rounded-xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] p-3">
                      <div className="flex min-w-0 flex-1 items-start gap-2">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[var(--accent-success)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold text-[var(--accent-success)]">
                            Cách sửa chuẩn
                          </span>
                          <p className="font-serif-essay mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                            {err.correctEn}
                          </p>
                        </div>
                      </div>
                      <AudioButton
                        text={err.correctEn}
                        speakingText={speakingText}
                        isSupported={isSpeechSupported}
                        onSpeak={onSpeak}
                        label={`Nghe câu sửa đúng lỗi ${err.number}`}
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <Lightbulb
                    size={14}
                    className="mt-0.5 shrink-0 text-[var(--accent-warning)]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[var(--ink-primary)]">Mẹo nhớ:</strong> {err.tipVi}
                  </span>
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SUB-TAB 2: 5 FORMULAS & BUILDER */}
      {subTab === 'formulas' && (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.95fr)]">
          {/* 5 Formula Cards */}
          <div className="space-y-3">
            {intelligentLifeTopic.formulas.map((formula) => {
              const active = formula.id === activeFormula.id;
              return (
                <article
                  key={formula.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveFormulaId(formula.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveFormulaId(formula.id);
                    }
                  }}
                  aria-pressed={active}
                  className={`surface-card cursor-pointer rounded-2xl p-4 transition-colors sm:p-5 ${
                    active
                      ? 'border-[var(--accent-structure)] ring-2 ring-[var(--accent-structure-border)]'
                      : 'hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[var(--accent-structure-bg)] px-1.5 text-xs font-bold text-[var(--accent-structure)]">
                      {formula.number}
                    </span>
                    <h2 className="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                      {formula.title}
                    </h2>
                  </div>

                  <p className="font-mono-tabular mt-2.5 rounded-lg border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)]/50 px-3 py-2 text-xs font-semibold text-[var(--accent-structure)] sm:text-sm">
                    {formula.pattern}
                  </p>

                  <div className="mt-3 space-y-2">
                    {formula.examples.map((ex, idx) => (
                      <div
                        key={ex}
                        className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2"
                      >
                        <p className="font-serif-essay text-sm text-[var(--ink-primary)]">
                          <span className="font-mono-tabular mr-1.5 text-xs font-semibold text-[var(--ink-muted)]">
                            VD{idx + 1}:
                          </span>
                          {ex}
                        </p>
                        <AudioButton
                          text={ex}
                          speakingText={speakingText}
                          isSupported={isSpeechSupported}
                          onSpeak={onSpeak}
                          label={`Nghe ví dụ ${idx + 1} của công thức ${formula.number}`}
                        />
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Sentence Builder + Notebook */}
          <div className="space-y-4 xl:sticky xl:top-20 xl:self-start">
            <section className="surface-card rounded-2xl border-t-4 border-t-[var(--accent-structure)] p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
                <Sparkles
                  size={17}
                  className="shrink-0 text-[var(--accent-structure)]"
                  aria-hidden="true"
                />
                Xưởng ghép câu tương tác (#{activeFormula.number})
              </div>
              <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                {activeFormula.title}
              </p>

              <div className="mt-4 space-y-4">
                {activeFormula.slots.map((slot) => (
                  <div key={slot.id}>
                    <label
                      htmlFor={`space-slot-${activeFormula.id}-${slot.id}`}
                      className="block text-xs font-semibold text-[var(--ink-secondary)]"
                    >
                      {slot.label}
                    </label>
                    <input
                      id={`space-slot-${activeFormula.id}-${slot.id}`}
                      type="text"
                      value={currentValues[slot.id] ?? ''}
                      onChange={(e) => setSlot(slot.id, e.target.value)}
                      placeholder={slot.placeholder}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {slot.suggestions.map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => setSlot(slot.id, sug)}
                          className="cursor-pointer rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-left text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-structure)] hover:text-[var(--accent-structure)]"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-[var(--accent-structure)]">
                      Câu hoàn chỉnh của bạn
                    </p>
                    <p className="font-serif-essay mt-1 text-base font-medium text-[var(--ink-primary)]">
                      {assembledSentence}
                    </p>
                  </div>
                  <AudioButton
                    text={assembledSentence}
                    speakingText={speakingText}
                    isSupported={isSpeechSupported}
                    onSpeak={onSpeak}
                    label="Nghe câu vừa ghép"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSave}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-structure)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <BookmarkPlus size={16} aria-hidden="true" />
                {savedNotice ? 'Đã lưu vào sổ câu!' : 'Lưu vào sổ câu tự luyện'}
              </button>
            </section>

            {/* Saved Sentences Notebook */}
            <section className="surface-card rounded-2xl p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
                <GitBranch
                  size={16}
                  className="shrink-0 text-[var(--accent-vocab)]"
                  aria-hidden="true"
                />
                Sổ câu tự luyện ({customSentences.length})
              </h2>
              {customSentences.length === 0 ? (
                <p className="mt-2 text-xs text-[var(--ink-muted)]">
                  Chưa có câu nào được lưu. Chọn chip gợi ý ở trên rồi bấm “Lưu vào sổ câu tự
                  luyện”.
                </p>
              ) : (
                <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
                  {customSentences.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[var(--accent-structure)]">
                          {entry.structureRole}
                        </span>
                        <div className="flex shrink-0 items-center gap-1">
                          <AudioButton
                            text={entry.text}
                            speakingText={speakingText}
                            isSupported={isSpeechSupported}
                            onSpeak={onSpeak}
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveSentence(entry.id)}
                            aria-label="Xóa câu đã lưu"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--accent-danger-border)] hover:text-[var(--accent-danger)]"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <p className="font-serif-essay mt-1 text-sm text-[var(--ink-primary)]">
                        {entry.text}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
