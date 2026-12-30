import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock3,
  Eye,
  EyeOff,
  Layers,
  RotateCw,
  Search,
  Shuffle,
  Star,
  Table2,
} from 'lucide-react';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import type { SpaceVocabItem, SpaceVocabTier } from '../../types/space';
import type { VocabStatus } from '../../types/study';
import { AudioButton } from '../common/AudioButton';

export type SpaceVocabSubTab = 'table' | 'flashcards' | 'upgrades';

export interface SpaceVocabViewProps {
  initialSubTab?: SpaceVocabSubTab;
  vocabStatus: Record<string, VocabStatus>;
  shortlistedIds: string[];
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onCycleStatus: (id: string) => void;
  onSetStatus: (id: string, status: VocabStatus) => void;
  onToggleShortlist: (id: string) => void;
}

type MaskMode = 'none' | 'en' | 'vi';
type StatusFilter = 'all' | 'shortlist' | 'unmastered' | 'mastered';
type DeckScope = 'all' | 'tier1' | 'tier2' | 'shortlist' | 'unmastered';

const STATUS_BADGE: Record<VocabStatus, { label: string; className: string; icon: typeof Circle }> =
  {
    new: {
      label: 'Chưa học',
      className: 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]',
      icon: Circle,
    },
    learning: {
      label: 'Đang ôn',
      className:
        'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]',
      icon: Clock3,
    },
    mastered: {
      label: 'Đã thuộc',
      className:
        'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]',
      icon: CheckCircle2,
    },
  };

function renderHighlightedExample(item: SpaceVocabItem) {
  const idx = item.exampleEn.toLowerCase().indexOf(item.highlightText.toLowerCase());
  if (idx < 0) return item.exampleEn;
  const before = item.exampleEn.slice(0, idx);
  const match = item.exampleEn.slice(idx, idx + item.highlightText.length);
  const after = item.exampleEn.slice(idx + item.highlightText.length);
  return (
    <>
      {before}
      <strong className="font-semibold text-[var(--accent-vocab)]">{match}</strong>
      {after}
    </>
  );
}

export function SpaceVocabView({
  initialSubTab = 'table',
  vocabStatus,
  shortlistedIds,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onCycleStatus,
  onSetStatus,
  onToggleShortlist,
}: SpaceVocabViewProps) {
  const [subTab, setSubTab] = useState<SpaceVocabSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  // Table state
  const [tierFilter, setTierFilter] = useState<'all' | SpaceVocabTier>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');
  const [maskMode, setMaskMode] = useState<MaskMode>('none');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  // Flashcard state
  const [deckScope, setDeckScope] = useState<DeckScope>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Upgrades state
  const [activeUpgrades, setActiveUpgrades] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const row of intelligentLifeTopic.bandUpgrades) {
      initial[row.id] = row.upgradedOptions[0];
    }
    return initial;
  });

  const tier1Count = useMemo(
    () => intelligentLifeTopic.vocabItems.filter((v) => v.tier === 1).length,
    []
  );
  const tier2Count = useMemo(
    () => intelligentLifeTopic.vocabItems.filter((v) => v.tier === 2).length,
    []
  );
  const spaceShortlistCount = useMemo(
    () => intelligentLifeTopic.vocabItems.filter((item) => shortlistedIds.includes(item.id)).length,
    [shortlistedIds]
  );

  const filteredTableItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return intelligentLifeTopic.vocabItems.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      const st = vocabStatus[item.id] ?? 'new';
      if (statusFilter === 'shortlist' && !shortlistedIds.includes(item.id)) return false;
      if (statusFilter === 'unmastered' && st === 'mastered') return false;
      if (statusFilter === 'mastered' && st !== 'mastered') return false;
      if (
        q &&
        !item.term.toLowerCase().includes(q) &&
        !item.meaningVi.toLowerCase().includes(q) &&
        !item.exampleEn.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, shortlistedIds, statusFilter, tierFilter, vocabStatus]);

  const deck = useMemo(() => {
    const base = intelligentLifeTopic.vocabItems.filter((item) => {
      if (deckScope === 'tier1') return item.tier === 1;
      if (deckScope === 'tier2') return item.tier === 2;
      if (deckScope === 'shortlist') return shortlistedIds.includes(item.id);
      if (deckScope === 'unmastered') return (vocabStatus[item.id] ?? 'new') !== 'mastered';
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
  }, [deckScope, shortlistedIds, shuffleSeed, vocabStatus]);

  const safeIndex = deck.length > 0 ? Math.min(cardIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex] ?? null;

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setCardIndex((i) => (i - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setCardIndex((i) => (i + 1) % deck.length);
  }, [deck.length]);

  const rateCurrent = useCallback(
    (status: VocabStatus) => {
      if (!currentCard) return;
      onSetStatus(currentCard.id, status);
      if (deck.length > 1) {
        setFlipped(false);
        setCardIndex((i) => (i + 1) % deck.length);
      }
    },
    [currentCard, deck.length, onSetStatus]
  );

  useEffect(() => {
    if (subTab !== 'flashcards') return;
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
  }, [goNext, goPrev, rateCurrent, subTab]);

  const changeMaskMode = (mode: MaskMode) => {
    setMaskMode(mode);
    setRevealedIds(new Set());
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const changeDeckScope = (nextScope: DeckScope) => {
    setDeckScope(nextScope);
    setCardIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Từ vựng 2 tầng & Nâng cấp Band 5.0
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            {tier1Count} cụm Nền tảng (Band 6.0) + {tier2Count} cụm Nâng điểm (Band 6.5) kèm 8 cặp
            nâng cấp từ vựng trực tiếp.
          </p>
        </div>

        <div
          className="no-scrollbar inline-flex max-w-full shrink-0 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="tablist"
          aria-label="Chế độ học từ vựng Space Topic"
        >
          {(
            [
              { id: 'table', label: 'Bảng 2 tầng', icon: Table2 },
              { id: 'flashcards', label: 'Flashcards', icon: Layers },
              { id: 'upgrades', label: 'Nâng cấp 5.0', icon: ArrowUpRight },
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

      {/* SUB-TAB 1: TABLE */}
      {subTab === 'table' && (
        <div className="space-y-4">
          <div className="surface-card space-y-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'all', label: `Tất cả (${intelligentLifeTopic.vocabItems.length})` },
                    { id: 1, label: `Tầng 1 • Nền tảng (${tier1Count})` },
                    { id: 2, label: `Tầng 2 • Nâng 6.5 (${tier2Count})` },
                  ] as const
                ).map((opt) => (
                  <button
                    key={String(opt.id)}
                    type="button"
                    onClick={() => setTierFilter(opt.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      tierFilter === opt.id
                        ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <span className="font-mono-tabular inline-flex items-center gap-1 rounded-lg border border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-warning)]">
                <Star size={12} fill="currentColor" aria-hidden="true" />
                {spaceShortlistCount} đã ghim
              </span>
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[200px] flex-1 sm:flex-initial">
                  <Search
                    size={15}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Tìm từ, nghĩa hoặc ví dụ..."
                    aria-label="Tìm từ, nghĩa hoặc ví dụ"
                    className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] pr-3 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>

                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                    aria-label="Lọc theo trạng thái học"
                    className="h-9 cursor-pointer appearance-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 pr-8 pl-3 text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    <option value="all">Mọi trạng thái</option>
                    <option value="shortlist">Chỉ tủ ghim</option>
                    <option value="unmastered">Chưa thuộc</option>
                    <option value="mastered">Đã thuộc</option>
                  </select>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)]"
                  />
                </div>
              </div>

              {/* Active Recall Mask Switch */}
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1"
                role="group"
                aria-label="Chế độ che cột tự kiểm tra Active Recall"
              >
                {(
                  [
                    { id: 'none', label: 'Hiện đủ', icon: Eye },
                    { id: 'en', label: 'Che tiếng Anh', icon: EyeOff },
                    { id: 'vi', label: 'Che nghĩa Việt', icon: EyeOff },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = maskMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => changeMaskMode(opt.id)}
                      aria-pressed={active}
                      className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors sm:gap-1.5 sm:px-2.5 ${
                        active
                          ? 'bg-[var(--bg-surface)] text-[var(--accent-vocab)] shadow-xs'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <Icon size={13} aria-hidden="true" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredTableItems.length === 0 ? (
              <div className="surface-card rounded-2xl p-8 text-center text-sm text-[var(--ink-muted)]">
                Không có cụm từ nào khớp bộ lọc hiện tại.
              </div>
            ) : (
              filteredTableItems.map((item) => {
                const st = vocabStatus[item.id] ?? 'new';
                const badge = STATUS_BADGE[st];
                const BadgeIcon = badge.icon;
                const isStarred = shortlistedIds.includes(item.id);
                const isEnMasked = maskMode === 'en' && !revealedIds.has(item.id);
                const isViMasked = maskMode === 'vi' && !revealedIds.has(item.id);

                return (
                  <div
                    key={item.id}
                    className="surface-card grid gap-3 rounded-2xl p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] sm:items-center"
                  >
                    {/* Term + Vietnamese Meaning */}
                    <div className="flex items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => onToggleShortlist(item.id)}
                        aria-label={isStarred ? `Bỏ ghim ${item.term}` : `Ghim ${item.term}`}
                        aria-pressed={isStarred}
                        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                          isStarred
                            ? 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--accent-warning)]'
                        }`}
                      >
                        <Star
                          size={15}
                          fill={isStarred ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                              item.tier === 1
                                ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                                : 'bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                            }`}
                          >
                            Tầng {item.tier}
                          </span>
                          {isEnMasked ? (
                            <button
                              type="button"
                              onClick={() => toggleReveal(item.id)}
                              className="cursor-pointer rounded-md border border-dashed border-[var(--accent-vocab-border)] bg-[var(--accent-vocab-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-vocab)]"
                            >
                              Bấm để mở cụm tiếng Anh
                            </button>
                          ) : (
                            <>
                              <span
                                onClick={() => maskMode === 'en' && toggleReveal(item.id)}
                                className={`text-sm font-bold text-[var(--accent-vocab)] sm:text-[15px] ${
                                  maskMode === 'en' ? 'cursor-pointer' : ''
                                }`}
                              >
                                {item.term}
                              </span>
                              <span className="text-xs font-medium text-[var(--ink-muted)]">
                                {item.pos}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="mt-1">
                          {isViMasked ? (
                            <button
                              type="button"
                              onClick={() => toggleReveal(item.id)}
                              className="cursor-pointer rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)]"
                            >
                              Bấm để xem nghĩa
                            </button>
                          ) : (
                            <p
                              onClick={() => maskMode === 'vi' && toggleReveal(item.id)}
                              className={`text-sm text-[var(--ink-secondary)] italic ${
                                maskMode === 'vi' ? 'cursor-pointer' : ''
                              }`}
                            >
                              {item.meaningVi}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Example Sentence */}
                    <div className="flex items-start justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2.5">
                      <p className="font-serif-essay text-sm text-[var(--ink-primary)]">
                        {isEnMasked ? (
                          <button
                            type="button"
                            onClick={() => toggleReveal(item.id)}
                            className="cursor-pointer font-sans text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--accent-vocab)]"
                          >
                            Đã che để bạn tự nhớ lại cụm tiếng Anh… (Bấm để hiện)
                          </button>
                        ) : (
                          renderHighlightedExample(item)
                        )}
                      </p>
                      <AudioButton
                        text={item.exampleEn}
                        speakingText={speakingText}
                        isSupported={isSpeechSupported}
                        onSpeak={onSpeak}
                        label={`Nghe câu ví dụ của ${item.term}`}
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-1.5">
                      <AudioButton
                        text={item.term}
                        speakingText={speakingText}
                        isSupported={isSpeechSupported}
                        onSpeak={onSpeak}
                        label={`Nghe cụm ${item.term}`}
                      />
                      <button
                        type="button"
                        onClick={() => onCycleStatus(item.id)}
                        title="Bấm để chuyển trạng thái: Chưa học → Đang ôn → Đã thuộc"
                        className={`inline-flex min-w-[96px] cursor-pointer items-center justify-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${badge.className}`}
                      >
                        <BadgeIcon size={13} aria-hidden="true" />
                        {badge.label}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: FLASHCARDS */}
      {subTab === 'flashcards' && (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="surface-card flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3.5">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `Tất cả (${intelligentLifeTopic.vocabItems.length})` },
                  { id: 'tier1', label: `Tầng 1 (${tier1Count})` },
                  { id: 'tier2', label: `Tầng 2 (${tier2Count})` },
                  { id: 'shortlist', label: `Tủ ghim (${spaceShortlistCount})` },
                  { id: 'unmastered', label: 'Chưa thuộc' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => changeDeckScope(opt.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    deckScope === opt.id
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
                setCardIndex(0);
                setFlipped(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <Shuffle size={14} aria-hidden="true" />
              Trộn thẻ
            </button>
          </div>

          {!currentCard ? (
            <div className="surface-card rounded-2xl p-10 text-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                Bộ thẻ này hiện chưa có cụm từ nào. Hãy chọn phạm vi khác hoặc ghim thêm từ ở Bảng 2
                tầng.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <span className="font-mono-tabular">
                  Thẻ {safeIndex + 1} / {deck.length}
                </span>
                <span>Tầng {currentCard.tier} • Space để lật • ←/→ chuyển thẻ</span>
              </div>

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
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          currentCard.tier === 1
                            ? 'bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                            : 'bg-[var(--accent-structure-bg)] text-[var(--accent-structure)]'
                        }`}
                      >
                        Tầng {currentCard.tier} • {currentCard.pos}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <AudioButton
                          text={currentCard.term}
                          speakingText={speakingText}
                          isSupported={isSpeechSupported}
                          onSpeak={onSpeak}
                          size="md"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleShortlist(currentCard.id);
                          }}
                          aria-label={
                            shortlistedIds.includes(currentCard.id)
                              ? `Bỏ ghim ${currentCard.term}`
                              : `Ghim ${currentCard.term}`
                          }
                          aria-pressed={shortlistedIds.includes(currentCard.id)}
                          className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                            shortlistedIds.includes(currentCard.id)
                              ? 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                          }`}
                        >
                          <Star
                            size={17}
                            fill={shortlistedIds.includes(currentCard.id) ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    <div className="my-8 text-center">
                      <p className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                        {currentCard.term}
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
                        Nghĩa & Ví dụ {currentCard.tier === 1 ? 'Band 6.0' : 'Band 6.5'}
                      </span>
                      <AudioButton
                        text={currentCard.exampleEn}
                        speakingText={speakingText}
                        isSupported={isSpeechSupported}
                        onSpeak={onSpeak}
                        label="Nghe câu ví dụ"
                        size="md"
                      />
                    </div>

                    <div className="my-6 text-center">
                      <p className="text-xl font-bold text-[var(--accent-vocab)] sm:text-2xl">
                        {currentCard.meaningVi}
                      </p>
                      <p className="font-serif-essay mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-base text-[var(--ink-primary)]">
                        {renderHighlightedExample(currentCard)}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                      <RotateCw size={13} aria-hidden="true" />
                      Bấm để quay lại mặt trước
                    </div>
                  </div>
                </div>
              </div>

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
                  className="flex flex-wrap items-center justify-center gap-2"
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
      )}

      {/* SUB-TAB 3: BAND 5.0 UPGRADES */}
      {subTab === 'upgrades' && (
        <section className="surface-card rounded-2xl p-5 sm:p-6">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <ArrowUpRight
                size={20}
                className="shrink-0 text-[var(--accent-vocab)]"
                aria-hidden="true"
              />
              3.1 Bảng nâng cấp từ vựng Band 5.0 → Band 6.0–6.5
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Thay thế 8 từ Band 5.0 hay lặp lại bằng các lựa chọn chuẩn học thuật. Bấm từng cụm để
              thay trực tiếp vào câu ví dụ và nghe phát âm.
            </p>
          </div>

          <div className="mt-4 space-y-3.5">
            {intelligentLifeTopic.bandUpgrades.map((row) => {
              const selected = activeUpgrades[row.id] ?? row.upgradedOptions[0];
              const [before, rawAfter = ''] = row.demoTemplate.split('{{phrase}}');
              const lastWord = selected.trim().split(/\s+/).pop()?.toLowerCase() ?? '';
              const nextWordMatch = rawAfter.match(/^(\s+)([a-zA-Z]+)/);
              const after =
                nextWordMatch && nextWordMatch[2].toLowerCase() === lastWord
                  ? rawAfter.slice(nextWordMatch[0].length)
                  : rawAfter;
              const demoSentence = `${before}${selected}${after}`;

              return (
                <article
                  key={row.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                >
                  <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] px-2.5 py-1 text-xs font-bold text-[var(--accent-danger)] line-through decoration-1">
                        {row.band50Word}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {row.upgradedOptions.map((opt) => {
                          const active = selected === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setActiveUpgrades((prev) => ({ ...prev, [row.id]: opt }))
                              }
                              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-vocab-border)]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[var(--ink-muted)] italic">
                      {row.meaningVi}
                    </span>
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
                      label={`Nghe câu mẫu với ${selected}`}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
