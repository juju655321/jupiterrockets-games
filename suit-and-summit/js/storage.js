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
        musicVolume: 0.35,
        musicTrack: 0,
        reducedMotion: false,
        highContrast: false
      }
    };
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
      if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length !== 5) {
        return createDefaultStore();
      }
      // Ensure every profile has all required fields
      for (var i = 0; i < 5; i++) {
        var def = createDefaultProfile(i);
        var p = parsed.profiles[i] || {};
        parsed.profiles[i] = Object.assign({}, def, p, {
          prefs: Object.assign({}, def.prefs, p.prefs || {})
        });
      }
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

  function buyCompass(profile) {
    if (profile.points < COMPASS_PRICE) {
      return { ok: false, reason: 'Need ' + COMPASS_PRICE + ' points to acquire a Compass.' };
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
    unlockDeck: unlockDeck,
    createDevSandboxProfile: createDevSandboxProfile
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Storage = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
