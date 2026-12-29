import { useCallback, useEffect, useState } from 'react';
import type { SpeechAccent, SpeechRate } from '../types/study';

export function useSpeech(accent: SpeechAccent, rate: SpeechRate) {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setSpeakingText(null);
  }, [isSupported]);

  const speak = useCallback(
    (text: string) => {
      if (!isSupported) return;
      const cleaned = text.replace(/\[sb\]/gi, 'somebody').trim();
      if (!cleaned) return;

      if (speakingText === text) {
        stop();
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = accent;
      utterance.rate = rate;

      const voices = window.speechSynthesis.getVoices();
      const exactVoice =
        voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(accent.slice(0, 2).toLowerCase()));
      if (exactVoice) {
        utterance.voice = exactVoice;
      }

      utterance.onend = () => setSpeakingText(null);
      utterance.onerror = () => setSpeakingText(null);

      setSpeakingText(text);
      window.speechSynthesis.speak(utterance);
    },
    [accent, isSupported, rate, speakingText, stop]
  );

  return {
    speak,
    stop,
    speakingText,
    isSupported,
  };
}
