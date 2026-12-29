import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, Clock3, Eye, EyeOff, Search, Star } from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { VocabGroupId, VocabItem, VocabStatus } from '../../types/study';
import { AudioButton } from '../common/AudioButton';

type MaskMode = 'none' | 'en' | 'vi';
type StatusFilter = 'all' | 'shortlist' | 'unmastered' | 'mastered';

interface VocabTableProps {
  vocabStatus: Record<string, VocabStatus>;
  shortlistedIds: string[];
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onCycleStatus: (id: string) => void;
  onToggleShortlist: (id: string) => void;
}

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

function renderHighlightedExample(item: VocabItem) {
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

export function VocabTable({
  vocabStatus,
  shortlistedIds,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onCycleStatus,
  onToggleShortlist,
}: VocabTableProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | VocabGroupId>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');
  const [maskMode, setMaskMode] = useState<MaskMode>('none');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  const shortlistCounts = useMemo(() => {
    const counts: Record<VocabGroupId, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const item of cleanWaterTopic.vocabItems) {
      if (shortlistedIds.includes(item.id)) {
        counts[item.group] += 1;
      }
    }
    return counts;
  }, [shortlistedIds]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cleanWaterTopic.vocabItems.filter((item) => {
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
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
  }, [groupFilter, search, shortlistedIds, statusFilter, vocabStatus]);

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

  return (
    <div className="space-y-4">
      {/* Quick Tip + Shortlist Goal */}
      <div className="surface-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <strong className="text-[var(--ink-primary)]">Mẹo học nhanh:</strong>{' '}
          {cleanWaterTopic.quickVocabTip}
        </p>
        <div className="flex flex-wrap gap-1.5" aria-label="Số cụm đã ghim mỗi nhóm">
          {cleanWaterTopic.vocabGroups.map((g) => {
            const count = shortlistCounts[g.id];
            const inRange = count >= 5 && count <= 7;
            return (
              <span
                key={g.id}
                className={`font-mono-tabular inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold ${
                  inRange
                    ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                {g.id}: {count}/7
              </span>
            );
          })}
        </div>
      </div>

      {/* Filters & Active Recall Controls */}
      <div className="surface-card space-y-3 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setGroupFilter('all')}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              groupFilter === 'all'
                ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            Tất cả (34)
          </button>
          {cleanWaterTopic.vocabGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                groupFilter === g.id
                  ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {g.shortLabel} ({g.count})
            </button>
          ))}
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
                placeholder="Lọc cụm từ hoặc nghĩa..."
                aria-label="Lọc cụm từ hoặc nghĩa"
                className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] pr-3 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                aria-label="Lọc theo trạng thái"
                className="h-9 cursor-pointer appearance-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 pr-8 pl-3 text-xs font-semibold text-[var(--ink-secondary)]"
              >
                <option value="all">Mọi trạng thái</option>
                <option value="shortlist">Chỉ tủ ghim (5–7 cụm)</option>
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

      {/* Vocab Rows */}
      <div className="space-y-2.5">
        {filteredItems.length === 0 ? (
          <div className="surface-card rounded-2xl p-8 text-center text-sm text-[var(--ink-muted)]">
            Không có cụm từ nào khớp bộ lọc hiện tại.
          </div>
        ) : (
          filteredItems.map((item) => {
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
                {/* Left column: Term + Vietnamese meaning */}
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleShortlist(item.id)}
                    aria-label={
                      isStarred ? `Bỏ ghim ${item.term}` : `Ghim ${item.term} vào tủ 5–7 cụm`
                    }
                    aria-pressed={isStarred}
                    className={`mt-0.5 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                      isStarred
                        ? 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--accent-warning)]'
                    }`}
                  >
                    <Star size={15} fill={isStarred ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ink-muted)]">
                        {item.group}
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
                        <span
                          onClick={() => maskMode === 'en' && toggleReveal(item.id)}
                          className={`text-sm font-bold text-[var(--accent-vocab)] sm:text-[15px] ${
                            maskMode === 'en' ? 'cursor-pointer' : ''
                          }`}
                        >
                          {item.term}
                        </span>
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

                {/* Middle column: Example sentence */}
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

                {/* Right column: Actions */}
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
  );
}
