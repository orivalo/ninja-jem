/* genres.js — GP.genres. Per genre × level: a target song/riff with bilingual
   focus text and a search query (q) used to build YouTube-lesson + Songsterr-tab
   links at render time. We never reproduce full copyrighted tabs — short original
   practice riffs live in `riff`. */
(function () {
  window.GP = window.GP || {};

  var list = [
    { id: "rock",  emoji: "🎸", name: { ru: "Рок", en: "Rock" } },
    { id: "anime", emoji: "🌸", name: { ru: "Аниме / J-rock", en: "Anime / J-rock" } },
    { id: "pop",   emoji: "🎤", name: { ru: "Поп / акустика", en: "Pop / acoustic" } },
    { id: "blues", emoji: "🎷", name: { ru: "Блюз / метал / фингерстайл", en: "Blues / metal / fingerstyle" } }
  ];

  // helper for short bilingual
  function L(ru, en) { return { ru: ru, en: en }; }

  var content = {
    rock: {
      0: { title: L("Цель: Seven Nation Army", "Goal: Seven Nation Army"), by: "The White Stripes",
           focus: L("Знаменитый риф из одной ноты — твоя награда за Уровень 1.", "An iconic single-note riff — your reward for Level 1."), q: "Seven Nation Army guitar" },
      1: { title: L("Seven Nation Army (риф)", "Seven Nation Army (riff)"), by: "The White Stripes",
           focus: L("Одна струна, чистый звук, ровный ритм.", "One string, clean tone, steady rhythm."), q: "Seven Nation Army guitar riff",
           riff: "e|--------------------|\nB|--------------------|\nG|--------------------|\nD|--------------------|\nA|-0--0-3--0--1--0----|\nE|--------------------|" },
      2: { title: L("Smoke on the Water", "Smoke on the Water"), by: "Deep Purple",
           focus: L("Главный рок-риф на пауэр-аккордах. Палм-мьют по желанию.", "The classic power-chord riff. Add palm-mute to taste."), q: "Smoke on the Water power chords" },
      3: { title: L("Knockin' on Heaven's Door", "Knockin' on Heaven's Door"), by: "Bob Dylan / GN'R",
           focus: L("Четыре аккорда G D Am C по кругу — пой и играй.", "Four chords G D Am C in a loop — play and sing."), q: "Knockin on Heavens Door chords" },
      4: { title: L("Boulevard of Broken Dreams", "Boulevard of Broken Dreams"), by: "Green Day",
           focus: L("Баррэ Fm/Am-формы + палм-мьют, плотный ритм.", "Barre shapes + palm-mute, tight rhythm."), q: "Boulevard of Broken Dreams chords" },
      5: { title: L("Рок-соло на пентатонике", "Rock solo on pentatonic"), by: "—",
           focus: L("Бенды и легато в боксе 1 ля-минор. Учи фразами.", "Bends and legato in A-minor box 1. Learn it phrase by phrase."), q: "easy rock guitar solo pentatonic lesson" },
      6: { title: L("Джем: рок 12 тактов в Ля", "Jam: 12-bar rock in A"), by: "—",
           focus: L("Чередуй ритм (A D E) и соло (Am pent) под бэк-трек.", "Trade rhythm (A D E) and solo (A pent) over a backing track."), q: "A rock backing track 12 bar" }
    },
    anime: {
      0: { title: L("Цель: Gurenge", "Goal: Gurenge"), by: "LiSA — Demon Slayer",
           focus: L("Мелодия опенинга — отличная цель для одиночных нот.", "The opening melody — a great single-note goal."), q: "Gurenge guitar" },
      1: { title: L("Gurenge (мелодия)", "Gurenge (melody)"), by: "LiSA — Demon Slayer",
           focus: L("Веди мелодию по одной струне, попадай в ритм опенинга.", "Carry the melody on one string, lock to the OP groove."), q: "Gurenge guitar tab melody" },
      2: { title: L("Silhouette (риф)", "Silhouette (riff)"), by: "KANA-BOON — Naruto",
           focus: L("Энергичные пауэр-аккорды J-rock. Чёткие смены.", "Driving J-rock power chords. Clean changes."), q: "Silhouette Naruto guitar" },
      3: { title: L("Lemon", "Lemon"), by: "Kenshi Yonezu",
           focus: L("Мелодичные открытые аккорды, мягкий перебор.", "Melodic open chords, gentle fingerpicking."), q: "Lemon Kenshi Yonezu chords" },
      4: { title: L("Unravel", "Unravel"), by: "TK — Tokyo Ghoul",
           focus: L("Баррэ и быстрые смены — амбициозная цель.", "Barre chords and fast changes — an ambitious target."), q: "Unravel Tokyo Ghoul chords" },
      5: { title: L("J-rock соло", "J-rock solo"), by: "—",
           focus: L("Мелодичные фразы на пентатонике, бенды с чувством.", "Melodic pentatonic phrasing, expressive bends."), q: "anime guitar solo lesson pentatonic" },
      6: { title: L("Джем: аниме-бэктрек", "Jam: anime backing track"), by: "—",
           focus: L("Импровизируй мелодию поверх аккордов опенинга.", "Improvise a melody over an OP chord loop."), q: "anime backing track guitar" }
    },
    pop: {
      0: { title: L("Цель: Perfect", "Goal: Perfect"), by: "Ed Sheeran",
           focus: L("Песня под четыре аккорда — спойёшь уже на Уровне 3.", "A four-chord song — you'll play it by Level 3."), q: "Perfect Ed Sheeran" },
      1: { title: L("Поп-мелодия (одна нота)", "Pop melody (single note)"), by: "—",
           focus: L("Сыграй знакомую вокальную мелодию по одной струне.", "Pick a familiar vocal melody on one string."), q: "easy pop melody single string guitar" },
      2: { title: L("What's My Age Again", "What's My Age Again"), by: "blink-182",
           focus: L("Поп-панк пауэр-аккорды, бодрый темп.", "Pop-punk power chords, upbeat tempo."), q: "Whats My Age Again guitar" },
      3: { title: L("Perfect", "Perfect"), by: "Ed Sheeran",
           focus: L("G Em C D — бой 6/8, плавные смены.", "G Em C D — 6/8 strum, smooth changes."), q: "Perfect Ed Sheeran chords" },
      4: { title: L("Creep", "Creep"), by: "Radiohead",
           focus: L("G B C Cm — баррэ Cm и яркая смена.", "G B C Cm — the Cm barre and that bright change."), q: "Creep Radiohead chords" },
      5: { title: L("Лёгкое акустик-соло", "Easy acoustic solo"), by: "—",
           focus: L("Мажорная пентатоника, мелодичные лики.", "Major pentatonic, melodic licks."), q: "easy acoustic guitar solo lesson" },
      6: { title: L("Песня целиком + перебор", "Full song + fingerpicking"), by: "—",
           focus: L("Собери куплет-припев с динамикой и перебором.", "Assemble verse-chorus with dynamics and fingerpicking."), q: "acoustic fingerstyle pop song lesson" }
    },
    blues: {
      0: { title: L("Цель: Iron Man", "Goal: Iron Man"), by: "Black Sabbath",
           focus: L("Тяжёлый риф — мотивация дойти до пауэр-аккордов.", "A heavy riff — motivation to reach power chords."), q: "Iron Man Black Sabbath guitar" },
      1: { title: L("Iron Man (риф)", "Iron Man (riff)"), by: "Black Sabbath",
           focus: L("Толстый звук одной ноты/октавы, медленно и ровно.", "Fat single-note/octave tone, slow and even."), q: "Iron Man riff guitar tab" },
      2: { title: L("Paranoid", "Paranoid"), by: "Black Sabbath",
           focus: L("Скоростные пауэр-аккорды с палм-мьютом.", "Fast palm-muted power chords."), q: "Paranoid Black Sabbath guitar" },
      3: { title: L("Sweet Home Alabama", "Sweet Home Alabama"), by: "Lynyrd Skynyrd",
           focus: L("D C G по кругу — южный рок-блюз настрой.", "D C G loop — southern blues-rock feel."), q: "Sweet Home Alabama chords" },
      4: { title: L("12 тактов на баррэ", "12-bar on barre chords"), by: "—",
           focus: L("A7 D7 E7 баррэ-формами — фундамент блюза.", "A7 D7 E7 with barre shapes — the blues foundation."), q: "12 bar blues barre chords lesson" },
      5: { title: L("Блюзовый ли́к (BB / SRV)", "Blues lick (BB / SRV)"), by: "—",
           focus: L("Пентатоника + блюзовая нота, бенды и вибрато.", "Pentatonic + blue note, bends and vibrato."), q: "BB King blues lick pentatonic lesson" },
      6: { title: L("Импровизация: блюз 12 тактов", "Improv: 12-bar blues"), by: "—",
           focus: L("Соло поверх A-блюза, фразируй с паузами.", "Solo over an A blues, phrase with space."), q: "A blues backing track 12 bar" }
    }
  };

  function buildLinks(q) {
    var enc = encodeURIComponent(q);
    return {
      video: "https://www.youtube.com/results?search_query=" + encodeURIComponent(q + " guitar lesson"),
      tab: "https://www.songsterr.com/?pattern=" + enc
    };
  }

  GP.genres = {
    list: list,
    content: content,
    get: function (genreId, level) {
      var g = content[genreId] || content.rock;
      return g[level] || null;
    },
    name: function (genreId) {
      for (var i = 0; i < list.length; i++) if (list[i].id === genreId) return list[i].name;
      return list[0].name;
    },
    buildLinks: buildLinks
  };
})();
