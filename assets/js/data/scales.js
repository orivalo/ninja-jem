/* scales.js — GP.scales. Generates scale/fretboard dots from intervals so the
   notes are always correct. strings index 0..5 = low-E,A,D,G,B,high-e. */
(function () {
  window.GP = window.GP || {};

  var NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  // pitch class of each open string (low E .. high e)
  var OPEN = [4, 9, 2, 7, 11, 4];

  var SCALES = {
    minPent: { name: { ru: "Минорная пентатоника", en: "Minor pentatonic" }, intervals: [0, 3, 5, 7, 10] },
    majPent: { name: { ru: "Мажорная пентатоника", en: "Major pentatonic" }, intervals: [0, 2, 4, 7, 9] },
    natMin:  { name: { ru: "Натуральный минор (эолийский)", en: "Natural minor (Aeolian)" }, intervals: [0, 2, 3, 5, 7, 8, 10] },
    major:   { name: { ru: "Мажорная гамма (ионийский)", en: "Major scale (Ionian)" }, intervals: [0, 2, 4, 5, 7, 9, 11] },
    blues:   { name: { ru: "Блюзовая гамма", en: "Blues scale" }, intervals: [0, 3, 5, 6, 7, 10] }
  };

  function pcOf(name) {
    var i = NOTES.indexOf(name);
    return i < 0 ? 0 : i;
  }
  function noteAt(str, fret) { return NOTES[(OPEN[str] + fret) % 12]; }

  /* dots for a scale within a fret window [lo..hi] (inclusive) */
  function gen(rootName, scaleId, lo, hi) {
    var sc = SCALES[scaleId];
    if (!sc) return { dots: [], lo: lo, hi: hi };
    var root = pcOf(rootName);
    var set = {};
    sc.intervals.forEach(function (iv) { set[(root + iv) % 12] = iv; });
    var dots = [];
    for (var s = 0; s < 6; s++) {
      for (var f = lo; f <= hi; f++) {
        var pc = (OPEN[s] + f) % 12;
        if (set[pc] !== undefined) {
          dots.push({ str: s, fret: f, root: pc === root, name: NOTES[pc] });
        }
      }
    }
    return { dots: dots, lo: lo, hi: hi };
  }

  /* the 5 connected positions of the A minor pentatonic (classic "boxes") */
  var pentBoxes = [
    { label: { ru: "Позиция 1", en: "Position 1" }, lo: 5, hi: 8 },
    { label: { ru: "Позиция 2", en: "Position 2" }, lo: 7, hi: 10 },
    { label: { ru: "Позиция 3", en: "Position 3" }, lo: 9, hi: 12 },
    { label: { ru: "Позиция 4", en: "Position 4" }, lo: 12, hi: 15 },
    { label: { ru: "Позиция 5", en: "Position 5" }, lo: 14, hi: 17 }
  ];

  /* every note position on the neck (for the interactive fretboard map) */
  function fretboardNotes(lo, hi) {
    var out = [];
    for (var s = 0; s < 6; s++)
      for (var f = lo; f <= hi; f++)
        out.push({ str: s, fret: f, name: noteAt(s, f), natural: noteAt(s, f).length === 1 });
    return out;
  }

  GP.scales = {
    NOTES: NOTES,
    OPEN: OPEN,
    list: SCALES,
    noteAt: noteAt,
    gen: gen,
    pentBoxes: pentBoxes,
    fretboardNotes: fretboardNotes,
    /* key -> recommended pentatonic for soloing over that key */
    keyToScale: [
      { key: { ru: "До мажор (C) / Ля минор", en: "C major / A minor" }, scale: "A minor pentatonic", roots: "A C D E G" },
      { key: { ru: "Соль мажор (G) / Ми минор", en: "G major / E minor" }, scale: "E minor pentatonic", roots: "E G A B D" },
      { key: { ru: "Ре мажор (D) / Си минор", en: "D major / B minor" }, scale: "B minor pentatonic", roots: "B D E F# A" },
      { key: { ru: "Ля мажор (A) / Фа♯ минор", en: "A major / F# minor" }, scale: "F# minor pentatonic", roots: "F# A B C# E" },
      { key: { ru: "Ми мажор (E) / До♯ минор", en: "E major / C# minor" }, scale: "C# minor pentatonic", roots: "C# E F# G# B" }
    ]
  };
})();
