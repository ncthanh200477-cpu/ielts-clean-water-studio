import { useMemo, useState } from 'react';
import { BookmarkPlus, Trash2, Sparkles, GitBranch } from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { CustomSentence, StructureCategory } from '../../types/study';
import { AudioButton } from '../common/AudioButton';

interface StructuresViewProps {
  customSentences: CustomSentence[];
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onSaveSentence: (entry: Omit<CustomSentence, 'id' | 'createdAt'>) => void;
  onRemoveSentence: (id: string) => void;
}

const CATEGORIES: ('Tất cả' | StructureCategory)[] = [
  'Tất cả',
  'Mở bài',
  'Topic Sentence',
  'Phát triển ý',
  'Lập luận nâng cao',
  'Kết bài',
];

export function StructuresView({
  customSentences,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onSaveSentence,
  onRemoveSentence,
}: StructuresViewProps) {
  const [category, setCategory] = useState<'Tất cả' | StructureCategory>('Tất cả');
  const [activeId, setActiveId] = useState<string>(cleanWaterTopic.sentenceStructures[0].id);
  const [slotValues, setSlotValues] = useState<Record<string, Record<string, string>>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const filtered = useMemo(() => {
    if (category === 'Tất cả') return cleanWaterTopic.sentenceStructures;
    return cleanWaterTopic.sentenceStructures.filter((s) => s.category === category);
  }, [category]);

  const activeStructure =
    cleanWaterTopic.sentenceStructures.find((s) => s.id === activeId) ??
    cleanWaterTopic.sentenceStructures[0];

  const currentValues = useMemo(
    () => slotValues[activeStructure.id] ?? {},
    [slotValues, activeStructure.id]
  );

  const assembledSentence = useMemo(() => {
    let text = activeStructure.template;
    for (const slot of activeStructure.slots) {
      const value = currentValues[slot.id]?.trim() || slot.placeholder;
      text = text.replace(`{${slot.id}}`, value);
    }
    return text;
  }, [activeStructure, currentValues]);

  const setSlot = (slotId: string, value: string) => {
    setSlotValues((prev) => ({
      ...prev,
      [activeStructure.id]: {
        ...(prev[activeStructure.id] ?? {}),
        [slotId]: value,
      },
    }));
  };

  const handleSave = () => {
    onSaveSentence({
      structureId: activeStructure.id,
      structureRole: activeStructure.role,
      text: assembledSentence,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          12 Khung cấu trúc câu Band 6.5
        </h1>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          Nguyên tắc: ghép ý vào 12 khung câu ngắn gọn bên dưới để giữ điểm Grammatical Range &
          Accuracy ổn định. Chọn bất kỳ khung nào để tự ghép câu.
        </p>
      </header>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc theo chức năng câu">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              category === cat
                ? 'border-[var(--accent-structure)] bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.95fr)]">
        {/* 12 Structure Cards */}
        <div className="space-y-2.5">
          {filtered.map((str) => {
            const active = str.id === activeStructure.id;
            return (
              <div
                key={str.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveId(str.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(str.id);
                  }
                }}
                className={`surface-card cursor-pointer rounded-2xl p-4 transition-colors ${
                  active
                    ? 'border-[var(--accent-structure)] ring-2 ring-[var(--accent-structure-border)]'
                    : 'hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[var(--accent-structure-bg)] px-1.5 text-xs font-bold text-[var(--accent-structure)]">
                        {str.number}
                      </span>
                      <span className="text-xs font-bold text-[var(--ink-primary)]">
                        {str.role}
                      </span>
                      <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-muted)]">
                        {str.category}
                      </span>
                    </div>
                    <p className="font-mono-tabular mt-2 text-sm font-semibold text-[var(--accent-structure)]">
                      {str.pattern}
                    </p>
                    <p className="font-serif-essay mt-1.5 text-sm text-[var(--ink-secondary)]">
                      → {str.example}
                    </p>
                  </div>
                  <AudioButton
                    text={str.example}
                    speakingText={speakingText}
                    isSupported={isSpeechSupported}
                    onSpeak={onSpeak}
                    label={`Nghe câu mẫu: ${str.role}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Sentence Builder */}
        <div className="space-y-4 xl:sticky xl:top-20 xl:self-start">
          <section className="surface-card rounded-2xl border-t-4 border-t-[var(--accent-structure)] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
              <Sparkles size={17} className="text-[var(--accent-structure)]" aria-hidden="true" />
              Xưởng ghép câu tương tác (#{activeStructure.number})
            </div>
            <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
              {activeStructure.role}
            </p>

            <div className="mt-4 space-y-4">
              {activeStructure.slots.map((slot) => (
                <div key={slot.id}>
                  <label
                    htmlFor={`slot-${activeStructure.id}-${slot.id}`}
                    className="block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    {slot.label}
                  </label>
                  <input
                    id={`slot-${activeStructure.id}-${slot.id}`}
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
                <div>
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

            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-structure)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <BookmarkPlus size={16} aria-hidden="true" />
                {savedNotice ? 'Đã lưu vào sổ câu!' : 'Lưu vào sổ câu tự luyện'}
              </button>
            </div>
          </section>

          {/* Saved Sentences Notebook */}
          <section className="surface-card rounded-2xl p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)]">
              <GitBranch size={16} className="text-[var(--accent-vocab)]" aria-hidden="true" />
              Sổ câu tự luyện ({customSentences.length})
            </h2>
            {customSentences.length === 0 ? (
              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                Chưa có câu nào được lưu. Hãy chọn chip gợi ý ở trên và bấm “Lưu vào sổ câu tự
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
                      <div className="flex items-center gap-1">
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
    </div>
  );
}
