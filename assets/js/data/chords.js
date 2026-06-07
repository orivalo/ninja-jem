/* chords.js — chord shape library. GP.chords.
   frets[]: index 0..5 = strings low-E,A,D,G,B,high-e.  -1 = mute(x), 0 = open.
   fingers[]: 1..4 fretting finger (0 = none). barre: {fret, from, to} absolute. */
(function () {
  window.GP = window.GP || {};

  var data = {
    /* open major */
    C:  { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
    A:  { frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
    G:  { frets: [3, 2, 0, 0, 0, 3],  fingers: [2, 1, 0, 0, 0, 3] },
    E:  { frets: [0, 2, 2, 1, 0, 0],  fingers: [0, 2, 3, 1, 0, 0] },
    D:  { frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },

    /* open minor */
    Am: { frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
    Em: { frets: [0, 2, 2, 0, 0, 0],  fingers: [0, 2, 3, 0, 0, 0] },
    Dm: { frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },

    /* dominant / minor sevenths */
    E7:  { frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0] },
    A7:  { frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0] },
    D7:  { frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3] },
    G7:  { frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1] },
    C7:  { frets: [-1, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0] },
    B7:  { frets: [-1, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4] },
    Em7: { frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0] },
    Am7: { frets: [-1, 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0] },
    Cmaj7: { frets: [-1, 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0] },

    /* color: sus / add */
    Cadd9: { frets: [-1, 3, 2, 0, 3, 0], fingers: [0, 2, 1, 0, 3, 0] },
    Dsus2: { frets: [-1, -1, 0, 2, 3, 0], fingers: [0, 0, 0, 1, 2, 0] },
    Dsus4: { frets: [-1, -1, 0, 2, 3, 3], fingers: [0, 0, 0, 1, 2, 3] },
    Asus2: { frets: [-1, 0, 2, 2, 0, 0], fingers: [0, 0, 1, 2, 0, 0] },
    Asus4: { frets: [-1, 0, 2, 2, 3, 0], fingers: [0, 0, 1, 2, 3, 0] },

    /* barre */
    F:  { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 1, from: 0, to: 5 } },
    Fm: { frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 1, from: 0, to: 5 } },
    Bm: { frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 2, from: 1, to: 5 } },
    B:  { frets: [-1, 2, 4, 4, 4, 2], fingers: [0, 1, 2, 3, 4, 1], barre: { fret: 2, from: 1, to: 5 } },
    Cm: { frets: [-1, 3, 5, 5, 4, 3], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 3, from: 1, to: 5 } },

    /* power chords (movable) */
    E5: { frets: [0, 2, 2, -1, -1, -1], fingers: [0, 1, 1, 0, 0, 0] },
    A5: { frets: [-1, 0, 2, 2, -1, -1], fingers: [0, 0, 1, 1, 0, 0] },
    D5: { frets: [-1, -1, 0, 2, 3, -1], fingers: [0, 0, 0, 1, 3, 0] },
    G5: { frets: [3, 5, 5, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0] }
  };

  var groups = [
    { id: "open",   name: { ru: "Открытые мажорные", en: "Open major" },   items: ["C", "A", "G", "E", "D"] },
    { id: "minor",  name: { ru: "Открытые минорные", en: "Open minor" },   items: ["Am", "Em", "Dm"] },
    { id: "seventh",name: { ru: "Септаккорды", en: "Sevenths" },           items: ["E7", "A7", "D7", "G7", "C7", "B7", "Em7", "Am7", "Cmaj7"] },
    { id: "color",  name: { ru: "Sus / add (краски)", en: "Sus / add (color)" }, items: ["Cadd9", "Dsus2", "Dsus4", "Asus2", "Asus4"] },
    { id: "barre",  name: { ru: "Баррэ", en: "Barre" },                    items: ["F", "Fm", "Bm", "B", "Cm"] },
    { id: "power",  name: { ru: "Пауэр-аккорды", en: "Power chords" },      items: ["E5", "A5", "D5", "G5"] }
  ];

  GP.chords = { data: data, groups: groups };
})();
