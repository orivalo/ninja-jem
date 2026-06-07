/* i18n.js — bilingual RU/EN. Classic script, file:// safe (no fetch/modules).
   Exposes GP.i18n. Short UI strings via data-i18n keys; long-form page content
   via dual <... data-lang="ru"> / <... data-lang="en"> blocks. */
(function () {
  window.GP = window.GP || {};
  var LS_KEY = "ff_lang";

  var S = {
    ru: {
      "brand": "Ninja Jem",
      "tagline": "Играй и учись в удовольствие — и держи дисциплину 🥷🎸",

      "nav.home": "Главная",
      "nav.path": "Старт",
      "nav.cheatsheet": "Шпаргалка",
      "nav.basics": "Грамота",
      "nav.notes": "Заметки",
      "nav.progress": "Прогресс",
      "nav.about": "О проекте",
      "nav.menu": "Меню",

      "common.start": "Начать с нуля",
      "common.startLvl1": "Я новичок → Уровень 1",
      "common.jump": "Я уже играю → выбрать уровень",
      "common.open": "Открыть",
      "common.more": "Подробнее",
      "common.theory": "Теория",
      "common.practice": "Практика",
      "common.done": "Готово",
      "common.markDone": "Отметить пройденным",
      "common.markToday": "Отметить занятие сегодня",
      "common.reset": "Сбросить",
      "common.save": "Сохранить",
      "common.delete": "Удалить",
      "common.export": "Экспорт",
      "common.import": "Импорт",
      "common.genre": "Жанр",
      "common.chooseGenre": "Выбери стиль музыки",
      "common.level": "Уровень",
      "common.locked": "Закрыто",
      "common.song": "Песня / рифф",
      "common.selfcheck": "Самопроверка уровня",
      "common.toLevel": "К уровню",
      "common.play": "Слушать",
      "common.theme": "Тема",
      "common.video": "Видео",
      "common.tip": "Подсказка",
      "common.skip": "Перейти к содержанию",

      "toast.saved": "Сохранено",
      "toast.deleted": "Удалено",
      "toast.levelDone": "Уровень пройден! +",
      "toast.xp": " XP",
      "toast.practiceLogged": "Занятие засчитано — стрик растёт 🔥",
      "toast.alreadyToday": "Сегодня уже отмечено ✅",
      "toast.reset": "Прогресс сброшен",
      "toast.genreSet": "Стиль выбран: ",
      "toast.copied": "Скопировано",
      "toast.imported": "Импортировано",
      "toast.importErr": "Не удалось прочитать файл",
      "toast.levelUnlocked": "Доступ к уровню открыт",

      "genre.rock": "Рок",
      "genre.anime": "Аниме / J-rock",
      "genre.pop": "Поп / акустика",
      "genre.blues": "Блюз / метал / фингерстайл",

      "path.intro": "80% практики, 20% теории. Двигайся по порядку — или сразу проверь себя на нужном уровне.",
      "path.notBeginner": "Я не новичок",
      "path.chooseLevel": "Выбрать уровень вручную",
      "path.passCheck": "Засчитать самопроверку",
      "path.checkHint": "Отметь всё, что уже умеешь, и нажми — уровень и предыдущие зачтутся.",
      "path.tasksDone": "заданий выполнено",
      "path.guidance": "У непонятных заданий есть помощь: 📺 видео-демонстрация и 📖 нужный раздел сайта. Новичку — кликай, профи — просто играй.",

      "progress.streak": "Дней подряд",
      "progress.xp": "Очки опыта",
      "progress.userlevel": "Твой ранг",
      "progress.levelsDone": "Уровней пройдено",
      "progress.calendar": "Календарь практики (год)",
      "progress.badges": "Достижения",
      "progress.byLevel": "Прогресс по урокам",
      "progress.resetAll": "Сбросить весь прогресс",
      "progress.confirmReset": "Сбросить весь прогресс, заметки и настройки? Это необратимо.",

      "notes.add": "Новая заметка",
      "notes.placeholder": "Запиши идею, аккорды, что отработать…",
      "notes.titlePh": "Заголовок",
      "notes.empty": "Пока пусто. Добавь первую заметку — мысли по дороге к мастерству.",
      "notes.tabTitle": "Мои табы",
      "notes.tabPlaceholder": "Вставь таб (6 строк e B G D A E) и нажми «Показать»",
      "notes.render": "Показать таб",
      "notes.backup": "Резервная копия",

      "metro.title": "Метроном",
      "metro.start": "Старт",
      "metro.stop": "Стоп",
      "metro.tempo": "Темп",
      "metro.beats": "Доли",
      "tuner.title": "Опорные ноты (строй E A D G B E)",
      "tuner.hint": "Нажми струну — услышишь её эталонную высоту и подстрой свою в унисон.",

      "rank.1": "Новичок", "rank.2": "Любитель", "rank.3": "Уверенный",
      "rank.4": "Ритм-гитарист", "rank.5": "Солист", "rank.6": "Импровизатор", "rank.7": "Мастер"
    },
    en: {
      "brand": "Ninja Jem",
      "tagline": "Play and learn for joy — and keep your discipline 🥷🎸",

      "nav.home": "Home",
      "nav.path": "Start",
      "nav.cheatsheet": "Cheat Sheet",
      "nav.basics": "Literacy",
      "nav.notes": "Notes",
      "nav.progress": "Progress",
      "nav.about": "About",
      "nav.menu": "Menu",

      "common.start": "Start from zero",
      "common.startLvl1": "I'm new → Level 1",
      "common.jump": "I already play → pick a level",
      "common.open": "Open",
      "common.more": "Learn more",
      "common.theory": "Theory",
      "common.practice": "Practice",
      "common.done": "Done",
      "common.markDone": "Mark complete",
      "common.markToday": "Log today's practice",
      "common.reset": "Reset",
      "common.save": "Save",
      "common.delete": "Delete",
      "common.export": "Export",
      "common.import": "Import",
      "common.genre": "Genre",
      "common.chooseGenre": "Choose your style",
      "common.level": "Level",
      "common.locked": "Locked",
      "common.song": "Song / riff",
      "common.selfcheck": "Level self-check",
      "common.toLevel": "Go to level",
      "common.play": "Play",
      "common.theme": "Theme",
      "common.video": "Video",
      "common.tip": "Tip",
      "common.skip": "Skip to content",

      "toast.saved": "Saved",
      "toast.deleted": "Deleted",
      "toast.levelDone": "Level complete! +",
      "toast.xp": " XP",
      "toast.practiceLogged": "Practice logged — streak grows 🔥",
      "toast.alreadyToday": "Already logged today ✅",
      "toast.reset": "Progress reset",
      "toast.genreSet": "Style set: ",
      "toast.copied": "Copied",
      "toast.imported": "Imported",
      "toast.importErr": "Could not read file",
      "toast.levelUnlocked": "Level unlocked",

      "genre.rock": "Rock",
      "genre.anime": "Anime / J-rock",
      "genre.pop": "Pop / acoustic",
      "genre.blues": "Blues / metal / fingerstyle",

      "path.intro": "80% practice, 20% theory. Move in order — or jump straight to a level and prove it.",
      "path.notBeginner": "I'm not a beginner",
      "path.chooseLevel": "Pick a level manually",
      "path.passCheck": "Pass self-check",
      "path.checkHint": "Tick everything you can already do, then confirm — this and earlier levels count as done.",
      "path.tasksDone": "tasks done",
      "path.guidance": "Tricky tasks come with help: 📺 a video demo and 📖 the matching section of the site. Beginners — click them; pros — just play.",

      "progress.streak": "Day streak",
      "progress.xp": "Experience",
      "progress.userlevel": "Your rank",
      "progress.levelsDone": "Levels done",
      "progress.calendar": "Practice calendar (year)",
      "progress.badges": "Achievements",
      "progress.byLevel": "Progress by lesson",
      "progress.resetAll": "Reset all progress",
      "progress.confirmReset": "Reset all progress, notes and settings? This cannot be undone.",

      "notes.add": "New note",
      "notes.placeholder": "Jot an idea, chords, what to drill…",
      "notes.titlePh": "Title",
      "notes.empty": "Empty for now. Add your first note — thoughts on the road to mastery.",
      "notes.tabTitle": "My tabs",
      "notes.tabPlaceholder": "Paste a tab (6 lines e B G D A E) and hit Render",
      "notes.render": "Render tab",
      "notes.backup": "Backup",

      "metro.title": "Metronome",
      "metro.start": "Start",
      "metro.stop": "Stop",
      "metro.tempo": "Tempo",
      "metro.beats": "Beats",
      "tuner.title": "Reference tones (tuning E A D G B E)",
      "tuner.hint": "Tap a string to hear its reference pitch and tune yours to unison.",

      "rank.1": "Rookie", "rank.2": "Hobbyist", "rank.3": "Steady",
      "rank.4": "Rhythm player", "rank.5": "Soloist", "rank.6": "Improviser", "rank.7": "Master"
    }
  };

  var cbs = [];

  var i18n = {
    lang: "ru",
    init: function () {
      var saved = null;
      try { saved = localStorage.getItem(LS_KEY); } catch (e) {}
      this.lang = saved === "en" ? "en" : "ru";
      document.documentElement.setAttribute("lang", this.lang);
    },
    t: function (key) {
      var d = S[this.lang] || S.ru;
      return (d[key] !== undefined) ? d[key] : (S.ru[key] !== undefined ? S.ru[key] : key);
    },
    /** pick localized field from a {ru, en} object (falls back gracefully) */
    pick: function (obj) {
      if (obj == null) return "";
      if (typeof obj === "string") return obj;
      return obj[this.lang] != null ? obj[this.lang] : (obj.ru != null ? obj.ru : (obj.en != null ? obj.en : ""));
    },
    setLang: function (l) {
      l = l === "en" ? "en" : "ru";
      if (l === this.lang) return;
      this.lang = l;
      try { localStorage.setItem(LS_KEY, l); } catch (e) {}
      document.documentElement.setAttribute("lang", l);
      this.apply(document);
      for (var i = 0; i < cbs.length; i++) { try { cbs[i](l); } catch (e) {} }
    },
    /** apply data-i18n text + data-i18n-attr + data-lang block visibility */
    apply: function (root) {
      root = root || document;
      var nodes = root.querySelectorAll("[data-i18n]");
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].textContent = this.t(nodes[i].getAttribute("data-i18n"));
      }
      var ph = root.querySelectorAll("[data-i18n-ph]");
      for (var j = 0; j < ph.length; j++) {
        ph[j].setAttribute("placeholder", this.t(ph[j].getAttribute("data-i18n-ph")));
      }
      var blocks = root.querySelectorAll("[data-lang]");
      for (var k = 0; k < blocks.length; k++) {
        var match = blocks[k].getAttribute("data-lang") === this.lang;
        blocks[k].style.display = match ? "" : "none";
      }
    },
    onChange: function (cb) { cbs.push(cb); }
  };

  i18n.init();
  GP.i18n = i18n;
})();
