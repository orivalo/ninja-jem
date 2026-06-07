/* tuner.js — GP.tuner. Plays the reference pitch of each open string (standard
   tuning E2 A2 D3 G3 B3 E4). Web Audio, gentle pluck-like envelope. */
(function () {
  window.GP = window.GP || {};

  var ctx = null;
  // index 0..5 = low E .. high e
  var FREQ = [82.41, 110.00, 146.83, 196.00, 246.94, 329.63];
  var NAMES = ["E", "A", "D", "G", "B", "e"];

  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function play(stringIndex, seconds) {
    var c = ac();
    if (c.state === "suspended") c.resume();
    var dur = seconds || 2.2;
    var t = c.currentTime;
    var freq = FREQ[stringIndex];
    if (!freq) return;

    var master = c.createGain();
    master.gain.setValueAtTime(0.0001, t);
    master.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
    master.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    master.connect(c.destination);

    // fundamental + a couple of harmonics for a string-like timbre
    [[1, 1], [2, 0.4], [3, 0.18]].forEach(function (h) {
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = "sine";
      osc.frequency.value = freq * h[0];
      g.gain.value = h[1];
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + dur);
    });
  }

  GP.tuner = { play: play, FREQ: FREQ, NAMES: NAMES };
})();
