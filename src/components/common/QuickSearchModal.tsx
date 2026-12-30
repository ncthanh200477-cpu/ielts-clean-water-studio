import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  BookOpen,
  GitBranch,
  FileText,
  AlertTriangle,
  Droplets,
  Orbit,
} from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import type { SpaceModuleId } from '../../types/space';
import type { ModuleId, VocabItem } from '../../types/study';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCleanWaterVocab: (item: VocabItem) => void;
  onNavigateCleanWater: (tab: ModuleId, subTab?: string) => void;
  onOpenCleanWaterPromptInExam: (promptId: string) => void;
  onNavigateSpace: (tab: SpaceModuleId, subTab?: string) => void;
  onOpenSpacePromptInExam: (promptId: 'space-main' | 'space-bonus') => void;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onOpenCleanWaterVocab,
  onNavigateCleanWater,
  onOpenCleanWaterPromptInExam,
  onNavigateSpace,
  onOpenSpacePromptInExam,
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

    const cwVocab = cleanWaterTopic.vocabItems
      .filter(
        (v) =>
          !q ||
          v.term.toLowerCase().includes(q) ||
          v.meaningVi.toLowerCase().includes(q) ||
          v.exampleEn.toLowerCase().includes(q)
      )
      .slice(0, q ? 10 : 3);

    const cwStructures = cleanWaterTopic.sentenceStructures
      .filter(
        (s) =>
          !q ||
          s.role.toLowerCase().includes(q) ||
          s.pattern.toLowerCase().includes(q) ||
          s.example.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 2);

    const cwPrompts = cleanWaterTopic.examPrompts
      .filter(
        (p) =>
          !q ||
          p.shortTitle.toLowerCase().includes(q) ||
          p.promptEn.toLowerCase().includes(q) ||
          p.essayTypeLabel.toLowerCase().includes(q)
      )
      .slice(0, q ? 8 : 2);

    const spVocab = intelligentLifeTopic.vocabItems
      .filter(
        (v) =>
          !q ||
          v.term.toLowerCase().includes(q) ||
          v.meaningVi.toLowerCase().includes(q) ||
          v.exampleEn.toLowerCase().includes(q)
      )
      .slice(0, q ? 10 : 3);

    const spErrors = intelligentLifeTopic.vietlishErrors
      .filter(
        (e) =>
          !q ||
          e.title.toLowerCase().includes(q) ||
          e.wrongEn.toLowerCase().includes(q) ||
          e.correctEn.toLowerCase().includes(q) ||
          e.tipVi.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 2);

    const spFormulas = intelligentLifeTopic.formulas
      .filter(
        (f) =>
          !q ||
          f.title.toLowerCase().includes(q) ||
          f.pattern.toLowerCase().includes(q) ||
          f.examples.some((ex) => ex.toLowerCase().includes(q))
      )
      .slice(0, q ? 5 : 2);

    const spPrompts = intelligentLifeTopic.examPrompts
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.promptEn.toLowerCase().includes(q) ||
          p.essayTypeLabel.toLowerCase().includes(q)
      )
      .slice(0, q ? 2 : 2);

    return { cwVocab, cwStructures, cwPrompts, spVocab, spErrors, spFormulas, spPrompts };
  }, [query]);

  if (!isOpen) return null;

  const hasAny =
    results.cwVocab.length > 0 ||
    results.cwStructures.length > 0 ||
    results.cwPrompts.length > 0 ||
    results.spVocab.length > 0 ||
    results.spErrors.length > 0 ||
    results.spFormulas.length > 0 ||
    results.spPrompts.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-4 pt-16 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh cả hai chủ đề"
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
            placeholder="Tìm từ vựng, lỗi Vietlish, cấu trúc hoặc đề ở cả 2 chủ đề..."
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

          {/* Vocab across both topics */}
          {(results.cwVocab.length > 0 || results.spVocab.length > 0) && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <BookOpen size={14} aria-hidden="true" />
                Từ vựng ({results.cwVocab.length + results.spVocab.length})
              </h4>
              <div className="space-y-1">
                {results.cwVocab.map((item) => (
                  <button
                    key={`cw-${item.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCleanWaterVocab(item);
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
                    <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      <Droplets size={11} aria-hidden="true" />
                      Nhóm {item.group}
                    </span>
                  </button>
                ))}
                {results.spVocab.map((item) => (
                  <button
                    key={`sp-${item.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateSpace('space-vocab', 'table');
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
                    <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[var(--accent-structure-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-structure)]">
                      <Orbit size={11} aria-hidden="true" />
                      Tầng {item.tier}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Space Vietlish errors */}
          {results.spErrors.length > 0 && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <AlertTriangle size={14} aria-hidden="true" />
                Lỗi Vietlish Band 5.0 ({results.spErrors.length})
              </h4>
              <div className="space-y-1">
                {results.spErrors.map((err) => (
                  <button
                    key={err.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateSpace('space-grammar', 'errors');
                    }}
                    className="flex w-full cursor-pointer flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent-danger)]">
                        Lỗi #{err.number}: {err.title}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-[var(--ink-muted)]">
                        <Orbit size={10} aria-hidden="true" />
                        Ngoài hành tinh
                      </span>
                    </div>
                    <span className="mt-0.5 truncate text-xs text-[var(--ink-secondary)]">
                      Đúng: {err.correctEn}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Structures & Space Formulas */}
          {(results.cwStructures.length > 0 || results.spFormulas.length > 0) && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <GitBranch size={14} aria-hidden="true" />
                Cấu trúc & Công thức câu ({results.cwStructures.length + results.spFormulas.length})
              </h4>
              <div className="space-y-1">
                {results.cwStructures.map((str) => (
                  <button
                    key={`cws-${str.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateCleanWater('structures');
                    }}
                    className="flex w-full cursor-pointer flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent-structure)]">
                        #{str.number} {str.role}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-[var(--ink-muted)]">
                        <Droplets size={10} aria-hidden="true" />
                        Nước sạch
                      </span>
                    </div>
                    <span className="mt-0.5 text-sm text-[var(--ink-primary)]">{str.pattern}</span>
                  </button>
                ))}
                {results.spFormulas.map((formula) => (
                  <button
                    key={`spf-${formula.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateSpace('space-grammar', 'formulas');
                    }}
                    className="flex w-full cursor-pointer flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent-structure)]">
                        Công thức #{formula.number}: {formula.title}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-[var(--ink-muted)]">
                        <Orbit size={10} aria-hidden="true" />
                        Ngoài hành tinh
                      </span>
                    </div>
                    <span className="mt-0.5 text-sm text-[var(--ink-primary)]">
                      {formula.pattern}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Prompts across both topics */}
          {(results.cwPrompts.length > 0 || results.spPrompts.length > 0) && (
            <section>
              <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <FileText size={14} aria-hidden="true" />
                Đề luyện viết ({results.cwPrompts.length + results.spPrompts.length})
              </h4>
              <div className="space-y-1">
                {results.cwPrompts.map((p) => (
                  <button
                    key={`cwp-${p.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCleanWaterPromptInExam(p.id);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">
                        Đề {p.number}: {p.shortTitle}
                      </p>
                      <p className="truncate text-xs text-[var(--ink-muted)]">{p.essayTypeLabel}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent-vocab)]">
                      <Droplets size={12} aria-hidden="true" />
                      Luyện viết
                    </span>
                  </button>
                ))}
                {results.spPrompts.map((p) => (
                  <button
                    key={`spp-${p.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenSpacePromptInExam(p.id);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ink-primary)]">{p.title}</p>
                      <p className="truncate text-xs text-[var(--ink-muted)]">{p.essayTypeLabel}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent-structure)]">
                      <Orbit size={12} aria-hidden="true" />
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
