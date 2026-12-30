import type { TopicId } from './space';

export type ModuleId = 'dashboard' | 'vocab' | 'structures' | 'ideas' | 'essay' | 'practice';

export type VocabGroupId = 'A' | 'B' | 'C' | 'D';

export type VocabStatus = 'new' | 'learning' | 'mastered';

export type SpeechAccent = 'en-GB' | 'en-US';

export type SpeechRate = 0.85 | 1;

export type ThemeMode = 'light' | 'dark';

export type EssayTypeId =
  'agree-disagree' | 'causes-solutions' | 'discuss-both' | 'problems-solutions' | 'two-part';

export interface StudySpecItem {
  label: string;
  value: string;
}

export interface VocabGroupMeta {
  id: VocabGroupId;
  shortLabel: string;
  title: string;
  subtitle: string;
  count: number;
}

export interface VocabItem {
  id: string;
  group: VocabGroupId;
  term: string;
  meaningVi: string;
  exampleEn: string;
  highlightText: string;
  aliases?: string[];
}

export interface ParaphraseRow {
  id: string;
  basePhrase: string;
  alternatives: string[];
  demoTemplate: string;
}

export interface GrammarTrapQuiz {
  sentence: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface GrammarTrap {
  id: string;
  title: string;
  rule: string;
  correctExample: string;
  wrongExample: string;
  miniQuiz: GrammarTrapQuiz;
}

export interface QuickExerciseBlank {
  accepted: string[];
  displayAnswer: string;
}

export interface QuickExerciseItem {
  id: string;
  number: number;
  segments: string[];
  blanks: QuickExerciseBlank[];
  hintVi: string;
  explanationVi: string;
}

export type StructureCategory =
  'Mở bài' | 'Topic Sentence' | 'Phát triển ý' | 'Lập luận nâng cao' | 'Kết bài';

export interface StructureSlot {
  id: string;
  label: string;
  placeholder: string;
  suggestions: string[];
}

export interface SentenceStructure {
  id: string;
  number: number;
  category: StructureCategory;
  role: string;
  pattern: string;
  example: string;
  template: string;
  slots: StructureSlot[];
}

export interface PeelCause {
  id: string;
  number: number;
  title: string;
  point: string;
  explain: string;
  result: string;
  vocabIds: string[];
}

export interface EffectPillar {
  id: string;
  number: number;
  title: string;
  content: string;
  vocabIds: string[];
}

export interface SolutionBullet {
  heading: string;
  detail: string;
  vocabIds: string[];
}

export interface SolutionSide {
  id: string;
  title: string;
  subtitle: string;
  items: SolutionBullet[];
}

export interface DebateComparison {
  id: string;
  title: string;
  leftTitle: string;
  leftPoints: string[];
  rightTitle: string;
  rightPoints: string[];
  guidanceTitle: string;
  balancedGuidance: string;
  vocabIds: string[];
}

export interface ExamTimingStep {
  step: number;
  title: string;
  minutes: number;
  durationLabel: string;
  targetLength: string;
  tasks: string;
}

export interface Last3MinCheck {
  id: string;
  title: string;
  detail: string;
}

export interface EssayToken {
  text: string;
  type: 'plain' | 'vocab' | 'structure';
  vocabId?: string;
  structureId?: string;
  clozeId?: string;
}

export interface EssayParagraph {
  id: string;
  label: string;
  tokens: EssayToken[];
}

export interface EssayTypeSummary {
  id: EssayTypeId;
  name: string;
  shortGuide: string;
}

export interface ExamPrompt {
  id: string;
  number: number;
  essayType: EssayTypeId;
  essayTypeLabel: string;
  shortTitle: string;
  priorityLabel: string;
  priorityTier: 'top' | 'high' | 'medium';
  promptEn: string;
  strategy: string;
  body1: string;
  body2: string;
  recommendedVocab: string[];
  vocabIds: string[];
}

export interface QuickPickRow {
  id: string;
  keywords: string;
  essayType: string;
  targetSummary: string;
  actionTab: ModuleId;
  subTab?: string;
  essayTypeFilter?: EssayTypeId;
}

export interface WarmupTask {
  id: string;
  promptId: string;
  title: string;
  instruction: string;
  targetStructureIds: string[];
}

export interface CustomSentence {
  id: string;
  structureId: string;
  structureRole: string;
  text: string;
  createdAt: string;
}

export interface PromptDraft {
  topicTypeAndKeywords: string;
  body1Notes: string;
  body2Notes: string;
  selectedPhrases: string[];
  essayText: string;
  updatedAt: string;
}

export interface QuizStats {
  originalBestScore: number;
  originalTotal: number;
  originalAttempts: number;
  drillTotalCorrect: number;
  drillTotalAnswered: number;
}

export interface StudyProgressState {
  version: number;
  vocabStatus: Record<string, VocabStatus>;
  shortlistedIds: string[];
  customSentences: CustomSentence[];
  selectedPeelCauseIds: string[];
  completedChecklistIds: string[];
  draftsByPromptId: Record<string, PromptDraft>;
  warmupDrafts: Record<string, string>;
  quizStats: QuizStats;
  theme: ThemeMode;
  speechAccent: SpeechAccent;
  speechRate: SpeechRate;
  activeTopic: TopicId;
  spaceVocabStatus: Record<string, VocabStatus>;
  spaceShortlistedIds: string[];
  spaceCompletedDays: number[];
  spaceCompletedChecklistIds: string[];
  spaceCustomSentences: CustomSentence[];
  spaceDraftsByPromptId: Record<string, string>;
  spaceClozeBestScore: number;
}

export interface TopicData {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  specs: StudySpecItem[];
  coreCriteria: string;
  quickVocabTip: string;
  vocabGroups: VocabGroupMeta[];
  vocabItems: VocabItem[];
  paraphraseMatrix: ParaphraseRow[];
  grammarTraps: GrammarTrap[];
  quickExercises: QuickExerciseItem[];
  sentenceStructures: SentenceStructure[];
  peelCauses: PeelCause[];
  effectPillars: EffectPillar[];
  solutionSides: SolutionSide[];
  debateComparisons: DebateComparison[];
  examTimingSteps: ExamTimingStep[];
  last3MinChecks: Last3MinCheck[];
  modelEssayPrompt: string;
  modelEssayTargetWords: number;
  modelEssayParagraphs: EssayParagraph[];
  cambridgeNote: string;
  essayTypeSummaries: EssayTypeSummary[];
  examPrompts: ExamPrompt[];
  quickPickRows: QuickPickRow[];
  warmupTasks: WarmupTask[];
}
