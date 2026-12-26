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
    var track = prefs.musicTrack === 1 ? 1 : 0;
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
      trackBtn.textContent = '♫ ' + AudioFX.getMusicTrack().name;
    }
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
      applyWonderBackdrop(getCurrentProfile().selectedWonder, false);
      hideTrainingPointer();
      renderHome();
    } else if (gameState) {
      applyWonderBackdrop(gameState.wonderId, true);
    }
  }

  /* ===================== HOME SCREEN ===================== */
  function renderHome() {
    var activeProf = getCurrentProfile();
    var wonder = Wonders.getWonderById(activeProf.selectedWonder);
    $('btn-play-label').textContent = 'Climb ' + wonder.name;
    $('dev-home-badge').classList.toggle('hidden', !devModeActive);
    $('btn-home-dev').classList.toggle('dev-on', devModeActive);
    $('btn-game-dev').classList.toggle('dev-on', devModeActive);

    var grid = $('profile-grid');
    grid.innerHTML = '';

    store.profiles.forEach(function (realP) {
      var isActive = realP.id === store.activeProfileId;
      var displayP = (isActive && devModeActive && devSandboxProfile) ? devSandboxProfile : realP;
      var card = document.createElement('div');
      card.className = 'profile-card' + (isActive ? ' active' : '');
      card.setAttribute('role', 'listitem');
      card.setAttribute('tabindex', '0');
      card.dataset.profileId = realP.id;

      card.innerHTML =
        '<div class="profile-top">' +
          '<span class="profile-emblem">' + displayP.emblem + '</span>' +
          '<button class="profile-rename-btn" type="button" title="Rename profile" aria-label="Rename ' + escapeHtml(displayP.name) + '">✎</button>' +
        '</div>' +
        '<div class="profile-name">' + escapeHtml(displayP.name) + '</div>' +
        '<div class="profile-meta">' +
          '<div>Wins: <strong>' + displayP.wins + '</strong> · Pts: <strong>' + displayP.points + '</strong></div>' +
          '<div>Wonders: ' + displayP.unlockedWonders.length + '/7 · 🧭 ' + displayP.compasses + '</div>' +
        '</div>';

      card.addEventListener('click', function (e) {
        if (e.target.closest('.profile-rename-btn')) return;
        selectProfile(realP.id);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectProfile(realP.id);
        }
      });

      card.querySelector('.profile-rename-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        openRenameModal(realP.id);
      });

      grid.appendChild(card);
    });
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

  /* ===================== START ROUND & TRAINING ===================== */
  function startRound(opts) {
    var options = opts || {};
    var prof = getCurrentProfile();
    var wonderId = options.wonderId || prof.selectedWonder || 'great-wall';
    prof.selectedWonder = wonderId;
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
      var layout = Layouts.pickLayout(lastLayoutId);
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
    }

    dealAnimPending = false;
    gamepadFocusCol = 0;
    showScreen('game');
    renderGame();
    playDealIntro();

    if (trainingCtrl) {
      hideToast();
    } else {
      var shown = Layouts.getLayout(gameState.layoutId);
      setStatus('Layout: ' + shown.name);
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { hideToast(); toastTimer = null; }, 700);
    }
  }


  var shuffleToken = 0;
  var isReshuffling = false;
  var dealAnimations = [];

  function cancelDealAnimations() {
    dealAnimations.forEach(function (anim) {
      try { anim.cancel(); } catch (e) {}
    });
    dealAnimations = [];
  }

  function stockCenter() {
    var stock = $('stock-pile');
    var rect = stock.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function flyFromStock(el, idx, origin) {
    var rect = el.getBoundingClientRect();
    var dx = origin.x - (rect.left + rect.width / 2);
    var dy = origin.y - (rect.top + rect.height / 2);
    var anim = el.animate([
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(0.82) rotate(-10deg)', opacity: 0.35 },
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 }
    ], {
      duration: 240,
      delay: idx * 16,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards'
    });
    dealAnimations.push(anim);
    return anim;
  }

  function flipReveal(el, delay) {
    var anim = el.animate([
      { transform: 'perspective(600px) rotateY(90deg) scale(1.04)' },
      { transform: 'perspective(600px) rotateY(0deg) scale(1)' }
    ], {
      duration: 210,
      delay: delay,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards'
    });
    dealAnimations.push(anim);
  }

  function pulseStock() {
    var stock = $('stock-pile');
    if (!stock || !stock.animate) return;
    var anim = stock.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(0.93) translateY(2px)' },
      { transform: 'scale(1.05) translateY(-2px)' },
      { transform: 'scale(1)' }
    ], { duration: 180, easing: 'ease-out' });
    dealAnimations.push(anim);
  }

  function playDealIntro() {
    var prof = getCurrentProfile();
    var reduced = prof.prefs && prof.prefs.reducedMotion;
    var overlay = $('shuffle-overlay');
    shuffleToken++;
    cancelDealAnimations();
    document.body.classList.remove('is-shuffling');
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.classList.remove('shuffling', 'dealing');
      overlay.innerHTML = '';
    }
    if (reduced || !Element.prototype.animate) {
      isReshuffling = false;
      return;
    }
    var origin = stockCenter();
    pulseStock();
    if (AudioFX.playDeal) AudioFX.playDeal();

    var cols = [];
    document.querySelectorAll('#tableau .tableau-col').forEach(function (col) {
      cols.push([].slice.call(col.querySelectorAll('.card-el')));
    });
    var maxRows = 0;
    cols.forEach(function (cards) { if (cards.length > maxRows) maxRows = cards.length; });
    var sequence = [];
    for (var row = 0; row < maxRows; row++) {
      for (var c = 0; c < cols.length; c++) {
        if (cols[c][row]) sequence.push({ el: cols[c][row], flip: row === cols[c].length - 1 });
      }
    }
    ['north', 'east', 'south', 'west'].forEach(function (tk) {
      var wrap = $('trail-' + tk + '-card');
      if (wrap) sequence.push({ el: wrap, flip: true });
    });

    sequence.forEach(function (item, idx) {
      flyFromStock(item.el, idx, origin);
      if (item.flip) flipReveal(item.el, idx * 16 + 240);
    });
  }

  /* ===================== GAME RENDERING ===================== */
  function renderGame() {
    if (!gameState) return;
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
    $('hud-cards-left').textContent = String(Rules.getCardsLeft(gameState));
    $('hud-points').textContent = String(prof.points);
    $('hud-compass-progress').textContent = prof.compassProgress + '/30';
    $('btn-game-dev').classList.toggle('dev-on', devModeActive);

    // Tableau: 6 columns x 6, vertically fanned
    var tableau = $('tableau');
    tableau.innerHTML = '';
    var step = trainingCtrl && trainingCtrl.isActive() ? trainingCtrl.getCurrentStep() : null;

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

    // Stock Pile
    var stockVisual = $('stock-card-visual');
    var stockBtn = $('stock-pile');
    if (gameState.stock.length > 0) {
      stockVisual.innerHTML = Decks.renderCardBackSVG(deckId);
      stockBtn.disabled = gameState.status !== 'playing';
    } else {
      stockVisual.innerHTML = '<div class="stock-empty-label">Empty</div>';
      stockBtn.disabled = true;
    }
    $('stock-count-badge').textContent = String(gameState.stock.length);
    stockBtn.classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'stock'));
    stockBtn.classList.toggle('training-highlight', !!(step && step.highlightElement === '#stock-pile'));

    // Four Compass Trails
    TRAIL_KEYS.forEach(function (tk) {
      var top = Rules.getTrailTop(gameState, tk);
      $('trail-' + tk + '-card').innerHTML = top ? Decks.renderCardFaceSVG(top, deckId) : '';
      $('trail-' + tk).setAttribute('aria-label', trailName(tk) + ' Trail: ' + Rules.formatCard(top));
      $('trail-' + tk).classList.toggle('selected', gameState.selectedTrail === tk);
      $('trail-' + tk).classList.toggle('hint-glow', !!(activeHint && activeHint.type === 'play' && activeHint.trailKey === tk));
      $('trail-' + tk).classList.toggle('training-highlight', !!(step && step.highlightTrail === tk));
    });

    // Dock compass needle points at the active direction
    var dockCompass = $('dock-compass');
    if (dockCompass) {
      var needleDeg = { north: 0, east: 90, south: 180, west: 270 };
      var needle = dockCompass.querySelector('.dock-compass-needle');
      if (needle) needle.style.transform = 'rotate(' + (needleDeg[gameState.selectedTrail] || 0) + 'deg)';
      dockCompass.setAttribute('data-dir', gameState.selectedTrail);
      dockCompass.classList.toggle('has-wild', gameState.compasses > 0);
      dockCompass.setAttribute('aria-label', 'Compass pointing ' + trailName(gameState.selectedTrail) + '. Tap to switch direction');
    }

    // Action Buttons
    $('compass-count').textContent = String(gameState.compasses);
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
    if (layoutLabel) layoutLabel.textContent = 'Layout: ' + Layouts.getLayout(gameState.layoutId || 'classic').name;
    var shopLabel = $('menu-shop-label');
    if (shopLabel) shopLabel.textContent = 'Shop · ' + prof.points + ' pts';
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
    if (res.usedCompass) {
      AudioFX.playCompass();
    } else {
      AudioFX.playMatch(res.streak, res.sameSuit);
    }

    spawnScorePopup(trailKey, '+' + res.pointsEarned + (res.sameSuit ? ' Suit!' : '') + (res.streak >= 3 ? ' ×' + res.streak : ''));

    var trailLabel = trailName(trailKey);
    var msg = 'Played ' + Rules.formatCard(res.card) + ' onto ' + trailLabel + ' (+' + res.pointsEarned + ' pts' + (res.sameSuit ? ', +5 suit match' : '') + ').';
    setStatus(msg);

    if (trainingCtrl && trainingCtrl.isActive()) {
      trainingCtrl.handleAction('play', { colIdx: colIdx, trailKey: trailKey, usedCompass: res.usedCompass });
    }

    renderGame();

    if (res.status === 'won' || res.status === 'lost') {
      handleRoundComplete(res.status);
    }
  }

  function handleStockDraw() {
    if (!gameState || gameState.status !== 'playing') return;
    var res = Rules.drawFromStock(gameState, gameState.selectedTrail);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      return;
    }
    activeHint = null;
    AudioFX.playStock();
    var trailLabel = trailName(res.trailKey);
    setStatus('Drew ' + Rules.formatCard(res.card) + ' onto ' + trailLabel + ' Trail (streak reset).');

    if (trainingCtrl && trainingCtrl.isActive()) {
      trainingCtrl.handleAction('stock', {});
    }

    renderGame();
    if (res.status === 'lost') {
      handleRoundComplete('lost');
    }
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
      setStatus('Compass ready: tap any exposed card to play it as a wild match (tap Compass again to cancel).', 'compass-ready');
    } else {
      setStatus('Compass canceled.');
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
    if (hint.type === 'play' && hint.trailKey) {
      gameState.selectedTrail = hint.trailKey;
    }
    AudioFX.playSnap();
    setStatus('Hint' + chargedLabel + ': ' + hint.reason, 'hint-active');

    if (inTraining) {
      trainingCtrl.handleAction('hint', {});
    }
    renderGame();
  }

  function applyReshuffleNow() {
    var nextLayout = Layouts.pickLayout(gameState.layoutId || lastLayoutId);
    var res = Rules.reshuffleTableau(gameState, null, nextLayout);
    if (!res.ok) {
      AudioFX.playInvalid();
      setStatus(res.reason, 'alert');
      isReshuffling = false;
      return false;
    }
    activeHint = null;
    renderGame();
    lastLayoutId = gameState.layoutId;
    setStatus('Reshuffled into ' + Layouts.getLayout(gameState.layoutId).name + '!');
    playDealIntro();
    isReshuffling = false;
    return true;
  }

  function handleReshuffle() {
    if (isReshuffling) return;
    if (!gameState || gameState.status !== 'playing') return;
    if (!(gameState.reshufflesLeft > 0) || Rules.getCardsLeft(gameState) === 0) {
      AudioFX.playInvalid();
      setStatus(!(gameState.reshufflesLeft > 0) ? 'No reshuffles left this round.' : 'No cards left to reshuffle.', 'alert');
      return;
    }
    var prof = getCurrentProfile();
    var reduced = prof.prefs && prof.prefs.reducedMotion;
    if (reduced || !Element.prototype.animate) {
      applyReshuffleNow();
      return;
    }
    isReshuffling = true;
    cancelDealAnimations();
    var origin = stockCenter();
    var cards = [].slice.call(document.querySelectorAll('#tableau .card-el'));
    cards.forEach(function (el, idx) {
      var rect = el.getBoundingClientRect();
      var dx = origin.x - (rect.left + rect.width / 2);
      var dy = origin.y - (rect.top + rect.height / 2);
      var anim = el.animate([
        { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(0.75) rotate(8deg)', opacity: 0.85 }
      ], {
        duration: 200,
        delay: idx * 6,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards'
      });
      dealAnimations.push(anim);
    });
    var gatherMs = 200 + Math.max(0, cards.length - 1) * 6;
    setTimeout(function () {
      var stock = $('stock-pile');
      if (stock && stock.animate) {
        dealAnimations.push(stock.animate([
          { transform: 'rotate(0deg) translateX(0)' },
          { transform: 'rotate(-7deg) translateX(-5px)' },
          { transform: 'rotate(6deg) translateX(5px)' },
          { transform: 'rotate(-4deg) translateX(-3px)' },
          { transform: 'rotate(0deg) translateX(0)' }
        ], { duration: 240, easing: 'ease-in-out' }));
      }
      if (AudioFX.shuffle) AudioFX.shuffle();
    }, gatherMs);
    setTimeout(function () {
      if (!gameState || gameState.status !== 'playing') {
        isReshuffling = false;
        return;
      }
      applyReshuffleNow();
    }, gatherMs + 240);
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
      } else {
        summary = Storage.applyRoundLoss(prof, {
          cardsCleared: gameState.cardsCleared,
          compassesRemaining: gameState.compasses
        });
      }
      persistStore();
    }

    if (isWin) AudioFX.playWin();
    else AudioFX.playLoss();

    $('result-emblem').textContent = isWin ? '⛰' : '🌙';
    $('result-title').textContent = isWin ? 'Summit Reached!' : 'Trail Ended';
    $('result-subtitle').textContent = isWin
      ? (gameState.isTraining ? 'Training board cleared!' : 'You conquered ' + Wonders.getWonderById(gameState.wonderId).name + '!')
      : 'No legal moves, Stock cards, or Compasses remain. Abandoned or lost rounds award 0 points.';

    var stockBonus = gameState.stock.length * 5;
    $('result-breakdown').innerHTML =
      '<div class="result-row">Round Score<strong>' + gameState.score + '</strong></div>' +
      '<div class="result-row">Cards Cleared<strong>' + gameState.cardsCleared + ' / 36</strong></div>' +
      '<div class="result-row">Stock Bonus (' + gameState.stock.length + '×5)<strong>+' + (isWin ? stockBonus : 0) + '</strong></div>' +
      '<div class="result-row">Total Payout<strong>+' + (isWin && !gameState.isTraining ? gameState.winPayout : 0) + ' pts</strong></div>';

    var unlockBanner = $('result-unlock-banner');
    if (isWin && summary && summary.newlyUnlockedWonder) {
      unlockBanner.textContent = '✨ New Wonder Unlocked: ' + summary.newlyUnlockedWonder.name + ' (' + summary.newlyUnlockedWonder.country + ')!';
      unlockBanner.classList.remove('hidden');
      prof.selectedWonder = summary.newlyUnlockedWonder.id;
      persistStore();
    } else if (summary && summary.earnedCompasses > 0) {
      unlockBanner.textContent = '🧭 Earned +' + summary.earnedCompasses + ' Compass from clearing 30 cards!';
      unlockBanner.classList.remove('hidden');
    } else {
      unlockBanner.classList.add('hidden');
    }

    $('btn-result-next').textContent = isWin
      ? ('Climb ' + Wonders.getWonderById(prof.selectedWonder).name)
      : 'Try Again';

    openModal('modal-result');
  }

  function spawnScorePopup(trailKey, text) {
    var trailEl = $('trail-' + trailKey);
    if (!trailEl) return;
    var rect = trailEl.getBoundingClientRect();
    var pop = document.createElement('div');
    pop.className = 'score-pop';
    pop.textContent = text;
    pop.style.left = (rect.left + rect.width / 2) + 'px';
    pop.style.top = (rect.top + 12) + 'px';
    $('fx-layer').appendChild(pop);
    setTimeout(function () { pop.remove(); }, 1000);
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
      $('training-instruction').textContent = 'You mastered ±1 matching, Ace–King wrapping, drag-and-drop trails, Stock draws, Compass wilds, and Smart Hints.';
      $('training-complete-actions').classList.remove('hidden');
      hideTrainingPointer();
      return;
    }

    var step = trainingCtrl.getCurrentStep();
    $('training-step-badge').textContent = 'Step ' + step.stepNum + ' of ' + trainingCtrl.getTotalSteps();
    $('training-title').textContent = step.title;
    $('training-instruction').textContent = step.instruction;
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
    closeGameMenu();
    renderShop();
    openModal('modal-shop');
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
        '<div class="deck-preview-pair">' +
          '<div class="deck-mini-card">' + Decks.renderCardFaceSVG(sampleCard, d) + '</div>' +
          '<div class="deck-mini-card">' + Decks.renderCardBackSVG(d) + '</div>' +
        '</div>' +
        '<h3 class="deck-name">' + d.name + '</h3>' +
        '<button class="btn btn-sm ' + (equipped ? 'btn-primary' : 'btn-secondary') + '" type="button" ' + ((!unlocked && !canAfford) ? 'disabled' : '') + '>' +
          (equipped ? 'Equipped' : (unlocked ? 'Equip Deck' : 'Unlock — ' + d.price + ' pts')) +
        '</button>';
      card.querySelector('button').addEventListener('click', function () {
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
    setStatus(id === 'compassWild' ? 'Compass wild added!' : 'Upgrade purchased!');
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
        '<div class="deck-preview-pair">' +
          '<div class="deck-mini-card">' + Decks.renderCardFaceSVG(sampleCard, d) + '</div>' +
          '<div class="deck-mini-card">' + Decks.renderCardBackSVG(d) + '</div>' +
        '</div>' +
        '<h3 class="deck-name">' + d.name + '</h3>' +
        '<p class="deck-tagline">' + d.tagline + '</p>' +
        '<button class="btn btn-sm ' + (equipped ? 'btn-primary' : 'btn-secondary') + '" type="button" ' + ((!unlocked && !canAfford) ? 'disabled' : '') + '>' +
          (equipped ? 'Equipped' : (unlocked ? 'Equip Deck' : 'Unlock — ' + d.price + ' pts')) +
        '</button>';

      card.querySelector('button').addEventListener('click', function () {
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

  function openModal(id) {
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
        gameState.selectedTrail = ({ n: 'north', e: 'east', s: 'south', w: 'west' })[k];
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
        gamepadFocusCol = (gamepadFocusCol + 5) % 6;
        renderGame();
      } else if (k === 'arrowright') {
        gamepadFocusCol = (gamepadFocusCol + 1) % 6;
        renderGame();
      } else if (k === 'enter') {
        var curBtn = document.querySelector('.tableau-col[data-col="' + gamepadFocusCol + '"] .card-el.exposed');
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
          gamepadFocusCol = leftPressed ? (gamepadFocusCol + 5) % 6 : (gamepadFocusCol + 1) % 6;
          lastMoveTime = now;
          renderGame();
        }
        function justPressed(idx) {
          return pad.buttons[idx] && pad.buttons[idx].pressed && !prevButtons[idx];
        }
        if (justPressed(0)) {
          var btn = document.querySelector('.tableau-col[data-col="' + gamepadFocusCol + '"] .card-el.exposed');
          attemptPlayCard(gamepadFocusCol, gameState.selectedTrail, btn);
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
    $('btn-play-summit').addEventListener('click', function () { startRound({}); });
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

    $('btn-back-home').addEventListener('click', function () { closeGameMenu(); showScreen('home'); });
    $('btn-wonder-picker').addEventListener('click', function () { closeGameMenu(); openCollectionModal('tab-wonders'); });
    $('btn-game-training').addEventListener('click', function () { closeGameMenu(); startRound({ training: true }); });
    $('btn-game-collection').addEventListener('click', function () { closeGameMenu(); openCollectionModal('tab-decks'); });
    if ($('btn-game-shop')) $('btn-game-shop').addEventListener('click', openShop);
    if ($('btn-result-shop')) $('btn-result-shop').addEventListener('click', function () { closeModal('modal-result'); openShop(); });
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
        gameState.selectedTrail = tk;
        AudioFX.playSnap();
        renderGame();
      });
    });

    $('dock-compass').addEventListener('click', function () {
      if (!gameState) return;
      cycleTrail(1);
      AudioFX.playSnap();
      renderGame();
    });

    $('stock-pile').addEventListener('click', handleStockDraw);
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
        handleRoundComplete('lost');
      }
    });

    $('btn-result-next').addEventListener('click', function () {
      closeModal('modal-result');
      startRound({ wonderId: getCurrentProfile().selectedWonder });
    });
    $('btn-result-home').addEventListener('click', function () {
      closeModal('modal-result');
      showScreen('home');
    });

    // Training buttons
    $('btn-training-exit').addEventListener('click', function () {
      if (trainingCtrl) trainingCtrl.stop();
      renderGame();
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
        if (trackBtn) trackBtn.textContent = '♫ ' + e.detail.name;
        persistStore();
      });
    }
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
    getProfile: getCurrentProfile,
    isDevMode: function () { return devModeActive; }
  };

  AudioFX.initMusic();
  applyPreferences();
  bindEvents();
  initKeyboard();
  initGamepad();
  showScreen('home');
  maybeShowFirstVisitHowToPlay();
})();
