import { useCallback, useEffect, useState } from 'react';
import type { TopicId } from '../types/space';
import type {
  CustomSentence,
  PromptDraft,
  SpeechAccent,
  SpeechRate,
  StudyProgressState,
  ThemeMode,
  VocabStatus,
} from '../types/study';

export const STORAGE_KEY = 'ielts-clean-water-studio-v1';

export const DEFAULT_PROGRESS: StudyProgressState = {
  version: 1,
  vocabStatus: {},
  shortlistedIds: [
    'safe-drinking-water',
    'limited-access-clean-water',
    'basic-human-right',
    'developing-countries',
    'adequate-water-supply',
    'industrial-waste',
    'untreated-sewage',
    'contaminate-pollute-water-sources',
    'outdated-poor-infrastructure',
    'take-water-for-granted',
    'waterborne-diseases',
    'pose-threat-public-health',
    'reduce-crop-yields',
    'hold-back-economic-development',
    'lower-quality-of-life',
    'water-treatment-plants',
    'upgrade-water-supply-systems',
    'enforce-strict-laws',
    'impose-heavy-fines-on',
    'save-conserve-water',
    'collect-rainwater',
  ],
  customSentences: [],
  selectedPeelCauseIds: ['cause-1', 'cause-2'],
  completedChecklistIds: [],
  draftsByPromptId: {},
  warmupDrafts: {},
  quizStats: {
    originalBestScore: 0,
    originalTotal: 8,
    originalAttempts: 0,
    drillTotalCorrect: 0,
    drillTotalAnswered: 0,
  },
  theme: 'light',
  speechAccent: 'en-GB',
  speechRate: 1,
  activeTopic: 'access-to-clean-water',
  spaceVocabStatus: {},
  spaceShortlistedIds: [],
  spaceCompletedDays: [],
  spaceCompletedChecklistIds: [],
  spaceCustomSentences: [],
  spaceDraftsByPromptId: {},
  spaceClozeBestScore: 0,
};

function loadInitialState(): StudyProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      vocabStatus: parsed.vocabStatus ?? DEFAULT_PROGRESS.vocabStatus,
      shortlistedIds: Array.isArray(parsed.shortlistedIds)
        ? parsed.shortlistedIds
        : DEFAULT_PROGRESS.shortlistedIds,
      customSentences: Array.isArray(parsed.customSentences)
        ? parsed.customSentences
        : DEFAULT_PROGRESS.customSentences,
      selectedPeelCauseIds: Array.isArray(parsed.selectedPeelCauseIds)
        ? parsed.selectedPeelCauseIds
        : DEFAULT_PROGRESS.selectedPeelCauseIds,
      completedChecklistIds: Array.isArray(parsed.completedChecklistIds)
        ? parsed.completedChecklistIds
        : DEFAULT_PROGRESS.completedChecklistIds,
      draftsByPromptId: parsed.draftsByPromptId ?? DEFAULT_PROGRESS.draftsByPromptId,
      warmupDrafts: parsed.warmupDrafts ?? DEFAULT_PROGRESS.warmupDrafts,
      quizStats: {
        ...DEFAULT_PROGRESS.quizStats,
        ...(parsed.quizStats ?? {}),
      },
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      speechAccent: parsed.speechAccent === 'en-US' ? 'en-US' : 'en-GB',
      speechRate: parsed.speechRate === 0.85 ? 0.85 : 1,
      activeTopic:
        parsed.activeTopic === 'intelligent-life-forms'
          ? 'intelligent-life-forms'
          : 'access-to-clean-water',
      spaceVocabStatus:
        parsed.spaceVocabStatus && typeof parsed.spaceVocabStatus === 'object'
          ? parsed.spaceVocabStatus
          : {},
      spaceShortlistedIds: Array.isArray(parsed.spaceShortlistedIds)
        ? parsed.spaceShortlistedIds
        : [],
      spaceCompletedDays: Array.isArray(parsed.spaceCompletedDays) ? parsed.spaceCompletedDays : [],
      spaceCompletedChecklistIds: Array.isArray(parsed.spaceCompletedChecklistIds)
        ? parsed.spaceCompletedChecklistIds
        : [],
      spaceCustomSentences: Array.isArray(parsed.spaceCustomSentences)
        ? parsed.spaceCustomSentences
        : [],
      spaceDraftsByPromptId:
        parsed.spaceDraftsByPromptId && typeof parsed.spaceDraftsByPromptId === 'object'
          ? parsed.spaceDraftsByPromptId
          : {},
      spaceClozeBestScore:
        typeof parsed.spaceClozeBestScore === 'number' &&
        Number.isFinite(parsed.spaceClozeBestScore)
          ? parsed.spaceClozeBestScore
          : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function createEmptyDraft(): PromptDraft {
  return {
    topicTypeAndKeywords: '',
    body1Notes: '',
    body2Notes: '',
    selectedPhrases: [],
    essayText: '',
    updatedAt: new Date().toISOString(),
  };
}

export function useStudyProgress() {
  const [state, setState] = useState<StudyProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / privacy mode write errors gracefully
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  const setVocabStatus = useCallback((vocabId: string, status: VocabStatus) => {
    setState((prev) => ({
      ...prev,
      vocabStatus: {
        ...prev.vocabStatus,
        [vocabId]: status,
      },
    }));
  }, []);

  const cycleVocabStatus = useCallback((vocabId: string) => {
    setState((prev) => {
      const current = prev.vocabStatus[vocabId] ?? 'new';
      const next: VocabStatus =
        current === 'new' ? 'learning' : current === 'learning' ? 'mastered' : 'new';
      return {
        ...prev,
        vocabStatus: {
          ...prev.vocabStatus,
          [vocabId]: next,
        },
      };
    });
  }, []);

  const toggleShortlist = useCallback((vocabId: string) => {
    setState((prev) => {
      const exists = prev.shortlistedIds.includes(vocabId);
      return {
        ...prev,
        shortlistedIds: exists
          ? prev.shortlistedIds.filter((id) => id !== vocabId)
          : [...prev.shortlistedIds, vocabId],
      };
    });
  }, []);

  const addCustomSentence = useCallback((entry: Omit<CustomSentence, 'id' | 'createdAt'>) => {
    const newEntry: CustomSentence = {
      ...entry,
      id: `cs-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      customSentences: [newEntry, ...prev.customSentences],
    }));
  }, []);

  const removeCustomSentence = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customSentences: prev.customSentences.filter((s) => s.id !== id),
    }));
  }, []);

  const togglePeelCause = useCallback((causeId: string) => {
    setState((prev) => {
      const exists = prev.selectedPeelCauseIds.includes(causeId);
      if (exists) {
        return {
          ...prev,
          selectedPeelCauseIds: prev.selectedPeelCauseIds.filter((id) => id !== causeId),
        };
      }
      const next = [...prev.selectedPeelCauseIds, causeId];
      return {
        ...prev,
        selectedPeelCauseIds: next.length > 2 ? next.slice(next.length - 2) : next,
      };
    });
  }, []);

  const toggleChecklist = useCallback((checkId: string) => {
    setState((prev) => {
      const exists = prev.completedChecklistIds.includes(checkId);
      return {
        ...prev,
        completedChecklistIds: exists
          ? prev.completedChecklistIds.filter((id) => id !== checkId)
          : [...prev.completedChecklistIds, checkId],
      };
    });
  }, []);

  const updateDraft = useCallback((promptId: string, patch: Partial<PromptDraft>) => {
    setState((prev) => {
      const existing = prev.draftsByPromptId[promptId] ?? createEmptyDraft();
      return {
        ...prev,
        draftsByPromptId: {
          ...prev.draftsByPromptId,
          [promptId]: {
            ...existing,
            ...patch,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const updateWarmupDraft = useCallback((warmupId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      warmupDrafts: {
        ...prev.warmupDrafts,
        [warmupId]: text,
      },
    }));
  }, []);

  const recordOriginalQuizAttempt = useCallback((correct: number, total: number) => {
    setState((prev) => ({
      ...prev,
      quizStats: {
        ...prev.quizStats,
        originalBestScore: Math.max(prev.quizStats.originalBestScore, correct),
        originalTotal: total,
        originalAttempts: prev.quizStats.originalAttempts + 1,
      },
    }));
  }, []);

  const recordDrillResult = useCallback((correct: number, answered: number) => {
    setState((prev) => ({
      ...prev,
      quizStats: {
        ...prev.quizStats,
        drillTotalCorrect: prev.quizStats.drillTotalCorrect + correct,
        drillTotalAnswered: prev.quizStats.drillTotalAnswered + answered,
      },
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  }, []);

  const setSpeechAccent = useCallback((speechAccent: SpeechAccent) => {
    setState((prev) => ({ ...prev, speechAccent }));
  }, []);

  const setSpeechRate = useCallback((speechRate: SpeechRate) => {
    setState((prev) => ({ ...prev, speechRate }));
  }, []);

  const setActiveTopic = useCallback((activeTopic: TopicId) => {
    setState((prev) => ({ ...prev, activeTopic }));
  }, []);

  const setSpaceVocabStatus = useCallback((vocabId: string, status: VocabStatus) => {
    setState((prev) => ({
      ...prev,
      spaceVocabStatus: {
        ...prev.spaceVocabStatus,
        [vocabId]: status,
      },
    }));
  }, []);

  const cycleSpaceVocabStatus = useCallback((vocabId: string) => {
    setState((prev) => {
      const current = prev.spaceVocabStatus[vocabId] ?? 'new';
      const next: VocabStatus =
        current === 'new' ? 'learning' : current === 'learning' ? 'mastered' : 'new';
      return {
        ...prev,
        spaceVocabStatus: {
          ...prev.spaceVocabStatus,
          [vocabId]: next,
        },
      };
    });
  }, []);

  const toggleSpaceShortlist = useCallback((vocabId: string) => {
    setState((prev) => {
      const exists = prev.spaceShortlistedIds.includes(vocabId);
      return {
        ...prev,
        spaceShortlistedIds: exists
          ? prev.spaceShortlistedIds.filter((id) => id !== vocabId)
          : [...prev.spaceShortlistedIds, vocabId],
      };
    });
  }, []);

  const toggleSpaceDay = useCallback((day: number) => {
    setState((prev) => {
      const exists = prev.spaceCompletedDays.includes(day);
      return {
        ...prev,
        spaceCompletedDays: exists
          ? prev.spaceCompletedDays.filter((d) => d !== day)
          : [...prev.spaceCompletedDays, day],
      };
    });
  }, []);

  const toggleSpaceChecklist = useCallback((checkId: string) => {
    setState((prev) => {
      const exists = prev.spaceCompletedChecklistIds.includes(checkId);
      return {
        ...prev,
        spaceCompletedChecklistIds: exists
          ? prev.spaceCompletedChecklistIds.filter((id) => id !== checkId)
          : [...prev.spaceCompletedChecklistIds, checkId],
      };
    });
  }, []);

  const addSpaceCustomSentence = useCallback((entry: Omit<CustomSentence, 'id' | 'createdAt'>) => {
    const newEntry: CustomSentence = {
      ...entry,
      id: `scs-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      spaceCustomSentences: [newEntry, ...prev.spaceCustomSentences],
    }));
  }, []);

  const removeSpaceCustomSentence = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      spaceCustomSentences: prev.spaceCustomSentences.filter((s) => s.id !== id),
    }));
  }, []);

  const updateSpaceDraft = useCallback((promptId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      spaceDraftsByPromptId: {
        ...prev.spaceDraftsByPromptId,
        [promptId]: text,
      },
    }));
  }, []);

  const recordSpaceClozeScore = useCallback((score: number) => {
    setState((prev) => ({
      ...prev,
      spaceClozeBestScore: Math.max(prev.spaceClozeBestScore, score),
    }));
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<StudyProgressState>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Tệp JSON không hợp lệ.' };
      }
      setState({
        ...DEFAULT_PROGRESS,
        ...parsed,
        vocabStatus:
          parsed.vocabStatus && typeof parsed.vocabStatus === 'object' ? parsed.vocabStatus : {},
        shortlistedIds: Array.isArray(parsed.shortlistedIds)
          ? parsed.shortlistedIds
          : DEFAULT_PROGRESS.shortlistedIds,
        customSentences: Array.isArray(parsed.customSentences) ? parsed.customSentences : [],
        selectedPeelCauseIds: Array.isArray(parsed.selectedPeelCauseIds)
          ? parsed.selectedPeelCauseIds.slice(0, 2)
          : DEFAULT_PROGRESS.selectedPeelCauseIds,
        completedChecklistIds: Array.isArray(parsed.completedChecklistIds)
          ? parsed.completedChecklistIds
          : [],
        draftsByPromptId:
          parsed.draftsByPromptId && typeof parsed.draftsByPromptId === 'object'
            ? parsed.draftsByPromptId
            : {},
        warmupDrafts:
          parsed.warmupDrafts && typeof parsed.warmupDrafts === 'object' ? parsed.warmupDrafts : {},
        quizStats: {
          ...DEFAULT_PROGRESS.quizStats,
          ...(parsed.quizStats ?? {}),
        },
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        speechAccent: parsed.speechAccent === 'en-US' ? 'en-US' : 'en-GB',
        speechRate: parsed.speechRate === 0.85 ? 0.85 : 1,
        activeTopic:
          parsed.activeTopic === 'intelligent-life-forms'
            ? 'intelligent-life-forms'
            : 'access-to-clean-water',
        spaceVocabStatus:
          parsed.spaceVocabStatus && typeof parsed.spaceVocabStatus === 'object'
            ? parsed.spaceVocabStatus
            : {},
        spaceShortlistedIds: Array.isArray(parsed.spaceShortlistedIds)
          ? parsed.spaceShortlistedIds
          : [],
        spaceCompletedDays: Array.isArray(parsed.spaceCompletedDays)
          ? parsed.spaceCompletedDays
          : [],
        spaceCompletedChecklistIds: Array.isArray(parsed.spaceCompletedChecklistIds)
          ? parsed.spaceCompletedChecklistIds
          : [],
        spaceCustomSentences: Array.isArray(parsed.spaceCustomSentences)
          ? parsed.spaceCustomSentences
          : [],
        spaceDraftsByPromptId:
          parsed.spaceDraftsByPromptId && typeof parsed.spaceDraftsByPromptId === 'object'
            ? parsed.spaceDraftsByPromptId
            : {},
        spaceClozeBestScore:
          typeof parsed.spaceClozeBestScore === 'number' &&
          Number.isFinite(parsed.spaceClozeBestScore)
            ? parsed.spaceClozeBestScore
            : 0,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Không thể đọc tệp sao lưu. Vui lòng kiểm tra định dạng JSON.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState({
      ...DEFAULT_PROGRESS,
      shortlistedIds: [],
      selectedPeelCauseIds: [],
      theme: state.theme,
      speechAccent: state.speechAccent,
      speechRate: state.speechRate,
    });
  }, [state.theme, state.speechAccent, state.speechRate]);

  return {
    state,
    setVocabStatus,
    cycleVocabStatus,
    toggleShortlist,
    addCustomSentence,
    removeCustomSentence,
    togglePeelCause,
    toggleChecklist,
    updateDraft,
    updateWarmupDraft,
    recordOriginalQuizAttempt,
    recordDrillResult,
    setTheme,
    toggleTheme,
    setSpeechAccent,
    setSpeechRate,
    setActiveTopic,
    setSpaceVocabStatus,
    cycleSpaceVocabStatus,
    toggleSpaceShortlist,
    toggleSpaceDay,
    toggleSpaceChecklist,
    addSpaceCustomSentence,
    removeSpaceCustomSentence,
    updateSpaceDraft,
    recordSpaceClozeScore,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
