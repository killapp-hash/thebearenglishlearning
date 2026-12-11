import React, { useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { GRAMMAR_LESSONS } from '../data/grammarLessonsData';
import { TRANSLATION_LANGUAGES } from '../data/uiTranslations';
import { AppSettings } from '../types';
import { speakEnglish } from '../utils/speech';

interface GrammarStudioProps {
  settings: AppSettings;
  completedGrammarIds: number[];
  onToggleGrammarComplete: (id: number) => void;
}

const UNITS = [
  'Parts of Speech & Core Clause',
  'Verb Tenses & Time',
  'Prepositions, Modals & Structure',
  'Complex Sentences & Precision',
];

export const GrammarStudio: React.FC<GrammarStudioProps> = ({
  settings,
  completedGrammarIds,
  onToggleGrammarComplete,
}) => {
  const [activeId, setActiveId] = useState<number>(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const lessonStageRef = useRef<HTMLDivElement>(null);

  const handleSelectLesson = (id: number) => {
    setActiveId(id);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        lessonStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  };

  const activeLesson = GRAMMAR_LESSONS.find((l) => l.id === activeId) ?? GRAMMAR_LESSONS[0];
  const activeLangMeta = TRANSLATION_LANGUAGES.find((l) => l.code === settings.translationLang)!;
  const translation = activeLesson.translations[settings.translationLang];

  const isCompleted = completedGrammarIds.includes(activeLesson.id);
  const chosenOption = selectedAnswers[activeLesson.id];
  const isAnswered = chosenOption !== undefined;
  const isCorrect = chosenOption === activeLesson.quickCheck.correctIndex;

  const completedCount = useMemo(
    () => GRAMMAR_LESSONS.filter((l) => completedGrammarIds.includes(l.id)).length,
    [completedGrammarIds]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Sidebar: 20 Grammar Lessons */}
      <aside className="lg:col-span-4 bg-white border border-[#E5E2DA] rounded-2xl p-4 sm:p-5 space-y-5 max-h-[260px] lg:max-h-[780px] overflow-y-auto">
        <div className="flex items-center justify-between px-2 pb-2 border-b border-[#F0EDE6]">
          <span className="text-xs font-bold text-[#18221D]">Grammar Curriculum</span>
          <span className="font-mono text-xs tabular-nums text-[#2D5A43] font-semibold">
            {completedCount} / {GRAMMAR_LESSONS.length}
          </span>
        </div>

        {UNITS.map((unit) => {
          const lessons = GRAMMAR_LESSONS.filter((l) => l.unit === unit);
          return (
            <div key={unit} className="space-y-1.5">
              <h4 className="text-xs font-bold text-[#6B675E] px-2">{unit}</h4>
              <div className="space-y-1">
                {lessons.map((lesson) => {
                  const selected = lesson.id === activeLesson.id;
                  const done = completedGrammarIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(lesson.id)}
                      className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                        selected ? 'bg-[#2D5A43]/10' : 'hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="font-mono text-xs tabular-nums text-[#6B675E] pt-0.5 shrink-0">
                          {String(lesson.id).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-sm leading-snug ${
                              selected ? 'font-bold text-[#18221D]' : 'font-medium text-[#18221D]'
                            }`}
                          >
                            {lesson.title}
                          </p>
                          {settings.showDirectTranslations && (
                            <p className="text-xs text-[#6B675E] truncate mt-0.5">
                              {lesson.translations[settings.translationLang].title}
                            </p>
                          )}
                        </div>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-[#2D5A43] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </aside>

      {/* Right Stage: Active Grammar Lesson */}
      <div
        ref={lessonStageRef}
        className="lg:col-span-8 bg-white border border-[#E5E2DA] rounded-2xl p-6 sm:p-10 space-y-7 scroll-mt-28"
      >
        <div className="space-y-3 pb-6 border-b border-[#F0EDE6]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B675E] font-medium">
            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums">
                Grammar {String(activeLesson.id).padStart(2, '0')} / 20
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeLesson.unit}</span>
            </div>
            {isCompleted && <span className="text-[#2D5A43] font-semibold">Completed</span>}
          </div>

          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#18221D] leading-tight">
            {activeLesson.title}
          </h2>
          {settings.showDirectTranslations && (
            <p className="text-sm font-medium text-[#2D5A43]">
              {activeLangMeta.nativeName}: {translation.title}
            </p>
          )}
          <p className="text-base text-[#353D38] leading-relaxed">{activeLesson.summary}</p>
          {settings.showDirectTranslations && (
            <p className="text-sm text-[#5C5A52]">{translation.summary}</p>
          )}
        </div>

        {/* Formula & Explanation */}
        <div className="space-y-4">
          <div className="px-4 py-3.5 bg-[#F6F4EE] border border-[#E5E2DA] rounded-xl">
            <p className="text-xs font-semibold text-[#6B675E] mb-1">Grammar Pattern</p>
            <p className="font-mono text-xs sm:text-sm text-[#18221D]">{activeLesson.formula}</p>
          </div>

          <p className="font-classic text-sm sm:text-base text-[#18221D] leading-[1.8]">
            {activeLesson.explanation}
          </p>

          {settings.showDirectTranslations && (
            <p className="text-sm text-[#5C5A52] leading-relaxed bg-[#FAF9F6] px-4 py-3 rounded-xl border border-[#ECE8DF]">
              {translation.explanation}
            </p>
          )}
        </div>

        {/* Examples with Spoken Audio */}
        <div className="space-y-3">
          <h3 className="font-sans text-base font-bold text-[#18221D]">Examples</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeLesson.examples.map((ex, i) => (
              <div
                key={i}
                className="p-4 bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-classic text-sm text-[#18221D] leading-relaxed">
                    “{ex.sentence}”
                  </p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(ex.sentence, settings.speechRate)}
                    className="p-1.5 text-[#2D5A43] hover:bg-white rounded-md shrink-0 cursor-pointer"
                    aria-label={`Listen to example ${i + 1}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-[#6B675E]">{ex.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Practice Check */}
        <div className="p-5 bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl space-y-3">
          <p className="text-xs font-bold text-[#6B675E]">Quick Check</p>
          <p className="text-sm font-bold text-[#18221D]">{activeLesson.quickCheck.prompt}</p>
          <div className="space-y-2">
            {activeLesson.quickCheck.options.map((opt, idx) => {
              const picked = chosenOption === idx;
              const correctChoice = isAnswered && idx === activeLesson.quickCheck.correctIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setSelectedAnswers((prev) => ({ ...prev, [activeLesson.id]: idx }))
                  }
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                    correctChoice
                      ? 'bg-[#2D5A43]/10 border-[#2D5A43] text-[#18221D] font-semibold'
                      : picked && !isCorrect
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
            <p
              className={`text-xs font-semibold pt-1 ${
                isCorrect ? 'text-[#2D5A43]' : 'text-[#B45309]'
              }`}
            >
              {isCorrect ? 'Correct — ' : 'Review — '}
              {activeLesson.quickCheck.explanation}
            </p>
          )}
        </div>

        {/* Lesson Footer Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F0EDE6]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeLesson.id <= 1}
              onClick={() => handleSelectLesson(Math.max(1, activeLesson.id - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Lesson</span>
            </button>
            <button
              type="button"
              disabled={activeLesson.id >= GRAMMAR_LESSONS.length}
              onClick={() =>
                handleSelectLesson(Math.min(GRAMMAR_LESSONS.length, activeLesson.id + 1))
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] disabled:opacity-40 cursor-pointer"
            >
              <span>Next Lesson</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onToggleGrammarComplete(activeLesson.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#2D5A43]/12 text-[#2D5A43]'
                : 'bg-[#2D5A43] text-white hover:bg-[#234734]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Completed' : 'Mark Grammar Lesson Complete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
