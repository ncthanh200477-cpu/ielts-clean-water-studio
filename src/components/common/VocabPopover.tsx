import { useEffect } from 'react';
import { X, Star, CheckCircle2, Clock3, Circle } from 'lucide-react';
import type { VocabItem, VocabStatus } from '../../types/study';
import { AudioButton } from './AudioButton';

interface VocabPopoverProps {
  item: VocabItem | null;
  status: VocabStatus;
  isShortlisted: boolean;
  speakingText: string | null;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  onToggleShortlist: (id: string) => void;
  onSetStatus: (id: string, status: VocabStatus) => void;
  onClose: () => void;
}

const STATUS_META: Record<VocabStatus, { label: string; icon: typeof Circle }> = {
  new: { label: 'Chưa học', icon: Circle },
  learning: { label: 'Đang ôn', icon: Clock3 },
  mastered: { label: 'Đã thuộc', icon: CheckCircle2 },
};

export function VocabPopover({
  item,
  status,
  isShortlisted,
  speakingText,
  isSpeechSupported,
  onSpeak,
  onToggleShortlist,
  onSetStatus,
  onClose,
}: VocabPopoverProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-4 backdrop-blur-[2px] sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vocab-popover-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-popover)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-md bg-[var(--accent-vocab-bg)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-vocab)]">
              Nhóm {item.group}
            </span>
            <h3
              id="vocab-popover-title"
              className="mt-2 text-xl font-bold text-[var(--ink-primary)]"
            >
              {item.term}
            </h3>
            <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">{item.meaningVi}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <AudioButton
              text={item.term}
              speakingText={speakingText}
              isSupported={isSpeechSupported}
              onSpeak={onSpeak}
              size="md"
              label={`Nghe cụm ${item.term}`}
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hộp tra cứu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[var(--ink-muted)]">Ví dụ áp dụng ngay</p>
              <p className="font-serif-essay mt-1 text-base text-[var(--ink-primary)]">
                {item.exampleEn}
              </p>
            </div>
            <AudioButton
              text={item.exampleEn}
              speakingText={speakingText}
              isSupported={isSpeechSupported}
              onSpeak={onSpeak}
              label="Nghe câu ví dụ"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleShortlist(item.id)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
              isShortlisted
                ? 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <Star size={16} fill={isShortlisted ? 'currentColor' : 'none'} aria-hidden="true" />
            {isShortlisted ? 'Đã ghim vào tủ 5–7 cụm' : 'Ghim vào tủ 5–7 cụm'}
          </button>

          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Đánh giá mức độ thuộc"
          >
            {(['new', 'learning', 'mastered'] as VocabStatus[]).map((s) => {
              const Icon = STATUS_META[s].icon;
              const active = status === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSetStatus(item.id, s)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? s === 'mastered'
                        ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                        : s === 'learning'
                          ? 'border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <Icon size={13} aria-hidden="true" />
                  {STATUS_META[s].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
