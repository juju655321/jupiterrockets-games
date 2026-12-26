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

  /* Crisp card-paper noise burst (riffle / bridge / gather). */
  function paper(delay, dur, freq, vol, type) {
    var c = ensureContext();
    if (!c) return;
    var now = c.currentTime + (delay || 0);
    var d = dur || 0.04;
    var length = Math.max(1, Math.floor(c.sampleRate * d));
    var buffer = c.createBuffer(1, length, c.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      var env = Math.pow(1 - i / length, 1.6);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    var src = c.createBufferSource();
    src.buffer = buffer;
    var filter = c.createBiquadFilter();
    filter.type = type || 'bandpass';
    filter.frequency.value = freq || 2200;
    filter.Q.value = 0.9;
    var gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol || 0.05, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + d);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + d + 0.01);
  }

  /* Cards sliding together onto the stock (reshuffle gather). */
  function playGather() {
    for (var i = 0; i < 7; i++) paper(i * 0.045, 0.07, 1400 + i * 120, 0.035, 'bandpass');
    paper(0.34, 0.09, 700, 0.05, 'lowpass');
  }

  /* Two-half riffle: split swish, alternating card cascade, bridge snap, square-up tap. */
  function playRiffle() {
    paper(0.0, 0.09, 1200, 0.04, 'bandpass');
    paper(0.03, 0.09, 1500, 0.035, 'bandpass');
    var t = 0.15;
    for (var i = 0; i < 14; i++) {
      paper(t, 0.028, 2100 + (i % 2) * 500 + Math.random() * 300, 0.05, 'bandpass');
      t += 0.0125 + (i > 9 ? 0.004 : 0);
    }
    // Bridge release: springy flutter + low thump
    for (var j = 0; j < 4; j++) paper(0.36 + j * 0.014, 0.035, 1700 - j * 150, 0.045, 'bandpass');
    tone(120, 0.09, 'triangle', 0.05, 0.37, 70);
    // Square-up tap
    paper(0.47, 0.05, 900, 0.05, 'lowpass');
    tone(190, 0.05, 'triangle', 0.035, 0.47, 120);
  }

  /* Soft flip tick when a card turns face-up. */
  function playFlip() {
    paper(0, 0.035, 2600, 0.03, 'highpass');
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
    { id: 'island-breeze-80s', name: 'Island Breeze 80s', src: 'assets/audio/track-island-breeze-80s.mp3' },
    { id: 'yacht-club-sunset', name: 'Yacht Club Sunset', src: 'assets/audio/track-yacht-club-sunset.mp3' },
    { id: 'lanai-morning', name: 'Lanai Morning', src: 'assets/audio/track-lanai-morning.mp3' },
    { id: 'horizon-80s-pop', name: 'Horizon 80s Pop', src: 'assets/audio/track-horizon-80s-pop.mp3' },
    { id: 'local-forecast', name: 'Local Forecast', src: 'assets/audio/track-local-forecast.mp3' },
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
        musicEl.volume = musicOutputVolume();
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
    return { index: trackIndex, id: TRACKS[trackIndex].id, name: TRACKS[trackIndex].name, count: TRACKS.length };
  }

  function cycleMusicTrack() {
    return setMusicTrack(trackIndex + 1, true);
  }

  function tryPlayMusic() {
    var el = getMusicEl();
    if (!el || !musicEnabled) return;
    try {
      el.loop = false;
      el.volume = musicOutputVolume();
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
    if (el) el.volume = musicOutputVolume();
  }

  function initMusic() {
    getMusicEl();
    bindMusicGesture();
  }

  function isMusicPlaying() {
    var el = getMusicEl();
    return !!(el && !el.paused);
  }


  /* ===================== NARRATION (ElevenLabs, Bill Oxley) =====================
     One <audio> element, one clip at a time. High-priority lines (welcome, wonder
     intros, victory, grand-victory) cut off low-priority callouts; low-priority
     callouts (streak, compass, reshuffle) skip if anything is speaking and respect
     a cooldown. Wonder fun facts (priority 'fact') never interrupt anything and are
     cut off cleanly by any high-priority line (welcome, Wonder intros, victory,
     grand-victory). Background music ducks to ~30% while a line plays. */
  var NARRATION_BASE = 'assets/audio/narration/';
  var NARRATION_CLIPS = {
    'welcome': { priority: 'high' },
    'wonder-great-wall': { priority: 'high' },
    'wonder-petra': { priority: 'high' },
    'wonder-colosseum': { priority: 'high' },
    'wonder-chichen-itza': { priority: 'high' },
    'wonder-machu-picchu': { priority: 'high' },
    'wonder-taj-mahal': { priority: 'high' },
    'wonder-christ-redeemer': { priority: 'high' },
    'victory': { priority: 'high' },
    'grand-victory': { priority: 'high' },
    'fact-great-wall-1': { priority: 'fact' },
    'fact-great-wall-2': { priority: 'fact' },
    'fact-great-wall-3': { priority: 'fact' },
    'fact-petra-1': { priority: 'fact' },
    'fact-petra-2': { priority: 'fact' },
    'fact-petra-3': { priority: 'fact' },
    'fact-colosseum-1': { priority: 'fact' },
    'fact-colosseum-2': { priority: 'fact' },
    'fact-colosseum-3': { priority: 'fact' },
    'fact-chichen-itza-1': { priority: 'fact' },
    'fact-chichen-itza-2': { priority: 'fact' },
    'fact-chichen-itza-3': { priority: 'fact' },
    'fact-machu-picchu-1': { priority: 'fact' },
    'fact-machu-picchu-2': { priority: 'fact' },
    'fact-machu-picchu-3': { priority: 'fact' },
    'fact-taj-mahal-1': { priority: 'fact' },
    'fact-taj-mahal-2': { priority: 'fact' },
    'fact-taj-mahal-3': { priority: 'fact' },
    'fact-christ-redeemer-1': { priority: 'fact' },
    'fact-christ-redeemer-2': { priority: 'fact' },
    'fact-christ-redeemer-3': { priority: 'fact' },
    'streak': { priority: 'low' },
    'compass': { priority: 'low' },
    'reshuffle': { priority: 'low' }
  };
  var NARRATION_VOLUME = 1;
  var LOW_PRIORITY_COOLDOWN_MS = 9000;
  var DUCK_FACTOR = 0.3;
  var DUCK_DOWN_MS = 350;
  var DUCK_UP_MS = 700;

  var narrationEnabled = true;
  var narrationEl = null;
  var narrationCurrent = null;   // key currently playing (or starting)
  var narrationToken = 0;        // invalidates stale play() promises / events
  var narrationPlayingToken = 0; // token of the clip loaded in the element
  var narrationQueue = [];       // high-priority lines waiting for the current high line
  var lastLowPriorityAt = -Infinity;
  var narrationUnlocked = false;
  var narrationPendingUnlock = null; // line requested before the first user gesture
  var narrationUnlockBound = false;

  var duckFactor = 1;
  var duckTimer = null;

  function musicOutputVolume() {
    return Math.max(0, Math.min(1, musicVolume * duckFactor));
  }

  function applyMusicOutputVolume() {
    var el = getMusicEl();
    if (!el) return;
    try { el.volume = musicOutputVolume(); } catch (e) {}
  }

  function rampDuck(target, ms) {
    if (duckTimer) { clearInterval(duckTimer); duckTimer = null; }
    var from = duckFactor;
    if (Math.abs(from - target) < 0.001 || typeof setInterval !== 'function') {
      duckFactor = target;
      applyMusicOutputVolume();
      return;
    }
    var start = Date.now();
    duckTimer = setInterval(function () {
      var t = Math.min(1, (Date.now() - start) / ms);
      var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      duckFactor = from + (target - from) * eased;
      applyMusicOutputVolume();
      if (t >= 1) {
        duckFactor = target;
        applyMusicOutputVolume();
        clearInterval(duckTimer);
        duckTimer = null;
      }
    }, 25);
  }

  function duckMusic() { rampDuck(DUCK_FACTOR, DUCK_DOWN_MS); }
  function unduckMusic() { rampDuck(1, DUCK_UP_MS); }

  function getNarrationEl() {
    if (!narrationEl && typeof Audio !== 'undefined') {
      try {
        narrationEl = new Audio();
        narrationEl.preload = 'auto';
        narrationEl.volume = NARRATION_VOLUME;
        narrationEl.addEventListener('ended', function () { onNarrationFinished(narrationPlayingToken); });
        narrationEl.addEventListener('error', function () { onNarrationFinished(narrationPlayingToken); });
      } catch (e) { narrationEl = null; }
    }
    return narrationEl;
  }

  function stopNarrationElement() {
    if (!narrationEl) return;
    try { narrationEl.pause(); } catch (e) {}
  }

  function onNarrationFinished(token) {
    if (token !== narrationToken) return;
    narrationCurrent = null;
    var next = narrationQueue.shift();
    if (next && narrationEnabled) {
      startNarrationClip(next);
    } else {
      narrationQueue = [];
      unduckMusic();
    }
  }

  function startNarrationClip(key) {
    var el = getNarrationEl();
    if (!el) return false;
    narrationToken++;
    var token = narrationToken;
    narrationPlayingToken = token;
    narrationCurrent = key;
    try {
      el.src = NARRATION_BASE + key + '.mp3';
      el.volume = NARRATION_VOLUME;
      try { el.currentTime = 0; } catch (e) {}
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (token !== narrationToken) return;
          narrationUnlocked = true;
          duckMusic();
        }).catch(function (err) {
          if (token !== narrationToken) return;
          var name = err && err.name;
          if (name === 'NotAllowedError') {
            // Autoplay blocked: remember the line and speak it on the next gesture.
            narrationPendingUnlock = key;
            narrationCurrent = null;
            narrationQueue = [];
            unduckMusic();
          } else if (name === 'AbortError') {
            /* interrupted by a newer clip or stop; nothing to do */
          } else {
            onNarrationFinished(token);
          }
        });
      } else {
        duckMusic();
      }
    } catch (e) {
      narrationCurrent = null;
      unduckMusic();
      return false;
    }
    return true;
  }

  function onNarrationGesture() {
    narrationUnlocked = true;
    if (narrationPendingUnlock && narrationEnabled && !narrationCurrent) {
      var key = narrationPendingUnlock;
      narrationPendingUnlock = null;
      startNarrationClip(key);
    } else {
      narrationPendingUnlock = null;
    }
  }

  function bindNarrationGesture() {
    if (narrationUnlockBound || typeof document === 'undefined') return;
    narrationUnlockBound = true;
    ['pointerdown', 'click', 'touchend', 'keydown'].forEach(function (evt) {
      document.addEventListener(evt, onNarrationGesture, { capture: true, passive: true });
    });
  }

  /**
   * Request a narration line.
   * opts.queue: if a high-priority line is speaking, wait and play right after it.
   * opts.ignoreCooldown: bypass the low-priority cooldown.
   * Returns true if the line started or was queued.
   */
  function playNarration(key, opts) {
    opts = opts || {};
    var clip = NARRATION_CLIPS[key];
    if (!clip || !narrationEnabled) return false;
    if (typeof Audio === 'undefined') return false;
    bindNarrationGesture();
    var now = Date.now();
    var isLow = clip.priority === 'low';

    if (narrationCurrent) {
      var curPriority = NARRATION_CLIPS[narrationCurrent].priority;
      if (isLow) return false;                       // never talk over anything
      if (clip.priority === 'fact') {
        // Wonder facts never interrupt anything; optionally wait behind a high line.
        if (opts.queue && curPriority === 'high') {
          if (narrationQueue.indexOf(key) === -1 && narrationQueue.length < 2) narrationQueue.push(key);
          return true;
        }
        return false;
      }
      if (curPriority === 'low' || curPriority === 'fact') {
        // High-priority line cuts off a callout.
        narrationQueue = [];
        stopNarrationElement();
        return startNarrationClip(key);
      }
      // High over high: never overlap.
      if (narrationCurrent === key && narrationQueue.length === 0) return false;
      if (opts.queue) {
        if (narrationQueue.indexOf(key) === -1 && narrationQueue.length < 2) narrationQueue.push(key);
        return true;
      }
      if (key === 'victory' || key === 'grand-victory') {
        narrationQueue = [];
        stopNarrationElement();
        return startNarrationClip(key);
      }
      return false;
    }

    if (isLow && !opts.ignoreCooldown && now - lastLowPriorityAt < LOW_PRIORITY_COOLDOWN_MS) return false;
    if (isLow) lastLowPriorityAt = now;
    narrationPendingUnlock = null;
    return startNarrationClip(key);
  }

  function stopNarration() {
    narrationToken++;
    narrationQueue = [];
    narrationPendingUnlock = null;
    narrationCurrent = null;
    stopNarrationElement();
    unduckMusic();
  }

  function setNarrationEnabled(val) {
    narrationEnabled = !!val;
    if (!narrationEnabled) stopNarration();
  }

  function isNarrationEnabled() { return narrationEnabled; }

  function getNarrationState() {
    return {
      enabled: narrationEnabled,
      current: narrationCurrent,
      queue: narrationQueue.slice(),
      playing: !!(narrationEl && !narrationEl.paused && narrationCurrent),
      src: narrationEl ? (narrationEl.getAttribute('src') || '') : '',
      currentTime: narrationEl ? narrationEl.currentTime : 0,
      duckFactor: duckFactor,
      musicVolume: (function () { var el = getMusicEl(); return el ? el.volume : null; })(),
      baseMusicVolume: musicVolume,
      pendingUnlock: narrationPendingUnlock
    };
  }

  function preloadNarration() {
    if (typeof Audio === 'undefined') return;
    getNarrationEl();
  }

  var api = {
    setEnabled: setEnabled,
    playDeal: playDeal,
    shuffle: shuffle,
    playRiffle: playRiffle,
    playGather: playGather,
    playFlip: playFlip,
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
    cycleMusicTrack: cycleMusicTrack,
    playNarration: playNarration,
    stopNarration: stopNarration,
    setNarrationEnabled: setNarrationEnabled,
    isNarrationEnabled: isNarrationEnabled,
    getNarrationState: getNarrationState,
    preloadNarration: preloadNarration,
    NARRATION_CLIPS: Object.keys(NARRATION_CLIPS)
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Audio = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
