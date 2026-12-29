import { useEffect, useState } from 'react';
import { Check, Scale, ShieldCheck, Users, AlertCircle } from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { VocabItem } from '../../types/study';
import { RichTextWithVocab } from '../common/RichTextWithVocab';

export type IdeasSubTab = 'causes' | 'effects' | 'solutions' | 'debate';

interface IdeasPeelViewProps {
  initialSubTab?: IdeasSubTab;
  selectedPeelCauseIds: string[];
  onTogglePeelCause: (id: string) => void;
  onSelectVocab: (item: VocabItem) => void;
}

export function IdeasPeelView({
  initialSubTab = 'causes',
  selectedPeelCauseIds,
  onTogglePeelCause,
  onSelectVocab,
}: IdeasPeelViewProps) {
  const [subTab, setSubTab] = useState<IdeasSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Khung Idea chi tiết — Cấu trúc PEEL
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Ý – Giải thích – Kết quả. Bấm vào bất kỳ cụm từ màu xanh nào để xem nghĩa và nghe phát
            âm.
          </p>
        </div>

        <div
          className="inline-flex w-fit flex-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="tablist"
          aria-label="Chọn phần ý tưởng"
        >
          {(
            [
              { id: 'causes', label: '3A. Nguyên nhân' },
              { id: 'effects', label: '3B. Hệ quả' },
              { id: 'solutions', label: '3C. Giải pháp' },
              { id: 'debate', label: '3D. Tranh luận' },
            ] as const
          ).map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(t.id)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* 3A. Causes (PEEL) */}
      {subTab === 'causes' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm">
            <span className="font-medium text-[var(--ink-secondary)]">
              Chọn <strong className="text-[var(--ink-primary)]">2 ý</strong> để đưa vào đoạn Body 1
              (Causes):
            </span>
            <span className="font-mono-tabular rounded-lg bg-[var(--accent-vocab-bg)] px-2.5 py-1 text-xs font-bold text-[var(--accent-vocab)]">
              Đã chọn: {selectedPeelCauseIds.length}/2 ý
            </span>
          </div>

          <div className="space-y-3">
            {cleanWaterTopic.peelCauses.map((cause) => {
              const selectedIdx = selectedPeelCauseIds.indexOf(cause.id);
              const isSelected = selectedIdx >= 0;
              return (
                <article
                  key={cause.id}
                  className={`surface-card rounded-2xl p-5 transition-colors ${
                    isSelected
                      ? 'border-[var(--accent-vocab)] ring-2 ring-[var(--accent-vocab-bg)]'
                      : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tabular inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0c2d48] text-sm font-bold text-white">
                        {cause.number}
                      </span>
                      <h2 className="text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                        {cause.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => onTogglePeelCause(cause.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {isSelected && <Check size={14} aria-hidden="true" />}
                      {isSelected ? `Ý ${selectedIdx + 1} cho Body 1` : 'Chọn làm ý Body 1'}
                    </button>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                      <p className="text-xs font-bold text-[var(--accent-vocab)]">
                        Point (Ý chính)
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                        <RichTextWithVocab
                          text={cause.point}
                          vocabIds={cause.vocabIds}
                          onSelectVocab={onSelectVocab}
                        />
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                      <p className="text-xs font-bold text-[var(--accent-structure)]">
                        Explain (Giải thích)
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                        <RichTextWithVocab
                          text={cause.explain}
                          vocabIds={cause.vocabIds}
                          onSelectVocab={onSelectVocab}
                        />
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                      <p className="text-xs font-bold text-[var(--accent-warning)]">
                        Result (Kết quả)
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                        <RichTextWithVocab
                          text={cause.result}
                          vocabIds={cause.vocabIds}
                          onSelectVocab={onSelectVocab}
                        />
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 3B. Effects */}
      {subTab === 'effects' && (
        <section className="grid gap-4 md:grid-cols-3">
          {cleanWaterTopic.effectPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="surface-card flex flex-col rounded-2xl border-t-4 border-t-[var(--accent-vocab)] p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono-tabular inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent-vocab-bg)] text-xs font-bold text-[var(--accent-vocab)]">
                  {pillar.number}
                </span>
                <h2 className="text-base font-bold text-[var(--ink-primary)]">{pillar.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <RichTextWithVocab
                  text={pillar.content}
                  vocabIds={pillar.vocabIds}
                  onSelectVocab={onSelectVocab}
                />
              </p>
            </article>
          ))}
        </section>
      )}

      {/* 3C. Solutions */}
      {subTab === 'solutions' && (
        <section className="grid gap-4 md:grid-cols-2">
          {cleanWaterTopic.solutionSides.map((side, idx) => {
            const Icon = idx === 0 ? ShieldCheck : Users;
            return (
              <article key={side.id} className="surface-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      idx === 0
                        ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                        : 'bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[var(--ink-primary)]">{side.title}</h2>
                    <p className="text-xs text-[var(--ink-muted)]">{side.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-3">
                  {side.items.map((item) => (
                    <li
                      key={item.heading}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 text-sm leading-relaxed text-[var(--ink-primary)]"
                    >
                      <strong className="text-[var(--ink-primary)]">{item.heading}:</strong>{' '}
                      <RichTextWithVocab
                        text={item.detail}
                        vocabIds={item.vocabIds}
                        onSelectVocab={onSelectVocab}
                      />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>
      )}

      {/* 3D. Debate Perspectives */}
      {subTab === 'debate' && (
        <section className="space-y-4">
          {cleanWaterTopic.debateComparisons.map((cmp) => (
            <article key={cmp.id} className="surface-card rounded-2xl p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                <Scale size={19} className="text-[var(--accent-structure)]" aria-hidden="true" />
                {cmp.title}
              </h2>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                  <h3 className="text-sm font-bold text-[var(--accent-vocab)]">{cmp.leftTitle}</h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {cmp.leftPoints.map((pt, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono-tabular font-bold text-[var(--ink-muted)]">
                          {i + 1}.
                        </span>
                        <span>
                          <RichTextWithVocab
                            text={pt}
                            vocabIds={cmp.vocabIds}
                            onSelectVocab={onSelectVocab}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                  <h3 className="text-sm font-bold text-[var(--accent-structure)]">
                    {cmp.rightTitle}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {cmp.rightPoints.map((pt, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono-tabular font-bold text-[var(--ink-muted)]">
                          {i + 1}.
                        </span>
                        <span>
                          <RichTextWithVocab
                            text={pt}
                            vocabIds={cmp.vocabIds}
                            onSelectVocab={onSelectVocab}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] px-4 py-3 text-sm text-[var(--accent-success)]">
                <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>{cmp.guidanceTitle}:</strong>{' '}
                  <RichTextWithVocab
                    text={cmp.balancedGuidance}
                    vocabIds={cmp.vocabIds}
                    onSelectVocab={onSelectVocab}
                  />
                </p>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
