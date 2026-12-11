import { GrammarLesson } from '../types';

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 1,
    unit: 'Parts of Speech & Core Clause',
    title: 'Nouns, Pronouns & Subject Agreement',
    summary: 'Match singular and plural subjects cleanly with the right verb form.',
    formula: 'Singular Subject + Verb(-s) | Plural Subject + Base Verb',
    explanation:
      'In English, the verb must agree in number with the true subject, not a nearby noun inside a prepositional phrase like "of the books."',
    examples: [
      { sentence: 'The stack of flashcards sits on the desk.', note: '"stack" is singular -> sits' },
      { sentence: 'Several readers arrive before eight.', note: '"readers" is plural -> arrive' },
    ],
    quickCheck: {
      prompt: 'Choose the grammatically accurate sentence:',
      options: [
        'A basket of fresh apples sit on the counter.',
        'A basket of fresh apples sits on the counter.',
        'A basket of fresh apples are sitting on the counter.',
      ],
      correctIndex: 1,
      explanation: 'The true subject is singular ("A basket"), so the verb takes -s ("sits").',
    },
    translations: {
      ko: {
        title: '명사, 대명사와 주어-동사 수일치',
        summary: '단수·복수 주어에 맞는 동사 형태를 정확히 연결합니다.',
        explanation: '전치사구 안의 명사가 아니라 문장의 실제 핵심 주어에 동사의 수를 맞추어야 합니다.',
      },
      ja: {
        title: '名詞・代名詞と主語の一致',
        summary: '単数・複数の主語に合う動詞の形を正しく選びます。',
        explanation: '前置詞句の中の名詞ではなく、文の本来の主語に合わせて動詞の形を決めます。',
      },
      de: {
        title: 'Nomen, Pronomen & Kongruenz',
        summary: 'Stimme Einzahl- und Mehrzahlsubjekte sauber auf das Verb ab.',
        explanation: 'Das Verb richtet sich nach dem echten Subjekt, nicht nach einem Nomen in einer Präpositionalphrase.',
      },
      es: {
        title: 'Sustantivos, pronombres y concordancia',
        summary: 'Combina sujetos singulares y plurales con el verbo correcto.',
        explanation: 'El verbo concuerda con el sujeto real, no con un sustantivo dentro de una frase preposicional.',
      },
    },
  },
  {
    id: 2,
    unit: 'Parts of Speech & Core Clause',
    title: 'Articles: A, An, The & Zero Article',
    summary: 'Know when a noun needs a/an, the, or no article at all.',
    formula: 'New singular: a/an | Specific known: the | General plural/uncountable: Ø',
    explanation:
      'Use "a/an" by sound ("an hour," "a university"), "the" for a specific shared reference, and no article when speaking about plural or uncountable nouns in general.',
    examples: [
      { sentence: 'Tea helps me concentrate in the morning.', note: 'General uncountable noun -> no article' },
      { sentence: 'The tea in this ceramic cup smells roasted.', note: 'Specific cup -> the' },
    ],
    quickCheck: {
      prompt: 'Fill in the blank: "She waited for ___ hour at the station."',
      options: ['a', 'an', 'the'],
      correctIndex: 1,
      explanation: '"Hour" begins with a vowel sound (/aʊər/), so it takes "an."',
    },
    translations: {
      ko: {
        title: '관사: A, An, The 및 무관사',
        summary: '명사에 관사가 필요한 경우와 생략하는 경우를 구분합니다.',
        explanation: '철자가 아니라 발음으로 a/an을 고르고, 일반적 개념의 복수·불가산 명사는 관사 없이 씁니다.',
      },
      ja: {
        title: '冠詞：A, An, The と無冠詞',
        summary: '冠詞をつける場面と省く場面を区別します。',
        explanation: 'a/an は発音で判断し、一般的な複数名詞・不可算名詞には冠詞をつけません。',
      },
      de: {
        title: 'Artikel: A, An, The & Nullartikel',
        summary: 'Wann ein Nomen a/an, the oder keinen Artikel benötigt.',
        explanation: '„A/an“ richtet sich nach dem Laut; allgemeine Plural- oder Stoffnamen stehen ohne Artikel.',
      },
      es: {
        title: 'Artículos: A, An, The y artículo cero',
        summary: 'Cuándo usar a/an, the o ningún artículo.',
        explanation: '«A/an» depende del sonido inicial; los sustantivos generales plurales o incontables no llevan artículo.',
      },
    },
  },
  {
    id: 3,
    unit: 'Parts of Speech & Core Clause',
    title: 'Countable vs. Uncountable Nouns',
    summary: 'Pair many/few with countable nouns and much/little with uncountable nouns.',
    formula: 'Countable: many, a few | Uncountable: much, a little | Both: some, a lot of',
    explanation:
      'Words like "information," "advice," "luggage," and "furniture" are uncountable in English—they never take "-s" or "a/an."',
    examples: [
      { sentence: 'He gave me useful advice before the interview.', note: 'Never "an advice" or "advices"' },
      { sentence: 'We reviewed a few new vocabulary cards.', note: 'Cards are countable -> a few' },
    ],
    quickCheck: {
      prompt: 'Which phrase is grammatically correct?',
      options: ['many homeworks', 'several useful advices', 'a great deal of helpful information'],
      correctIndex: 2,
      explanation: '"Information," "advice," and "homework" are uncountable in English.',
    },
    translations: {
      ko: {
        title: '가산 명사와 불가산 명사',
        summary: 'many/few(가산)와 much/little(불가산)의 짝을 맞춥니다.',
        explanation: 'information, advice, furniture 등은 영어에서 셀 수 없는 명사이므로 복수형(-s)이나 a/an을 쓰지 않습니다.',
      },
      ja: {
        title: '可算名詞と不可算名詞',
        summary: 'many/few と much/little を名詞の種類に応じて使い分けます。',
        explanation: 'information・advice・furniture などは不可算名詞のため -s や a/an を付けません。',
      },
      de: {
        title: 'Zählbare & unzählbare Nomen',
        summary: 'Kombiniere many/few mit zählbaren und much/little mit unzählbaren Nomen.',
        explanation: '„Information“, „advice“ oder „furniture“ sind im Englischen unzählbar und stehen ohne Plural-s.',
      },
      es: {
        title: 'Sustantivos contables e incontables',
        summary: 'Usa many/few con contables y much/little con incontables.',
        explanation: 'Palabras como «information», «advice» o «furniture» son incontables y nunca llevan plural en inglés.',
      },
    },
  },
  {
    id: 4,
    unit: 'Parts of Speech & Core Clause',
    title: 'Adjectives vs. Adverbs',
    summary: 'Describe nouns with adjectives and verbs/adjectives with adverbs.',
    formula: 'Adjective -> Noun / Linking Verb | Adverb (-ly) -> Action Verb / Adjective',
    explanation:
      'After linking verbs such as "feel," "smell," "sound," and "seem," use an adjective ("sounds clear"), not an adverb ("sounds clearly").',
    examples: [
      { sentence: 'She speaks English clearly and calmly.', note: 'Modifies action verb "speaks"' },
      { sentence: 'The soup smells wonderful tonight.', note: 'Modifies subject after linking verb' },
    ],
    quickCheck: {
      prompt: 'Choose the right word: "Your explanation sounds very ___."',
      options: ['clearly', 'clear', 'clearness'],
      correctIndex: 1,
      explanation: '"Sounds" is a linking verb describing the subject, so use the adjective "clear."',
    },
    translations: {
      ko: {
        title: '형용사 vs 부사의 정확한 쓰임',
        summary: '명사와 감각·연결 동사 뒤에는 형용사를, 일반 행동 동사에는 부사를 씁니다.',
        explanation: 'feel, smell, sound, seem 같은 연결 동사 뒤에는 부사가 아니라 형용사가 와야 합니다.',
      },
      ja: {
        title: '形容詞と副詞の使い分け',
        summary: '名詞や連結動詞には形容詞、動作動詞には副詞を使います。',
        explanation: 'feel・smell・sound・seem などの連結動詞の後ろには副詞ではなく形容詞を置きます。',
      },
      de: {
        title: 'Adjektive vs. Adverbien',
        summary: 'Beschreibe Nomen mit Adjektiven und Tätigkeitsverben mit Adverbien.',
        explanation: 'Nach Kopulaverben wie „sound“, „feel“ oder „seem“ steht ein Adjektiv statt eines Adverbs.',
      },
      es: {
        title: 'Adjetivos frente a adverbios',
        summary: 'Describe sustantivos con adjetivos y verbos de acción con adverbios.',
        explanation: 'Después de verbos copulativos como «sound», «feel» o «seem», usa un adjetivo.',
      },
    },
  },
  {
    id: 5,
    unit: 'Parts of Speech & Core Clause',
    title: 'Pronoun Case & Reflexives',
    summary: 'Distinguish subject pronouns (I/she/they) from object pronouns (me/her/them).',
    formula: 'Subject: I, he, she, we, they | Object (after verb/preposition): me, him, her, us, them',
    explanation:
      'When two people appear after a preposition ("between you and me"), test the sentence with only one pronoun ("between me") to avoid the common "between you and I" mistake.',
    examples: [
      { sentence: 'Between you and me, the second chapter is stronger.', note: 'Object of "between" -> me' },
      { sentence: 'She taught herself to read musical notation.', note: 'Subject = object -> herself' },
    ],
    quickCheck: {
      prompt: 'Select the correct phrasing: "The teacher gave the notes to Maya and ___."',
      options: ['I', 'me', 'myself'],
      correctIndex: 1,
      explanation: 'After the preposition "to," use the object pronoun "me."',
    },
    translations: {
      ko: {
        title: '대명사의 격과 재귀대명사',
        summary: '주격(I/she)과 목적격(me/her), 재귀대명사(-self)를 정확히 구분합니다.',
        explanation: '전치사(to, between 등) 뒤에는 항상 목적격 대명사(me, him, us)가 옵니다.',
      },
      ja: {
        title: '代名詞の格と再帰代名詞',
        summary: '主格（I/she）と目的格（me/her）、再帰代名詞（-self）を区別します。',
        explanation: '前置詞（to・between など）の後ろには必ず目的格（me・him・us）を使います。',
      },
      de: {
        title: 'Pronomenfälle & Reflexivpronomen',
        summary: 'Trenne Subjektpronomen (I/she) sauber von Objektpronomen (me/her).',
        explanation: 'Nach Präpositionen wie „to“ oder „between“ steht immer das Objektpronomen.',
      },
      es: {
        title: 'Casos del pronombre y reflexivos',
        summary: 'Distingue pronombres sujeto (I/she) de objeto (me/her).',
        explanation: 'Después de preposiciones como «to» o «between», usa siempre el pronombre objeto.',
      },
    },
  },
  {
    id: 6,
    unit: 'Verb Tenses & Time',
    title: 'Present Simple vs. Present Continuous',
    summary: 'Separate steady routines and facts from actions happening right now.',
    formula: 'Routine/Fact: V / V-s | In Progress: am/is/are + V-ing',
    explanation:
      'Stative verbs describing thoughts, feelings, or possession ("know," "believe," "own," "prefer") normally stay in Simple form rather than "-ing."',
    examples: [
      { sentence: 'I know three idioms from today’s reading.', note: 'Stative verb -> know (not knowing)' },
      { sentence: 'She is reviewing her flashcards right now.', note: 'Active moment -> is reviewing' },
    ],
    quickCheck: {
      prompt: 'Choose the natural English sentence:',
      options: [
        'I am understanding this grammar rule now.',
        'I understand this grammar rule now.',
        'I understanding this grammar rule now.',
      ],
      correctIndex: 1,
      explanation: '"Understand" is a stative mental verb and uses Present Simple.',
    },
    translations: {
      ko: {
        title: '단순 현재 vs 현재 진행형',
        summary: '고정된 습관·사실과 지금 진행 중인 동작을 구분합니다.',
        explanation: 'know, believe, understand 같은 상태 동사는 보통 진행형(-ing)으로 쓰지 않습니다.',
      },
      ja: {
        title: '現在形と現在進行形',
        summary: '習慣や事実と、今進行中の動作を区別します。',
        explanation: 'know・understand・believe などの状態動詞は通常 -ing 形にしません。',
      },
      de: {
        title: 'Present Simple vs. Present Continuous',
        summary: 'Trenne feste Routinen von laufenden Handlungen im Moment.',
        explanation: 'Zustandsverben wie „know“ oder „understand“ stehen im Englischen nicht in der -ing-Form.',
      },
      es: {
        title: 'Presente Simple vs. Presente Continuo',
        summary: 'Separa hábitos y hechos de acciones en curso.',
        explanation: 'Verbos de estado como «know» o «understand» normalmente no se usan en -ing.',
      },
    },
  },
  {
    id: 7,
    unit: 'Verb Tenses & Time',
    title: 'Past Simple vs. Past Continuous',
    summary: 'Show how a brief action interrupts an ongoing scene in the past.',
    formula: 'Background: was/were + V-ing | Interruption: V-ed / irregular past',
    explanation:
      'Use Past Continuous to set the longer background action and Past Simple for the specific event that happened during it.',
    examples: [
      { sentence: 'We were walking past the bookshop when the rain began.', note: 'Long walk + sudden rain' },
      { sentence: 'Did you finish the reading before dinner?', note: 'Questions use did + base verb' },
    ],
    quickCheck: {
      prompt: 'Complete the sentence: "While I ___ tea, the phone rang."',
      options: ['brewed', 'was brewing', 'am brewing'],
      correctIndex: 1,
      explanation: 'The ongoing background action in the past uses "was brewing."',
    },
    translations: {
      ko: {
        title: '단순 과거 vs 과거 진행형',
        summary: '진행 중이던 과거 배경 속에 일어난 사건을 표현합니다.',
        explanation: '길게 이어진 배경 동작은 was/were -ing로, 그사이에 일어난 사건은 단순 과거로 씁니다.',
      },
      ja: {
        title: '過去形と過去進行形',
        summary: '続いていた過去の背景と、その最中に起きた出来事を描きます。',
        explanation: '背景の継続動作には was/were -ing、起きた出来事には過去形を使います。',
      },
      de: {
        title: 'Past Simple vs. Past Continuous',
        summary: 'Zeige, wie ein kurzes Ereignis eine laufende Vergangenheitshandlung schneidet.',
        explanation: 'Der Hintergrund steht im „was/were + -ing“, das eintretende Ereignis im Past Simple.',
      },
      es: {
        title: 'Pasado Simple vs. Pasado Continuo',
        summary: 'Muestra cómo un evento puntual interrumpe una escena en progreso.',
        explanation: 'El fondo continuo usa «was/were + -ing» y el suceso puntual usa Pasado Simple.',
      },
    },
  },
  {
    id: 8,
    unit: 'Verb Tenses & Time',
    title: 'Present Perfect: Have/Has + Past Participle',
    summary: 'Express life experience and actions continuing from the past to now.',
    formula: 'Subject + have/has + Past Participle (+ since / for / ever / yet)',
    explanation:
      'Use "since" before a specific starting time (since 2022, since Monday) and "for" before a length of time (for three months).',
    examples: [
      { sentence: 'She has lived near the station for six years.', note: 'Duration -> for' },
      { sentence: 'We have studied twenty new words since Monday.', note: 'Starting point -> since' },
    ],
    quickCheck: {
      prompt: 'Choose the correct option: "I have kept this notebook ___ last autumn."',
      options: ['for', 'since', 'during'],
      correctIndex: 1,
      explanation: '"Last autumn" is a starting point in time, so it requires "since."',
    },
    translations: {
      ko: {
        title: '현재완료: 경험과 계속 (since / for)',
        summary: '과거부터 지금까지 이어지는 경험과 기간을 표현합니다.',
        explanation: '시작 시점 앞에는 since, 기간의 길이 앞에는 for를 사용합니다.',
      },
      ja: {
        title: '現在完了形（since / for の使い分け）',
        summary: '過去の経験や現在まで続く継続を表します。',
        explanation: '開始点には since、期間の長さには for を使います。',
      },
      de: {
        title: 'Present Perfect (since / for)',
        summary: 'Drücke Erfahrungen und bis heute andauernde Handlungen aus.',
        explanation: '„Since“ steht vor einem Startpunkt, „for“ vor einer Zeitspanne.',
      },
      es: {
        title: 'Presente Perfecto (since / for)',
        summary: 'Expresa experiencias y acciones que continúan hasta el presente.',
        explanation: 'Usa «since» con un punto de inicio y «for» con una duración.',
      },
    },
  },
  {
    id: 9,
    unit: 'Verb Tenses & Time',
    title: 'Past Perfect: Earlier Before Earlier',
    summary: 'Show which of two past events happened first.',
    formula: 'Earlier Past: had + Past Participle | Later Past: Past Simple',
    explanation:
      'When telling a past story out of chronological order, Past Perfect ("had left") signals that one event finished before another past event occurred.',
    examples: [
      { sentence: 'By the time we reached the platform, the train had departed.', note: 'Train left first -> had departed' },
      { sentence: 'She realized she had forgotten her keys at home.', note: 'Forgot before realizing' },
    ],
    quickCheck: {
      prompt: 'Choose the verb showing what happened first: "When I opened the book, someone ___ a note inside."',
      options: ['leaves', 'had left', 'has left'],
      correctIndex: 1,
      explanation: 'The note was placed before opening the book in the past -> "had left."',
    },
    translations: {
      ko: {
        title: '과거완료(대과거): 더 먼저 일어난 과거',
        summary: '과거의 두 사건 중 어느 쪽이 먼저 일어났는지 분명히 밝힙니다.',
        explanation: '기준이 되는 과거 시점보다 더 이전에 완료된 일에는 had + 과거분사를 씁니다.',
      },
      ja: {
        title: '過去完了形：より前の過去を表す',
        summary: '2つの過去の出来事のうち、どちらが先に起きたかを示します。',
        explanation: '基準となる過去の時点より前に完了していたことには「had + 過去分詞」を使います。',
      },
      de: {
        title: 'Past Perfect: Vorzeitigkeit',
        summary: 'Zeige, welches von zwei vergangenen Ereignissen zuerst geschah.',
        explanation: 'Das frühere Ereignis steht im „had + Partizip“, das spätere im Past Simple.',
      },
      es: {
        title: 'Pasado Perfecto: anterioridad en el pasado',
        summary: 'Indica cuál de dos sucesos pasados ocurrió primero.',
        explanation: 'La acción previa en el pasado usa «had + participio».',
      },
    },
  },
  {
    id: 10,
    unit: 'Verb Tenses & Time',
    title: 'Future Forms: Will, Going To & Timetables',
    summary: 'Pick the natural future form for spontaneous choices, plans, and schedules.',
    formula: 'Spontaneous: will | Planned intention: be going to | Fixed timetable: Present Simple',
    explanation:
      'Use "will" for decisions made on the spot, "going to" for prior plans, and Present Simple for public schedules ("The train leaves at 9:15").',
    examples: [
      { sentence: 'Oh, it’s raining—I will carry an umbrella.', note: 'Instant decision -> will' },
      { sentence: 'We are going to review Lesson 12 tomorrow.', note: 'Already planned -> going to' },
    ],
    quickCheck: {
      prompt: 'Choose the best fit for a fixed train timetable: "The morning express ___ at 8:05."',
      options: ['departs', 'will going to depart', 'is depart'],
      correctIndex: 0,
      explanation: 'Fixed public timetables regularly use Present Simple ("departs").',
    },
    translations: {
      ko: {
        title: '미래 표현: Will, Going To, 시간표 현재형',
        summary: '즉흥적 결정, 미리 세운 계획, 고정된 시간표에 따라 미래형을 고릅니다.',
        explanation: '즉석 결정은 will, 미리 정한 계획은 going to, 기차·수업 시간표는 현재시제를 씁니다.',
      },
      ja: {
        title: '未来表現：Will・Going To・時刻表の現在形',
        summary: 'その場の決断、事前の計画、時刻表で表現を使い分けます。',
        explanation: 'その場の判断は will、事前の予定は going to、時刻表には現在形を使います。',
      },
      de: {
        title: 'Zukunftsformen: Will, Going To & Fahrpläne',
        summary: 'Wähle die passende Form für spontane Entschlüsse, Pläne und feste Zeiten.',
        explanation: 'Spontanes nutzt „will“, Geplantes „going to“ und feste Fahrpläne das Present Simple.',
      },
      es: {
        title: 'Formas de futuro: Will, Going To y horarios',
        summary: 'Distingue decisiones espontáneas, planes previos y horarios fijos.',
        explanation: 'Usa «will» al momento, «going to» para planes y Presente Simple para horarios.',
      },
    },
  },
  {
    id: 11,
    unit: 'Prepositions, Modals & Structure',
    title: 'Prepositions of Time & Place (At, On, In)',
    summary: 'Place moments and locations accurately on a scale from point to enclosure.',
    formula: 'At (point/clock) · On (day/surface) · In (month/year/enclosed space)',
    explanation:
      'Notice exceptions: "in the morning/afternoon/evening," yet "at night"; "on a bus/train," yet "in a car."',
    examples: [
      { sentence: 'We met at noon on Saturday in the village bookshop.', note: 'Point -> Day -> Space' },
      { sentence: 'She likes reading on the train in winter.', note: 'Transit surface -> Season' },
    ],
    quickCheck: {
      prompt: 'Choose the right prepositions: "The bookshop opens ___ 9:00 a.m. ___ Mondays."',
      options: ['in / on', 'at / on', 'on / at'],
      correctIndex: 1,
      explanation: 'Clock times take "at" and days of the week take "on."',
    },
    translations: {
      ko: {
        title: '시간과 장소 전치사 (At, On, In)',
        summary: '점(at), 면·요일(on), 공간·월(in)의 감각으로 전치사를 배치합니다.',
        explanation: '시각·특정 지점은 at, 요일·표면은 on, 월·계절·실내 공간은 in을 사용합니다.',
      },
      ja: {
        title: '時間と場所の前置詞（At, On, In）',
        summary: '点（at）・面と曜日（on）・空間と月（in）のイメージで整理します。',
        explanation: '時刻には at、曜日・表面には on、月・季節・囲まれた空間には in を使います。',
      },
      de: {
        title: 'Präpositionen für Zeit & Ort (At, On, In)',
        summary: 'Verwende at, on und in sicher von Punkt bis Raum.',
        explanation: 'Uhrzeiten stehen mit „at“, Wochentage mit „on“ und Monate/Räume mit „in“.',
      },
      es: {
        title: 'Preposiciones de tiempo y lugar (At, On, In)',
        summary: 'Ubica momentos y lugares con at, on e in.',
        explanation: 'Horas exactas usan «at», días de la semana «on» y meses o espacios «in».',
      },
    },
  },
  {
    id: 12,
    unit: 'Prepositions, Modals & Structure',
    title: 'Modal Verbs of Obligation & Advice',
    summary: 'Contrast must, have to, should, and don’t have to.',
    formula: 'Must / Should + Base Verb | Negative lack of need: don’t have to',
    explanation:
      '"Must not" means something is forbidden, whereas "don’t have to" simply means it is optional and not required.',
    examples: [
      { sentence: 'You don’t have to memorize every word in one night.', note: 'Optional -> don’t have to' },
      { sentence: 'Visitors must not write in library books.', note: 'Forbidden -> must not' },
    ],
    quickCheck: {
      prompt: 'Which sentence means "It is not required"?',
      options: [
        'You must not bring a dictionary.',
        'You don’t have to bring a dictionary.',
        'You should not bring a dictionary.',
      ],
      correctIndex: 1,
      explanation: '"Don’t have to" expresses absence of obligation (optional).',
    },
    translations: {
      ko: {
        title: '의무와 조언의 조동사 (must / have to / should)',
        summary: '금지(must not)와 불필요(don’t have to)의 결정적 차이를 익힙니다.',
        explanation: 'must not은 금지(~해서는 안 된다), don’t have to는 선택(~할 필요가 없다)을 뜻합니다.',
      },
      ja: {
        title: '義務と助言の助動詞（must / have to / should）',
        summary: '禁止（must not）と不要（don’t have to）の違いを押さえます。',
        explanation: 'must not は禁止、don’t have to は「しなくてよい（任意）」を意味します。',
      },
      de: {
        title: 'Modalverben für Pflicht & Rat',
        summary: 'Unterscheide Verbot (must not) von fehlender Pflicht (don’t have to).',
        explanation: '„Must not“ verbietet etwas, während „don’t have to“ bedeutet, dass es freiwillig ist.',
      },
      es: {
        title: 'Modales de obligación y consejo',
        summary: 'Distingue prohibición (must not) de falta de obligación (don’t have to).',
        explanation: '«Must not» prohíbe, mientras que «don’t have to» indica que no es obligatorio.',
      },
    },
  },
  {
    id: 13,
    unit: 'Prepositions, Modals & Structure',
    title: 'Gerunds vs. Infinitives (-ing vs. To + Verb)',
    summary: 'Know which verbs pair with -ing and which pair with to + verb.',
    formula: 'enjoy / avoid / finish + V-ing | decide / hope / plan + to V',
    explanation:
      'After any preposition (including "interested in," "good at," "before," "without"), always use the "-ing" gerund form.',
    examples: [
      { sentence: 'She enjoys reading beside the window.', note: 'enjoy + -ing' },
      { sentence: 'He decided to write twenty lessons this month.', note: 'decide + to + verb' },
    ],
    quickCheck: {
      prompt: 'Complete the sentence: "Thank you for ___ me borrow this book."',
      options: ['let', 'to let', 'letting'],
      correctIndex: 2,
      explanation: 'After the preposition "for," verbs take the "-ing" gerund ("letting").',
    },
    translations: {
      ko: {
        title: '동명사(-ing) vs to부정사(to + 동사)',
        summary: '동사의 성질과 전치사 뒤 위치에 따라 -ing와 to부정사를 선택합니다.',
        explanation: 'enjoy, finish 등은 -ing와 결합하고, 전치사 뒤에는 항상 동명사(-ing)가 옵니다.',
      },
      ja: {
        title: '動名詞（-ing）と不定詞（to + 動詞）',
        summary: '動詞の組み合わせと前置詞のルールで -ing と to を選びます。',
        explanation: 'enjoy や finish には -ing、decide や plan には to を続け、前置詞の後ろは必ず -ing です。',
      },
      de: {
        title: 'Gerundium (-ing) vs. Infinitiv (to + Verb)',
        summary: 'Welche Verben und Präpositionen mit -ing oder to + Verb stehen.',
        explanation: 'Nach Präpositionen (for, about, without) folgt immer die -ing-Form.',
      },
      es: {
        title: 'Gerundio (-ing) frente a infinitivo (to + verbo)',
        summary: 'Qué verbos y preposiciones exigen -ing o to + verbo.',
        explanation: 'Después de cualquier preposición se usa siempre el gerundio en -ing.',
      },
    },
  },
  {
    id: 14,
    unit: 'Prepositions, Modals & Structure',
    title: 'Comparatives & Superlatives',
    summary: 'Compare two items cleanly (-er / more) and identify the top of a group (-est / most).',
    formula: 'Short: taller / the tallest | Long: more eloquent / the most eloquent',
    explanation:
      'Watch irregular forms ("good -> better -> best," "bad -> worse -> worst") and never double up ("more taller" is incorrect).',
    examples: [
      { sentence: 'This edition is clearer than the older one.', note: 'Two items -> clearer than' },
      { sentence: 'It is the quietest corner in the whole library.', note: 'Among all -> the quietest' },
    ],
    quickCheck: {
      prompt: 'Choose the correct comparative form:',
      options: [
        'Daily review is more effective than cramming.',
        'Daily review is more effectiver than cramming.',
        'Daily review is most effective than cramming.',
      ],
      correctIndex: 0,
      explanation: 'Multi-syllable adjectives use "more + adjective + than."',
    },
    translations: {
      ko: {
        title: '비교급과 최상급',
        summary: '두 대상을 비교(-er/more)하고 여럿 중 최고(-est/most)를 표현합니다.',
        explanation: 'more와 -er를 중복해 쓰지 않으며(more taller 금지), 불규칙 변화(good-better-best)에 유의합니다.',
      },
      ja: {
        title: '比較級と最上級',
        summary: '2つの比較（-er / more）とグループ内の最上（-est / most）を正しく作ります。',
        explanation: 'more と -er を重ねないこと、good-better-best のような不規則変化に注意します。',
      },
      de: {
        title: 'Komparativ & Superlativ',
        summary: 'Vergleiche sauber mit -er/more und -est/most.',
        explanation: 'Kombiniere niemals „more“ mit „-er“ und achte auf unregelmäßige Formen wie good/better/best.',
      },
      es: {
        title: 'Comparativos y superlativos',
        summary: 'Compara dos elementos (-er/more) y señala el máximo (-est/most).',
        explanation: 'Nunca combines «more» con «-er» y recuerda formas irregulares como good/better/best.',
      },
    },
  },
  {
    id: 15,
    unit: 'Prepositions, Modals & Structure',
    title: 'Passive Voice & When to Use It',
    summary: 'Form be + past participle accurately when the action or receiver matters most.',
    formula: 'Subject (Receiver) + be (tense) + Past Participle (+ by Agent)',
    explanation:
      'Change the tense on the verb "be" ("was printed," "has been restored," "will be shared") while keeping the main verb in Past Participle form.',
    examples: [
      { sentence: 'The stone bridge was built in 1894.', note: 'Builder unknown -> passive' },
      { sentence: 'New cards are added every Monday.', note: 'Habitual passive' },
    ],
    quickCheck: {
      prompt: 'Complete the passive sentence: "The letter ___ yesterday afternoon."',
      options: ['mailed', 'was mailed', 'has mailed'],
      correctIndex: 1,
      explanation: 'Past passive requires "was/were + past participle" ("was mailed").',
    },
    translations: {
      ko: {
        title: '수동태의 구조와 적절한 쓰임',
        summary: '행위의 대상이 중심일 때 be + 과거분사 형태를 정확히 만듭니다.',
        explanation: '시제는 be동사에서 바꾸고, 본동사는 항상 과거분사 형태를 유지합니다.',
      },
      ja: {
        title: '受動態の形と使いどころ',
        summary: '動作の受け手が主役になるときの「be + 過去分詞」を正確に作ります。',
        explanation: '時制は be 動詞で表し、本動詞は常に過去分詞のままにします。',
      },
      de: {
        title: 'Passivbildung & Anwendung',
        summary: 'Nutze be + Partizip II, wenn Handlung oder Objekt im Fokus stehen.',
        explanation: 'Die Zeitform trägt allein das Hilfsverb „be“, das Vollverb bleibt im Partizip.',
      },
      es: {
        title: 'Voz pasiva y cuándo emplearla',
        summary: 'Forma «be + participio» cuando importa quien recibe la acción.',
        explanation: 'El tiempo verbal recae en «be», mientras el verbo principal queda en participio.',
      },
    },
  },
  {
    id: 16,
    unit: 'Complex Sentences & Precision',
    title: 'Relative Clauses (Who, Which, That, Where)',
    summary: 'Add clear details to nouns without starting a separate choppy sentence.',
    formula: 'Person: who/that | Thing: which/that | Place: where | Possession: whose',
    explanation:
      'Use commas around non-essential extra information ("which" only, never "that") and omit commas when the clause defines exactly which person or item you mean.',
    examples: [
      { sentence: 'The bookshop that sits beside the railway sells used classics.', note: 'Defining clause -> no commas' },
      { sentence: 'Mr. Sato, who opened the shop in 1998, knows every regular.', note: 'Extra detail -> commas + who' },
    ],
    quickCheck: {
      prompt: 'Choose the right relative pronoun: "That is the quiet village ___ Oscar spent the summer."',
      options: ['which', 'where', 'who'],
      correctIndex: 1,
      explanation: 'When referring to an action taking place inside a location, use "where."',
    },
    translations: {
      ko: {
        title: '관계절 (Who, Which, That, Where)',
        summary: '문장을 끊지 않고 명사에 풍부한 설명을 덧붙입니다.',
        explanation: '꼭 필요한 한정 설명은 쉼표 없이, 부가적인 보충 설명은 쉼표와 함께(which/who) 씁니다.',
      },
      ja: {
        title: '関係節（Who, Which, That, Where）',
        summary: '文を細切れにせず、名詞に詳しい説明を加えます。',
        explanation: '限定情報にはコンマなし、補足情報にはコンマ付きで which / who を使います。',
      },
      de: {
        title: 'Relativsätze (Who, Which, That, Where)',
        summary: 'Ergänze Nomen elegant ohne abgehackte Kurzsätze.',
        explanation: 'Zusatzinfos stehen zwischen Kommas (mit who/which, nie that).',
      },
      es: {
        title: 'Oraciones relativas (Who, Which, That, Where)',
        summary: 'Añade detalles a un sustantivo sin cortar el ritmo.',
        explanation: 'La información adicional no esencial va entre comas (con who/which, nunca that).',
      },
    },
  },
  {
    id: 17,
    unit: 'Complex Sentences & Precision',
    title: 'Conditionals (Zero, First, Second & Third)',
    summary: 'Match verb tenses cleanly to facts, likely plans, and imagined scenarios.',
    formula: '1st (likely): If + Present, will V | 2nd (imagined): If + Past, would V',
    explanation:
      'Never place "will" or "would" inside the "if" clause. For impossible past regrets (3rd Conditional), pair "had + past participle" with "would have + past participle."',
    examples: [
      { sentence: 'If you read ten minutes daily, your speed will grow.', note: 'Likely future -> 1st' },
      { sentence: 'If I lived by the coast, I would sketch every morning.', note: 'Imagined -> 2nd' },
    ],
    quickCheck: {
      prompt: 'Select the accurate conditional sentence:',
      options: [
        'If it will rain tomorrow, we will stay inside.',
        'If it rains tomorrow, we will stay inside.',
        'If it rained tomorrow, we will stay inside.',
      ],
      correctIndex: 1,
      explanation: 'In First Conditional, the "if" clause uses Present Simple ("rains").',
    },
    translations: {
      ko: {
        title: '조건문 (0·1·2·3차 조건문)',
        summary: '사실, 현실적 계획, 가정적 상상에 맞는 시제 짝을 맞춥니다.',
        explanation: 'if절 안에는 will이나 would를 넣지 않는 것이 핵심 규칙입니다.',
      },
      ja: {
        title: '条件文（ゼロ・第1・第2・第3条件文）',
        summary: '事実・現実の予定・仮定に合わせて時制を組み合わせます。',
        explanation: 'if 節の中に will や would を入れないのが基本ルールです。',
      },
      de: {
        title: 'Bedingungssätze (Typ 0–3)',
        summary: 'Stimme Zeitformen auf Fakten, Pläne und Hypothesen ab.',
        explanation: 'Im „if“-Satz selbst steht im Englischen kein „will“ oder „would“.',
      },
      es: {
        title: 'Condicionales (0, 1, 2 y 3)',
        summary: 'Ajusta los tiempos verbales a hechos, planes e hipótesis.',
        explanation: 'Nunca coloques «will» ni «would» dentro de la cláusula con «if».',
      },
    },
  },
  {
    id: 18,
    unit: 'Complex Sentences & Precision',
    title: 'Reported Speech & Indirect Questions',
    summary: 'Shift tenses and word order naturally when reporting what someone asked or said.',
    formula: 'Indirect Question: Do you know + [where the station is]? (Subject before Verb)',
    explanation:
      'In indirect questions ("Could you tell me what time it opens?"), keep normal statement word order (subject before verb) instead of question inversion.',
    examples: [
      { sentence: 'Could you tell me where the bookshop is?', note: 'Subject "the bookshop" before "is"' },
      { sentence: 'She said that she preferred green tea.', note: 'Backshift present -> past' },
    ],
    quickCheck: {
      prompt: 'Choose the natural polite question:',
      options: [
        'Do you know what time does the train leave?',
        'Do you know what time the train leaves?',
        'Do you know what time leaves the train?',
      ],
      correctIndex: 1,
      explanation: 'Embedded indirect questions keep Subject + Verb order ("the train leaves").',
    },
    translations: {
      ko: {
        title: '간접화법과 간접의문문 어순',
        summary: '다른 사람의 말을 전하거나 정중한 간접의문문을 만들 때의 어순을 익힙니다.',
        explanation: 'Do you know / Could you tell me 뒤에 오는 의문문은 [주어 + 동사] 평서문 어순을 유지합니다.',
      },
      ja: {
        title: '間接話法と間接疑問文の語順',
        summary: '人の言葉を伝える時制変化と丁寧な間接疑問文の語順を学びます。',
        explanation: 'Do you know などに続く疑問節は「主語＋動詞」の平叙文の語順を保ちます。',
      },
      de: {
        title: 'Indirekte Rede & indirekte Fragen',
        summary: 'Nutze die normale Satzstellung bei eingebetteten höflichen Fragen.',
        explanation: 'Nach „Do you know“ folgt Subjekt vor Verb ohne „does“-Inversion.',
      },
      es: {
        title: 'Estilo indirecto y preguntas indirectas',
        summary: 'Mantén el orden sujeto + verbo en preguntas corteses integradas.',
        explanation: 'Tras «Do you know» se conserva el orden enunciativo («the train leaves»).',
      },
    },
  },
  {
    id: 19,
    unit: 'Complex Sentences & Precision',
    title: 'Parallel Structure in Lists & Pairs',
    summary: 'Keep matching grammatical forms across items joined by and, or, or both/and.',
    formula: 'Verb + Verb + Verb | -ing + -ing + -ing | Noun + Noun + Noun',
    explanation:
      'Readers stumble when a list mixes forms ("she likes reading, hiking, and to paint"). Align every item to the same grammatical shape.',
    examples: [
      { sentence: 'She enjoys reading novels, writing essays, and sketching hills.', note: 'Three -ing phrases' },
      { sentence: 'The guide is clear, concise, and practical.', note: 'Three adjectives' },
    ],
    quickCheck: {
      prompt: 'Pick the sentence with clean parallel structure:',
      options: [
        'Morning habits keep you focused, calm, and feeling organized.',
        'Morning habits keep you focused, calm, and organized.',
        'Morning habits keep you focus, calm, and organized.',
      ],
      correctIndex: 1,
      explanation: 'All three descriptors match as parallel adjectives ("focused, calm, and organized").',
    },
    translations: {
      ko: {
        title: '병렬 구조 (Parallelism)',
        summary: '나열되는 항목들의 문법 형태를 똑같이 맞추어 문장을 매끄럽게 만듭니다.',
        explanation: 'and나 or로 연결되는 단어·구·절은 모두 명사면 명사, -ing면 -ing로 형태를 통일합니다.',
      },
      ja: {
        title: '並列構造（パラレリズム）',
        summary: '並べる語句の文法的な形をそろえて読みやすい文にします。',
        explanation: 'and や or で結ぶ要素は、すべて名詞・動名詞・形容詞など同じ形に統一します。',
      },
      de: {
        title: 'Parallelismus in Aufzählungen',
        summary: 'Halte grammatische Formen in Listen mit „and“ oder „or“ einheitlich.',
        explanation: 'Gleiche Wortarten (z. B. drei Adjektive oder drei -ing-Formen) sorgen für Fluss.',
      },
      es: {
        title: 'Estructura paralela en listas',
        summary: 'Mantén la misma forma gramatical en elementos unidos por and u or.',
        explanation: 'Alinear adjetivos, sustantivos o gerundios evita tropiezos al leer.',
      },
    },
  },
  {
    id: 20,
    unit: 'Complex Sentences & Precision',
    title: 'Punctuation Precision: Commas, Semicolons & Colons',
    summary: 'Separate clauses cleanly and prevent comma splices.',
    formula: 'Clause; Clause | Clause, and Clause | Intro Statement: Explanation/List',
    explanation:
      'Never join two complete sentences with only a comma (a comma splice). Use a period, a semicolon, or a comma + conjunction (and, but, so).',
    examples: [
      { sentence: 'The station was quiet; only a cyclist crossed the tracks.', note: 'Semicolon joins two full clauses' },
      { sentence: 'Carry three essentials: a pen, a notebook, and patience.', note: 'Colon introduces list' },
    ],
    quickCheck: {
      prompt: 'Which sentence avoids a comma splice?',
      options: [
        'The bookshop opened early, several readers stepped inside.',
        'The bookshop opened early, and several readers stepped inside.',
        'The bookshop opened early; and several readers stepped inside.',
      ],
      correctIndex: 1,
      explanation: 'Two independent clauses need either a semicolon alone or a comma plus a conjunction.',
    },
    translations: {
      ko: {
        title: '문장부호의 정밀함: 쉼표, 세미콜론, 콜론',
        summary: '두 완전한 문장을 쉼표만으로 이어 붙이는 오류(comma splice)를 피합니다.',
        explanation: '독립된 두 절은 마침표, 세미콜론(;), 혹은 [쉼표 + 접속사]로 연결해야 합니다.',
      },
      ja: {
        title: '句読点の精密さ：コンマ・セミコロン・コロン',
        summary: '2つの完全な文をコンマだけでつなぐ誤り（コンマ・スプライス）を防ぎます。',
        explanation: '独立節どうしはピリオド、セミコロン、または「コンマ＋接続詞」で結びます。',
      },
      de: {
        title: 'Zeichensetzung: Komma, Semikolon & Doppelpunkt',
        summary: 'Vermeide Komma-Fehler zwischen zwei vollständigen Hauptsätzen.',
        explanation: 'Zwei Hauptsätze brauchen einen Punkt, ein Semikolon oder Komma + Konjunktion.',
      },
      es: {
        title: 'Puntuación precisa: comas, punto y coma y dos puntos',
        summary: 'Evita unir dos oraciones completas solo con una coma.',
        explanation: 'Dos cláusulas independientes requieren punto, punto y coma, o coma + conjunción.',
      },
    },
  },
];
