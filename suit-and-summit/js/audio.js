/* Suit & Summit — Synthesized Web Audio SFX (100% Offline, Zero External Files) */
(function (root) {
  'use strict';

  var ctx = null;
  var enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx && typeof window !== 'undefined') {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { ctx = new AC(); } catch (e) { return null; }
      }
    }
    if (ctx && ctx.state === 'suspended') {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function tone(freq, duration, type, volume, delay, endFreq) {
    var c = ensureContext();
    if (!c) return;
    var now = c.currentTime + (delay || 0);
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.08, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function setEnabled(val) {
    enabled = !!val;
  }

  function shuffle() {
    for (var i = 0; i < 10; i++) {
      tone(180 + (i % 4) * 40, 0.05, 'triangle', 0.04, i * 0.07, 120);
    }
  }

  function flick(delay) {
    var c = ensureContext();
    if (!c) return;
    var now = c.currentTime + (delay || 0);
    var length = Math.floor(c.sampleRate * 0.045);
    var buffer = c.createBuffer(1, length, c.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    var src = c.createBufferSource();
    src.buffer = buffer;
    var filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 700;
    filter.Q.value = 0.8;
    var gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + 0.05);
  }

  function playDeal() {
    for (var i = 0; i < 14; i++) flick(i * 0.016);
  }

  function playSnap() {
    tone(320, 0.055, 'triangle', 0.06, 0, 140);
  }

  function playMatch(streak, sameSuit) {
    var scale = [330, 370, 415, 494, 554, 659, 740, 831, 988];
    var idx = Math.min(Math.max((streak || 1) - 1, 0), scale.length - 1);
    var base = scale[idx];
    tone(base, 0.16, 'sine', 0.08, 0);
    tone(base * 1.5, 0.14, 'triangle', 0.04, 0.035);
    if (sameSuit) {
      tone(base * 2, 0.22, 'sine', 0.06, 0.07);
      tone(base * 2.5, 0.2, 'sine', 0.045, 0.12);
    }
  }

  function playInvalid() {
    tone(155, 0.11, 'sawtooth', 0.05, 0, 105);
    tone(125, 0.12, 'triangle', 0.05, 0.07, 92);
  }

  function playStock() {
    tone(280, 0.08, 'triangle', 0.06, 0, 420);
  }

  function playCompass() {
    tone(523, 0.22, 'sine', 0.07, 0);
    tone(659, 0.22, 'sine', 0.06, 0.05);
    tone(784, 0.26, 'sine', 0.06, 0.1);
    tone(1046, 0.3, 'triangle', 0.05, 0.15);
  }

  function playUndo() {
    tone(420, 0.1, 'sine', 0.05, 0, 260);
  }

  function playWin() {
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    for (var i = 0; i < notes.length; i++) {
      tone(notes[i], 0.34, 'triangle', 0.08, i * 0.09);
    }
  }

  function playShop() {
    var notes = [659.25, 783.99, 987.77, 1318.5];
    for (var i = 0; i < notes.length; i++) tone(notes[i], 0.22, 'triangle', 0.07, i * 0.07);
  }

  function playLoss() {
    tone(392, 0.22, 'sine', 0.06, 0, 349);
    tone(330, 0.28, 'sine', 0.06, 0.18, 262);
  }


  /* Background soundtrack (HTML5 <audio>, seamless loop, starts on first user gesture) */
  var musicEl = null;
  var musicEnabled = true;
  var musicVolume = 0.35;
  var musicStarted = false;
  var gestureBound = false;
  var TRACKS = [
    { id: '80s', name: 'World Tour 80s', src: 'assets/audio/suit-and-summit-80s-theme.mp3' },
    { id: 'lounge', name: 'Smooth Lounge', src: 'assets/audio/suit-and-summit-theme.mp3' }
  ];
  var trackIndex = 0;
  var endedBound = false;

  function trackSrcMatches(el, src) {
    var current = el.getAttribute('src') || '';
    return current === src || current.slice(-src.length) === src;
  }

  function bindEnded(el) {
    if (endedBound || !el) return;
    endedBound = true;
    el.addEventListener('ended', function () {
      trackIndex = (trackIndex + 1) % TRACKS.length;
      el.src = TRACKS[trackIndex].src;
      el.loop = false;
      if (musicEnabled) tryPlayMusic();
      if (typeof document !== 'undefined') {
        document.dispatchEvent(new CustomEvent('suit-summit-track', { detail: { index: trackIndex, name: TRACKS[trackIndex].name } }));
      }
    });
  }

  function getMusicEl() {
    if (!musicEl && typeof document !== 'undefined') {
      musicEl = document.getElementById('bg-music');
      if (musicEl) {
        musicEl.loop = false;
        musicEl.volume = musicVolume;
        if (!trackSrcMatches(musicEl, TRACKS[trackIndex].src)) musicEl.src = TRACKS[trackIndex].src;
        bindEnded(musicEl);
      }
    }
    return musicEl;
  }

  function setMusicTrack(index, playNow) {
    var next = Number(index);
    if (!isFinite(next)) next = 0;
    next = ((Math.round(next) % TRACKS.length) + TRACKS.length) % TRACKS.length;
    var el = getMusicEl();
    var changed = next !== trackIndex || (el && !trackSrcMatches(el, TRACKS[next].src));
    trackIndex = next;
    if (el && changed) {
      el.loop = false;
      el.src = TRACKS[trackIndex].src;
    }
    if (playNow && musicEnabled) tryPlayMusic();
    return trackIndex;
  }

  function getMusicTrack() {
    return { index: trackIndex, id: TRACKS[trackIndex].id, name: TRACKS[trackIndex].name };
  }

  function cycleMusicTrack() {
    return setMusicTrack(trackIndex + 1, true);
  }

  function tryPlayMusic() {
    var el = getMusicEl();
    if (!el || !musicEnabled) return;
    try {
      el.loop = false;
      el.volume = musicVolume;
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(function () { musicStarted = true; }).catch(function () { /* autoplay blocked; wait for gesture */ });
      } else {
        musicStarted = true;
      }
    } catch (e) { /* ignore */ }
  }

  function onFirstGesture() {
    if (!musicEnabled) return;
    tryPlayMusic();
  }

  function bindMusicGesture() {
    if (gestureBound || typeof document === 'undefined') return;
    gestureBound = true;
    ['pointerdown', 'click', 'touchstart', 'keydown'].forEach(function (evt) {
      document.addEventListener(evt, onFirstGesture, { capture: true, passive: true });
    });
  }

  function setMusicEnabled(val) {
    musicEnabled = !!val;
    var el = getMusicEl();
    if (!el) return;
    if (musicEnabled) {
      tryPlayMusic();
    } else {
      try { el.pause(); } catch (e) {}
    }
  }

  function setMusicVolume(v) {
    var n = Number(v);
    if (!isFinite(n)) n = 0.35;
    musicVolume = Math.max(0, Math.min(1, n));
    var el = getMusicEl();
    if (el) el.volume = musicVolume;
  }

  function initMusic() {
    getMusicEl();
    bindMusicGesture();
  }

  function isMusicPlaying() {
    var el = getMusicEl();
    return !!(el && !el.paused);
  }

  var api = {
    setEnabled: setEnabled,
    playDeal: playDeal,
    shuffle: shuffle,
    playSnap: playSnap,
    playMatch: playMatch,
    playInvalid: playInvalid,
    playStock: playStock,
    playCompass: playCompass,
    playUndo: playUndo,
    playWin: playWin,
    playShop: playShop,
    playLoss: playLoss,
    initMusic: initMusic,
    setMusicEnabled: setMusicEnabled,
    setMusicVolume: setMusicVolume,
    isMusicPlaying: isMusicPlaying,
    tryPlayMusic: tryPlayMusic,
    setMusicTrack: setMusicTrack,
    getMusicTrack: getMusicTrack,
    cycleMusicTrack: cycleMusicTrack
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Audio = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
