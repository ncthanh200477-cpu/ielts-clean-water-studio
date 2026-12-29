import { useMemo } from 'react';
import { cleanWaterTopic } from '../../data/topics/cleanWater';
import type { VocabItem } from '../../types/study';

interface RichTextWithVocabProps {
  text: string;
  vocabIds: string[];
  onSelectVocab: (item: VocabItem) => void;
}

interface PatternEntry {
  phrase: string;
  item: VocabItem;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function RichTextWithVocab({ text, vocabIds, onSelectVocab }: RichTextWithVocabProps) {
  const { parts, lookup } = useMemo(() => {
    const entries: PatternEntry[] = [];
    for (const id of vocabIds) {
      const item = cleanWaterTopic.vocabItems.find((v) => v.id === id);
      if (!item) continue;
      const candidates = [
        item.highlightText,
        ...(item.aliases ?? []),
        ...item.term.split('/').map((t) => t.replace(/\[sb\]/gi, '').trim()),
      ].filter((s) => s.length >= 4);
      for (const phrase of candidates) {
        entries.push({ phrase, item });
      }
    }

    // Sort longest first to avoid partial matches
    entries.sort((a, b) => b.phrase.length - a.phrase.length);
    const map = new Map<string, VocabItem>();
    for (const entry of entries) {
      map.set(entry.phrase.toLowerCase(), entry.item);
    }

    if (entries.length === 0) {
      return { parts: [text], lookup: map };
    }

    const pattern = new RegExp(`(${entries.map((e) => escapeRegex(e.phrase)).join('|')})`, 'gi');
    return { parts: text.split(pattern), lookup: map };
  }, [text, vocabIds]);

  return (
    <>
      {parts.map((part, idx) => {
        const matched = lookup.get(part.toLowerCase());
        if (!matched) {
          return <span key={idx}>{part}</span>;
        }
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectVocab(matched)}
            className="inline cursor-pointer rounded-sm font-semibold text-[var(--accent-vocab)] underline decoration-[var(--accent-vocab-border)] decoration-2 underline-offset-2 transition-colors hover:bg-[var(--accent-vocab-bg)]"
            title={`Bấm để xem nghĩa: ${matched.meaningVi}`}
          >
            {part}
          </button>
        );
      })}
    </>
  );
}
