import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Columns3,
  FileText,
  Layers,
  PenTool,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import type { ParagraphEvolutionStage } from '../../types/space';
import { countWords } from '../../utils/quizEngine';
import { AudioButton } from '../common/AudioButton';

export type SpaceTransformSubTab = 'evolution' | 'template';

export interface SpaceTransformViewProps {
  initialSubTab?: SpaceTransformSubTab;
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onSendDraftToExam: (text: string) => void;
}

function getToneClasses(tone: ParagraphEvolutionStage['tone']) {
  if (tone === 'danger') {
    return {
      borderTop: 'border-t-[var(--accent-danger)]',
      cardBorder: 'border-[var(--accent-danger-border)]',
      badgeBg: 'bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]',
      analysisBg:
        'border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]',
      activeTab:
        'border-[var(--accent-danger)] bg-[var(--accent-danger-bg)] text-[var(--accent-danger)]',
      icon: AlertTriangle,
    };
  }
  if (tone === 'warning') {
    return {
      borderTop: 'border-t-[var(--accent-warning)]',
      cardBorder: 'border-[var(--accent-warning-border)]',
      badgeBg: 'bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]',
      analysisBg:
        'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]',
      activeTab:
        'border-[var(--accent-warning)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]',
      icon: TrendingUp,
    };
  }
  return {
    borderTop: 'border-t-[var(--accent-success)]',
    cardBorder: 'border-[var(--accent-success-border)]',
    badgeBg: 'bg-[var(--accent-success-bg)] text-[var(--accent-success)]',
    analysisBg:
      'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]',
    activeTab:
      'border-[var(--accent-success)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]',
    icon: CheckCircle2,
  };
}

export function SpaceTransformView({
  initialSubTab = 'evolution',
  speakingText,
  isSpeechSupported,
  onSpeak,
  onSendDraftToExam,
}: SpaceTransformViewProps) {
  const [subTab, setSubTab] = useState<SpaceTransformSubTab>(initialSubTab);

  // Evolution view state
  const [compareMode, setCompareMode] = useState<'step' | 'side-by-side'>('step');
  const [activeStageId, setActiveStageId] = useState<ParagraphEvolutionStage['id']>('band-50');

  // Template builder state: sectionId -> slotId -> value
  const [slotValues, setSlotValues] = useState<Record<string, Record<string, string>>>({});
  const [activeTemplateId, setActiveTemplateId] = useState<string>(
    intelligentLifeTopic.templateParagraphs[0].id
  );

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const activeStage =
    intelligentLifeTopic.paragraphEvolution.find((s) => s.id === activeStageId) ??
    intelligentLifeTopic.paragraphEvolution[0];

  const assembledParagraphs = useMemo(() => {
    return intelligentLifeTopic.templateParagraphs.map((para) => {
      let text = para.templateRaw;
      const paraSlots = slotValues[para.id] ?? {};
      for (const slot of para.slots) {
        const val = paraSlots[slot.id]?.trim() || slot.placeholder;
        text = text.replace(`{${slot.id}}`, val);
      }
      return {
        id: para.id,
        sectionTitle: para.sectionTitle,
        text: text.replace(/\s+/g, ' ').trim(),
      };
    });
  }, [slotValues]);

  const assembledFullEssay = useMemo(
    () => assembledParagraphs.map((p) => p.text).join('\n\n'),
    [assembledParagraphs]
  );

  const assembledWordCount = useMemo(() => countWords(assembledFullEssay), [assembledFullEssay]);

  const activeTemplate =
    intelligentLifeTopic.templateParagraphs.find((p) => p.id === activeTemplateId) ??
    intelligentLifeTopic.templateParagraphs[0];

  const setSlot = (sectionId: string, slotId: string, value: string) => {
    setSlotValues((prev) => ({
      ...prev,
      [sectionId]: {
        ...(prev[sectionId] ?? {}),
        [slotId]: value,
      },
    }));
  };

  const resetTemplateSlots = () => {
    setSlotValues({});
  };

  const activeStageIndex = intelligentLifeTopic.paragraphEvolution.findIndex(
    (s) => s.id === activeStage.id
  );

  const goToNextStage = () => {
    const nextIdx = (activeStageIndex + 1) % intelligentLifeTopic.paragraphEvolution.length;
    setActiveStageId(intelligentLifeTopic.paragraphEvolution[nextIdx].id);
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Lột xác đoạn văn 5.0 → 6.5 & Template 4 đoạn
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Nhìn tận mắt một đoạn văn được sửa từ Band 5.0 lên 6.0 và 6.5, sau đó tự điền khung bài
            4 đoạn hoàn chỉnh để mang vào Phòng thi 40 phút.
          </p>
        </div>

        <div
          className="no-scrollbar inline-flex w-full max-w-full shrink-0 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 lg:w-fit"
          role="tablist"
          aria-label="Chọn chế độ lột xác đoạn văn hoặc template"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'evolution'}
            onClick={() => setSubTab('evolution')}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
              subTab === 'evolution'
                ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <TrendingUp size={15} aria-hidden="true" />
            Lột xác 5.0 → 6.5
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'template'}
            onClick={() => setSubTab('template')}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
              subTab === 'template'
                ? 'bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <FileText size={15} aria-hidden="true" />
            Template 4 đoạn
          </button>
        </div>
      </header>

      {/* EVOLUTION SUB-TAB */}
      {subTab === 'evolution' && (
        <div className="space-y-4">
          {/* Controls bar */}
          <div className="surface-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
            {compareMode === 'step' ? (
              <div
                className="no-scrollbar flex gap-1.5 overflow-x-auto"
                role="tablist"
                aria-label="Chọn cấp độ đoạn văn"
              >
                {intelligentLifeTopic.paragraphEvolution.map((stage) => {
                  const tone = getToneClasses(stage.tone);
                  const active = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                        active
                          ? tone.activeTab
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {stage.bandLabel}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                Đang hiển thị song song cả 3 phiên bản (Band 5.0 / 6.0 / 6.5) để đối chiếu trực
                tiếp.
              </p>
            )}

            <div className="inline-flex w-fit rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1">
              <button
                type="button"
                onClick={() => setCompareMode('step')}
                aria-pressed={compareMode === 'step'}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  compareMode === 'step'
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Layers size={14} aria-hidden="true" />
                Từng bước
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('side-by-side')}
                aria-pressed={compareMode === 'side-by-side'}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  compareMode === 'side-by-side'
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Columns3 size={14} aria-hidden="true" />
                So sánh 3 cột
              </button>
            </div>
          </div>

          {compareMode === 'step' ? (
            (() => {
              const tone = getToneClasses(activeStage.tone);
              const ToneIcon = tone.icon;
              return (
                <article
                  className={`surface-card rounded-2xl border-t-4 p-5 sm:p-7 ${tone.borderTop}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${tone.badgeBg}`}
                      >
                        <ToneIcon size={14} aria-hidden="true" />
                        {activeStage.bandLabel}
                      </span>
                      <p className="text-sm font-medium text-[var(--ink-secondary)]">
                        {activeStage.badge}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-muted)]">
                        {countWords(activeStage.textEn)} từ
                      </span>
                      <AudioButton
                        text={activeStage.textEn}
                        speakingText={speakingText}
                        isSupported={isSpeechSupported}
                        onSpeak={onSpeak}
                        label={`Nghe đoạn ${activeStage.bandLabel}`}
                        size="md"
                      />
                    </div>
                  </div>

                  <p className="font-serif-essay mt-5 max-w-[70ch] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-[16px] leading-relaxed text-[var(--ink-primary)] sm:p-5">
                    {activeStage.textEn}
                  </p>

                  <div className={`mt-4 rounded-xl border p-4 ${tone.analysisBg}`}>
                    <p className="text-xs font-bold">{activeStage.analysisTitle}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {activeStage.analysisText}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => setCompareMode('side-by-side')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <Columns3 size={14} aria-hidden="true" />
                      Xem song song 3 bản
                    </button>
                    <button
                      type="button"
                      onClick={goToNextStage}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-vocab)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 sm:text-sm"
                    >
                      {activeStageIndex === 0
                        ? 'Xem bản nâng cấp Band 6.0'
                        : activeStageIndex === 1
                          ? 'Xem bản nâng cấp Band 6.5'
                          : 'Quay lại bản Band 5.0'}
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })()
          ) : (
            <div className="grid gap-4 lg:grid-cols-3">
              {intelligentLifeTopic.paragraphEvolution.map((stage) => {
                const tone = getToneClasses(stage.tone);
                const ToneIcon = tone.icon;
                return (
                  <article
                    key={stage.id}
                    className={`surface-card flex flex-col rounded-2xl border-t-4 p-5 ${tone.borderTop}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${tone.badgeBg}`}
                      >
                        <ToneIcon size={13} aria-hidden="true" />
                        {stage.bandLabel}
                      </span>
                      <AudioButton
                        text={stage.textEn}
                        speakingText={speakingText}
                        isSupported={isSpeechSupported}
                        onSpeak={onSpeak}
                        label={`Nghe đoạn ${stage.bandLabel}`}
                      />
                    </div>
                    <p className="mt-2 text-xs font-medium text-[var(--ink-secondary)]">
                      {stage.badge}
                    </p>
                    <p className="font-serif-essay mt-3 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                      {stage.textEn}
                    </p>
                    <div className={`mt-3 rounded-xl border p-3 text-xs ${tone.analysisBg}`}>
                      <p className="font-bold">{stage.analysisTitle}</p>
                      <p className="mt-1 leading-relaxed text-[var(--ink-primary)]">
                        {stage.analysisText}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TEMPLATE 4-PARAGRAPH BUILDER SUB-TAB */}
      {subTab === 'template' && (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.95fr)]">
          {/* Left: 4-Paragraph Interactive Slot Inputs */}
          <div className="space-y-4">
            <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div
                className="no-scrollbar flex gap-1.5 overflow-x-auto"
                role="tablist"
                aria-label="Chọn đoạn trong khung Template 4 đoạn"
              >
                {intelligentLifeTopic.templateParagraphs.map((para, idx) => {
                  const active = para.id === activeTemplate.id;
                  return (
                    <button
                      key={para.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTemplateId(para.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[var(--accent-structure)] bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <span className="font-mono-tabular">{idx + 1}.</span>
                      {para.sectionTitle}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={resetTemplateSlots}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Đặt lại mặc định
              </button>
            </div>

            <section className="surface-card rounded-2xl border-t-4 border-t-[var(--accent-structure)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles
                    size={17}
                    className="text-[var(--accent-structure)]"
                    aria-hidden="true"
                  />
                  <h2 className="text-base font-bold text-[var(--ink-primary)]">
                    {activeTemplate.sectionTitle}
                  </h2>
                </div>
                <span className="font-mono-tabular rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-muted)]">
                  {activeTemplate.lengthHint}
                </span>
              </div>

              <p className="mt-3 rounded-xl border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)] p-3 text-xs leading-relaxed text-[var(--ink-primary)]">
                <strong className="text-[var(--accent-structure)]">Khung mẫu:</strong>{' '}
                {activeTemplate.templateDisplay}
              </p>

              <div className="mt-4 space-y-4">
                {activeTemplate.slots.map((slot) => {
                  const val = slotValues[activeTemplate.id]?.[slot.id] ?? '';
                  return (
                    <div key={slot.id}>
                      <label
                        htmlFor={`tpl-${activeTemplate.id}-${slot.id}`}
                        className="block text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {slot.label}
                      </label>
                      <input
                        id={`tpl-${activeTemplate.id}-${slot.id}`}
                        type="text"
                        value={val}
                        onChange={(e) => setSlot(activeTemplate.id, slot.id, e.target.value)}
                        placeholder={slot.placeholder}
                        className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {slot.suggestions.map((sug) => {
                          const isSelected = val === sug;
                          return (
                            <button
                              key={sug}
                              type="button"
                              onClick={() => setSlot(activeTemplate.id, slot.id, sug)}
                              className={`cursor-pointer rounded-md border px-2.5 py-1 text-left text-[11px] font-medium transition-colors ${
                                isSelected
                                  ? 'border-[var(--accent-structure)] bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-structure)] hover:text-[var(--accent-structure)]'
                              }`}
                            >
                              {sug}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">Ghi chú / Ví dụ gốc:</strong>{' '}
                {activeTemplate.noteOrExample}
              </div>

              {/* Prev/Next paragraph shortcut */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                {intelligentLifeTopic.templateParagraphs.map((para, idx) => {
                  const isCurrent = para.id === activeTemplate.id;
                  return (
                    <button
                      key={para.id}
                      type="button"
                      onClick={() => setActiveTemplateId(para.id)}
                      className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isCurrent
                          ? 'bg-[var(--accent-structure)] text-white'
                          : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      Đoạn {idx + 1}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Live 4-Paragraph Assembled Preview */}
          <aside className="space-y-4 xl:sticky xl:top-20 xl:self-start">
            <section className="surface-card rounded-2xl border-t-4 border-t-[var(--accent-vocab)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                    Bản ghép 4 đoạn trực tiếp
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    Tự động lắp ghép từ các ô bạn đã chọn
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono-tabular rounded-lg border px-2.5 py-1 text-xs font-bold ${
                      assembledWordCount >= 250 && assembledWordCount <= 290
                        ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                        : 'border-[var(--accent-vocab-border)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                    }`}
                  >
                    {assembledWordCount} từ
                  </span>
                  <AudioButton
                    text={assembledFullEssay}
                    speakingText={speakingText}
                    isSupported={isSpeechSupported}
                    onSpeak={onSpeak}
                    label="Nghe toàn bộ bài ghép từ Template"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {assembledParagraphs.map((para) => {
                  const isFocused = para.id === activeTemplate.id;
                  return (
                    <div
                      key={para.id}
                      onClick={() => setActiveTemplateId(para.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveTemplateId(para.id);
                        }
                      }}
                      className={`cursor-pointer rounded-xl border p-3.5 transition-colors ${
                        isFocused
                          ? 'border-[var(--accent-structure)] bg-[var(--accent-structure-bg)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[var(--accent-structure)]">
                          {para.sectionTitle}
                        </span>
                        <span className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                          {countWords(para.text)} từ
                        </span>
                      </div>
                      <p className="font-serif-essay mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                        {para.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onSendDraftToExam(assembledFullEssay)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-vocab)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <PenTool size={16} aria-hidden="true" />
                Chuyển sang Phòng thi 40p
              </button>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
