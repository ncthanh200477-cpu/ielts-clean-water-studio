import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  Flame,
  GitBranch,
  Lightbulb,
  PenTool,
  Star,
  Target,
  Timer,
} from 'lucide-react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { EssayTypeId, ModuleId, StudyProgressState } from '../../types/study';

interface DashboardViewProps {
  state: StudyProgressState;
  onNavigate: (tab: ModuleId, subTab?: string, essayTypeFilter?: EssayTypeId) => void;
}

export function DashboardView({ state, onNavigate }: DashboardViewProps) {
  const masteredCount = cleanWaterTopic.vocabItems.filter(
    (v) => state.vocabStatus[v.id] === 'mastered'
  ).length;
  const draftedPromptsCount = Object.values(state.draftsByPromptId).filter(
    (d) => d.essayText.trim().length > 0 || d.body1Notes.trim().length > 0
  ).length;

  const totalBlanks = cleanWaterTopic.quickExercises.reduce((acc, ex) => acc + ex.blanks.length, 0);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-2xl border border-[#143d60] bg-[#0c2d48] text-white">
        <div className="px-6 py-7 sm:px-8 sm:py-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 text-xs font-medium text-sky-200">
            <Target size={14} aria-hidden="true" />
            IELTS Writing Task 2 • Band 6.5 • Bản v2
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {cleanWaterTopic.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/90 sm:text-base">
            {cleanWaterTopic.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('vocab', 'table')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-400"
            >
              <BookOpen size={17} aria-hidden="true" />
              Học 34 cụm từ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('essay', 'exam')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <PenTool size={17} aria-hidden="true" />
              Vào phòng viết 40 phút
            </button>
            <button
              type="button"
              onClick={() => onNavigate('practice', 'warmup')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-400/15 px-4 py-2.5 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
            >
              <Flame size={17} aria-hidden="true" />
              Khởi động 5 phút
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/15 bg-white/5 sm:grid-cols-4">
          {cleanWaterTopic.specs.map((spec, idx) => (
            <div
              key={spec.label}
              className={`px-5 py-3.5 ${idx % 2 === 1 ? 'border-l border-white/10' : ''} ${
                idx >= 2 ? 'border-t border-white/10 sm:border-t-0 sm:border-l' : ''
              }`}
            >
              <p className="text-[11px] font-medium text-sky-200/80">{spec.label}</p>
              <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-white">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Progress Metrics */}
      <section
        aria-label="Thống kê tiến độ học tập"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        <button
          type="button"
          onClick={() => onNavigate('vocab', 'table')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-vocab-border)]"
        >
          <div className="flex items-center justify-between text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Từ đã thuộc</span>
            <BookOpen size={16} className="text-[var(--accent-vocab)]" aria-hidden="true" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {masteredCount}
            <span className="text-sm font-medium text-[var(--ink-muted)]">
              /{cleanWaterTopic.vocabItems.length}
            </span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-[var(--ink-secondary)]">
            <Star size={12} className="text-[var(--accent-warning)]" aria-hidden="true" />
            {state.shortlistedIds.length} cụm trong tủ ghim
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('structures')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-structure-border)]"
        >
          <div className="flex items-center justify-between text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Câu tự ghép</span>
            <GitBranch size={16} className="text-[var(--accent-structure)]" aria-hidden="true" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {state.customSentences.length}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Từ {cleanWaterTopic.sentenceStructures.length} khung cấu trúc câu
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('practice', 'quiz')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-vocab-border)]"
        >
          <div className="flex items-center justify-between text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Điểm điền từ gốc</span>
            <Lightbulb size={16} className="text-[var(--accent-warning)]" aria-hidden="true" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {state.quizStats.originalBestScore}
            <span className="text-sm font-medium text-[var(--ink-muted)]">/{totalBlanks}</span>
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            {state.quizStats.originalAttempts > 0
              ? `Đã làm ${state.quizStats.originalAttempts} lần`
              : `${totalBlanks} chỗ trống • 5 câu trang 4`}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('practice', 'prompts')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-vocab-border)]"
        >
          <div className="flex items-center justify-between text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Đề đã nháp</span>
            <FileText size={16} className="text-[var(--accent-vocab)]" aria-hidden="true" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {draftedPromptsCount}
            <span className="text-sm font-medium text-[var(--ink-muted)]">
              /{cleanWaterTopic.examPrompts.length}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">8 đề dạng Cambridge</p>
        </button>
      </section>

      {/* Core Criteria */}
      <section className="rounded-2xl border border-[var(--accent-structure-border)] bg-[var(--accent-structure-bg)] p-5">
        <h2 className="text-sm font-bold text-[var(--accent-structure)]">
          Tiêu chí cốt lõi Band 6.5
        </h2>
        <p className="mt-1.5 max-w-[78ch] text-sm leading-relaxed text-[var(--ink-primary)]">
          {cleanWaterTopic.coreCriteria}
        </p>
      </section>

      {/* 30s Quick-Pick Decoder */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <Compass size={20} className="text-[var(--accent-vocab)]" aria-hidden="true" />
              Bảng “Bốc ý nhanh” trong 30 giây khi mở đề
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Chọn nhóm từ khóa xuất hiện trong đề để nhảy thẳng đến khung ý và đề mẫu phù hợp.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {cleanWaterTopic.quickPickRows.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => onNavigate(row.actionTab, row.subTab, row.essayTypeFilter)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-left transition-colors hover:border-[var(--accent-vocab)] hover:bg-[var(--bg-surface)]"
            >
              <div>
                <p className="text-xs font-semibold text-[var(--accent-structure)]">
                  {row.essayType}
                </p>
                <p className="font-mono-tabular mt-1 text-sm font-bold text-[var(--ink-primary)]">
                  Nếu đề có: “{row.keywords}”
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {row.targetSummary}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-vocab)]">
                Mở ngay
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 5-Minute Pre-Exam Warmup Callout */}
      <section className="surface-card flex flex-col items-start justify-between gap-4 rounded-2xl border-l-4 border-l-[var(--accent-warning)] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-warning-bg)] text-[var(--accent-warning)]">
            <Timer size={22} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[var(--ink-primary)]">
              Khởi động 5 phút trước giờ thi
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[var(--ink-secondary)]">
              Tự viết nhanh 2 câu Mở bài (Paraphrase + Thesis Statement) cho{' '}
              <strong>Đề 1 (Miễn phí vs. Thu phí)</strong> và{' '}
              <strong>Đề 6 (Lãng phí vs. Thiếu nước)</strong> dựa vào 3 khung Mở bài ở Phần 2.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('practice', 'warmup')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition-opacity hover:opacity-90"
        >
          Bắt đầu 5 phút
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
