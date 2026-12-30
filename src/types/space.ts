export type TopicId = 'access-to-clean-water' | 'intelligent-life-forms';

export type SpaceModuleId =
  | 'space-dashboard'
  | 'space-vocab'
  | 'space-grammar'
  | 'space-transform'
  | 'space-essays'
  | 'space-practice';

export type SpaceVocabTier = 1 | 2;

export interface BandComparisonRow {
  criterion: string;
  band50: string;
  band60: string;
  band65: string;
}

export interface ThreeSentenceRuleStep {
  step: number;
  title: string;
  question: string;
  description: string;
}

export interface VietlishErrorItem {
  id: string;
  number: number;
  title: string;
  wrongEn: string;
  correctEn: string;
  tipVi: string;
}

export interface SpaceFormulaSlot {
  id: string;
  label: string;
  placeholder: string;
  suggestions: string[];
}

export interface SpaceFormulaItem {
  id: string;
  number: number;
  title: string;
  pattern: string;
  examples: string[];
  template: string;
  slots: SpaceFormulaSlot[];
}

export interface BandUpgradeRow {
  id: string;
  band50Word: string;
  upgradedOptions: string[];
  meaningVi: string;
  demoTemplate: string; // contains {{phrase}}
}

export interface SpaceVocabItem {
  id: string;
  tier: SpaceVocabTier; // 1 = 16 Foundation (Band 6.0), 2 = 10 Band 6.5 Boosters
  term: string;
  pos: string;
  meaningVi: string;
  exampleEn: string;
  highlightText: string;
}

export interface ParagraphEvolutionStage {
  id: 'band-50' | 'band-60' | 'band-65';
  bandLabel: string;
  badge: string;
  textEn: string;
  analysisTitle: string;
  analysisText: string;
  tone: 'danger' | 'warning' | 'success';
}

export interface TemplateParagraphSlot {
  id: string;
  label: string;
  placeholder: string;
  suggestions: string[];
}

export interface TemplateParagraphItem {
  id: string;
  sectionTitle: string;
  lengthHint: string;
  templateDisplay: string;
  templateRaw: string; // uses {slotId}
  noteOrExample: string;
  slots: TemplateParagraphSlot[];
}

export interface BilingualParagraph {
  id: string;
  label: string;
  en: string;
  vi: string;
}

export interface SpaceModelEssay {
  id: 'essay-a' | 'essay-b';
  title: string;
  bandLabel: string;
  approxWords: string;
  introNote?: string;
  paragraphs: BilingualParagraph[];
}

export interface SpaceBonusEssay {
  id: 'essay-c';
  title: string;
  essayTypeLabel: string;
  promptEn: string;
  paragraphs: string[];
  summaryVi: string;
}

export interface StudyDayPlan {
  day: number;
  label: string;
  inputTask: string;
  outputTask: string;
  targetModule: SpaceModuleId;
  targetSubTab?: string;
}

export interface SpaceErrorFixQuestion {
  id: string;
  number: number;
  wrongSentence: string;
  correctAnswer: string;
  acceptedKeyPhrases: string[];
  explanationVi: string;
}

export interface SpaceTranslateQuestion {
  id: string;
  number: number;
  vietnamese: string;
  hints: string[];
  sampleAnswer: string;
  requiredKeywords: string[];
}

export interface SpaceCombineQuestion {
  id: string;
  number: number;
  sentences: string;
  connectorHint: string;
  sampleAnswer: string;
  requiredKeywords: string[];
}

export interface SpaceClozeBlank {
  number: number;
  answer: string;
}

export interface SpaceClozeParagraphExercise {
  wordBank: string[];
  segments: string[];
  blanks: SpaceClozeBlank[];
}

export interface SpaceSelfCheckItem {
  id: string;
  category: string;
  question: string;
}

export interface SpaceExamPrompt {
  id: 'space-main' | 'space-bonus';
  title: string;
  essayTypeLabel: string;
  promptEn: string;
}

export interface SpaceTopicData {
  id: 'intelligent-life-forms';
  badge: string;
  title: string;
  subtitle: string;
  whyStuckMistake: string;
  goldenRule: string;
  bandComparisons: BandComparisonRow[];
  threeSentenceRule: ThreeSentenceRuleStep[];
  vietlishErrors: VietlishErrorItem[];
  formulas: SpaceFormulaItem[];
  bandUpgrades: BandUpgradeRow[];
  vocabItems: SpaceVocabItem[];
  paragraphEvolution: ParagraphEvolutionStage[];
  templateParagraphs: TemplateParagraphItem[];
  mainPrompt: SpaceExamPrompt;
  essayA: SpaceModelEssay;
  essayB: SpaceModelEssay;
  essayC: SpaceBonusEssay;
  examPrompts: SpaceExamPrompt[];
  fiveDayPlan: StudyDayPlan[];
  exercise1ErrorFix: SpaceErrorFixQuestion[];
  exercise2Translate: SpaceTranslateQuestion[];
  exercise3Combine: SpaceCombineQuestion[];
  exercise4Cloze: SpaceClozeParagraphExercise;
  selfCheckList: SpaceSelfCheckItem[];
}
