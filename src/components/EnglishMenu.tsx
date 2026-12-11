import React from 'react';
import { ArrowRight, BookOpen, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { GRAMMAR_LESSONS } from '../data/grammarLessonsData';
import { READING_PASSAGES } from '../data/readingData';
import { VOCAB_CARDS } from '../data/vocabData';
import { CardStatus, EnglishMode } from '../types';

interface EnglishMenuProps {
  cardStatuses: Record<string, CardStatus>;
  completedReadingIds: string[];
  completedGrammarIds: number[];
  onSelectMode: (mode: Exclude<EnglishMode, 'menu'>) => void;
}

export const EnglishMenu: React.FC<EnglishMenuProps> = ({
  cardStatuses,
  completedReadingIds,
  completedGrammarIds,
  onSelectMode,
}) => {
  const masteredVocabCount = Object.values(cardStatuses).filter((s) => s === 'mastered').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Option 1: Reading */}
      <button
        type="button"
        onClick={() => onSelectMode('reading')}
        className="text-left bg-white border border-[#E5E2DA] hover:border-[#2D5A43] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors cursor-pointer group"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E5E2DA] flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-[#2D5A43]" />
            </div>
            <span className="font-mono text-xs tabular-nums text-[#6B675E]">
              {completedReadingIds.length} / {READING_PASSAGES.length} read
            </span>
          </div>
          <h2 className="font-sans text-2xl font-bold text-[#18221D]">Reading</h2>
          <p className="text-sm text-[#5C5A52] leading-relaxed">
            Explore Beginner, Intermediate, and Advanced reading passages with spoken audio,
            paragraph flashcards, vocabulary definitions, and comprehension checks.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D5A43]">
          <span>Open Reading</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </button>

      {/* Option 2: Vocabulary */}
      <button
        type="button"
        onClick={() => onSelectMode('vocabulary')}
        className="text-left bg-white border border-[#E5E2DA] hover:border-[#2D5A43] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors cursor-pointer group"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E5E2DA] flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#2D5A43]" />
            </div>
            <span className="font-mono text-xs tabular-nums text-[#6B675E]">
              {masteredVocabCount} / {VOCAB_CARDS.length} mastered
            </span>
          </div>
          <h2 className="font-sans text-2xl font-bold text-[#18221D]">Vocabulary</h2>
          <p className="text-sm text-[#5C5A52] leading-relaxed">
            Practice daily vocabulary flashcards across Beginner, Intermediate, and Advanced levels
            with IPA phonetics, audio pronunciation, and self-rating.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D5A43]">
          <span>Open Vocabulary</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </button>

      {/* Option 3: Oscar Jones Series (External Link) */}
      <a
        href="https://oscar-jones-nbqy.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-left bg-white border border-[#E5E2DA] hover:border-[#2D5A43] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors cursor-pointer group"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E5E2DA] flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-[#2D5A43]" />
            </div>
            <span className="text-xs font-medium text-[#6B675E]">External Series</span>
          </div>
          <h2 className="font-sans text-2xl font-bold text-[#18221D]">Oscar Jones Series</h2>
          <p className="text-sm text-[#5C5A52] leading-relaxed">
            Continue your English reading journey directly with the Oscar Jones story series on its
            dedicated companion site.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D5A43]">
          <span>Go to Oscar Jones Series</span>
          <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </a>

      {/* Option 4: Grammar (20 lessons) */}
      <button
        type="button"
        onClick={() => onSelectMode('grammar')}
        className="text-left bg-white border border-[#E5E2DA] hover:border-[#2D5A43] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors cursor-pointer group"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E5E2DA] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#2D5A43]" />
            </div>
            <span className="font-mono text-xs tabular-nums text-[#6B675E]">
              {completedGrammarIds.length} / {GRAMMAR_LESSONS.length} lessons
            </span>
          </div>
          <h2 className="font-sans text-2xl font-bold text-[#18221D]">Grammar (20 lessons)</h2>
          <p className="text-sm text-[#5C5A52] leading-relaxed">
            Step through 20 clear grammar lessons from articles and tenses to modals, conditionals,
            and punctuation precision with quick checks.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D5A43]">
          <span>Open Grammar</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </button>
    </div>
  );
};
