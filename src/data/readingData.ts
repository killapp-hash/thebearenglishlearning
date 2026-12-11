import { ReadingPassage } from '../types';

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'read-beg-1',
    title: 'Morning Pages by the Window',
    titleTranslations: {
      ko: '창가에서 쓰는 아침의 기록',
      ja: '窓辺のモーニングページ',
      de: 'Morgenseiten am Fenster',
      es: 'Páginas matutinas junto a la ventana',
    },
    level: 'beginner',
    topic: 'Daily Habits',
    estimatedMinutes: 3,
    paragraphs: [
      {
        english:
          'Every morning at seven, Clara opens her wooden desk near the garden window. Before she checks any messages, she pours a warm cup of barley tea and opens a small linen notebook.',
        translations: {
          ko: '매일 아침 7시, 클라라는 정원 창가 근처의 나무 책상을 엽니다. 메시지를 확인하기 전에 따뜻한 보리차를 한 잔 따르고 작은 리넨 노트를 펼칩니다.',
          ja: '毎朝7時、クララは庭の窓辺にある木製の机を開きます。メッセージを確認する前に、温かい麦茶を淹れて小さなリネン表紙のノートを開きます。',
          de: 'Jeden Morgen um sieben öffnet Clara ihren Holzschreibtisch am Gartenfenster. Bevor sie Nachrichten liest, gießt sie eine Tasse warmen Gerstentee ein und schlägt ein kleines Leinennotizbuch auf.',
          es: 'Cada mañana a las siete, Clara abre su escritorio de madera junto a la ventana del jardín. Antes de revisar mensajes, se sirve una taza tibia de té de cebada y abre un pequeño cuaderno de lino.',
        },
      },
      {
        english:
          'She writes only five simple sentences in English. Sometimes she describes the crisp air outside or a bird resting on the fence. This quiet routine helps her start the day with patience and clear focus.',
        translations: {
          ko: '그녀는 영어로 간단한 다섯 문장만 씁니다. 때로는 바깥의 상쾌한 공기나 울타리 위에 앉은 새를 묘사합니다. 이 조용한 일과는 그녀가 인내심과 또렷한 집중력으로 하루를 시작하도록 돕습니다.',
          ja: '彼女は英語でシンプルな文を5つだけ書きます。外の新鮮な空気や柵の上で休む鳥について書くこともあります。この静かな習慣のおかげで、落ち着いた気持ちと澄んだ集中力で一日を始められます。',
          de: 'Sie schreibt nur fünf einfache Sätze auf Englisch. Manchmal beschreibt sie die frische Luft draußen oder einen Vogel auf dem Zaun. Diese ruhige Routine hilft ihr, den Tag geduldig und konzentriert zu beginnen.',
          es: 'Escribe solo cinco oraciones sencillas en inglés. A veces describe el aire fresco del exterior o un pájaro posado en la cerca. Esta rutina tranquila le ayuda a empezar el día con paciencia y claridad.',
        },
      },
    ],
    keyVocabulary: [
      {
        word: 'linen',
        ipa: '/ˈlɪnɪn/',
        definition: 'A strong, woven natural fabric made from flax plants.',
        translations: {
          ko: '리넨(아마포)',
          ja: 'リネン（亜麻布）',
          de: 'Leinen',
          es: 'lino',
        },
      },
      {
        word: 'routine',
        ipa: '/ruːˈtiːn/',
        definition: 'A regular sequence of actions followed every day.',
        translations: {
          ko: '일과, 규칙적인 습관',
          ja: '日課、ルーティン',
          de: 'Routine, Tagesablauf',
          es: 'rutina',
        },
      },
      {
        word: 'crisp',
        ipa: '/krɪsp/',
        definition: 'Pleasantly cool, fresh, and clear.',
        translations: {
          ko: '상쾌한, 서늘하고 맑은',
          ja: '爽やかな、澄んだ',
          de: 'frisch, klar',
          es: 'fresco, nítido',
        },
      },
    ],
    questions: [
      {
        question: 'What does Clara do before checking any messages?',
        questionTranslations: {
          ko: '클라라는 메시지를 확인하기 전에 무엇을 하나요?',
          ja: 'クララはメッセージを確認する前に何をしますか？',
          de: 'Was tut Clara, bevor sie Nachrichten liest?',
          es: '¿Qué hace Clara antes de revisar sus mensajes?',
        },
        options: [
          'She goes for a long run in the park.',
          'She pours barley tea and writes in her notebook.',
          'She reads ten chapters of a novel.',
        ],
        correctIndex: 1,
        explanation: 'She pours warm barley tea, opens her notebook, and writes five simple English sentences.',
        explanationTranslations: {
          ko: '따뜻한 보리차를 따르고 노트를 펼쳐 간단한 영어 문장 다섯 개를 씁니다.',
          ja: '温かい麦茶を淹れ、ノートを開いて英語で5つの文を書きます。',
          de: 'Sie gießt Gerstentee ein, öffnet ihr Notizbuch und schreibt fünf englische Sätze.',
          es: 'Se sirve té de cebada, abre su cuaderno y escribe cinco oraciones en inglés.',
        },
      },
      {
        question: 'How many sentences does she write each morning?',
        questionTranslations: {
          ko: '그녀는 매일 아침 몇 문장을 쓰나요?',
          ja: '彼女は毎朝いくつの文を書きますか？',
          de: 'Wie viele Sätze schreibt sie jeden Morgen?',
          es: '¿Cuántas oraciones escribe cada mañana?',
        },
        options: ['Five sentences', 'Twenty sentences', 'One full page'],
        correctIndex: 0,
        explanation: 'The passage states she writes only five simple sentences in English.',
        explanationTranslations: {
          ko: '지문에서 그녀는 영어로 간단한 다섯 문장만 쓴다고 나옵니다.',
          ja: '本文では、英語でシンプルな5文だけ書くと述べられています。',
          de: 'Im Text steht, dass sie nur fünf einfache Sätze auf Englisch schreibt.',
          es: 'El texto indica que escribe solo cinco oraciones sencillas en inglés.',
        },
      },
    ],
  },
  {
    id: 'read-beg-2',
    title: 'The Neighborhood Bookshop',
    titleTranslations: {
      ko: '동네 작은 서점',
      ja: '近所の小さな本屋',
      de: 'Die Buchhandlung im Viertel',
      es: 'La librería del barrio',
    },
    level: 'beginner',
    topic: 'Community',
    estimatedMinutes: 3,
    paragraphs: [
      {
        english:
          'At the corner of Maple Street sits a cozy bookshop with green wooden shelves. Its owner, Mr. Sato, knows almost every regular visitor by name and keeps a small dish of honey drops on the counter.',
        translations: {
          ko: '메이플 거리 모퉁이에는 초록색 나무 책장이 있는 아늑한 서점이 자리하고 있습니다. 주인인 사토 씨는 단골손님 거의 모두의 이름을 알고 있으며, 계산대에 작은 꿀 사탕 접시를 놓아둡니다.',
          ja: 'メープル通りの角には、緑色の木製本棚がある居心地のよい本屋があります。店主の佐藤さんは常連客のほとんどの名前を覚えていて、カウンターにはハチミツ飴の小さな皿を置いています。',
          de: 'An der Ecke der Maple Street liegt eine gemütliche Buchhandlung mit grünen Holzregalen. Der Inhaber, Herr Sato, kennt fast jeden Stammgast beim Namen und stellt ein kleines Schälchen mit Honigbonbons auf die Theke.',
          es: 'En la esquina de la calle Maple hay una librería acogedora con estanterías de madera verde. Su dueño, el señor Sato, conoce por su nombre a casi todos los visitantes habituales y deja un platito con caramelos de miel en el mostrador.',
        },
      },
      {
        english:
          'Whenever someone feels reluctant to choose a long novel, he recommends a short collection of stories. He believes that finishing one gentle book builds confidence for the next.',
        translations: {
          ko: '누군가 긴 장편 소설을 고르기를 주저할 때마다 그는 짧은 단편집을 추천합니다. 그는 부담 없는 책 한 권을 끝까지 읽는 경험이 다음 책을 읽을 자신감을 길러 준다고 믿습니다.',
          ja: '長い小説を選ぶのをためらう人がいると、彼はいつも短い短編集を勧めます。無理のない一冊を読み終えることが、次の一冊への自信につながると信じているのです。',
          de: 'Immer wenn jemand zögert, einen langen Roman auszuwählen, empfiehlt er eine kurze Geschichtensammlung. Er glaubt, dass ein leicht zugängliches Buch Selbstvertrauen für das nächste schenkt.',
          es: 'Siempre que alguien duda en elegir una novela larga, él recomienda una breve colección de relatos. Cree que terminar un libro amable da confianza para el siguiente.',
        },
      },
    ],
    keyVocabulary: [
      {
        word: 'cozy',
        ipa: '/ˈkoʊzi/',
        definition: 'Warm, comfortable, and inviting.',
        translations: {
          ko: '아늑한, 포근한',
          ja: '居心地のよい',
          de: 'gemütlich',
          es: 'acogedor',
        },
      },
      {
        word: 'reluctant',
        ipa: '/rɪˈlʌktənt/',
        definition: 'Unsure or hesitant to take a step.',
        translations: {
          ko: '주저하는, 망설이는',
          ja: 'ためらう、気が進まない',
          de: 'zögerlich',
          es: 'reacio, dubitativo',
        },
      },
    ],
    questions: [
      {
        question: 'What does Mr. Sato recommend to hesitant readers?',
        questionTranslations: {
          ko: '사토 씨는 망설이는 독자들에게 무엇을 추천하나요?',
          ja: '佐藤さんは迷っている読者に何を勧めますか？',
          de: 'Was empfiehlt Herr Sato zögernden Leserinnen und Lesern?',
          es: '¿Qué recomienda el señor Sato a los lectores indecisos?',
        },
        options: [
          'A thick grammar textbook',
          'A short collection of stories',
          'A daily newspaper',
        ],
        correctIndex: 1,
        explanation: 'He recommends a short collection of stories so readers can finish a book and gain confidence.',
        explanationTranslations: {
          ko: '독자들이 책 한 권을 완독하고 자신감을 얻도록 짧은 단편집을 추천합니다.',
          ja: '一冊を読み終えて自信をつけられるように、短い短編集を勧めています。',
          de: 'Er empfiehlt eine kurze Geschichtensammlung, damit man ein Buch beendet und Vertrauen gewinnt.',
          es: 'Recomienda una breve colección de relatos para terminar un libro y ganar confianza.',
        },
      },
    ],
  },
  {
    id: 'read-int-1',
    title: 'Why Cities Are Planting Pocket Forests',
    titleTranslations: {
      ko: '도시들이 작은 숲(포켓 포레스트)을 심는 이유',
      ja: '都市が「ポケットフォレスト」を植える理由',
      de: 'Warum Städte kleine Taschenwälder pflanzen',
      es: 'Por qué las ciudades plantan bosques de bolsillo',
    },
    level: 'intermediate',
    topic: 'Urban Ecology',
    estimatedMinutes: 4,
    paragraphs: [
      {
        english:
          'Across crowded metropolitan neighborhoods, planners are turning unused parking lots and narrow traffic islands into dense "pocket forests." Often no larger than a tennis court, these plots use native trees and shrubs planted closely together so they compete gently for sunlight and thrive twice as fast.',
        translations: {
          ko: '혼잡한 대도시 주거 지역 곳곳에서 도시 계획가들은 사용하지 않는 주차장과 좁은 교통섬을 울창한 "포켓 포레스트(작은 숲)"로 바꾸고 있습니다. 테니스장보다 크지 않은 경우가 많은 이 공간들은 자생 나무와 관목을 촘촘히 심어 햇빛을 향해 경쟁하며 두 배 빠르게 자라도록 만듭니다.',
          ja: '過密な大都市のあちこちで、都市計画家たちは使われていない駐車場や狭い分離帯を、高密度な「ポケットフォレスト」へと変えています。テニスコートほどの広さしかない区画も多いですが、在来種の木々や低木を密植することで太陽の光を求めて競い合い、通常の2倍の速さで成長します。',
          de: 'In dicht bebauten Stadtvierteln verwandeln Planer ungenutzte Parkplätze und schmale Verkehrsinseln in dichte „Taschenwälder“. Oft nicht größer als ein Tennisplatz, werden hier heimische Bäume und Sträucher eng gepflanzt, sodass sie um Sonnenlicht wetteifern und doppelt so schnell gedeihen.',
          es: 'En barrios metropolitanos densos, los urbanistas están convirtiendo estacionamientos en desuso y pequeñas islas de tráfico en «bosques de bolsillo». A menudo no más grandes que una cancha de tenis, combinan árboles y arbustos nativos plantados muy cerca para que crezcan el doble de rápido.',
        },
      },
      {
        english:
          'Beyond cooling summer pavement by several degrees, a pocket forest alters the daily perspective of people walking past it. Birdsong returns within months, rainwater sinks into dark soil instead of flooding drains, and commuters encounter a subtle reminder of seasonal rhythm in the middle of stone and glass.',
        translations: {
          ko: '여름철 아스팔트 온도를 몇 도 낮추는 것 외에도, 작은 숲은 그 곁을 지나가는 사람들의 일상적인 시선을 바꿉니다. 몇 달 만에 새소리가 돌아오고, 빗물은 배수구를 넘치게 하는 대신 검은 흙으로 스며들며, 통근자들은 돌과 유리 빌딩 한가운데서 계절의 리듬을 은은하게 마주하게 됩니다.',
          ja: '夏の舗装道路の温度を数度下げるだけでなく、ポケットフォレストはそばを歩く人々の日常の視点も変えてくれます。数か月で鳥のさえずりが戻り、雨水は排水溝に溢れる代わりに豊かな土に染み込み、通勤する人々は石とガラスの街中で季節のリズムをそっと感じ取ることができます。',
          de: 'Neben der Abkühlung des Sommerasphalts um mehrere Grad verändert ein Taschenwald auch die tägliche Wahrnehmung der Vorbeigehenden. Innerhalb weniger Monate kehrt Vogelgesang zurück, Regenwasser versickert im dunklen Boden und Pendler erleben mitten zwischen Stein und Glas den feinen Rhythmus der Jahreszeiten.',
          es: 'Además de enfriar el pavimento veraniego varios grados, un bosque de bolsillo transforma la perspectiva cotidiana de quienes caminan junto a él. El canto de las aves regresa en meses, la lluvia se filtra en la tierra y los transeúntes perciben un sutil ritmo estacional entre piedra y cristal.',
        },
      },
    ],
    keyVocabulary: [
      {
        word: 'thrive',
        ipa: '/θraɪv/',
        definition: 'To grow strongly and healthily.',
        translations: {
          ko: '번성하다, 왕성하게 자라다',
          ja: '力強く育つ、繁栄する',
          de: 'gedeihen',
          es: 'prosperar, crecer con fuerza',
        },
      },
      {
        word: 'perspective',
        ipa: '/pərˈspektɪv/',
        definition: 'The way a person views or experiences something.',
        translations: {
          ko: '관점, 시선',
          ja: '視点、見方',
          de: 'Perspektive, Wahrnehmung',
          es: 'perspectiva',
        },
      },
      {
        word: 'subtle',
        ipa: '/ˈsʌtəl/',
        definition: 'Delicate and understated rather than loud.',
        translations: {
          ko: '은은한, 미묘한',
          ja: 'かすかな、繊細な',
          de: 'fein, subtil',
          es: 'sutil',
        },
      },
    ],
    questions: [
      {
        question: 'Why are native trees planted closely together in pocket forests?',
        questionTranslations: {
          ko: '포켓 포레스트에서 자생 나무들을 촘촘하게 심는 이유는 무엇인가요?',
          ja: 'ポケットフォレストで在来種の木を密接して植えるのはなぜですか？',
          de: 'Warum werden heimische Bäume in Taschenwäldern so eng gepflanzt?',
          es: '¿Por qué se plantan tan juntos los árboles nativos en los bosques de bolsillo?',
        },
        options: [
          'To block pedestrians from entering the area',
          'So they compete for sunlight and grow faster',
          'To keep rainwater out of the soil',
        ],
        correctIndex: 1,
        explanation: 'Planting closely encourages gentle competition for sunlight, helping them grow twice as fast.',
        explanationTranslations: {
          ko: '촘촘히 심으면 햇빛을 받기 위해 서로 경쟁하면서 두 배 빠르게 자라기 때문입니다.',
          ja: '密植することで太陽の光を求めて競い合い、成長が2倍速くなるからです。',
          de: 'Enges Pflanzen fördert den Wettbewerb um Sonnenlicht, sodass sie doppelt so schnell wachsen.',
          es: 'Plantarlos juntos fomenta la competencia por la luz solar y duplica su velocidad de crecimiento.',
        },
      },
    ],
  },
  {
    id: 'read-int-2',
    title: 'Keeping a Pocket Field Notebook',
    titleTranslations: {
      ko: '주머니 속 작은 관찰 노트 쓰기',
      ja: 'ポケットフィールドノートをつける習慣',
      de: 'Ein kleines Notizbuch für unterwegs',
      es: 'Llevar un cuaderno de bolsillo',
    },
    level: 'intermediate',
    topic: 'Writing Craft',
    estimatedMinutes: 4,
    paragraphs: [
      {
        english:
          'Many writers carry a small notebook not to capture grand speeches, but to save ordinary details before they vanish. A half-heard phrase on a train, the exact color of wet slate, or a candid question from a friend can later anchor an entire essay.',
        translations: {
          ko: '많은 작가들이 작은 노트를 들고 다니는 이유는 거창한 연설을 적기 위해서가 아니라 평범한 세부 사항들이 사라지기 전에 붙잡아 두기 위해서입니다. 기차 안에서 우연히 들은 문구, 비에 젖은 점판암의 정확한 빛깔, 친구의 솔직한 질문 하나가 나중에 에세이 전체를 지탱하는 닻이 될 수 있습니다.',
          ja: '多くの作家が小さなノートを持ち歩くのは、立派な演説を書き留めるためではなく、何気ない細部が消えてしまう前に保存するためです。電車でふと耳にしたフレーズや、濡れた石盤の正確な色合い、友人からの率直な質問が、後にエッセイ全体を支える核となることがあります。',
          de: 'Viele Schreibende tragen ein kleines Notizbuch bei sich – nicht für große Reden, sondern um alltägliche Details festzuhalten, bevor sie verblassen. Ein halb gehörter Satz im Zug, der genaue Farbton nassen Schiefers oder eine offene Frage eines Freundes kann später einen ganzen Essay tragen.',
          es: 'Muchos escritores llevan una libreta no para anotar grandes discursos, sino para rescatar detalles cotidianos antes de que se desvanezcan. Una frase escuchada en el tren, el color exacto de la pizarra húmeda o una pregunta franca pueden sostener después todo un ensayo.',
        },
      },
      {
        english:
          'Rather than waiting for inspiration at an empty desk, field notes make writing a pragmatic daily habit. When you sit down to draft, you do not start from silence; you articulate ideas from a shelf of lived moments.',
        translations: {
          ko: '빈 책상 앞에서 영감이 찾아오기를 기다리는 대신, 현장 메모는 글쓰기를 실용적인 매일의 습관으로 바꿉니다. 초고를 쓰려고 자리에 앉을 때 침묵 속에서 시작하는 것이 아니라, 살아 있는 순간들이 담긴 서가에서 생각들을 또렷하게 꺼내어 쓰게 됩니다.',
          ja: '何もない机の前でインスピレーションを待つのではなく、フィールドノートは執筆を実用的な毎日の習慣に変えてくれます。下書きを始める際もゼロから悩むのではなく、蓄えた生きた瞬間の棚から言葉を紡ぎ出すことができるのです。',
          de: 'Statt am leeren Schreibtisch auf Eingebung zu warten, machen Feldnotizen das Schreiben zu einer pragmatischen Gewohnheit. Wenn man mit dem Entwurf beginnt, startet man nicht aus der Stille, sondern formuliert Gedanken aus einer Sammlung gelebter Augenblicke.',
          es: 'En lugar de esperar la inspiración frente a un escritorio vacío, las notas de campo convierten la escritura en un hábito pragmático. Al redactar, no partes del silencio, sino que articulas ideas desde un archivo de instantes vividos.',
        },
      },
    ],
    keyVocabulary: [
      {
        word: 'pragmatic',
        ipa: '/præɡˈmætɪk/',
        definition: 'Practical and focused on real action.',
        translations: {
          ko: '실용적인, 현실적인',
          ja: '実用的な',
          de: 'pragmatisch',
          es: 'pragmático',
        },
      },
      {
        word: 'articulate',
        ipa: '/ɑːrˈtɪkjəleɪt/',
        definition: 'To put thoughts clearly into words.',
        translations: {
          ko: '명확히 표현하다',
          ja: '明確に表現する',
          de: 'klar formulieren',
          es: 'articular, expresar',
        },
      },
    ],
    questions: [
      {
        question: 'How does a pocket notebook help when sitting down to draft?',
        questionTranslations: {
          ko: '초고를 쓰려고 앉았을 때 주머니 노트는 어떤 도움을 주나요?',
          ja: '下書きを始めるとき、ポケットノートはどのように役立ちますか？',
          de: 'Wie hilft ein Taschennotizbuch beim Entwerfen eines Textes?',
          es: '¿Cómo ayuda una libreta de bolsillo al sentarse a redactar?',
        },
        options: [
          'It replaces the need to revise your grammar.',
          'It gives you real, lived details so you do not start from nothing.',
          'It automatically arranges paragraphs in alphabetical order.',
        ],
        correctIndex: 1,
        explanation: 'Field notes give you a shelf of lived moments to draw from instead of staring at a blank page.',
        explanationTranslations: {
          ko: '백지에서 막막하게 시작하는 대신, 기록해 둔 생생한 순간들을 바탕으로 글을 쓸 수 있게 해 줍니다.',
          ja: '白紙の状態から始める代わりに、書き留めた実体験をもとに文章を組み立てられるからです。',
          de: 'Feldnotizen liefern gelebte Momente als Grundlage, statt vor einer leeren Seite zu sitzen.',
          es: 'Las notas aportan momentos vividos como base en lugar de empezar frente a la página en blanco.',
        },
      },
    ],
  },
  {
    id: 'read-adv-1',
    title: 'On Ephemeral Craft and Slow Mastery',
    titleTranslations: {
      ko: '덧없는 기예와 느린 숙련에 대하여',
      ja: 'つかの間の技と、時間をかけた熟達について',
      de: 'Über flüchtige Kunst und langsame Meisterschaft',
      es: 'Sobre el oficio efímero y la maestría lenta',
    },
    level: 'advanced',
    topic: 'Language & Mastery',
    estimatedMinutes: 5,
    paragraphs: [
      {
        english:
          'In an era where automated summaries are ubiquitous, slow, meticulous reading feels almost rebellious. Yet the capacity to scrutinize how an author juxtaposes two quiet clauses—or why a single laconic sentence lands harder than three ornate paragraphs—cannot be outsourced without forfeiting our own judgment.',
        translations: {
          ko: '자동 요약이 도처에 널린 시대에, 느리고 꼼꼼한 읽기는 거의 반항처럼 느껴집니다. 하지만 작가가 두 개의 고요한 절을 어떻게 병치하는지, 혹은 왜 간결한 한 문장이 화려한 세 문단보다 더 깊이 파고드는지를 면밀히 살피는 능력은 우리의 판단력을 포기하지 않고서는 대신 맡길 수 없는 일입니다.',
          ja: '自動要約がどこにでもある時代において、時間をかけた丁寧な読書はほとんど反抗のようにさえ感じられます。しかし、筆者が二つの静かな節をどう対比させているか、あるいはなぜ一つの簡潔な文が飾り立てた三つの段落よりも強く響くのかを見極める力は、自らの判断力を手放さない限り他者に委ねることはできません。',
          de: 'In einer Zeit, in der automatische Zusammenfassungen allgegenwärtig sind, wirkt langsames, akribisches Lesen beinahe rebellisch. Doch die Fähigkeit zu prüfen, wie eine Autorin zwei ruhige Teilsätze gegenüberstellt – oder warum ein einzelner lakonischer Satz stärker trifft als drei geschmückte Absätze –, lässt sich nicht auslagern, ohne das eigene Urteilsvermögen preiszugeben.',
          es: 'En una época en que los resúmenes automáticos son ubicuos, leer despacio y con meticulosidad parece casi rebelde. Sin embargo, la capacidad de escrutar cómo un autor yuxtapone dos cláusulas serenas —o por qué una sola frase lacónica impacta más que tres párrafos ornamentados— no puede delegarse sin renunciar al propio criterio.',
        },
      },
      {
        english:
          'True fluency is rarely born from dramatic breakthroughs; it emerges through quiet tenacity. Returning daily to twenty words or a brief paragraph may seem ephemeral in isolation, yet over seasons those modest repetitions consolidate into an eloquent, natural voice.',
        translations: {
          ko: '진정한 유창함은 극적인 돌파구에서 태어나는 경우가 드물며, 조용한 끈기 속에서 자라납니다. 매일 스무 개의 단어나 짧은 한 문단으로 돌아오는 일은 따로 떼어 보면 사소하고 금세 사라질 것 같지만, 계절이 지나면서 그 소박한 반복들이 모여 유창하고 자연스러운 나만의 목소리로 단단히 자리 잡습니다.',
          ja: '真の流暢さは劇的な突破口から生まれることは稀で、静かな粘り強さの中から育ちます。毎日20個の単語や短い一段落に向き合うことは、一つひとつを見ればはかなく思えるかもしれませんが、季節を重ねるうちにそのささやかな反復が、雄弁で自然な自分の声へと結晶していくのです。',
          de: 'Wahre Sprachgewandtheit entsteht selten durch dramatische Durchbrüche; sie wächst aus stiller Beharrlichkeit. Täglich zu zwanzig Wörtern oder einem kurzen Absatz zurückzukehren mag für sich genommen flüchtig erscheinen, doch über die Jahreszeiten verdichten sich diese bescheidenen Wiederholungen zu einer wortgewandten, natürlichen Stimme.',
          es: 'La verdadera fluidez rara vez nace de avances espectaculares; surge de una tenacidad serena. Volver cada día a veinte palabras o a un breve párrafo puede parecer efímero por separado, pero con el paso de las estaciones esas modestas repeticiones se consolidan en una voz elocuente y natural.',
        },
      },
    ],
    keyVocabulary: [
      {
        word: 'ubiquitous',
        ipa: '/juːˈbɪkwɪtəs/',
        definition: 'Found everywhere at the same time.',
        translations: {
          ko: '어디에나 있는',
          ja: 'どこにでもある',
          de: 'allgegenwärtig',
          es: 'ubicuo',
        },
      },
      {
        word: 'laconic',
        ipa: '/ləˈkɒnɪk/',
        definition: 'Brief and concise in expression.',
        translations: {
          ko: '간결한',
          ja: '簡潔な',
          de: 'lakonisch',
          es: 'lacónico',
        },
      },
      {
        word: 'tenacity',
        ipa: '/təˈnæsəti/',
        definition: 'Steady determination over time.',
        translations: {
          ko: '끈기, 집념',
          ja: '粘り強さ',
          de: 'Beharrlichkeit',
          es: 'tenacidad',
        },
      },
    ],
    questions: [
      {
        question: 'According to the author, how does genuine fluency develop?',
        questionTranslations: {
          ko: '필자에 따르면 진정한 유창함은 어떻게 길러지나요?',
          ja: '筆者によると、真の流暢さはどのように育まれますか？',
          de: 'Wie entwickelt sich laut Autor echte Sprachgewandtheit?',
          es: 'Según el texto, ¿cómo se desarrolla la verdadera fluidez?',
        },
        options: [
          'Through sudden, effortless leaps without repetition',
          'Through modest, steady daily practice over seasons',
          'By memorizing only automated summaries',
        ],
        correctIndex: 1,
        explanation: 'The essay emphasizes quiet tenacity and modest daily repetitions over seasons.',
        explanationTranslations: {
          ko: '계절이 지나도록 이어지는 조용한 끈기와 소박한 매일의 반복이 유창함을 만든다고 강조합니다.',
          ja: '季節を超えた静かな粘り強さと、日々のささやかな反復が流暢さを生むと述べています。',
          de: 'Der Text betont stille Beharrlichkeit und bescheidene tägliche Wiederholungen über längere Zeit.',
          es: 'El ensayo destaca la tenacidad serena y las modestas repeticiones diarias a lo largo del tiempo.',
        },
      },
    ],
  },
  {
    id: 'read-adv-2',
    title: 'Precision as an Act of Courtesy',
    titleTranslations: {
      ko: '배려로서의 정확한 표현',
      ja: '思いやりとしての正確な表現',
      de: 'Präzision als Akt der Höflichkeit',
      es: 'La precisión como acto de cortesía',
    },
    level: 'advanced',
    topic: 'Rhetoric',
    estimatedMinutes: 5,
    paragraphs: [
      {
        english:
          'When a writer removes a vague modifier or resolves a discrepancy in timeline, the improvement is not merely technical—it is an act of courtesy toward the reader. Clear syntax spares another mind from unnecessary guesswork and alleviates the friction of decoding cluttered prose.',
        translations: {
          ko: '작가가 모호한 수식어를 덜어 내거나 시간 순서의 불일치를 바로잡을 때, 그 개선은 단순한 기술적 수정을 넘어 독자를 향한 배려의 행위가 됩니다. 명료한 통사 구조는 다른 이의 정신이 불필요한 추측을 하지 않도록 덜어 주며, 어수선한 산문을 해독하는 피로를 완화해 줍니다.',
          ja: '書き手が曖昧な修飾語を取り除いたり、時系列の食い違いを正したりするとき、その推敲は単なる技術的な修正ではなく、読み手への思いやりとなります。明快な構文は、相手の思考を無用な推測から解放し、雑然とした文章を読み解く負担を和らげてくれるのです。',
          de: 'Wenn Schreibende ein vages Beiwort streichen oder eine Unstimmigkeit im Zeitverlauf klären, ist diese Verbesserung nicht bloß technisch – sie ist ein Akt der Höflichkeit gegenüber den Lesenden. Klare Syntax erspart anderen unnötiges Rätselraten und mindert die Mühe, überladene Prosa zu entschlüsseln.',
          es: 'Cuando quien escribe elimina un modificador vago o resuelve una discrepancia temporal, la mejora no es meramente técnica: es un acto de cortesía hacia el lector. Una sintaxis clara evita conjeturas innecesarias y alivia el esfuerzo de descifrar una prosa recargada.',
        },
      },
      {
        english:
          'This paradigm treats language less as a monument to the speaker’s vocabulary and more as a well-lit bridge. Choosing the exact verb over three timid adjectives allows even complex arguments to travel lightly.',
        translations: {
          ko: '이러한 관점은 언어를 화자의 어휘력을 뽐내는 기념비가 아니라 밝게 불을 밝힌 다리로 대합니다. 소심한 형용사 세 개 대신 정확한 동사 하나를 고르면 복잡한 주장조차도 가볍고 명쾌하게 건너갈 수 있습니다.',
          ja: 'この枠組みは、言葉を話し手の語彙力を誇る記念碑としてではなく、よく照らされた橋として捉えます。頼りない形容詞を3つ並べる代わりに的確な動詞を1つ選ぶことで、複雑な議論さえも軽やかに届けることができるのです。',
          de: 'Dieses Denkmuster betrachtet Sprache weniger als Denkmal für den eigenen Wortschatz, sondern als gut beleuchtete Brücke. Ein treffendes Verb statt drei zaghafter Adjektive lässt selbst komplexe Gedanken leichtfüßig reisen.',
          es: 'Este paradigma concibe el lenguaje menos como un monumento al vocabulario propio y más como un puente bien iluminado. Elegir el verbo exacto en lugar de tres adjetivos tímidos permite que incluso los argumentos complejos viajen con ligereza.',
        },
      },
    ],
    keyVocabulary: [
      {
        word: 'discrepancy',
        ipa: '/dɪˈskrepənsi/',
        definition: 'An inconsistency between details or claims.',
        translations: {
          ko: '불일치, 어긋남',
          ja: '食い違い、矛盾',
          de: 'Unstimmigkeit',
          es: 'discrepancia',
        },
      },
      {
        word: 'alleviate',
        ipa: '/əˈliːvieɪt/',
        definition: 'To ease a burden or reduce difficulty.',
        translations: {
          ko: '덜어 주다, 완화하다',
          ja: '和らげる、軽減する',
          de: 'mildern, erleichtern',
          es: 'aliviar',
        },
      },
      {
        word: 'paradigm',
        ipa: '/ˈpærədaɪm/',
        definition: 'A guiding model or way of framing an idea.',
        translations: {
          ko: '패러다임, 사고 틀',
          ja: 'パラダイム、枠組み',
          de: 'Paradigma',
          es: 'paradigma',
        },
      },
    ],
    questions: [
      {
        question: 'What metaphor does the second paragraph use to describe clear language?',
        questionTranslations: {
          ko: '두 번째 문단은 명료한 언어를 어떤 비유로 설명하고 있나요?',
          ja: '第2段落では、明快な言葉をどのような比喩で表していますか？',
          de: 'Welche Metapher nutzt der zweite Absatz für klare Sprache?',
          es: '¿Qué metáfora utiliza el segundo párrafo para describir el lenguaje claro?',
        },
        options: [
          'A heavy stone monument',
          'A well-lit bridge',
          'A locked wooden chest',
        ],
        correctIndex: 1,
        explanation: 'The passage compares clear language to a well-lit bridge rather than a monument.',
        explanationTranslations: {
          ko: '지문은 명료한 언어를 기념비가 아니라 밝게 불을 밝힌 다리에 비유합니다.',
          ja: '本文は明快な言葉を記念碑ではなく、よく照らされた橋にたとえています。',
          de: 'Der Text vergleicht klare Sprache mit einer gut beleuchteten Brücke statt mit einem Denkmal.',
          es: 'El texto compara el lenguaje claro con un puente bien iluminado en lugar de un monumento.',
        },
      },
    ],
  },
];
