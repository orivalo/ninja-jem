/* metronome.js — GP.metronome. Web Audio, look-ahead scheduler. */
(function () {
  window.GP = window.GP || {};

  var ctx = null;
  var state = {
    bpm: 80,
    beats: 4,
    running: false,
    nextNoteTime: 0,
    current: 0,
    timer: null,
    onTick: null
  };
  var LOOKAHEAD = 25;       // ms
  var SCHEDULE_AHEAD = 0.12; // s

  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function click(time, accent) {
    var c = ac();
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.frequency.value = accent ? 1500 : 900;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(accent ? 0.6 : 0.35, time + 0.001);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    osc.connect(gain).connect(c.destination);
    osc.start(time);
    osc.stop(time + 0.06);
  }

  function scheduler() {
    var c = ac();
    while (state.nextNoteTime < c.currentTime + SCHEDULE_AHEAD) {
      var accent = state.current === 0;
      click(state.nextNoteTime, accent);
      if (state.onTick) {
        (function (beat, when) {
          var delay = Math.max(0, (when - c.currentTime) * 1000);
          setTimeout(function () { if (state.running && state.onTick) state.onTick(beat); }, delay);
        })(state.current, state.nextNoteTime);
      }
      state.nextNoteTime += 60 / state.bpm;
      state.current = (state.current + 1) % state.beats;
    }
  }

  var metro = {
    get bpm() { return state.bpm; },
    get beats() { return state.beats; },
    get running() { return state.running; },
    setBpm: function (n) { state.bpm = Math.min(240, Math.max(30, n | 0)); },
    setBeats: function (n) { state.beats = Math.min(12, Math.max(1, n | 0)); },
    onTick: function (cb) { state.onTick = cb; },
    start: function () {
      if (state.running) return;
      var c = ac();
      if (c.state === "suspended") c.resume();
      state.running = true;
      state.current = 0;
      state.nextNoteTime = c.currentTime + 0.06;
      state.timer = setInterval(scheduler, LOOKAHEAD);
    },
    stop: function () {
      state.running = false;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
    },
    toggle: function () { this.running ? this.stop() : this.start(); }
  };

  GP.metronome = metro;
})();
