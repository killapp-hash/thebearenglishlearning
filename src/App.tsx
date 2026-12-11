import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { EnglishMenu } from './components/EnglishMenu';
import { GrammarStudio } from './components/GrammarStudio';
import { OverviewView } from './components/OverviewView';
import { ReadingStudio } from './components/ReadingStudio';
import { SettingsView } from './components/SettingsView';
import { VocabFlashcards } from './components/VocabFlashcards';
import { WritingStudio } from './components/WritingStudio';
import { UI_STRINGS } from './data/uiTranslations';
import {
  AppSection,
  AppSettings,
  CardStatus,
  EnglishMode,
  FreeWritingEntry,
  LessonProgressEntry,
  VocabDifficulty,
  WritingMode,
} from './types';

const STORAGE_KEYS = {
  settings: 'bear_english_settings_v1',
  cardStatuses: 'bear_english_card_statuses_v1',
  dailyReview: 'bear_english_daily_review_v1',
  readings: 'bear_english_completed_readings_v1',
  grammar: 'bear_english_completed_grammar_v1',
  lessons: 'bear_english_writing_lessons_v1',
  freeEntries: 'bear_english_free_entries_v1',
};

const DEFAULT_SETTINGS: AppSettings = {
  translationLang: 'ko',
  showDirectTranslations: true,
  localizeUi: false,
  dailyGoal: 15,
  speechRate: 1.0,
  autoPlayAudio: false,
  showPhonetics: true,
};

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [section, setSection] = useState<AppSection>('overview');
  const [englishMode, setEnglishMode] = useState<EnglishMode>('menu');
  const [vocabDifficulty, setVocabDifficulty] = useState<VocabDifficulty>('beginner');
  const [writingMode, setWritingMode] = useState<WritingMode>('lessons');

  const [settings, setSettings] = useState<AppSettings>(() =>
    loadJson<AppSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [cardStatuses, setCardStatuses] = useState<Record<string, CardStatus>>(() =>
    loadJson<Record<string, CardStatus>>(STORAGE_KEYS.cardStatuses, {})
  );
  const [dailyReview, setDailyReview] = useState<{ date: string; ids: string[] }>(() => {
    const saved = loadJson<{ date: string; ids: string[] }>(STORAGE_KEYS.dailyReview, {
      date: getTodayKey(),
      ids: [],
    });
    return saved.date === getTodayKey() ? saved : { date: getTodayKey(), ids: [] };
  });
  const [completedReadingIds, setCompletedReadingIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.readings, [])
  );
  const [completedGrammarIds, setCompletedGrammarIds] = useState<number[]>(() =>
    loadJson<number[]>(STORAGE_KEYS.grammar, [])
  );
  const [lessonProgress, setLessonProgress] = useState<Record<number, LessonProgressEntry>>(() =>
    loadJson<Record<number, LessonProgressEntry>>(STORAGE_KEYS.lessons, {})
  );
  const [freeEntries, setFreeEntries] = useState<FreeWritingEntry[]>(() =>
    loadJson<FreeWritingEntry[]>(STORAGE_KEYS.freeEntries, [])
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cardStatuses, JSON.stringify(cardStatuses));
  }, [cardStatuses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.dailyReview, JSON.stringify(dailyReview));
  }, [dailyReview]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.readings, JSON.stringify(completedReadingIds));
  }, [completedReadingIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.grammar, JSON.stringify(completedGrammarIds));
  }, [completedGrammarIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lessons, JSON.stringify(lessonProgress));
  }, [lessonProgress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.freeEntries, JSON.stringify(freeEntries));
  }, [freeEntries]);

  const ui =
    settings.showDirectTranslations && settings.localizeUi
      ? UI_STRINGS[settings.translationLang]
      : UI_STRINGS.en;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [section, englishMode, writingMode]);

  const handleNavigateSection = (target: AppSection) => {
    if (target === 'english') {
      setEnglishMode('menu');
    }
    setSection(target);
  };

  const handleOpenVocabulary = (difficulty?: VocabDifficulty) => {
    if (difficulty) setVocabDifficulty(difficulty);
    setEnglishMode('vocabulary');
    setSection('english');
  };

  const handleUpdateCardStatus = (cardId: string, status: CardStatus) => {
    setCardStatuses((prev) => ({ ...prev, [cardId]: status }));
  };

  const handleRecordDailyReview = (cardId: string) => {
    const today = getTodayKey();
    setDailyReview((prev) => {
      const baseIds = prev.date === today ? prev.ids : [];
      if (baseIds.includes(cardId)) return { date: today, ids: baseIds };
      return { date: today, ids: [...baseIds, cardId] };
    });
  };

  const handleMarkReadingComplete = (id: string) => {
    setCompletedReadingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleToggleGrammarComplete = (id: number) => {
    setCompletedGrammarIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleUpdateLessonProgress = (lessonId: number, entry: LessonProgressEntry) => {
    setLessonProgress((prev) => ({ ...prev, [lessonId]: entry }));
  };

  const handleSaveFreeEntry = (entry: FreeWritingEntry) => {
    setFreeEntries((prev) => {
      const exists = prev.some((e) => e.id === entry.id);
      if (exists) {
        return prev.map((e) => (e.id === entry.id ? entry : e));
      }
      return [entry, ...prev];
    });
  };

  const handleDeleteFreeEntry = (id: string) => {
    setFreeEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleResetAllProgress = () => {
    setCardStatuses({});
    setDailyReview({ date: getTodayKey(), ids: [] });
    setCompletedReadingIds([]);
    setCompletedGrammarIds([]);
    setLessonProgress({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18221D] overflow-x-clip">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-[#E5E2DA] bg-[#FAF9F6]/95 backdrop-blur-xs sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Single text element wordmark in Raleway ExtraBold */}
          <button
            type="button"
            onClick={() => handleNavigateSection('overview')}
            className="font-sans text-[16.5px] font-extrabold tracking-tight text-[#111827] whitespace-nowrap shrink-0 cursor-pointer"
          >
            The Bear English
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {(
              [
                { id: 'overview', label: ui.navOverview },
                { id: 'english', label: ui.navEnglish },
                { id: 'writing', label: ui.navWriting },
                { id: 'settings', label: ui.navSettings },
              ] as const
            ).map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateSection(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#2D5A43] text-[#18221D]'
                      : 'border-transparent text-[#5C5A52] hover:text-[#18221D] hover:border-[#C5BFB2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleOpenVocabulary()}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#2D5A43] hover:bg-[#234734] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.ctaPractice}
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav className="md:hidden border-t border-[#ECE8DF] px-3 py-1 flex items-center justify-around gap-1 text-xs font-semibold">
          {(
            [
              { id: 'overview', label: ui.navOverview },
              { id: 'english', label: ui.navEnglish },
              { id: 'writing', label: ui.navWriting },
              { id: 'settings', label: ui.navSettings },
            ] as const
          ).map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateSection(item.id)}
                className={`px-2.5 py-2 min-h-[40px] flex items-center justify-center border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'border-[#2D5A43] text-[#18221D]' : 'border-transparent text-[#5C5A52]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main
        className={`flex-1 max-w-[1200px] w-full mx-auto px-5 sm:px-8 ${
          section === 'overview' ? 'py-5 sm:py-6 flex items-center' : 'py-8 sm:py-12'
        }`}
      >
        {section === 'overview' && (
          <div className="w-full">
            <OverviewView settings={settings} onNavigate={handleNavigateSection} />
          </div>
        )}

        {section === 'english' && (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                {englishMode !== 'menu' && (
                  <button
                    type="button"
                    onClick={() => setEnglishMode('menu')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D5A43] hover:underline cursor-pointer mb-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>All English Options</span>
                  </button>
                )}
                <h1 className="font-sans text-3xl font-bold text-[#18221D]">{ui.englishTitle}</h1>
                <p className="text-sm text-[#5C5A52]">
                  {englishMode === 'menu'
                    ? 'Choose Reading, Vocabulary, the Oscar Jones Series, or Grammar (20 lessons).'
                    : englishMode === 'reading'
                    ? 'Guided reading passages with spoken audio, definitions, and comprehension checks.'
                    : englishMode === 'vocabulary'
                    ? 'Daily Vocabulary flashcards across Beginner, Intermediate, and Advanced levels.'
                    : '20 structured Grammar lessons with patterns, examples, and quick checks.'}
                </p>
              </div>

              {englishMode !== 'menu' && (
                <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                  <div className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA] w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setEnglishMode('reading')}
                      className={`flex-1 sm:flex-initial min-h-[40px] sm:min-h-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        englishMode === 'reading'
                          ? 'bg-white text-[#18221D] shadow-xs'
                          : 'text-[#5C5A52] hover:text-[#18221D]'
                      }`}
                    >
                      {ui.readingTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEnglishMode('vocabulary')}
                      className={`flex-1 sm:flex-initial min-h-[40px] sm:min-h-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        englishMode === 'vocabulary'
                          ? 'bg-white text-[#18221D] shadow-xs'
                          : 'text-[#5C5A52] hover:text-[#18221D]'
                      }`}
                    >
                      {ui.vocabTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEnglishMode('grammar')}
                      className={`flex-1 sm:flex-initial min-h-[40px] sm:min-h-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        englishMode === 'grammar'
                          ? 'bg-white text-[#18221D] shadow-xs'
                          : 'text-[#5C5A52] hover:text-[#18221D]'
                      }`}
                    >
                      Grammar
                    </button>
                  </div>
                  <a
                    href="https://oscar-jones-nbqy.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] sm:min-h-0 text-xs font-semibold text-[#2D5A43] bg-white border border-[#DEDAD0] hover:border-[#2D5A43] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Oscar Jones Series</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {englishMode === 'menu' && (
              <EnglishMenu
                cardStatuses={cardStatuses}
                completedReadingIds={completedReadingIds}
                completedGrammarIds={completedGrammarIds}
                onSelectMode={(mode) => setEnglishMode(mode)}
              />
            )}

            {englishMode === 'vocabulary' && (
              <VocabFlashcards
                settings={settings}
                difficulty={vocabDifficulty}
                onChangeDifficulty={setVocabDifficulty}
                cardStatuses={cardStatuses}
                onUpdateCardStatus={handleUpdateCardStatus}
                dailyReviewedIds={dailyReview.ids}
                onRecordDailyReview={handleRecordDailyReview}
              />
            )}

            {englishMode === 'reading' && (
              <ReadingStudio
                settings={settings}
                completedReadingIds={completedReadingIds}
                onMarkReadingComplete={handleMarkReadingComplete}
              />
            )}

            {englishMode === 'grammar' && (
              <GrammarStudio
                settings={settings}
                completedGrammarIds={completedGrammarIds}
                onToggleGrammarComplete={handleToggleGrammarComplete}
              />
            )}
          </div>
        )}

        {section === 'writing' && (
          <div className="space-y-8">
            <div className="space-y-1">
              <h1 className="font-sans text-3xl font-bold text-[#18221D]">{ui.writingTitle}</h1>
              <p className="text-sm text-[#5C5A52]">
                Master English composition through 20 progressive lessons or write freely in your
                personal notebook.
              </p>
            </div>

            <WritingStudio
              settings={settings}
              mode={writingMode}
              onChangeMode={setWritingMode}
              lessonProgress={lessonProgress}
              onUpdateLessonProgress={handleUpdateLessonProgress}
              freeEntries={freeEntries}
              onSaveFreeEntry={handleSaveFreeEntry}
              onDeleteFreeEntry={handleDeleteFreeEntry}
            />
          </div>
        )}

        {section === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
            onResetAllProgress={handleResetAllProgress}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className={`border-t border-[#E5E2DA] ${section === 'overview' ? 'mt-0' : 'mt-12'}`}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B675E]">
          <span>The Bear English · Reading, Vocabulary, Grammar &amp; Writing</span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setEnglishMode('reading');
                setSection('english');
              }}
              className="hover:text-[#18221D] cursor-pointer"
            >
              Reading
            </button>
            <button
              type="button"
              onClick={() => handleOpenVocabulary()}
              className="hover:text-[#18221D] cursor-pointer"
            >
              Vocabulary
            </button>
            <a
              href="https://oscar-jones-nbqy.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#18221D]"
            >
              Oscar Jones Series
            </a>
            <button
              type="button"
              onClick={() => {
                setEnglishMode('grammar');
                setSection('english');
              }}
              className="hover:text-[#18221D] cursor-pointer"
            >
              Grammar
            </button>
            <button
              type="button"
              onClick={() => {
                setWritingMode('lessons');
                setSection('writing');
              }}
              className="hover:text-[#18221D] cursor-pointer"
            >
              Writing
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('settings')}
              className="hover:text-[#18221D] cursor-pointer"
            >
              Settings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
