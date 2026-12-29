import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  CheckCircle2,
  Clock3,
  Circle,
  Star,
} from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { VocabGroupId, VocabStatus } from '../../types/study';
import { AudioButton } from '../common/AudioButton';

type DeckScope = 'all' | 'shortlist' | 'unmastered' | VocabGroupId;

interface FlashcardDeckProps {
  vocabStatus: Record<string, VocabStatus>;
  shortlistedIds: string[];
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onSetStatus: (id: string, status: VocabStatus) => void;
  onToggleShortlist: (id: string) => void;
}

export function FlashcardDeck({
  vocabStatus,
  shortlistedIds,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onSetStatus,
  onToggleShortlist,
}: FlashcardDeckProps) {
  const [scope, setScope] = useState<DeckScope>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const base = cleanWaterTopic.vocabItems.filter((item) => {
      if (scope === 'shortlist') return shortlistedIds.includes(item.id);
      if (scope === 'unmastered') return (vocabStatus[item.id] ?? 'new') !== 'mastered';
      if (scope === 'A' || scope === 'B' || scope === 'C' || scope === 'D') {
        return item.group === scope;
      }
      return true;
    });

    if (shuffleSeed === 0) return base;
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const rand = Math.abs(Math.sin((i + 1) * 3571 + shuffleSeed * 7919));
      const j = Math.floor(rand * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [scope, shortlistedIds, shuffleSeed, vocabStatus]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIndex] ?? null;

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  }, [deck.length]);

  const rateCurrent = useCallback(
    (status: VocabStatus) => {
      if (!current) return;
      onSetStatus(current.id, status);
      if (deck.length > 1) {
        setFlipped(false);
        setIndex((i) => (i + 1) % deck.length);
      }
    },
    [current, deck.length, onSetStatus]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === '1') {
        rateCurrent('new');
      } else if (e.key === '2') {
        rateCurrent('learning');
      } else if (e.key === '3') {
        rateCurrent('mastered');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, rateCurrent]);

  const changeScope = (nextScope: DeckScope) => {
    setScope(nextScope);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Deck Scope Controls */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'Tất cả (34)' },
              { id: 'shortlist', label: `Tủ ghim (${shortlistedIds.length})` },
              { id: 'unmastered', label: 'Chưa thuộc' },
              { id: 'A', label: 'A' },
              { id: 'B', label: 'B' },
              { id: 'C', label: 'C' },
              { id: 'D', label: 'D' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => changeScope(opt.id)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                scope === opt.id
                  ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setIndex(0);
            setFlipped(false);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
        >
          <Shuffle size={14} aria-hidden="true" />
          Trộn thẻ
        </button>
      </div>

      {!current ? (
        <div className="surface-card rounded-2xl p-10 text-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            Bộ thẻ này hiện chưa có cụm từ nào. Hãy chọn phạm vi khác hoặc ghim thêm từ ở Bảng học.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-muted)]">
            <span className="font-mono-tabular">
              Thẻ {safeIndex + 1} / {deck.length}
            </span>
            <span>Nhóm {current.group} • Space để lật • ←/→ chuyển thẻ</span>
          </div>

          {/* 3D Flip Card */}
          <div className="flashcard-scene">
            <div
              className={`flashcard-inner ${flipped ? 'is-flipped' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={
                flipped
                  ? 'Mặt sau flashcard, bấm để lật lại'
                  : 'Mặt trước flashcard, bấm để xem đáp án'
              }
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              {/* Front */}
              <div className="flashcard-face surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[var(--accent-vocab-bg)] px-2.5 py-1 text-xs font-bold text-[var(--accent-vocab)]">
                    Nhóm {current.group}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <AudioButton
                      text={current.term}
                      speakingText={speakingText}
                      isSupported={isSpeechSupported}
                      onSpeak={onSpeak}
                      size="md"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShortlist(current.id);
                      }}
                      aria-label="Ghim vào tủ 5–7 cụm"
                      className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                        shortlistedIds.includes(current.id)
                          ? 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                      }`}
                    >
                      <Star
                        size={17}
                        fill={shortlistedIds.includes(current.id) ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="my-8 text-center">
                  <p className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                    {current.term}
                  </p>
                  <p className="mt-3 text-xs text-[var(--ink-muted)]">
                    Nhẩm nghĩa tiếng Việt và cách đặt câu, sau đó bấm để lật thẻ
                  </p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--accent-vocab)]">
                  <RotateCw size={14} aria-hidden="true" />
                  Lật xem nghĩa & ví dụ
                </div>
              </div>

              {/* Back */}
              <div className="flashcard-face flashcard-back surface-card flex flex-col justify-between rounded-2xl border-[var(--accent-vocab-border)] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--ink-muted)]">
                    Nghĩa & Ví dụ Band 6.5
                  </span>
                  <AudioButton
                    text={current.exampleEn}
                    speakingText={speakingText}
                    isSupported={isSpeechSupported}
                    onSpeak={onSpeak}
                    label="Nghe câu ví dụ"
                    size="md"
                  />
                </div>

                <div className="my-6 text-center">
                  <p className="text-xl font-bold text-[var(--accent-vocab)] sm:text-2xl">
                    {current.meaningVi}
                  </p>
                  <p className="font-serif-essay mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-base text-[var(--ink-primary)]">
                    {current.exampleEn}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                  <RotateCw size={13} aria-hidden="true" />
                  Bấm để quay lại mặt trước
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Thẻ trước"
                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <ChevronLeft size={17} aria-hidden="true" />
                Trước
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Thẻ tiếp theo"
                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Sau
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>

            <div
              className="flex items-center justify-center gap-2"
              role="group"
              aria-label="Đánh giá ghi nhớ"
            >
              <button
                type="button"
                onClick={() => rateCurrent('new')}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <Circle size={14} aria-hidden="true" />
                (1) Chưa thuộc
              </button>
              <button
                type="button"
                onClick={() => rateCurrent('learning')}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] px-3 text-xs font-semibold text-[var(--accent-warning)]"
              >
                <Clock3 size={14} aria-hidden="true" />
                (2) Đang ôn
              </button>
              <button
                type="button"
                onClick={() => rateCurrent('mastered')}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] px-3 text-xs font-semibold text-[var(--accent-success)]"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                (3) Đã thuộc
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
