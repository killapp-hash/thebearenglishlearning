export type TranslationLang = 'ko' | 'ja' | 'de' | 'es';

export type VocabDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type AppSection = 'overview' | 'english' | 'writing' | 'settings';
export type EnglishMode = 'menu' | 'reading' | 'vocabulary' | 'grammar';
export type WritingMode = 'lessons' | 'freewrite';

export interface VocabTranslation {
  meaning: string;
  exampleTranslation: string;
}

export interface VocabCard {
  id: string;
  word: string;
  ipa: string;
  partOfSpeech: string;
  difficulty: VocabDifficulty;
  definition: string;
  example: string;
  translations: Record<TranslationLang, VocabTranslation>;
}

export type CardStatus = 'new' | 'learning' | 'mastered';

export interface ReadingParagraph {
  english: string;
  translations: Record<TranslationLang, string>;
}

export interface ReadingWordGloss {
  word: string;
  ipa: string;
  definition: string;
  translations: Record<TranslationLang, string>;
}

export interface ReadingQuestion {
  question: string;
  questionTranslations: Record<TranslationLang, string>;
  options: string[];
  correctIndex: number;
  explanation: string;
  explanationTranslations: Record<TranslationLang, string>;
}

export interface ReadingPassage {
  id: string;
  title: string;
  titleTranslations: Record<TranslationLang, string>;
  level: VocabDifficulty;
  topic: string;
  estimatedMinutes: number;
  paragraphs: ReadingParagraph[];
  keyVocabulary: ReadingWordGloss[];
  questions: ReadingQuestion[];
}

export type WritingStage =
  | 'Sentence Foundations'
  | 'Tenses & Precision'
  | 'Paragraph Architecture'
  | 'Voice, Tone & Persuasion';

export interface WritingLessonTranslation {
  title: string;
  objective: string;
  grammarRule: string;
  prompt: string;
}

export interface WritingLesson {
  id: number;
  stage: WritingStage;
  title: string;
  objective: string;
  grammarRule: string;
  patternFormula: string;
  exampleBefore: string;
  exampleAfter: string;
  prompt: string;
  checklist: string[];
  translations: Record<TranslationLang, WritingLessonTranslation>;
}

export interface LessonProgressEntry {
  draft: string;
  completed: boolean;
  checkedItems: number[];
  updatedAt: string;
}

export interface FreeWritingEntry {
  id: string;
  title: string;
  content: string;
  promptTopic: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  translationLang: TranslationLang;
  showDirectTranslations: boolean;
  localizeUi: boolean;
  dailyGoal: 10 | 15 | 20;
  speechRate: 0.8 | 1.0 | 1.15;
  autoPlayAudio: boolean;
  showPhonetics: boolean;
}

export interface GrammarQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarLessonTranslation {
  title: string;
  summary: string;
  explanation: string;
}

export interface GrammarLesson {
  id: number;
  unit: string;
  title: string;
  summary: string;
  formula: string;
  explanation: string;
  examples: { sentence: string; note: string }[];
  quickCheck: GrammarQuestion;
  translations: Record<TranslationLang, GrammarLessonTranslation>;
}
