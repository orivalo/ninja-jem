/* diagrams.js — GP.diagrams. Produces SVG markup strings (file:// safe, no deps).
   Uses CSS custom properties for colours so it follows the theme. */
(function () {
  window.GP = window.GP || {};

  var STR_NAMES = ["E", "A", "D", "G", "B", "e"]; // low -> high

  /* ---------- Chord diagram (vertical) ---------- */
  function chordSVG(name) {
    var c = GP.chords && GP.chords.data[name];
    if (!c) return "";
    var frets = c.frets, fingers = c.fingers || [0, 0, 0, 0, 0, 0], barre = c.barre;

    var maxF = 0, minF = 99;
    for (var i = 0; i < 6; i++) {
      if (frets[i] > 0) { if (frets[i] > maxF) maxF = frets[i]; if (frets[i] < minF) minF = frets[i]; }
    }
    var startFret = (maxF <= 5 || minF === 99) ? 1 : minF;

    var mL = 16, mT = 24, sg = 18, fg = 22, nF = 5;
    var W = mL + 5 * sg + 12, H = mT + nF * fg + 10;
    var xOf = function (s) { return mL + s * sg; };
    var yFret = function (f) { return mT + f * fg; };

    var p = [];
    p.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + name + '" style="width:100%;max-width:120px;height:auto">');

    // fret lines
    for (var f = 0; f <= nF; f++) {
      var sw = (f === 0 && startFret === 1) ? 3.4 : 1;
      p.push('<line x1="' + xOf(0) + '" y1="' + yFret(f) + '" x2="' + xOf(5) + '" y2="' + yFret(f) +
             '" stroke="var(--ink-mute)" stroke-width="' + sw + '"/>');
    }
    // string lines
    for (var s = 0; s < 6; s++) {
      p.push('<line x1="' + xOf(s) + '" y1="' + yFret(0) + '" x2="' + xOf(s) + '" y2="' + yFret(nF) +
             '" stroke="var(--ink-mute)" stroke-width="1"/>');
    }
    // start fret label
    if (startFret > 1) {
      p.push('<text x="' + (mL - 6) + '" y="' + (yFret(0) + fg * 0.7) + '" font-size="10" fill="var(--ink-mute)" text-anchor="end">' + startFret + 'fr</text>');
    }
    // barre bar
    if (barre) {
      var rel = barre.fret - startFret + 1;
      var by = mT + (rel - 0.5) * fg;
      var bx1 = xOf(barre.from), bx2 = xOf(barre.to);
      p.push('<rect x="' + (bx1 - 8) + '" y="' + (by - 8) + '" width="' + ((bx2 - bx1) + 16) + '" height="16" rx="8" fill="var(--red)"/>');
    }
    // open / mute markers + dots
    for (var st = 0; st < 6; st++) {
      var v = frets[st], cx = xOf(st);
      if (v === -1) {
        var my = mT - 10;
        p.push('<line x1="' + (cx - 4) + '" y1="' + (my - 4) + '" x2="' + (cx + 4) + '" y2="' + (my + 4) + '" stroke="var(--ink-soft)" stroke-width="1.6"/>');
        p.push('<line x1="' + (cx - 4) + '" y1="' + (my + 4) + '" x2="' + (cx + 4) + '" y2="' + (my - 4) + '" stroke="var(--ink-soft)" stroke-width="1.6"/>');
      } else if (v === 0) {
        p.push('<circle cx="' + cx + '" cy="' + (mT - 10) + '" r="4" fill="none" stroke="var(--ink-soft)" stroke-width="1.4"/>');
      } else {
        var isBarreFret = barre && v === barre.fret && st >= barre.from && st <= barre.to;
        if (isBarreFret) continue; // covered by the bar
        var relF = v - startFret + 1, cy = mT + (relF - 0.5) * fg;
        p.push('<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="var(--red)"/>');
        if (fingers[st]) p.push('<text x="' + cx + '" y="' + (cy + 3.4) + '" font-size="9" font-weight="700" fill="#fff" text-anchor="middle">' + fingers[st] + '</text>');
      }
    }
    p.push('</svg>');
    return p.join("");
  }

  /* ---------- Scale / pentatonic box (horizontal fretboard) ---------- */
  function scaleSVG(rootName, scaleId, lo, hi, opts) {
    opts = opts || {};
    var data = GP.scales.gen(rootName, scaleId, lo, hi);
    var count = hi - lo + 1;
    var mL = 28, mT = 14, fw = 34, sg = 22;
    var W = mL + count * fw + 12, H = mT + 5 * sg + 26;
    var xOf = function (fret) { return mL + (fret - lo + 0.5) * fw; };
    var yOf = function (str) { return mT + (5 - str) * sg; }; // high e on top

    var p = [];
    p.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + rootName + ' ' + scaleId + '" style="width:100%;height:auto">');
    // strings
    for (var s = 0; s < 6; s++) {
      p.push('<line x1="' + mL + '" y1="' + yOf(s) + '" x2="' + (mL + count * fw) + '" y2="' + yOf(s) + '" stroke="var(--ink-mute)" stroke-width="1"/>');
      p.push('<text x="' + (mL - 8) + '" y="' + (yOf(s) + 3.6) + '" font-size="10" fill="var(--ink-mute)" text-anchor="end">' + STR_NAMES[s] + '</text>');
    }
    // fret separators + numbers
    for (var f = 0; f <= count; f++) {
      var x = mL + f * fw;
      p.push('<line x1="' + x + '" y1="' + yOf(5) + '" x2="' + x + '" y2="' + yOf(0) + '" stroke="var(--line)" stroke-width="1"/>');
    }
    for (var fn = lo; fn <= hi; fn++) {
      p.push('<text x="' + xOf(fn) + '" y="' + (mT + 5 * sg + 16) + '" font-size="10" fill="var(--ink-mute)" text-anchor="middle">' + fn + '</text>');
    }
    // dots
    for (var i = 0; i < data.dots.length; i++) {
      var d = data.dots[i], cx = xOf(d.fret), cy = yOf(d.str);
      p.push('<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + (d.root ? 'var(--red)' : 'var(--amber)') + '"/>');
      var label = opts.showNames ? d.name : (d.root ? "R" : "");
      if (label) p.push('<text x="' + cx + '" y="' + (cy + 3.2) + '" font-size="8.5" font-weight="700" fill="' + (d.root ? '#fff' : '#211a08') + '" text-anchor="middle">' + label + '</text>');
    }
    p.push('</svg>');
    return p.join("");
  }

  /* ---------- Interactive fretboard note map ---------- */
  function fretMapSVG(lo, hi) {
    var count = hi - lo + 1;
    var mL = 30, mT = 14, fw = 40, sg = 26;
    var W = mL + count * fw + 14, H = mT + 5 * sg + 28;
    var xOf = function (fret) { return mL + (fret - lo + 0.5) * fw; };
    var yOf = function (str) { return mT + (5 - str) * sg; };

    var p = [];
    p.push('<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" class="fretmap">');
    for (var s = 0; s < 6; s++) {
      p.push('<line x1="' + mL + '" y1="' + yOf(s) + '" x2="' + (mL + count * fw) + '" y2="' + yOf(s) + '" stroke="var(--ink-mute)" stroke-width="1"/>');
      p.push('<text x="' + (mL - 9) + '" y="' + (yOf(s) + 4) + '" font-size="11" fill="var(--ink-mute)" text-anchor="end">' + STR_NAMES[s] + '</text>');
    }
    for (var f = 0; f <= count; f++) {
      var x = mL + f * fw;
      var sw = (lo === 0 && f === 0) ? 3 : 1;
      p.push('<line x1="' + x + '" y1="' + yOf(5) + '" x2="' + x + '" y2="' + yOf(0) + '" stroke="var(--line)" stroke-width="' + sw + '"/>');
    }
    // inlay markers
    [3, 5, 7, 9, 12, 15, 17].forEach(function (fr) {
      if (fr >= lo && fr <= hi) {
        var x = xOf(fr), midY = mT + 5 * sg + 14;
        p.push('<text x="' + x + '" y="' + midY + '" font-size="10" fill="var(--ink-mute)" text-anchor="middle">' + fr + '</text>');
      }
    });
    // clickable note positions
    for (var st = 0; st < 6; st++) {
      for (var fr2 = lo; fr2 <= hi; fr2++) {
        if (fr2 === 0) continue;
        var cx = xOf(fr2), cy = yOf(st), nm = GP.scales.noteAt(st, fr2);
        p.push('<g class="fm-pos" data-note="' + nm + '" tabindex="0" role="button" style="cursor:pointer">');
        p.push('<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="transparent" stroke="var(--line)" stroke-width="1"/>');
        p.push('<text class="fm-label" x="' + cx + '" y="' + (cy + 3.4) + '" font-size="9" font-weight="700" fill="var(--ink)" text-anchor="middle" opacity="0">' + nm + '</text>');
        p.push('</g>');
      }
    }
    p.push('</svg>');
    return p.join("");
  }

  GP.diagrams = { chordSVG: chordSVG, scaleSVG: scaleSVG, fretMapSVG: fretMapSVG, STR_NAMES: STR_NAMES };
})();
