import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, BookOpen, GitBranch, FileText } from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { ModuleId, VocabItem } from '../../types/study';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVocab: (item: VocabItem) => void;
  onNavigate: (tab: ModuleId, subTab?: string) => void;
  onOpenPromptInExam: (promptId: string) => void;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onOpenVocab,
  onNavigate,
  onOpenPromptInExam,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const vocab = cleanWaterTopic.vocabItems
      .filter(
        (v) =>
          !q ||
          v.term.toLowerCase().includes(q) ||
          v.meaningVi.toLowerCase().includes(q) ||
          v.exampleEn.toLowerCase().includes(q)
      )
      .slice(0, q ? 12 : 6);

    const structures = cleanWaterTopic.sentenceStructures
      .filter(
        (s) =>
          !q ||
          s.role.toLowerCase().includes(q) ||
          s.pattern.toLowerCase().includes(q) ||
          s.example.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 3);

    const prompts = cleanWaterTopic.examPrompts
      .filter(
        (p) =>
          !q ||
          p.shortTitle.toLowerCase().includes(q) ||
          p.promptEn.toLowerCase().includes(q) ||
          p.essayTypeLabel.toLowerCase().includes(q)
      )
      .slice(0, q ? 8 : 3);

    return { vocab, structures, prompts };
  }, [query]);

  if (!isOpen) return null;

  const hasAny =
    results.vocab.length > 0 || results.structures.length > 0 || results.prompts.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-4 pt-16 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh từ vựng, cấu trúc và đề thi"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-popover)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search size={18} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm cụm từ tiếng Anh, nghĩa tiếng Việt, cấu trúc, hoặc dạng đề..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-5 overflow-y-auto p-4">
          {!hasAny && (
            <p className="py-8 text-center text-sm text-[var(--ink-muted)]">
              Không tìm thấy nội dung phù hợp với “{query}”.
            </p>
          )}

          {results.vocab.length > 0 && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <BookOpen size={14} aria-hidden="true" />
                Cụm từ Band 6.5 ({results.vocab.length})
              </h4>
              <div className="space-y-1">
                {results.vocab.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenVocab(item);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--accent-vocab)]">
                        {item.term}
                      </p>
                      <p className="truncate text-xs text-[var(--ink-secondary)]">
                        {item.meaningVi}
                      </p>
                    </div>
                    <span className="shrink-0 rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      Nhóm {item.group}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.structures.length > 0 && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <GitBranch size={14} aria-hidden="true" />
                Cấu trúc câu ({results.structures.length})
              </h4>
              <div className="space-y-1">
                {results.structures.map((str) => (
                  <button
                    key={str.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('structures');
                    }}
                    className="flex w-full cursor-pointer flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <span className="text-xs font-semibold text-[var(--accent-structure)]">
                      #{str.number} {str.role}
                    </span>
                    <span className="mt-0.5 text-sm text-[var(--ink-primary)]">{str.pattern}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {results.prompts.length > 0 && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <FileText size={14} aria-hidden="true" />
                Đề dạng Cambridge ({results.prompts.length})
              </h4>
              <div className="space-y-1">
                {results.prompts.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPromptInExam(p.id);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">
                        Đề {p.number}: {p.shortTitle}
                      </p>
                      <p className="truncate text-xs text-[var(--ink-muted)]">{p.essayTypeLabel}</p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-[var(--accent-vocab)]">
                      Luyện viết
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
