# 🥷🎸 Ninja Jem

**Play and learn for joy — and keep your discipline.**
*Играй и учись в удовольствие — и держи дисциплину.*

Ninja Jem is an educational website for learning guitar "from your first note to soloing."
A structured, level-by-level path (80% practice / 20% theory) with hints and
video demonstrations for beginners, interactive chord and fretboard diagrams,
a tuner, a metronome and progress tracking. Bilingual interface **RU / EN**.

> Built by a student as an **academic university project** — and for myself.
> Hosted as a static site (e.g. GitHub Pages).

---

## ✨ Features

- **Start (`path.html`)** — a 7-level path (0 → 6): theory, practice tasks,
  a genre song/riff, and a self-check. **Jump to any level** if you already play.
  Tricky steps come with a **hint**, a **📺 video demo** and a **📖 link to the relevant section** of the site.
- **Cheat Sheet (`cheatsheet.html`)** — 31 chords (SVG diagrams), 5 pentatonic positions,
  a scale explorer, chord progressions, a "how to combine chords with lead" table, strumming/picking, tuning and capo.
- **Literacy (`basics.html`)** — posture and how to hold the neck, tuning with **reference tones (Web Audio)**,
  reading tabs and notation, an **interactive fretboard map**, techniques, and a **metronome**.
- **Notes (`notes.html`)** — personal notes and saved tabs (localStorage), with backup export/import.
- **Progress (`progress.html`)** — streak, experience points, rank, achievements, and a practice calendar.
- **About (`about.html`)** — method, sources, FAQ, disclaimer.

## 🎵 Genres
Rock · Anime / J-rock · Pop / acoustic · Blues / metal / fingerstyle.
Choosing a genre changes the songs and riffs in the tasks (saved in the browser).

## 🛠 Tech
Plain **HTML + CSS + JavaScript**, no build step and no dependencies. All interactivity is vanilla JS
(SVG diagram rendering, a tab parser, a Web Audio metronome and tuner). Progress is stored in `localStorage`.
Fonts: Google Fonts (Oswald + Manrope) with a system fallback.

## 🚀 Run locally
Open `index.html` with a double-click — the site works offline, no server needed.

For correct font loading you can start a local server:

```bash
python -m http.server 8099
# then open http://localhost:8099
```

## 🌐 Deploy to GitHub Pages
1. Create a repository and upload the contents of this folder (files at the repo **root**).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch** → branch `main`, folder `/ (root)`.
3. The site will be available at `https://<username>.github.io/<repo>/`.

All links inside the site are relative, so it also works from a repository subpath.
The `.nojekyll` file disables Jekyll processing, and `404.html` is a custom error page.

## 📁 Structure

```
index.html  path.html  cheatsheet.html  basics.html  notes.html  progress.html  about.html
404.html  robots.txt  .nojekyll
assets/
  css/styles.css
  js/  i18n.js app.js storage.js diagrams.js tabs.js metronome.js tuner.js
       data/ curriculum.js chords.js scales.js genres.js
  img/ favicon.svg
```

## 📚 Method and sources
The architecture draws on the Fender Play model (path → level, genre choice, non-linearity,
self-assessment) and the topic order from the Guitar Chalk / TrueFire methods; the gamification
(streaks/XP) is based on research into retention in learning apps.
- Fender Play — https://www.fender.com/play
- Guitar Chalk — https://www.guitarchalk.com/teach-guitar-in-order/
- TrueFire — https://learn.truefire.com/guitar-learning-roadmap
- Guitar Orb — https://www.guitarorb.com/learning-guitar-roadmap/

## ⚖️ Copyright
The site **does not host** full tabs of copyrighted songs. The practice riffs are
original and simplified; for specific songs it provides **links** to video lessons (YouTube)
and third-party tab resources (Songsterr, Ultimate Guitar). All titles and artists
belong to their respective owners.

## ✅ Quality (checklists)
Built with an eye on the [Front-End Checklist](https://frontendchecklist.io/) and the
[Toptal Web Dev Checklist](https://www.toptal.com/developers/webdevchecklist):
semantic HTML, `lang`, meta tags and Open Graph, a favicon, a custom 404,
accessibility (skip-link, `aria-current`, focus styles, contrast), responsive layout,
relative links, and fonts with `display=swap`.

---

© 2026 Ninja Jem · educational project.
