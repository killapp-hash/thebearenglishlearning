import { TranslationLang } from '../types';

export interface LanguageMeta {
  code: TranslationLang;
  englishName: string;
  nativeName: string;
  shortCode: string;
  sampleGreeting: string;
}

export const TRANSLATION_LANGUAGES: LanguageMeta[] = [
  {
    code: 'ko',
    englishName: 'Korean',
    nativeName: '한국어',
    shortCode: 'KO',
    sampleGreeting: '직접 한국어 번역이 켜져 있습니다.',
  },
  {
    code: 'ja',
    englishName: 'Japanese',
    nativeName: '日本語',
    shortCode: 'JA',
    sampleGreeting: '直接の日本語翻訳が有効です。',
  },
  {
    code: 'de',
    englishName: 'German',
    nativeName: 'Deutsch',
    shortCode: 'DE',
    sampleGreeting: 'Direkte deutsche Übersetzungen sind aktiv.',
  },
  {
    code: 'es',
    englishName: 'Spanish',
    nativeName: 'Español',
    shortCode: 'ES',
    sampleGreeting: 'Las traducciones directas al español están activas.',
  },
];

export interface UiStrings {
  navOverview: string;
  navEnglish: string;
  navWriting: string;
  navSettings: string;
  ctaPractice: string;
  heroHeading: string;
  heroBody: string;
  englishTitle: string;
  readingTab: string;
  vocabTab: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  writingTitle: string;
  structuredLessonsTab: string;
  freeWriteTab: string;
  settingsTitle: string;
  settingsSubtitle: string;
  directTranslationLabel: string;
  showTranslationsToggle: string;
  localizeUiToggle: string;
  flipCardHint: string;
  stillLearning: string;
  gotIt: string;
  mastered: string;
  listen: string;
  saveDraft: string;
  markComplete: string;
}

export const UI_STRINGS: Record<'en' | TranslationLang, UiStrings> = {
  en: {
    navOverview: 'Overview',
    navEnglish: 'English',
    navWriting: 'Writing',
    navSettings: 'Settings',
    ctaPractice: 'Daily Deck',
    heroHeading: 'Calm, steady English mastery—one card and paragraph at a time.',
    heroBody:
      'Practice daily vocabulary across Beginner, Intermediate, and Advanced levels, explore guided reading passages, and build clear writing through 20 structured lessons or your own notebook.',
    englishTitle: 'English Study',
    readingTab: 'Reading',
    vocabTab: 'Vocabulary',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    writingTitle: 'Writing Studio',
    structuredLessonsTab: '20 Structured Lessons',
    freeWriteTab: 'Write Your Own',
    settingsTitle: 'Settings & Direct Translations',
    settingsSubtitle:
      'Choose your direct translation language—Korean, Japanese, German, or Spanish—and customize daily study pacing.',
    directTranslationLabel: 'Direct Translation Language',
    showTranslationsToggle: 'Show direct translations on flashcards, reading, and lessons',
    localizeUiToggle: 'Also translate interface headings and buttons',
    flipCardHint: 'Click card or press Space to flip',
    stillLearning: 'Still Learning',
    gotIt: 'Got It',
    mastered: 'Mastered',
    listen: 'Listen',
    saveDraft: 'Save Draft',
    markComplete: 'Mark Lesson Complete',
  },
  ko: {
    navOverview: '홈',
    navEnglish: '영어 학습',
    navWriting: '작문 스튜디오',
    navSettings: '설정',
    ctaPractice: '오늘의 카드',
    heroHeading: '차분하고 꾸준한 영어 실력 — 단어 카드와 한 문단씩.',
    heroBody:
      '초급·중급·고급 난이도별 일일 어휘 플래시카드를 연습하고, 읽기 지문을 탐독하며, 20개의 체계적인 작문 레슨과 자유 글쓰기 노트로 표현력을 기르세요.',
    englishTitle: '영어 학습',
    readingTab: '읽기 (Reading)',
    vocabTab: '어휘 (Vocabulary)',
    beginner: '초급',
    intermediate: '중급',
    advanced: '고급',
    writingTitle: '작문 스튜디오',
    structuredLessonsTab: '20단계 작문 레슨',
    freeWriteTab: '자유 작문하기',
    settingsTitle: '설정 및 직접 번역',
    settingsSubtitle:
      '한국어, 일본어, 독일어, 스페인어 중 직접 번역 언어를 선택하고 일일 학습 목표를 설정하세요.',
    directTranslationLabel: '직접 번역 언어',
    showTranslationsToggle: '플래시카드·읽기·작문 레슨에 직접 번역 표시',
    localizeUiToggle: '메뉴와 버튼 문구도 선택한 언어로 번역',
    flipCardHint: '카드를 클릭하거나 Space 키를 눌러 뒤집기',
    stillLearning: '다시 복습',
    gotIt: '알고 있음',
    mastered: '완전 암기',
    listen: '듣기',
    saveDraft: '초안 저장',
    markComplete: '레슨 완료 표시',
  },
  ja: {
    navOverview: '概要',
    navEnglish: '英語学習',
    navWriting: 'ライティング',
    navSettings: '設定',
    ctaPractice: '今日のデッキ',
    heroHeading: '落ち着いて着実に身につく英語 — 1枚のカード、1つの段落から。',
    heroBody:
      '初級・中級・上級の難易度別に毎日の単語フラッシュカードを練習し、リーディング長文や20の構成済みライティングレッスン、自由記述ノートで表現力を磨きましょう。',
    englishTitle: '英語学習',
    readingTab: 'リーディング',
    vocabTab: '語彙 (Vocabulary)',
    beginner: '初級',
    intermediate: '中級',
    advanced: '上級',
    writingTitle: 'ライティングスタジオ',
    structuredLessonsTab: '20の構成レッスン',
    freeWriteTab: '自由ライティング',
    settingsTitle: '設定と直接翻訳',
    settingsSubtitle:
      '韓国語・日本語・ドイツ語・スペイン語から直接翻訳の言語を選び、毎日の学習ペースを調整できます。',
    directTranslationLabel: '直接翻訳の言語',
    showTranslationsToggle: 'カード・リーディング・レッスンに直接翻訳を表示',
    localizeUiToggle: '画面の見出しやボタンも選択言語に翻訳する',
    flipCardHint: 'カードをクリックまたはSpaceキーで裏返す',
    stillLearning: '復習中',
    gotIt: '理解した',
    mastered: '習得済み',
    listen: '発音',
    saveDraft: '下書き保存',
    markComplete: 'レッスン完了',
  },
  de: {
    navOverview: 'Übersicht',
    navEnglish: 'Englisch',
    navWriting: 'Schreiben',
    navSettings: 'Einstellungen',
    ctaPractice: 'Tagesstapel',
    heroHeading: 'Ruhig und stetig Englisch meistern — Karte für Karte, Absatz für Absatz.',
    heroBody:
      'Übe täglichen Wortschatz auf den Stufen Anfänger, Mittelstufe und Fortgeschritten, lies geführte Texte und verbessere deinen Stil in 20 strukturierten Schreiblektionen oder im freien Notizbuch.',
    englishTitle: 'Englisch lernen',
    readingTab: 'Lesen',
    vocabTab: 'Vokabeln (Vocabulary)',
    beginner: 'Anfänger',
    intermediate: 'Mittelstufe',
    advanced: 'Fortgeschritten',
    writingTitle: 'Schreibstudio',
    structuredLessonsTab: '20 Strukturierte Lektionen',
    freeWriteTab: 'Freies Schreiben',
    settingsTitle: 'Einstellungen & Direkte Übersetzung',
    settingsSubtitle:
      'Wähle Koreanisch, Japanisch, Deutsch oder Spanisch für direkte Übersetzungen und passe dein tägliches Lernziel an.',
    directTranslationLabel: 'Sprache für direkte Übersetzung',
    showTranslationsToggle: 'Direkte Übersetzungen auf Karten, Lesetexten und Lektionen anzeigen',
    localizeUiToggle: 'Oberflächenüberschriften und Schaltflächen ebenfalls übersetzen',
    flipCardHint: 'Klicken oder Leertaste drücken zum Umdrehen',
    stillLearning: 'Noch lernen',
    gotIt: 'Verstanden',
    mastered: 'Gemeistert',
    listen: 'Anhören',
    saveDraft: 'Entwurf speichern',
    markComplete: 'Lektion abschließen',
  },
  es: {
    navOverview: 'Inicio',
    navEnglish: 'Inglés',
    navWriting: 'Escritura',
    navSettings: 'Ajustes',
    ctaPractice: 'Mazo Diario',
    heroHeading: 'Domina el inglés con calma — una tarjeta y un párrafo a la vez.',
    heroBody:
      'Practica vocabulario diario en niveles Principiante, Intermedio y Avanzado, explora lecturas guiadas y perfecciona tu escritura con 20 lecciones estructuradas o tu propio cuaderno.',
    englishTitle: 'Estudio de Inglés',
    readingTab: 'Lectura',
    vocabTab: 'Vocabulario',
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    writingTitle: 'Taller de Escritura',
    structuredLessonsTab: '20 Lecciones Estructuradas',
    freeWriteTab: 'Escritura Libre',
    settingsTitle: 'Ajustes y Traducción Directa',
    settingsSubtitle:
      'Elige coreano, japonés, alemán o español para ver traducciones directas y personaliza tu ritmo de estudio diario.',
    directTranslationLabel: 'Idioma de Traducción Directa',
    showTranslationsToggle: 'Mostrar traducciones directas en tarjetas, lecturas y lecciones',
    localizeUiToggle: 'Traducir también títulos y botones de la interfaz',
    flipCardHint: 'Haz clic o pulsa Espacio para voltear',
    stillLearning: 'Repasando',
    gotIt: 'Entendido',
    mastered: 'Dominado',
    listen: 'Escuchar',
    saveDraft: 'Guardar borrador',
    markComplete: 'Completar lección',
  },
};
