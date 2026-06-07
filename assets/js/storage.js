/* storage.js — all persistence (localStorage). Exposes GP.store + GP.BADGES.
   Safe under file:// — wraps every access in try/catch. */
(function () {
  window.GP = window.GP || {};

  var K = {
    theme: "ff_theme",
    genre: "ff_genre",
    tasks: "ff_tasks",       // { "L2:3": true }
    levels: "ff_levels",     // { "2": true }
    xp: "ff_xp",             // number
    practice: "ff_practice", // { days: [...], last: "YYYY-MM-DD" }
    notes: "ff_notes",       // [ {id,title,body,ts} ]
    tabs: "ff_tabs",         // [ {id,title,body,ts} ]
    badges: "ff_badges"      // { id: true }
  };

  function rd(key, def) {
    try {
      var v = localStorage.getItem(key);
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  }
  function wr(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayDiff(a, b) { // whole days between YYYY-MM-DD strings (b - a)
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  var store = {
    today: today,

    /* ----- genre ----- */
    getGenre: function () { return rd(K.genre, "rock"); },
    setGenre: function (g) { wr(K.genre, g); },

    /* ----- theme ----- */
    getTheme: function () { return rd(K.theme, "dark"); },
    setTheme: function (t) { wr(K.theme, t); },

    /* ----- tasks ----- */
    _tk: function (level, idx) { return "L" + level + ":" + idx; },
    isTask: function (level, idx) { var t = rd(K.tasks, {}); return !!t[this._tk(level, idx)]; },
    setTask: function (level, idx, on) {
      var t = rd(K.tasks, {}); var key = this._tk(level, idx);
      if (on) t[key] = true; else delete t[key];
      wr(K.tasks, t);
    },
    levelDoneCount: function (level, total) {
      var t = rd(K.tasks, {}); var n = 0;
      for (var i = 0; i < total; i++) if (t[this._tk(level, i)]) n++;
      return n;
    },

    /* ----- levels ----- */
    isLevelComplete: function (level) { return !!rd(K.levels, {})[String(level)]; },
    setLevelComplete: function (level, on) {
      var l = rd(K.levels, {});
      if (on) l[String(level)] = true; else delete l[String(level)];
      wr(K.levels, l);
    },
    completedLevels: function () {
      var l = rd(K.levels, {}); var n = 0;
      for (var k in l) if (l[k]) n++;
      return n;
    },

    /* ----- XP + rank ----- */
    getXP: function () { return rd(K.xp, 0) | 0; },
    addXP: function (n) { var v = Math.max(0, (rd(K.xp, 0) | 0) + n); wr(K.xp, v); return v; },
    rank: function () {
      var xp = this.getXP();
      var t = [0, 80, 220, 450, 800, 1300, 2000]; // thresholds for rank 1..7
      var r = 1;
      for (var i = 0; i < t.length; i++) if (xp >= t[i]) r = i + 1;
      return r;
    },

    /* ----- practice streak ----- */
    hasLoggedToday: function () { return rd(K.practice, { days: [] }).last === today(); },
    logPractice: function () {
      var p = rd(K.practice, { days: [], last: null });
      var t = today();
      if (p.last === t) return false;
      p.days = p.days || [];
      if (p.days.indexOf(t) === -1) p.days.push(t);
      p.last = t;
      wr(K.practice, p);
      this.addXP(15);
      return true;
    },
    getPracticeDays: function () { return rd(K.practice, { days: [] }).days || []; },
    getStreak: function () {
      var days = this.getPracticeDays();
      if (!days.length) return 0;
      var set = {}; days.forEach(function (d) { set[d] = true; });
      var t = today();
      // streak counts back from today, or from yesterday if today not logged yet
      var start = set[t] ? t : null;
      if (!start) {
        var y = new Date(); y.setDate(y.getDate() - 1);
        var ys = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
        if (set[ys]) start = ys; else return 0;
      }
      var streak = 0; var cur = new Date(start);
      while (true) {
        var s = cur.getFullYear() + "-" + String(cur.getMonth() + 1).padStart(2, "0") + "-" + String(cur.getDate()).padStart(2, "0");
        if (set[s]) { streak++; cur.setDate(cur.getDate() - 1); } else break;
      }
      return streak;
    },

    /* ----- notes ----- */
    getNotes: function () { return rd(K.notes, []); },
    addNote: function (title, body) {
      var n = rd(K.notes, []);
      n.unshift({ id: uid(), title: title || "", body: body || "", ts: Date.now() });
      wr(K.notes, n); return n;
    },
    updateNote: function (id, title, body) {
      var n = rd(K.notes, []);
      for (var i = 0; i < n.length; i++) if (n[i].id === id) { n[i].title = title; n[i].body = body; n[i].ts = Date.now(); }
      wr(K.notes, n);
    },
    deleteNote: function (id) { wr(K.notes, rd(K.notes, []).filter(function (x) { return x.id !== id; })); },

    /* ----- tabs ----- */
    getTabs: function () { return rd(K.tabs, []); },
    addTab: function (title, body) {
      var t = rd(K.tabs, []);
      t.unshift({ id: uid(), title: title || "", body: body || "", ts: Date.now() });
      wr(K.tabs, t); return t;
    },
    deleteTab: function (id) { wr(K.tabs, rd(K.tabs, []).filter(function (x) { return x.id !== id; })); },

    /* ----- badges ----- */
    getBadges: function () { return rd(K.badges, {}); },
    grant: function (id) { var b = rd(K.badges, {}); var was = !!b[id]; b[id] = true; wr(K.badges, b); return !was; },

    /* ----- backup ----- */
    exportAll: function () {
      var out = {};
      for (var name in K) out[K[name]] = rd(K[name], null);
      out.ff_lang = (function () { try { return localStorage.getItem("ff_lang"); } catch (e) { return null; } })();
      return out;
    },
    importAll: function (obj) {
      try {
        for (var key in obj) if (obj[key] != null) localStorage.setItem(key, typeof obj[key] === "string" ? obj[key] : JSON.stringify(obj[key]));
        return true;
      } catch (e) { return false; }
    },

    /* ----- reset ----- */
    resetAll: function () {
      for (var name in K) { try { localStorage.removeItem(K[name]); } catch (e) {} }
    },

    /* recompute which badges are earned from current state; grants new ones,
       returns array of badge ids that were newly granted this call */
    refreshBadges: function () {
      var newly = [];
      for (var i = 0; i < GP.BADGES.length; i++) {
        var b = GP.BADGES[i];
        if (b.test(this) && this.grant(b.id)) newly.push(b.id);
      }
      return newly;
    }
  };

  /* Badge catalogue — emoji + bilingual text + unlock test */
  GP.BADGES = [
    { id: "first-step", emoji: "🎸", name: { ru: "Первый шаг", en: "First Step" },
      desc: { ru: "Отмечено первое задание", en: "Checked your first task" },
      test: function (s) { return s.getXP() > 0; } },
    { id: "lvl0", emoji: "🧭", name: { ru: "Знакомство", en: "Oriented" },
      desc: { ru: "Пройден Уровень 0", en: "Cleared Level 0" },
      test: function (s) { return s.isLevelComplete(0); } },
    { id: "lvl3", emoji: "🎶", name: { ru: "Аккордовик", en: "Chord Slinger" },
      desc: { ru: "Пройден Уровень 3", en: "Cleared Level 3" },
      test: function (s) { return s.isLevelComplete(3); } },
    { id: "soloist", emoji: "🔥", name: { ru: "Первое соло", en: "First Solo" },
      desc: { ru: "Пройден Уровень 5 (пентатоника)", en: "Cleared Level 5 (pentatonic)" },
      test: function (s) { return s.isLevelComplete(5); } },
    { id: "graduate", emoji: "🏆", name: { ru: "Выпускник", en: "Graduate" },
      desc: { ru: "Пройдены все уровни", en: "All levels cleared" },
      test: function (s) { return s.completedLevels() >= 7; } },
    { id: "streak3", emoji: "⚡", name: { ru: "Стрик 3", en: "Streak 3" },
      desc: { ru: "3 дня практики подряд", en: "3-day practice streak" },
      test: function (s) { return s.getStreak() >= 3; } },
    { id: "streak7", emoji: "🌟", name: { ru: "Стрик 7", en: "Streak 7" },
      desc: { ru: "Неделя без пропусков", en: "A full week, no misses" },
      test: function (s) { return s.getStreak() >= 7; } },
    { id: "streak30", emoji: "💎", name: { ru: "Стрик 30", en: "Streak 30" },
      desc: { ru: "30 дней подряд — характер!", en: "30 days straight — grit!" },
      test: function (s) { return s.getStreak() >= 30; } },
    { id: "scholar", emoji: "📚", name: { ru: "Книжник", en: "Scholar" },
      desc: { ru: "Сохранено 5 заметок", en: "Saved 5 notes" },
      test: function (s) { return s.getNotes().length >= 5; } }
  ];

  GP.store = store;
})();
