import { Volume2, Square } from 'lucide-react';

interface AudioButtonProps {
  text: string;
  label?: string;
  speakingText: string | null;
  isSupported: boolean;
  onSpeak: (text: string) => void;
  size?: 'sm' | 'md';
  className?: string;
}

export function AudioButton({
  text,
  label,
  speakingText,
  isSupported,
  onSpeak,
  size = 'sm',
  className = '',
}: AudioButtonProps) {
  if (!isSupported) return null;

  const isSpeaking = speakingText === text;
  const dimensionClass = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const iconSize = size === 'sm' ? 15 : 17;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSpeak(text);
      }}
      title={isSpeaking ? 'Dừng đọc' : (label ?? `Nghe phát âm: ${text}`)}
      aria-label={isSpeaking ? 'Dừng đọc' : (label ?? `Nghe phát âm ${text}`)}
      aria-pressed={isSpeaking}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${dimensionClass} ${
        isSpeaking
          ? 'border-[var(--accent-vocab)] bg-[var(--accent-vocab-bg)] text-[var(--accent-vocab)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-vocab-border)] hover:bg-[var(--accent-vocab-bg)] hover:text-[var(--accent-vocab)]'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square size={iconSize - 2} fill="currentColor" aria-hidden="true" />
      ) : (
        <Volume2 size={iconSize} aria-hidden="true" />
      )}
    </button>
  );
}
