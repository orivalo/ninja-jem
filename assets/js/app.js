/* app.js — shared chrome + cross-page helpers. Runs last (scripts live at end of
   <body>, so the DOM is ready). Exposes GP.app. */
(function () {
  window.GP = window.GP || {};
  var store = GP.store, i18n = GP.i18n;

  var NAV = [
    { page: "home",       href: "index.html",      key: "nav.home" },
    { page: "path",       href: "path.html",       key: "nav.path" },
    { page: "cheatsheet", href: "cheatsheet.html", key: "nav.cheatsheet" },
    { page: "basics",     href: "basics.html",     key: "nav.basics" },
    { page: "notes",      href: "notes.html",      key: "nav.notes" },
    { page: "progress",   href: "progress.html",   key: "nav.progress" },
    { page: "about",      href: "about.html",      key: "nav.about" }
  ];

  var MARK = '<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true">' +
    '<path d="M16 2c2.4 0 4.4 1.6 5 3.8.5 1.9-.2 3.4-.2 5.2 0 3 2.8 4.2 2.8 8.4 0 4.6-3.4 8.4-7.6 8.4S8.4 32 8.4 27.4c0-4.2 2.8-5.4 2.8-8.4 0-1.8-.7-3.3-.2-5.2C11.6 3.6 13.6 2 16 2z" fill="var(--red)"/>' +
    '<circle cx="16" cy="20" r="2.4" fill="#fff"/></svg>';

  function brand(href) {
    return '<a class="brand" href="' + href + '" aria-label="Ninja Jem">' + MARK + 'Ninja <b>Jem</b></a>';
  }

  function buildNav() {
    var host = document.getElementById("site-nav");
    if (!host) return;
    var cur = document.body.getAttribute("data-page");
    var links = NAV.map(function (n) {
      var active = n.page === cur;
      return '<a href="' + n.href + '" data-i18n="' + n.key + '"' + (active ? ' class="is-active" aria-current="page"' : "") + '></a>';
    }).join("");
    host.className = "nav";
    host.innerHTML =
      '<div class="nav__inner">' +
        brand("index.html") +
        '<nav class="nav__links" id="navLinks">' + links + '</nav>' +
        '<div class="nav__tools">' +
          '<div class="lang-toggle" role="group" aria-label="Language">' +
            '<button data-lang-btn="ru" aria-label="Русский">RU</button><button data-lang-btn="en" aria-label="English">EN</button>' +
          '</div>' +
          '<button class="icon-btn" id="themeBtn" title="Theme" aria-label="Theme">◐</button>' +
          '<button class="nav__burger" id="burger" aria-label="Menu"><span></span></button>' +
        '</div>' +
      '</div>';

    // wire language buttons
    var lb = host.querySelectorAll("[data-lang-btn]");
    lb.forEach(function (b) {
      b.addEventListener("click", function () { i18n.setLang(b.getAttribute("data-lang-btn")); });
    });
    syncLangBtns();

    // theme
    document.getElementById("themeBtn").addEventListener("click", toggleTheme);

    // mobile menu
    var burger = document.getElementById("burger"), menu = document.getElementById("navLinks");
    burger.addEventListener("click", function () { menu.classList.toggle("open"); });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { menu.classList.remove("open"); });
    });
  }

  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.className = "footer";
    var col2 = NAV.slice(0, 4).map(function (n) { return '<a href="' + n.href + '" data-i18n="' + n.key + '"></a>'; }).join("");
    var col3 = NAV.slice(4).map(function (n) { return '<a href="' + n.href + '" data-i18n="' + n.key + '"></a>'; }).join("");
    host.innerHTML =
      '<div class="wrap footer__grid">' +
        '<div>' + brand("index.html") +
          '<p class="muted" style="margin-top:12px;max-width:34ch" data-i18n="tagline"></p></div>' +
        '<div><h4 data-lang="ru">Разделы</h4><h4 data-lang="en">Sections</h4>' + col2 + '</div>' +
        '<div><h4 data-lang="ru">Ещё</h4><h4 data-lang="en">More</h4>' + col3 + '</div>' +
      '</div>' +
      '<div class="wrap footer__bottom">' +
        '<span>© 2026 Ninja Jem</span>' +
        '<span data-lang="ru">Сделано для тех, кто хочет реально играть 🎸</span>' +
        '<span data-lang="en">Built for people who actually want to play 🎸</span>' +
      '</div>';
  }

  function syncLangBtns() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang-btn") === i18n.lang);
    });
  }

  /* ---------- theme ---------- */
  function applyTheme(t) { document.documentElement.setAttribute("data-theme", t); }
  function toggleTheme() {
    var t = store.getTheme() === "light" ? "dark" : "light";
    store.setTheme(t); applyTheme(t);
  }

  /* ---------- genre ---------- */
  var genreCbs = [];
  var genreContainers = [];
  function setGenre(g) {
    store.setGenre(g);
    renderAllGenreChips();
    genreCbs.forEach(function (cb) { try { cb(g); } catch (e) {} });
    toast(i18n.t("toast.genreSet") + i18n.pick(GP.genres.name(g)));
  }
  function renderGenreChips(container) {
    if (!container) return;
    if (genreContainers.indexOf(container) === -1) genreContainers.push(container);
    var cur = store.getGenre();
    container.innerHTML = "";
    GP.genres.list.forEach(function (g) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip chip--genre" + (g.id === cur ? " is-active" : "");
      b.innerHTML = g.emoji + " " + i18n.pick(g.name);
      b.addEventListener("click", function () { setGenre(g.id); });
      container.appendChild(b);
    });
  }
  function renderAllGenreChips() {
    genreContainers = genreContainers.filter(function (c) { return document.body.contains(c); });
    genreContainers.forEach(renderGenreChips);
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("ff-toast");
    if (!el) { el = document.createElement("div"); el.id = "ff-toast"; el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg;
    requestAnimationFrame(function () { el.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2300);
  }

  /* ---------- skip link (a11y) ---------- */
  function buildSkipLink() {
    if (document.querySelector(".skip-link")) return;
    // first content section becomes the skip target (keep its own id if it has one)
    var first = document.querySelector("section, main");
    var target = "main";
    if (first) {
      if (first.id) target = first.id;
      else if (!document.getElementById("main")) first.id = "main";
    }
    var a = document.createElement("a");
    a.className = "skip-link";
    a.href = "#" + target;
    a.setAttribute("data-i18n", "common.skip");
    a.textContent = i18n.t("common.skip");
    document.body.insertBefore(a, document.body.firstChild);
  }

  /* ---------- init ---------- */
  applyTheme(store.getTheme());
  buildSkipLink();
  buildNav();
  buildFooter();
  i18n.apply(document);

  i18n.onChange(function () {
    syncLangBtns();
    renderAllGenreChips();
  });

  /* Re-scroll to a deep-linked anchor after late JS-rendered content reflows the
     page (fretboard SVGs, technique cards, etc. change height after load). */
  function scrollToHash() {
    if (!location.hash || location.hash.length < 2) return;
    var el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView();
  }
  setTimeout(scrollToHash, 160);
  window.addEventListener("load", function () { setTimeout(scrollToHash, 80); });

  GP.app = {
    toast: toast,
    setGenre: setGenre,
    getGenre: function () { return store.getGenre(); },
    onGenre: function (cb) { genreCbs.push(cb); },
    renderGenreChips: renderGenreChips,
    NAV: NAV
  };
})();
