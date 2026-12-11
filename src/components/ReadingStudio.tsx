import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Languages,
  Layers,
  ScrollText,
  Square,
  Volume2,
} from 'lucide-react';
import { READING_PASSAGES } from '../data/readingData';
import { TRANSLATION_LANGUAGES, UI_STRINGS } from '../data/uiTranslations';
import { AppSettings, VocabDifficulty } from '../types';
import { speakEnglish, stopSpeech } from '../utils/speech';

interface ReadingStudioProps {
  settings: AppSettings;
  completedReadingIds: string[];
  onMarkReadingComplete: (id: string) => void;
}

export const ReadingStudio: React.FC<ReadingStudioProps> = ({
  settings,
  completedReadingIds,
  onMarkReadingComplete,
}) => {
  const [levelFilter, setLevelFilter] = useState<'all' | VocabDifficulty>('all');
  const [selectedId, setSelectedId] = useState<string>(READING_PASSAGES[0].id);
  const [readingView, setReadingView] = useState<'passage' | 'cards'>('passage');
  const [showTranslationsInline, setShowTranslationsInline] = useState<boolean>(
    settings.showDirectTranslations
  );

  useEffect(() => {
    setShowTranslationsInline(settings.showDirectTranslations);
  }, [settings.showDirectTranslations]);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const readingStageRef = useRef<HTMLDivElement>(null);

  const ui = settings.localizeUi ? UI_STRINGS[settings.translationLang] : UI_STRINGS.en;
  const activeLangMeta = TRANSLATION_LANGUAGES.find((l) => l.code === settings.translationLang)!;

  const filteredPassages = useMemo(() => {
    if (levelFilter === 'all') return READING_PASSAGES;
    return READING_PASSAGES.filter((p) => p.level === levelFilter);
  }, [levelFilter]);

  const activePassage =
    filteredPassages.find((p) => p.id === selectedId) ?? filteredPassages[0] ?? READING_PASSAGES[0];

  const handleSelectPassage = (id: string) => {
    stopSpeech();
    setIsSpeaking(false);
    setSelectedId(id);
    setCardIndex(0);
    setCardFlipped(false);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        readingStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  };

  const handleListenPassage = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    const fullText = `${activePassage.title}. ${activePassage.paragraphs
      .map((p) => p.english)
      .join(' ')}`;
    setIsSpeaking(true);
    speakEnglish(fullText, settings.speechRate);
  };

  const sentencesForCards = useMemo(() => {
    const items: { english: string; paragraphTranslation: string; paraIndex: number }[] = [];
    activePassage.paragraphs.forEach((p, idx) => {
      items.push({
        english: p.english,
        paragraphTranslation: p.translations[settings.translationLang],
        paraIndex: idx + 1,
      });
    });
    return items;
  }, [activePassage, settings.translationLang]);

  const currentSentenceCard = sentencesForCards[Math.min(cardIndex, sentencesForCards.length - 1)];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Passage Directory */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA] w-full">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer capitalize ${
                levelFilter === lvl
                  ? 'bg-white text-[#18221D] shadow-xs'
                  : 'text-[#5C5A52] hover:text-[#18221D]'
              }`}
            >
              {lvl === 'all'
                ? 'All'
                : lvl === 'beginner'
                ? ui.beginner
                : lvl === 'intermediate'
                ? ui.intermediate
                : ui.advanced}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E5E2DA] rounded-2xl divide-y divide-[#F0EDE6]">
          {filteredPassages.map((passage) => {
            const isSelected = passage.id === activePassage.id;
            const isDone = completedReadingIds.includes(passage.id);
            return (
              <button
                key={passage.id}
                type="button"
                onClick={() => handleSelectPassage(passage.id)}
                className={`w-full text-left p-4 transition-colors first:rounded-t-2xl last:rounded-b-2xl cursor-pointer ${
                  isSelected ? 'bg-[#2D5A43]/8' : 'hover:bg-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B675E]">
                  <div className="flex items-center gap-2">
                    <span className="capitalize font-medium">{passage.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{passage.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{passage.estimatedMinutes} min</span>
                  </div>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-[#2D5A43] shrink-0" />}
                </div>
                <h4 className="font-sans text-base font-bold text-[#18221D] mt-1.5 leading-snug">
                  {passage.title}
                </h4>
                {settings.showDirectTranslations && (
                  <p className="text-xs text-[#5C5A52] mt-1">
                    {passage.titleTranslations[settings.translationLang]}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Column: Active Reading Stage */}
      <div ref={readingStageRef} className="lg:col-span-8 space-y-6 scroll-mt-28">
        <article className="bg-white border border-[#E5E2DA] rounded-2xl p-6 sm:p-10 space-y-7">
          {/* Header */}
          <div className="space-y-4 pb-6 border-b border-[#F0EDE6]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#6B675E] font-medium">
                <span className="capitalize">{activePassage.level}</span>
                <span aria-hidden="true">·</span>
                <span>{activePassage.topic}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {activePassage.estimatedMinutes} min read
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleListenPassage}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2D5A43] bg-[#2D5A43]/8 hover:bg-[#2D5A43]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSpeaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isSpeaking ? 'Stop Audio' : ui.listen}</span>
                </button>
                {settings.showDirectTranslations && (
                  <button
                    type="button"
                    onClick={() => setShowTranslationsInline((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showTranslationsInline
                        ? 'bg-[#2D5A43] text-white border-[#2D5A43]'
                        : 'bg-white text-[#18221D] border-[#DEDAD0] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <Languages className="w-3.5 h-3.5" />
                    <span>{activeLangMeta.nativeName}</span>
                  </button>
                )}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#18221D] leading-tight">
                {activePassage.title}
              </h2>
              {showTranslationsInline && (
                <p className="text-sm sm:text-base text-[#5C5A52] mt-1.5 font-medium">
                  {activePassage.titleTranslations[settings.translationLang]}
                </p>
              )}
            </div>

            {/* Switch between Full Passage & Flashcard Reading */}
            <div className="inline-flex items-center p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA]">
              <button
                type="button"
                onClick={() => setReadingView('passage')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  readingView === 'passage'
                    ? 'bg-white text-[#18221D] shadow-xs'
                    : 'text-[#5C5A52] hover:text-[#18221D]'
                }`}
              >
                <ScrollText className="w-3.5 h-3.5" />
                <span>Full Passage</span>
              </button>
              <button
                type="button"
                onClick={() => setReadingView('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  readingView === 'cards'
                    ? 'bg-white text-[#18221D] shadow-xs'
                    : 'text-[#5C5A52] hover:text-[#18221D]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Paragraph Flashcards</span>
              </button>
            </div>
          </div>

          {/* Reading Content */}
          {readingView === 'passage' ? (
            <div className="space-y-6">
              {activePassage.paragraphs.map((para, i) => (
                <div key={i} className="space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-classic text-base sm:text-[17px] text-[#18221D] leading-[1.85]">
                      {para.english}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(para.english, settings.speechRate)}
                      className="p-2 text-[#6B675E] hover:text-[#2D5A43] hover:bg-[#FAF9F6] rounded-lg shrink-0 transition-colors cursor-pointer"
                      aria-label={`Listen to paragraph ${i + 1}`}
                      title="Listen to paragraph"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  {showTranslationsInline && (
                    <p className="text-sm text-[#5C5A52] leading-relaxed bg-[#FAF9F6] px-4 py-3 rounded-xl border border-[#ECE8DF]">
                      {para.translations[settings.translationLang]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="font-sans space-y-4">
              <div className="flex items-center justify-between text-xs text-[#6B675E]">
                <span className="font-sans tabular-nums">
                  Paragraph {currentSentenceCard.paraIndex} of {sentencesForCards.length}
                </span>
                <span>
                  {settings.showDirectTranslations
                    ? `Click card to flip for ${activeLangMeta.englishName} translation`
                    : 'Click card to flip for English vocabulary definitions'}
                </span>
              </div>
              <div
                className="flashcard-scene w-full min-h-[260px]"
                onClick={() => setCardFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCardFlipped((prev) => !prev);
                  }
                }}
              >
                <div className={`flashcard-inner min-h-[260px] ${cardFlipped ? 'is-flipped' : ''}`}>
                  <div className="flashcard-face flashcard-face-front bg-[#FAF9F6] border border-[#DEDAD0] rounded-xl p-7 flex flex-col justify-between cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#6B675E]">English Passage</span>
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(currentSentenceCard.english, settings.speechRate);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[38px] text-xs font-semibold text-[#2D5A43] bg-white border border-[#DEDAD0] rounded-md cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{ui.listen}</span>
                      </button>
                    </div>
                    <p className="font-sans text-lg sm:text-xl text-[#18221D] leading-relaxed my-auto py-4">
                      {currentSentenceCard.english}
                    </p>
                    <p className="text-xs text-[#6B675E] text-center">
                      {settings.showDirectTranslations
                        ? `Tap to reveal direct ${activeLangMeta.englishName} translation`
                        : 'Tap to reveal English key definitions'}
                    </p>
                  </div>

                  <div className="flashcard-face flashcard-face-back bg-white border border-[#2D5A43]/40 rounded-xl p-7 flex flex-col justify-between cursor-pointer">
                    {settings.showDirectTranslations ? (
                      <>
                        <span className="text-xs font-semibold text-[#2D5A43]">
                          {activeLangMeta.englishName} ({activeLangMeta.nativeName})
                        </span>
                        <p className="text-base sm:text-lg text-[#18221D] leading-relaxed my-auto py-4">
                          {currentSentenceCard.paragraphTranslation}
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="text-xs font-semibold text-[#2D5A43]">
                          English Key Definitions
                        </span>
                        <div className="my-auto py-3 space-y-2.5">
                          {activePassage.keyVocabulary.map((vocab) => (
                            <div key={vocab.word} className="font-sans text-sm leading-snug">
                              <span className="font-bold text-[#18221D]">
                                {vocab.word}
                              </span>
                              <span className="text-[#5C5A52]"> — {vocab.definition}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    <p className="text-xs text-[#6B675E] text-center">Tap to return to passage</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIndex((prev) => (prev - 1 < 0 ? sentencesForCards.length - 1 : prev - 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIndex((prev) => (prev + 1 >= sentencesForCards.length ? 0 : prev + 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Key Vocabulary from Passage */}
          <div className="pt-6 border-t border-[#F0EDE6] space-y-4">
            <h3 className="font-sans text-lg font-bold text-[#18221D]">Key Vocabulary in Text</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activePassage.keyVocabulary.map((item) => (
                <div
                  key={item.word}
                  className="p-4 bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif font-bold text-[#18221D] text-base">
                        {item.word}
                      </span>
                      {settings.showPhonetics && (
                        <span className="font-mono text-xs text-[#6B675E]">{item.ipa}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, settings.speechRate)}
                      className="p-1.5 text-[#2D5A43] hover:bg-white rounded-md transition-colors cursor-pointer"
                      aria-label={`Pronounce ${item.word}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-classic text-xs text-[#353D38] leading-relaxed">{item.definition}</p>
                  {settings.showDirectTranslations && (
                    <p className="text-xs font-semibold text-[#2D5A43] pt-0.5">
                      {item.translations[settings.translationLang]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Comprehension Questions */}
          <div className="pt-6 border-t border-[#F0EDE6] space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-sans text-lg font-bold text-[#18221D]">Comprehension Check</h3>
              <button
                type="button"
                onClick={() => onMarkReadingComplete(activePassage.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  completedReadingIds.includes(activePassage.id)
                    ? 'bg-[#2D5A43]/12 text-[#2D5A43]'
                    : 'bg-[#2D5A43] text-white hover:bg-[#234734]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {completedReadingIds.includes(activePassage.id)
                    ? 'Passage Completed'
                    : 'Mark as Read'}
                </span>
              </button>
            </div>

            {activePassage.questions.map((q, qIdx) => {
              const qKey = `${activePassage.id}-${qIdx}`;
              const chosen = selectedAnswers[qKey];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div
                  key={qKey}
                  className="p-5 bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl space-y-3"
                >
                  <div>
                    <p className="font-sans text-sm font-bold text-[#18221D]">
                      {qIdx + 1}. {q.question}
                    </p>
                    {showTranslationsInline && (
                      <p className="text-xs text-[#5C5A52] mt-1">
                        {q.questionTranslations[settings.translationLang]}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const activeChoice = chosen === optIdx;
                      const correctChoice = isAnswered && optIdx === q.correctIndex;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [qKey]: optIdx }))
                          }
                          className={`w-full text-left px-4 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                            correctChoice
                              ? 'bg-[#2D5A43]/10 border-[#2D5A43] text-[#18221D] font-semibold'
                              : activeChoice && !isCorrect
                              ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                              : 'bg-white border-[#DEDAD0] text-[#18221D] hover:bg-[#F5F3EE]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="pt-2 text-xs space-y-1">
                      <p className={isCorrect ? 'text-[#2D5A43] font-semibold' : 'text-[#B45309] font-semibold'}>
                        {isCorrect ? 'Correct — ' : 'Review — '}
                        {q.explanation}
                      </p>
                      {showTranslationsInline && (
                        <p className="text-[#5C5A52]">
                          {q.explanationTranslations[settings.translationLang]}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>
      </div>
    </div>
  );
};
