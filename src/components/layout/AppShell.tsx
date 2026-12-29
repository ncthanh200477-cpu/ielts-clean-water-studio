import { useRef, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  GitBranch,
  Lightbulb,
  PenTool,
  ClipboardCheck,
  Search,
  Sun,
  Moon,
  Droplets,
  Download,
  Upload,
  RotateCcw,
  MoreVertical,
} from 'lucide-react';
import type { ModuleId, SpeechAccent, SpeechRate, ThemeMode } from '../../types/study';

interface NavItem {
  id: ModuleId;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Tổng quan & Bốc ý 30s',
    shortLabel: 'Tổng quan',
    icon: LayoutDashboard,
  },
  { id: 'vocab', label: 'Từ vựng & Paraphrase', shortLabel: 'Từ vựng', icon: BookOpen },
  { id: 'structures', label: '12 Cấu trúc & Ghép câu', shortLabel: 'Cấu trúc', icon: GitBranch },
  { id: 'ideas', label: 'Idea PEEL & Tranh luận', shortLabel: 'Idea PEEL', icon: Lightbulb },
  { id: 'essay', label: 'Bài mẫu & Phòng thi 40p', shortLabel: 'Bài mẫu', icon: PenTool },
  {
    id: 'practice',
    label: 'Điền từ & 8 Đề dạng Cam',
    shortLabel: 'Đề thi',
    icon: ClipboardCheck,
  },
];

interface AppShellProps {
  activeTab: ModuleId;
  onSelectTab: (tab: ModuleId) => void;
  masteredCount: number;
  totalVocab: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  speechAccent: SpeechAccent;
  onChangeAccent: (accent: SpeechAccent) => void;
  speechRate: SpeechRate;
  onChangeRate: (rate: SpeechRate) => void;
  onOpenSearch: () => void;
  onExportJson: () => string;
  onImportJson: (text: string) => { ok: boolean; error?: string };
  onResetProgress: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  masteredCount,
  totalVocab,
  theme,
  onToggleTheme,
  speechAccent,
  onChangeAccent,
  speechRate,
  onChangeRate,
  onOpenSearch,
  onExportJson,
  onImportJson,
  onResetProgress,
  children,
}: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const progressPct = totalVocab > 0 ? Math.round((masteredCount / totalVocab) * 100) : 0;

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3200);
  };

  const handleDownloadBackup = () => {
    const json = onExportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ielts-clean-water-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    setMenuOpen(false);
    showToast('Đã tải bản sao lưu tiến độ.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportJson(String(reader.result ?? ''));
      setMenuOpen(false);
      if (result.ok) {
        showToast('Đã khôi phục tiến độ từ tệp JSON.');
      } else {
        showToast(result.error ?? 'Tệp không hợp lệ.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    setMenuOpen(false);
    if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập và bản nháp?')) {
      onResetProgress();
      showToast('Đã đặt lại tiến độ học.');
    }
  };

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--ink-primary)] lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg-surface)]"
      >
        Chuyển tới nội dung chính
      </a>

      {/* Desktop Sidebar */}
      <aside className="hidden border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between">
        <div>
          <div className="border-b border-[var(--border-subtle)] px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0c2d48] text-sky-300">
                <Droplets size={20} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[var(--ink-primary)]">
                  Clean Water Studio
                </p>
                <p className="truncate text-xs text-[var(--ink-muted)]">IELTS Task 2 • Band 6.5</p>
              </div>
            </div>
          </div>

          <nav aria-label="Điều hướng học tập" className="space-y-1 p-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent-vocab-bg)] font-semibold text-[var(--accent-vocab)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[var(--border-subtle)] p-4">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--ink-secondary)]">Tiến độ thuộc từ</span>
              <span className="font-mono-tabular text-[var(--accent-vocab)]">
                {masteredCount}/{totalVocab}
              </span>
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border-subtle)]"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Phần trăm cụm từ đã thuộc"
            >
              <div
                className="h-full rounded-full bg-[var(--accent-vocab)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">
              Mục tiêu: chọn 5–7 cụm dễ nhớ nhất mỗi nhóm cho bài 260–290 từ.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-col pb-20 lg:pb-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0c2d48] text-sky-300 lg:hidden">
                <Droplets size={17} aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex h-9 w-full max-w-[260px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:text-sm"
                aria-label="Mở tìm kiếm nhanh"
              >
                <Search size={15} className="shrink-0" aria-hidden="true" />
                <span className="truncate">Tìm từ, cấu trúc, đề...</span>
                <kbd className="font-mono-tabular ml-auto hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] sm:inline">
                  /
                </kbd>
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div
                className="hidden items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5 sm:inline-flex"
                role="group"
                aria-label="Chọn giọng đọc tiếng Anh"
              >
                {(['en-GB', 'en-US'] as SpeechAccent[]).map((acc) => (
                  <button
                    key={acc}
                    type="button"
                    onClick={() => onChangeAccent(acc)}
                    className={`cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                      speechAccent === acc
                        ? 'bg-[var(--bg-surface)] text-[var(--accent-vocab)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {acc === 'en-GB' ? 'UK' : 'US'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onChangeRate(speechRate === 1 ? 0.85 : 1)}
                title="Đổi tốc độ đọc phát âm"
                aria-label={`Tốc độ đọc ${speechRate}x, bấm để đổi`}
                className="font-mono-tabular hidden h-9 cursor-pointer items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] md:inline-flex"
              >
                {speechRate === 1 ? '1.0x' : '0.85x'}
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'light' ? 'Chuyển sang chế độ tối' : 'Chuyển sang chế độ sáng'
                }
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                {theme === 'light' ? (
                  <Moon size={16} aria-hidden="true" />
                ) : (
                  <Sun size={16} aria-hidden="true" />
                )}
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-label="Tùy chọn sao lưu tiến độ"
                  aria-expanded={menuOpen}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                >
                  <MoreVertical size={16} aria-hidden="true" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-[var(--shadow-popover)]">
                    <button
                      type="button"
                      onClick={handleDownloadBackup}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <Download size={15} aria-hidden="true" />
                      Xuất sao lưu JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <Upload size={15} aria-hidden="true" />
                      Nhập sao lưu JSON
                    </button>
                    <div className="my-1 border-t border-[var(--border-subtle)]" />
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-[var(--accent-danger)] hover:bg-[var(--accent-danger-bg)]"
                    >
                      <RotateCcw size={15} aria-hidden="true" />
                      Đặt lại tiến độ học
                    </button>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            </div>
          </div>
          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className="border-t border-[var(--accent-vocab-border)] bg-[var(--accent-vocab-bg)] px-4 py-2 text-center text-xs font-medium text-[var(--accent-vocab)]"
            >
              {feedback}
            </div>
          )}
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:py-8"
        >
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm lg:hidden"
      >
        <div className="grid grid-cols-6">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] font-medium transition-colors ${
                  active ? 'text-[var(--accent-vocab)]' : 'text-[var(--ink-muted)]'
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="max-w-full truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
