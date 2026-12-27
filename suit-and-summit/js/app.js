/* Suit & Summit — Application Controller, Pointer Drag-and-Drop, Training & Gamepad */
(function () {
  'use strict';

  var Wonders = window.SuitSummit.Wonders;
  var Decks = window.SuitSummit.Decks;
  var Rules = window.SuitSummit.Rules;
  var Storage = window.SuitSummit.Storage;
  var AudioFX = window.SuitSummit.Audio;
  var Training = window.SuitSummit.Training;
  var Layouts = window.SuitSummit.Layouts;

  var store = Storage.loadStore();
  var devModeActive = false;
  var devSandboxProfile = null;
  var gameState = null;
  var trainingCtrl = null;
  var activeHint = null;
  var dealAnimPending = false;
  var lastLayoutId = null;
  var renameTargetId = null;
  var gamepadFocusCol = 0;
  var dragState = null;
  var TRAIL_KEYS = ['north', 'east', 'south', 'west'];
  function trailName(k) { return Rules.trailLabel ? Rules.trailLabel(k) : k; }
  function cycleTrail(dir) {
    var i = TRAIL_KEYS.indexOf(gameState.selectedTrail);
    gameState.selectedTrail = TRAIL_KEYS[(i + (dir || 1) + TRAIL_KEYS.length) % TRAIL_KEYS.length];
  }

  function $(id) { return document.getElementById(id); }

  function getRealProfile() {
    return Storage.getActiveProfile(store);
  }

  function getCurrentProfile() {
    return devModeActive && devSandboxProfile ? devSandboxProfile : getRealProfile();
  }

  function persistStore() {
    if (devModeActive) return; // Non-destructive sandbox: never overwrite real save!
    Storage.saveStore(store);
  }

  function applyPreferences() {
    var prefs = getCurrentProfile().prefs || {};
    AudioFX.setEnabled(prefs.soundEnabled !== false);
    document.body.classList.toggle('reduced-motion', !!prefs.reducedMotion);
    document.body.classList.toggle('high-contrast', !!prefs.highContrast);
    $('pref-sound').checked = prefs.soundEnabled !== false;
    $('pref-reduced-motion').checked = !!prefs.reducedMotion;
    $('pref-high-contrast').checked = !!prefs.highContrast;
    var musicOn = prefs.musicEnabled !== false;
    var vol = typeof prefs.musicVolume === 'number' ? prefs.musicVolume : 0.35;
    var track = Number(prefs.musicTrack);
    if (!isFinite(track) || track < 0) track = 0;
    track = Math.floor(track);
    AudioFX.setMusicVolume(vol);
    if (AudioFX.setMusicTrack) AudioFX.setMusicTrack(track, false);
    AudioFX.setMusicEnabled(musicOn);
    if ($('pref-music')) $('pref-music').checked = musicOn;
    if ($('pref-music-volume')) $('pref-music-volume').value = String(Math.round(vol * 100));
    if ($('pref-music-volume-label')) $('pref-music-volume-label').textContent = Math.round(vol * 100) + '%';
    var pill = $('btn-music-toggle');
    if (pill) {
      pill.textContent = musicOn ? '♪ Music On' : '♪ Music Off';
      pill.setAttribute('aria-pressed', musicOn ? 'true' : 'false');
      pill.classList.toggle('music-off', !musicOn);
    }
    var trackBtn = $('btn-music-track');
    if (trackBtn && AudioFX.getMusicTrack) {
      trackBtn.textContent = musicTrackLabel(AudioFX.getMusicTrack());
    }
    syncHudMusic(musicOn, vol);
    var titleMusic = $('btn-title-music');
    if (titleMusic) {
      titleMusic.classList.toggle('music-off', !musicOn);
      titleMusic.setAttribute('aria-pressed', musicOn ? 'true' : 'false');
      titleMusic.title = musicOn ? 'Music: On' : 'Music: Off';
    }
    var narrationOn = prefs.narrationEnabled !== false;
    if (AudioFX.setNarrationEnabled) AudioFX.setNarrationEnabled(narrationOn);
    var narrationPill = $('btn-narration-toggle');
    if (narrationPill) {
      narrationPill.textContent = narrationOn ? '🎙 Narration: On' : '🎙 Narration: Off';
      narrationPill.setAttribute('aria-pressed', narrationOn ? 'true' : 'false');
      narrationPill.classList.toggle('narration-off', !narrationOn);
    }
  }

  /* ===================== NARRATION CUES (ElevenLabs voice lines) ===================== */
  /* Top-bar music mini-player mirrors the saved music prefs (volume, mute, track). */
  var hudLastAudibleVolume = 0.35;
  function syncHudMusic(musicOn, vol) {
    var pct = Math.round(Math.max(0, Math.min(1, vol)) * 100);
    var slider = $('hud-music-volume');
    if (slider) {
      slider.value = String(pct);
      slider.style.setProperty('--vol', pct + '%');
      slider.title = 'Music volume: ' + pct + '%';
      slider.setAttribute('aria-valuetext', pct + '%');
    }
    var muted = !musicOn || pct === 0;
    var muteBtn = $('btn-hud-music-mute');
    if (muteBtn) {
      muteBtn.textContent = muted ? '🔇' : (pct < 50 ? '🔉' : '🔊');
      muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
      muteBtn.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
      muteBtn.title = (muted ? 'Unmute music' : 'Mute music') + ' · Volume ' + pct + '%';
    }
    var pill = $('hud-music');
    if (pill) pill.classList.toggle('muted', muted);
    if (AudioFX.getMusicTrack) {
      var t = AudioFX.getMusicTrack();
      var label = t.name + ' (' + (t.index + 1) + '/' + (t.count || 7) + ')';
      var prev = $('btn-hud-prev-track');
      var next = $('btn-hud-next-track');
      if (prev) prev.title = 'Previous track · Now: ' + label;
      if (next) next.title = 'Next track · Now: ' + label;
      updateNowPlayingTicker(t, !muted);
    }
  }

  /* Narrow phones: score/toast callouts span from beside SCORE (and streak chip) to just before ⏮. */
  function updateHudFeedbackBounds() {
    var bar = document.querySelector('.top-bar.clean-hud');
    var prev = $('btn-hud-prev-track');
    if (!bar || !prev) return;
    var b = bar.getBoundingClientRect();
    if (!b.width) return;
    var leftEdge = $('hud-score') ? $('hud-score').closest('.score-pill').getBoundingClientRect().right : b.left;
    var streak = $('hud-streak-pill');
    if (streak && !streak.classList.contains('hidden')) leftEdge = Math.max(leftEdge, streak.getBoundingClientRect().right);
    bar.style.setProperty('--fb-left', Math.round(leftEdge - b.left + 4) + 'px');
    bar.style.setProperty('--fb-right', Math.round(b.right - prev.getBoundingClientRect().left + 4) + 'px');
  }
  window.addEventListener('resize', updateHudFeedbackBounds);

  /* Spotify-style Now Playing ticker: scrolls only when the title is wider than its masked viewport. */
  var nowPlayingKey = null;
  function updateNowPlayingTicker(t, playing) {
    var vp = $('hud-now-playing');
    var track = $('hud-now-track');
    var text = $('hud-now-text');
    if (!vp || !track || !text || !t) return;
    var label = '♪ ' + t.name;
    var key = t.index + '|' + t.name;
    if (key !== nowPlayingKey) {
      nowPlayingKey = key;
      text.textContent = label;
      var clone = track.querySelector('.hud-now-clone');
      if (clone) clone.textContent = label;
      vp.title = 'Now playing: ' + t.name + ' (' + (t.index + 1) + '/' + (t.count || 7) + ')';
      vp.setAttribute('aria-label', 'Now playing: ' + t.name);
      track.classList.remove('scrolling');
      void track.offsetWidth;
    }
    var fits = text.scrollWidth <= vp.clientWidth + 1;
    vp.classList.toggle('fits', fits);
    track.classList.toggle('scrolling', !fits);
    track.classList.toggle('paused', !playing);
  }
  if (typeof ResizeObserver !== 'undefined' && $('hud-now-playing')) {
    var nowPlayingRO = new ResizeObserver(function () {
      if (!AudioFX.getMusicTrack) return;
      var prefs = getCurrentProfile().prefs;
      var vol = typeof prefs.musicVolume === 'number' ? prefs.musicVolume : 0.35;
      updateNowPlayingTicker(AudioFX.getMusicTrack(), prefs.musicEnabled !== false && vol > 0);
    });
    nowPlayingRO.observe($('hud-now-playing'));
  }
  window.addEventListener('resize', function () {
    if (AudioFX.getMusicTrack) {
      var prefs = getCurrentProfile().prefs;
      var vol = typeof prefs.musicVolume === 'number' ? prefs.musicVolume : 0.35;
      updateNowPlayingTicker(AudioFX.getMusicTrack(), prefs.musicEnabled !== false && vol > 0);
    }
  });

  function hudSkipTrack(dir) {
    var prefs = getCurrentProfile().prefs;
    var cur = AudioFX.getMusicTrack ? AudioFX.getMusicTrack().index : (Number(prefs.musicTrack) || 0);
    var next = AudioFX.setMusicTrack(cur + dir, prefs.musicEnabled !== false);
    prefs.musicTrack = next;
    applyPreferences();
    if (prefs.musicEnabled !== false) AudioFX.tryPlayMusic();
    persistStore();
    var t = AudioFX.getMusicTrack();
    setStatus('♪ ' + t.name + ' (' + (t.index + 1) + '/' + (t.count || 7) + ')');
  }

  function hudSetMusicVolume(pct, persist) {
    var prefs = getCurrentProfile().prefs;
    var v = Math.max(0, Math.min(100, pct)) / 100;
    prefs.musicVolume = v;
    if (v > 0) {
      hudLastAudibleVolume = v;
      if (prefs.musicEnabled === false) prefs.musicEnabled = true;
    }
    AudioFX.setMusicVolume(v);
    applyPreferences();
    if (v > 0 && prefs.musicEnabled !== false) AudioFX.tryPlayMusic();
    if (persist) persistStore();
  }

  function musicTrackLabel(t) {
    if (!t) return 'Track: World Tour 80s (1/7)';
    var count = t.count || 7;
    return 'Track: ' + t.name + ' (' + (t.index + 1) + '/' + count + ')';
  }

  var narrationWelcomed = false;          // welcome plays once per page session
  var lastWonderNarration = { id: null, at: 0 };
  var WONDER_REPEAT_WINDOW_MS = 20000;    // restarting the same Wonder within 20s skips its intro

  function narrate(key, opts) {
    if (!AudioFX.playNarration) return false;
    try { return AudioFX.playNarration(key, opts); } catch (e) { return false; }
  }

  function narrationIsOn() {
    return !AudioFX.isNarrationEnabled || AudioFX.isNarrationEnabled();
  }

  /* Wonder intros already spoken this page session (per Wonder). */
  var wonderIntrosHeard = {};
  var roundFactPlayed = false;            // mid-round fun fact plays at most once per round

  function narrationBusy() {
    if (!AudioFX.getNarrationState) return false;
    try {
      var st = AudioFX.getNarrationState();
      return !!(st.current || (st.queue && st.queue.length) || st.pendingUnlock);
    } catch (e) { return false; }
  }

  /* Pick (and persist per profile) the next non-repeating fun fact for a Wonder and speak it. */
  function narrateWonderFact(wonderId, opts) {
    if (!wonderId || !narrationIsOn() || !Storage.pickNextWonderFact) return false;
    opts = opts || {};
    if (narrationBusy()) {
      var st = AudioFX.getNarrationState();
      var cur = st.current || '';
      var curIsHigh = cur && cur.indexOf('fact-') !== 0 && ['streak', 'compass', 'reshuffle'].indexOf(cur) === -1;
      if (!(opts.queue && curIsHigh)) return false;   // don't consume a fact that can't be spoken
    }
    var prof = getCurrentProfile();
    var idx = Storage.pickNextWonderFact(prof, wonderId);
    persistStore();
    return narrate('fact-' + wonderId + '-' + (idx + 1), opts);
  }

  /* Mid-round: once per round (never in Training), after the 10th board card is cleared,
     speak a fresh fun fact if nothing else is being narrated. If something is speaking,
     try again after the next cleared card. */
  function maybeNarrateMidRoundFact() {
    if (!gameState || gameState.isTraining || gameState.status !== 'playing') return;
    if (roundFactPlayed || (gameState.cardsCleared || 0) < 10) return;
    if (!narrationIsOn()) return;
    if (narrationBusy()) return;
    roundFactPlayed = true;
    narrateWonderFact(gameState.wonderId);
  }

  function narrateRoundStart(wonderId, isTraining) {
    var welcomeQueued = false;
    if (!narrationWelcomed && narrationIsOn()) {
      narrationWelcomed = true;
      welcomeQueued = narrate('welcome');
    }
    if (isTraining || !narrationIsOn()) return;
    var now = Date.now();
    if (lastWonderNarration.id === wonderId && now - lastWonderNarration.at < WONDER_REPEAT_WINDOW_MS) return;
    lastWonderNarration = { id: wonderId, at: now };
    if (wonderIntrosHeard[wonderId]) {
      // Return round at a Wonder whose intro already played this session: fresh fun fact instead.
      narrateWonderFact(wonderId, { queue: welcomeQueued });
      return;
    }
    wonderIntrosHeard[wonderId] = true;
    // If the welcome is speaking, the Wonder intro follows right after it (never on top).
    narrate('wonder-' + wonderId, { queue: welcomeQueued });
  }

  function applyWonderBackdrop(wonderId, showImage) {
    var w = Wonders.getWonderById(wonderId);
    var bgEl = $('wonder-bg-image');
    var vigEl = $('wonder-bg-vignette');
    bgEl.style.backgroundImage = "url('" + w.image + "')";
    bgEl.classList.toggle('visible', !!showImage);
    vigEl.style.background = showImage
      ? 'linear-gradient(180deg, ' + w.tint + ' 0%, ' + w.tintBottom + ' 100%)'
      : 'radial-gradient(ellipse at 50% 25%, rgba(12,32,23,0.45) 0%, rgba(7,20,15,0.82) 100%)';
  }

  var toastTimer = null;

  function hideToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    $('status-banner').classList.add('hidden');
  }

  function setStatus(msg, variant) {
    var banner = $('status-banner');
    var text = $('status-text');
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (!msg) { banner.classList.add('hidden'); return; }
    banner.className = 'status-banner toast' + (variant ? ' ' + variant : '');
    text.textContent = msg;
    var sticky = variant === 'compass-ready';
    if (!sticky) {
      toastTimer = setTimeout(function () {
        banner.classList.add('hidden');
        toastTimer = null;
      }, 2800);
    }
  }

  function showScreen(screenId) {
    $('home-screen').classList.toggle('active', screenId === 'home');
    $('game-screen').classList.toggle('active', screenId === 'game');
    if (screenId === 'home') {
      if (dealSequenceActive) cancelDealSequence();
      applyWonderBackdrop(getCurrentProfile().selectedWonder, false);
      hideTrainingPointer();
      renderHome();
    } else if (gameState) {
      applyWonderBackdrop(gameState.wonderId, true);
    }
  }

  /* ===================== TITLE SCREEN & SAVE FILES ===================== */
  function wonderNumberFor(prof) {
    var list = Wonders.WONDERS || [];
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === prof.selectedWonder) idx = i;
    return idx + 1 || 1;
  }

  function boardLabel(stage) {
    stage = stage || 0;
    if (stage === 0) return 'Classic';
    var lv = Layouts.getSculptedLevel(stage);
    return 'Level ' + stage + ' · ' + (lv ? lv.name : 'Sculpted');
  }

  function formatPoints(n) {
    n = Math.max(0, Math.round(n || 0));
    try { return n.toLocaleString('en-US'); } catch (e) { return String(n); }
  }

  function formatLastPlayed(ts) {
    if (!ts) return '';
    try {
      var d = new Date(ts);
      return 'Last played ' + d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ', ' +
        d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  function saveHasProgress(p) {
    return Storage.hasSaveProgress ? Storage.hasSaveProgress(p) : false;
  }

  function renderTitleMenu() {
    var prof = getCurrentProfile();
    var hasSave = saveHasProgress(prof);
    var label = $('btn-play-label');
    if (label) label.textContent = hasSave ? 'Continue' : 'Play';
    var pill = $('continue-pill');
    if (pill) {
      if (hasSave) {
        pill.textContent = prof.name + ' · Wonder ' + wonderNumberFor(prof) + ' · ' + formatPoints(prof.points) + ' pts';
        pill.classList.remove('hidden');
      } else {
        pill.textContent = '';
        pill.classList.add('hidden');
      }
    }
    var cont = $('btn-play-summit');
    var ng = $('btn-new-game');
    if (cont && ng) {
      cont.classList.toggle('title-btn-gold', hasSave);
      ng.classList.toggle('is-primary-new', !hasSave);
      // Fresh start: New Game leads the menu.
      var wrap = cont.parentNode;
      if (!hasSave && wrap && wrap.previousSibling !== ng) wrap.parentNode.insertBefore(ng, wrap);
      if (hasSave && wrap && wrap.nextSibling !== ng) wrap.parentNode.insertBefore(ng, wrap.nextSibling);
    }
    var music = $('btn-title-music');
    if (music) {
      var on = !(prof.prefs && prof.prefs.musicEnabled === false);
      music.classList.toggle('music-off', !on);
      music.setAttribute('aria-pressed', on ? 'true' : 'false');
      music.title = on ? 'Music: On' : 'Music: Off';
    }
  }

  function renderHome() {
    var activeProf = getCurrentProfile();
    fillLevelSelects();
    $('dev-home-badge').classList.toggle('hidden', !devModeActive);
    $('btn-home-dev').classList.toggle('dev-on', devModeActive);
    $('btn-game-dev').classList.toggle('dev-on', devModeActive);
    renderTitleMenu();
    renderSaveList();
    renderLevelGrid();
    if ($('levels-save-name')) $('levels-save-name').textContent = activeProf.name;
  }

  function renderSaveList() {
    var grid = $('profile-grid');
    if (!grid) return;
    grid.innerHTML = '';

    store.profiles.forEach(function (realP) {
      var isActive = realP.id === store.activeProfileId;
      var displayP = (isActive && devModeActive && devSandboxProfile) ? devSandboxProfile : realP;
      var card = document.createElement('div');
      card.className = 'profile-card save-row' + (isActive ? ' active' : '');
      card.setAttribute('role', 'listitem');
      card.setAttribute('tabindex', '0');
      card.dataset.profileId = realP.id;
      var used = saveHasProgress(realP);
      var last = formatLastPlayed(realP.lastPlayed);
      var wonder = Wonders.getWonderById(displayP.selectedWonder);

      card.innerHTML =
        '<div class="profile-top">' +
          '<span class="profile-emblem">' + displayP.emblem + '</span>' +
          '<button class="profile-rename-btn" type="button" title="Rename save file" aria-label="Rename ' + escapeHtml(displayP.name) + '">✎</button>' +
        '</div>' +
        '<div class="save-info">' +
          '<div class="profile-name">' + escapeHtml(displayP.name) + (isActive ? '<span class="save-active-tag">Active</span>' : '') + '</div>' +
          '<div class="profile-meta">' +
            '<div>' + escapeHtml(boardLabel(displayP.tourStage)) + ' · ' + escapeHtml(wonder ? wonder.name : '') + '</div>' +
            '<div>Pts: <strong>' + formatPoints(displayP.points) + '</strong> · Wins: <strong>' + displayP.wins + '</strong> · Wonders: ' + displayP.unlockedWonders.length + '/7 · 🧭 ' + displayP.compasses + '</div>' +
            '<div class="save-last">' + (last ? escapeHtml(last) : (used ? 'Saved game' : 'Fresh file · not played yet')) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="save-actions">' +
          '<button class="btn btn-primary save-load-btn" type="button" aria-label="Play / Load ' + escapeHtml(displayP.name) + '">Play / Load</button>' +
          '<button class="btn btn-secondary save-delete-btn" type="button" aria-label="Delete ' + escapeHtml(displayP.name) + '">Delete</button>' +
        '</div>';

      card.addEventListener('click', function (e) {
        if (e.target.closest('.profile-rename-btn') || e.target.closest('.save-delete-btn') || e.target.closest('.save-load-btn')) return;
        selectProfile(realP.id);
      });
      card.addEventListener('keydown', function (e) {
        if (e.target !== card) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectProfile(realP.id);
        }
      });

      card.querySelector('.profile-rename-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        openRenameModal(realP.id);
      });
      card.querySelector('.save-load-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        selectProfile(realP.id);
        closeModal('modal-saves');
        startRound({ tourStage: getCurrentProfile().tourStage || 0 });
      });
      card.querySelector('.save-delete-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        openDeleteSaveConfirm(realP.id);
      });

      grid.appendChild(card);
    });
  }

  var pendingDeleteSaveId = null;
  function openDeleteSaveConfirm(profileId) {
    var target = store.profiles.find(function (p) { return p.id === profileId; });
    if (!target) return;
    pendingDeleteSaveId = profileId;
    $('delete-save-copy').textContent = 'Delete the save file "' + target.name + '" (' + formatPoints(target.points) + ' pts)? This cannot be undone. Your other saved games stay safe.';
    openModal('modal-delete-save');
  }

  function confirmDeleteSave() {
    var id = pendingDeleteSaveId;
    pendingDeleteSaveId = null;
    closeModal('modal-delete-save');
    if (!id || !Storage.deleteSave) return;
    var wasActive = store.activeProfileId === id;
    var res = Storage.deleteSave(store, id);
    if (!res || !res.ok) return;
    if (devModeActive && (wasActive || !devSandboxProfile)) {
      devSandboxProfile = Storage.createDevSandboxProfile(getRealProfile());
    }
    persistStore();
    applyPreferences();
    renderHome();
    renderDevPanel();
    openModal('modal-saves');
  }

  function openNewGameModal() {
    closeModal('modal-saves');
    var input = $('new-game-name');
    if (input) input.value = '';
    if (input) input.placeholder = 'Explorer ' + (store.profiles.length + 1);
    openModal('modal-new-game');
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 30);
  }

  function startNewGame(name) {
    if (!Storage.createNewSave) return;
    if (devModeActive) toggleDevMode(); // leave sandbox so the fresh file is a real save
    var prof = Storage.createNewSave(store, name);
    prof.tourStage = 0;
    persistStore();
    closeModal('modal-new-game');
    closeModal('modal-saves');
    applyPreferences();
    renderHome();
    renderDevPanel();
    startRound({ tourStage: 0, wonderId: prof.selectedWonder });
  }

  var selectedLevelStage = 0;
  function renderLevelGrid() {
    var grid = $('level-grid');
    if (!grid) return;
    var prof = getCurrentProfile();
    var current = prof.tourStage || 0;
    grid.innerHTML = '';
    var items = [{ level: 0, name: 'Classic Columns', wonder: prof.selectedWonder }];
    Layouts.getSculptedLevels().forEach(function (lv) { items.push(lv); });
    items.forEach(function (lv) {
      var w = Wonders.getWonderById(lv.wonder);
      var unlocked = !lv.wonder || lv.level === 0 || (prof.unlockedWonders || []).indexOf(lv.wonder) !== -1 || devModeActive;
      var tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'level-tile' + (lv.level === selectedLevelStage ? ' selected' : '') + (lv.level === current ? ' current' : '');
      tile.dataset.stage = String(lv.level);
      tile.setAttribute('role', 'listitem');
      tile.innerHTML =
        '<span class="level-tile-kicker">' + (lv.level === 0 ? 'Opening Board' : 'Sculpted ' + lv.level) + '</span>' +
        '<span class="level-tile-name">' + escapeHtml(lv.name) + '</span>' +
        '<span class="level-tile-sub">' + escapeHtml(w ? w.name : '') + (lv.tokens ? ' · ✦ tokens' : '') + '' + '</span>';
      tile.addEventListener('click', function () {
        selectedLevelStage = lv.level;
        if ($('level-select')) $('level-select').value = String(lv.level);
        renderLevelGrid();
      });
      tile.addEventListener('dblclick', function () {
        selectedLevelStage = lv.level;
        playSelectedLevel();
      });
      grid.appendChild(tile);
    });
  }

  function openLevelModal() {
    selectedLevelStage = getCurrentProfile().tourStage || 0;
    fillLevelSelects();
    renderLevelGrid();
    if ($('levels-save-name')) $('levels-save-name').textContent = getCurrentProfile().name;
    openModal('modal-levels');
  }

  function playSelectedLevel() {
    var stage = selectedLevelStage;
    if ($('level-select') && $('level-select').value !== '') stage = parseInt($('level-select').value, 10) || 0;
    var prof = getCurrentProfile();
    prof.tourStage = stage;
    persistStore();
    closeModal('modal-levels');
    startRound({ tourStage: stage, wonderId: prof.selectedWonder });
  }

  function openDeckStore() {
    openShop();
    var tab = document.querySelector('#modal-shop [data-shop-tab="shop-decks"]');
    if (tab) tab.click();
  }

  function selectProfile(profileId) {
    store.activeProfileId = profileId;
    if (devModeActive) {
      devSandboxProfile = Storage.createDevSandboxProfile(getRealProfile());
    } else {
      persistStore();
    }
    applyPreferences();
    renderHome();
    renderDevPanel();
  }

  function openRenameModal(profileId) {
    renameTargetId = profileId;
    var target = store.profiles.find(function (p) { return p.id === profileId; });
    if (!target) return;
    $('rename-input').value = target.name;
    openModal('modal-rename');
    setTimeout(function () { $('rename-input').focus(); $('rename-input').select(); }, 30);
  }


  /* Title-screen keyboard & gamepad menu navigation (Up/Down + Enter/A). */
  function initTitleNavigation() {
    function titleButtons() {
      return Array.prototype.slice.call(document.querySelectorAll('#home-screen .title-menu .title-btn, #home-screen .title-menu .title-link-btn'))
        .filter(function (b) { return b.offsetParent !== null; });
    }
    function titleActive() {
      return $('home-screen').classList.contains('active') && !document.querySelector('.modal-backdrop:not(.hidden)');
    }
    function moveTitleFocus(dir) {
      var btns = titleButtons();
      if (!btns.length) return;
      var i = btns.indexOf(document.activeElement);
      i = i === -1 ? (dir > 0 ? 0 : btns.length - 1) : (i + dir + btns.length) % btns.length;
      btns.forEach(function (b) { b.classList.remove('pad-focus'); });
      btns[i].classList.add('pad-focus');
      try { btns[i].focus({ preventScroll: true }); } catch (e) { btns[i].focus(); }
    }
    document.addEventListener('keydown', function (e) {
      if (!titleActive()) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); moveTitleFocus(1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); moveTitleFocus(-1); }
    });
    if (!navigator.getGamepads) return;
    var prev = {};
    var lastMove = 0;
    function pollTitle() {
      try {
        var pads = navigator.getGamepads();
        var pad = pads && pads[0];
        if (pad && titleActive()) {
          var now = performance.now();
          var down = (pad.axes[1] || 0) > 0.5 || (pad.buttons[13] && pad.buttons[13].pressed);
          var up = (pad.axes[1] || 0) < -0.5 || (pad.buttons[12] && pad.buttons[12].pressed);
          if ((down || up) && now - lastMove > 200) { moveTitleFocus(down ? 1 : -1); lastMove = now; }
          var a = pad.buttons[0] && pad.buttons[0].pressed;
          if (a && !prev.a) {
            var f = document.activeElement;
            if (f && f.closest && f.closest('#home-screen .title-menu')) f.click();
            else moveTitleFocus(1);
          }
          prev.a = !!a;
        }
      } catch (e) {}
      requestAnimationFrame(pollTitle);
    }
    requestAnimationFrame(pollTitle);
  }

  /* ===================== START ROUND & TRAINING ===================== */
  function startRound(opts) {
    var options = opts || {};
    outOfMovesShown = false;
    lossRecorded = false;
    gameOverFromStore = false;
    gameOverCompassGrace = false;
    closeModal('modal-result');
    var prof = getCurrentProfile();
    var wonderId = options.wonderId || prof.selectedWonder || 'great-wall';
    prof.selectedWonder = wonderId;
    if (!devModeActive && Storage.markSavePlayed) Storage.markSavePlayed(prof);
    persistStore();

    activeHint = null;
    var fx = Storage.upgradeEffects(prof);
    if (options.training) {
      trainingCtrl = Training.createTrainingController();
      gameState = Rules.createGameState({
        deal: Training.createTrainingDeal(),
        initialCompasses: Math.max(prof.compasses, 2) + fx.bonusCompasses,
        initialUndos: fx.undos,
        initialReshuffles: fx.reshuffles,
        suitBonus: fx.suitBonus,
        streakBonus: fx.streakBonus,
        payoutMultiplier: fx.payoutMultiplier,
        layoutId: 'classic',
        layoutCounts: [6, 6, 6, 6, 6, 6],
        wonderId: wonderId,
        isTraining: true
      });
      lastLayoutId = 'classic';
    } else {
      trainingCtrl = null;
      var stage = typeof options.tourStage === 'number' ? options.tourStage : (prof.tourStage || 0);
      stage = Math.max(0, Math.min(20, stage | 0));
      prof.tourStage = stage;
      if (stage === 0) {
        var layout = Layouts.getLayout('classic');
        lastLayoutId = layout.id;
        gameState = Rules.createGameState({
          initialCompasses: prof.compasses + fx.bonusCompasses,
          initialUndos: fx.undos,
          initialReshuffles: fx.reshuffles,
          suitBonus: fx.suitBonus,
          streakBonus: fx.streakBonus,
          payoutMultiplier: fx.payoutMultiplier,
          layoutId: layout.id,
          layoutCounts: layout.counts,
          wonderId: wonderId,
          isTraining: false
        });
      } else {
        var sculpted = Layouts.getSculptedLevel(stage);
        wonderId = sculpted.wonder || wonderId;
        prof.selectedWonder = wonderId;
        gameState = Rules.createGameState({
          initialCompasses: prof.compasses + fx.bonusCompasses,
          initialUndos: fx.undos,
          initialReshuffles: fx.reshuffles,
          suitBonus: fx.suitBonus,
          streakBonus: fx.streakBonus,
          payoutMultiplier: fx.payoutMultiplier,
          layoutId: sculpted.id,
          sculpted: sculpted,
          sculptedLevel: sculpted.level,
          sculptedName: sculpted.name,
          bigBoard: sculpted.level >= 11,
          wonderId: wonderId,
          isTraining: false
        });
      }
      persistStore();
    }

    dealAnimPending = false;
    gamepadFocusCol = 0;
    showScreen('game');
    renderGame();
    roundFactPlayed = false;
    playDealIntro();
    narrateRoundStart(wonderId, !!options.training);

    if (trainingCtrl) {
      hideToast();
    } else {
      var shownName = gameState.board ? ('Sculpted ' + gameState.sculptedLevel + ' · ' + gameState.sculptedName) : Layouts.getLayout(gameState.layoutId).name;
      setStatus('Layout: ' + shownName);
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { hideToast(); toastTimer = null; }, 700);
    }
  }


  /* ===================== SHUFFLE / DEAL / FLIP ANIMATION ENGINE =====================
     All motion runs on fixed-position clones inside #deal-fx-layer using the Web
     Animations API with translate3d/rotate transforms only (no layout during motion).
     A monotonic token cancels everything cleanly on interruption. */
  var shuffleToken = 0;
  var isReshuffling = false;
  var dealSequenceActive = false;
  var dealInternalRender = false;
  var dealAnimations = [];
  var dealTimers = [];
  var DEAL_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

  function dealLayer() {
    var layer = $('deal-fx-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'deal-fx-layer';
      layer.className = 'deal-fx-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  function motionReduced() {
    var prof = getCurrentProfile();
    if (prof && prof.prefs && prof.prefs.reducedMotion) return true;
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
    return false;
  }

  function cancelDealAnimations() {
    dealAnimations.forEach(function (anim) {
      try { anim.cancel(); } catch (e) {}
    });
    dealAnimations = [];
  }

  function dealLater(fn, ms, token) {
    var id = setTimeout(function () {
      if (token !== shuffleToken) return;
      fn();
    }, ms);
    dealTimers.push(id);
    return id;
  }

  function revealPendingCards() {
    document.querySelectorAll('.deal-pending').forEach(function (el) { el.classList.remove('deal-pending'); });
  }

  /* Cancel any in-flight shuffle/deal sequence and leave the board fully visible. */
  function cancelDealSequence() {
    shuffleToken++;
    dealTimers.forEach(function (id) { clearTimeout(id); });
    dealTimers = [];
    cancelDealAnimations();
    var layer = $('deal-fx-layer');
    if (layer && layer.childNodes.length) layer.innerHTML = '';
    revealPendingCards();
    dealSequenceActive = false;
    isReshuffling = false;
    document.body.classList.remove('is-dealing');
  }

  function trackAnim(anim) {
    dealAnimations.push(anim);
    return anim;
  }

  function onAnimDone(anim, token, fn) {
    anim.finished.then(function () {
      if (token !== shuffleToken) return;
      // Reveal + remove inside one rAF so both land on the same painted frame (no blink).
      requestAnimationFrame(function () {
        if (token !== shuffleToken) return;
        fn();
      });
    }).catch(function () {});
  }

  function rectCenter(r) { return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  function stockCenter() {
    return rectCenter($('stock-pile').getBoundingClientRect());
  }

  function currentDeckId() {
    var prof = getCurrentProfile();
    return (prof && prof.equippedDeck) || 'classic';
  }

  function makeFxCard(html, rect, cls) {
    var el = document.createElement('div');
    el.className = 'deal-fx-card' + (cls ? ' ' + cls : '');
    el.style.left = rect.left + 'px';
    el.style.top = rect.top + 'px';
    el.style.width = rect.width + 'px';
    el.style.height = rect.height + 'px';
    el.innerHTML = html;
    dealLayer().appendChild(el);
    return el;
  }

  function t3(x, y, rot, sx, sy) {
    return 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + (sx == null ? 1 : sx).toFixed(3) + ',' + (sy == null ? (sx == null ? 1 : sx) : sy).toFixed(3) + ')';
  }

  /* Curved flight keyframes from (0,0) to (dx,dy) with a sideways bow. */
  function arcFrames(dx, dy, bow, rot0, rotMid, s0) {
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len, py = dx / len;
    var mx = dx * 0.5 + px * bow;
    var my = dy * 0.5 + py * bow - Math.min(18, len * 0.06);
    return [
      { transform: t3(0, 0, rot0, s0), offset: 0 },
      { transform: t3(mx, my, rotMid, 1.05), offset: 0.55 },
      { transform: t3(dx, dy, 0, 1), offset: 1 }
    ];
  }

  /* ---------- Riffle shuffle (two halves, interleave, bridge, square-up) ---------- */
  function riffleSpot(stockRect) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var w = stockRect.width, h = stockRect.height;
    var spread = w * 0.98;
    var half = w / 2 + spread + 6;
    var c = rectCenter(stockRect);
    var cx = Math.max(half + 4, Math.min(vw - half - 4, c.x));
    // Prefer just above the stock, over the lower tableau; clamp inside the viewport.
    var cy = stockRect.top - h * 0.95;
    cy = Math.max(h * 0.62 + 6, Math.min(vh - h * 0.62 - 6, cy));
    return { cx: cx, cy: cy, w: w, h: h, spread: spread };
  }

  function playRiffle(token, done) {
    var stock = $('stock-pile');
    var stockRect = stock.getBoundingClientRect();
    var spot = riffleSpot(stockRect);
    var back = Decks.renderCardBackSVG(currentDeckId());
    var base = { left: spot.cx - spot.w / 2, top: spot.cy - spot.h / 2, width: spot.w, height: spot.h };

    var shadow = document.createElement('div');
    shadow.className = 'riffle-shadow';
    shadow.style.left = (spot.cx - spot.w * 1.3) + 'px';
    shadow.style.top = (spot.cy + spot.h * 0.36) + 'px';
    shadow.style.width = (spot.w * 2.6) + 'px';
    shadow.style.height = (spot.h * 0.34) + 'px';
    dealLayer().appendChild(shadow);
    trackAnim(shadow.animate([
      { opacity: 0, transform: 'scale(0.8)' },
      { opacity: 1, transform: 'scale(1)', offset: 0.2 },
      { opacity: 0.8, transform: 'scale(1.25)', offset: 0.45 },
      { opacity: 1, transform: 'scale(1)', offset: 0.85 },
      { opacity: 0, transform: 'scale(0.9)' }
    ], { duration: 560, easing: 'ease-in-out', fill: 'both' }));

    var PER = 6;
    var cards = [];
    for (var side = 0; side < 2; side++) {
      for (var i = 0; i < PER; i++) {
        var el = makeFxCard(back, base, 'riffle-card');
        cards.push({ el: el, side: side === 0 ? -1 : 1, i: i });
      }
    }
    var D = 520;
    cards.forEach(function (c) {
      var s = c.side, i = c.i;
      var stackY = -i * 0.7;
      var outX = s * spot.spread;
      // Interleave order: left card i and right card i fall alternately.
      var order = i * 2 + (s > 0 ? 1 : 0);
      var fallStart = 0.30 + order * 0.018;
      var fallEnd = Math.min(0.74, fallStart + 0.16);
      var interY = -(order * 0.75);
      c.el.style.zIndex = String(10 + order);
      var frames = [
        { transform: t3(0, stackY, 0, 1), offset: 0 },
        { transform: t3(outX * 0.55, stackY - 5, s * 5, 1.02), offset: 0.12 },
        { transform: t3(outX, stackY - 8 - i * 0.4, s * (11 - i * 0.6), 1.03), offset: 0.26 },
        { transform: t3(outX * 0.92, stackY - 6, s * 9, 1.03), offset: fallStart },
        { transform: t3(outX * 0.35, interY - 3, s * 3, 1.01), offset: (fallStart + fallEnd) / 2 },
        { transform: t3(s * 1.5, interY, s * 0.6, 1), offset: fallEnd },
        { transform: t3(s * 1.5, interY, s * 0.6, 1), offset: 0.76 },
        // Bridge: the interleaved deck bows upward then springs flat
        { transform: t3(0, interY - 9, 0, 1, 0.94), offset: 0.85 },
        { transform: t3(0, interY + 1, 0, 1.01, 1.01), offset: 0.93 },
        { transform: t3(0, -i * 0.35 - (s > 0 ? 0.3 : 0), 0, 1), offset: 1 }
      ];
      trackAnim(c.el.animate(frames, { duration: D, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'both' }));
    });
    if (AudioFX.playRiffle) AudioFX.playRiffle(); else if (AudioFX.shuffle) AudioFX.shuffle();

    dealLater(function () {
      cards.forEach(function (c) { c.el.remove(); });
      shadow.remove();
      done();
    }, D, token);
  }

  /* ---------- Collect deal targets (tableau row-major, then compass trails) ---------- */
  function collectDealTargets(includeTrails) {
    var sculptedCards = document.querySelectorAll('#tableau.sculpted-board > .card-el');
    if (sculptedCards.length) {
      var stargets = [];
      sculptedCards.forEach(function (el) {
        stargets.push({ el: el, flip: el.classList.contains('exposed') && !el.classList.contains('compass-token'), back: !el.classList.contains('exposed') });
      });
      if (includeTrails) {
        ['north', 'east', 'south', 'west'].forEach(function (tk) {
          var wrap = $('trail-' + tk + '-card');
          if (wrap && wrap.firstElementChild) stargets.push({ el: wrap, flip: true, back: false });
        });
      }
      return stargets;
    }
    var cols = [];
    document.querySelectorAll('#tableau .tableau-col').forEach(function (col) {
      cols.push([].slice.call(col.querySelectorAll('.card-el')));
    });
    var maxRows = 0;
    cols.forEach(function (cards) { if (cards.length > maxRows) maxRows = cards.length; });
    var targets = [];
    for (var row = 0; row < maxRows; row++) {
      for (var c = 0; c < cols.length; c++) {
        var el = cols[c][row];
        if (el) targets.push({ el: el, flip: row === cols[c].length - 1 && !el.querySelector('.card-back') && el.classList.contains('exposed'), back: !el.classList.contains('exposed') });
      }
    }
    if (includeTrails) {
      ['north', 'east', 'south', 'west'].forEach(function (tk) {
        var wrap = $('trail-' + tk + '-card');
        if (wrap && wrap.firstElementChild) targets.push({ el: wrap, flip: true, back: false });
      });
    }
    return targets;
  }

  function buildFlipper(target, rect) {
    var back = Decks.renderCardBackSVG(currentDeckId());
    var wrap = document.createElement('div');
    wrap.className = 'deal-fx-card deal-fx-flip';
    wrap.style.left = rect.left + 'px';
    wrap.style.top = rect.top + 'px';
    wrap.style.width = rect.width + 'px';
    wrap.style.height = rect.height + 'px';
    wrap.innerHTML = '<div class="deal-fx-flip-inner">' +
      '<div class="deal-fx-face deal-fx-front">' + target.el.innerHTML + '</div>' +
      '<div class="deal-fx-face deal-fx-back">' + back + '</div>' +
      '</div>';
    dealLayer().appendChild(wrap);
    return wrap;
  }

  function flipReveal(target, rect, token, delay, done) {
    var flipper = buildFlipper(target, rect);
    var inner = flipper.firstElementChild;
    var anim = trackAnim(inner.animate([
      { transform: 'rotateY(180deg)' },
      { transform: 'rotateY(268deg)', offset: 0.5 },
      { transform: 'rotateY(360deg)' }
    ], { duration: 260, delay: delay || 0, easing: 'cubic-bezier(.35,.1,.25,1)', fill: 'both' }));
    if (delay) {
      // slight lift while turning
      trackAnim(flipper.animate([
        { transform: 'translate3d(0,0,0) scale(1)' },
        { transform: 'translate3d(0,-4px,0) scale(1.05)', offset: 0.5 },
        { transform: 'translate3d(0,0,0) scale(1)' }
      ], { duration: 260, delay: delay, easing: 'ease-in-out', fill: 'both' }));
    } else {
      trackAnim(flipper.animate([
        { transform: 'translate3d(0,0,0) scale(1)' },
        { transform: 'translate3d(0,-4px,0) scale(1.05)', offset: 0.5 },
        { transform: 'translate3d(0,0,0) scale(1)' }
      ], { duration: 260, easing: 'ease-in-out', fill: 'both' }));
    }
    onAnimDone(anim, token, function () {
      target.el.classList.remove('deal-pending');
      flipper.remove();
      if (done) done();
    });
  }

  /* ---------- Deal from stock to the pre-laid-out board ---------- */
  function dealOutFromStock(token, includeTrails, done) {
    var targets = collectDealTargets(includeTrails);
    // Hide every target before the first paint of this phase.
    targets.forEach(function (t) { t.el.classList.add('deal-pending'); });
    if (!targets.length) { done(); return; }

    // ONE read pass for all geometry.
    var stockRect = $('stock-pile').getBoundingClientRect();
    var sc = rectCenter(stockRect);
    var rects = targets.map(function (t) { return t.el.getBoundingClientRect(); });
    var back = Decks.renderCardBackSVG(currentDeckId());

    var stock = $('stock-pile');
    if (stock.animate) {
      trackAnim(stock.animate([
        { transform: 'translate3d(0,0,0)' },
        { transform: 'translate3d(0,2px,0) scale(0.97)', offset: 0.4 },
        { transform: 'translate3d(0,0,0)' }
      ], { duration: 220, easing: 'ease-out' }));
    }
    if (AudioFX.playDeal) AudioFX.playDeal();

    var STAGGER = targets.length > 20 ? 26 : 34;
    var DUR = 320;
    var remaining = targets.length;

    function oneDone() {
      remaining--;
      if (remaining <= 0 && token === shuffleToken) done();
    }

    targets.forEach(function (t, idx) {
      var r = rects[idx];
      var tc = rectCenter(r);
      // Clone sized like the target, centered on the stock.
      var startRect = { left: sc.x - r.width / 2, top: sc.y - r.height / 2, width: r.width, height: r.height };
      var clone = makeFxCard(back, startRect, 'is-flying');
      clone.style.zIndex = String(20 + idx);
      var dx = tc.x - sc.x, dy = tc.y - sc.y;
      var bow = (idx % 2 === 0 ? 1 : -1) * Math.min(34, Math.max(10, Math.abs(dy) * 0.12));
      var s0 = stockRect.width / (r.width || stockRect.width);
      var delay = idx * STAGGER;
      clone.style.transform = t3(0, 0, -8, s0);
      var anim = trackAnim(clone.animate(arcFrames(dx, dy, bow, -8, (idx % 2 === 0 ? 6 : -6), s0), {
        duration: DUR,
        delay: delay,
        easing: DEAL_EASE,
        fill: 'both'
      }));
      onAnimDone(anim, token, function () {
        if (t.flip) {
          // Swap the landed back-clone for a two-sided flipper on the same frame.
          var flipper = buildFlipper(t, r);
          flipper.style.zIndex = String(20 + idx);
          clone.remove();
          var inner = flipper.firstElementChild;
          var fa = trackAnim(inner.animate([
            { transform: 'rotateY(180deg)' },
            { transform: 'rotateY(270deg)', offset: 0.5 },
            { transform: 'rotateY(360deg)' }
          ], { duration: 260, easing: 'cubic-bezier(.35,.1,.25,1)', fill: 'both' }));
          trackAnim(flipper.animate([
            { transform: 'translate3d(0,0,0) scale(1)' },
            { transform: 'translate3d(0,-4px,0) scale(1.05)', offset: 0.5 },
            { transform: 'translate3d(0,0,0) scale(1)' }
          ], { duration: 260, easing: 'ease-in-out', fill: 'both' }));
          onAnimDone(fa, token, function () {
            t.el.classList.remove('deal-pending');
            flipper.remove();
            oneDone();
          });
        } else {
          t.el.classList.remove('deal-pending');
          clone.remove();
          oneDone();
        }
      });
    });
  }

  function finishDealSequence(token) {
    if (token !== shuffleToken) return;
    var layer = $('deal-fx-layer');
    if (layer) layer.innerHTML = '';
    revealPendingCards();
    dealSequenceActive = false;
    isReshuffling = false;
    document.body.classList.remove('is-dealing');
  }

  /* New Game / Restart / after reshuffle: riffle at the stock, then rapid deal + flips. */
  function playDealIntro(opts) {
    var includeTrails = !(opts && opts.trails === false);
    shuffleToken++;
    var token = shuffleToken;
    dealTimers.forEach(function (id) { clearTimeout(id); });
    dealTimers = [];
    cancelDealAnimations();
    var layer = dealLayer();
    layer.innerHTML = '';
    document.body.classList.remove('is-shuffling');
    var overlay = $('shuffle-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.classList.remove('shuffling', 'dealing');
      overlay.innerHTML = '';
    }
    if (motionReduced() || !Element.prototype.animate) {
      revealPendingCards();
      dealSequenceActive = false;
      isReshuffling = false;
      return;
    }
    dealSequenceActive = true;
    isReshuffling = true;
    document.body.classList.add('is-dealing');
    // Pre-hide targets synchronously so the freshly rendered board never flashes.
    collectDealTargets(includeTrails).forEach(function (t) { t.el.classList.add('deal-pending'); });
    playRiffle(token, function () {
      dealOutFromStock(token, includeTrails, function () { finishDealSequence(token); });
    });
  }


  /* ===================== COMPASS POWER-UP: BADGES & SPIN ===================== */
  function updateCompassBadges(prof) {
    if (!gameState) return;
    var n = Math.max(0, gameState.compasses || 0);
    var upgrades = (prof && prof.upgrades) || {};
    var pouch = Math.max(0, Math.min(2, upgrades.compassPouch || 0));
    var mini = $('dock-compass-count');
    if (mini) {
      mini.textContent = String(n);
      mini.classList.toggle('is-empty', n === 0);
    }
    var pips = $('dock-compass-pips');
    if (pips) {
      var want = pouch;
      if (pips.childNodes.length !== want) {
        pips.innerHTML = '';
        for (var i = 0; i < want; i++) pips.appendChild(document.createElement('i'));
      }
    }
    var btn = $('btn-compass');
    if (btn) {
      btn.setAttribute('data-compasses', String(n));
      btn.setAttribute('data-pouch', String(pouch));
      btn.setAttribute('aria-label', 'Compass Wild, ' + n + ' charge' + (n === 1 ? '' : 's') + ' left' + (pouch ? ', Compass Pouch +' + pouch + ' per round' : ''));
      btn.title = 'Compass Wild: ' + n + ' left' + (pouch ? ' · Compass Pouch +' + pouch + ' per round' : '') + ' · Play any open card onto any trail';
    }
  }

  var compassSpinAnims = [];
  function spinCompassPowerUp() {
    compassSpinAnims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    compassSpinAnims = [];
    var dockCount = $('dock-compass-count');
    if (dockCount) {
      dockCount.classList.remove('bump');
      void dockCount.offsetWidth;
      dockCount.classList.add('bump');
    }
    if (motionReduced() || !Element.prototype.animate) return;
    var ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
    var dirDeg = { north: 0, east: 90, south: 180, west: 270 };
    var base = gameState ? (dirDeg[gameState.selectedTrail] || 0) : 0;
    var needle = document.querySelector('#btn-compass .dock-compass-needle');
    var face = document.querySelector('#btn-compass .dock-compass-face');
    if (needle) needle.classList.add('compass-spin-lock');
    // Needle: two full turns, landing exactly on the active direction.
    if (needle) {
      compassSpinAnims.push(needle.animate([
        { transform: 'rotate(' + base + 'deg)' },
        { transform: 'rotate(' + (base + 360) + 'deg)', offset: 0.48 },
        { transform: 'rotate(' + (base + 720) + 'deg)' }
      ], { duration: 900, easing: ease }));
    }
    // Brass rose: one full turn with a tiny lift, landing upright.
    if (face) {
      compassSpinAnims.push(face.animate([
        { transform: 'rotate(0deg) scale(1)' },
        { transform: 'rotate(180deg) scale(1.08)', offset: 0.45 },
        { transform: 'rotate(360deg) scale(1)' }
      ], { duration: 900, easing: ease }));
    }
    if (needle) {
      var spinToken = compassSpinAnims[0];
      if (spinToken) spinToken.finished.then(function () {
        requestAnimationFrame(function () {
          if (compassSpinAnims[0] === spinToken) needle.classList.remove('compass-spin-lock');
        });
      }).catch(function () {});
    }
  }


  var drawnFlightBusy = false;

  function positionDrawnSpot() {
    var spot = $('drawn-card-spot');
    var pair = document.querySelector('.trails-pair');
    if (!spot || !pair || spot.classList.contains('hidden')) return;
    var pr = pair.getBoundingClientRect();
    var label = pair.querySelector('.slot-label');
    var topEdge = label ? label.getBoundingClientRect().top : pr.top;
    var h = spot.offsetHeight || pr.height;
    var gap = Math.max(6, Math.min(14, h * 0.08));
    spot.style.left = (pr.left + pr.width / 2) + 'px';
    spot.style.top = Math.max(4, topEdge - gap - h) + 'px';
  }

  function renderDrawnCard(deckId, step) {
    var spot = $('drawn-card-spot');
    var btn = $('drawn-card');
    if (!spot || !btn) return;
    if (!gameState || !gameState.drawnCard || gameState.status !== 'playing') {
      spot.classList.add('hidden');
      spot.setAttribute('aria-hidden', 'true');
      btn.innerHTML = '';
      btn.classList.remove('hint-glow', 'training-highlight', 'pulse-place');
      return;
    }
    spot.classList.remove('hidden');
    spot.setAttribute('aria-hidden', 'false');
    btn.innerHTML = Decks.renderCardFaceSVG(gameState.drawnCard, deckId);
    btn.setAttribute('aria-label', 'Drawn card ' + Rules.formatCard(gameState.drawnCard) + '. Tap a trail or drag it onto a trail.');
    btn.classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'place-drawn'));
    btn.classList.toggle('training-highlight', !!(step && step.expectAction === 'stock' && step.drawn));
    positionDrawnSpot();
  }

  function pulseDrawnReminder() {
    var btn = $('drawn-card');
    if (btn) {
      btn.classList.remove('pulse-place');
      void btn.offsetWidth;
      btn.classList.add('pulse-place');
    }
    var legalPulse = gameState ? Rules.getDrawnLegalTrails(gameState) : [];
    legalPulse.forEach(function (tk) {
      var el = $('trail-' + tk);
      el.classList.remove('pulse-place');
      void el.offsetWidth;
      el.classList.add('pulse-place');
    });
    setTimeout(function () {
      if (btn) btn.classList.remove('pulse-place');
      TRAIL_KEYS.forEach(function (tk) { $('trail-' + tk).classList.remove('pulse-place'); });
    }, 480);
  }

  function flyCardClone(html, fromRect, toRect, opts, done) {
    opts = opts || {};
    if (motionReduced() || !Element.prototype.animate || !fromRect || !toRect) {
      if (done) done();
      return;
    }
    var wrap;
    if (opts.flip) {
      wrap = document.createElement('div');
      wrap.className = 'deal-fx-card deal-fx-flip';
      wrap.style.left = fromRect.left + 'px';
      wrap.style.top = fromRect.top + 'px';
      wrap.style.width = fromRect.width + 'px';
      wrap.style.height = fromRect.height + 'px';
      wrap.innerHTML = '<div class="deal-fx-flip-inner">' +
        '<div class="deal-fx-face deal-fx-front">' + html + '</div>' +
        '<div class="deal-fx-face deal-fx-back">' + Decks.renderCardBackSVG(currentDeckId()) + '</div>' +
        '</div>';
      dealLayer().appendChild(wrap);
      var inner = wrap.firstElementChild;
      inner.animate([
        { transform: 'rotateY(180deg)' },
        { transform: 'rotateY(360deg)' }
      ], { duration: opts.duration || 420, easing: 'cubic-bezier(.35,.1,.25,1)', fill: 'both' });
    } else {
      wrap = document.createElement('div');
      wrap.className = 'deal-fx-card is-flying';
      wrap.style.left = fromRect.left + 'px';
      wrap.style.top = fromRect.top + 'px';
      wrap.style.width = fromRect.width + 'px';
      wrap.style.height = fromRect.height + 'px';
      wrap.innerHTML = html;
      dealLayer().appendChild(wrap);
    }
    var fc = rectCenter(fromRect);
    var tc = rectCenter(toRect);
    var dx = tc.x - fc.x;
    var dy = tc.y - fc.y;
    var sx = toRect.width / (fromRect.width || toRect.width);
    var sy = toRect.height / (fromRect.height || toRect.height);
    var bow = (opts.bow == null ? 18 : opts.bow);
    var frames = arcFrames(dx, dy, bow, opts.flip ? -8 : 0, 6, 1);
    frames[2] = { transform: t3(dx, dy, 0, sx, sy), offset: 1 };
    var anim = wrap.animate(frames, {
      duration: opts.duration || 420,
      easing: 'cubic-bezier(.22, 1, .36, 1)',
      fill: 'both'
    });
    anim.finished.then(function () {
      wrap.remove();
      if (done) done();
    }).catch(function () {
      wrap.remove();
      if (done) done();
    });
  }

  /* ===================== GAME RENDERING ===================== */

  function tokenSVG() {
    return '<svg class="token-face" viewBox="0 0 100 140" aria-hidden="true">' +
      '<defs><radialGradient id="tokg" cx="50%" cy="40%" r="70%"><stop offset="0%" stop-color="#fff6c8"/><stop offset="55%" stop-color="#f0c14b"/><stop offset="100%" stop-color="#b8860b"/></radialGradient></defs>' +
      '<rect x="3" y="3" width="94" height="134" rx="10" fill="url(#tokg)" stroke="#8a5a10" stroke-width="3"/>' +
      '<circle cx="50" cy="68" r="28" fill="#fff8dc" stroke="#8a5a10" stroke-width="2.5"/>' +
      '<polygon points="50,44 56,68 50,92 44,68" fill="#c0392b"/>' +
      '<polygon points="26,68 50,62 74,68 50,74" fill="#1f4e79"/>' +
      '<circle cx="50" cy="68" r="4" fill="#fff"/>' +
      '<text x="50" y="122" text-anchor="middle" font-size="11" font-family="Georgia, serif" fill="#6b4308">COMPASS</text>' +
      '</svg>';
  }

  function renderSculptedBoard(tableau, deckId) {
    tableau.classList.add('sculpted-board');
    tableau.setAttribute('aria-label', 'Sculpted board ' + gameState.sculptedLevel + ' ' + gameState.sculptedName);
    // Same strict visual paint order the blocking rules use (Layouts.paintOrder).
    var order = Layouts.paintOrder ? Layouts.paintOrder(gameState.board) : gameState.board.map(function (_, i) { return i; }).sort(function (a, b) {
      return (gameState.board[a].layer - gameState.board[b].layer) || (a - b);
    });
    var paintRank = {};
    order.forEach(function (idx, r) { paintRank[idx] = r; });
    order.forEach(function (idx) {
      var slot = gameState.board[idx];
      if (slot.removed) return;
      var open = Rules.isSlotOpen(gameState, idx);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-el sculpted-card' + (open ? ' exposed' : '') + (slot.token ? ' compass-token' : '') + (idx === gamepadFocusCol ? ' gamepad-focus' : '');
      btn.style.left = slot.x + '%';
      btn.style.top = (slot.token && !open ? (slot.y + 3.2) : slot.y) + '%';
      btn.style.zIndex = String(10 + paintRank[idx]);
      var faceAngle = (Layouts.uprightAngle ? Layouts.uprightAngle(slot.angle) : slot.angle);
      btn.style.transform = 'translate(-50%, -50%) rotate(' + faceAngle + 'deg)';
      btn.dataset.angle = String(faceAngle);
      btn.dataset.col = String(idx);
      btn.dataset.slot = String(idx);
      if (slot.token) {
        btn.innerHTML = tokenSVG();
        btn.setAttribute('aria-label', open ? 'Golden Compass Token, unlocked' : 'Buried Golden Compass Token');
        btn.disabled = true;
        if (!open) btn.classList.add('token-buried');
      } else if (slot.card && slot.card.faceUp) {
        btn.innerHTML = Decks.renderCardFaceSVG(slot.card, deckId);
        btn.setAttribute('aria-label', Rules.formatCard(slot.card) + (open ? ', open' : ', covered'));
      } else {
        btn.innerHTML = Decks.renderCardBackSVG(deckId);
        btn.setAttribute('aria-label', 'Face-down covered card');
        btn.disabled = true;
      }
      if (open && !slot.token && slot.card) {
        if (Rules.canPlayCardOnTrail(gameState, idx, gameState.selectedTrail)) btn.classList.add('playable-hint');
        if (activeHint && activeHint.type === 'play' && activeHint.colIdx === idx) btn.classList.add('hint-glow');
        bindCardPointerEvents(btn, idx, slot.card);
      } else if (!slot.token) {
        btn.disabled = true;
      }
      tableau.appendChild(btn);
    });
  }

  function fillLevelSelects() {
    var prof = getCurrentProfile();
    var stage = prof.tourStage || 0;
    ['level-select', 'menu-level-select'].forEach(function (id) {
      var sel = $(id);
      if (!sel) return;
      if (!sel.options.length) {
        var classic = document.createElement('option');
        classic.value = '0';
        classic.textContent = 'Classic Columns';
        sel.appendChild(classic);
        Layouts.getSculptedLevels().forEach(function (lv) {
          var opt = document.createElement('option');
          opt.value = String(lv.level);
          opt.textContent = 'Sculpted ' + lv.level + ' · ' + lv.name + (lv.tokens ? ' · tokens' : '');
          sel.appendChild(opt);
        });
      }
      sel.value = String(stage);
    });
  }

  function renderGame() {
    if (!gameState) return;
    // Any external re-render (play, draw, undo, wonder switch, training...) mid-animation
    // ends the sequence cleanly so no card is left hidden and no clone lingers.
    if (dealSequenceActive && !dealInternalRender) cancelDealSequence();
    if (drawnPlaceFlight && !drawnPlaceInternalRender) cancelDrawnPlaceFlight();
    var prof = getCurrentProfile();
    var deckId = prof.equippedDeck || 'classic';
    var wonder = Wonders.getWonderById(gameState.wonderId);

    applyWonderBackdrop(gameState.wonderId, true);

    $('hud-wonder-name').textContent = wonder.name;
    $('hud-wonder-country').textContent = wonder.country;
    $('hud-player-badge').textContent = prof.emblem + ' ' + prof.name + (devModeActive ? ' [DEV]' : '');
    $('hud-score').textContent = String(gameState.score);
    $('hud-streak').textContent = String(gameState.streak);
    $('hud-streak-pill').classList.toggle('hot', gameState.streak >= 2);
    $('hud-streak-pill').classList.toggle('hidden', gameState.streak < 2);
    updateHudFeedbackBounds();
    $('hud-cards-left').textContent = String(Rules.getCardsLeft(gameState));
    $('hud-points').textContent = String(prof.points);
    $('hud-compass-progress').textContent = prof.compassProgress + '/30';
    $('btn-game-dev').classList.toggle('dev-on', devModeActive);

    // Tableau: classic columns, or a sculpted 2D board
    var tableau = $('tableau');
    tableau.innerHTML = '';
    var step = trainingCtrl && trainingCtrl.isActive() ? trainingCtrl.getCurrentStep() : null;
    if (gameState.board) {
      renderSculptedBoard(tableau, deckId);
    } else {
    tableau.classList.remove('sculpted-board');

    for (var colIdx = 0; colIdx < gameState.columns.length; colIdx++) {
      var colCards = gameState.columns[colIdx];
      var colEl = document.createElement('div');
      colEl.className = 'tableau-col' + (colCards.length === 0 ? ' empty-col' : '') + (colIdx === gamepadFocusCol ? ' gamepad-focus' : '');
      colEl.dataset.col = String(colIdx);
      var layoutInfo = Layouts.getLayout(gameState.layoutId || 'classic');
      var shiftFactor = (layoutInfo.offsets && layoutInfo.offsets[colIdx]) || 0;
      colEl.style.setProperty('--col-shift-factor', String(shiftFactor));
      colEl.dataset.len = String(colCards.length);

      for (var rowIdx = 0; rowIdx < colCards.length; rowIdx++) {
        var card = colCards[rowIdx];
        var isExposed = (rowIdx === colCards.length - 1);
        var cardBtn = document.createElement('button');
        cardBtn.type = 'button';
        cardBtn.className = 'card-el' + (isExposed ? ' exposed' : '');
        cardBtn.style.left = '0';
        cardBtn.style.top = 'calc(var(--col-shift, 0px) + ' + rowIdx + ' * var(--col-fan, var(--fan-offset)))';
        cardBtn.style.zIndex = String(rowIdx + 1);
        cardBtn.dataset.col = String(colIdx);
        cardBtn.dataset.row = String(rowIdx);
        cardBtn.dataset.cardId = card.id;

        if (dealAnimPending) {
          cardBtn.classList.add('deal-anim');
          cardBtn.style.animationDelay = ((colIdx * 4 + rowIdx) * 16) + 'ms';
        }

        if (card.faceUp) {
          cardBtn.innerHTML = Decks.renderCardFaceSVG(card, deckId);
          cardBtn.setAttribute('aria-label', Rules.formatCard(card) + ' in column ' + (colIdx + 1));
        } else {
          cardBtn.innerHTML = Decks.renderCardBackSVG(deckId);
          cardBtn.setAttribute('aria-label', 'Face-down card in column ' + (colIdx + 1));
          cardBtn.disabled = true;
        }

        if (isExposed) {
          if (Rules.canPlayCardOnTrail(gameState, colIdx, gameState.selectedTrail)) {
            cardBtn.classList.add('playable-hint');
          }
          if (activeHint && activeHint.type === 'play' && activeHint.colIdx === colIdx) {
            cardBtn.classList.add('hint-glow');
          }
          if (step && step.highlightCol === colIdx) {
            cardBtn.classList.add('training-highlight');
          }
          bindCardPointerEvents(cardBtn, colIdx, card);
        }

        colEl.appendChild(cardBtn);
      }

      tableau.appendChild(colEl);
    }
    }

    // Stock Pile
    var stockVisual = $('stock-card-visual');
    var stockBtn = $('stock-pile');
    var recyclable = gameState.status === 'playing' && !gameState.drawnCard && Rules.canRecycleStock(gameState);
    var recyclesLeft = typeof gameState.stockRecyclesLeft === 'number' ? gameState.stockRecyclesLeft : 2;
    if (gameState.stock.length > 0) {
      stockVisual.innerHTML = Decks.renderCardBackSVG(deckId);
      stockBtn.disabled = gameState.status !== 'playing';
    } else if (recyclable) {
      stockVisual.innerHTML = '<div class="stock-recycle-badge" aria-hidden="true"><span class="stock-recycle-icon">↺</span><span class="stock-recycle-num">' + recyclesLeft + '</span><span class="stock-recycle-text">Recycle</span></div>';
      stockBtn.disabled = false;
    } else {
      stockVisual.innerHTML = '<div class="stock-empty-label">Empty</div>';
      // Keep Stock tappable while a drawn card is waiting so it can be passed to the discard pile.
      stockBtn.disabled = !(gameState.drawnCard && gameState.status === 'playing');
    }
    stockBtn.classList.toggle('stock-recyclable', recyclable);
    stockBtn.setAttribute('aria-label', recyclable ? ('Recycle Stock (' + recyclesLeft + ')') : (gameState.drawnCard ? 'Pass the drawn card and flip the next Stock card' : 'Draw from Stock Pile'));
    stockBtn.title = recyclable ? ('Recycle Stock (' + recyclesLeft + ')') : '';
    $('stock-count-badge').textContent = String(gameState.stock.length);
    var wasteBadge = $('stock-waste-badge');
    if (wasteBadge) {
      var wasteN = (gameState.stockWaste || []).length;
      wasteBadge.textContent = 'Discard ' + wasteN + ' · ↺' + recyclesLeft;
      wasteBadge.classList.toggle('hidden', wasteN === 0 && !recyclable);
    }
    stockBtn.classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'stock'));
    stockBtn.classList.toggle('training-highlight', !!(step && step.highlightElement === '#stock-pile'));

    // Four Compass Trails
    TRAIL_KEYS.forEach(function (tk) {
      var top = Rules.getTrailTop(gameState, tk);
      $('trail-' + tk + '-card').innerHTML = top ? Decks.renderCardFaceSVG(top, deckId) : '';
      $('trail-' + tk).setAttribute('aria-label', trailName(tk) + ' Trail: ' + Rules.formatCard(top));
      $('trail-' + tk).classList.toggle('selected', gameState.selectedTrail === tk);
      $('trail-' + tk).classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'play' && activeHint.trailKey === tk));
      var trainingPlace = !!(step && step.expectAction === 'stock' && step.drawn);
      $('trail-' + tk).classList.toggle('training-highlight', !!(step && step.highlightTrail === tk) || trainingPlace);
      var drawnLegal = !!gameState.drawnCard && gameState.status === 'playing' ? Rules.getDrawnLegalTrails(gameState) : [];
      $('trail-' + tk).classList.toggle('drawn-target', drawnLegal.indexOf(tk) !== -1);
      $('trail-' + tk).classList.toggle('drawn-nomatch', !!gameState.drawnCard && gameState.status === 'playing' && drawnLegal.indexOf(tk) === -1);
      $('trail-' + tk).classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'place-drawn' && activeHint.trailKey === tk) || !!(activeHint && activeHint.type === 'play' && activeHint.trailKey === tk));
    });

    renderDrawnCard(deckId, step);

    // Compass Wild dial needle points at the active trail
    var dockCompass = $('btn-compass');
    if (dockCompass) {
      var needleDeg = { north: 0, east: 90, south: 180, west: 270 };
      var needle = dockCompass.querySelector('.dock-compass-needle');
      if (needle) needle.style.transform = 'rotate(' + (needleDeg[gameState.selectedTrail] || 0) + 'deg)';
      dockCompass.setAttribute('data-dir', gameState.selectedTrail);
      dockCompass.classList.toggle('has-wild', gameState.compasses > 0);
    }

    // Action Buttons
    $('compass-count').textContent = String(gameState.compasses);
    updateCompassBadges(prof);
    var compassBtn = $('btn-compass');
    compassBtn.disabled = gameState.compasses <= 0 || gameState.status !== 'playing';
    compassBtn.classList.toggle('armed', gameState.compassArmed);
    compassBtn.classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'compass'));
    compassBtn.classList.toggle('training-highlight', !!(step && step.highlightElement === '#btn-compass' && !gameState.compassArmed));

    $('btn-hint').classList.toggle('training-highlight', !!(step && step.highlightElement === '#btn-hint'));

    $('undo-count').textContent = String(gameState.undosLeft);

    var reshuffleBtn = $('btn-reshuffle');
    if (reshuffleBtn) {
      $('reshuffle-count').textContent = String(gameState.reshufflesLeft || 0);
      reshuffleBtn.disabled = !(gameState.reshufflesLeft > 0) || gameState.status !== 'playing' || Rules.getCardsLeft(gameState) === 0;
    }
    $('btn-undo').disabled = gameState.undosLeft <= 0 || gameState.undoStack.length === 0 || gameState.status !== 'playing';

    renderTrainingUI();
    fitTableauFans();
    var layoutLabel = $('menu-layout-name');
    if (layoutLabel) layoutLabel.textContent = 'Layout: ' + (gameState.board ? ('Sculpted ' + gameState.sculptedLevel + ' · ' + gameState.sculptedName) : Layouts.getLayout(gameState.layoutId || 'classic').name);
    var shopLabel = $('menu-shop-label');
    if (shopLabel) shopLabel.textContent = 'Shop · ' + prof.points + ' pts';

    // Out of Moves: pop the Game Over modal once the board settles (never mid-deal).
    if (!dealSequenceActive && !drawnFlightBusy && typeof maybeShowOutOfMoves === 'function') {
      setTimeout(function () {
        if (!dealSequenceActive && !drawnFlightBusy) maybeShowOutOfMoves();
      }, 60);
    }
  }

  function fitTableauFans() {
    var tableau = $('tableau');
    var area = document.querySelector('.table-area');
    var dock = document.querySelector('.trails-dock');
    if (!tableau || !area || !dock) return;
    var card = tableau.querySelector('.card-el');
    var cardH = card ? card.getBoundingClientRect().height : 80;
    var avail = area.clientHeight - dock.offsetHeight - 8;
    if (avail < cardH + 20) avail = cardH + 20;
    var baseFan = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fan-offset')) || 16;
    tableau.querySelectorAll('.tableau-col').forEach(function (colEl) {
      var len = parseInt(colEl.dataset.len || '1', 10) || 1;
      var factor = parseFloat(colEl.style.getPropertyValue('--col-shift-factor') || '0') || 0;
      var shift = factor * cardH * 0.72;
      var gaps = Math.max(1, len - 1);
      var fan = Math.min(baseFan, (avail - cardH - shift) / gaps);
      if (fan < 6) fan = 6;
      if (shift + cardH + gaps * fan > avail) {
        shift = Math.max(0, avail - cardH - gaps * fan);
      }
      colEl.style.setProperty('--col-shift', shift.toFixed(1) + 'px');
      colEl.style.setProperty('--col-fan', fan.toFixed(2) + 'px');
      colEl.style.height = (shift + cardH + gaps * fan).toFixed(1) + 'px';
    });
  }

  /* ===================== POINTER DRAG-AND-DROP & TAP ===================== */
  function bindCardPointerEvents(cardBtn, colIdx, card) {
    cardBtn.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      if (!gameState || gameState.status !== 'playing') return;
      e.preventDefault();
      cardBtn.setPointerCapture(e.pointerId);

      dragState = {
        pointerId: e.pointerId,
        colIdx: colIdx,
        card: card,
        cardBtn: cardBtn,
        startX: e.clientX,
        startY: e.clientY,
        isDragging: false
      };
    });

    cardBtn.addEventListener('pointermove', function (e) {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      var dx = e.clientX - dragState.startX;
      var dy = e.clientY - dragState.startY;

      if (!dragState.isDragging && Math.hypot(dx, dy) >= 8) {
        dragState.isDragging = true;
        var ghost = $('drag-ghost');
        ghost.innerHTML = Decks.renderCardFaceSVG(dragState.card, getCurrentProfile().equippedDeck);
        ghost.classList.remove('hidden');
        dragState.cardBtn.classList.add('dragging-source');
        AudioFX.playSnap();
      }

      if (dragState.isDragging) {
        var ghostEl = $('drag-ghost');
        ghostEl.style.left = e.clientX + 'px';
        ghostEl.style.top = e.clientY + 'px';
        updateTrailDropHighlights(dragState.colIdx, e.clientX, e.clientY);
      }
    });

    function finishPointer(e, canceled) {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      var ds = dragState;
      dragState = null;

      $('drag-ghost').classList.add('hidden');
      ds.cardBtn.classList.remove('dragging-source');
      clearTrailDropHighlights();

      if (canceled) return;

      if (ds.isDragging) {
        var hitTrail = hitTestTrail(e.clientX, e.clientY);
        if (hitTrail) {
          attemptPlayCard(ds.colIdx, hitTrail, ds.cardBtn);
        }
      } else {
        // Clean tap/click
        attemptPlayCard(ds.colIdx, gameState.selectedTrail, ds.cardBtn);
      }
    }

    cardBtn.addEventListener('pointerup', function (e) { finishPointer(e, false); });
    cardBtn.addEventListener('pointercancel', function (e) { finishPointer(e, true); });
  }

  function hitTestTrail(x, y) {
    var pad = 18;
    var trails = TRAIL_KEYS;
    for (var i = 0; i < trails.length; i++) {
      var el = $('trail-' + trails[i]);
      var rect = el.getBoundingClientRect();
      if (x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad) {
        return trails[i];
      }
    }
    return null;
  }

  function updateTrailDropHighlights(colIdx, x, y) {
    var hovered = hitTestTrail(x, y);
    TRAIL_KEYS.forEach(function (tk) {
      var el = $('trail-' + tk);
      var valid = Rules.canPlayCardOnTrail(gameState, colIdx, tk);
      el.classList.remove('drop-valid', 'drop-invalid');
      if (valid) {
        el.classList.add('drop-valid');
      } else if (hovered === tk) {
        el.classList.add('drop-invalid');
      }
    });
  }

  function clearTrailDropHighlights() {
    TRAIL_KEYS.forEach(function (tk) {
      $('trail-' + tk).classList.remove('drop-valid', 'drop-invalid');
    });
  }


  function bindDrawnCardDrag() {
    var btn = $('drawn-card');
    if (!btn || btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    var local = null;
    btn.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      if (!gameState || gameState.status !== 'playing' || !gameState.drawnCard || drawnFlightBusy) return;
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      local = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        isDragging: false
      };
    });
    btn.addEventListener('pointermove', function (e) {
      if (!local || local.pointerId !== e.pointerId) return;
      var dx = e.clientX - local.startX;
      var dy = e.clientY - local.startY;
      if (!local.isDragging && Math.hypot(dx, dy) >= 8) {
        local.isDragging = true;
        var ghost = $('drag-ghost');
        ghost.innerHTML = btn.innerHTML;
        ghost.classList.remove('hidden');
        btn.classList.add('dragging-source');
        AudioFX.playSnap();
      }
      if (local.isDragging) {
        var ghostEl = $('drag-ghost');
        ghostEl.style.left = e.clientX + 'px';
        ghostEl.style.top = e.clientY + 'px';
        var hovered = hitTestTrail(e.clientX, e.clientY);
        var legalDrag = Rules.getDrawnLegalTrails(gameState);
        TRAIL_KEYS.forEach(function (tk) {
          var el = $('trail-' + tk);
          var ok = legalDrag.indexOf(tk) !== -1;
          el.classList.toggle('drop-valid', ok);
          el.classList.toggle('drop-invalid', !ok && hovered === tk);
        });
      }
    });
    function endDrag(e, canceled) {
      if (!local || local.pointerId !== e.pointerId) return;
      var ds = local;
      local = null;
      var ghostRect = ds.isDragging ? $('drag-ghost').getBoundingClientRect() : null;
      $('drag-ghost').classList.add('hidden');
      btn.classList.remove('dragging-source');
      clearTrailDropHighlights();
      if (canceled) return;
      if (ds.isDragging) {
        var hitTrail = hitTestTrail(e.clientX, e.clientY);
        if (hitTrail) handlePlaceDrawn(hitTrail, ghostRect);
      } else {
        pulseDrawnReminder();
        var legalTap = Rules.getDrawnLegalTrails(gameState);
        if (legalTap.length === 0) setStatus("Doesn't match any trail — click Stock for the next card.", 'alert');
        else setStatus('Tap or drag the drawn card onto a glowing trail (' + legalTap.map(trailName).join(', ') + '), or tap Stock to pass it.', 'alert');
      }
    }
    btn.addEventListener('pointerup', function (e) { endDrag(e, false); });
    btn.addEventListener('pointercancel', function (e) { endDrag(e, true); });
  }

  /* ===================== GAMEPLAY ACTIONS ===================== */
  function attemptPlayCard(colIdx, trailKey, sourceEl) {
    if (!gameState || gameState.status !== 'playing') return;
    var res = Rules.playCard(gameState, colIdx, trailKey);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      if (sourceEl) {
        sourceEl.classList.remove('shake');
        void sourceEl.offsetWidth;
        sourceEl.classList.add('shake');
      }
      return;
    }

    activeHint = null;
    gameOverCompassGrace = false;
    if (res.usedCompass) {
      AudioFX.playCompass();
      spinCompassPowerUp();
    } else {
      AudioFX.playMatch(res.streak, res.sameSuit);
    }

    spawnScorePopup(trailKey, '+' + res.pointsEarned + (res.sameSuit ? ' Suit!' : '') + (res.streak >= 3 ? ' ×' + res.streak : ''));
    if (res.tokensCollected && res.tokensCollected.length) {
      AudioFX.playCompass();
      spinCompassPowerUp();
      setStatus('Golden Compass Token collected! +' + res.tokensCollected.length + ' Compass Wild');
      setStatus('Golden Compass Token unlocked! +' + res.tokensCollected.length + ' Compass Wild and +' + (50 * res.tokensCollected.length) + ' bonus.');
    }

    var trailLabel = trailName(trailKey);
    var msg = 'Played ' + Rules.formatCard(res.card) + ' onto ' + trailLabel + ' (+' + res.pointsEarned + ' pts' + (res.sameSuit ? ', +5 suit match' : '') + ').';
    setStatus(msg);

    if (trainingCtrl && trainingCtrl.isActive()) {
      trainingCtrl.handleAction('play', { colIdx: colIdx, trailKey: trailKey, usedCompass: res.usedCompass });
    }

    renderGame();

    if (res.status === 'won' || res.status === 'lost') {
      handleRoundComplete(res.status);
    } else if (res.usedCompass) {
      narrate('compass');
    } else if (res.streak >= 5 && res.streak % 5 === 0) {
      narrate('streak');
    }
    if (res.status !== 'won' && res.status !== 'lost') maybeNarrateMidRoundFact();
  }

  function handleStockDraw() {
    if (!gameState || gameState.status !== 'playing') return;
    if (drawnFlightBusy) return;
    if (outOfMovesShown) return;
    var stockRect = $('stock-pile').getBoundingClientRect();
    var res = Rules.drawFromStock(gameState);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      maybeShowOutOfMoves();
      return;
    }
    activeHint = null;
    if (res.recycled) {
      if (AudioFX.playRiffle) AudioFX.playRiffle();
      else AudioFX.playStock();
      setStatus('Stock recycled! ' + res.stockLeft + ' passed card' + (res.stockLeft === 1 ? '' : 's') + ' turned back over. Recycles left: ' + res.recyclesLeft + '. Tap Stock to flip the next card.');
      renderGame();
      maybeShowOutOfMoves();
      return;
    }
    AudioFX.playStock();
    if (!res.card) {
      var tail = res.canRecycle
        ? ' Tap Stock to recycle your passed cards (' + res.recyclesLeft + ' left).'
        : (res.status === 'lost' ? '' : ' Keep playing from the board.');
      setStatus('Passed ' + Rules.formatCard(res.passed) + ' to the discard pile. Stock is empty.' + tail);
      renderGame();
      if (res.status === 'lost') handleRoundComplete('lost');
      else maybeShowOutOfMoves();
      return;
    }
    var drawnLegal = Rules.getDrawnLegalTrails(gameState);
    var advice = drawnLegal.length
      ? ' It matches ' + drawnLegal.map(trailName).join(', ') + '. Tap or drag it onto a glowing trail, or tap Stock again to pass.'
      : " It doesn't match any trail — tap Stock again for the next card.";
    if (res.passed) {
      setStatus('Passed ' + Rules.formatCard(res.passed) + ' to the discard pile and drew ' + Rules.formatCard(res.card) + '.' + advice);
    } else {
      setStatus('Drew ' + Rules.formatCard(res.card) + '.' + advice);
    }

    if (trainingCtrl && trainingCtrl.isActive()) {
      trainingCtrl.handleAction('stock', {});
    }

    renderGame();
    var spot = $('drawn-card');
    var dest = spot.getBoundingClientRect();
    var face = spot.innerHTML;
    if (!motionReduced() && Element.prototype.animate && dest.width > 0) {
      drawnFlightBusy = true;
      spot.classList.add('deal-pending');
      flyCardClone(face, stockRect, dest, { flip: true, duration: 440, bow: 22 }, function () {
        spot.classList.remove('deal-pending');
        drawnFlightBusy = false;
        if (AudioFX.playFlip) AudioFX.playFlip();
      });
    }
    if (res.status === 'lost') {
      handleRoundComplete('lost');
    } else {
      maybeShowOutOfMoves();
    }
  }

  /* Drawn-card placement flight. The clone lives on #deal-fx-layer (above the dock),
     the previous trail top stays visible underneath, and the new top is revealed in
     the same frame the clone is removed, so there is never an empty/blink frame. */
  var drawnPlaceFlight = null;
  var drawnPlaceInternalRender = false;

  function cancelDrawnPlaceFlight() {
    var f = drawnPlaceFlight;
    if (!f) return;
    drawnPlaceFlight = null;
    try { if (f.anim) f.anim.cancel(); } catch (e) {}
    if (f.clone && f.clone.parentNode) f.clone.parentNode.removeChild(f.clone);
    drawnFlightBusy = false;
  }

  function handlePlaceDrawn(trailKey, dragRect) {
    if (!gameState || gameState.status !== 'playing' || !gameState.drawnCard) return false;
    if (drawnFlightBusy) return false;
    var drawnEl = $('drawn-card');
    var fromRect = (dragRect && dragRect.width > 0) ? dragRect : drawnEl.getBoundingClientRect();
    var face = drawnEl.innerHTML;
    var trailCardEl = $('trail-' + trailKey + '-card');
    var prevHtml = trailCardEl ? trailCardEl.innerHTML : '';
    var res = Rules.placeDrawnCard(gameState, trailKey);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      [drawnEl, $('trail-' + trailKey)].forEach(function (el) {
        if (!el) return;
        el.classList.remove('shake');
        void el.offsetWidth;
        el.classList.add('shake');
        setTimeout(function () { el.classList.remove('shake'); }, 420);
      });
      maybeShowOutOfMoves();
      return false;
    }
    activeHint = null;
    gameOverCompassGrace = false;
    if (res.usedCompass) {
      AudioFX.playCompass();
      spinCompassPowerUp();
    } else {
      AudioFX.playStock();
    }
    setStatus('Placed ' + Rules.formatCard(res.card) + ' onto ' + trailName(trailKey) + ' Trail (streak reset)' + (res.usedCompass ? ' with a Compass Wild.' : '.'));

    if (trainingCtrl && trainingCtrl.isActive()) {
      trainingCtrl.handleAction('place-drawn', { trailKey: trailKey });
    }

    drawnPlaceInternalRender = true;
    try { renderGame(); } finally { drawnPlaceInternalRender = false; }

    trailCardEl = $('trail-' + trailKey + '-card');
    var animate = !motionReduced() && !!Element.prototype.animate && fromRect.width > 0 && trailCardEl;
    if (animate) {
      var newHtml = trailCardEl.innerHTML;
      var toRect = trailCardEl.getBoundingClientRect();
      if (true) {
        // Drop highlights scale the trail up 1.04 and ease back over ~150ms; aim at the
        // settled position so the clone lands exactly on the real trail card.
        var settleBtn = $('trail-' + trailKey);
        var savedTransition = settleBtn.style.transition;
        var savedTransform = settleBtn.style.transform;
        settleBtn.style.transition = 'none';
        var hoverLift = false;
        try { hoverLift = settleBtn.matches(':hover') || !!dragRect; } catch (e) {}
        settleBtn.style.transform = hoverLift ? 'translateY(-2px)' : 'none';
        toRect = trailCardEl.getBoundingClientRect();
        settleBtn.style.transform = savedTransform;
        settleBtn.style.transition = savedTransition;
      }
      if (toRect.width > 0) {
        // Keep the previous trail top visible underneath the incoming card.
        trailCardEl.innerHTML = prevHtml;
        var clone = makeFxCard(face, fromRect, 'is-flying drawn-place-flight');
        var fc = rectCenter(fromRect);
        var tc = rectCenter(toRect);
        var dx = tc.x - fc.x;
        var dy = tc.y - fc.y;
        var sx = toRect.width / (fromRect.width || toRect.width);
        var sy = toRect.height / (fromRect.height || toRect.height);
        var frames = arcFrames(dx, dy, 12, 0, 6, 1);
        frames[2] = { transform: t3(dx, dy, 0, sx, sy), offset: 1 };
        var anim = clone.animate(frames, {
          duration: 340,
          easing: 'cubic-bezier(.22, 1, .36, 1)',
          fill: 'both'
        });
        var flight = { clone: clone, anim: anim, trailKey: trailKey };
        drawnPlaceFlight = flight;
        drawnFlightBusy = true;
        var land = function () {
          if (drawnPlaceFlight !== flight) return;
          drawnPlaceFlight = null;
          // Same frame: reveal the new trail top, then drop the clone that covers it.
          var liveEl = $('trail-' + trailKey + '-card');
          if (liveEl) {
            var live = liveEl.getBoundingClientRect();
            var cur = clone.getBoundingClientRect();
            if (live.width > 0 && (Math.abs(live.left - cur.left) > 0.5 || Math.abs(live.top - cur.top) > 0.5 || Math.abs(live.width - cur.width) > 0.5 || Math.abs(live.height - cur.height) > 0.5)) {
              try { anim.cancel(); } catch (e) {}
              clone.style.transform = 'none';
              clone.style.left = live.left + 'px';
              clone.style.top = live.top + 'px';
              clone.style.width = live.width + 'px';
              clone.style.height = live.height + 'px';
            }
          }
          var el = $('trail-' + trailKey + '-card');
          if (el) el.innerHTML = newHtml;
          if (clone.parentNode) clone.parentNode.removeChild(clone);
          drawnFlightBusy = false;
          if (AudioFX.playSnap) AudioFX.playSnap();
        };
        anim.finished.then(land).catch(function () { land(); });
      }
    }
    if (res.status === 'won' || res.status === 'lost') {
      handleRoundComplete(res.status);
    }
    return true;
  }

  function handleToggleCompass() {
    if (!gameState || gameState.status !== 'playing') return;
    var res = Rules.toggleCompass(gameState);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      return;
    }
    activeHint = null;
    if (res.armed) {
      AudioFX.playCompass();
      setStatus('Compass Wild ready: tap any open card to play it onto any trail (tap Compass Wild again to cancel).', 'compass-ready');
    } else {
      setStatus('Compass Wild canceled.');
    }
    renderGame();
  }

  var HINT_COST = 15;

  function handleHint() {
    if (!gameState || gameState.status !== 'playing') return;
    var inTraining = !!(trainingCtrl && trainingCtrl.isActive());
    var chargedLabel = '';
    if (!inTraining && !activeHint) {
      var prof = getCurrentProfile();
      if (gameState.score >= HINT_COST) {
        gameState.score -= HINT_COST;
        chargedLabel = ' (-' + HINT_COST + ' pts)';
      } else if (prof && prof.points >= HINT_COST) {
        prof.points -= HINT_COST;
        saveCurrentState();
        chargedLabel = ' (-' + HINT_COST + ' pts)';
      } else {
        AudioFX.playInvalid();
        setStatus('Need ' + HINT_COST + ' points for a hint.', 'alert');
        renderGame();
        return;
      }
    }
    var hint = Rules.getBestHint(gameState);
    activeHint = hint;
    if ((hint.type === 'play' || hint.type === 'place-drawn') && hint.trailKey) {
      gameState.selectedTrail = hint.trailKey;
    }
    AudioFX.playSnap();
    setStatus('Hint' + chargedLabel + ': ' + hint.reason, 'hint-active');

    if (inTraining) {
      trainingCtrl.handleAction('hint', {});
    }
    renderGame();
  }

  function applyReshuffleNow(animated) {
    var nextLayout = Layouts.pickLayout(gameState.layoutId || lastLayoutId);
    var res = Rules.reshuffleTableau(gameState, null, nextLayout);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      isReshuffling = false;
      dealSequenceActive = false;
      revealPendingCards();
      return false;
    }
    activeHint = null;
    dealInternalRender = true;
    try { renderGame(); } finally { dealInternalRender = false; }
    lastLayoutId = gameState.layoutId;
    setStatus('Reshuffled into ' + Layouts.getLayout(gameState.layoutId).name + '!');
    narrate('reshuffle');
    if (animated === false) {
      revealPendingCards();
      isReshuffling = false;
      dealSequenceActive = false;
    } else {
      playDealIntro({ trails: false });
    }
    return true;
  }

  /* Reshuffle: gather remaining tableau cards into the stock along curved arcs,
     settle, then riffle + redeal (handled by playDealIntro). */
  function handleReshuffle() {
    if (!gameState || gameState.status !== 'playing') return;
    if (isReshuffling || dealSequenceActive) {
      // Spam-click mid-animation: cancel cleanly. If the reshuffle was already
      // applied (deal phase), just reveal the finished board. If still gathering,
      // the old board returns untouched and this click does nothing further.
      cancelDealSequence();
      return;
    }
    if (!(gameState.reshufflesLeft > 0) || Rules.getCardsLeft(gameState) === 0) {
      AudioFX.playInvalid();
      setStatus(!(gameState.reshufflesLeft > 0) ? 'No reshuffles left this round.' : 'No cards left to reshuffle.', 'alert');
      return;
    }
    if (motionReduced() || !Element.prototype.animate) {
      applyReshuffleNow(false);
      return;
    }
    shuffleToken++;
    var token = shuffleToken;
    dealSequenceActive = true;
    isReshuffling = true;
    document.body.classList.add('is-dealing');

    var cards = [].slice.call(document.querySelectorAll('#tableau .card-el'));
    // ONE read pass.
    var stockRect = $('stock-pile').getBoundingClientRect();
    var sc = rectCenter(stockRect);
    var snaps = cards.map(function (el) { return { el: el, rect: el.getBoundingClientRect(), html: el.innerHTML }; });

    var DUR = 340;
    var STAGGER = cards.length > 1 ? Math.min(16, 260 / (cards.length - 1)) : 0;
    var clones = [];
    snaps.forEach(function (s, idx) {
      var clone = makeFxCard(s.html, s.rect, 'is-flying');
      clone.style.zIndex = String(20 + idx);
      clones.push(clone);
      // Hide the real card on the same frame the clone appears (same synchronous task).
      s.el.classList.add('deal-pending');
    });
    var last = null;
    snaps.forEach(function (s, idx) {
      var c = rectCenter(s.rect);
      var dx = sc.x - c.x, dy = sc.y - c.y;
      var bow = (idx % 2 === 0 ? -1 : 1) * Math.min(40, Math.max(14, Math.abs(dx) * 0.14));
      var endScale = stockRect.width / (s.rect.width || stockRect.width);
      var frames = arcFrames(dx, dy, bow, 0, (idx % 2 === 0 ? -9 : 9), 1);
      frames[2] = { transform: t3(dx, dy, (idx % 3 - 1) * 2, endScale), offset: 1 };
      last = trackAnim(clones[idx].animate(frames, {
        duration: DUR,
        delay: idx * STAGGER,
        easing: 'cubic-bezier(.4,.05,.2,1)',
        fill: 'both'
      }));
    });
    if (AudioFX.playGather) AudioFX.playGather();

    var gatherMs = DUR + Math.max(0, cards.length - 1) * STAGGER;
    dealLater(function () {
      // Landed on the stock: keep the gathered pile visible through the settle so the
      // cards never blink out; the riffle (playDealIntro) replaces them on its first frame.
      var stock = $('stock-pile');
      if (stock.animate) {
        trackAnim(stock.animate([
          { transform: 'translate3d(0,0,0) scale(1)' },
          { transform: 'translate3d(0,2px,0) scale(0.96, 0.94)', offset: 0.45 },
          { transform: 'translate3d(0,0,0) scale(1)' }
        ], { duration: 160, easing: 'ease-out' }));
      }
      dealLater(function () {
        if (!gameState || gameState.status !== 'playing') {
          cancelDealSequence();
          return;
        }
        applyReshuffleNow(true);
      }, 150, token);
    }, gatherMs, token);
  }
  function handleUndo() {
    if (!gameState || gameState.status !== 'playing') return;
    var res = Rules.undoMove(gameState);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      return;
    }
    activeHint = null;
    AudioFX.playUndo();
    setStatus('Move undone. ' + res.undosLeft + ' undo' + (res.undosLeft === 1 ? '' : 's') + ' remaining this round.');
    renderGame();
  }

  /* ---------- Out of Moves / Game Over ---------- */
  var outOfMovesShown = false;
  var lossRecorded = false;
  var gameOverFromStore = false;
  var gameOverCompassGrace = false;

  function maybeShowOutOfMoves() {
    if (!gameState || gameState.status !== 'playing') return false;
    if (gameState.isTraining) return false;
    if (!$('game-screen').classList.contains('active')) return false;
    if (!Rules.isOutOfMoves(gameState)) return false;
    if (gameOverCompassGrace && gameState.compasses > 0) return false;
    if (outOfMovesShown) return true;
    showGameOverModal();
    return true;
  }

  function showGameOverModal() {
    if (!gameState) return;
    outOfMovesShown = true;
    handleRoundComplete('stuck');
  }

  function recordLossOnce() {
    if (!gameState || gameState.isTraining || lossRecorded) return;
    lossRecorded = true;
    var prof = getCurrentProfile();
    Storage.applyRoundLoss(prof, {
      cardsCleared: gameState.cardsCleared,
      compassesRemaining: gameState.compasses
    });
    persistStore();
  }

  function handleRoundComplete(outcome) {
    if (!gameState) return;
    var prof = getCurrentProfile();
    var isWin = outcome === 'won';

    var summary = null;
    if (!gameState.isTraining) {
      if (isWin) {
        summary = Storage.applyRoundWin(prof, {
          winPayout: gameState.winPayout,
          roundScore: gameState.score,
          maxStreak: gameState.maxStreak,
          cardsCleared: gameState.cardsCleared,
          compassesRemaining: gameState.compasses
        });
      } else if (outcome === 'abandoned' && !lossRecorded) {
        lossRecorded = true;
        summary = Storage.applyRoundLoss(prof, {
          cardsCleared: gameState.cardsCleared,
          compassesRemaining: gameState.compasses
        });
      }
      if (isWin) {
        var cur = prof.tourStage || 0;
        if (cur < 20) prof.tourStage = cur + 1;
      }
      persistStore();
    }

    if (isWin) AudioFX.playWin();
    else AudioFX.playLoss();

    if (isWin && !gameState.isTraining) {
      // Grand victory: conquering the 7th Wonder (Christ the Redeemer) or the win that completes all 7.
      var grandWin = gameState.wonderId === 'christ-redeemer' ||
        (prof.wins === 7 && (prof.unlockedWonders || []).length >= 7);
      narrate(grandWin ? 'grand-victory' : 'victory');
    }

    $('result-emblem').textContent = isWin ? '⛰' : '🚫';
    $('result-title').textContent = isWin ? 'Summit Reached!' : (outcome === 'stuck' ? 'Out of Moves — Round Lost' : 'Game Over — Out of Moves');
    if (outcome === 'abandoned') $('result-title').textContent = 'Round Ended';
    $('result-subtitle').textContent = isWin
      ? (gameState.isTraining ? 'Training board cleared!' : 'You conquered ' + Wonders.getWonderById(gameState.wonderId).name + '!')
      : (outcome === 'abandoned'
        ? 'You ended this round early. Abandoned rounds award 0 points.'
        : 'No trail matches are left, Stock is finished, and both Stock recycles are used. Lost rounds award 0 points — choose what to do next.');
    $('modal-result').classList.toggle('is-gameover', !isWin);

    var stockBonus = gameState.stock.length * 5;
    $('result-breakdown').innerHTML =
      '<div class="result-row">Round Score<strong>' + gameState.score + '</strong></div>' +
      '<div class="result-row">Cards Cleared<strong>' + gameState.cardsCleared + ' / ' + (gameState.board ? gameState.board.filter(function (sl) { return !sl.token; }).length : 36) + '</strong></div>' +
      (gameState.tokensCollected ? '<div class="result-row">Golden Compass Tokens<strong>+' + gameState.tokensCollected + ' Compass Wild</strong></div>' : '') +
      (gameState.bigBoardBonus ? '<div class="result-row">Big Board Clear Bonus<strong>+' + gameState.bigBoardBonus + '</strong></div>' : '') +
      '<div class="result-row">Stock Bonus (' + gameState.stock.length + '×5)<strong>+' + (isWin ? stockBonus : 0) + '</strong></div>' +
      '<div class="result-row">Total Payout<strong>+' + (isWin && !gameState.isTraining ? gameState.winPayout : 0) + ' pts</strong></div>' +
      (isWin ? '' : '<div class="result-row result-banked">Total Banked Points<strong>' + (prof ? prof.points : 0) + ' pts</strong></div>');

    var unlockBanner = $('result-unlock-banner');
    if (isWin && summary && summary.newlyUnlockedWonder) {
      unlockBanner.textContent = '✨ New Wonder Unlocked: ' + summary.newlyUnlockedWonder.name + ' (' + summary.newlyUnlockedWonder.country + ')!';
      unlockBanner.classList.remove('hidden');
      prof.selectedWonder = summary.newlyUnlockedWonder.id;
      persistStore();
    } else if (summary && summary.earnedCompasses > 0) {
      unlockBanner.textContent = '🧭 Earned +' + summary.earnedCompasses + ' Compass Wild from clearing 30 cards!';
      unlockBanner.classList.remove('hidden');
    } else {
      unlockBanner.classList.add('hidden');
    }

    var nextStage = prof.tourStage || 0;
    var nextLabel = nextStage === 0 ? 'Classic Columns' : ('Sculpted ' + nextStage + ' · ' + Layouts.getSculptedLevel(nextStage).name);
    $('btn-result-next').textContent = isWin ? ('Next: ' + nextLabel) : 'Retry Level';
    $('btn-result-shop').textContent = isWin ? 'Visit Shop' : 'Visit Store';
    $('btn-result-home').textContent = 'Return to Menu';
    var reshBtn = $('btn-result-reshuffle');
    var compBtn = $('btn-result-compass');
    if (reshBtn) {
      reshBtn.classList.toggle('hidden', isWin);
      var canResh = !isWin && gameState.status === 'playing' && gameState.reshufflesLeft > 0 && Rules.getCardsLeft(gameState) > 0;
      reshBtn.disabled = !canResh;
      reshBtn.textContent = 'Reshuffle Board (' + (gameState.reshufflesLeft || 0) + ')';
    }
    if (compBtn) {
      var canComp = !isWin && gameState.status === 'playing' && gameState.compasses > 0;
      compBtn.classList.toggle('hidden', !canComp);
      compBtn.textContent = 'Use Compass Wild (' + (gameState.compasses || 0) + ')';
    }
    if (!isWin) outOfMovesShown = true;

    openModal('modal-result');
  }

  /* Score popups render inside the center slot of the top HUD bar (never over the tableau). */
  function spawnScorePopup(trailKey, text) {
    var slot = $('hud-feedback') || $('fx-layer');
    if (!slot) return;
    var prev = slot.querySelectorAll('.score-pop');
    for (var i = 0; i < prev.length; i++) prev[i].remove();
    var pop = document.createElement('div');
    pop.className = 'score-pop';
    pop.textContent = text;
    slot.appendChild(pop);
    slot.classList.add('score-showing');
    setTimeout(function () {
      pop.remove();
      if (!slot.querySelector('.score-pop')) slot.classList.remove('score-showing');
    }, 1150);
  }

  /* ===================== TRAINING UI & ANIMATED FINGER POINTER ===================== */
  function renderTrainingUI() {
    var banner = $('training-banner');
    if (!trainingCtrl || !trainingCtrl.isActive()) {
      banner.classList.add('hidden');
      hideTrainingPointer();
      return;
    }

    banner.classList.remove('hidden');
    if (trainingCtrl.isCompleted()) {
      $('training-step-badge').textContent = 'Complete';
      $('training-title').textContent = 'Training Complete — Ready for the Summit!';
      $('training-instruction').textContent = 'You mastered ±1 matching, Ace–King wrapping, drag-and-drop trails, Stock draws, Compass Wilds, and Smart Hints.';
      $('training-complete-actions').classList.remove('hidden');
      hideTrainingPointer();
      return;
    }

    var step = trainingCtrl.getCurrentStep();
    $('training-step-badge').textContent = 'Step ' + step.stepNum + ' of ' + trainingCtrl.getTotalSteps();
    $('training-title').textContent = step.title;
    $('training-instruction').textContent = (step.expectAction === 'stock' && step.drawn && gameState && gameState.drawnCard && step.placeInstruction)
      ? step.placeInstruction
      : step.instruction;
    $('training-complete-actions').classList.add('hidden');

    requestAnimationFrame(function () { positionTrainingPointer(step); });
  }

  function resolvePointerTarget(spec) {
    if (!spec) return null;
    if (spec.type === 'col') {
      var colEl = document.querySelector('.tableau-col[data-col="' + spec.colIdx + '"] .card-el.exposed');
      return colEl;
    }
    if (spec.type === 'trail') {
      var tk = spec.trailKey === 'selected' ? gameState.selectedTrail : spec.trailKey;
      return $('trail-' + tk);
    }
    if (spec.type === 'selector') {
      return document.querySelector(spec.selector);
    }
    return null;
  }

  function positionTrainingPointer(step) {
    var ptr = $('training-pointer');
    if (!step) { hideTrainingPointer(); return; }

    var fromSpec = (step.pointerArmedFrom && gameState.compassArmed) ? step.pointerArmedFrom : step.pointerFrom;
    var toSpec = (step.pointerArmedTo && gameState.compassArmed) ? step.pointerArmedTo : step.pointerTo;
    if (step.expectAction === 'stock' && step.drawn && gameState && gameState.drawnCard) {
      fromSpec = step.placePointerFrom || fromSpec;
      toSpec = step.placePointerTo || toSpec;
    }

    var fromEl = resolvePointerTarget(fromSpec);
    var toEl = resolvePointerTarget(toSpec);
    if (!fromEl || !toEl) {
      hideTrainingPointer();
      return;
    }

    var r1 = fromEl.getBoundingClientRect();
    var r2 = toEl.getBoundingClientRect();
    var x1 = Math.round(r1.left + r1.width * 0.5 - 18);
    var y1 = Math.round(r1.top + r1.height * 0.55 - 10);
    var x2 = Math.round(r2.left + r2.width * 0.5 - 18);
    var y2 = Math.round(r2.top + r2.height * 0.55 - 10);

    ptr.style.setProperty('--ptr-x1', x1 + 'px');
    ptr.style.setProperty('--ptr-y1', y1 + 'px');
    ptr.style.setProperty('--ptr-x2', x2 + 'px');
    ptr.style.setProperty('--ptr-y2', y2 + 'px');
    ptr.classList.remove('hidden');
  }

  function hideTrainingPointer() {
    $('training-pointer').classList.add('hidden');
  }

  /* ===================== COLLECTION MODAL ===================== */
  function openCollectionModal(initialTab) {
    if (Decks.preloadAllDeckBacks) Decks.preloadAllDeckBacks();
    renderCollection();
    if (initialTab) switchCollectionTab(initialTab);
    openModal('modal-collection');
  }

  function switchCollectionTab(tabId) {
    document.querySelectorAll('#modal-collection .tab-btn').forEach(function (btn) {
      var active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('#modal-collection .tab-panel').forEach(function (panel) {
      panel.classList.toggle('hidden', panel.id !== tabId);
      panel.classList.toggle('active', panel.id === tabId);
    });
  }


  function openShop() {
    if (Decks.preloadAllDeckBacks) Decks.preloadAllDeckBacks();
    closeGameMenu();
    renderShop();
    openModal('modal-shop');
  }


  /* ---------- Collector's Deck Store: large flippable 3D preview (back <-> court face) ---------- */
  var deckFlipState = {};
  function deckShowcaseMarkup(d, sampleCard) {
    var flipped = !!deckFlipState[d.id];
    return '<div class="deck-showcase' + (flipped ? ' is-flipped' : '') + '" data-deck="' + d.id + '">' +
        '<button class="deck-flip-stage" type="button" data-flip-deck="' + d.id + '" aria-pressed="' + (flipped ? 'true' : 'false') + '" aria-label="Flip the ' + d.name + ' preview to see the ' + (flipped ? 'collector back' : 'face card') + '">' +
          '<span class="deck-flip-inner">' +
            '<span class="deck-flip-face deck-flip-back">' + Decks.renderCardBackSVG(d) + '</span>' +
            '<span class="deck-flip-face deck-flip-front">' + Decks.renderCardFaceSVG(sampleCard, d) + '</span>' +
          '</span>' +
        '</button>' +
        '<button class="deck-flip-pill" type="button" data-flip-deck="' + d.id + '" aria-label="Flip ' + d.name + ' preview"><span class="deck-flip-icon" aria-hidden="true">&#8635;</span> <span class="deck-flip-label">' + (flipped ? 'Back' : 'Flip') + '</span></button>' +
      '</div>';
  }
  function bindDeckFlipButtons(container) {
    if (!container) return;
    container.querySelectorAll('[data-flip-deck]').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var id = btn.getAttribute('data-flip-deck');
        deckFlipState[id] = !deckFlipState[id];
        var flipped = !!deckFlipState[id];
        // Sync every showcase of this deck (Shop + Collection) without re-rendering.
        document.querySelectorAll('.deck-showcase[data-deck="' + id + '"]').forEach(function (sc) {
          sc.classList.toggle('is-flipped', flipped);
          var stage = sc.querySelector('.deck-flip-stage');
          if (stage) stage.setAttribute('aria-pressed', flipped ? 'true' : 'false');
          var lab = sc.querySelector('.deck-flip-label');
          if (lab) lab.textContent = flipped ? 'Back' : 'Flip';
        });
        if (AudioFX.playFlip) AudioFX.playFlip();
      });
    });
  }
  function preloadAllBacksLazily() {
    if (!Decks.preloadAllDeckBacks) return;
    if (window.requestIdleCallback) window.requestIdleCallback(function () { Decks.preloadAllDeckBacks(); }, { timeout: 2500 });
    else setTimeout(function () { Decks.preloadAllDeckBacks(); }, 600);
  }

  function renderShop() {
    var prof = getCurrentProfile();
    Storage.ensureUpgrades(prof);
    $('shop-points').textContent = String(prof.points);
    $('shop-compasses').textContent = String(prof.compasses);
    var list = $('shop-upgrade-list');
    list.innerHTML = '';
    Storage.getUpgradeCatalog().forEach(function (item) {
      var level = item.consumable ? 0 : (prof.upgrades[item.id] || 0);
      var maxed = !item.consumable && level >= item.maxLevel;
      var price = item.consumable ? item.prices[0] : item.prices[Math.min(level, item.prices.length - 1)];
      var desc = item.consumable ? item.desc : item.desc[Math.min(level, item.desc.length - 1)];
      if (maxed) desc = item.desc[item.desc.length - 1];
      var row = document.createElement('div');
      row.className = 'shop-upgrade';
      row.innerHTML =
        '<div class="shop-upgrade-copy"><strong>' + item.name + '</strong>' +
        '<span>' + desc + '</span>' +
        (item.consumable ? '' : '<small>Level ' + level + ' / ' + item.maxLevel + '</small>') +
        '</div>' +
        '<button class="btn btn-sm ' + (maxed ? 'btn-secondary' : 'btn-primary') + '" type="button" data-upgrade="' + item.id + '" ' + (maxed || prof.points < price ? 'disabled' : '') + '>' +
        (maxed ? 'MAXED' : (price + ' pts')) + '</button>';
      var btn = row.querySelector('button');
      btn.addEventListener('click', function () { purchaseUpgrade(item.id); });
      list.appendChild(row);
    });

    var grid = $('shop-decks-grid');
    grid.innerHTML = '';
    var sampleCard = { id: 'KS', rank: 13, suit: 'S', faceUp: true };
    Decks.DECKS.forEach(function (d) {
      var unlocked = prof.unlockedDecks.indexOf(d.id) !== -1;
      var equipped = prof.equippedDeck === d.id;
      var canAfford = prof.points >= d.price;
      var card = document.createElement('div');
      card.className = 'deck-card' + (equipped ? ' equipped' : '');
      card.innerHTML =
        deckShowcaseMarkup(d, sampleCard) +
        '<h3 class="deck-name">' + d.name + '</h3>' +
        '<button class="btn btn-sm ' + (equipped ? 'btn-primary' : 'btn-secondary') + '" type="button" ' + ((!unlocked && !canAfford) ? 'disabled' : '') + '>' +
          (equipped ? 'Equipped' : (unlocked ? 'Equip Deck' : 'Unlock — ' + d.price + ' pts')) +
        '</button>';
      card.querySelector('button.btn').addEventListener('click', function () {
        var res = Storage.unlockDeck(prof, d.id);
        if (res.ok) {
          if (AudioFX.playShop) AudioFX.playShop();
          persistStore();
          renderShop();
          renderCollection();
          if (gameState) renderGame();
          renderHome();
        }
      });
      grid.appendChild(card);
    });
    bindDeckFlipButtons(grid);
  }

  function purchaseUpgrade(id) {
    var prof = getCurrentProfile();
    var before = Storage.upgradeEffects(prof);
    var beforeLevel = (prof.upgrades && prof.upgrades[id]) || 0;
    var res = Storage.buyUpgrade(prof, id);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      return;
    }
    if (AudioFX.playShop) AudioFX.playShop();
    else AudioFX.playWin();
    if (gameState && gameState.status === 'playing') {
      if (id === 'compassWild') gameState.compasses += 1;
      var after = Storage.upgradeEffects(prof);
      if (id === 'extraReshuffles') gameState.reshufflesLeft += Math.max(0, after.reshuffles - before.reshuffles);
      if (id === 'extraUndos') gameState.undosLeft += Math.max(0, after.undos - before.undos);
      if (id === 'compassPouch') gameState.compasses += Math.max(0, after.bonusCompasses - before.bonusCompasses);
      if (id === 'suitMastery') gameState.suitBonus = after.suitBonus;
      if (id === 'goldenStreak') gameState.streakBonus = after.streakBonus;
      if (id === 'summitPayout') gameState.payoutMultiplier = after.payoutMultiplier;
    } else if (id === 'compassWild' && gameState) {
      gameState.compasses += 1;
    }
    persistStore();
    renderShop();
    renderCollection();
    if (gameState) renderGame();
    renderHome();
    setStatus(id === 'compassWild' ? 'Compass Wild added!' : 'Upgrade purchased!');
  }

  function renderCollection() {
    var prof = getCurrentProfile();
    $('collection-points').textContent = String(prof.points);
    $('collection-compasses').textContent = String(prof.compasses);
    $('shop-compass-progress').textContent = prof.compassProgress + ' / 30';
    $('shop-compass-bar').style.width = Math.round((prof.compassProgress / 30) * 100) + '%';
    $('btn-buy-compass').disabled = prof.points < Storage.COMPASS_PRICE;

    // 7 Wonders
    var wGrid = $('wonders-grid');
    wGrid.innerHTML = '';
    Wonders.WONDERS.forEach(function (w, idx) {
      var unlocked = prof.unlockedWonders.indexOf(w.id) !== -1;
      var selected = prof.selectedWonder === w.id;
      var card = document.createElement('div');
      card.className = 'wonder-card' + (unlocked ? '' : ' locked') + (selected ? ' selected' : '');
      card.innerHTML =
        '<div class="wonder-thumb" style="background-image:url(' + w.image + ')">' +
          '<span class="wonder-order-tag">#' + (idx + 1) + ' · ' + w.country + '</span>' +
        '</div>' +
        '<div class="wonder-info">' +
          '<h3>' + w.name + '</h3>' +
          '<p>' + w.subtitle + '</p>' +
          '<button class="btn btn-sm ' + (selected ? 'btn-primary' : 'btn-secondary') + '" type="button" ' + (unlocked ? '' : 'disabled') + '>' +
            (selected ? 'Active Board' : (unlocked ? 'Travel Here' : 'Beat Wonder #' + idx + ' to Unlock')) +
          '</button>' +
        '</div>';

      if (unlocked) {
        card.querySelector('button').addEventListener('click', function () {
          prof.selectedWonder = w.id;
          persistStore();
          if (gameState) {
            gameState.wonderId = w.id;
            renderGame();
          } else {
            renderHome();
          }
          renderCollection();
        });
      }
      wGrid.appendChild(card);
    });

    // 8 Card Decks
    var dGrid = $('decks-grid');
    dGrid.innerHTML = '';
    var sampleCard = { id: 'KS', rank: 13, suit: 'S', faceUp: true };
    Decks.DECKS.forEach(function (d) {
      var unlocked = prof.unlockedDecks.indexOf(d.id) !== -1;
      var equipped = prof.equippedDeck === d.id;
      var canAfford = prof.points >= d.price;
      var card = document.createElement('div');
      card.className = 'deck-card' + (equipped ? ' equipped' : '');
      card.innerHTML =
        deckShowcaseMarkup(d, sampleCard) +
        '<h3 class="deck-name">' + d.name + '</h3>' +
        '<p class="deck-tagline">' + d.tagline + '</p>' +
        '<button class="btn btn-sm ' + (equipped ? 'btn-primary' : 'btn-secondary') + '" type="button" ' + ((!unlocked && !canAfford) ? 'disabled' : '') + '>' +
          (equipped ? 'Equipped' : (unlocked ? 'Equip Deck' : 'Unlock — ' + d.price + ' pts')) +
        '</button>';

      card.querySelector('button.btn').addEventListener('click', function () {
        var res = Storage.unlockDeck(prof, d.id);
        if (res.ok) {
          AudioFX.playCompass();
          persistStore();
          renderCollection();
          if (gameState) renderGame();
          renderHome();
        }
      });
      dGrid.appendChild(card);
    });
    bindDeckFlipButtons(dGrid);
  }

  /* ===================== DEVELOPER MODE (NON-DESTRUCTIVE SANDBOX) ===================== */
  function toggleDevMode() {
    if (!devModeActive) {
      devModeActive = true;
      devSandboxProfile = Storage.createDevSandboxProfile(getRealProfile());
      $('dev-panel').classList.remove('hidden');
      renderDevPanel();
      renderHome();
      if (gameState) renderGame();
    } else {
      $('dev-panel').classList.toggle('hidden');
      renderDevPanel();
    }
  }

  function exitDevMode() {
    devModeActive = false;
    devSandboxProfile = null;
    $('dev-panel').classList.add('hidden');
    applyPreferences();
    if (gameState) {
      var realP = getRealProfile();
      if (realP.unlockedWonders.indexOf(gameState.wonderId) === -1) {
        gameState.wonderId = realP.selectedWonder;
      }
      renderGame();
    }
    renderHome();
  }

  function renderDevPanel() {
    if (!devModeActive || !devSandboxProfile) return;
    var wList = $('dev-wonders-list');
    wList.innerHTML = '';
    Wonders.WONDERS.forEach(function (w) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dev-chip' + (devSandboxProfile.selectedWonder === w.id ? ' active' : '');
      btn.textContent = (w.index + 1) + '. ' + w.name;
      btn.addEventListener('click', function () {
        devSandboxProfile.selectedWonder = w.id;
        if (gameState) {
          gameState.wonderId = w.id;
          renderGame();
        } else {
          startRound({ wonderId: w.id });
        }
        renderDevPanel();
      });
      wList.appendChild(btn);
    });

    var dList = $('dev-decks-list');
    dList.innerHTML = '';
    Decks.DECKS.forEach(function (d) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dev-chip' + (devSandboxProfile.equippedDeck === d.id ? ' active' : '');
      btn.textContent = d.name;
      btn.addEventListener('click', function () {
        devSandboxProfile.equippedDeck = d.id;
        if (gameState) renderGame();
        renderDevPanel();
      });
      dList.appendChild(btn);
    });
  }

  /* ===================== MODALS ===================== */

  var HOW_TO_PLAY_SEEN_KEY = 'suitSummit_seenHowToPlay_v1';

  function markHowToPlaySeen() {
    try { localStorage.setItem(HOW_TO_PLAY_SEEN_KEY, '1'); } catch (e) {}
  }

  function maybeShowFirstVisitHowToPlay() {
    var seen = false;
    try { seen = localStorage.getItem(HOW_TO_PLAY_SEEN_KEY) === '1'; } catch (e) { seen = false; }
    if (seen) return;
    openModal('modal-rules');
    markHowToPlaySeen();
    var gotIt = document.querySelector('#modal-rules .btn-close-modal[data-close="modal-rules"].btn-secondary');
    if (gotIt) setTimeout(function () { try { gotIt.focus(); } catch (e) {} }, 30);
  }

  function syncModalNavButtons() {
    var inGame = $('game-screen').classList.contains('active');
    document.querySelectorAll('[data-return-menu]').forEach(function (btn) {
      btn.classList.toggle('hidden', !inGame);
    });
  }

  /* Return to the opening title screen, keeping the active save (Continue stays ready). */
  function returnToMenu() {
    closeGameMenu();
    document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(function (m) {
      m.classList.add('hidden');
    });
    if (trainingCtrl && trainingCtrl.isActive && trainingCtrl.isActive()) trainingCtrl.stop();
    if ($('training-banner')) $('training-banner').classList.add('hidden');
    hideTrainingPointer();
    if (gameState && gameState.status !== 'won' && outOfMovesShown && !gameState.isTraining) recordLossOnce();
    outOfMovesShown = false;
    gameOverFromStore = false;
    showScreen('home');
  }

  function openModal(id) {
    syncModalNavButtons();
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (m) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m];
    });
  }

  /* ===================== KEYBOARD & GAMEPAD CONTROLS ===================== */
  function initKeyboard() {
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleDevMode();
        return;
      }
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(function (m) {
          m.classList.add('hidden');
        });
        closeGameMenu();
        return;
      }
      if (!$('game-screen').classList.contains('active') || !gameState || gameState.status !== 'playing') return;
      if (document.querySelector('.modal-backdrop:not(.hidden)')) return;

      var k = e.key.toLowerCase();
      if (k >= '1' && k <= '6') {
        var col = parseInt(k, 10) - 1;
        gamepadFocusCol = col;
        var btn = document.querySelector('.tableau-col[data-col="' + col + '"] .card-el.exposed');
        attemptPlayCard(col, gameState.selectedTrail, btn);
      } else if (k === 'n' || k === 'e' || k === 's' || k === 'w') {
        var letterTrail = ({ n: 'north', e: 'east', s: 'south', w: 'west' })[k];
        if (gameState.drawnCard) {
          handlePlaceDrawn(letterTrail);
          return;
        }
        gameState.selectedTrail = letterTrail;
        AudioFX.playSnap();
        renderGame();
      } else if (k === 'tab') {
        e.preventDefault();
        cycleTrail(e.shiftKey ? -1 : 1);
        AudioFX.playSnap();
        renderGame();
      } else if (k === ' ') {
        e.preventDefault();
        handleStockDraw();
      } else if (k === 'c') {
        handleToggleCompass();
      } else if (k === 'h') {
        handleHint();
      } else if (k === 'u') {
        handleUndo();
      } else if (k === 'arrowleft') {
        gamepadFocusCol = (gamepadFocusCol + Math.max(1, gameState.columns.length) - 1) % Math.max(1, gameState.columns.length);
        renderGame();
      } else if (k === 'arrowright') {
        gamepadFocusCol = (gamepadFocusCol + 1) % Math.max(1, gameState.columns.length);
        renderGame();
      } else if (k === 'enter') {
        var curBtn = document.querySelector('.card-el.exposed[data-col="' + gamepadFocusCol + '"]');
        attemptPlayCard(gamepadFocusCol, gameState.selectedTrail, curBtn);
      }
    });
  }

  function initGamepad() {
    if (!navigator.getGamepads) return;
    var prevButtons = [];
    var lastMoveTime = 0;

    function poll() {
      var pads = navigator.getGamepads();
      var pad = pads && pads[0];
      if (pad && $('game-screen').classList.contains('active') && gameState && gameState.status === 'playing') {
        var now = performance.now();
        var axisX = pad.axes[0] || 0;
        var leftPressed = axisX < -0.5 || (pad.buttons[14] && pad.buttons[14].pressed);
        var rightPressed = axisX > 0.5 || (pad.buttons[15] && pad.buttons[15].pressed);
        if ((leftPressed || rightPressed) && now - lastMoveTime > 190) {
          gamepadFocusCol = leftPressed ? (gamepadFocusCol + Math.max(1, gameState.columns.length) - 1) % Math.max(1, gameState.columns.length) : (gamepadFocusCol + 1) % Math.max(1, gameState.columns.length);
          lastMoveTime = now;
          renderGame();
        }
        function justPressed(idx) {
          return pad.buttons[idx] && pad.buttons[idx].pressed && !prevButtons[idx];
        }
        if (justPressed(0)) {
          var btn = document.querySelector('.card-el.exposed[data-col="' + gamepadFocusCol + '"]');
          if (gameState.drawnCard && !Rules.canPlayCardOnTrail(gameState, gamepadFocusCol, gameState.selectedTrail)) {
            handlePlaceDrawn(gameState.selectedTrail);
          } else {
            attemptPlayCard(gamepadFocusCol, gameState.selectedTrail, btn);
          }
        }
        if (justPressed(1)) handleToggleCompass();
        if (justPressed(2)) {
          cycleTrail(1);
          AudioFX.playSnap();
          renderGame();
        }
        if (justPressed(3)) handleStockDraw();
        if (justPressed(4)) handleUndo();
        if (justPressed(5)) handleHint();

        prevButtons = pad.buttons.map(function (b) { return !!b.pressed; });
      }
      requestAnimationFrame(poll);
    }
    requestAnimationFrame(poll);
  }

  /* ===================== WIRE EVENTS ===================== */
  function openGameMenu() {
    $('game-menu').classList.remove('hidden');
    $('btn-menu').setAttribute('aria-expanded', 'true');
  }

  function closeGameMenu() {
    $('game-menu').classList.add('hidden');
    $('btn-menu').setAttribute('aria-expanded', 'false');
  }

  function bindEvents() {
    $('btn-play-summit').addEventListener('click', function () { startRound({ tourStage: getCurrentProfile().tourStage || 0 }); });
    if ($('btn-new-game')) $('btn-new-game').addEventListener('click', openNewGameModal);
    if ($('btn-saves-new')) $('btn-saves-new').addEventListener('click', openNewGameModal);
    if ($('btn-new-game-start')) $('btn-new-game-start').addEventListener('click', function () { startNewGame($('new-game-name').value); });
    if ($('btn-new-game-quick')) $('btn-new-game-quick').addEventListener('click', function () { startNewGame(''); });
    if ($('new-game-name')) $('new-game-name').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); startNewGame($('new-game-name').value); }
    });
    if ($('btn-select-level')) $('btn-select-level').addEventListener('click', openLevelModal);
    if ($('btn-level-play')) $('btn-level-play').addEventListener('click', playSelectedLevel);
    if ($('btn-saved-games')) $('btn-saved-games').addEventListener('click', function () { renderSaveList(); openModal('modal-saves'); });
    if ($('btn-delete-save-yes')) $('btn-delete-save-yes').addEventListener('click', confirmDeleteSave);
    if ($('btn-title-decks')) $('btn-title-decks').addEventListener('click', openDeckStore);
    if ($('btn-title-music')) $('btn-title-music').addEventListener('click', function () {
      var prefs = getCurrentProfile().prefs;
      prefs.musicEnabled = prefs.musicEnabled === false;
      applyPreferences();
      if (prefs.musicEnabled) AudioFX.tryPlayMusic();
      persistStore();
      renderTitleMenu();
    });
    initTitleNavigation();
    $('btn-home-training').addEventListener('click', function () { startRound({ training: true }); });
    $('btn-home-collection').addEventListener('click', function () { openCollectionModal('tab-wonders'); });
    $('btn-home-rules').addEventListener('click', function () { openModal('modal-rules'); });
    $('btn-home-settings').addEventListener('click', function () { openModal('modal-settings'); });
    $('btn-home-dev').addEventListener('click', toggleDevMode);

    $('btn-menu').addEventListener('click', openGameMenu);
    $('btn-menu-close').addEventListener('click', closeGameMenu);
    $('game-menu').addEventListener('click', function (e) {
      if (e.target === $('game-menu')) closeGameMenu();
    });

    $('btn-back-home').addEventListener('click', function () { returnToMenu(); });
    if ($('btn-top-return-menu')) $('btn-top-return-menu').addEventListener('click', function () { returnToMenu(); });
    document.querySelectorAll('[data-return-menu]').forEach(function (btn) {
      btn.addEventListener('click', function () { returnToMenu(); });
    });
    $('btn-wonder-picker').addEventListener('click', function () { closeGameMenu(); openCollectionModal('tab-wonders'); });
    $('btn-game-training').addEventListener('click', function () { closeGameMenu(); startRound({ training: true }); });
    $('btn-game-collection').addEventListener('click', function () { closeGameMenu(); openCollectionModal('tab-decks'); });
    if ($('btn-game-shop')) $('btn-game-shop').addEventListener('click', openShop);
    if ($('btn-result-shop')) $('btn-result-shop').addEventListener('click', function () {
      gameOverFromStore = outOfMovesShown && gameState && gameState.status !== 'won';
      closeModal('modal-result');
      openShop();
    });
    document.querySelectorAll('#modal-shop [data-close="modal-shop"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!gameOverFromStore) return;
        gameOverFromStore = false;
        setTimeout(function () {
          if (!gameState || !$('game-screen').classList.contains('active')) return;
          if (gameState.status === 'lost' && (gameState.compasses > 0 || gameState.reshufflesLeft > 0)) {
            gameState.status = 'playing';
          }
          if (gameState.status !== 'playing') return;
          if (Rules.isOutOfMoves(gameState)) {
            outOfMovesShown = false;
            maybeShowOutOfMoves();
          } else {
            outOfMovesShown = false;
            renderGame();
          }
        }, 30);
      });
    });
    document.querySelectorAll('#modal-shop [data-shop-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#modal-shop [data-shop-tab]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        $('shop-upgrades').classList.toggle('hidden', btn.dataset.shopTab !== 'shop-upgrades');
        $('shop-upgrades').classList.toggle('active', btn.dataset.shopTab === 'shop-upgrades');
        $('shop-decks').classList.toggle('hidden', btn.dataset.shopTab !== 'shop-decks');
        $('shop-decks').classList.toggle('active', btn.dataset.shopTab === 'shop-decks');
      });
    });
    $('btn-game-rules').addEventListener('click', function () { closeGameMenu(); openModal('modal-rules'); });
    $('btn-game-settings').addEventListener('click', function () { closeGameMenu(); openModal('modal-settings'); });
    $('btn-game-dev').addEventListener('click', function () { closeGameMenu(); toggleDevMode(); });

    TRAIL_KEYS.forEach(function (tk) {
      $('trail-' + tk).addEventListener('click', function () {
        if (!gameState) return;
        if (gameState.drawnCard && gameState.status === 'playing') {
          handlePlaceDrawn(tk);
          return;
        }
        gameState.selectedTrail = tk;
        AudioFX.playSnap();
        renderGame();
      });
    });

    $('stock-pile').addEventListener('click', handleStockDraw);
    bindDrawnCardDrag();
    window.addEventListener('resize', positionDrawnSpot);
    $('btn-compass').addEventListener('click', handleToggleCompass);
    $('btn-hint').addEventListener('click', handleHint);
    $('btn-undo').addEventListener('click', handleUndo);
    $('btn-reshuffle').addEventListener('click', handleReshuffle);
    $('btn-end-round').addEventListener('click', function () {
      closeGameMenu();
      if (gameState && gameState.status === 'playing') openModal('modal-confirm-end');
    });

    $('btn-confirm-end-yes').addEventListener('click', function () {
      closeModal('modal-confirm-end');
      if (gameState && gameState.status === 'playing') {
        gameState.status = 'abandoned';
        handleRoundComplete('abandoned');
      }
    });

    $('btn-result-next').addEventListener('click', function () {
      closeModal('modal-result');
      outOfMovesShown = false;
      if (gameState && gameState.status !== 'won' && !gameState.isTraining) recordLossOnce();
      startRound({ wonderId: getCurrentProfile().selectedWonder, tourStage: getCurrentProfile().tourStage || 0 });
    });
    $('btn-result-reshuffle').addEventListener('click', function () {
      if (!gameState || gameState.status !== 'playing' || !(gameState.reshufflesLeft > 0)) return;
      closeModal('modal-result');
      outOfMovesShown = false;
      gameOverCompassGrace = false;
      handleReshuffle();
    });
    $('btn-result-compass').addEventListener('click', function () {
      if (!gameState || gameState.status !== 'playing' || !(gameState.compasses > 0)) return;
      closeModal('modal-result');
      outOfMovesShown = false;
      gameOverCompassGrace = true;
      if (!gameState.compassArmed) handleToggleCompass();
      setStatus('Compass Wild ready: tap any open board card, or the drawn card then a trail, to keep playing.', 'compass-ready');
    });
    ['level-select', 'menu-level-select'].forEach(function (id) {
      var sel = $(id);
      if (!sel) return;
      sel.addEventListener('change', function () {
        var stage = parseInt(sel.value, 10) || 0;
        var prof = getCurrentProfile();
        prof.tourStage = stage;
        persistStore();
        fillLevelSelects();
        selectedLevelStage = stage;
        renderLevelGrid();
        if (id === 'menu-level-select') {
          closeGameMenu();
          startRound({ tourStage: stage, wonderId: prof.selectedWonder });
        }
      });
    });
    $('btn-result-home').addEventListener('click', function () { returnToMenu(); });

    if ($('btn-master-reset')) {
      $('btn-master-reset').addEventListener('click', function () {
        openModal('modal-master-reset');
      });
    }
    if ($('btn-master-reset-yes')) {
      $('btn-master-reset-yes').addEventListener('click', function () {
        try {
          var doomed = [];
          for (var i = 0; i < localStorage.length; i++) {
            var key = localStorage.key(i);
            if (key && key.indexOf('suitSummit') === 0) doomed.push(key);
          }
          doomed.forEach(function (k) { localStorage.removeItem(k); });
        } catch (e) {}
        try { sessionStorage.clear(); } catch (e2) {}
        window.location.reload();
      });
    }

    // Training buttons
    $('btn-training-exit').addEventListener('click', function () {
      if (trainingCtrl) trainingCtrl.stop();
      returnToMenu();
    });
    $('btn-training-keep-playing').addEventListener('click', function () {
      if (trainingCtrl) trainingCtrl.stop();
      renderGame();
    });
    $('btn-training-real-game').addEventListener('click', function () {
      startRound({});
    });
    $('btn-rules-start-training').addEventListener('click', function () {
      closeModal('modal-rules');
      markHowToPlaySeen();
      startRound({ training: true });
    });

    // Collection tabs & compass purchase
    document.querySelectorAll('#modal-collection .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { switchCollectionTab(btn.dataset.tab); });
    });
    $('btn-buy-compass').addEventListener('click', function () {
      var prof = getCurrentProfile();
      var res = Storage.buyCompass(prof);
      if (res.ok) {
        AudioFX.playCompass();
        if (gameState) gameState.compasses += 1;
        persistStore();
        renderCollection();
        if (gameState) renderGame();
        renderHome();
      }
    });

    // Settings toggles
    if ($('btn-narration-toggle')) {
      $('btn-narration-toggle').addEventListener('click', function () {
        var prefs = getCurrentProfile().prefs;
        prefs.narrationEnabled = prefs.narrationEnabled === false;
        applyPreferences();
        persistStore();
      });
    }
    if ($('btn-music-toggle')) {
      $('btn-music-toggle').addEventListener('click', function () {
        var prefs = getCurrentProfile().prefs;
        prefs.musicEnabled = prefs.musicEnabled === false;
        applyPreferences();
        if (prefs.musicEnabled) AudioFX.tryPlayMusic();
        persistStore();
      });
    }
    if ($('btn-music-track')) {
      $('btn-music-track').addEventListener('click', function () {
        var prefs = getCurrentProfile().prefs;
        var next = AudioFX.cycleMusicTrack();
        prefs.musicTrack = next;
        applyPreferences();
        if (prefs.musicEnabled !== false) AudioFX.tryPlayMusic();
        persistStore();
      });
      document.addEventListener('suit-summit-track', function (e) {
        var prefs = getCurrentProfile().prefs;
        prefs.musicTrack = e.detail.index;
        var trackBtn = $('btn-music-track');
        if (trackBtn) trackBtn.textContent = musicTrackLabel(AudioFX.getMusicTrack ? AudioFX.getMusicTrack() : { index: e.detail.index, name: e.detail.name });
        persistStore();
      });
    }
    if ($('btn-hud-prev-track')) $('btn-hud-prev-track').addEventListener('click', function () { hudSkipTrack(-1); });
    if ($('btn-hud-next-track')) $('btn-hud-next-track').addEventListener('click', function () { hudSkipTrack(1); });
    if ($('hud-music-volume')) {
      $('hud-music-volume').addEventListener('input', function (e) {
        hudSetMusicVolume(parseInt(e.target.value, 10) || 0, false);
      });
      $('hud-music-volume').addEventListener('change', function (e) {
        hudSetMusicVolume(parseInt(e.target.value, 10) || 0, true);
      });
    }
    if ($('btn-hud-music-mute')) {
      $('btn-hud-music-mute').addEventListener('click', function () {
        var prefs = getCurrentProfile().prefs;
        var vol = typeof prefs.musicVolume === 'number' ? prefs.musicVolume : 0.35;
        var muted = prefs.musicEnabled === false || vol === 0;
        if (muted) {
          prefs.musicEnabled = true;
          if (vol === 0) prefs.musicVolume = hudLastAudibleVolume > 0 ? hudLastAudibleVolume : 0.35;
          applyPreferences();
          AudioFX.tryPlayMusic();
        } else {
          hudLastAudibleVolume = vol;
          prefs.musicEnabled = false;
          applyPreferences();
        }
        persistStore();
      });
    }
    document.addEventListener('suit-summit-track', function () {
      var prefs = getCurrentProfile().prefs;
      syncHudMusic(prefs.musicEnabled !== false, typeof prefs.musicVolume === 'number' ? prefs.musicVolume : 0.35);
    });

    if ($('pref-music')) {
      $('pref-music').addEventListener('change', function (e) {
        getCurrentProfile().prefs.musicEnabled = e.target.checked;
        applyPreferences();
        if (e.target.checked) AudioFX.tryPlayMusic();
        persistStore();
      });
    }
    if ($('pref-music-volume')) {
      $('pref-music-volume').addEventListener('input', function (e) {
        var v = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0)) / 100;
        getCurrentProfile().prefs.musicVolume = v;
        AudioFX.setMusicVolume(v);
        $('pref-music-volume-label').textContent = Math.round(v * 100) + '%';
        persistStore();
      });
    }

    $('pref-sound').addEventListener('change', function (e) {
      getCurrentProfile().prefs.soundEnabled = e.target.checked;
      applyPreferences();
      persistStore();
    });
    $('pref-reduced-motion').addEventListener('change', function (e) {
      getCurrentProfile().prefs.reducedMotion = e.target.checked;
      applyPreferences();
      persistStore();
    });
    $('pref-high-contrast').addEventListener('change', function (e) {
      getCurrentProfile().prefs.highContrast = e.target.checked;
      applyPreferences();
      persistStore();
    });

    // Rename Profile
    $('btn-rename-save').addEventListener('click', function () {
      var val = $('rename-input').value.trim();
      if (!val || !renameTargetId) return;
      var target = store.profiles.find(function (p) { return p.id === renameTargetId; });
      if (target) {
        target.name = val;
        if (devModeActive && devSandboxProfile && devSandboxProfile.id === target.id) {
          devSandboxProfile.name = val;
        }
        persistStore();
        renderHome();
        if (gameState) renderGame();
      }
      closeModal('modal-rename');
    });

    // Modal close buttons
    document.querySelectorAll('.btn-close-modal').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.dataset.close);
        if (btn.dataset.close === 'modal-rules') markHowToPlaySeen();
      });
    });

    // Dev Mode panel buttons
    $('btn-dev-close').addEventListener('click', function () { $('dev-panel').classList.add('hidden'); });
    $('btn-dev-exit').addEventListener('click', exitDevMode);
    $('btn-dev-points').addEventListener('click', function () {
      if (!devSandboxProfile) return;
      devSandboxProfile.points += 500;
      renderHome();
      if (gameState) renderGame();
      if (!$('modal-collection').classList.contains('hidden')) renderCollection();
    });
    $('btn-dev-compass').addEventListener('click', function () {
      if (!devSandboxProfile) return;
      devSandboxProfile.compasses += 3;
      if (gameState) gameState.compasses += 3;
      renderHome();
      if (gameState) renderGame();
    });
    $('btn-dev-training').addEventListener('click', function () {
      startRound({ training: true });
    });
    $('btn-dev-hint').addEventListener('click', function () {
      if (!gameState) startRound({});
      handleHint();
    });
    $('btn-dev-win').addEventListener('click', function () {
      if (!gameState) startRound({});
      gameState.columns = [[], [], [], [], [], []];
      gameState.cardsCleared = 36;
      gameState.score = Math.max(gameState.score, 260);
      gameState.status = 'won';
      gameState.winPayout = Rules.calculateWinPayout(gameState.score, gameState.stock.length);
      renderGame();
      handleRoundComplete('won');
    });
    $('btn-dev-loss').addEventListener('click', function () {
      if (!gameState) startRound({});
      gameState.stock = [];
      gameState.compasses = 0;
      gameState.status = 'lost';
      renderGame();
      handleRoundComplete('lost');
    });

    window.addEventListener('resize', function () {
      if (trainingCtrl && trainingCtrl.isActive() && !trainingCtrl.isCompleted()) {
        positionTrainingPointer(trainingCtrl.getCurrentStep());
      }
    });
  }

  // Expose debug handle for automated QA verification
  window.SuitSummitApp = {
    getState: function () { return gameState; },
    previewLayout: function (id) {
      if (!gameState) return null;
      var layout = Layouts.getLayout(id);
      var pool = [];
      gameState.columns.forEach(function (col) { col.forEach(function (card) { pool.push(card); }); });
      var counts = Layouts.proportionalCounts(pool.length, layout.counts);
      var idx = 0;
      gameState.columns = counts.map(function (n) {
        var col = [];
        for (var r = 0; r < n; r++) {
          var card = pool[idx++];
          card.faceUp = r === n - 1;
          col.push(card);
        }
        return col;
      });
      gameState.layoutId = layout.id;
      gameState.layoutCounts = layout.counts.slice();
      renderGame();
      return gameState.columns.map(function (c) { return c.length; });
    },
    render: function () { renderGame(); maybeShowOutOfMoves(); },
    showOutOfMoves: maybeShowOutOfMoves,
    getProfile: getCurrentProfile,
    isDevMode: function () { return devModeActive; }
  };

  AudioFX.initMusic();
  applyPreferences();
  if (Decks.preloadDeckBack) Decks.preloadDeckBack(currentDeckId());
  preloadAllBacksLazily();
  bindEvents();
  initKeyboard();
  initGamepad();
  showScreen('home');
  maybeShowFirstVisitHowToPlay();
})();
