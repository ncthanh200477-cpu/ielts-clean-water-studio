import { useCallback, useEffect, useState } from 'react';
import { cleanWaterTopic } from './data/topics/cleanWater';
import { intelligentLifeTopic } from './data/topics/intelligentLife';
import { useSpeech } from './hooks/useSpeech';
import { useStudyProgress } from './hooks/useStudyProgress';
import type { SpaceModuleId, TopicId } from './types/space';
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
import { SpaceDashboardView } from './components/space/SpaceDashboardView';
import { SpaceVocabView, type SpaceVocabSubTab } from './components/space/SpaceVocabView';
import { SpaceGrammarView, type SpaceGrammarSubTab } from './components/space/SpaceGrammarView';
import {
  SpaceTransformView,
  type SpaceTransformSubTab,
} from './components/space/SpaceTransformView';
import { SpaceEssaysView, type SpaceEssaysSubTab } from './components/space/SpaceEssaysView';
import { SpacePracticeView, type SpacePracticeSubTab } from './components/space/SpacePracticeView';

export function App() {
  const progress = useStudyProgress();
  const speech = useSpeech(progress.state.speechAccent, progress.state.speechRate);

  const activeTopic = progress.state.activeTopic;
  const isSpace = activeTopic === 'intelligent-life-forms';

  // Topic 1: Access to Clean Water state
  const [cleanWaterTab, setCleanWaterTab] = useState<ModuleId>('dashboard');
  const [vocabSubTab, setVocabSubTab] = useState<VocabSubTab>('table');
  const [ideasSubTab, setIdeasSubTab] = useState<IdeasSubTab>('causes');
  const [essaySubTab, setEssaySubTab] = useState<EssaySubTab>('model');
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>('quiz');
  const [examPromptId, setExamPromptId] = useState<string>('prompt-2');
  const [promptTypeFilter, setPromptTypeFilter] = useState<'all' | EssayTypeId>('all');

  // Topic 2: Intelligent Life Forms on Other Planets state
  const [spaceTab, setSpaceTab] = useState<SpaceModuleId>('space-dashboard');
  const [spaceVocabSubTab, setSpaceVocabSubTab] = useState<SpaceVocabSubTab>('table');
  const [spaceGrammarSubTab, setSpaceGrammarSubTab] = useState<SpaceGrammarSubTab>('errors');
  const [spaceTransformSubTab, setSpaceTransformSubTab] =
    useState<SpaceTransformSubTab>('evolution');
  const [spaceEssaysSubTab, setSpaceEssaysSubTab] = useState<SpaceEssaysSubTab>('essays');
  const [spacePracticeSubTab, setSpacePracticeSubTab] = useState<SpacePracticeSubTab>('ex1');
  const [spaceExamPromptId, setSpaceExamPromptId] = useState<'space-main' | 'space-bonus'>(
    'space-main'
  );

  const [selectedVocab, setSelectedVocab] = useState<VocabItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const cleanWaterMasteredCount = cleanWaterTopic.vocabItems.filter(
    (v) => progress.state.vocabStatus[v.id] === 'mastered'
  ).length;

  const spaceMasteredCount = intelligentLifeTopic.vocabItems.filter(
    (v) => progress.state.spaceVocabStatus[v.id] === 'mastered'
  ).length;

  useEffect(() => {
    document.title = isSpace
      ? 'Intelligent Life Forms — IELTS Writing Task 2 (5.0 → 6.5)'
      : 'Access to Clean Water — IELTS Writing Task 2 Band 6.5 Studio';
  }, [isSpace]);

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

  const handleSelectTopic = useCallback(
    (topic: TopicId) => {
      progress.setActiveTopic(topic);
      setSelectedVocab(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [progress]
  );

  const handleSelectModule = useCallback(
    (moduleId: ModuleId | SpaceModuleId) => {
      if (isSpace) {
        setSpaceTab(moduleId as SpaceModuleId);
      } else {
        setCleanWaterTab(moduleId as ModuleId);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [isSpace]
  );

  const handleNavigateCleanWater = useCallback(
    (tab: ModuleId, subTab?: string, essayTypeFilter?: EssayTypeId) => {
      progress.setActiveTopic('access-to-clean-water');
      setCleanWaterTab(tab);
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
    [progress]
  );

  const handleOpenCleanWaterPromptInExam = useCallback(
    (promptId: string) => {
      progress.setActiveTopic('access-to-clean-water');
      setExamPromptId(promptId);
      setEssaySubTab('exam');
      setCleanWaterTab('essay');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [progress]
  );

  const handleOpenCleanWaterVocab = useCallback(
    (item: VocabItem) => {
      progress.setActiveTopic('access-to-clean-water');
      setSelectedVocab(item);
    },
    [progress]
  );

  const handleNavigateSpace = useCallback(
    (tab: SpaceModuleId, subTab?: string) => {
      progress.setActiveTopic('intelligent-life-forms');
      setSelectedVocab(null);
      setSpaceTab(tab);
      if (tab === 'space-vocab' && subTab) {
        setSpaceVocabSubTab(subTab as SpaceVocabSubTab);
      }
      if (tab === 'space-grammar' && subTab) {
        setSpaceGrammarSubTab(subTab as SpaceGrammarSubTab);
      }
      if (tab === 'space-transform' && subTab) {
        setSpaceTransformSubTab(subTab as SpaceTransformSubTab);
      }
      if (tab === 'space-essays' && subTab) {
        setSpaceEssaysSubTab(subTab as SpaceEssaysSubTab);
      }
      if (tab === 'space-practice' && subTab) {
        setSpacePracticeSubTab(subTab as SpacePracticeSubTab);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [progress]
  );

  const handleOpenSpacePromptInExam = useCallback(
    (promptId: 'space-main' | 'space-bonus') => {
      progress.setActiveTopic('intelligent-life-forms');
      setSelectedVocab(null);
      setSpaceExamPromptId(promptId);
      setSpaceEssaysSubTab('exam');
      setSpaceTab('space-essays');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [progress]
  );

  const handleSendSpaceDraftToExam = useCallback(
    (text: string) => {
      progress.updateSpaceDraft('space-main', text);
      setSpaceExamPromptId('space-main');
      setSpaceEssaysSubTab('exam');
      setSpaceTab('space-essays');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [progress]
  );

  return (
    <AppShell
      activeTopic={activeTopic}
      onSelectTopic={handleSelectTopic}
      activeModule={isSpace ? spaceTab : cleanWaterTab}
      onSelectModule={handleSelectModule}
      masteredCount={isSpace ? spaceMasteredCount : cleanWaterMasteredCount}
      totalVocab={
        isSpace ? intelligentLifeTopic.vocabItems.length : cleanWaterTopic.vocabItems.length
      }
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
      {/* Topic 1: Access to Clean Water */}
      {!isSpace && cleanWaterTab === 'dashboard' && (
        <DashboardView state={progress.state} onNavigate={handleNavigateCleanWater} />
      )}

      {!isSpace && cleanWaterTab === 'vocab' && (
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

      {!isSpace && cleanWaterTab === 'structures' && (
        <StructuresView
          customSentences={progress.state.customSentences}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onSaveSentence={progress.addCustomSentence}
          onRemoveSentence={progress.removeCustomSentence}
        />
      )}

      {!isSpace && cleanWaterTab === 'ideas' && (
        <IdeasPeelView
          initialSubTab={ideasSubTab}
          selectedPeelCauseIds={progress.state.selectedPeelCauseIds}
          onTogglePeelCause={progress.togglePeelCause}
          onSelectVocab={setSelectedVocab}
        />
      )}

      {!isSpace && cleanWaterTab === 'essay' && (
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

      {!isSpace && cleanWaterTab === 'practice' && (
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
          onOpenPromptInExam={handleOpenCleanWaterPromptInExam}
          onRecordOriginalQuiz={progress.recordOriginalQuizAttempt}
          onRecordDrillResult={progress.recordDrillResult}
          onUpdateWarmupDraft={progress.updateWarmupDraft}
        />
      )}

      {/* Topic 2: Intelligent Life Forms on Other Planets */}
      {isSpace && spaceTab === 'space-dashboard' && (
        <SpaceDashboardView
          completedDays={progress.state.spaceCompletedDays}
          vocabStatus={progress.state.spaceVocabStatus}
          customSentenceCount={progress.state.spaceCustomSentences.length}
          clozeBestScore={progress.state.spaceClozeBestScore}
          onToggleDay={progress.toggleSpaceDay}
          onNavigate={handleNavigateSpace}
        />
      )}

      {isSpace && spaceTab === 'space-vocab' && (
        <SpaceVocabView
          initialSubTab={spaceVocabSubTab}
          vocabStatus={progress.state.spaceVocabStatus}
          shortlistedIds={progress.state.spaceShortlistedIds}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onCycleStatus={progress.cycleSpaceVocabStatus}
          onSetStatus={progress.setSpaceVocabStatus}
          onToggleShortlist={progress.toggleSpaceShortlist}
        />
      )}

      {isSpace && spaceTab === 'space-grammar' && (
        <SpaceGrammarView
          initialSubTab={spaceGrammarSubTab}
          customSentences={progress.state.spaceCustomSentences}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onSaveSentence={progress.addSpaceCustomSentence}
          onRemoveSentence={progress.removeSpaceCustomSentence}
        />
      )}

      {isSpace && spaceTab === 'space-transform' && (
        <SpaceTransformView
          initialSubTab={spaceTransformSubTab}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onSendDraftToExam={handleSendSpaceDraftToExam}
        />
      )}

      {isSpace && spaceTab === 'space-essays' && (
        <SpaceEssaysView
          initialSubTab={spaceEssaysSubTab}
          initialPromptId={spaceExamPromptId}
          completedChecklistIds={progress.state.spaceCompletedChecklistIds}
          draftsByPromptId={progress.state.spaceDraftsByPromptId}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onToggleChecklist={progress.toggleSpaceChecklist}
          onUpdateDraft={progress.updateSpaceDraft}
        />
      )}

      {isSpace && spaceTab === 'space-practice' && (
        <SpacePracticeView
          initialSubTab={spacePracticeSubTab}
          clozeBestScore={progress.state.spaceClozeBestScore}
          speakingText={speech.speakingText}
          isSpeechSupported={speech.isSupported}
          onSpeak={speech.speak}
          onRecordClozeScore={progress.recordSpaceClozeScore}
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
        onOpenCleanWaterVocab={handleOpenCleanWaterVocab}
        onNavigateCleanWater={handleNavigateCleanWater}
        onOpenCleanWaterPromptInExam={handleOpenCleanWaterPromptInExam}
        onNavigateSpace={handleNavigateSpace}
        onOpenSpacePromptInExam={handleOpenSpacePromptInExam}
      />
    </AppShell>
  );
}

export default App;
