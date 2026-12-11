import React, { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { TRANSLATION_LANGUAGES, UI_STRINGS } from '../data/uiTranslations';
import { AppSection, AppSettings } from '../types';

interface OverviewViewProps {
  settings: AppSettings;
  onNavigate: (section: AppSection) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ settings, onNavigate }) => {
  const [coverImgError, setCoverImgError] = useState(false);

  const ui =
    settings.showDirectTranslations && settings.localizeUi
      ? UI_STRINGS[settings.translationLang]
      : UI_STRINGS.en;
  const activeLangMeta = TRANSLATION_LANGUAGES.find((l) => l.code === settings.translationLang)!;

  return (
    <section className="font-sans grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left Column: Clean Unboxed Explanation (Pure Raleway, No Serif) */}
      <div className="md:col-span-7 space-y-5">
        <div className="text-xs font-semibold text-[#065F46] tracking-wide">
          <span>The Bear English</span>
          <span aria-hidden="true" className="mx-2 text-[#9CA3AF]">
            ·
          </span>
          <span>
            {settings.showDirectTranslations
              ? `Direct ${activeLangMeta.englishName} (${activeLangMeta.nativeName})`
              : 'English Definitions Only'}
          </span>
        </div>

        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111827] leading-[1.2] [text-wrap:balance]">
          {ui.heroHeading}
        </h1>

        <div className="border-t border-[#E5E2DA] pt-4 space-y-3 text-sm sm:text-[15px] text-[#374151] leading-relaxed max-w-2xl">
          <p>
            The Bear English is a calm study space built around steady daily practice. Open{' '}
            <strong className="font-semibold text-[#111827]">English</strong> to explore guided
            Reading passages, daily Beginner–Advanced Vocabulary flashcards, the Oscar Jones Series,
            or 20 structured Grammar lessons.
          </p>
          <p>
            Visit <strong className="font-semibold text-[#111827]">Writing</strong> to work through
            20 step-by-step composition lessons or write freely in your own notebook. In{' '}
            <strong className="font-semibold text-[#111827]">Settings</strong>, choose between
            English-only definitions or direct Korean, Japanese, German, and Spanish translations.
          </p>
        </div>

        <div className="border-t border-[#E5E2DA] pt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('english')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#064E3B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open English</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('writing')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#111827] bg-white border border-[#DEDAD0] hover:bg-[#F5F3EE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Writing</span>
          </button>
        </div>
      </div>

      {/* Right Column: Framed Cover Illustration */}
      <div className="md:col-span-5">
        <div className="bg-[#E5E2DC] p-2.5 sm:p-3 rounded-xl max-w-[300px] lg:max-w-[320px] xl:max-w-[350px] w-full mx-auto">
          <div className="rounded-[3px] overflow-hidden bg-white aspect-[2/3] w-full">
            {!coverImgError ? (
              <img
                src="/assets/aistudio/image_384ea015.png"
                alt="Countryside railway station, hills, and brick bookshop illustration for The Bear English"
                referrerPolicy="no-referrer"
                onError={() => setCoverImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-gradient-to-br from-[#F4F1EA] to-[#E6E0D3]">
                <BookOpen className="w-7 h-7 text-[#065F46]" />
                <p className="font-sans text-base font-bold text-[#111827]">The Bear English</p>
                <p className="text-xs text-[#5C5A52]">Reading, Vocabulary, Grammar &amp; Writing</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
