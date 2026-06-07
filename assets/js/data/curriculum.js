/* curriculum.js — GP.curriculum. The learning path: 7 levels (0..6).
   Each level: theory[] (~20%), tasks[] (~80%, practice), selfcheck[].
   All user-facing text is {ru, en}. The genre-specific song/riff is injected
   from genres.js at render time.

   Beginner guidance attached to theory items and tasks:
     theory item = { x:{ru,en}, v?:"youtube query", g?:[guide,…] }
     task        = { t:{ru,en}, d:{ru,en}, tempo?, tip?:{ru,en}, v?:"yt query", g?:[guide,…] }
   guide = { p:"basics"|"cheatsheet", a:"anchor", l:{ru,en} }  -> deep link into the site. */
(function () {
  window.GP = window.GP || {};
  function L(ru, en) { return { ru: ru, en: en }; }
  function g(p, a, ru, en) { return { p: p, a: a, l: { ru: ru, en: en } }; }

  var levels = [
    {
      id: 0,
      title: L("Знакомство", "Getting set up"),
      subtitle: L("Гитара, посадка, настройка, как читать табы", "The guitar, posture, tuning, reading tabs"),
      goal: L("Взять гитару в руки правильно и извлечь чистый звук.", "Hold the guitar correctly and get a clean note."),
      theory: [
        { x: L("Посадка: сядь ровно, корпус гитары на бедре, гриф чуть приподнят. Плечи расслаблены — никакого напряжения.",
               "Posture: sit upright, the body on your thigh, neck slightly raised. Shoulders relaxed — no tension."),
          v: "how to hold a guitar for beginners", g: [g("basics", "posture", "Грамота: как держать", "Literacy: how to hold")] },
        { x: L("Левая рука: большой палец сзади грифа по центру, струны прижимай подушечками пальцев вплотную к ладовому порожку.",
               "Fretting hand: thumb behind the neck, press strings with fingertips right next to the fret wire."),
          v: "left hand position guitar beginner", g: [g("basics", "posture", "Грамота: рука и гриф", "Literacy: hand & neck")] },
        { x: L("Табы читаются снизу вверх: 6 линий = 6 струн (нижняя — толстая E). Цифра = номер лада, 0 = открытая струна.",
               "Tabs read bottom-up: 6 lines = 6 strings (bottom = thick low E). A number = fret, 0 = open string."),
          v: "how to read guitar tabs for beginners", g: [g("basics", "read-tabs", "Грамота: как читать табы", "Literacy: reading tabs")] }
      ],
      tasks: [
        { t: L("Настрой гитару в строй E A D G B E", "Tune the guitar to E A D G B E"),
          d: L("Используй опорные ноты на странице «Грамота» или тюнер-приложение.", "Use the reference tones on the Literacy page or a tuner app."),
          tip: L("Нажми струну в разделе «Грамота» и подкручивай колок, пока твоя нота не сольётся с эталонной.", "Tap a string in the Literacy section and turn the peg until your note matches the reference."),
          v: "how to tune a guitar beginner", g: [g("basics", "tuning", "Грамота: настройка", "Literacy: tuning")] },
        { t: L("Проверь посадку — 2 минуты без напряжения", "Check your posture — 2 minutes, tension-free"),
          d: L("Спина прямая, запястье не заломлено, дыши ровно.", "Straight back, no kinked wrist, breathe evenly."),
          v: "correct guitar sitting posture beginner", g: [g("basics", "posture", "Грамота: посадка", "Literacy: posture")] },
        { t: L("Поставь большой палец за гриф и прижми одну ноту", "Place thumb behind neck and fret one note"),
          d: L("Добейся, чтобы нота звучала чисто, без дребезга.", "Make it ring clean, with no buzz."),
          tip: L("Дребезжит? Дави ближе к металлическому порожку лада и чуть сильнее — не на середину лада.", "Buzzing? Press closer to the metal fret wire and a touch harder — not in the middle of the fret."),
          v: "how to press guitar strings cleanly no buzz" },
        { t: L("Сыграй каждую открытую струну по очереди", "Pluck each open string one by one"),
          d: L("Медиатором или большим пальцем, ровный чистый звук.", "With a pick or thumb — even, clean tone.") },
        { t: L("Выучи названия струн", "Memorise the string names"),
          d: L("Мнемоника: «Ева Августа Дала Гитару Близкому Едоку» (E A D G B E).", "Mnemonic: Eddie Ate Dynamite, Good Bye Eddie (E A D G B E)."),
          g: [g("basics", "fretboard-map", "Грамота: карта грифа", "Literacy: fretboard map")] }
      ],
      selfcheck: [
        L("Гитара настроена", "Guitar is in tune"),
        L("Держу инструмент 5 минут без боли и зажатости", "I can hold it 5 minutes without pain or tension"),
        L("Все открытые струны звучат чисто", "Every open string rings cleanly")
      ]
    },
    {
      id: 1,
      title: L("Первые звуки", "First notes"),
      subtitle: L("Чистое извлечение, alternate picking, первый риф", "Clean attack, alternate picking, your first riff"),
      goal: L("Играть одиночные ноты ровно и чисто под метроном.", "Play single notes evenly and cleanly to a metronome."),
      theory: [
        { x: L("Чередующийся штрих (alternate picking): вниз-вверх-вниз-вверх. Это основа скорости и ровности.",
               "Alternate picking: down-up-down-up. It's the foundation of speed and evenness."),
          v: "alternate picking for absolute beginners", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] },
        { x: L("Метроном — твой тренер. Лучше медленно и чисто, чем быстро и грязно.",
               "The metronome is your coach. Slow and clean beats fast and messy."),
          v: "how to practice guitar with a metronome beginner", g: [g("basics", "metronome", "Грамота: метроном", "Literacy: metronome")] }
      ],
      tasks: [
        { t: L("Хроматика 1-2-3-4 на 6-й струне", "Chromatic 1-2-3-4 on the low E"),
          d: L("По одному пальцу на лад, ровный звук каждой ноты.", "One finger per fret, every note even."), tempo: "60 BPM",
          tip: L("Палец 1 на 1-й лад, 2 — на 2-й, 3 — на 3-й, 4 — на 4-й. Не убирай пальцы со струны раньше времени.", "Finger 1 on fret 1, 2 on fret 2, 3 on fret 3, 4 on fret 4. Don't lift fingers off the string too early."),
          v: "1234 chromatic finger exercise guitar", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] },
        { t: L("Перенеси 1-2-3-4 на все 6 струн", "Move 1-2-3-4 across all 6 strings"),
          d: L("Без призвуков при переходе между струнами.", "No extra noise when crossing strings."), tempo: "60 BPM",
          v: "chromatic exercise across all strings guitar" },
        { t: L("Чередующийся штрих под метроном", "Alternate picking to the metronome"),
          d: L("Строго вниз-вверх, поднимай темп 60 → 80.", "Strict down-up, push tempo 60 → 80."), tempo: "60→80 BPM",
          tip: L("Считай вслух «раз-и-два-и»: удар вниз на цифру, вверх на «и».", "Count out loud '1-and-2-and': downstroke on the number, upstroke on 'and'."),
          v: "alternate picking exercise with metronome", g: [g("basics", "metronome", "Грамота: метроном", "Literacy: metronome")] },
        { t: L("Упражнение «паучок» на растяжку", "The 'spider' stretch exercise"),
          d: L("Комбинируй несоседние пальцы, тяни мягко.", "Combine non-adjacent fingers, stretch gently."),
          v: "spider walk exercise guitar beginner" },
        { t: L("Сыграй жанровый риф уровня", "Play this level's genre riff"),
          d: L("Медленно разбери по нотам, потом ускоряйся.", "Break it down note by note, then speed up."),
          tip: L("Сыграй риф в 2 раза медленнее, чем в оригинале. Скорость придёт сама, когда руки запомнят движение.", "Play it at half the original speed. Speed comes on its own once your hands remember the move.") }
      ],
      selfcheck: [
        L("Чисто играю 1-2-3-4 на всех струнах", "I play 1-2-3-4 cleanly on all strings"),
        L("Держу ровный темп под метроном (~70 BPM)", "I hold steady tempo (~70 BPM)"),
        L("Сыграл свой первый риф", "I played my first riff")
      ]
    },
    {
      id: 2,
      title: L("Пауэр-аккорды и ритм", "Power chords & rhythm"),
      subtitle: L("E5 / A5, палм-мьют, плотный ритм", "E5 / A5, palm-mute, tight rhythm"),
      goal: L("Играть пауэр-аккорды и держать ритм восьмыми.", "Play power chords and keep an eighth-note groove."),
      theory: [
        { x: L("Пауэр-аккорд = тоника + квинта (2–3 струны). Одна форма двигается по всему грифу.",
               "A power chord = root + fifth (2–3 strings). One shape slides anywhere on the neck."),
          v: "power chords for beginners explained", g: [g("cheatsheet", "chords", "Шпаргалка: пауэр-аккорды", "Cheat Sheet: power chords")] },
        { x: L("Палм-мьют: положи ребро правой ладони у бриджа — звук становится коротким и тяжёлым.",
               "Palm-mute: rest the edge of your picking hand near the bridge — the sound gets short and heavy."),
          v: "palm muting for beginners", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] }
      ],
      tasks: [
        { t: L("Поставь E5 и A5 чисто", "Fret E5 and A5 cleanly"),
          d: L("Звучат только нужные струны, остальные приглушены.", "Only the needed strings sound; mute the rest."),
          tip: L("E5: 6-я открытая + 5-я на 2-м ладу. Бей только по этим двум струнам.", "E5: open low E + 5th string fret 2. Strum only those two strings."),
          v: "how to play E5 A5 power chords", g: [g("cheatsheet", "chords", "Шпаргалка: аккорды", "Cheat Sheet: chords")] },
        { t: L("Двигай форму по 6-й струне: 3 → 5 → 7 лад", "Slide the shape on low E: fret 3 → 5 → 7"),
          d: L("Сохраняй форму руки при перемещении.", "Keep the hand shape as you move."),
          tip: L("Форма не меняется — просто переноси всю «рамку» из двух пальцев на новый лад.", "The shape never changes — just move the whole two-finger 'frame' to a new fret."),
          v: "moving power chords up the neck beginner" },
        { t: L("Палм-мьют восьмыми на одном аккорде", "Palm-muted eighths on one chord"),
          d: L("Ровный даунстрок, глухой панчевый звук.", "Even downstrokes, a tight punchy sound."), tempo: "80 BPM",
          v: "palm muting rhythm exercise beginner", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] },
        { t: L("Смена E5 → A5 → D5 по 4 удара", "Change E5 → A5 → D5, 4 hits each"),
          d: L("Без пауз между сменами.", "No gaps between changes."), tempo: "80 BPM" },
        { t: L("Сыграй жанровый риф уровня", "Play this level's genre riff"),
          d: L("Сначала без мьюта, потом добавь палм-мьют.", "First without mute, then add palm-mute.") }
      ],
      selfcheck: [
        L("E5 и A5 звучат чисто", "E5 and A5 sound clean"),
        L("Двигаю форму по грифу без потери чистоты", "I move the shape without losing clarity"),
        L("Держу ритм восьмыми с палм-мьютом", "I hold palm-muted eighth-note rhythm")
      ]
    },
    {
      id: 3,
      title: L("Открытые аккорды", "Open chords"),
      subtitle: L("Em E Am A D G C, смена, бой и перебор", "Em E Am A D G C, changes, strum & fingerpick"),
      goal: L("Менять открытые аккорды и сыграть песню под бой.", "Switch open chords and play a song with a strum."),
      theory: [
        { x: L("Сначала родственные формы: Em→E, Am→A — палец почти не двигается.",
               "Start with related shapes: Em→E, Am→A — the hand barely moves."),
          v: "first open chords for beginners", g: [g("cheatsheet", "chords", "Шпаргалка: аккорды", "Cheat Sheet: chords")] },
        { x: L("Секрет смены аккордов — общие («якорные») пальцы и принцип «медленно и точно, потом быстро».",
               "The change secret: shared 'anchor' fingers and 'slow & accurate first, fast later'."),
          v: "how to change chords smoothly for beginners" },
        { x: L("Базовый бой: ↓ ↓↑ ↑↓↑. Рука качается непрерывно, как маятник.",
               "Basic strum: D DU UDU. The hand swings like a pendulum, non-stop."),
          v: "basic strumming pattern for beginners", g: [g("cheatsheet", "strumming", "Шпаргалка: бой", "Cheat Sheet: strumming")] }
      ],
      tasks: [
        { t: L("Выучи Em, E, Am, A", "Learn Em, E, Am, A"),
          d: L("Каждая струна звучит, большой палец не зажимает.", "Every string rings, thumb stays relaxed."),
          tip: L("Сыграй аккорд и проверь струны по одной — если глухо, выгни палец, который их задевает.", "Strum, then check strings one by one — if one is dead, arch the finger that's touching it."),
          v: "Em E Am A chords for beginners", g: [g("cheatsheet", "chords", "Шпаргалка: аккорды", "Cheat Sheet: chords")] },
        { t: L("Выучи D, G, C", "Learn D, G, C"),
          d: L("Следи, чтобы пальцы не глушили соседние струны.", "Watch that fingers don't mute neighbours."),
          v: "D G C chords guitar beginner", g: [g("cheatsheet", "chords", "Шпаргалка: аккорды", "Cheat Sheet: chords")] },
        { t: L("Смена Em ↔ A по метроному", "Change Em ↔ A to the metronome"),
          d: L("Одна смена на такт, без остановок.", "One change per bar, no stopping."), tempo: "60 BPM",
          tip: L("Тренируй «воздушные смены»: убери руку и поставь аккорд заново 20 раз подряд.", "Drill 'air changes': lift the hand and re-form the chord 20 times in a row."),
          v: "chord change exercise beginner metronome" },
        { t: L("Перебор p-i-m-a на D, G, C", "Fingerpick p-i-m-a on D, G, C"),
          d: L("Большой палец — басы, остальные — верхние струны.", "Thumb on bass, fingers on the top strings."),
          v: "fingerpicking for beginners pima", g: [g("cheatsheet", "strumming", "Шпаргалка: перебор", "Cheat Sheet: picking")] },
        { t: L("Базовый бой на Am – C – G", "Basic strum on Am – C – G"),
          d: L("Держи руку в движении даже в паузах.", "Keep the hand moving even through rests."), tempo: "70 BPM",
          g: [g("cheatsheet", "strumming", "Шпаргалка: бой", "Cheat Sheet: strumming")] },
        { t: L("Сыграй жанровую песню уровня", "Play this level's genre song"),
          d: L("Сначала медленно по кругу, потом в темпе.", "Loop it slowly first, then up to tempo.") }
      ],
      selfcheck: [
        L("Знаю формы Em E Am A D G C", "I know Em E Am A D G C"),
        L("Меняю два аккорда без долгой паузы", "I change two chords without a long pause"),
        L("Сыграл песню под бой от начала до конца", "I played a song with a strum, start to finish")
      ]
    },
    {
      id: 4,
      title: L("Баррэ и совмещение", "Barre chords & joining up"),
      subtitle: L("F, Bm, перемещение форм, основы CAGED", "F, Bm, moving shapes, CAGED basics"),
      goal: L("Брать баррэ и переходить между открытыми и баррэ-аккордами.", "Play barre chords and move between open and barre shapes."),
      theory: [
        { x: L("Баррэ: указательный прижимает все струны на одном ладу, остальные пальцы строят форму E или A.",
               "Barre: the index presses all strings on one fret while the rest build an E- or A-shape."),
          v: "how to play barre chords for beginners", g: [g("cheatsheet", "chords", "Шпаргалка: баррэ", "Cheat Sheet: barre")] },
        { x: L("CAGED: пять форм (C-A-G-E-D) повторяются по всему грифу — выучив их, видишь весь гриф.",
               "CAGED: five shapes (C-A-G-E-D) repeat up the neck — learn them and you see the whole fretboard."),
          v: "CAGED system explained for beginners", g: [g("cheatsheet", "combining", "Шпаргалка: совмещение", "Cheat Sheet: combining")] }
      ],
      tasks: [
        { t: L("Баррэ F (E-форма) — чистый звук", "F barre (E-shape) — clean tone"),
          d: L("Кати указательный чуть на бок, дави у самого порожка.", "Roll the index slightly, press near the fret."),
          tip: L("Не дави сильнее — двигай локоть назад и кати палец на костяную сторону. Сначала добейся 2–3 чистых струн.", "Don't squeeze harder — move your elbow back and roll the finger onto its bony side. Get 2–3 clean strings first."),
          v: "how to play F chord guitar beginner", g: [g("cheatsheet", "chords", "Шпаргалка: баррэ", "Cheat Sheet: barre")] },
        { t: L("Баррэ Bm (A-форма)", "Bm barre (A-shape)"),
          d: L("Следи, чтобы первая струна звучала.", "Make sure the high string rings."),
          v: "how to play Bm chord guitar", g: [g("cheatsheet", "chords", "Шпаргалка: баррэ", "Cheat Sheet: barre")] },
        { t: L("Перемещай E-форму: F → G → A", "Move the E-shape: F → G → A"),
          d: L("Та же форма, разные лады (1 → 3 → 5).", "Same shape, different frets (1 → 3 → 5)."), tempo: "60 BPM",
          tip: L("Не разбирай аккорд при переезде — скользи всей рукой как единым блоком.", "Don't break the shape when moving — slide the whole hand as one block."),
          v: "movable barre chords up the neck" },
        { t: L("Смена открытый ↔ баррэ: C → F", "Change open ↔ barre: C → F"),
          d: L("Готовь форму заранее, в воздухе.", "Form the shape early, in the air."), tempo: "60 BPM" },
        { t: L("Сыграй жанровую песню с баррэ", "Play this level's barre song"),
          d: L("Разреши себе медленный темп — чистота важнее.", "Allow a slow tempo — clarity comes first.") }
      ],
      selfcheck: [
        L("F звучит всеми струнами", "F rings on all strings"),
        L("Перемещаю баррэ-форму по грифу", "I move a barre shape along the neck"),
        L("Меняю открытый и баррэ-аккорд в песне", "I switch open and barre chords in a song")
      ]
    },
    {
      id: 5,
      title: L("Пентатоника и соло", "Pentatonic & soloing"),
      subtitle: L("Бокс 1 → связки, бенды, hammer/pull, слайды", "Box 1 → links, bends, hammer/pull, slides"),
      goal: L("Сыграть первое соло на минорной пентатонике.", "Play your first solo on the minor pentatonic."),
      theory: [
        { x: L("Минорная пентатоника — 5 нот, бокс 1 (ля минор) начинается с 5 лада. Это «карта» для соло.",
               "Minor pentatonic — 5 notes; box 1 (A minor) starts at fret 5. It's your soloing map."),
          v: "minor pentatonic scale box 1 lesson", g: [g("cheatsheet", "pentatonic", "Шпаргалка: пентатоника", "Cheat Sheet: pentatonic"), g("cheatsheet", "scale-explorer", "Конструктор гамм", "Scale explorer")] },
        { x: L("Выразительность даёт техника: бенд (подтяжка), hammer-on, pull-off, слайд и вибрато.",
               "Expression comes from technique: bends, hammer-ons, pull-offs, slides and vibrato."),
          v: "guitar bends hammer ons pull offs beginner", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] }
      ],
      tasks: [
        { t: L("Выучи бокс 1 ля-минор вверх и вниз", "Learn A-minor box 1 up and down"),
          d: L("Смотри схему на странице «Шпаргалка».", "See the diagram on the Cheat Sheet page."), tempo: "60 BPM",
          tip: L("Играй по 2 ноты на каждой струне снизу вверх, потом обратно. Запоминай форму, а не цифры.", "Play 2 notes per string from low to high, then back. Memorise the shape, not the numbers."),
          v: "A minor pentatonic box 1 for beginners", g: [g("cheatsheet", "pentatonic", "Шпаргалка: пентатоника", "Cheat Sheet: pentatonic")] },
        { t: L("Hammer-on и pull-off на 5–7 ладах", "Hammer-ons & pull-offs on frets 5–7"),
          d: L("Звук должен идти от пальцев, не от медиатора.", "The sound should come from the fingers, not the pick."),
          v: "hammer ons and pull offs for beginners", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] },
        { t: L("Полутоновый и тоновый бенд", "Half-step and whole-step bends"),
          d: L("Подтягивай до точной высоты — сверяйся со слухом.", "Bend to the exact pitch — check it by ear."),
          tip: L("Толкай струну вверх несколькими пальцами сразу и слушай, попал ли в высоту следующей ноты.", "Push the string up with several fingers at once and listen if you reach the pitch of the next note."),
          v: "how to bend guitar strings in tune beginner", g: [g("basics", "techniques", "Грамота: техники", "Literacy: techniques")] },
        { t: L("Свяжи бокс 1 и бокс 2", "Connect box 1 and box 2"),
          d: L("Используй слайд для перехода между позициями.", "Use a slide to move between positions."),
          v: "connecting pentatonic boxes 1 and 2", g: [g("cheatsheet", "pentatonic", "Шпаргалка: позиции", "Cheat Sheet: positions")] },
        { t: L("Сыграй жанровый лик / соло", "Play this level's genre lick / solo"),
          d: L("Учи короткими фразами и соединяй их.", "Learn it in short phrases and join them.") }
      ],
      selfcheck: [
        L("Играю бокс 1 наизусть", "I play box 1 from memory"),
        L("Делаю чистый бенд в нужную высоту", "I bend cleanly to pitch"),
        L("Сыграл короткое соло целиком", "I played a short solo all the way through")
      ]
    },
    {
      id: 6,
      title: L("Совмещение и импровизация", "Combining & improvising"),
      subtitle: L("Ритм + соло, наложение гаммы на аккорды, джем", "Rhythm + solo, scale-over-chords, jamming"),
      goal: L("Свободно соединять ритм и соло и импровизировать.", "Freely combine rhythm and lead, and improvise."),
      theory: [
        { x: L("Над аккордами одной тональности играют одну пентатонику: C-мажор / A-минор → ля-минор пентатоника. Смотри таблицу в «Шпаргалке».",
               "Over chords in one key you use one pentatonic: C major / A minor → A-minor pentatonic. See the table in the Cheat Sheet."),
          v: "how to solo over chords with pentatonic beginner", g: [g("cheatsheet", "combining", "Шпаргалка: совмещение", "Cheat Sheet: combining")] },
        { x: L("Хорошее соло — это история: короткий мотив, его развитие и паузы. Тишина важна так же, как ноты.",
               "A good solo tells a story: a short motif, its development, and space. Silence matters as much as notes."),
          v: "guitar phrasing and improvisation for beginners" }
      ],
      tasks: [
        { t: L("Чередуй ритм и соло в одной тональности", "Alternate rhythm and lead in one key"),
          d: L("4 такта аккордов, 4 такта пентатоники.", "4 bars of chords, 4 bars of pentatonic."),
          g: [g("cheatsheet", "combining", "Шпаргалка: совмещение", "Cheat Sheet: combining")] },
        { t: L("Импровизируй под бэк-трек 12 тактов", "Improvise over a 12-bar backing track"),
          d: L("Начни с 3–4 нот, добавляй фразы.", "Start with 3–4 notes, add phrases."),
          tip: L("Найди на YouTube «backing track A minor» и просто гуляй по боксу 1, повторяя короткие фразы.", "Search YouTube for 'A minor backing track' and just wander box 1, repeating short phrases."),
          v: "A minor pentatonic backing track jam beginner" },
        { t: L("Собери жанровую песню целиком", "Assemble this level's song in full"),
          d: L("Ритм, мелодия и динамика вместе.", "Rhythm, melody and dynamics together.") },
        { t: L("Запиши себя и послушай", "Record yourself and listen back"),
          d: L("Отметь 1 удачную вещь и 1 для работы.", "Note 1 thing that worked and 1 to improve."),
          tip: L("Запиши на телефон 30 секунд. Со стороны слышно ритм и чистоту куда честнее, чем в процессе игры.", "Record 30 seconds on your phone. From the outside you hear timing and cleanliness far more honestly than while playing.") }
      ],
      selfcheck: [
        L("Перехожу ритм↔соло без остановки", "I switch rhythm↔lead without stopping"),
        L("Импровизирую осмысленными фразами", "I improvise with meaningful phrases"),
        L("Сыграл песню целиком и записал себя", "I played a full song and recorded myself")
      ]
    }
  ];

  GP.curriculum = { levels: levels };
})();
