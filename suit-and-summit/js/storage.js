/* Suit & Summit — 5 Independent Player Profiles & Non-Destructive Dev Sandbox */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'suitSummit_v2';
  var COMPASS_PRICE = 120;
  var COMPASS_CARDS_PER_EARN = 30;

  var DEFAULT_EMBLEMS = ['♠', '♥', '♦', '♣', '★'];

  function getWondersList() {
    if (root.SuitSummit && root.SuitSummit.Wonders) return root.SuitSummit.Wonders.WONDERS;
    if (typeof require === 'function') return require('./wonders.js').WONDERS;
    return [{ id: 'great-wall', name: 'Great Wall of China' }];
  }

  function getDecksList() {
    if (root.SuitSummit && root.SuitSummit.Decks) return root.SuitSummit.Decks.DECKS;
    if (typeof require === 'function') return require('./decks.js').DECKS;
    return [{ id: 'classic', name: 'Classic', price: 0 }];
  }

  function createDefaultProfile(index) {
    return {
      id: 'player-' + (index + 1),
      name: index === 0 ? 'Uncle Gary' : 'Player ' + (index + 1),
      emblem: DEFAULT_EMBLEMS[index] || '★',
      wins: 0,
      roundsPlayed: 0,
      points: 0,
      compasses: 1,
      compassProgress: 0,
      unlockedWonders: ['great-wall'],
      selectedWonder: 'great-wall',
      unlockedDecks: ['classic'],
      equippedDeck: 'classic',
      bestScore: 0,
      bestStreak: 0,
      prefs: {
        soundEnabled: true,
        musicEnabled: true,
        narrationEnabled: true,
        musicVolume: 0.35,
        musicTrack: 0,
        reducedMotion: false,
        highContrast: false
      },
      upgrades: {
        extraReshuffles: 0,
        extraUndos: 0,
        compassPouch: 0,
        suitMastery: 0,
        goldenStreak: 0,
        summitPayout: 0
      },
      // Per-Wonder non-repeating fun-fact rotation: { [wonderId]: { heard: [0..2], last: 0..2|null } }
      wonderFactsState: {}
    };
  }

  var WONDER_FACT_COUNT = 3;

  function isFactIndex(v) {
    return v === 0 || v === 1 || v === 2;
  }

  /* Make sure a profile has a clean wonderFactsState map (older saves default to {}). */
  function ensureWonderFactsState(prof) {
    if (!prof) return {};
    var st = prof.wonderFactsState;
    if (!st || typeof st !== 'object' || Array.isArray(st)) {
      prof.wonderFactsState = {};
      return prof.wonderFactsState;
    }
    Object.keys(st).forEach(function (wid) {
      var e = st[wid];
      if (!e || typeof e !== 'object' || Array.isArray(e)) { delete st[wid]; return; }
      var heard = [];
      if (Array.isArray(e.heard)) {
        e.heard.forEach(function (v) {
          var n = Number(v);
          if (isFactIndex(n) && heard.indexOf(n) === -1) heard.push(n);
        });
      }
      e.heard = heard;
      e.last = isFactIndex(Number(e.last)) && e.last !== null ? Number(e.last) : null;
    });
    return st;
  }

  /**
   * Pick the next fun-fact index (0, 1 or 2) for a Wonder without repeating.
   * Chooses randomly among the facts not yet heard in the current cycle, records
   * the pick in heard/last, and saves the store when one is supplied.
   * Once all 3 have been heard, the cycle resets and the new cycle never starts
   * with the fact that played last, so there is never a back-to-back repeat.
   * opts.random: optional RNG (defaults to Math.random); opts.store + opts.storageBackend persist.
   */
  function pickNextWonderFact(prof, wonderId, opts) {
    opts = opts || {};
    var rng = typeof opts.random === 'function' ? opts.random : Math.random;
    var st = ensureWonderFactsState(prof);
    var entry = st[wonderId];
    if (!entry) entry = st[wonderId] = { heard: [], last: null };
    var all = [];
    for (var i = 0; i < WONDER_FACT_COUNT; i++) all.push(i);
    if (entry.heard.length >= WONDER_FACT_COUNT) entry.heard = [];
    var pool = all.filter(function (i) { return entry.heard.indexOf(i) === -1; });
    if (entry.heard.length === 0 && entry.last !== null && pool.length > 1) {
      pool = pool.filter(function (i) { return i !== entry.last; });
    }
    var r = Number(rng());
    if (!isFinite(r) || r < 0) r = 0;
    var pick = pool[Math.min(pool.length - 1, Math.floor(r * pool.length))];
    entry.heard.push(pick);
    entry.last = pick;
    if (opts.store && !opts.skipSave) saveStore(opts.store, opts.storageBackend);
    return pick;
  }

  function createDefaultStore() {
    var profiles = [];
    for (var i = 0; i < 5; i++) {
      profiles.push(createDefaultProfile(i));
    }
    return {
      version: 2,
      activeProfileId: 'player-1',
      profiles: profiles
    };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore(storageBackend) {
    var ls = storageBackend || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!ls) return createDefaultStore();
    try {
      var raw = ls.getItem(STORAGE_KEY);
      if (!raw) return createDefaultStore();
      var parsed = JSON.parse(raw);
      // Save files can be added (New Game) or removed (Delete), so any count >= 1 is valid.
      if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length < 1) {
        return createDefaultStore();
      }
      // Ensure every profile has all required fields
      for (var i = 0; i < parsed.profiles.length; i++) {
        var def = createDefaultProfile(i);
        var p = parsed.profiles[i] || {};
        parsed.profiles[i] = Object.assign({}, def, p, {
          prefs: Object.assign({}, def.prefs, p.prefs || {}),
          upgrades: Object.assign({}, def.upgrades, p.upgrades || {})
        });
        ensureWonderFactsState(parsed.profiles[i]);
      }
      // Drop malformed entries and make sure the active save file still exists.
      parsed.profiles = parsed.profiles.filter(function (p) { return p && typeof p === 'object'; });
      if (!parsed.profiles.length) return createDefaultStore();
      var activeFound = parsed.profiles.some(function (p) { return p.id === parsed.activeProfileId; });
      if (!activeFound) parsed.activeProfileId = parsed.profiles[0].id;
      return parsed;
    } catch (e) {
      return createDefaultStore();
    }
  }

  function saveStore(store, storageBackend) {
    var ls = storageBackend || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!ls) return false;
    try {
      ls.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getActiveProfile(store) {
    for (var i = 0; i < store.profiles.length; i++) {
      if (store.profiles[i].id === store.activeProfileId) return store.profiles[i];
    }
    return store.profiles[0];
  }

  function applyRoundWin(profile, result) {
    var wonders = getWondersList();
    var payout = result.winPayout;
    profile.points += payout;
    profile.wins += 1;
    profile.roundsPlayed += 1;
    if (result.roundScore > profile.bestScore) profile.bestScore = result.roundScore;
    if (result.maxStreak > profile.bestStreak) profile.bestStreak = result.maxStreak;
    profile.compasses = result.compassesRemaining;

    var totalCleared = profile.compassProgress + result.cardsCleared;
    var earnedCompasses = Math.floor(totalCleared / COMPASS_CARDS_PER_EARN);
    profile.compassProgress = totalCleared % COMPASS_CARDS_PER_EARN;
    profile.compasses += earnedCompasses;

    var newlyUnlockedWonder = null;
    for (var i = 0; i < wonders.length; i++) {
      if (profile.unlockedWonders.indexOf(wonders[i].id) === -1) {
        profile.unlockedWonders.push(wonders[i].id);
        newlyUnlockedWonder = wonders[i];
        break;
      }
    }

    var nextWonder = newlyUnlockedWonder || wonders[profile.wins % wonders.length];
    return {
      payout: payout,
      earnedCompasses: earnedCompasses,
      newlyUnlockedWonder: newlyUnlockedWonder,
      nextWonder: nextWonder
    };
  }

  function applyRoundLoss(profile, result) {
    profile.roundsPlayed += 1;
    profile.compasses = result.compassesRemaining;
    var totalCleared = profile.compassProgress + result.cardsCleared;
    var earnedCompasses = Math.floor(totalCleared / COMPASS_CARDS_PER_EARN);
    profile.compassProgress = totalCleared % COMPASS_CARDS_PER_EARN;
    profile.compasses += earnedCompasses;
    return {
      payout: 0,
      earnedCompasses: earnedCompasses
    };
  }


  var UPGRADE_CATALOG = [
    { id: 'compassWild', name: 'Compass Wild (+1)', consumable: true, maxLevel: Infinity, prices: [120], desc: 'Adds +1 Compass Wild charge immediately.' },
    { id: 'extraReshuffles', name: 'Extra Reshuffles', maxLevel: 2, prices: [300, 650], desc: ['Start every round with 2 Reshuffles.', 'Start every round with 3 Reshuffles.'] },
    { id: 'extraUndos', name: 'Extra Undos', maxLevel: 2, prices: [250, 550], desc: ['Start every round with 4 Undos.', 'Start every round with 5 Undos.'] },
    { id: 'compassPouch', name: 'Compass Pouch', maxLevel: 2, prices: [450, 900], desc: ['Start every round with +1 bonus Compass Wild charge.', 'Start every round with +2 bonus Compass Wild charges.'] },
    { id: 'suitMastery', name: 'Suit Mastery', maxLevel: 2, prices: [350, 750], desc: ['Same-suit bonus increases to +10.', 'Same-suit bonus increases to +15.'] },
    { id: 'goldenStreak', name: 'Golden Streak', maxLevel: 2, prices: [400, 850], desc: ['+3 extra points on every streak match.', '+6 extra points on every streak match.'] },
    { id: 'summitPayout', name: 'Summit Payout', maxLevel: 2, prices: [500, 1000], desc: ['+25% Win Payout bonus.', '+50% Win Payout bonus.'] }
  ];

  function ensureUpgrades(profile) {
    var def = { extraReshuffles: 0, extraUndos: 0, compassPouch: 0, suitMastery: 0, goldenStreak: 0, summitPayout: 0 };
    profile.upgrades = Object.assign({}, def, profile.upgrades || {});
    return profile.upgrades;
  }

  function getUpgradeCatalog() { return UPGRADE_CATALOG; }

  function buyUpgrade(profile, id) {
    ensureUpgrades(profile);
    var item = null;
    for (var i = 0; i < UPGRADE_CATALOG.length; i++) if (UPGRADE_CATALOG[i].id === id) item = UPGRADE_CATALOG[i];
    if (!item) return { ok: false, reason: 'Unknown upgrade.' };
    if (item.consumable) {
      if (profile.points < item.prices[0]) return { ok: false, reason: 'Need ' + item.prices[0] + ' points.' };
      profile.points -= item.prices[0];
      profile.compasses += 1;
      return { ok: true, id: id, consumable: true, points: profile.points, compasses: profile.compasses };
    }
    var level = profile.upgrades[id] || 0;
    if (level >= item.maxLevel) return { ok: false, reason: 'Already maxed.', maxed: true };
    var price = item.prices[level];
    if (profile.points < price) return { ok: false, reason: 'Need ' + price + ' points.' };
    profile.points -= price;
    profile.upgrades[id] = level + 1;
    return { ok: true, id: id, level: profile.upgrades[id], points: profile.points };
  }

  function upgradeEffects(profile) {
    var u = ensureUpgrades(profile);
    return {
      reshuffles: 1 + (u.extraReshuffles || 0),
      undos: 3 + (u.extraUndos || 0),
      bonusCompasses: u.compassPouch || 0,
      suitBonus: 5 + 5 * (u.suitMastery || 0),
      streakBonus: 3 * (u.goldenStreak || 0),
      payoutMultiplier: 1 + 0.25 * (u.summitPayout || 0)
    };
  }

  function buyCompass(profile) {
    if (profile.points < COMPASS_PRICE) {
      return { ok: false, reason: 'Need ' + COMPASS_PRICE + ' points to acquire a Compass Wild.' };
    }
    profile.points -= COMPASS_PRICE;
    profile.compasses += 1;
    return { ok: true, compasses: profile.compasses, points: profile.points };
  }

  function unlockDeck(profile, deckId) {
    var decks = getDecksList();
    var target = null;
    for (var i = 0; i < decks.length; i++) {
      if (decks[i].id === deckId) { target = decks[i]; break; }
    }
    if (!target) return { ok: false, reason: 'Deck not found.' };
    if (profile.unlockedDecks.indexOf(deckId) !== -1) {
      profile.equippedDeck = deckId;
      return { ok: true, alreadyUnlocked: true };
    }
    if (profile.points < target.price) {
      return { ok: false, reason: 'Need ' + target.price + ' points to unlock ' + target.name + '.' };
    }
    profile.points -= target.price;
    profile.unlockedDecks.push(deckId);
    profile.equippedDeck = deckId;
    return { ok: true, deck: target, points: profile.points };
  }

  /**
   * Create a non-destructive Dev Mode sandbox clone of the active profile
   * with all 7 Wonders and all 8 Decks unlocked.
   */
  function createDevSandboxProfile(realProfile) {
    var wonders = getWondersList();
    var decks = getDecksList();
    var sandbox = clone(realProfile);
    sandbox.unlockedWonders = wonders.map(function (w) { return w.id; });
    sandbox.unlockedDecks = decks.map(function (d) { return d.id; });
    sandbox.isDevSandbox = true;
    return sandbox;
  }


  /* ===================== SAVE FILES (New Game / Saved Games / Delete) ===================== */
  function hasSaveProgress(p) {
    if (!p) return false;
    if (p.started) return true;
    return (p.roundsPlayed || 0) > 0 || (p.wins || 0) > 0 || (p.points || 0) > 0 ||
      (p.tourStage || 0) > 0 || (p.bestScore || 0) > 0;
  }

  function uniqueSaveId(store) {
    var n = 1;
    var ids = store.profiles.map(function (p) { return p.id; });
    while (ids.indexOf('save-' + n) !== -1) n++;
    return 'save-' + n;
  }

  function nextSaveNumber(store) {
    return store.profiles.length + 1;
  }

  /** Create a brand-new fresh save file, make it active, and keep every other save untouched. */
  function createNewSave(store, name) {
    var prof = createDefaultProfile(store.profiles.length);
    prof.id = uniqueSaveId(store);
    var clean = typeof name === 'string' ? name.trim().slice(0, 20) : '';
    prof.name = clean || ('Explorer ' + nextSaveNumber(store));
    prof.emblem = DEFAULT_EMBLEMS[store.profiles.length % DEFAULT_EMBLEMS.length] || '★';
    prof.started = true;
    prof.createdAt = Date.now();
    prof.lastPlayed = Date.now();
    store.profiles.push(prof);
    store.activeProfileId = prof.id;
    return prof;
  }

  function markSavePlayed(prof) {
    if (!prof) return;
    prof.started = true;
    prof.lastPlayed = Date.now();
  }

  /** Remove a save file. If it was active, switch to the most recently played remaining
      save; if none remain, start a clean fresh state. */
  function deleteSave(store, id) {
    var idx = -1;
    for (var i = 0; i < store.profiles.length; i++) if (store.profiles[i].id === id) idx = i;
    if (idx === -1) return { ok: false, reason: 'Save file not found.' };
    var wasActive = store.activeProfileId === id;
    store.profiles.splice(idx, 1);
    var freshCreated = false;
    if (!store.profiles.length) {
      var fresh = createDefaultProfile(0);
      store.profiles.push(fresh);
      store.activeProfileId = fresh.id;
      freshCreated = true;
    } else if (wasActive || !store.profiles.some(function (p) { return p.id === store.activeProfileId; })) {
      var best = store.profiles[0];
      store.profiles.forEach(function (p) {
        if ((p.lastPlayed || 0) > (best.lastPlayed || 0)) best = p;
      });
      store.activeProfileId = best.id;
    }
    return { ok: true, wasActive: wasActive, freshCreated: freshCreated, activeProfileId: store.activeProfileId };
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    COMPASS_PRICE: COMPASS_PRICE,
    COMPASS_CARDS_PER_EARN: COMPASS_CARDS_PER_EARN,
    createDefaultProfile: createDefaultProfile,
    createDefaultStore: createDefaultStore,
    loadStore: loadStore,
    saveStore: saveStore,
    getActiveProfile: getActiveProfile,
    applyRoundWin: applyRoundWin,
    applyRoundLoss: applyRoundLoss,
    buyCompass: buyCompass,
    buyUpgrade: buyUpgrade,
    getUpgradeCatalog: getUpgradeCatalog,
    upgradeEffects: upgradeEffects,
    ensureUpgrades: ensureUpgrades,
    unlockDeck: unlockDeck,
    createDevSandboxProfile: createDevSandboxProfile,
    ensureWonderFactsState: ensureWonderFactsState,
    pickNextWonderFact: pickNextWonderFact,
    hasSaveProgress: hasSaveProgress,
    createNewSave: createNewSave,
    deleteSave: deleteSave,
    markSavePlayed: markSavePlayed,
    WONDER_FACT_COUNT: WONDER_FACT_COUNT
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Storage = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
