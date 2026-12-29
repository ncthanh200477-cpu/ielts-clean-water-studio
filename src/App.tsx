import { useCallback, useEffect, useState } from 'react';
import { cleanWaterTopic } from './data/topics/cleanWater';
import { useSpeech } from './hooks/useSpeech';
import { useStudyProgress } from './hooks/useStudyProgress';
import type { EssayTypeId, ModuleId, VocabItem } from './types/study';
import { AppShell } from './components/layout/AppShell';
import { VocabPopover } from './components/common/VocabPopover';
import { QuickSearchModal } from './components/common/QuickSearchModal';
import { DashboardView } from './components/dashboard/DashboardView';
import { VocabStudioView, type VocabSubTab } from './components/vocab/VocabStudioView';
import { StructuresView } from './components/structures/StructuresView';
import { IdeasPeelView, type IdeasSubTab } from './components/ideas/IdeasPeelView';
import {
  EssayAndExamStudioView,
  type EssaySubTab,
} from './components/essay/EssayAndExamStudioView';
import {
  PracticeAndPromptsView,
  type PracticeSubTab,
} from './components/practice/PracticeAndPromptsView';

export function App() {
  const progress = useStudyProgress();
  const speech = useSpeech(progress.state.speechAccent, progress.state.speechRate);

  const [activeTab, setActiveTab] = useState<ModuleId>('dashboard');
  const [vocabSubTab, setVocabSubTab] = useState<VocabSubTab>('table');
  const [ideasSubTab, setIdeasSubTab] = useState<IdeasSubTab>('causes');
  const [essaySubTab, setEssaySubTab] = useState<EssaySubTab>('model');
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>('quiz');
  const [examPromptId, setExamPromptId] = useState<string>('prompt-2');
  const [promptTypeFilter, setPromptTypeFilter] = useState<'all' | EssayTypeId>('all');

  const [selectedVocab, setSelectedVocab] = useState<VocabItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const masteredCount = cleanWaterTopic.vocabItems.filter(
    (v) => progress.state.vocabStatus[v.id] === 'mastered'
  ).length;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === '/' && !inInput) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavigate = useCallback(
    (tab: ModuleId, subTab?: string, essayTypeFilter?: EssayTypeId) => {
      setActiveTab(tab);
      if (tab === 'vocab' && subTab) {
        setVocabSubTab(subTab as VocabSubTab);
      }
      if (tab === 'ideas' && subTab) {
        setIdeasSubTab(subTab as IdeasSubTab);
      }
      if (tab === 'essay' && subTab) {
        setEssaySubTab(subTab as EssaySubTab);
      }
      if (tab === 'practice') {
        if (subTab) setPracticeSubTab(subTab as PracticeSubTab);
        setPromptTypeFilter(essayTypeFilter ?? 'all');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleOpenPromptInExam = useCallback((promptId: string) => {
    setExamPromptId(promptId);
    setEssaySubTab('exam');
    setActiveTab('essay');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }}
      masteredCount={masteredCount}
      totalVocab={cleanWaterTopic.vocabItems.length}
      theme={progress.state.theme}
      onToggleTheme={progress.toggleTheme}
      speechAccent={progress.state.speechAccent}
      onChangeAccent={progress.setSpeechAccent}
      speechRate={progress.state.speechRate}
      onChangeRate={progress.setSpeechRate}
      onOpenSearch={() => setSearchOpen(true)}
      onExportJson={progress.exportProgressJson}
      onImportJson={progress.importProgressJson}
      onResetProgress={progress.resetProgress}
    >
      {activeTab === 'dashboard' && (
        <DashboardView state={progress.state} onNavigate={handleNavigate} />
      )}

      {activeTab === 'vocab' && (
        <VocabStudioView
          initialSubTab={vocabSubTab}
          vocabStatus={progress.state.vocabStatus}
          shortlistedIds={progress.state.shortlistedIds}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onCycleStatus={progress.cycleVocabStatus}
          onSetStatus={progress.setVocabStatus}
          onToggleShortlist={progress.toggleShortlist}
        />
      )}

      {activeTab === 'structures' && (
        <StructuresView
          customSentences={progress.state.customSentences}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onSaveSentence={progress.addCustomSentence}
          onRemoveSentence={progress.removeCustomSentence}
        />
      )}

      {activeTab === 'ideas' && (
        <IdeasPeelView
          initialSubTab={ideasSubTab}
          selectedPeelCauseIds={progress.state.selectedPeelCauseIds}
          onTogglePeelCause={progress.togglePeelCause}
          onSelectVocab={setSelectedVocab}
        />
      )}

      {activeTab === 'essay' && (
        <EssayAndExamStudioView
          initialSubTab={essaySubTab}
          initialPromptId={examPromptId}
          shortlistedIds={progress.state.shortlistedIds}
          completedChecklistIds={progress.state.completedChecklistIds}
          draftsByPromptId={progress.state.draftsByPromptId}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onSelectVocab={setSelectedVocab}
          onToggleChecklist={progress.toggleChecklist}
          onUpdateDraft={progress.updateDraft}
        />
      )}

      {activeTab === 'practice' && (
        <PracticeAndPromptsView
          initialSubTab={practiceSubTab}
          initialEssayTypeFilter={promptTypeFilter}
          shortlistedIds={progress.state.shortlistedIds}
          quizStats={progress.state.quizStats}
          warmupDrafts={progress.state.warmupDrafts}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onSelectVocab={setSelectedVocab}
          onOpenPromptInExam={handleOpenPromptInExam}
          onRecordOriginalQuiz={progress.recordOriginalQuizAttempt}
          onRecordDrillResult={progress.recordDrillResult}
          onUpdateWarmupDraft={progress.updateWarmupDraft}
        />
      )}

      <VocabPopover
        item={selectedVocab}
        status={selectedVocab ? (progress.state.vocabStatus[selectedVocab.id] ?? 'new') : 'new'}
        isShortlisted={
          selectedVocab ? progress.state.shortlistedIds.includes(selectedVocab.id) : false
        }
        speakingText={speech.speakingText}
        isSpeechSupported={speech.isSupported}
        onSpeak={speech.speak}
        onToggleShortlist={progress.toggleShortlist}
        onSetStatus={progress.setVocabStatus}
        onClose={() => setSelectedVocab(null)}
      />

      <QuickSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenVocab={setSelectedVocab}
        onNavigate={handleNavigate}
        onOpenPromptInExam={handleOpenPromptInExam}
      />
    </AppShell>
  );
}

export default App;
