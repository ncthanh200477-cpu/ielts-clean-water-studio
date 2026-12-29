import { useEffect, useState } from 'react';
import { Layers, Table2, ArrowLeftRight } from 'lucide-react';
import type { VocabStatus } from '../../types/study';
import { VocabTable } from './VocabTable';
import { FlashcardDeck } from './FlashcardDeck';
import { ParaphraseAndTraps } from './ParaphraseAndTraps';

export type VocabSubTab = 'table' | 'flashcards' | 'paraphrase';

interface VocabStudioViewProps {
  initialSubTab?: VocabSubTab;
  vocabStatus: Record<string, VocabStatus>;
  shortlistedIds: string[];
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onCycleStatus: (id: string) => void;
  onSetStatus: (id: string, status: VocabStatus) => void;
  onToggleShortlist: (id: string) => void;
}

export function VocabStudioView({
  initialSubTab = 'table',
  vocabStatus,
  shortlistedIds,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onCycleStatus,
  onSetStatus,
  onToggleShortlist,
}: VocabStudioViewProps) {
  const [subTab, setSubTab] = useState<VocabSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Từ vựng & Cụm từ ăn điểm (34 cụm)
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            Chia 4 nhóm A–D kèm chế độ che cột tự kiểm tra, Flashcards 3D, Ma trận Paraphrase & 4
            bẫy ngữ pháp.
          </p>
        </div>

        <div
          className="inline-flex max-w-full overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 no-scrollbar"
          role="tablist"
          aria-label="Chế độ học từ vựng"
        >
          {(
            [
              { id: 'table', label: 'Bảng học', icon: Table2 },
              { id: 'flashcards', label: 'Flashcards', icon: Layers },
              { id: 'paraphrase', label: 'Paraphrase', icon: ArrowLeftRight },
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
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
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

      {subTab === 'table' && (
        <VocabTable
          vocabStatus={vocabStatus}
          shortlistedIds={shortlistedIds}
          speakingText={speakingText}
          isSpeechSupported={isSpeechSupported}
          onSpeak={onSpeak}
          onCycleStatus={onCycleStatus}
          onToggleShortlist={onToggleShortlist}
        />
      )}

      {subTab === 'flashcards' && (
        <FlashcardDeck
          vocabStatus={vocabStatus}
          shortlistedIds={shortlistedIds}
          speakingText={speakingText}
          isSpeechSupported={isSpeechSupported}
          onSpeak={onSpeak}
          onSetStatus={onSetStatus}
          onToggleShortlist={onToggleShortlist}
        />
      )}

      {subTab === 'paraphrase' && (
        <ParaphraseAndTraps
          speakingText={speakingText}
          isSpeechSupported={isSpeechSupported}
          onSpeak={onSpeak}
        />
      )}
    </div>
  );
}
