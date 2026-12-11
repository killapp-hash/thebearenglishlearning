import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FilePlus2,
  PenLine,
  Save,
  Trash2,
  Volume2,
} from 'lucide-react';
import { TRANSLATION_LANGUAGES, UI_STRINGS } from '../data/uiTranslations';
import { WRITING_LESSONS } from '../data/writingLessonsData';
import {
  AppSettings,
  FreeWritingEntry,
  LessonProgressEntry,
  WritingMode,
  WritingStage,
} from '../types';
import { speakEnglish } from '../utils/speech';

interface WritingStudioProps {
  settings: AppSettings;
  mode: WritingMode;
  onChangeMode: (mode: WritingMode) => void;
  lessonProgress: Record<number, LessonProgressEntry>;
  onUpdateLessonProgress: (lessonId: number, entry: LessonProgressEntry) => void;
  freeEntries: FreeWritingEntry[];
  onSaveFreeEntry: (entry: FreeWritingEntry) => void;
  onDeleteFreeEntry: (id: string) => void;
}

const STAGES: WritingStage[] = [
  'Sentence Foundations',
  'Tenses & Precision',
  'Paragraph Architecture',
  'Voice, Tone & Persuasion',
];

const FREE_PROMPTS = [
  'A quiet place where you think best',
  'One small habit that changed your week',
  'A letter to yourself six months from now',
  'A favorite meal described through all five senses',
];

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function countSentences(text: string): number {
  const matches = text.trim().match(/[^.!?]+[.!?]+/g);
  return matches ? matches.length : text.trim() ? 1 : 0;
}

export const WritingStudio: React.FC<WritingStudioProps> = ({
  settings,
  mode,
  onChangeMode,
  lessonProgress,
  onUpdateLessonProgress,
  freeEntries,
  onSaveFreeEntry,
  onDeleteFreeEntry,
}) => {
  const [activeLessonId, setActiveLessonId] = useState<number>(1);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Free writing editor state
  const [selectedFreeId, setSelectedFreeId] = useState<string>(freeEntries[0]?.id ?? 'new');
  const [freeTitle, setFreeTitle] = useState<string>(freeEntries[0]?.title ?? '');
  const [freePromptTopic, setFreePromptTopic] = useState<string>(
    freeEntries[0]?.promptTopic ?? ''
  );
  const [freeContent, setFreeContent] = useState<string>(freeEntries[0]?.content ?? '');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const lessonStageRef = useRef<HTMLDivElement>(null);
  const freeDeskRef = useRef<HTMLDivElement>(null);

  const handleSelectLesson = (id: number) => {
    setActiveLessonId(id);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        lessonStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  };

  const ui = settings.localizeUi ? UI_STRINGS[settings.translationLang] : UI_STRINGS.en;
  const activeLangMeta = TRANSLATION_LANGUAGES.find((l) => l.code === settings.translationLang)!;

  const activeLesson =
    WRITING_LESSONS.find((l) => l.id === activeLessonId) ?? WRITING_LESSONS[0];
  const currentEntry: LessonProgressEntry = lessonProgress[activeLesson.id] ?? {
    draft: '',
    completed: false,
    checkedItems: [],
    updatedAt: '',
  };

  const completedCount = useMemo(
    () => WRITING_LESSONS.filter((l) => lessonProgress[l.id]?.completed).length,
    [lessonProgress]
  );

  const triggerSavedNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2200);
  };

  const handleDraftChange = (value: string) => {
    onUpdateLessonProgress(activeLesson.id, {
      ...currentEntry,
      draft: value,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleChecklist = (idx: number) => {
    const exists = currentEntry.checkedItems.includes(idx);
    const updated = exists
      ? currentEntry.checkedItems.filter((i) => i !== idx)
      : [...currentEntry.checkedItems, idx];
    onUpdateLessonProgress(activeLesson.id, {
      ...currentEntry,
      checkedItems: updated,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleComplete = () => {
    onUpdateLessonProgress(activeLesson.id, {
      ...currentEntry,
      completed: !currentEntry.completed,
      updatedAt: new Date().toISOString(),
    });
    triggerSavedNotice(!currentEntry.completed ? 'Lesson marked complete' : 'Lesson reopened');
  };

  // Free writing handlers
  const handleSelectFreeEntry = (entry: FreeWritingEntry) => {
    setSelectedFreeId(entry.id);
    setFreeTitle(entry.title);
    setFreePromptTopic(entry.promptTopic);
    setFreeContent(entry.content);
    setConfirmDeleteId(null);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        freeDeskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  };

  const handleNewFreeEntry = () => {
    setSelectedFreeId('new');
    setFreeTitle('');
    setFreePromptTopic('');
    setFreeContent('');
    setConfirmDeleteId(null);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        freeDeskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  };

  const handleSaveFree = () => {
    const now = new Date().toISOString();
    const id = selectedFreeId === 'new' ? `free-${Date.now()}` : selectedFreeId;
    const existing = freeEntries.find((e) => e.id === id);
    const entry: FreeWritingEntry = {
      id,
      title: freeTitle.trim() || 'Untitled Entry',
      promptTopic: freePromptTopic.trim(),
      content: freeContent,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    onSaveFreeEntry(entry);
    setSelectedFreeId(id);
    triggerSavedNotice('Writing saved to notebook');
  };

  const handleDownloadTxt = () => {
    const title = freeTitle.trim() || 'The Bear English - Writing';
    const body = `${title}\n${freePromptTopic ? `Topic: ${freePromptTopic}\n` : ''}\n${freeContent}`;
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const lessonTranslation = activeLesson.translations[settings.translationLang];

  return (
    <div className="space-y-8">
      {/* Mode Switcher: 20 Structured Lessons vs Write Your Own */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E5E2DA]">
        <div className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA] w-full sm:w-auto self-start">
          <button
            type="button"
            onClick={() => onChangeMode('lessons')}
            className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-0 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'lessons'
                ? 'bg-white text-[#18221D] shadow-xs'
                : 'text-[#5C5A52] hover:text-[#18221D]'
            }`}
          >
            {ui.structuredLessonsTab}
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('freewrite')}
            className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-0 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'freewrite'
                ? 'bg-white text-[#18221D] shadow-xs'
                : 'text-[#5C5A52] hover:text-[#18221D]'
            }`}
          >
            {ui.freeWriteTab}
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#5C5A52] font-medium">
          {savedNotice && <span className="text-[#2D5A43] font-semibold">{savedNotice}</span>}
          {mode === 'lessons' ? (
            <span className="font-mono tabular-nums">
              {completedCount} / {WRITING_LESSONS.length} lessons completed
            </span>
          ) : (
            <span className="font-mono tabular-nums">
              {freeEntries.length} saved {freeEntries.length === 1 ? 'entry' : 'entries'}
            </span>
          )}
        </div>
      </div>

      {mode === 'lessons' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 20 Lessons Index */}
          <aside className="lg:col-span-4 bg-white border border-[#E5E2DA] rounded-2xl p-4 sm:p-5 space-y-5 max-h-[260px] lg:max-h-[780px] overflow-y-auto">
            {STAGES.map((stage) => {
              const stageLessons = WRITING_LESSONS.filter((l) => l.stage === stage);
              return (
                <div key={stage} className="space-y-2">
                  <h4 className="text-xs font-bold text-[#6B675E] px-2">{stage}</h4>
                  <div className="space-y-1">
                    {stageLessons.map((lesson) => {
                      const progress = lessonProgress[lesson.id];
                      const isSelected = lesson.id === activeLesson.id;
                      const isDone = progress?.completed;
                      const hasDraft = Boolean(progress?.draft?.trim());

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => handleSelectLesson(lesson.id)}
                          className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                            isSelected ? 'bg-[#2D5A43]/10' : 'hover:bg-[#FAF9F6]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="font-mono text-xs tabular-nums text-[#6B675E] pt-0.5 shrink-0">
                              {String(lesson.id).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <p
                                className={`text-sm leading-snug ${
                                  isSelected
                                    ? 'font-bold text-[#18221D]'
                                    : 'font-medium text-[#18221D]'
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
                          <span className="shrink-0 pt-0.5">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-[#2D5A43]" />
                            ) : hasDraft ? (
                              <PenLine className="w-3.5 h-3.5 text-[#B45309]" />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </aside>

          {/* Right Column: Active Lesson Workshop */}
          <div
            ref={lessonStageRef}
            className="lg:col-span-8 bg-white border border-[#E5E2DA] rounded-2xl p-6 sm:p-10 space-y-8 scroll-mt-28"
          >
            {/* Lesson Header */}
            <div className="space-y-3 pb-6 border-b border-[#F0EDE6]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B675E] font-medium">
                <div className="flex items-center gap-2">
                  <span className="font-mono tabular-nums">
                    Lesson {String(activeLesson.id).padStart(2, '0')} / 20
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLesson.stage}</span>
                </div>
                {currentEntry.completed && (
                  <span className="text-[#2D5A43] font-semibold">Completed</span>
                )}
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#18221D] leading-tight">
                {activeLesson.title}
              </h2>
              {settings.showDirectTranslations && (
                <p className="text-sm font-medium text-[#2D5A43]">
                  {activeLangMeta.nativeName}: {lessonTranslation.title}
                </p>
              )}
              <p className="font-sans text-base text-[#353D38] leading-relaxed">{activeLesson.objective}</p>
              {settings.showDirectTranslations && (
                <p className="text-sm text-[#5C5A52] leading-relaxed">
                  {lessonTranslation.objective}
                </p>
              )}
            </div>

            {/* Grammar Rule & Pattern Formula */}
            <div className="space-y-4">
              <h3 className="font-sans text-lg font-bold text-[#18221D]">Core Principle</h3>
              <p className="font-sans text-sm sm:text-base text-[#18221D] leading-relaxed">
                {activeLesson.grammarRule}
              </p>
              {settings.showDirectTranslations && (
                <p className="text-sm text-[#5C5A52] leading-relaxed bg-[#FAF9F6] px-4 py-3 rounded-xl border border-[#ECE8DF]">
                  {lessonTranslation.grammarRule}
                </p>
              )}
              <div className="px-4 py-3 bg-[#F6F4EE] border border-[#E5E2DA] rounded-xl">
                <p className="text-xs font-semibold text-[#6B675E] mb-1">Sentence Pattern</p>
                <p className="font-mono text-xs sm:text-sm text-[#18221D]">
                  {activeLesson.patternFormula}
                </p>
              </div>
            </div>

            {/* Before & After Model Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl space-y-2">
                <p className="text-xs font-semibold text-[#92400E]">Before (Needs Revision)</p>
                <p className="text-sm text-[#5C5A52] leading-relaxed italic font-serif">
                  “{activeLesson.exampleBefore}”
                </p>
              </div>
              <div className="p-5 bg-[#FAF9F6] border border-[#2D5A43]/35 rounded-xl space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#2D5A43]">After (Clear Craft)</p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(activeLesson.exampleAfter, settings.speechRate)}
                    className="p-1 text-[#2D5A43] hover:bg-white rounded-md cursor-pointer"
                    aria-label="Listen to model sentence"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm text-[#18221D] leading-relaxed font-serif font-medium">
                  “{activeLesson.exampleAfter}”
                </p>
              </div>
            </div>

            {/* Practice Prompt & Writing Pad */}
            <div className="space-y-4 pt-4 border-t border-[#F0EDE6]">
              <div className="space-y-1.5">
                <h3 className="font-sans text-lg font-bold text-[#18221D]">Your Practice Prompt</h3>
                <p className="font-sans text-sm sm:text-base text-[#18221D] font-medium leading-relaxed">
                  {activeLesson.prompt}
                </p>
                {settings.showDirectTranslations && (
                  <p className="text-sm text-[#5C5A52]">{lessonTranslation.prompt}</p>
                )}
              </div>

              <textarea
                value={currentEntry.draft}
                onChange={(e) => handleDraftChange(e.target.value)}
                rows={6}
                placeholder="Write your practice response here in English..."
                className="w-full rounded-xl border border-[#DEDAD0] bg-[#FAF9F6] focus:bg-white focus:border-[#2D5A43] focus:outline-none p-4 sm:p-5 text-base text-[#18221D] leading-relaxed resize-y"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B675E]">
                <div className="flex items-center gap-3 font-mono tabular-nums">
                  <span>{countWords(currentEntry.draft)} words</span>
                  <span aria-hidden="true">·</span>
                  <span>{countSentences(currentEntry.draft)} sentences</span>
                </div>
                <button
                  type="button"
                  disabled={!currentEntry.draft.trim()}
                  onClick={() => speakEnglish(currentEntry.draft, settings.speechRate)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2D5A43] bg-[#2D5A43]/8 hover:bg-[#2D5A43]/15 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Read My Draft Aloud</span>
                </button>
              </div>

              {/* Self-Check Rubric */}
              <div className="p-5 bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl space-y-3">
                <p className="text-xs font-bold text-[#18221D]">Self-Review Checklist</p>
                <div className="space-y-2">
                  {activeLesson.checklist.map((item, idx) => {
                    const checked = currentEntry.checkedItems.includes(idx);
                    return (
                      <label
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#353D38] cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleChecklist(idx)}
                          className="mt-1 h-4 w-4 accent-[#2D5A43] rounded"
                        />
                        <span className={checked ? 'line-through text-[#6B675E]' : ''}>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#F0EDE6]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeLesson.id <= 1}
                  onClick={() => handleSelectLesson(Math.max(1, activeLesson.id - 1))}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev Lesson</span>
                </button>
                <button
                  type="button"
                  disabled={activeLesson.id >= WRITING_LESSONS.length}
                  onClick={() =>
                    handleSelectLesson(Math.min(WRITING_LESSONS.length, activeLesson.id + 1))
                  }
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] disabled:opacity-40 cursor-pointer"
                >
                  <span>Next Lesson</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => triggerSavedNotice('Draft saved automatically')}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] rounded-lg hover:bg-[#FAF9F6] cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{ui.saveDraft}</span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleComplete}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] sm:min-h-0 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    currentEntry.completed
                      ? 'bg-[#2D5A43]/12 text-[#2D5A43]'
                      : 'bg-[#2D5A43] text-white hover:bg-[#234734]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {currentEntry.completed ? 'Completed' : ui.markComplete}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* WRITE YOUR OWN NOTEBOOK */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Saved Writings & Starter Ideas */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E5E2DA] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-lg font-bold text-[#18221D]">Your Notebook</h3>
                <button
                  type="button"
                  onClick={handleNewFreeEntry}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2D5A43] hover:bg-[#234734] rounded-lg transition-colors cursor-pointer"
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  <span>New Entry</span>
                </button>
              </div>

              {freeEntries.length === 0 ? (
                <p className="text-sm text-[#6B675E] py-4">
                  No saved writings yet. Start writing your own piece on the right and click Save
                  Entry.
                </p>
              ) : (
                <div className="divide-y divide-[#F0EDE6] max-h-[380px] overflow-y-auto">
                  {freeEntries.map((entry) => {
                    const isSelected = entry.id === selectedFreeId;
                    return (
                      <div
                        key={entry.id}
                        className={`py-3 px-2.5 rounded-lg transition-colors ${
                          isSelected ? 'bg-[#2D5A43]/8' : 'hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleSelectFreeEntry(entry)}
                            className="text-left flex-1 min-w-0 cursor-pointer"
                          >
                            <p className="text-sm font-semibold text-[#18221D] truncate">
                              {entry.title}
                            </p>
                            <p className="text-xs text-[#6B675E] mt-0.5 font-mono tabular-nums">
                              {countWords(entry.content)} words ·{' '}
                              {new Date(entry.updatedAt).toLocaleDateString()}
                            </p>
                          </button>
                          {confirmDeleteId === entry.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteFreeEntry(entry.id);
                                if (selectedFreeId === entry.id) {
                                  handleNewFreeEntry();
                                }
                              }}
                              className="text-xs font-semibold text-[#DC2626] hover:underline shrink-0 cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(entry.id)}
                              className="p-1 text-[#8A857B] hover:text-[#DC2626] rounded cursor-pointer"
                              aria-label={`Delete ${entry.title}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Optional Inspiration Prompts */}
            <div className="bg-white border border-[#E5E2DA] rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-[#6B675E]">Optional Starter Ideas</h4>
              <div className="space-y-2">
                {FREE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setFreePromptTopic(prompt);
                      if (!freeTitle.trim()) {
                        setFreeTitle(prompt);
                      }
                    }}
                    className="w-full text-left text-xs text-[#353D38] hover:text-[#2D5A43] py-1.5 px-2.5 rounded-lg hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    + {prompt}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Column: Free-Writing Desk */}
          <div
            ref={freeDeskRef}
            className="lg:col-span-8 bg-white border border-[#E5E2DA] rounded-2xl p-6 sm:p-10 space-y-6 scroll-mt-28"
          >
            <div className="space-y-4">
              <input
                type="text"
                value={freeTitle}
                onChange={(e) => setFreeTitle(e.target.value)}
                placeholder="Title of your writing..."
                className="w-full font-sans text-2xl sm:text-3xl font-bold text-[#18221D] placeholder:text-[#9D988E] focus:outline-none border-b border-transparent focus:border-[#DEDAD0] pb-2"
              />
              <input
                type="text"
                value={freePromptTopic}
                onChange={(e) => setFreePromptTopic(e.target.value)}
                placeholder="Optional theme, topic, or personal goal..."
                className="w-full text-sm text-[#5C5A52] placeholder:text-[#9D988E] focus:outline-none"
              />
            </div>

            <textarea
              value={freeContent}
              onChange={(e) => setFreeContent(e.target.value)}
              rows={13}
              placeholder="Write freely in English—essays, journal reflections, short stories, or practice paragraphs using today's vocabulary words..."
              className="w-full rounded-xl border border-[#DEDAD0] bg-[#FAF9F6] focus:bg-white focus:border-[#2D5A43] focus:outline-none p-5 text-base text-[#18221D] leading-[1.8] resize-y"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#F0EDE6]">
              <div className="flex items-center gap-3 text-xs text-[#6B675E] font-mono tabular-nums">
                <span>{countWords(freeContent)} words</span>
                <span aria-hidden="true">·</span>
                <span>{countSentences(freeContent)} sentences</span>
                <span aria-hidden="true">·</span>
                <span>{freeContent.length} chars</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!freeContent.trim()}
                  onClick={() => speakEnglish(freeContent, settings.speechRate)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] hover:bg-[#FAF9F6] disabled:opacity-40 rounded-lg cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Read Aloud</span>
                </button>
                <button
                  type="button"
                  disabled={!freeContent.trim()}
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] hover:bg-[#FAF9F6] disabled:opacity-40 rounded-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export .txt</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveFree}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2D5A43] hover:bg-[#234734] rounded-lg transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Entry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
