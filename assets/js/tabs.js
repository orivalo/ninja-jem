/* tabs.js — GP.tabs. Renders ASCII guitar tab text into a styled block.
   Recognises 6-line tabs; colours the string label. Legend for technique
   symbols: h hammer-on · p pull-off · / slide up · \ slide down · b bend ·
   ~ vibrato · x mute · PM palm-mute. */
(function () {
  window.GP = window.GP || {};

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function render(text) {
    if (!text || !text.trim()) return "";
    var lines = String(text).replace(/\r/g, "").split("\n");
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line === "") { out.push('<span class="tab__string"> </span>'); continue; }
      // colour a leading string label like "e|" "B|" "G|" "D|" "A|" "E|"
      var m = line.match(/^\s*([eEBGDA])(\s*\|)(.*)$/);
      if (m) {
        out.push('<span class="tab__string"><span class="tab__lbl">' + esc(m[1]) + '</span>' + esc(m[2] + m[3]) + '</span>');
      } else {
        out.push('<span class="tab__string">' + esc(line) + '</span>');
      }
    }
    return out.join("");
  }

  /* render into an element (clears it first) */
  function into(el, text) {
    if (!el) return;
    el.innerHTML = render(text);
  }

  GP.tabs = { render: render, into: into };
})();
