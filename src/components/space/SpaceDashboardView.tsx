import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GitBranch,
  Layers,
  PenTool,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { intelligentLifeTopic } from '../../data/topics/intelligentLife';
import type { SpaceModuleId } from '../../types/space';
import type { VocabStatus } from '../../types/study';

export interface SpaceDashboardViewProps {
  completedDays: number[];
  vocabStatus: Record<string, VocabStatus>;
  customSentenceCount: number;
  clozeBestScore: number;
  onToggleDay: (day: number) => void;
  onNavigate: (tab: SpaceModuleId, subTab?: string) => void;
}

export function SpaceDashboardView({
  completedDays,
  vocabStatus,
  customSentenceCount,
  clozeBestScore,
  onToggleDay,
  onNavigate,
}: SpaceDashboardViewProps) {
  const totalVocab = intelligentLifeTopic.vocabItems.length;
  const tier1Items = intelligentLifeTopic.vocabItems.filter((v) => v.tier === 1);
  const tier2Items = intelligentLifeTopic.vocabItems.filter((v) => v.tier === 2);

  const tier1Mastered = tier1Items.filter((v) => vocabStatus[v.id] === 'mastered').length;
  const tier2Mastered = tier2Items.filter((v) => vocabStatus[v.id] === 'mastered').length;
  const totalMastered = tier1Mastered + tier2Mastered;

  const totalDays = intelligentLifeTopic.fiveDayPlan.length;
  const doneDaysCount = intelligentLifeTopic.fiveDayPlan.filter((d) =>
    completedDays.includes(d.day)
  ).length;
  const totalClozeBlanks = intelligentLifeTopic.exercise4Cloze.blanks.length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-2xl border border-[#143d60] bg-[#0c2d48] text-white">
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 text-xs font-medium text-sky-200">
            <Rocket size={14} className="shrink-0" aria-hidden="true" />
            <span>{intelligentLifeTopic.badge}</span>
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {intelligentLifeTopic.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-100/90 sm:text-base">
            {intelligentLifeTopic.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('space-vocab', 'table')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-400"
            >
              <BookOpen size={17} aria-hidden="true" />
              Học 26 từ 2 tầng
            </button>
            <button
              type="button"
              onClick={() => onNavigate('space-grammar', 'errors')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <AlertTriangle size={17} aria-hidden="true" />
              Tránh 6 lỗi Vietlish
            </button>
            <button
              type="button"
              onClick={() => onNavigate('space-essays', 'exam')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-400/15 px-4 py-2.5 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
            >
              <PenTool size={17} aria-hidden="true" />
              Phòng thi 40 phút
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/15 bg-white/5 sm:grid-cols-4">
          {[
            { label: 'Lộ trình nâng điểm', value: 'Band 5.0 → 6.5' },
            { label: 'Từ vựng 2 tầng', value: `${tier1Items.length} + ${tier2Items.length} cụm` },
            { label: 'Công thức & Bài mẫu', value: '5 công thức • 3 bài' },
            { label: 'Thực chiến 5 ngày', value: '4 bài tập • 23 câu' },
          ].map((spec, idx) => (
            <div
              key={spec.label}
              className={`px-4 py-3.5 sm:px-5 ${idx % 2 === 1 ? 'border-l border-white/10' : ''} ${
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
        aria-label="Thống kê tiến độ học tập Space Topic"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        <button
          type="button"
          onClick={() => onNavigate('space-vocab', 'table')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-vocab-border)]"
        >
          <div className="flex items-center justify-between gap-2 text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Từ vựng đã thuộc</span>
            <BookOpen
              size={16}
              className="shrink-0 text-[var(--accent-vocab)]"
              aria-hidden="true"
            />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {totalMastered}
            <span className="text-sm font-medium text-[var(--ink-muted)]">/{totalVocab}</span>
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Tầng 1: {tier1Mastered}/{tier1Items.length} • Tầng 2: {tier2Mastered}/
            {tier2Items.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('space-five-day-plan');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-success-border)]"
        >
          <div className="flex items-center justify-between gap-2 text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Ngày tự học xong</span>
            <CalendarCheck
              size={16}
              className="shrink-0 text-[var(--accent-success)]"
              aria-hidden="true"
            />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {doneDaysCount}
            <span className="text-sm font-medium text-[var(--ink-muted)]">/{totalDays}</span>
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            {doneDaysCount === totalDays
              ? 'Hoàn thành trọn lộ trình 5 ngày!'
              : 'Kế hoạch 45–60 phút/ngày'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('space-grammar', 'formulas')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-structure-border)]"
        >
          <div className="flex items-center justify-between gap-2 text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Câu tự ghép</span>
            <GitBranch
              size={16}
              className="shrink-0 text-[var(--accent-structure)]"
              aria-hidden="true"
            />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {customSentenceCount}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Từ {intelligentLifeTopic.formulas.length} công thức câu lõi
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('space-practice', 'ex4')}
          className="surface-card cursor-pointer rounded-2xl p-4 text-left transition-colors hover:border-[var(--accent-warning-border)]"
        >
          <div className="flex items-center justify-between gap-2 text-[var(--ink-muted)]">
            <span className="text-xs font-medium">Điểm điền từ cao nhất</span>
            <ClipboardCheck
              size={16}
              className="shrink-0 text-[var(--accent-warning)]"
              aria-hidden="true"
            />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-[var(--ink-primary)]">
            {clozeBestScore}
            <span className="text-sm font-medium text-[var(--ink-muted)]">/{totalClozeBlanks}</span>
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">Bài 4: Điền từ vào đoạn văn</p>
        </button>
      </section>

      {/* Why Stuck & Golden Rule */}
      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--accent-danger)]">
            <AlertTriangle size={17} className="shrink-0" aria-hidden="true" />
            Vì sao kẹt ở Band 5.0?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
            {intelligentLifeTopic.whyStuckMistake}
          </p>
        </article>

        <article className="rounded-2xl border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--accent-success)]">
            <Sparkles size={17} className="shrink-0" aria-hidden="true" />
            Nguyên tắc vàng để lên Band 6.0 – 6.5
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
            {intelligentLifeTopic.goldenRule}
          </p>
        </article>
      </section>

      {/* 1.1 Band Comparison Table */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <TrendingUp
                size={20}
                className="shrink-0 text-[var(--accent-vocab)]"
                aria-hidden="true"
              />
              1.1 Bảng so sánh Band 5.0 vs 6.0 vs 6.5
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Hiểu đúng khoảng cách điểm ở 4 tiêu chí chấm thi IELTS Writing Task 2.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('space-transform', 'evolution')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-vocab)] hover:border-[var(--accent-vocab-border)]"
          >
            Xem đoạn văn lột xác
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Desktop / Tablet Table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-xs font-bold">
                <th className="w-[20%] py-3 pr-4 text-[var(--ink-secondary)]">Tiêu chí</th>
                <th className="w-[26%] rounded-tl-lg bg-[var(--accent-danger-bg)] px-3.5 py-3 text-[var(--accent-danger)]">
                  Band 5.0
                </th>
                <th className="w-[27%] bg-[var(--accent-warning-bg)] px-3.5 py-3 text-[var(--accent-warning)]">
                  Band 6.0
                </th>
                <th className="w-[27%] rounded-tr-lg bg-[var(--accent-success-bg)] px-3.5 py-3 text-[var(--accent-success)]">
                  Band 6.5
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {intelligentLifeTopic.bandComparisons.map((row) => (
                <tr key={row.criterion}>
                  <th
                    scope="row"
                    className="py-3.5 pr-4 align-top font-bold text-[var(--ink-primary)]"
                  >
                    {row.criterion}
                  </th>
                  <td className="bg-[var(--bg-subtle)]/40 px-3.5 py-3.5 align-top leading-relaxed text-[var(--ink-secondary)]">
                    {row.band50}
                  </td>
                  <td className="px-3.5 py-3.5 align-top leading-relaxed text-[var(--ink-primary)]">
                    {row.band60}
                  </td>
                  <td className="bg-[var(--accent-success-bg)]/35 px-3.5 py-3.5 align-top leading-relaxed text-[var(--ink-primary)]">
                    {row.band65}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="mt-4 space-y-3 md:hidden">
          {intelligentLifeTopic.bandComparisons.map((row) => (
            <article
              key={row.criterion}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
            >
              <h3 className="text-sm font-bold text-[var(--ink-primary)]">{row.criterion}</h3>
              <div className="mt-3 space-y-2 text-xs leading-relaxed">
                <div className="rounded-lg border border-[var(--accent-danger-border)] bg-[var(--accent-danger-bg)] p-2.5">
                  <span className="font-bold text-[var(--accent-danger)]">Band 5.0: </span>
                  <span className="text-[var(--ink-primary)]">{row.band50}</span>
                </div>
                <div className="rounded-lg border border-[var(--accent-warning-border)] bg-[var(--accent-warning-bg)] p-2.5">
                  <span className="font-bold text-[var(--accent-warning)]">Band 6.0: </span>
                  <span className="text-[var(--ink-primary)]">{row.band60}</span>
                </div>
                <div className="rounded-lg border border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] p-2.5">
                  <span className="font-bold text-[var(--accent-success)]">Band 6.5: </span>
                  <span className="text-[var(--ink-primary)]">{row.band65}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 1.2 Three-Sentence Rule */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <Layers
                size={20}
                className="shrink-0 text-[var(--accent-structure)]"
                aria-hidden="true"
              />
              1.2 Công thức “1 Ý = 3 Câu” (Chống cụt ý)
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Mỗi đoạn thân bài chỉ cần phát triển trọn vẹn 1–2 ý theo đúng trình tự 3 bước này.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {intelligentLifeTopic.threeSentenceRule.map((step, idx) => (
            <div
              key={step.step}
              className="relative flex flex-col justify-between rounded-xl border border-[var(--accent-structure-border)] bg-[var(--bg-subtle)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular inline-flex items-center gap-1 rounded-md bg-[var(--accent-structure-bg)] px-2 py-0.5 text-xs font-bold text-[var(--accent-structure)]">
                    <Target size={12} aria-hidden="true" />
                    Câu {step.step}
                  </span>
                  <span className="text-xs font-semibold text-[var(--ink-muted)]">
                    {step.question}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[var(--ink-primary)]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {step.description}
                </p>
              </div>
              {idx < intelligentLifeTopic.threeSentenceRule.length - 1 && (
                <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[var(--accent-structure)] md:justify-end">
                  <span>Tiếp theo</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6.1 5-Day Study Plan */}
      <section id="space-five-day-plan" className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <Compass
                size={20}
                className="shrink-0 text-[var(--accent-vocab)]"
                aria-hidden="true"
              />
              6.1 Kế hoạch tự học 5 ngày (45–60 phút/ngày)
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Tick hoàn thành từng ngày và bấm “Mở bài học” để nhảy thẳng tới phần luyện tập.
            </p>
          </div>
          <span
            className={`font-mono-tabular inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${
              doneDaysCount === totalDays
                ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)] text-[var(--accent-success)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
            }`}
          >
            <CheckCircle2 size={14} aria-hidden="true" />
            {doneDaysCount}/{totalDays} ngày hoàn thành
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {intelligentLifeTopic.fiveDayPlan.map((plan) => {
            const checked = completedDays.includes(plan.day);
            return (
              <div
                key={plan.day}
                className={`flex flex-col gap-3 rounded-xl border p-4 transition-colors sm:flex-row sm:items-start sm:justify-between ${
                  checked
                    ? 'border-[var(--accent-success-border)] bg-[var(--accent-success-bg)]/50'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-label={`Đánh dấu hoàn thành ${plan.label}`}
                    onClick={() => onToggleDay(plan.day)}
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                      checked
                        ? 'border-[var(--accent-success)] bg-[var(--accent-success)] text-white'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-transparent hover:border-[var(--accent-vocab)]'
                    }`}
                  >
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-bold ${
                          checked
                            ? 'text-[var(--accent-success)] line-through decoration-1'
                            : 'text-[var(--ink-primary)]'
                        }`}
                      >
                        {plan.label}
                      </span>
                      {checked && (
                        <span className="rounded bg-[var(--accent-success-bg)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-success)]">
                          Đã xong
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      <strong className="text-[var(--ink-primary)]">Nạp vào:</strong>{' '}
                      {plan.inputTask}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      <strong className="text-[var(--ink-primary)]">Thực hành:</strong>{' '}
                      {plan.outputTask}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(plan.targetModule, plan.targetSubTab)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-xl border border-[var(--accent-vocab-border)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-vocab)] transition-colors hover:bg-[var(--accent-vocab-bg)] sm:self-center"
                >
                  Mở bài học
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
