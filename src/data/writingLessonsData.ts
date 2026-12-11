import { WritingLesson } from '../types';

export const WRITING_LESSONS: WritingLesson[] = [
  // STAGE 1: SENTENCE FOUNDATIONS (01 - 05)
  {
    id: 1,
    stage: 'Sentence Foundations',
    title: 'Clear Subject and Action',
    objective: 'Lead every sentence with a concrete subject and a strong, direct verb.',
    grammarRule:
      'English readers expect the main actor and action early in the sentence. Avoid hiding the real action inside weak nouns like "made a decision" or "had a discussion."',
    patternFormula: '[Specific Subject] + [Active Verb] + [Direct Object / Detail]',
    exampleBefore: 'There was a decision made by our study group to read two chapters.',
    exampleAfter: 'Our study group decided to read two chapters.',
    prompt: 'Write 3 sentences describing your morning routine using clear subjects and direct action verbs (avoid "there is/are").',
    checklist: [
      'Every sentence starts with a clear person, place, or thing.',
      'Each verb expresses a real action instead of "was" or "made."',
      'No unnecessary filler like "There was..." at the start.',
    ],
    translations: {
      ko: {
        title: '명확한 주어와 행동 동사',
        objective: '모든 문장을 구체적인 주어와 힘 있고 직접적인 동사로 시작하세요.',
        grammarRule:
          '영어 독자는 문장 앞부분에서 주체와 핵심 행동을 기대합니다. "결정을 내렸다(made a decision)"처럼 약한 명사형 대신 "결정했다(decided)" 같은 직접 동사를 쓰세요.',
        prompt: '"there is/are"를 피하고, 명확한 주어와 직접적인 동사를 사용해 아침 일과를 3문장으로 써 보세요.',
      },
      ja: {
        title: '明確な主語と動作動詞',
        objective: 'すべての文を具体的な主語と力強く直接的な動詞で始めましょう。',
        grammarRule:
          '英語の読者は文の前半で主役と主な動作を求めます。「made a decision」のような弱い名詞句に動作を隠さず、直接的な動詞を使いましょう。',
        prompt: '「there is/are」を使わず、明確な主語と直接的な動作動詞を使って朝の習慣を3文書いてみましょう。',
      },
      de: {
        title: 'Klares Subjekt und direktes Verb',
        objective: 'Beginne jeden Satz mit einem konkreten Subjekt und einem starken Verb.',
        grammarRule:
          'Englische Leser erwarten Handelnde und Handlung früh im Satz. Vermeide schwache Substantivierungen wie „made a decision“ statt „decided“.',
        prompt: 'Schreibe 3 Sätze über deine Morgenroutine mit klaren Subjekten und aktiven Verben (ohne „there is/are“).',
      },
      es: {
        title: 'Sujeto claro y acción directa',
        objective: 'Comienza cada oración con un sujeto concreto y un verbo directo y fuerte.',
        grammarRule:
          'En inglés se espera identificar pronto quién actúa y qué hace. Evita esconder la acción en frases débiles como «made a decision» en lugar de «decided».',
        prompt: 'Escribe 3 oraciones sobre tu rutina matutina usando sujetos claros y verbos de acción directos (evita «there is/are»).',
      },
    },
  },
  {
    id: 2,
    stage: 'Sentence Foundations',
    title: 'Mastering Articles: A, An, and The',
    objective: 'Distinguish between introducing something new (a/an) and referring to something known (the).',
    grammarRule:
      'Use "a" or "an" when mentioning a singular countable noun for the first time. Switch to "the" once both writer and reader know which specific item you mean.',
    patternFormula: 'First mention: a/an + noun -> Second mention: the + noun',
    exampleBefore: 'I bought the notebook yesterday. Notebook has green cover.',
    exampleAfter: 'I bought a notebook yesterday. The notebook has a green cover.',
    prompt: 'Write a short 4-sentence story about finding an object on your desk and using it. Check every singular noun for a/an/the.',
    checklist: [
      'Used "a" before consonant sounds and "an" before vowel sounds.',
      'Used "the" when referring back to an item already introduced.',
      'No bare singular countable nouns left without an article.',
    ],
    translations: {
      ko: {
        title: '관사 정복하기: A, An, The',
        objective: '새로운 대상을 소개할 때(a/an)와 이미 알려진 대상을 가리킬 때(the)를 구분하세요.',
        grammarRule:
          '단수 가산 명사를 처음 언급할 때는 a/an을 씁니다. 글쓴이와 독자 모두가 어느 특정 대상인지 알게 되면 the로 바꿉니다.',
        prompt: '책상 위에서 물건 하나를 발견해 사용하는 짧은 4문장 이야기를 쓰고, 모든 단수 명사의 관사(a/an/the)를 점검하세요.',
      },
      ja: {
        title: '冠詞の使い分け：A, An, The',
        objective: '初登場のもの（a/an）と特定されたもの（the）を正確に使い分けましょう。',
        grammarRule:
          '可算名詞の単数形を初めて出すときは a/an を使います。書き手と読み手の双方がどれを指すか分かった段階から the に切り替えます。',
        prompt: '机の上で物を見つけて使う4文の短い物語を書き、すべての単数名詞に a/an/the が正しく付いているか確認しましょう。',
      },
      de: {
        title: 'Artikel sicher nutzen: A, An und The',
        objective: 'Unterscheide zwischen neu eingeführten (a/an) und bereits bekannten Dingen (the).',
        grammarRule:
          'Verwende „a/an“ bei der ersten Erwähnung eines zählbaren Substantivs im Singular und wechsle zu „the“, sobald klar ist, welches gemeint ist.',
        prompt: 'Schreibe eine 4-Satz-Geschichte über einen Gegenstand auf deinem Schreibtisch und prüfe jeden Singular auf a/an/the.',
      },
      es: {
        title: 'Dominar los artículos: A, An y The',
        objective: 'Distingue entre presentar algo nuevo (a/an) y referirte a algo ya conocido (the).',
        grammarRule:
          'Usa «a/an» al mencionar por primera vez un sustantivo contable en singular. Cambia a «the» cuando el lector ya sabe de qué objeto hablas.',
        prompt: 'Escribe una historia breve de 4 oraciones sobre un objeto en tu escritorio y revisa a/an/the en cada sustantivo singular.',
      },
    },
  },
  {
    id: 3,
    stage: 'Sentence Foundations',
    title: 'Prepositions of Time & Place',
    objective: 'Anchor events accurately with at, on, and in.',
    grammarRule:
      'Think of a pyramid from narrow to wide: "at" marks exact times and points (at 7:00, at the door); "on" marks days and surfaces (on Monday, on the table); "in" marks months, seasons, and enclosed spaces (in October, in the room).',
    patternFormula: 'AT (exact point) < ON (day / surface) < IN (month / inside space)',
    exampleBefore: 'We meet in Friday morning on 9 a.m. in the library entrance.',
    exampleAfter: 'We meet on Friday morning at 9 a.m. at the library entrance.',
    prompt: 'Describe an upcoming weekend plan in 4 sentences using at least two uses each of "at," "on," and "in."',
    checklist: [
      'Used "at" for clock times and specific locations.',
      'Used "on" for days of the week, dates, and surfaces.',
      'Used "in" for months, years, or enclosed rooms/cities.',
    ],
    translations: {
      ko: {
        title: '시간과 장소의 전치사 (at, on, in)',
        objective: 'at, on, in을 사용해 사건의 시간과 위치를 정확하게 고정하세요.',
        grammarRule:
          '좁은 범위에서 넓은 범위로 기억하세요: at은 정확한 시각/지점, on은 요일/날짜/표면, in은 월/계절/안쪽 공간에 씁니다.',
        prompt: '이번 주말 계획을 4문장으로 쓰되, "at", "on", "in"을 각각 최소 두 번 이상 자연스럽게 포함해 보세요.',
      },
      ja: {
        title: '時間と場所の前置詞（at, on, in）',
        objective: 'at・on・in を使って出来事の時間と場所を正確に位置づけましょう。',
        grammarRule:
          '点から広がりへとイメージします：at は正確な時刻・地点、on は曜日・日付・表面、in は月・季節・囲まれた空間に使います。',
        prompt: '週末の予定を4文で書き、「at」「on」「in」をそれぞれ少なくとも2回ずつ使ってみましょう。',
      },
      de: {
        title: 'Präpositionen für Zeit & Ort',
        objective: 'Verankere Ereignisse präzise mit at, on und in.',
        grammarRule:
          'Von punktgenau bis weit: „at“ für Uhrzeiten und genaue Punkte, „on“ für Wochentage und Oberflächen, „in“ für Monate, Jahre und Räume.',
        prompt: 'Beschreibe einen Wochenendplan in 4 Sätzen und verwende „at“, „on“ und „in“ jeweils mindestens zweimal.',
      },
      es: {
        title: 'Preposiciones de tiempo y lugar',
        objective: 'Sitúa hechos con precisión usando at, on e in.',
        grammarRule:
          'De lo puntual a lo amplio: «at» para horas y puntos exactos, «on» para días y superficies, «in» para meses, años y espacios cerrados.',
        prompt: 'Describe un plan de fin de semana en 4 oraciones usando «at», «on» e «in» al menos dos veces cada una.',
      },
    },
  },
  {
    id: 4,
    stage: 'Sentence Foundations',
    title: 'Active Voice Over Passive Clutter',
    objective: 'Prefer active sentences unless the receiver of the action is genuinely the focus.',
    grammarRule:
      'Active voice places the doer first and keeps prose energetic. Passive voice ("was written by") is useful in science or formal reports when the actor is unknown, but overusing it makes stories feel distant.',
    patternFormula: '[Doer] + [Verb] + [Receiver]',
    exampleBefore: 'The wooden lamp was turned on by Elena before the book was opened by her.',
    exampleAfter: 'Elena switched on the wooden lamp and opened her book.',
    prompt: 'Write 4 active-voice sentences describing how someone prepares a meal or brews tea.',
    checklist: [
      'Named the person performing each action.',
      'Avoided unnecessary "was + past participle + by" constructions.',
      'Sentences read smoothly with natural momentum.',
    ],
    translations: {
      ko: {
        title: '수동태의 군더더기 대신 능동태 쓰기',
        objective: '행동의 대상이 진짜 초점이 아닌 이상 능동태 문장을 우선 사용하세요.',
        grammarRule:
          '능동태는 행위자를 앞에 두어 문장에 생동감을 줍니다. 수동태를 남발하면 글이 멀고 답답하게 느껴집니다.',
        prompt: '누군가 식사를 준비하거나 차를 우리는 과정을 4개의 능동태 문장으로 생생하게 묘사해 보세요.',
      },
      ja: {
        title: '受動態より能動態を選ぶ',
        objective: '受け手が主役でない限り、生き生きとした能動態を使いましょう。',
        grammarRule:
          '能動態は行為者を主語にすることで文章に勢いを与えます。不要な受動態（was 〜 by）を減らすと読みやすくなります。',
        prompt: '誰かが食事を作る、またはお茶を淹れる様子を4つの能動態の文で書いてみましょう。',
      },
      de: {
        title: 'Aktiv statt schwerfälligem Passiv',
        objective: 'Bevorzuge aktive Sätze, sofern nicht das Objekt im Mittelpunkt steht.',
        grammarRule:
          'Aktive Verben halten Texte lebendig und direkt. Zu viele Passivkonstruktionen machen Sätze umständlich.',
        prompt: 'Schreibe 4 aktive Sätze darüber, wie jemand eine Mahlzeit zubereitet oder Tee aufbrüht.',
      },
      es: {
        title: 'Voz activa en lugar de pasiva pesada',
        objective: 'Prefiere oraciones activas salvo cuando el foco sea quien recibe la acción.',
        grammarRule:
          'La voz activa coloca a quien actúa al frente y da energía al texto; abusar de la pasiva vuelve la lectura distante.',
        prompt: 'Escribe 4 oraciones en voz activa describiendo cómo alguien prepara una comida o sirve té.',
      },
    },
  },
  {
    id: 5,
    stage: 'Sentence Foundations',
    title: 'Joining Ideas with Coordinating Conjunctions',
    objective: 'Connect two complete thoughts smoothly using and, but, so, or yet.',
    grammarRule:
      'When joining two independent clauses with a coordinating conjunction (for, and, nor, but, or, yet, so), place a comma before the conjunction so the reader sees the turning point cleanly.',
    patternFormula: '[Independent Clause], + [and / but / so / yet] + [Independent Clause].',
    exampleBefore: 'The rain started suddenly. We stayed inside and reviewed flashcards.',
    exampleAfter: 'The rain started suddenly, so we stayed inside and reviewed flashcards.',
    prompt: 'Write 3 compound sentences about study habits using "but," "so," and "yet" with proper commas.',
    checklist: [
      'Both halves could stand alone as complete sentences.',
      'Placed a comma right before the conjunction.',
      'Chosen conjunction accurately reflects contrast (but/yet) or result (so).',
    ],
    translations: {
      ko: {
        title: '등위접속사로 생각 연결하기',
        objective: 'and, but, so, yet을 사용해 두 개의 완전한 생각을 매끄럽게 이어 보세요.',
        grammarRule:
          '두 개의 독립된 절을 등위접속사로 연결할 때는 접속사 바로 앞에 쉼표(,)를 찍어 문장의 전환점을 분명히 보여 줍니다.',
        prompt: '학습 습관에 대해 "but", "so", "yet"과 올바른 쉼표를 각각 활용한 중문 3개를 작성해 보세요.',
      },
      ja: {
        title: '等位接続詞で考えをつなぐ',
        objective: 'and・but・so・yet を使って2つの独立した文を自然につなぎましょう。',
        grammarRule:
          '2つの独立節を等位接続詞で結ぶときは、接続詞の前にコンマを置くと意味の切れ目が明確になります。',
        prompt: '学習習慣について「but」「so」「yet」と正しいコンマを使った重文を3つ書いてみましょう。',
      },
      de: {
        title: 'Gedanken mit Konjunktionen verbinden',
        objective: 'Verknüpfe zwei vollständige Sätze flüssig mit and, but, so oder yet.',
        grammarRule:
          'Werden zwei Hauptsätze im Englischen mit „and, but, so, yet“ verbunden, steht vor der Konjunktion ein Komma.',
        prompt: 'Schreibe 3 Satzverbindungen über Lerngewohnheiten mit „but“, „so“ und „yet“ samt Komma.',
      },
      es: {
        title: 'Unir ideas con conjunciones coordinantes',
        objective: 'Conecta dos pensamientos completos con fluidez usando and, but, so o yet.',
        grammarRule:
          'Al unir dos cláusulas independientes con una conjunción coordinante, coloca una coma antes de la conjunción para marcar el giro.',
        prompt: 'Escribe 3 oraciones compuestas sobre hábitos de estudio usando «but», «so» y «yet» con sus comas.',
      },
    },
  },

  // STAGE 2: TENSES & PRECISION (06 - 10)
  {
    id: 6,
    stage: 'Tenses & Precision',
    title: 'Habits vs. Happening Now',
    objective: 'Contrast Present Simple (routines & truths) with Present Continuous (right now).',
    grammarRule:
      'Use Present Simple ("She reads every evening") for repeated habits and facts. Use Present Continuous ("She is reading a novel this week") for actions in progress at this moment or temporary phases.',
    patternFormula: 'Routine: Subject + V(s) | Now/Temporary: Subject + am/is/are + V-ing',
    exampleBefore: 'Usually I am drinking coffee at 8, and right now I write in my journal.',
    exampleAfter: 'Usually I drink coffee at 8, and right now I am writing in my journal.',
    prompt: 'Write 4 sentences comparing what you do every week with what you are working on today.',
    checklist: [
      'Used Present Simple for permanent habits and schedules.',
      'Used Present Continuous (be + -ing) for current or temporary actions.',
      'Matched singular third-person verbs with -s (e.g., "writes").',
    ],
    translations: {
      ko: {
        title: '습관(현재시제) vs 지금 진행 중인 일(현재진행형)',
        objective: '반복되는 습관(현재시제)과 지금 이 순간 진행 중인 일(현재진행형)을 정확히 대비하세요.',
        grammarRule:
          '반복되는 일과 사실에는 단순 현재형을, 지금 진행 중이거나 일시적인 상황에는 be + -ing 현재진행형을 씁니다.',
        prompt: '매주 하는 일상 습관과 오늘 지금 하고 있는 일을 비교하는 4문장을 써 보세요.',
      },
      ja: {
        title: '習慣（現在形）と今の進行（現在進行形）',
        objective: '繰り返す習慣を表す現在形と、今まさに進行中の現在進行形を対比させましょう。',
        grammarRule:
          '日課や事実には現在形を、今行っている動作や一時的な取り組みには be + -ing の現在進行形を使います。',
        prompt: '毎週の習慣と今日取り組んでいることを対比させて4文書いてみましょう。',
      },
      de: {
        title: 'Gewohnheit vs. Momentaufnahme',
        objective: 'Grenze Present Simple (Routinen) sauber vom Present Continuous (jetzt) ab.',
        grammarRule:
          'Nutze Present Simple für feste Gewohnheiten und Fakten, und Present Continuous (am/is/are + -ing) für laufende Handlungen.',
        prompt: 'Schreibe 4 Sätze, die deine wöchentlichen Gewohnheiten mit dem vergleichen, was du heute tust.',
      },
      es: {
        title: 'Hábitos frente a lo que ocurre ahora',
        objective: 'Contrasta el Presente Simple (rutinas) con el Presente Continuo (en este momento).',
        grammarRule:
          'Usa Presente Simple para hábitos repetidos y hechos; usa Presente Continuo (be + -ing) para acciones en curso o etapas temporales.',
        prompt: 'Escribe 4 oraciones comparando lo que haces cada semana con lo que estás trabajando hoy.',
      },
    },
  },
  {
    id: 7,
    stage: 'Tenses & Precision',
    title: 'Storytelling in Past Simple & Continuous',
    objective: 'Set the background scene with Past Continuous and deliver the sudden event in Past Simple.',
    grammarRule:
      'In past narratives, Past Continuous ("was walking," "were talking") paints the ongoing background atmosphere, while Past Simple ("spotted," "rang") marks the completed action that interrupts or moves the story forward.',
    patternFormula: 'While [Subject + was/were + V-ing], [Subject + Past Simple Verb].',
    exampleBefore: 'While I walked home, the sky was turning amber and a heron landed.',
    exampleAfter: 'While I was walking home, the sky turned amber and a heron landed nearby.',
    prompt: 'Write a 4-sentence memory about an unexpected moment outdoors using both Past Continuous and Past Simple.',
    checklist: [
      'Used was/were + -ing to set the background action.',
      'Used Past Simple for the main event or interruption.',
      'Kept all verbs consistently in the past timeframe.',
    ],
    translations: {
      ko: {
        title: '과거시제와 과거진행형으로 이야기 들려주기',
        objective: '과거진행형으로 배경 장면을 깔고, 단순 과거형으로 핵심 사건을 전달하세요.',
        grammarRule:
          '과거 서사에서 과거진행형(was/were -ing)은 배경 분위기를 그리고, 단순 과거형은 그 와중에 일어난 사건이나 전환점을 나타냅니다.',
        prompt: '야외에서 겪은 뜻밖의 순간을 과거진행형과 단순 과거형을 함께 사용해 4문장으로 들려주세요.',
      },
      ja: {
        title: '過去形と過去進行形でのストーリーテリング',
        objective: '過去進行形で背景を描き、単純過去形で出来事の動きを伝えましょう。',
        grammarRule:
          '過去の物語では、was/were + -ing が続いていた背景を示し、過去形がその最中に起きた出来事を示します。',
        prompt: '屋外で経験した思いがけない出来事について、過去進行形と過去形を混ぜて4文書いてみましょう。',
      },
      de: {
        title: 'Erzählen im Past Simple & Continuous',
        objective: 'Zeichne den Hintergrund im Past Continuous und das Ereignis im Past Simple.',
        grammarRule:
          '„Was/were + -ing“ beschreibt die laufende Hintergrundszene, während das Past Simple das eintretende Ereignis markiert.',
        prompt: 'Schreibe eine 4-Satz-Erinnerung an einen unerwarteten Moment draußen mit beiden Zeitformen.',
      },
      es: {
        title: 'Narrar en Pasado Simple y Continuo',
        objective: 'Crea el ambiente de fondo con Pasado Continuo y marca el suceso con Pasado Simple.',
        grammarRule:
          'En relatos pasados, «was/were + -ing» describe la escena en curso y el Pasado Simple introduce la acción puntual que avanza la historia.',
        prompt: 'Escribe un recuerdo de 4 oraciones sobre un momento inesperado al aire libre usando ambos tiempos.',
      },
    },
  },
  {
    id: 8,
    stage: 'Tenses & Precision',
    title: 'Bridging Past to Present with Present Perfect',
    objective: 'Connect past experience or ongoing duration to the present moment using have/has + past participle.',
    grammarRule:
      'Use Present Perfect ("I have studied English for three years") when an action began in the past and still matters now—never pair it with a finished past timestamp like "yesterday" or "in 2021."',
    patternFormula: 'Subject + have/has + Past Participle (+ for / since / already / yet)',
    exampleBefore: 'I have read that essay yesterday, and I learned three idioms since morning.',
    exampleAfter: 'I read that essay yesterday, and I have learned three idioms since this morning.',
    prompt: 'Write 4 sentences about skills you have built over time using "for," "since," and "already."',
    checklist: [
      'Used have/has + past participle accurately.',
      'Avoided finished-time words (like "yesterday") with Present Perfect.',
      'Used "for" with durations and "since" with starting points.',
    ],
    translations: {
      ko: {
        title: '현재완료로 과거와 현재 잇기',
        objective: 'have/has + 과거분사를 사용해 과거의 경험이나 지속된 기간을 현재와 연결하세요.',
        grammarRule:
          '과거에 시작해 현재까지 이어지거나 지금 영향을 미치는 일에는 현재완료를 씁니다. "yesterday"처럼 끝난 과거 시점 부사와는 함께 쓰지 않습니다.',
        prompt: '"for", "since", "already"를 사용해 시간이 지나며 길러 온 실력에 대해 4문장을 써 보세요.',
      },
      ja: {
        title: '現在完了形で過去と現在をつなぐ',
        objective: 'have/has + 過去分詞を使い、過去の経験や継続を現在と結びつけましょう。',
        grammarRule:
          '過去に始まり今も続いていることや現在の結果には現在完了形を使います。「yesterday」など完全に終わった過去の時点とは併用しません。',
        prompt: '「for」「since」「already」を使って、時間をかけて身につけた力について4文書いてみましょう。',
      },
      de: {
        title: 'Vergangenheit und Gegenwart mit Present Perfect verbinden',
        objective: 'Verbinde Erfahrungen oder Dauer mit der Gegenwart durch have/has + Partizip.',
        grammarRule:
          'Nutze Present Perfect für Handlungen mit Gegenwartsbezug („for three years“, „since Monday“), jedoch nie mit abgeschlossenen Zeitangaben wie „yesterday“.',
        prompt: 'Schreibe 4 Sätze über Fähigkeiten, die du über die Zeit aufgebaut hast, mit „for“, „since“ und „already“.',
      },
      es: {
        title: 'Unir pasado y presente con el Presente Perfecto',
        objective: 'Conecta experiencias pasadas o duraciones actuales con have/has + participio.',
        grammarRule:
          'Usa el Presente Perfecto para acciones ligadas al presente; nunca lo combines con marcadores cerrados del pasado como «yesterday».',
        prompt: 'Escribe 4 oraciones sobre habilidades que has desarrollado usando «for», «since» y «already».',
      },
    },
  },
  {
    id: 9,
    stage: 'Tenses & Precision',
    title: 'Nuance with Modal Verbs',
    objective: 'Calibrate certainty, advice, and possibility using might, could, should, and must.',
    grammarRule:
      'Modal verbs let writers avoid sounding overly rigid. "Must" expresses strong certainty or obligation, "should" offers reasoned advice, and "might/could" leave room for gentle possibility.',
    patternFormula: 'Subject + [might / could / should / must] + Base Verb',
    exampleBefore: 'Maybe reading aloud is possibly good and you have to try it.',
    exampleAfter: 'Reading aloud could sharpen your rhythm, so you should try it for five minutes.',
    prompt: 'Write a 4-sentence recommendation to a friend learning a new skill using three different modal verbs.',
    checklist: [
      'Followed every modal directly with a base verb (no "to" after must/should/might).',
      'Matched modal strength to your intended tone.',
      'Avoided redundant certainty words like "maybe... might."',
    ],
    translations: {
      ko: {
        title: '조동사로 어감의 강도 조절하기',
        objective: 'might, could, should, must를 사용해 확신, 조언, 가능성의 정도를 세밀하게 조절하세요.',
        grammarRule:
          '조동사를 잘 쓰면 글이 지나치게 단정적으로 들리지 않습니다. must는 강한 확신/의무, should는 합리적 조언, might/could는 열린 가능성을 나타냅니다.',
        prompt: '새로운 기술을 배우는 친구에게 세 가지 서로 다른 조동사를 사용해 4문장으로 조언을 써 보세요.',
      },
      ja: {
        title: '助動詞でニュアンスの度合いを調整する',
        objective: 'might・could・should・must を使い分け、確信・助言・可能性の強さを調整しましょう。',
        grammarRule:
          '助動詞を使うと断定を避けた丁寧な表現ができます。must は強い確信や義務、should は妥当な助言、might/could は可能性を示します。',
        prompt: '新しいスキルを学ぶ友人に向けて、3種類の助動詞を使った4文のアドバイスを書いてみましょう。',
      },
      de: {
        title: 'Feine Abstufung mit Modalverben',
        objective: 'Steuere Gewissheit, Rat und Möglichkeit präzise mit might, could, should und must.',
        grammarRule:
          'Modalverben verhindern starre Behauptungen und stehen immer direkt vor dem Infinitiv ohne „to“.',
        prompt: 'Schreibe einem Freund 4 Sätze mit drei verschiedenen Modalverben als Empfehlung für ein neues Hobby.',
      },
      es: {
        title: 'Matizar el tono con verbos modales',
        objective: 'Ajusta certeza, consejo y posibilidad con might, could, should y must.',
        grammarRule:
          'Los verbos modales evitan sonar tajante y van seguidos directamente del verbo base sin «to».',
        prompt: 'Escribe 4 oraciones de consejo para un amigo que aprende algo nuevo usando tres modales distintos.',
      },
    },
  },
  {
    id: 10,
    stage: 'Tenses & Precision',
    title: 'Conditionals: Real Plans vs. Imagined Worlds',
    objective: 'Distinguish likely future outcomes (First Conditional) from hypothetical ones (Second Conditional).',
    grammarRule:
      'For realistic future plans, pair Present Simple with "will" ("If you write daily, you will notice progress"). For imagined or unlikely scenarios, pair Past Simple with "would" ("If I lived near the sea, I would walk at dawn").',
    patternFormula: 'Real: If + Present, will + Verb | Imagined: If + Past, would + Verb',
    exampleBefore: 'If I will have more time tomorrow, I would study twenty new words.',
    exampleAfter: 'If I have more time tomorrow, I will study twenty new words.',
    prompt: 'Write 2 real conditional sentences about next week and 2 imagined conditional sentences about a dream workspace.',
    checklist: [
      'Never placed "will" or "would" inside the "if" clause itself.',
      'Matched Present + will for realistic plans.',
      'Matched Past + would for hypothetical situations.',
    ],
    translations: {
      ko: {
        title: '조건문: 현실적 계획 vs 가상의 상상',
        objective: '실현 가능한 미래 계획(1차 조건문)과 가정적인 상상(2차 조건문)을 구분하세요.',
        grammarRule:
          '현실적인 계획은 If + 현재형, will을 씁니다. 상상이나 가상의 상황은 If + 과거형, would를 씁니다. if절 안에는 will/would를 쓰지 않습니다.',
        prompt: '다음 주에 대한 현실적 조건문 2개와 이상적인 작업 공간에 대한 가정적 조건문 2개를 써 보세요.',
      },
      ja: {
        title: '条件文：現実の計画と仮定の世界',
        objective: '現実的な未来の予測（第1条件文）と仮定の想像（第2条件文）を書き分けましょう。',
        grammarRule:
          '現実的な予定には「If + 現在形, will」、仮定の話には「If + 過去形, would」を使います。if 節の中に will や would は入れません。',
        prompt: '来週の現実的な予定を2文、理想の仕事部屋についての仮定を2文書いてみましょう。',
      },
      de: {
        title: 'Bedingungssätze: Reale Pläne vs. Gedankenexperimente',
        objective: 'Trenne wahrscheinliche Pläne (If + Present, will) von hypothetischen Szenarien (If + Past, would).',
        grammarRule:
          'Im „if“-Satz selbst steht im Englischen kein „will“ oder „would“.',
        prompt: 'Schreibe 2 reale Bedingungssätze über nächste Woche und 2 hypothetische über einen Traum-Arbeitsplatz.',
      },
      es: {
        title: 'Condicionales: planes reales frente a hipótesis',
        objective: 'Distingue resultados probables (If + Presente, will) de escenarios imaginados (If + Pasado, would).',
        grammarRule:
          'Nunca coloques «will» ni «would» dentro de la cláusula introducida por «if».',
        prompt: 'Escribe 2 condicionales reales sobre la próxima semana y 2 imaginarias sobre tu escritorio ideal.',
      },
    },
  },

  // STAGE 3: PARAGRAPH ARCHITECTURE (11 - 15)
  {
    id: 11,
    stage: 'Paragraph Architecture',
    title: 'The Focused Topic Sentence',
    objective: 'Open every paragraph with one clear claim that predicts what the rest of the paragraph will prove.',
    grammarRule:
      'A topic sentence is neither too broad ("Books are good") nor a tiny isolated fact ("The book has 180 pages"). It names the topic plus a specific controlling idea.',
    patternFormula: '[Specific Topic] + [Clear Controlling Idea / Claim]',
    exampleBefore: 'Libraries are buildings with books. I like going there because it is quiet and bright.',
    exampleAfter: 'Neighborhood libraries remain irreplaceable because they offer quiet focus without commercial pressure.',
    prompt: 'Write one strong topic sentence and 3 supporting sentences about why learning by hand or flashcards works well.',
    checklist: [
      'First sentence states both the subject and a specific angle.',
      'All 3 following sentences directly support that opening claim.',
      'No unrelated ideas wander into the paragraph.',
    ],
    translations: {
      ko: {
        title: '초점이 분명한 주제문 쓰기',
        objective: '모든 문단의 첫머리를 나머지 문단 내용을 예고하는 하나의 명확한 주장으로 여세요.',
        grammarRule:
          '주제문은 너무 막연하지도, 단순한 조각 사실에 그치지도 않아야 합니다. 주제와 구체적인 핵심 관점을 함께 담아야 합니다.',
        prompt: '손글씨나 플래시카드 학습이 효과적인 이유에 대해 탄탄한 주제문 1개와 뒷받침 문장 3개를 써 보세요.',
      },
      ja: {
        title: '焦点の定まったトピックセンテンス',
        objective: '段落の冒頭で、その段落が何を論じるかを示す明確な主張を打ち立てましょう。',
        grammarRule:
          'トピックセンテンスは広すぎず狭すぎず、「主題＋筆者の切り口」の2つを備えている必要があります。',
        prompt: '手書きやフラッシュカードによる学習が効果的な理由について、トピックセンテンス1文と裏付け3文を書いてみましょう。',
      },
      de: {
        title: 'Der präzise Kernsatz (Topic Sentence)',
        objective: 'Eröffne jeden Absatz mit einer klaren Kernaussage, die den Rest des Absatzes lenkt.',
        grammarRule:
          'Ein guter Kernsatz verbindet das Thema mit einer gezielten Perspektive statt zu allgemein zu bleiben.',
        prompt: 'Schreibe einen starken Kernsatz und 3 stützende Sätze darüber, warum Lernkarten gut funktionieren.',
      },
      es: {
        title: 'La oración temática enfocada',
        objective: 'Abre cada párrafo con una idea central clara que anticipe lo que vas a demostrar.',
        grammarRule:
          'Una oración temática combina el tema concreto con una idea rectora específica, evitando generalidades vacías.',
        prompt: 'Escribe una oración temática sólida y 3 oraciones de apoyo sobre por qué funcionan las tarjetas de estudio.',
      },
    },
  },
  {
    id: 12,
    stage: 'Paragraph Architecture',
    title: 'Illustrating Claims with Concrete Examples',
    objective: 'Turn abstract advice into memorable writing with specific, grounded instances.',
    grammarRule:
      'Whenever you make a general statement ("Small habits help"), immediately follow with "For instance," or an exact detail so the reader can picture it.',
    patternFormula: '[General Claim]. For example, [Specific Person / Moment / Number].',
    exampleBefore: 'Consistent practice improves vocabulary a lot over time.',
    exampleAfter: 'Consistent practice builds lasting vocabulary; reviewing just ten words over morning tea adds 300 words in a single month.',
    prompt: 'Take a general opinion about learning or cooking and write a 4-sentence paragraph anchored by one concrete example.',
    checklist: [
      'Included at least one concrete detail (a time, number, or real object).',
      'Connected the example smoothly back to the main point.',
      'Avoided repeating the same abstract claim in different words.',
    ],
    translations: {
      ko: {
        title: '구체적인 사례로 주장 뒷받침하기',
        objective: '추상적인 조언을 구체적이고 생생한 사례를 통해 기억에 남는 글로 바꾸세요.',
        grammarRule:
          '일반적인 주장을 했다면 즉시 구체적인 예시, 숫자, 혹은 장면을 덧붙여 독자가 눈앞에 그릴 수 있게 하세요.',
        prompt: '공부나 요리에 대한 일반적인 생각을 하나 골라, 구체적인 예시 한 가지가 중심을 잡는 4문장 문단을 써 보세요.',
      },
      ja: {
        title: '具体例で主張を裏付ける',
        objective: '抽象的な意見を、具体的で実感のこもった事例によって印象的な文章に変えましょう。',
        grammarRule:
          '一般的な主張を述べた直後に、「For example」や具体的な数字・場面を添えると説得力が一気に高まります。',
        prompt: '学習や料理についての一般的な意見を1つ選び、1つの具体例を軸にした4文の段落を書いてみましょう。',
      },
      de: {
        title: 'Behauptungen mit konkreten Beispielen belegen',
        objective: 'Verwandle abstrakte Aussagen durch präzise Details in anschauliche Prosa.',
        grammarRule:
          'Lass auf eine allgemeine Aussage sofort ein greifbares Beispiel mit Zahlen, Orten oder Handlungen folgen.',
        prompt: 'Nimm eine allgemeine Aussage über das Lernen oder Kochen und verankere sie in 4 Sätzen mit einem konkreten Beispiel.',
      },
      es: {
        title: 'Ilustrar ideas con ejemplos concretos',
        objective: 'Convierte afirmaciones abstractas en escritura memorable mediante detalles concretos.',
        grammarRule:
          'Tras una idea general, aporta de inmediato un ejemplo específico con datos, momentos u objetos reales.',
        prompt: 'Toma una opinión general sobre estudiar o cocinar y escribe un párrafo de 4 oraciones con un ejemplo concreto.',
      },
    },
  },
  {
    id: 13,
    stage: 'Paragraph Architecture',
    title: 'Transitional Bridges Between Ideas',
    objective: 'Guide readers cleanly across shifts in time, cause, or contrast.',
    grammarRule:
      'Transitions act like road signs: use "Consequently" or "As a result" for cause and effect; "However" or "On the other hand" for contrast; "Meanwhile" or "Eventually" for time progression.',
    patternFormula: '[Idea A]. [Transition word], [Idea B].',
    exampleBefore: 'She felt nervous about writing essays. She practiced ten minutes daily and felt proud.',
    exampleAfter: 'At first, she felt nervous about writing essays. Over time, however, ten minutes of daily practice gave her quiet confidence.',
    prompt: 'Write a 4-sentence paragraph showing a change from difficulty to progress using at least two transition markers.',
    checklist: [
      'Used transitions accurately for cause, time, or contrast.',
      'Punctuated introductory transitions (e.g., "However,") properly.',
      'Flow between sentences feels effortless rather than abrupt.',
    ],
    translations: {
      ko: {
        title: '생각과 생각을 잇는 전환의 다리',
        objective: '시간, 인과, 대조의 전환을 자연스럽게 안내하는 연결어를 활용하세요.',
        grammarRule:
          '연결어는 글의 이정표입니다. 인과에는 Consequently, 대조에는 However, 시간 흐름에는 Meanwhile/Eventually 등을 알맞게 배치하세요.',
        prompt: '어려움에서 성장으로 이어지는 변화를 최소 두 개의 연결어를 포함해 4문장으로 작성해 보세요.',
      },
      ja: {
        title: 'アイデアをつなぐ橋渡しの表現',
        objective: '時間・因果・対比の変化を自然に示すつなぎ言葉（トランジション）を使いましょう。',
        grammarRule:
          '接続表現は道標の役割を果たします。結果には Consequently、対比には However、時間経過には Eventually などを使い分けます。',
        prompt: '困難から上達への変化を、少なくとも2つのつなぎ表現を使って4文の段落で書いてみましょう。',
      },
      de: {
        title: 'Übergänge als Brücken zwischen Gedanken',
        objective: 'Führe Lesende sauber durch Wechsel von Zeit, Ursache oder Kontrast.',
        grammarRule:
          'Übergangswörter wie „However,“, „Consequently,“ oder „Eventually,“ wirken wie Wegweiser im Text.',
        prompt: 'Schreibe einen 4-Satz-Absatz über eine Entwicklung von Schwierigkeit zu Fortschritt mit mindestens zwei Übergängen.',
      },
      es: {
        title: 'Puentes de transición entre ideas',
        objective: 'Guía al lector con claridad a través de cambios de tiempo, causa o contraste.',
        grammarRule:
          'Los conectores funcionan como señales: «Consequently» para causa, «However» para contraste y «Eventually» para avance temporal.',
        prompt: 'Escribe un párrafo de 4 oraciones sobre pasar de la dificultad al progreso usando al menos dos conectores.',
      },
    },
  },
  {
    id: 14,
    stage: 'Paragraph Architecture',
    title: 'Sensory & Descriptive Precision',
    objective: 'Replace generic adjectives ("nice," "very good") with sensory verbs and specific nouns.',
    grammarRule:
      'Instead of piling up adverbs like "very" or "really," pick a single noun or verb that carries texture, light, sound, or temperature on its own.',
    patternFormula: 'Weak: very + generic adjective -> Strong: exact sensory verb/noun',
    exampleBefore: 'The very nice tea tasted really good in the very cold room.',
    exampleAfter: 'Warm roasted barley tea steamed in the ceramic mug while frost traced the windowpane.',
    prompt: 'Describe a quiet place you enjoy (a cafe, park bench, or desk) in 4 sentences without using "very," "really," or "nice."',
    checklist: [
      'Appealed to at least two senses (sight, sound, warmth, scent, touch).',
      'Avoided vague intensifiers ("very," "really") and "nice."',
      'Used exact nouns and vivid verbs.',
    ],
    translations: {
      ko: {
        title: '감각적이고 정밀한 묘사',
        objective: '"nice", "very good" 같은 막연한 형용사를 감각적인 동사와 구체적 명사로 바꾸세요.',
        grammarRule:
          '"very"나 "really"를 쌓기보다 빛, 소리, 온도, 질감을 스스로 품고 있는 정확한 명사나 동사 하나를 고르세요.',
        prompt: '"very", "really", "nice"를 쓰지 않고 내가 좋아하는 조용한 장소를 4문장으로 묘사해 보세요.',
      },
      ja: {
        title: '五感に響く精密な描写',
        objective: '「nice」「very good」のような曖昧な表現を、感覚的な動詞や具体的な名詞に置き換えましょう。',
        grammarRule:
          '「very」を重ねる代わりに、光・音・温度・手触りなどを直接伝える動詞や名詞を選びます。',
        prompt: '「very」「really」「nice」を使わずに、お気に入りの静かな場所を4文で描写してみましょう。',
      },
      de: {
        title: 'Sinnliche und präzise Beschreibung',
        objective: 'Ersetze blasse Adjektive („nice“, „very good“) durch sinnliche Verben und genaue Substantive.',
        grammarRule:
          'Statt „very“ anzuhäufen, wähle einzelne Verben und Nomen, die Klang, Licht oder Wärme selbst tragen.',
        prompt: 'Beschreibe einen ruhigen Lieblingsort in 4 Sätzen, ohne „very“, „really“ oder „nice“ zu benutzen.',
      },
      es: {
        title: 'Precisión sensorial y descriptiva',
        objective: 'Sustituye adjetivos genéricos («nice», «very good») por verbos sensoriales y sustantivos exactos.',
        grammarRule:
          'En lugar de acumular «very» o «really», elige un sustantivo o verbo que transmita luz, sonido o textura por sí solo.',
        prompt: 'Describe un lugar tranquilo que disfrutes en 4 oraciones sin usar «very», «really» ni «nice».',
      },
    },
  },
  {
    id: 15,
    stage: 'Paragraph Architecture',
    title: 'Concise Editing & Cutting Fluff',
    objective: 'Trim empty filler phrases so every remaining word earns its place.',
    grammarRule:
      'Cut padded openings like "In my personal opinion, I think that," "due to the fact that" (use "because"), and "in order to" (use "to"). Tighter sentences feel clearer and more confident.',
    patternFormula: 'due to the fact that -> because | in order to -> to | at this point in time -> now',
    exampleBefore: 'In my opinion, I personally think that daily reading is important in order to grow.',
    exampleAfter: 'Daily reading is essential to grow as a writer.',
    prompt: 'Write a 3-sentence summary of why sleep or focus matters, then tighten every phrase so not a single filler word remains.',
    checklist: [
      'Removed redundant pairs ("personally think," "in my opinion, I believe").',
      'Replaced wordy connectors with single-word equivalents.',
      'Every word contributes real meaning.',
    ],
    translations: {
      ko: {
        title: '간결한 퇴고와 군더더기 덜어 내기',
        objective: '남아 있는 모든 단어가 제 몫을 하도록 빈 껍데기 같은 수식 구문을 덜어 내세요.',
        grammarRule:
          '"In my personal opinion, I think", "due to the fact that"(→ because), "in order to"(→ to) 같은 장황한 표현을 줄이면 문장이 훨씬 또렷하고 자신감 있게 들립니다.',
        prompt: '수면이나 집중력이 중요한 이유를 3문장으로 쓴 뒤, 불필요한 군더더기가 하나도 남지 않도록 다듬어 보세요.',
      },
      ja: {
        title: '簡潔な推敲と無駄の削除',
        objective: '残されたすべての語が意味を持つように、冗長な決まり文句を削ぎ落としましょう。',
        grammarRule:
          '「due to the fact that」（→ because）や「in order to」（→ to）などの回りくどい表現を削ると、文章が引き締まり自信が伝わります。',
        prompt: '睡眠や集中力が大切な理由を3文で書き、無駄な語が一切残らないように引き締めてみましょう。',
      },
      de: {
        title: 'Prägnantes Kürzen & Ballast abwerfen',
        objective: 'Streiche leere Füllphrasen, sodass jedes verbleibende Wort zählt.',
        grammarRule:
          'Ersetze umständliche Wendungen wie „due to the fact that“ durch „because“ und „in order to“ durch „to“.',
        prompt: 'Schreibe 3 Sätze darüber, warum Schlaf oder Fokus wichtig ist, und streiche jedes überflüssige Füllwort.',
      },
      es: {
        title: 'Edición concisa y eliminación de relleno',
        objective: 'Recorta frases vacías para que cada palabra restante aporte valor real.',
        grammarRule:
          'Sustituye rodeos como «due to the fact that» por «because» o «in order to» por «to» para ganar claridad y fuerza.',
        prompt: 'Resume en 3 oraciones por qué importan el sueño o la concentración y elimina todo relleno innecesario.',
      },
    },
  },

  // STAGE 4: VOICE, TONE & PERSUASION (16 - 20)
  {
    id: 16,
    stage: 'Voice, Tone & Persuasion',
    title: 'Polite Formal Requests & Emails',
    objective: 'Balance warmth, clarity, and courtesy in professional messages.',
    grammarRule:
      'State your purpose clearly in the opening line, provide brief context, and soften requests with polite structures like "Could you please..." or "Would it be possible to..." before closing warmly.',
    patternFormula: 'Greeting -> Clear Purpose -> Brief Context -> Polite Request -> Sign-off',
    exampleBefore: 'Send me the reading list today. I need it fast.',
    exampleAfter: 'Could you please share the autumn reading list when convenient? Having it before Friday will help me prepare.',
    prompt: 'Draft a short 4-sentence email asking a teacher or colleague to review a document or reschedule a meeting.',
    checklist: [
      'Included a polite greeting and clear first-sentence purpose.',
      'Used courteous request phrasing ("Could you...", "Would you mind...").',
      'Ended with a concise, respectful thank-you.',
    ],
    translations: {
      ko: {
        title: '정중하고 격식 있는 요청과 이메일',
        objective: '전문적인 메시지에서 따뜻함, 명확함, 예의의 균형을 맞추세요.',
        grammarRule:
          '첫 문장에서 목적을 분명히 밝히고 짧은 배경을 설명한 뒤, "Could you please..."나 "Would it be possible to..."로 정중히 요청하세요.',
        prompt: '선생님이나 동료에게 문서 검토나 일정 변경을 정중히 부탁하는 4문장짜리 짧은 이메일을 작성해 보세요.',
      },
      ja: {
        title: '丁寧でフォーマルな依頼文とメール',
        objective: 'ビジネスや公式のメッセージで、温かさ・明快さ・礼儀正しさのバランスをとりましょう。',
        grammarRule:
          '冒頭で目的を明確に伝え、簡潔な背景を添えた上で、「Could you please...」や「Would it be possible to...」などの丁寧な表現で依頼します。',
        prompt: '先生や同僚に資料の確認または予定の変更をお願いする4文の短いメールを書いてみましょう。',
      },
      de: {
        title: 'Höfliche formelle Bitten & E-Mails',
        objective: 'Verbinde Freundlichkeit, Klarheit und Höflichkeit in professionellen Nachrichten.',
        grammarRule:
          'Nenne dein Anliegen gleich im ersten Satz und formuliere Bitten höflich mit „Could you please...“ oder „Would it be possible to...“.',
        prompt: 'Verfasse eine kurze E-Mail (4 Sätze) an eine Lehrkraft oder Kollegin mit der Bitte um Rückmeldung oder Terminänderung.',
      },
      es: {
        title: 'Solicitudes formales y correos corteses',
        objective: 'Equilibra calidez, claridad y cortesía en mensajes profesionales.',
        grammarRule:
          'Expón el propósito en la primera línea, da un contexto breve y suaviza la petición con «Could you please...» o «Would it be possible to...».',
        prompt: 'Redacta un correo breve de 4 oraciones pidiendo a un profesor o colega revisar un texto o cambiar una reunión.',
      },
    },
  },
  {
    id: 17,
    stage: 'Voice, Tone & Persuasion',
    title: 'Summarizing in Your Own Words',
    objective: 'Distill another author’s core idea accurately without copying their phrasing.',
    grammarRule:
      'To paraphrase cleanly, read the source, look away, and capture only the main claim and key reason in fresh sentence structure. Signal attribution with "The author argues that..." or "According to the passage..."',
    patternFormula: '[Author / Source] + [Reporting Verb: explains / argues / suggests] + [Core Idea in New Words].',
    exampleBefore: 'The text says reading slowly is rebellious and automated summaries are ubiquitous everywhere.',
    exampleAfter: 'The essay argues that careful, unhurried reading preserves independent judgment in an age of instant summaries.',
    prompt: 'Summarize the main message of a book, film, or lesson you enjoyed in 3 original sentences using a reporting verb.',
    checklist: [
      'Opened with a clear attribution ("The author suggests...", "This film explores...").',
      'Used fresh vocabulary and structure rather than copying verbatim.',
      'Focused only on the core meaning without adding personal opinions.',
    ],
    translations: {
      ko: {
        title: '내 언어로 핵심 요약하기',
        objective: '원문의 표현을 그대로 베끼지 않고 저자의 핵심 생각을 정확하게 압축해 보세요.',
        grammarRule:
          '좋은 요약(패러프레이징)을 하려면 내용을 읽고 시선을 뗀 뒤 핵심 주장과 이유만 새로운 문장 구조로 옮겨 적고, "The author argues that..." 같은 출처 표현을 붙입니다.',
        prompt: '좋아했던 책, 영화, 또는 수업의 핵심 메시지를 전달 동사를 사용해 3개의 독창적인 문장으로 요약해 보세요.',
      },
      ja: {
        title: '自分の言葉で要約する',
        objective: '元の表現を丸写しせず、筆者の核心的な主張を正確にまとめましょう。',
        grammarRule:
          '上手に言い換えるには、原文を閉じて要点と理由だけを新しい文構造で書き直し、「The author argues that...」などで出典を示します。',
        prompt: '好きな本・映画・授業の核心的なメッセージを、伝達動詞を使って自分なりの3文に要約してみましょう。',
      },
      de: {
        title: 'In eigenen Worten zusammenfassen',
        objective: 'Destilliere die Kernaussage einer Quelle, ohne deren Wortlaut zu kopieren.',
        grammarRule:
          'Leite Zusammenfassungen mit Verben wie „argues“, „explains“ oder „suggests“ ein und formuliere den Kern in eigener Satzstruktur.',
        prompt: 'Fasse die Hauptaussage eines Buches, Films oder einer Lektion in 3 eigenen Sätzen mit einem Einleitungsverb zusammen.',
      },
      es: {
        title: 'Resumir con tus propias palabras',
        objective: 'Sintetiza la idea central de otro autor con fidelidad sin copiar sus frases.',
        grammarRule:
          'Para parafrasear bien, expresa la tesis principal con tu propia estructura e introduce la fuente con verbos como «argues» o «suggests».',
        prompt: 'Resume el mensaje principal de un libro, película o lección en 3 oraciones originales usando un verbo introductorio.',
      },
    },
  },
  {
    id: 18,
    stage: 'Voice, Tone & Persuasion',
    title: 'Balanced Contrast & Concession',
    objective: 'Acknowledge an opposing point gracefully before presenting your own using although and while.',
    grammarRule:
      'Strong persuasive writers admit valid counterpoints. Use "Although [counterpoint], [main claim]"—and remember: never write both "Although" and "but" in the same sentence.',
    patternFormula: 'Although [Valid Counterpoint], [Your Stronger Point].',
    exampleBefore: 'Although flashcards feel repetitive, but they really help memory.',
    exampleAfter: 'Although flashcards can feel repetitive at first, brief daily sessions build remarkable recall.',
    prompt: 'Write 3 balanced concession sentences about technology, remote work, or study tools using "although," "while," and "even though."',
    checklist: [
      'Acknowleged the other side fairly in the opening clause.',
      'Never combined "although/even though" with "but" in the same sentence.',
      'Landed the main emphasis in the second clause.',
    ],
    translations: {
      ko: {
        title: '균형 잡힌 대조와 양보 표현 (Although / While)',
        objective: 'although와 while을 사용해 반대 측면을 품격 있게 인정한 뒤 자신의 주장을 펼치세요.',
        grammarRule:
          '설득력 있는 글은 타당한 반론을 먼저 인정합니다. 단, 한 문장 안에 "although"와 "but"을 동시에 쓰지 않도록 주의하세요.',
        prompt: '"although", "while", "even though"를 각각 사용해 기술, 원격 근무, 또는 학습 도구에 대한 균형 잡힌 양보문 3개를 써 보세요.',
      },
      ja: {
        title: 'バランスの取れた対比と譲歩（Although / While）',
        objective: 'although や while を使って反対側の視点も認めた上で、自分の主張を述べましょう。',
        grammarRule:
          '説得力のある書き手は妥当な反論を先に受け止めます。「Although 〜, ...」の文では同じ文中に「but」を入れない点に注意します。',
        prompt: '「although」「while」「even though」を使い、テクノロジーや学習ツールについてバランスの良い文を3つ書いてみましょう。',
      },
      de: {
        title: 'Ausgewogener Kontrast & Einräumung',
        objective: 'Erkenne Gegenargumente souverän mit „although“ und „while“ an, bevor du dein Argument setzt.',
        grammarRule:
          'Schreibe niemals „although“ und „but“ im selben englischen Satz.',
        prompt: 'Schreibe 3 ausgewogene Sätze über Technik oder Lernwerkzeuge mit „although“, „while“ und „even though“.',
      },
      es: {
        title: 'Contraste equilibrado y concesión',
        objective: 'Reconoce un punto contrario con elegancia mediante «although» y «while» antes de defender tu postura.',
        grammarRule:
          'Nunca combines «although» y «but» dentro de la misma oración en inglés.',
        prompt: 'Escribe 3 oraciones concesivas sobre tecnología o estudio usando «although», «while» y «even though».',
      },
    },
  },
  {
    id: 19,
    stage: 'Voice, Tone & Persuasion',
    title: 'Building a Persuasive Mini-Argument',
    objective: 'Combine a clear thesis, reasoned evidence, and a forward-looking takeaway.',
    grammarRule:
      'A crisp persuasive paragraph moves in three beats: (1) Claim—what you believe, (2) Reason & Proof—why it holds up, (3) Implication—why it matters to the reader.',
    patternFormula: 'Claim -> Evidence / Reason -> Takeaway ("Therefore...")',
    exampleBefore: 'Everyone should write in a notebook because writing is good.',
    exampleAfter: 'Writing three sentences by hand each evening sharpens clear thinking. Unlike hurried text messages, paper slows your attention enough to test whether an idea actually makes sense. Even five quiet minutes can turn scattered thoughts into calm clarity.',
    prompt: 'Write a 4–5 sentence persuasive paragraph advocating for a daily habit you genuinely value.',
    checklist: [
      'Opened with an arguable claim (not just a fact).',
      'Gave a clear reason or contrast explaining why it works.',
      'Closed with a meaningful takeaway for the reader.',
    ],
    translations: {
      ko: {
        title: '설득력 있는 짧은 논증 구성하기',
        objective: '명확한 주장, 타당한 근거, 그리고 독자에게 남기는 시사점을 하나의 흐름으로 엮으세요.',
        grammarRule:
          '탄탄한 설득 문단은 세 박자로 움직입니다: (1) 주장, (2) 이유와 근거, (3) 독자에게 주는 의미.',
        prompt: '당신이 진심으로 가치 있게 여기는 일일 습관 하나를 옹호하는 4~5문장의 설득력 있는 문단을 작성해 보세요.',
      },
      ja: {
        title: '説得力のあるミニ論証の組み立て',
        objective: '明確な主張・根拠ある理由・読者への示唆の3拍子をそろえましょう。',
        grammarRule:
          '説得力ある段落は「主張 → 理由と証拠 → 意義・結論」の3段階で進みます。',
        prompt: 'あなたが大切だと思う毎日の習慣を1つ推す、4〜5文の説得力ある段落を書いてみましょう。',
      },
      de: {
        title: 'Aufbau eines überzeugenden Mini-Arguments',
        objective: 'Verbinde eine klare These mit einer Begründung und einer greifbaren Schlussfolgerung.',
        grammarRule:
          'Ein starker Absatz folgt drei Schritten: These -> Begründung/Beleg -> Bedeutung für die Lesenden.',
        prompt: 'Schreibe einen überzeugenden Absatz (4–5 Sätze) für eine tägliche Gewohnheit, die dir wichtig ist.',
      },
      es: {
        title: 'Construir un argumento breve y persuasivo',
        objective: 'Combina una tesis clara, evidencia razonada y una conclusión con sentido.',
        grammarRule:
          'Un párrafo persuasivo sólido avanza en tres tiempos: afirmación, razón/prueba y relevancia para el lector.',
        prompt: 'Escribe un párrafo persuasivo de 4 o 5 oraciones defendiendo un hábito diario que valores de verdad.',
      },
    },
  },
  {
    id: 20,
    stage: 'Voice, Tone & Persuasion',
    title: 'Rhythmic Sentence Variety & Resonant Closings',
    objective: 'Alternate sentence lengths so your prose breathes—and end on a crisp, memorable note.',
    grammarRule:
      'Reading five identical 12-word sentences feels mechanical. Pair a richer, flowing sentence with a short, decisive closing line to create natural cadence and emotional resonance.',
    patternFormula: '[Longer, descriptive sentence] + [Short, resonant closing sentence.]',
    exampleBefore: 'We practiced every day for months. We learned many words. We wrote many pages. We finally felt ready.',
    exampleAfter: 'Over quiet mornings and rainy afternoons, we traded shortcuts for steady curiosity—one card, one paragraph, one honest line at a time. Fluency arrived softly.',
    prompt: 'Write a 4-sentence closing reflection on your English journey, deliberately varying sentence lengths and ending with a short punchy final line.',
    checklist: [
      'Varied sentence openings and lengths intentionally.',
      'Read the paragraph aloud to check its rhythm and flow.',
      'Final sentence is concise (under 8 words) and memorable.',
    ],
    translations: {
      ko: {
        title: '리듬감 있는 문장 길이 변화와 여운 남기는 마무리',
        objective: '문장 길이를 리듬감 있게 교차시켜 글에 호흡을 불어넣고, 짧고 인상적인 문장으로 마무리하세요.',
        grammarRule:
          '비슷한 길이의 문장이 계속 이어지면 단조롭습니다. 풍성하게 흐르는 문장 뒤에 짧고 단호한 문장을 두면 리듬과 깊은 여운이 생깁니다.',
        prompt: '영어 학습 여정에 대한 성찰을 4문장으로 쓰되, 문장 길이에 변화를 주고 8단어 이하의 짧고 인상적인 문장으로 끝맺어 보세요.',
      },
      ja: {
        title: 'リズムを生む文の長さの変化と余韻ある結び',
        objective: '文の長さに変化をつけて文章に呼吸を与え、簡潔で印象的な一文で締めくくりましょう。',
        grammarRule:
          '同じ長さの文ばかりでは単調になります。豊かな描写の長い文の後に短い決定的な一文を置くと、心地よいリズムと余韻が生まれます。',
        prompt: '英語学習の歩みについて文の長さに変化をつけた4文の振り返りを書き、8語以内の短い一文で力強く締めくくりましょう。',
      },
      de: {
        title: 'Rhythmische Satzvariation & einprägsamer Schluss',
        objective: 'Wechsle Satzlängen bewusst ab und schließe mit einem knappen, klangvollen Satz.',
        grammarRule:
          'Auf einen längeren, fließenden Satz folgt idealerweise ein kurzer, präziser Schlusssatz, der nachhallt.',
        prompt: 'Schreibe eine 4-Satz-Reflexion über dein Englischlernen mit variierenden Satzlängen und einem kurzen Schlusssatz (unter 8 Wörtern).',
      },
      es: {
        title: 'Variedad rítmica y cierres memorables',
        objective: 'Alterna la longitud de las oraciones para dar respiro al texto y cierra con una frase breve y memorable.',
        grammarRule:
          'Combinar una oración amplia y descriptiva con un cierre corto y preciso crea cadencia natural e impacto.',
        prompt: 'Escribe una reflexión de 4 oraciones sobre tu camino con el inglés variando longitudes y cerrando con una frase breve (menos de 8 palabras).',
      },
    },
  },
];
