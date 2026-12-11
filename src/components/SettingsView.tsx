import React, { useState } from 'react';
import { BookOpen, Check, Languages, RotateCcw, Volume2 } from 'lucide-react';
import { TRANSLATION_LANGUAGES, UI_STRINGS } from '../data/uiTranslations';
import { VOCAB_CARDS } from '../data/vocabData';
import { AppSettings, TranslationLang } from '../types';
import { speakEnglish } from '../utils/speech';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onResetAllProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetAllProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const ui =
    settings.showDirectTranslations && settings.localizeUi
      ? UI_STRINGS[settings.translationLang]
      : UI_STRINGS.en;
  const previewCard = VOCAB_CARDS.find((c) => c.id === 'int-1') ?? VOCAB_CARDS[0];
  const activeLangMeta = TRANSLATION_LANGUAGES.find((l) => l.code === settings.translationLang)!;

  return (
    <div className="space-y-10 max-w-5xl">
      {/* Header */}
      <div className="space-y-2 pb-6 border-b border-[#E5E2DA]">
        <h2 className="font-sans text-3xl font-bold text-[#18221D]">{ui.settingsTitle}</h2>
        <p className="text-base text-[#5C5A52] max-w-2xl leading-relaxed">
          Choose English-only definitions (no direct translation) or enable direct Korean, Japanese,
          German, or Spanish translations, and customize daily study pacing.
        </p>
      </div>

      {/* Direct Translation Mode & Language Picker */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Languages className="w-5 h-5 text-[#2D5A43]" />
            <h3 className="font-sans text-xl font-bold text-[#18221D]">
              {ui.directTranslationLabel}
            </h3>
          </div>
          <span className="text-xs font-medium text-[#6B675E]">
            Active:{' '}
            {settings.showDirectTranslations
              ? `${activeLangMeta.englishName} (${activeLangMeta.nativeName})`
              : 'No Direct Translation (English Definition Only)'}
          </span>
        </div>

        {/* Option 1: No Direct Translation (Just English Definition) */}
        <button
          type="button"
          onClick={() =>
            onUpdateSettings({
              showDirectTranslations: false,
              localizeUi: false,
            })
          }
          className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
            !settings.showDirectTranslations
              ? 'bg-white border-[#2D5A43] ring-1 ring-[#2D5A43]'
              : 'bg-white border-[#E5E2DA] hover:border-[#C5BFB2]'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E5E2DA] flex items-center justify-center shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5 text-[#2D5A43]" />
            </div>
            <div>
              <p className="font-sans text-lg font-bold text-[#18221D]">
                No Direct Translation — English Definition Only
              </p>
              <p className="text-sm text-[#5C5A52] mt-1 leading-relaxed">
                Practice full immersion using only English definitions, phonetics, and example
                sentences with all native translations hidden.
              </p>
            </div>
          </div>
          {!settings.showDirectTranslations && (
            <span className="w-6 h-6 rounded-full bg-[#2D5A43] text-white flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </span>
          )}
        </button>

        {/* Options 2–5: Direct Korean, Japanese, German, Spanish */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRANSLATION_LANGUAGES.map((lang) => {
            const isSelected =
              settings.showDirectTranslations && settings.translationLang === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    translationLang: lang.code as TranslationLang,
                    showDirectTranslations: true,
                  })
                }
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-white border-[#2D5A43] ring-1 ring-[#2D5A43]'
                    : 'bg-white border-[#E5E2DA] hover:border-[#C5BFB2]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-[#6B675E]">{lang.shortCode}</p>
                    <p className="font-sans text-xl font-bold text-[#18221D] mt-1">
                      {lang.nativeName}
                    </p>
                    <p className="text-xs text-[#5C5A52] font-medium mt-0.5">
                      {lang.englishName}
                    </p>
                  </div>
                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-[#2D5A43] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#5C5A52] leading-relaxed border-t border-[#F0EDE6] pt-3">
                  {lang.sampleGreeting}
                </p>
              </button>
            );
          })}
        </div>

        {/* Live Card Preview */}
        <div className="bg-white border border-[#E5E2DA] rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F0EDE6]">
            <div className="text-xs text-[#6B675E] font-medium">
              <span>Live Flashcard Back Preview</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span className="text-[#2D5A43] font-semibold">
                {settings.showDirectTranslations
                  ? `${activeLangMeta.englishName} (${activeLangMeta.nativeName})`
                  : 'English Definition Only'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => speakEnglish(previewCard.word, settings.speechRate)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D5A43] hover:underline cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Test Audio ({settings.speechRate}x)</span>
            </button>
          </div>

          <div
            className={`grid grid-cols-1 ${
              settings.showDirectTranslations ? 'md:grid-cols-2' : ''
            } gap-6 items-start`}
          >
            <div className="space-y-1.5">
              <p className="font-serif text-2xl font-bold text-[#18221D]">{previewCard.word}</p>
              <p className="text-xs font-semibold text-[#6B675E]">English Definition</p>
              <p className="text-sm text-[#353D38]">{previewCard.definition}</p>
              <p className="font-sans text-sm italic text-[#5C5A52]">“{previewCard.example}”</p>
            </div>
            {settings.showDirectTranslations && (
              <div className="space-y-1.5 md:border-l md:border-[#F0EDE6] md:pl-6">
                <p className="text-xs font-semibold text-[#2D5A43]">
                  {activeLangMeta.nativeName} Translation
                </p>
                <p className="text-lg font-bold text-[#18221D]">
                  {previewCard.translations[settings.translationLang].meaning}
                </p>
                <p className="text-sm text-[#5C5A52]">
                  {previewCard.translations[settings.translationLang].exampleTranslation}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Display & Study Preferences */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Translation Toggles */}
        <div className="bg-white border border-[#E5E2DA] rounded-2xl p-6 space-y-5">
          <h3 className="font-sans text-lg font-bold text-[#18221D]">Translation Display</h3>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <span className="text-sm text-[#353D38] leading-snug">
              {ui.showTranslationsToggle}
            </span>
            <input
              type="checkbox"
              checked={settings.showDirectTranslations}
              onChange={(e) =>
                onUpdateSettings({
                  showDirectTranslations: e.target.checked,
                  ...(e.target.checked ? {} : { localizeUi: false }),
                })
              }
              className="mt-0.5 h-4 w-4 accent-[#2D5A43] shrink-0"
            />
          </label>

          <label
            className={`flex items-start justify-between gap-4 pt-4 border-t border-[#F0EDE6] ${
              settings.showDirectTranslations ? 'cursor-pointer' : 'opacity-45 cursor-not-allowed'
            }`}
          >
            <span className="text-sm text-[#353D38] leading-snug">{ui.localizeUiToggle}</span>
            <input
              type="checkbox"
              disabled={!settings.showDirectTranslations}
              checked={settings.showDirectTranslations && settings.localizeUi}
              onChange={(e) => onUpdateSettings({ localizeUi: e.target.checked })}
              className="mt-0.5 h-4 w-4 accent-[#2D5A43] shrink-0"
            />
          </label>

          <label className="flex items-start justify-between gap-4 cursor-pointer pt-4 border-t border-[#F0EDE6]">
            <span className="text-sm text-[#353D38] leading-snug">
              Show phonetic transcription (IPA) on flashcards
            </span>
            <input
              type="checkbox"
              checked={settings.showPhonetics}
              onChange={(e) => onUpdateSettings({ showPhonetics: e.target.checked })}
              className="mt-0.5 h-4 w-4 accent-[#2D5A43] shrink-0"
            />
          </label>
        </div>

        {/* Daily Pacing & Audio */}
        <div className="bg-white border border-[#E5E2DA] rounded-2xl p-6 space-y-5">
          <h3 className="font-sans text-lg font-bold text-[#18221D]">Daily Goal &amp; Audio</h3>

          <div className="space-y-2">
            <p className="text-sm text-[#353D38]">Daily vocabulary card goal</p>
            <div className="inline-flex items-center p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA]">
              {([10, 15, 20] as const).map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => onUpdateSettings({ dailyGoal: goal })}
                  className={`px-4 py-1.5 text-xs font-mono tabular-nums font-semibold rounded-md transition-colors cursor-pointer ${
                    settings.dailyGoal === goal
                      ? 'bg-white text-[#18221D] shadow-xs'
                      : 'text-[#5C5A52] hover:text-[#18221D]'
                  }`}
                >
                  {goal} cards
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-[#F0EDE6]">
            <p className="text-sm text-[#353D38]">Spoken pronunciation speed</p>
            <div className="inline-flex items-center p-1 bg-[#F1EFE9] rounded-lg border border-[#E5E2DA]">
              {([0.8, 1.0, 1.15] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onUpdateSettings({ speechRate: rate })}
                  className={`px-4 py-1.5 text-xs font-mono tabular-nums font-semibold rounded-md transition-colors cursor-pointer ${
                    settings.speechRate === rate
                      ? 'bg-white text-[#18221D] shadow-xs'
                      : 'text-[#5C5A52] hover:text-[#18221D]'
                  }`}
                >
                  {rate === 0.8 ? '0.8x Slow' : rate === 1.0 ? '1.0x Clear' : '1.15x Crisp'}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-start justify-between gap-4 cursor-pointer pt-4 border-t border-[#F0EDE6]">
            <span className="text-sm text-[#353D38] leading-snug">
              Auto-play English word when flipping a flashcard
            </span>
            <input
              type="checkbox"
              checked={settings.autoPlayAudio}
              onChange={(e) => onUpdateSettings({ autoPlayAudio: e.target.checked })}
              className="mt-0.5 h-4 w-4 accent-[#2D5A43] shrink-0"
            />
          </label>
        </div>
      </section>

      {/* Progress Reset */}
      <section className="bg-white border border-[#E5E2DA] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-sans text-base font-bold text-[#18221D]">Reset Study Progress</h3>
          <p className="text-xs text-[#6B675E] mt-1">
            Clears flashcard mastery ratings, completed readings, and lesson checkboxes. Free-writing
            entries stay safe.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {resetDone && (
            <span className="text-xs font-semibold text-[#2D5A43]">Progress cleared</span>
          )}
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-semibold text-[#5C5A52] bg-[#F1EFE9] rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                  setResetDone(true);
                  setTimeout(() => setResetDone(false), 2500);
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#DC2626] rounded-lg cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#18221D] bg-white border border-[#DEDAD0] hover:bg-[#FAF9F6] rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
