import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VOCAB_CARDS } from '../data/vocabData';
import { TRANSLATION_LANGUAGES, UI_STRINGS } from '../data/uiTranslations';
import { AppSettings, CardStatus, VocabDifficulty } from '../types';
import { speakEnglish } from '../utils/speech';

interface VocabFlashcardsProps {
  settings: AppSettings;
  difficulty: VocabDifficulty;
  onChangeDifficulty: (level: VocabDifficulty) => void;
  cardStatuses: Record<string, CardStatus>;
  onUpdateCardStatus: (cardId: string, status: CardStatus) => void;
  dailyReviewedIds: string[];
  onRecordDailyReview: (cardId: string) => void;
}

export const VocabFlashcards: React.FC<VocabFlashcardsProps> = ({
  settings,
  difficulty,
  onChangeDifficulty,
  cardStatuses,
  onUpdateCardStatus,
  dailyReviewedIds,
  onRecordDailyReview,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'review'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const cardStageRef = useRef<HTMLDivElement>(null);

  const ui = settings.localizeUi ? UI_STRINGS[settings.translationLang] : UI_STRINGS.en;
  const activeLangMeta = TRANSLATION_LANGUAGES.find((l) => l.code === settings.translationLang)!;

  const levelCards = useMemo(() => {
    let cards = VOCAB_CARDS.filter((c) => c.difficulty === difficulty);
    if (filterMode === 'review') {
      cards = cards.filter((c) => cardStatuses[c.id] !== 'mastered');
    }
    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, idx) => [id, idx]));
      cards = [...cards].sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
    }
    return cards;
  }, [difficulty, filterMode, cardStatuses, shuffledOrder]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledOrder(null);
  }, [difficulty, filterMode]);

  const safeIndex = Math.min(currentIndex, Math.max(0, levelCards.length - 1));
  const currentCard = levelCards[safeIndex];

  useEffect(() => {
    if (settings.autoPlayAudio && isFlipped && currentCard) {
      speakEnglish(currentCard.word, settings.speechRate);
    }
  }, [isFlipped, currentCard, settings.autoPlayAudio, settings.speechRate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === '1' && currentCard) {
        handleRate('learning');
      } else if (e.key === '2' && currentCard) {
        handleRate('new');
      } else if (e.key === '3' && currentCard) {
        handleRate('mastered');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const goNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1 >= levelCards.length ? 0 : prev + 1));
  };

  const goPrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 < 0 ? levelCards.length - 1 : prev - 1));
  };

  const handleShuffle = () => {
    const ids = levelCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleRate = (status: CardStatus) => {
    if (!currentCard) return;
    onUpdateCardStatus(currentCard.id, status);
    onRecordDailyReview(currentCard.id);
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1 >= levelCards.length ? 0 : prev + 1));
    }, 150);
  };

  const levelCounts = useMemo(() => {
    const allInLevel = VOCAB_CARDS.filter((c) => c.difficulty === difficulty);
    const mastered = allInLevel.filter((c) => cardStatuses[c.id] === 'mastered').length;
    const learning = allInLevel.filter((c) => cardStatuses[c.id] === 'learning').length;
    return { total: allInLevel.length, mastered, learning };
  }, [difficulty, cardStatuses]);

  const dailyPct = Math.min(100, Math.round((dailyReviewedIds.length / settings.dailyGoal) * 100));

  const translation = currentCard?.translations[settings.translationLang];
  const currentStatus = currentCard ? (cardStatuses[currentCard.id] ?? 'new') : 'new';

  return (
    <div className="font-sans space-y-8">
      {/* Difficulty & Deck Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#E5E2DA]">
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          <div className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA] w-full sm:w-auto">
            {(['beginner', 'intermediate', 'advanced'] as VocabDifficulty[]).map((lvl) => {
              const label =
                lvl === 'beginner'
                  ? ui.beginner
                  : lvl === 'intermediate'
                  ? ui.intermediate
                  : ui.advanced;
              const active = difficulty === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeDifficulty(lvl)}
                  className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-0 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#18221D] shadow-xs'
                      : 'text-[#5C5A52] hover:text-[#18221D]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex sm:inline-flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA] w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-0 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-white text-[#18221D] shadow-xs'
                  : 'text-[#5C5A52] hover:text-[#18221D]'
              }`}
            >
              All ({levelCounts.total})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('review')}
              className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-0 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterMode === 'review'
                  ? 'bg-white text-[#18221D] shadow-xs'
                  : 'text-[#5C5A52] hover:text-[#18221D]'
              }`}
            >
              To Review ({levelCounts.total - levelCounts.mastered})
            </button>
          </div>
        </div>

        {/* Daily Progress Summary (Unboxed metadata + subtle bar) */}
        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5">
          <div className="text-left sm:text-right">
            <div className="flex items-center sm:justify-end gap-2 text-xs text-[#5C5A52] font-medium">
              <span>Daily Goal</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans tabular-nums text-[#18221D] font-semibold">
                {dailyReviewedIds.length} / {settings.dailyGoal} cards
              </span>
            </div>
            <div className="mt-1.5 w-40 sm:w-44 h-1.5 bg-[#E8E4DA] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2D5A43] transition-all duration-300"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={handleShuffle}
            disabled={levelCards.length === 0}
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#F5F3EE] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Shuffle cards in this deck"
          >
            <Shuffle className="w-3.5 h-3.5 text-[#5C5A52]" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Main Flashcard Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div ref={cardStageRef} className="lg:col-span-8 space-y-5 scroll-mt-28">
          {!currentCard || !translation ? (
            <div className="bg-white border border-[#DEDAD0] rounded-2xl p-8 sm:p-12 text-center space-y-4">
              <p className="font-sans text-xl font-bold text-[#18221D]">
                All {difficulty} words are mastered
              </p>
              <p className="text-sm text-[#5C5A52] max-w-md mx-auto">
                Every card in this level is marked mastered. Switch back to all cards to review them
                again or choose another level above.
              </p>
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#2D5A43] hover:bg-[#234734] rounded-lg transition-colors cursor-pointer"
              >
                Show All Cards
              </button>
            </div>
          ) : (
            <>
          {/* Card Header Metadata */}
          <div className="flex items-center justify-between text-xs text-[#5C5A52] font-medium">
            <div className="flex items-center gap-2">
              <span className="capitalize">{currentCard.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>{currentCard.partOfSpeech}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans tabular-nums">
                {String(safeIndex + 1).padStart(2, '0')} / {String(levelCards.length).padStart(2, '0')}
              </span>
            </div>
            <div>
              {currentStatus === 'mastered' ? (
                <span className="text-[#2D5A43] font-semibold">Status: Mastered</span>
              ) : currentStatus === 'learning' ? (
                <span className="text-[#B45309] font-semibold">Status: Reviewing</span>
              ) : (
                <span>Status: New Card</span>
              )}
            </div>
          </div>

          {/* 3D Flip Card */}
          <div
            className="flashcard-scene w-full min-h-[380px] sm:min-h-[410px]"
            onClick={() => setIsFlipped((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label={`Flashcard for ${currentCard.word}. ${isFlipped ? 'Showing meaning and translation' : 'Click to reveal meaning'}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
          >
            <div className={`flashcard-inner min-h-[380px] sm:min-h-[410px] ${isFlipped ? 'is-flipped' : ''}`}>
              {/* FRONT FACE */}
              <div className="flashcard-face flashcard-face-front bg-white border border-[#DEDAD0] rounded-2xl shadow-xs p-8 sm:p-10 flex flex-col justify-between cursor-pointer select-none">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#6B675E] tracking-wide">
                    Front · English Word
                  </span>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(currentCard.word, settings.speechRate);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-[#2D5A43] bg-[#2D5A43]/8 hover:bg-[#2D5A43]/14 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{ui.listen}</span>
                  </button>
                </div>

                <div className="my-auto py-8 text-center space-y-3">
                  <h3 className="font-sans text-4xl sm:text-5xl font-bold text-[#18221D] tracking-tight">
                    {currentCard.word}
                  </h3>
                  {settings.showPhonetics && (
                    <p className="font-sans text-sm text-[#6B675E]">{currentCard.ipa}</p>
                  )}
                  <p className="text-sm text-[#5C5A52] font-medium pt-1">
                    {currentCard.partOfSpeech}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-[#6B675E] pt-4 border-t border-[#F0EDE6]">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{ui.flipCardHint}</span>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="flashcard-face flashcard-face-back bg-white border border-[#2D5A43]/35 rounded-2xl shadow-xs p-7 sm:p-10 flex flex-col justify-between cursor-pointer">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F0EDE6]">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-sans text-2xl font-bold text-[#18221D]">
                      {currentCard.word}
                    </span>
                    {settings.showPhonetics && (
                      <span className="font-sans text-xs text-[#6B675E] hidden sm:inline">
                        {currentCard.ipa}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(`${currentCard.word}. ${currentCard.example}`, settings.speechRate);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-[#2D5A43] bg-[#2D5A43]/8 hover:bg-[#2D5A43]/14 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{ui.listen}</span>
                  </button>
                </div>

                <div className="my-auto py-4 space-y-5">
                  <div>
                    <p className="text-xs font-semibold text-[#6B675E] mb-1">English Definition</p>
                    <p className="font-sans text-base sm:text-lg text-[#18221D] font-medium leading-relaxed">
                      {currentCard.definition}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#6B675E] mb-1">Example in Context</p>
                    <p className="font-sans text-sm sm:text-base text-[#353D38] leading-relaxed italic">
                      “{currentCard.example}”
                    </p>
                  </div>

                  {settings.showDirectTranslations && (
                    <div className="pt-4 border-t border-[#F0EDE6] space-y-1.5">
                      <p className="text-xs font-semibold text-[#2D5A43]">
                        Direct {activeLangMeta.englishName} ({activeLangMeta.nativeName})
                      </p>
                      <p className="text-base font-semibold text-[#18221D]">
                        {translation.meaning}
                      </p>
                      <p className="text-sm text-[#5C5A52] leading-relaxed">
                        {translation.exampleTranslation}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-[#6B675E] pt-3 border-t border-[#F0EDE6]">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click card to return to front</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card Navigation & Self-Rating Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-sm font-medium text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-sm font-medium text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleRate('learning')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#92400E] bg-[#FEF3C7]/60 border border-[#F59E0B]/30 rounded-lg hover:bg-[#FEF3C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{ui.stillLearning}</span>
              </button>
              <button
                type="button"
                onClick={() => handleRate('new')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#5C5A52]" />
                <span>{ui.gotIt}</span>
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#2D5A43] rounded-lg hover:bg-[#234734] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{ui.mastered}</span>
              </button>
            </div>
          </div>
            </>
          )}
        </div>

        {/* Right Sidebar: Deck Word Index */}
        <aside className="lg:col-span-4 bg-white border border-[#E5E2DA] rounded-2xl p-6 space-y-4">
          <div className="flex items-baseline justify-between pb-3 border-b border-[#F0EDE6]">
            <div>
              <h4 className="font-sans text-lg font-bold text-[#18221D] capitalize">
                {difficulty} Deck
              </h4>
              <p className="text-xs text-[#6B675E] mt-0.5">
                {levelCounts.mastered} of {levelCounts.total} mastered
              </p>
            </div>
            <span className="font-sans text-xs tabular-nums text-[#2D5A43] font-semibold">
              {Math.round((levelCounts.mastered / levelCounts.total) * 100)}%
            </span>
          </div>

          <div className="divide-y divide-[#F3F0EA] max-h-[420px] overflow-y-auto pr-1">
            {levelCards.map((card, idx) => {
              const status = cardStatuses[card.id] ?? 'new';
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsFlipped(false);
                    if (window.innerWidth < 1024) {
                      requestAnimationFrame(() =>
                        cardStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      );
                    }
                  }}
                  className={`w-full text-left py-2.5 px-2.5 min-h-[44px] rounded-lg transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected ? 'bg-[#2D5A43]/8' : 'hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-sans text-xs tabular-nums text-[#8A857B]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-semibold text-[#18221D] truncate">
                        {card.word}
                      </span>
                    </div>
                    {settings.showDirectTranslations && (
                      <p className="text-xs text-[#6B675E] truncate pl-6 mt-0.5">
                        {card.translations[settings.translationLang].meaning}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-medium shrink-0 whitespace-nowrap">
                    {status === 'mastered' ? (
                      <span className="text-[#2D5A43]">Mastered</span>
                    ) : status === 'learning' ? (
                      <span className="text-[#B45309]">Review</span>
                    ) : (
                      <span className="text-[#8A857B]">New</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
