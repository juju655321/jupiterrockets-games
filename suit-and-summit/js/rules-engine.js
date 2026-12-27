/* Suit & Summit — Core Gameplay Rules Engine (Pure, UI-Independent) */
(function (root) {
  'use strict';

  var SUITS = ['S', 'H', 'C', 'D'];
  var SUIT_SYMBOL = { S: '♠', H: '♥', C: '♣', D: '♦' };
  var RANK_LABEL = {
    1: 'A', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7',
    8: '8', 9: '9', 10: '10', 11: 'J', 12: 'Q', 13: 'K'
  };

  function createStandardDeck() {
    var deck = [];
    for (var s = 0; s < SUITS.length; s++) {
      for (var r = 1; r <= 13; r++) {
        deck.push({
          id: RANK_LABEL[r] + SUITS[s],
          rank: r,
          suit: SUITS[s],
          faceUp: false
        });
      }
    }
    return deck;
  }

  function cloneCard(c) {
    return { id: c.id, rank: c.rank, suit: c.suit, faceUp: !!c.faceUp };
  }

  function formatCard(c) {
    if (!c) return '';
    return (RANK_LABEL[c.rank] || c.rank) + (SUIT_SYMBOL[c.suit] || c.suit);
  }

  var STOCK_RECYCLES = 2;

  function isLegalRankMatch(r1, r2) {
    var d = Math.abs(r1 - r2);
    return d === 1 || d === 12;
  }

  function calculateMoveScore(streak, sameSuit) {
    var effStreak = Math.max(1, streak);
    return 10 + Math.min(effStreak - 1, 8) * 2 + (sameSuit ? 5 : 0);
  }

  function calculateWinPayout(roundScore, stockLeft) {
    return 100 + roundScore + (stockLeft * 5);
  }

  function shuffle(arr, rng) {
    var rand = rng || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  var TRAIL_KEYS = ['north', 'east', 'south', 'west'];
  var TRAIL_NAMES = { north: 'North', east: 'East', south: 'South', west: 'West' };
  var TABLEAU_COLUMNS = 6;
  var TABLEAU_ROWS = 6;
  var TABLEAU_TOTAL = TABLEAU_COLUMNS * TABLEAU_ROWS; // 36
  var STOCK_SIZE = 12;

  function trailLabel(key) {
    return TRAIL_NAMES[key] || key;
  }

  /**
   * Guaranteed-solvable 52-card deal generator (all 52 cards in play):
   * - 4 trail anchors (north, east, south, west)
   * - 36 tableau cards in 6 columns x 6 cards arranged in valid peel order
   * - 12 stock cards (the entire remainder)
   */
  function normalizeCounts(layoutCounts) {
    var fallback = [6, 6, 6, 6, 6, 6];
    if (!layoutCounts || layoutCounts.length !== 6) return fallback;
    var sum = 0;
    for (var i = 0; i < 6; i++) {
      if (!(layoutCounts[i] >= 0)) return fallback;
      sum += layoutCounts[i];
    }
    return sum === 36 ? layoutCounts.slice() : fallback;
  }

  function createGuaranteedDeal(rng, layoutCounts) {
    var rand = rng || Math.random;
    var capacities = normalizeCounts(layoutCounts);

    for (var attempt = 0; attempt < 400; attempt++) {
      var pool = shuffle(createStandardDeck(), rand);
      var anchors = {};
      var heads = {};
      for (var a = 0; a < TRAIL_KEYS.length; a++) {
        var anchor = pool.pop();
        anchor.faceUp = true;
        anchors[TRAIL_KEYS[a]] = anchor;
        heads[TRAIL_KEYS[a]] = anchor.rank;
      }

      var solutionSeq = [];
      var solutionTrails = [];
      var ok = true;
      for (var step = 0; step < TABLEAU_TOTAL; step++) {
        var candidates = [];
        for (var i = 0; i < pool.length; i++) {
          for (var t = 0; t < TRAIL_KEYS.length; t++) {
            if (isLegalRankMatch(pool[i].rank, heads[TRAIL_KEYS[t]])) {
              candidates.push({ idx: i, trail: TRAIL_KEYS[t] });
            }
          }
        }
        if (candidates.length === 0) { ok = false; break; }
        var pick = candidates[Math.floor(rand() * candidates.length)];
        var chosen = pool.splice(pick.idx, 1)[0];
        solutionSeq.push(chosen);
        solutionTrails.push(pick.trail);
        heads[pick.trail] = chosen.rank;
      }
      if (!ok || pool.length !== STOCK_SIZE) continue;

      // Distribute solutionSeq into 6 columns of 6 from the bottom (row 5) upward,
      // so solutionSeq[i] is always exposed when step i is reached.
      var colSlots = [[], [], [], [], [], []];
      var solutionCols = [];
      for (var k = 0; k < TABLEAU_TOTAL; k++) {
        var availCols = [];
        for (var col = 0; col < TABLEAU_COLUMNS; col++) {
          if (colSlots[col].length < capacities[col]) availCols.push(col);
        }
        var chosenCol = availCols[Math.floor(rand() * availCols.length)];
        colSlots[chosenCol].unshift(solutionSeq[k]);
        solutionCols.push(chosenCol);
      }

      var columns = colSlots.map(function (colCards) {
        return colCards.map(function (card, rowIdx) {
          var copy = cloneCard(card);
          copy.faceUp = (rowIdx === colCards.length - 1);
          return copy;
        });
      });

      var stock = pool.map(function (c) {
        var copy = cloneCard(c);
        copy.faceUp = false;
        return copy;
      });

      var solutionMoves = [];
      for (var m = 0; m < TABLEAU_TOTAL; m++) {
        solutionMoves.push({ colIdx: solutionCols[m], trailKey: solutionTrails[m], cardId: solutionSeq[m].id });
      }

      return {
        anchors: {
          north: cloneCard(anchors.north),
          east: cloneCard(anchors.east),
          south: cloneCard(anchors.south),
          west: cloneCard(anchors.west)
        },
        northAnchor: cloneCard(anchors.north),
        eastAnchor: cloneCard(anchors.east),
        southAnchor: cloneCard(anchors.south),
        westAnchor: cloneCard(anchors.west),
        columns: columns,
        stock: stock,
        solutionMoves: solutionMoves,
        layoutCounts: capacities.slice()
      };
    }

    throw new Error('Failed to generate guaranteed solvable deal');
  }


  /* ---------- Sculpted 2D boards ---------- */
  function cloneSlot(slot) {
    return {
      sid: slot.sid,
      x: slot.x,
      y: slot.y,
      angle: slot.angle,
      layer: slot.layer,
      token: !!slot.token,
      coveredBy: slot.coveredBy.slice(),
      removed: !!slot.removed,
      card: slot.card ? cloneCard(slot.card) : null
    };
  }
  function cloneBoard(board) {
    return board ? board.map(cloneSlot) : null;
  }
  function isSlotOpen(state, idx) {
    var slot = state.board && state.board[idx];
    if (!slot || slot.removed) return false;
    for (var i = 0; i < slot.coveredBy.length; i++) {
      var cover = state.board[slot.coveredBy[i]];
      if (cover && !cover.removed) return false;
    }
    return true;
  }
  function syncBoardColumns(state) {
    if (!state.board) return;
    state.columns = state.board.map(function (slot) {
      if (slot.removed) return [];
      if (slot.token) return [{ id: 'token-' + slot.sid, token: true, rank: -1, suit: 'token', faceUp: true }];
      return [slot.card];
    });
  }
  function refreshBoardFaces(state) {
    if (!state.board) return;
    state.board.forEach(function (slot, idx) {
      if (slot.removed || slot.token || !slot.card) return;
      slot.card.faceUp = isSlotOpen(state, idx);
    });
    syncBoardColumns(state);
  }
  function collectOpenTokens(state) {
    var collected = [];
    if (!state.board) return collected;
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < state.board.length; i++) {
        var slot = state.board[i];
        if (!slot.token || slot.removed) continue;
        if (!isSlotOpen(state, i)) continue;
        slot.removed = true;
        state.compasses += 1;
        state.score += 50;
        state.tokensCollected = (state.tokensCollected || 0) + 1;
        collected.push({ sid: slot.sid, index: i });
        changed = true;
      }
    }
    if (collected.length) refreshBoardFaces(state);
    else syncBoardColumns(state);
    return collected;
  }

  function createSculptedDeal(level, rng) {
    var rand = rng || Math.random;
    var spec = level.cards;
    var coveredBy = level.coveredBy;
    var playIdx = [];
    spec.forEach(function (c, i) { if (!c.token) playIdx.push(i); });
    var playCount = playIdx.length;
    if (playCount > 48) throw new Error('Sculpted board has too many cards');

    for (var attempt = 0; attempt < 500; attempt++) {
      var pool = shuffle(createStandardDeck(), rand);
      var anchors = {};
      var heads = {};
      for (var a = 0; a < TRAIL_KEYS.length; a++) {
        var anchor = pool.pop();
        anchor.faceUp = true;
        anchors[TRAIL_KEYS[a]] = anchor;
        heads[TRAIL_KEYS[a]] = anchor.rank;
      }
      var removed = spec.map(function () { return false; });
      function openNow(i) {
        if (removed[i]) return false;
        for (var k = 0; k < coveredBy[i].length; k++) if (!removed[coveredBy[i][k]]) return false;
        return true;
      }
      function sweepTokens() {
        var ch = true;
        while (ch) {
          ch = false;
          for (var i = 0; i < spec.length; i++) {
            if (spec[i].token && !removed[i] && openNow(i)) { removed[i] = true; ch = true; }
          }
        }
      }
      var order = [];
      var trailsUsed = [];
      var ok = true;
      sweepTokens();
      for (var step = 0; step < playCount; step++) {
        var candidates = [];
        for (var i = 0; i < spec.length; i++) {
          if (spec[i].token || removed[i] || !openNow(i)) continue;
          for (var t = 0; t < TRAIL_KEYS.length; t++) {
            for (var p = 0; p < pool.length; p++) {
              if (isLegalRankMatch(pool[p].rank, heads[TRAIL_KEYS[t]])) {
                candidates.push({ slot: i, idx: p, trail: TRAIL_KEYS[t] });
              }
            }
          }
        }
        if (!candidates.length) { ok = false; break; }
        var pick = candidates[Math.floor(rand() * candidates.length)];
        var chosen = pool.splice(pick.idx, 1)[0];
        order.push({ slot: pick.slot, card: chosen, trail: pick.trail });
        heads[pick.trail] = chosen.rank;
        removed[pick.slot] = true;
        sweepTokens();
      }
      if (!ok) continue;
      var board = spec.map(function (c, i) {
        return {
          sid: i, x: c.x, y: c.y, angle: c.angle, layer: c.layer,
          token: !!c.token, coveredBy: coveredBy[i].slice(), removed: false, card: null
        };
      });
      order.forEach(function (o) {
        var copy = cloneCard(o.card);
        copy.faceUp = false;
        board[o.slot].card = copy;
      });
      var stock = pool.map(function (c) { var copy = cloneCard(c); copy.faceUp = false; return copy; });
      return {
        anchors: {
          north: cloneCard(anchors.north),
          east: cloneCard(anchors.east),
          south: cloneCard(anchors.south),
          west: cloneCard(anchors.west)
        },
        board: board,
        stock: stock,
        columns: [],
        solutionMoves: order.map(function (o) { return { colIdx: o.slot, trailKey: o.trail, cardId: o.card.id }; }),
        layoutCounts: [6, 6, 6, 6, 6, 6]
      };
    }
    throw new Error('Failed to generate sculpted deal');
  }

  function createGameState(opts) {
    var options = opts || {};
    var deal = options.deal || (options.sculpted ? createSculptedDeal(options.sculpted, options.rng) : createGuaranteedDeal(options.rng, options.layoutCounts));
    function anchorFor(key) {
      if (deal.anchors && deal.anchors[key]) return deal.anchors[key];
      return deal[key + 'Anchor'];
    }
    var state = {
      wonderId: options.wonderId || 'great-wall',
      isTraining: !!options.isTraining,
      trails: {
        north: [cloneCard(anchorFor('north'))],
        east: [cloneCard(anchorFor('east'))],
        south: [cloneCard(anchorFor('south'))],
        west: [cloneCard(anchorFor('west'))]
      },
      selectedTrail: 'west',
      columns: (deal.columns || []).map(function (col) {
        return col.map(cloneCard);
      }),
      board: deal.board ? cloneBoard(deal.board) : null,
      sculptedLevel: options.sculptedLevel || 0,
      sculptedName: options.sculptedName || '',
      bigBoard: !!options.bigBoard,
      tokensCollected: 0,
      bigBoardBonus: 0,
      stock: deal.stock.map(cloneCard),
      drawnCard: null,
      stockWaste: [],
      stockRecyclesLeft: typeof options.stockRecycles === 'number' ? options.stockRecycles : STOCK_RECYCLES,
      score: 0,
      streak: 0,
      maxStreak: 0,
      suitMatches: 0,
      cardsCleared: 0,
      undosLeft: typeof options.initialUndos === 'number' ? options.initialUndos : 3,
      undoStack: [],
      reshufflesLeft: typeof options.initialReshuffles === 'number' ? options.initialReshuffles : 1,
      compasses: typeof options.initialCompasses === 'number' ? options.initialCompasses : 1,
      compassArmed: false,
      compassUsed: 0,
      status: 'playing',
      winPayout: 0,
      solutionMoves: deal.solutionMoves || [],
      layoutId: options.layoutId || 'classic',
      layoutCounts: (deal.layoutCounts || options.layoutCounts || [6, 6, 6, 6, 6, 6]).slice(),
      suitBonus: typeof options.suitBonus === 'number' ? options.suitBonus : 5,
      streakBonus: typeof options.streakBonus === 'number' ? options.streakBonus : 0,
      payoutMultiplier: typeof options.payoutMultiplier === 'number' ? options.payoutMultiplier : 1
    };
    if (state.board) {
      refreshBoardFaces(state);
      collectOpenTokens(state);
    }
    return state;
  }

  function takeSnapshot(state) {
    return {
      trails: {
        north: state.trails.north.map(cloneCard),
        east: state.trails.east.map(cloneCard),
        south: state.trails.south.map(cloneCard),
        west: state.trails.west.map(cloneCard)
      },
      selectedTrail: state.selectedTrail,
      columns: state.columns.map(function (col) { return col.map(cloneCard); }),
      board: cloneBoard(state.board),
      tokensCollected: state.tokensCollected || 0,
      bigBoardBonus: state.bigBoardBonus || 0,
      stock: state.stock.map(cloneCard),
      drawnCard: state.drawnCard ? cloneCard(state.drawnCard) : null,
      stockWaste: (state.stockWaste || []).map(cloneCard),
      stockRecyclesLeft: typeof state.stockRecyclesLeft === 'number' ? state.stockRecyclesLeft : STOCK_RECYCLES,
      score: state.score,
      streak: state.streak,
      maxStreak: state.maxStreak,
      suitMatches: state.suitMatches,
      cardsCleared: state.cardsCleared,
      compasses: state.compasses,
      compassArmed: false,
      compassUsed: state.compassUsed,
      reshufflesLeft: state.reshufflesLeft,
      layoutId: state.layoutId,
      layoutCounts: (state.layoutCounts || [6, 6, 6, 6, 6, 6]).slice(),
      status: state.status
    };
  }

  function getExposedCard(state, colIdx) {
    if (state.board) {
      var slot = state.board[colIdx];
      if (!slot || slot.removed || slot.token || !isSlotOpen(state, colIdx)) return null;
      return slot.card;
    }
    var col = state.columns[colIdx];
    if (!col || col.length === 0) return null;
    return col[col.length - 1];
  }

  function getTrailTop(state, trailKey) {
    var t = state.trails[trailKey];
    if (!t || t.length === 0) return null;
    return t[t.length - 1];
  }

  function getCardsLeft(state) {
    var total = 0;
    for (var i = 0; i < state.columns.length; i++) {
      total += state.columns[i].length;
    }
    return total;
  }

  function canPlayCardOnTrail(state, colIdx, trailKey, ignoreCompass) {
    if (state.status !== 'playing') return false;
    var card = getExposedCard(state, colIdx);
    var top = getTrailTop(state, trailKey);
    if (!card || !top) return false;
    if (!ignoreCompass && state.compassArmed && state.compasses > 0) return true;
    return isLegalRankMatch(card.rank, top.rank);
  }

  function getLegalMoves(state) {
    var moves = [];
    if (state.status !== 'playing') return moves;
    var trailKeys = TRAIL_KEYS;
    for (var col = 0; col < state.columns.length; col++) {
      var card = getExposedCard(state, col);
      if (!card) continue;
      for (var t = 0; t < trailKeys.length; t++) {
        var tk = trailKeys[t];
        var top = getTrailTop(state, tk);
        if (top && isLegalRankMatch(card.rank, top.rank)) {
          moves.push({
            colIdx: col,
            trailKey: tk,
            card: card,
            targetCard: top,
            sameSuit: card.suit === top.suit
          });
        }
      }
    }
    return moves;
  }

  function checkEndStatus(state) {
    var left = getCardsLeft(state);
    if (left === 0) {
      state.status = 'won';
      state.winPayout = Math.round(calculateWinPayout(state.score, state.stock.length) * (state.payoutMultiplier || 1));
      return 'won';
    }
    if (state.status === 'lost') return 'lost';
    if (isOutOfMoves(state) && state.compasses === 0 && !(state.reshufflesLeft > 0)) {
      state.status = 'lost';
      state.winPayout = 0;
      return 'lost';
    }
    return 'playing';
  }

  function playCard(state, colIdx, trailKey) {
    if (state.status !== 'playing') {
      return { ok: false, reason: 'Round is already over.' };
    }
    var targetTrail = trailKey || state.selectedTrail;
    var card = getExposedCard(state, colIdx);
    var top = getTrailTop(state, targetTrail);
    if (!card || !top) {
      return { ok: false, reason: 'No exposed card in that column.' };
    }

    var usedCompass = false;
    if (state.compassArmed && state.compasses > 0) {
      usedCompass = true;
    } else if (!isLegalRankMatch(card.rank, top.rank)) {
      var otherValidTrails = [];
      for (var ot = 0; ot < TRAIL_KEYS.length; ot++) {
        if (TRAIL_KEYS[ot] !== targetTrail && canPlayCardOnTrail(state, colIdx, TRAIL_KEYS[ot], true)) {
          otherValidTrails.push(TRAIL_KEYS[ot]);
        }
      }
      var otherValid = otherValidTrails.length > 0;
      var reason;
      if (!otherValid) {
        reason = "That card doesn't match any trail.";
      } else if (otherValidTrails.length === 1) {
        reason = "That card doesn't match that trail. Try the " + trailLabel(otherValidTrails[0]) + " trail.";
      } else {
        reason = "That card doesn't match that trail. Try the " + otherValidTrails.map(trailLabel).join(" or ") + " trail.";
      }
      return {
        ok: false,
        otherTrailValid: otherValid,
        otherValidTrails: otherValidTrails,
        reason: reason
      };
    }

    state.undoStack.push(takeSnapshot(state));

    var sameSuit = card.suit === top.suit;
    var pointsEarned = 0;
    if (usedCompass) {
      state.compasses -= 1;
      state.compassArmed = false;
      state.compassUsed += 1;
      state.streak = 0;
      pointsEarned = 10 + (sameSuit ? (state.suitBonus || 5) : 0);
    } else {
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      pointsEarned = calculateMoveScore(state.streak, sameSuit);
      if (sameSuit) pointsEarned += (state.suitBonus || 5) - 5;
      pointsEarned += state.streakBonus || 0;
    }

    if (sameSuit) state.suitMatches += 1;
    state.score += pointsEarned;
    state.cardsCleared += 1;

    var removed;
    var uncovered = null;
    var tokensCollected = [];
    if (state.board) {
      var slot = state.board[colIdx];
      removed = slot.card;
      slot.card = null;
      slot.removed = true;
      removed.faceUp = true;
      state.trails[targetTrail].push(removed);
      state.selectedTrail = targetTrail;
      refreshBoardFaces(state);
      tokensCollected = collectOpenTokens(state);
    } else {
      removed = state.columns[colIdx].pop();
      removed.faceUp = true;
      state.trails[targetTrail].push(removed);
      state.selectedTrail = targetTrail;
      if (state.columns[colIdx].length > 0) {
        uncovered = state.columns[colIdx][state.columns[colIdx].length - 1];
        uncovered.faceUp = true;
      }
    }

    var newStatus = checkEndStatus(state);
    if (newStatus === 'won' && state.bigBoard && !state.bigBoardBonus) {
      state.bigBoardBonus = 150;
      state.score += 150;
      state.winPayout = Math.round(calculateWinPayout(state.score, state.stock.length) * (state.payoutMultiplier || 1));
    }

    return {
      ok: true,
      card: removed,
      trailKey: targetTrail,
      sameSuit: sameSuit,
      usedCompass: usedCompass,
      pointsEarned: pointsEarned,
      streak: state.streak,
      uncovered: uncovered,
      tokensCollected: tokensCollected,
      bigBoardBonus: state.bigBoardBonus || 0,
      status: newStatus,
      winPayout: state.winPayout
    };
  }

  function ensureStockFields(state) {
    if (!state.stockWaste) state.stockWaste = [];
    if (typeof state.stockRecyclesLeft !== 'number') state.stockRecyclesLeft = STOCK_RECYCLES;
  }

  /** Empty Stock with passed cards in the discard pile and a recycle left. */
  function canRecycleStock(state) {
    ensureStockFields(state);
    return state.stock.length === 0 && state.stockWaste.length > 0 && state.stockRecyclesLeft > 0;
  }

  /** Can the player still get another Stock card (draw, pass, or recycle)? */
  function stockHasFuture(state) {
    ensureStockFields(state);
    if (state.stock.length > 0) return true;
    if (state.stockRecyclesLeft > 0 && (state.stockWaste.length > 0 || state.drawnCard)) return true;
    return false;
  }

  function recycleStock(state) {
    ensureStockFields(state);
    state.undoStack.push(takeSnapshot(state));
    // Turn the discard pile back over like classic Solitaire: the first card
    // passed becomes the next card drawn (stock draws from the end).
    var pile = state.stockWaste.slice().reverse().map(function (c) {
      var copy = cloneCard(c);
      copy.faceUp = false;
      return copy;
    });
    state.stock = pile;
    state.stockWaste = [];
    state.stockRecyclesLeft -= 1;
    state.compassArmed = false;
    return { ok: true, recycled: true, card: null, stockLeft: state.stock.length, recyclesLeft: state.stockRecyclesLeft, status: checkEndStatus(state) };
  }

  function drawFromStock(state) {
    if (state.status !== 'playing') {
      return { ok: false, reason: 'Round is already over.' };
    }
    ensureStockFields(state);
    // A drawn card waiting above the trails can be passed: it goes to the Stock
    // discard pile (stockWaste) and the next Stock card flips up.
    var passed = null;
    if (state.drawnCard) {
      state.undoStack.push(takeSnapshot(state));
      passed = state.drawnCard;
      passed.faceUp = true;
      state.stockWaste.push(passed);
      state.drawnCard = null;
      state.compassArmed = false;
      state.passedCount = (state.passedCount || 0) + 1;
      if (state.stock.length === 0) {
        return { ok: true, passed: passed, card: null, stockLeft: 0, canRecycle: canRecycleStock(state), recyclesLeft: state.stockRecyclesLeft, status: checkEndStatus(state) };
      }
    } else if (state.stock.length === 0) {
      if (canRecycleStock(state)) return recycleStock(state);
      return { ok: false, reason: 'Stock pile is empty.', status: checkEndStatus(state) };
    } else {
      state.undoStack.push(takeSnapshot(state));
    }

    var drawn = state.stock.pop();
    drawn.faceUp = true;
    state.drawnCard = drawn;
    state.compassArmed = false;

    var newStatus = checkEndStatus(state);
    return {
      ok: true,
      card: drawn,
      passed: passed,
      stockLeft: state.stock.length,
      status: newStatus
    };
  }

  /** Trails the waiting drawn card may legally go onto (all four if Compass Wild is armed). */
  function getDrawnLegalTrails(state) {
    var out = [];
    if (!state || !state.drawnCard || state.status !== 'playing') return out;
    var wild = state.compassArmed && state.compasses > 0;
    for (var t = 0; t < TRAIL_KEYS.length; t++) {
      var top = getTrailTop(state, TRAIL_KEYS[t]);
      if (top && (wild || isLegalRankMatch(state.drawnCard.rank, top.rank))) out.push(TRAIL_KEYS[t]);
    }
    return out;
  }

  function canPlaceDrawnOnTrail(state, trailKey) {
    return getDrawnLegalTrails(state).indexOf(trailKey) !== -1;
  }

  function placeDrawnCard(state, trailKey) {
    if (state.status !== 'playing') {
      return { ok: false, reason: 'Round is already over.' };
    }
    if (!state.drawnCard) {
      return { ok: false, reason: 'No drawn card to place.' };
    }
    if (TRAIL_KEYS.indexOf(trailKey) === -1) {
      return { ok: false, reason: 'Choose a trail: North, East, South, or West.' };
    }
    // Drawn Stock cards obey the same ±1 / Ace–King wrap rule as board cards,
    // unless a Compass Wild is armed (which is consumed by the placement).
    var legalTrails = getDrawnLegalTrails(state);
    var usedCompass = false;
    if (legalTrails.indexOf(trailKey) === -1) {
      var reason;
      if (legalTrails.length === 0) {
        reason = stockHasFuture(state)
          ? "Doesn't match any trail — click Stock for the next card."
          : "Doesn't match any trail.";
      } else if (legalTrails.length === 1) {
        reason = "That card doesn't match that trail. Try the " + trailLabel(legalTrails[0]) + " trail.";
      } else {
        reason = "That card doesn't match that trail. Try the " + legalTrails.map(trailLabel).join(" or ") + " trail.";
      }
      return { ok: false, legalTrails: legalTrails, noTrailMatches: legalTrails.length === 0, reason: reason };
    }
    if (state.compassArmed && state.compasses > 0 && !isLegalRankMatch(state.drawnCard.rank, getTrailTop(state, trailKey).rank)) {
      usedCompass = true;
    }
    state.undoStack.push(takeSnapshot(state));
    if (usedCompass) {
      state.compasses -= 1;
      state.compassUsed = (state.compassUsed || 0) + 1;
    }

    var placed = state.drawnCard;
    placed.faceUp = true;
    state.trails[trailKey].push(placed);
    state.selectedTrail = trailKey;
    state.streak = 0;
    state.drawnCard = null;
    state.compassArmed = false;

    var newStatus = checkEndStatus(state);
    return {
      ok: true,
      card: placed,
      trailKey: trailKey,
      usedCompass: usedCompass,
      status: newStatus
    };
  }

  /**
   * Out of moves: no open board card matches any trail, the waiting drawn card
   * (if any) matches no trail, and no Stock card or Stock recycle remains.
   * Compass Wilds / Reshuffles are power-ups offered on the Game Over modal.
   */
  function isOutOfMoves(state) {
    if (!state || state.status !== 'playing') return false;
    if (getCardsLeft(state) === 0) return false;
    if (state.compassArmed && state.compasses > 0) return false;
    if (getLegalMoves(state).length > 0) return false;
    if (state.drawnCard) {
      if (state.compassArmed && state.compasses > 0) return false;
      if (cardMatchesAnyTrail(state, state.drawnCard)) return false;
    }
    if (stockHasFuture(state)) return false;
    return true;
  }

  /**
   * Smart trail for a staged drawn card:
   * prefer a trail where the drawn card does not bury a trail top that an
   * exposed board card can currently play onto, and prefer a trail whose new
   * top sets up a ±1 (or Ace–King) play with an exposed board card.
   */
  function chooseDrawnTrail(state) {
    var drawn = state.drawnCard;
    var exposed = [];
    for (var c = 0; c < state.columns.length; c++) {
      var card = getExposedCard(state, c);
      if (card) exposed.push(card);
    }
    var bestKey = TRAIL_KEYS[0];
    var bestScore = -Infinity;
    var legal = getDrawnLegalTrails(state);
    for (var t = 0; t < TRAIL_KEYS.length; t++) {
      var tk = TRAIL_KEYS[t];
      if (legal.length && legal.indexOf(tk) === -1) continue;
      var top = getTrailTop(state, tk);
      var useful = 0;
      var buried = 0;
      var setups = 0;
      for (var e = 0; e < exposed.length; e++) {
        var ex = exposed[e];
        var matchesDrawn = isLegalRankMatch(ex.rank, drawn.rank);
        if (matchesDrawn) setups += 1;
        if (top && isLegalRankMatch(ex.rank, top.rank)) {
          useful += 1;
          if (!matchesDrawn) buried += 1;
        }
      }
      var score = 0;
      if (buried === 0) score += 100;
      else score -= buried * 12;
      if (setups > 0) score += 40 + setups * 6;
      if (top && isLegalRankMatch(drawn.rank, top.rank)) score += 4;
      if (tk === state.selectedTrail) score += 1;
      if (score > bestScore) {
        bestScore = score;
        bestKey = tk;
      }
    }
    return bestKey;
  }

  function toggleCompass(state) {
    if (state.status !== 'playing') return { ok: false, reason: 'Round is not active.' };
    if (state.compasses <= 0) {
      return { ok: false, reason: 'No Compass Wild charges available. Clear 30 cards or get one in the World Tour Shop.' };
    }
    state.compassArmed = !state.compassArmed;
    return { ok: true, armed: state.compassArmed };
  }


  function cardMatchesAnyTrail(state, card) {
    for (var t = 0; t < TRAIL_KEYS.length; t++) {
      var top = getTrailTop(state, TRAIL_KEYS[t]);
      if (top && isLegalRankMatch(card.rank, top.rank)) return true;
    }
    return false;
  }

  function exposedHasLegalPlay(state, columns) {
    for (var c = 0; c < columns.length; c++) {
      var col = columns[c];
      if (!col.length) continue;
      if (cardMatchesAnyTrail(state, col[col.length - 1])) return true;
    }
    return false;
  }

  function dealIntoCounts(cards, counts) {
    var columns = [];
    var idx = 0;
    for (var c = 0; c < counts.length; c++) {
      var col = [];
      for (var r = 0; r < counts[c]; r++) {
        var copy = cloneCard(cards[idx++]);
        copy.faceUp = r === counts[c] - 1;
        col.push(copy);
      }
      columns.push(col);
    }
    return columns;
  }

  /** Reshuffle: the waiting drawn card and passed Stock cards rejoin the Stock pile. */
  function foldStockWaste(state) {
    ensureStockFields(state);
    state.stockWaste.forEach(function (c) {
      var w = cloneCard(c);
      w.faceUp = false;
      state.stock.push(w);
    });
    state.stockWaste = [];
    if (state.drawnCard) {
      var folded = cloneCard(state.drawnCard);
      folded.faceUp = false;
      state.stock.push(folded);
      state.drawnCard = null;
    }
  }

  function reshuffleTableau(state, rng, nextLayout) {
    if (!state || state.status !== 'playing') return { ok: false, reason: 'Round is not active.' };
    if (!(state.reshufflesLeft > 0)) return { ok: false, reason: 'No reshuffles left this round.' };
    if (getCardsLeft(state) === 0) return { ok: false, reason: 'No cards left to reshuffle.' };

    if (state.board) {
      var bpool = [];
      state.board.forEach(function (slot) {
        if (!slot.removed && !slot.token && slot.card) bpool.push(cloneCard(slot.card));
      });
      if (!bpool.length) return { ok: false, reason: 'No cards left to reshuffle.' };
      state.undoStack.push(takeSnapshot(state));
      foldStockWaste(state);
      var shuffledB = shuffle(bpool, rng);
      var bi = 0;
      state.board.forEach(function (slot) {
        if (!slot.removed && !slot.token) slot.card = shuffledB[bi++];
      });
      state.reshufflesLeft -= 1;
      state.streak = 0;
      state.compassArmed = false;
      refreshBoardFaces(state);
      collectOpenTokens(state);
      checkEndStatus(state);
      return { ok: true, reshufflesLeft: state.reshufflesLeft };
    }
    var counts = state.columns.map(function (col) { return col.length; });
    if (nextLayout && nextLayout.counts) {
      var Layouts = (typeof module !== 'undefined' && module.exports)
        ? require('./layouts.js')
        : (root.SuitSummit && root.SuitSummit.Layouts);
      var remaining = getCardsLeft(state);
      counts = Layouts && Layouts.proportionalCounts
        ? Layouts.proportionalCounts(remaining, nextLayout.counts)
        : nextLayout.counts.slice();
      state.layoutId = nextLayout.id;
      state.layoutCounts = nextLayout.counts.slice();
    }
    var pool = [];
    state.columns.forEach(function (col) {
      col.forEach(function (card) { pool.push(cloneCard(card)); });
    });
    var anyCanMatch = pool.some(function (card) { return cardMatchesAnyTrail(state, card); });

    var chosen = null;
    var fallback = null;
    for (var attempt = 0; attempt < 40; attempt++) {
      var shuffled = shuffle(pool, rng);
      var candidate = dealIntoCounts(shuffled, counts);
      if (!fallback) fallback = candidate;
      if (!anyCanMatch || exposedHasLegalPlay(state, candidate)) {
        chosen = candidate;
        break;
      }
    }
    if (!chosen) chosen = fallback;

    state.undoStack.push(takeSnapshot(state));
    foldStockWaste(state);
    state.columns = chosen;
    state.reshufflesLeft -= 1;
    state.streak = 0;
    state.compassArmed = false;
    checkEndStatus(state);
    return { ok: true, reshufflesLeft: state.reshufflesLeft, legalPlay: exposedHasLegalPlay(state, state.columns) };
  }

  function undoMove(state) {
    if (state.status !== 'playing') {
      return { ok: false, reason: 'Cannot undo after round ends.' };
    }
    if (state.undosLeft <= 0) {
      return { ok: false, reason: 'No undos left this round.' };
    }
    if (state.undoStack.length === 0) {
      return { ok: false, reason: 'Nothing to undo yet.' };
    }
    var snap = state.undoStack.pop();
    state.trails = snap.trails;
    state.selectedTrail = snap.selectedTrail;
    state.columns = snap.columns;
    state.board = cloneBoard(snap.board);
    state.tokensCollected = snap.tokensCollected || 0;
    state.bigBoardBonus = snap.bigBoardBonus || 0;
    state.stock = snap.stock;
    state.drawnCard = snap.drawnCard ? cloneCard(snap.drawnCard) : null;
    state.stockWaste = (snap.stockWaste || []).map(cloneCard);
    if (typeof snap.stockRecyclesLeft === 'number') state.stockRecyclesLeft = snap.stockRecyclesLeft;
    state.score = snap.score;
    state.streak = snap.streak;
    state.maxStreak = snap.maxStreak;
    state.suitMatches = snap.suitMatches;
    state.cardsCleared = snap.cardsCleared;
    state.compasses = snap.compasses;
    state.compassArmed = false;
    state.compassUsed = snap.compassUsed;
    if (typeof snap.reshufflesLeft === 'number') state.reshufflesLeft = snap.reshufflesLeft;
    if (snap.layoutId) state.layoutId = snap.layoutId;
    if (snap.layoutCounts) state.layoutCounts = snap.layoutCounts.slice();
    state.status = snap.status;
    state.undosLeft -= 1;
    return { ok: true, undosLeft: state.undosLeft };
  }

  /**
   * Intelligent Context-Sensitive Hint (depth-4 lookahead DFS)
   */
  function getBestHint(state) {
    if (state.status !== 'playing') {
      return { type: 'none', reason: 'This round has ended.' };
    }

    if (state.drawnCard && getDrawnLegalTrails(state).length === 0) {
      var boardMoves = getLegalMoves(state);
      if (boardMoves.length > 0) {
        var bm = boardMoves[0];
        return {
          type: 'play',
          colIdx: bm.colIdx,
          trailKey: bm.trailKey,
          card: bm.card,
          targetCard: bm.targetCard,
          reason: formatCard(state.drawnCard) + " doesn't match any trail — play " + formatCard(bm.card) + ' onto ' + trailLabel(bm.trailKey) + ' ' + formatCard(bm.targetCard) + ', or click Stock for the next card.'
        };
      }
      if (state.stock.length > 0) {
        return { type: 'stock', trailKey: state.selectedTrail, reason: formatCard(state.drawnCard) + " doesn't match any trail — click Stock for the next card." };
      }
      if (state.stockRecyclesLeft > 0 && (canRecycleStock(state) || state.stock.length === 0)) {
        return { type: 'stock', trailKey: state.selectedTrail, reason: formatCard(state.drawnCard) + " doesn't match any trail — click Stock to pass it; passed cards can be recycled (" + state.stockRecyclesLeft + " left)." };
      }
      if (state.compasses > 0) {
        return { type: 'compass', trailKey: state.selectedTrail, reason: formatCard(state.drawnCard) + " doesn't match any trail and Stock is finished — arm a Compass Wild to place it anywhere." };
      }
      if (state.reshufflesLeft > 0) {
        return { type: 'reshuffle', reason: 'No matches left — use Reshuffle to keep going.' };
      }
      return { type: 'none', reason: 'No legal moves remain.' };
    }

    if (state.drawnCard) {
      var drawnTrail = chooseDrawnTrail(state);
      var drawnTop = getTrailTop(state, drawnTrail);
      return {
        type: 'place-drawn',
        trailKey: drawnTrail,
        card: state.drawnCard,
        targetCard: drawnTop,
        reason: 'Place ' + formatCard(state.drawnCard) + ' from above the trails onto the ' + trailLabel(drawnTrail) + ' trail' + (drawnTop ? ' (' + formatCard(drawnTop) + ')' : '') + '.'
      };
    }

    var directMoves = getLegalMoves(state);
    if (directMoves.length === 0) {
      if (state.stock.length > 0) {
        return {
          type: 'stock',
          trailKey: state.selectedTrail,
          reason: 'No direct tableau matches — draw a card from Stock. It must match a trail by ±1 (or Ace–King wrap).'
        };
      }
      if (canRecycleStock(state)) {
        return { type: 'stock', trailKey: state.selectedTrail, reason: 'No direct tableau matches — click Stock to recycle your passed cards (' + state.stockRecyclesLeft + ' left).' };
      }
      if (state.compasses > 0) {
        var deepestCol = 0;
        var maxLen = -1;
        for (var i = 0; i < state.columns.length; i++) {
          if (state.columns[i].length > maxLen) {
            maxLen = state.columns[i].length;
            deepestCol = i;
          }
        }
        return {
          type: 'compass',
          colIdx: deepestCol,
          trailKey: state.selectedTrail,
          reason: 'No direct matches and Stock is empty — use a Compass Wild to clear ' + formatCard(getExposedCard(state, deepestCol)) + '.'
        };
      }
      return { type: 'none', reason: 'No legal moves remain.' };
    }

    var MAX_DEPTH = 4;

    function search(cols, tops, streak, depth) {
      if (depth >= MAX_DEPTH) return { chain: 0, pts: 0, depthBonus: 0 };
      var best = { chain: 0, pts: 0, depthBonus: 0 };
      for (var c = 0; c < cols.length; c++) {
        var len = cols[c].length;
        if (len === 0) continue;
        var card = cols[c][len - 1];
        for (var t = 0; t < TRAIL_KEYS.length; t++) {
          var tk = TRAIL_KEYS[t];
          if (!isLegalRankMatch(card.rank, tops[tk].rank)) continue;
          var sameSuit = card.suit === tops[tk].suit;
          var pts = calculateMoveScore(streak + 1, sameSuit);
          var popped = cols[c].pop();
          var nextTops = {};
          for (var q = 0; q < TRAIL_KEYS.length; q++) nextTops[TRAIL_KEYS[q]] = TRAIL_KEYS[q] === tk ? card : tops[TRAIL_KEYS[q]];
          var sub = search(cols, nextTops, streak + 1, depth + 1);
          cols[c].push(popped);

          var totalChain = 1 + sub.chain;
          var totalPts = pts + sub.pts;
          var totalDepthBonus = len + sub.depthBonus;
          var scoreA = totalChain * 1000 + totalPts * 10 + totalDepthBonus;
          var scoreB = best.chain * 1000 + best.pts * 10 + best.depthBonus;
          if (scoreA > scoreB) best = { chain: totalChain, pts: totalPts, depthBonus: totalDepthBonus };
        }
      }
      return best;
    }

    var bestMove = null;
    var bestMetric = -1;
    var bestChain = 1;
    var colsCopy = state.columns.map(function (col) { return col.slice(); });
    var topsNow = {};
    for (var tt = 0; tt < TRAIL_KEYS.length; tt++) topsNow[TRAIL_KEYS[tt]] = getTrailTop(state, TRAIL_KEYS[tt]);

    for (var m = 0; m < directMoves.length; m++) {
      var mv = directMoves[m];
      var colDepth = colsCopy[mv.colIdx].length;
      var movePts = calculateMoveScore(state.streak + 1, mv.sameSuit);
      var popped = colsCopy[mv.colIdx].pop();
      var nt = {};
      for (var qq = 0; qq < TRAIL_KEYS.length; qq++) nt[TRAIL_KEYS[qq]] = TRAIL_KEYS[qq] === mv.trailKey ? mv.card : topsNow[TRAIL_KEYS[qq]];
      var sub = search(colsCopy, nt, state.streak + 1, 1);
      colsCopy[mv.colIdx].push(popped);

      var chainLen = 1 + sub.chain;
      var totalPts = movePts + sub.pts;
      var metric = chainLen * 1000 + totalPts * 10 + (colDepth * 4) + sub.depthBonus;
      if (metric > bestMetric) {
        bestMetric = metric;
        bestMove = mv;
        bestChain = chainLen;
      }
    }

    var moveTrailLabel = trailLabel(bestMove.trailKey);
    var extras = [];
    if (bestChain > 1) extras.push('opens a ' + bestChain + '-card chain');
    if (bestMove.sameSuit) extras.push('+5 suit bonus');
    if (bestMove.card.rank === 1 && bestMove.targetCard.rank === 13 || bestMove.card.rank === 13 && bestMove.targetCard.rank === 1) {
      extras.push('Ace–King wrap');
    }
    var detail = extras.length > 0 ? ' — ' + extras.join(', ') : '';

    return {
      type: 'play',
      colIdx: bestMove.colIdx,
      trailKey: bestMove.trailKey,
      card: bestMove.card,
      targetCard: bestMove.targetCard,
      sameSuit: bestMove.sameSuit,
      chainLength: bestChain,
      reason: 'Play ' + formatCard(bestMove.card) + ' onto ' + moveTrailLabel + ' ' + formatCard(bestMove.targetCard) + detail + '.'
    };
  }

  var api = {
    SUITS: SUITS,
    TRAIL_KEYS: TRAIL_KEYS,
    TRAIL_NAMES: TRAIL_NAMES,
    trailLabel: trailLabel,
    TABLEAU_TOTAL: TABLEAU_TOTAL,
    STOCK_SIZE: STOCK_SIZE,
    STOCK_RECYCLES: STOCK_RECYCLES,
    SUIT_SYMBOL: SUIT_SYMBOL,
    RANK_LABEL: RANK_LABEL,
    createStandardDeck: createStandardDeck,
    formatCard: formatCard,
    isLegalRankMatch: isLegalRankMatch,
    calculateMoveScore: calculateMoveScore,
    calculateWinPayout: calculateWinPayout,
    createGuaranteedDeal: createGuaranteedDeal,
    generateSolvableDeal: createGuaranteedDeal,
    createGameState: createGameState,
    createSculptedDeal: createSculptedDeal,
    isSlotOpen: isSlotOpen,
    collectOpenTokens: collectOpenTokens,
    getExposedCard: getExposedCard,
    getTrailTop: getTrailTop,
    getCardsLeft: getCardsLeft,
    canPlayCardOnTrail: canPlayCardOnTrail,
    getLegalMoves: getLegalMoves,
    playCard: playCard,
    drawFromStock: drawFromStock,
    placeDrawnCard: placeDrawnCard,
    getDrawnLegalTrails: getDrawnLegalTrails,
    canPlaceDrawnOnTrail: canPlaceDrawnOnTrail,
    canRecycleStock: canRecycleStock,
    stockHasFuture: stockHasFuture,
    isOutOfMoves: isOutOfMoves,
    toggleCompass: toggleCompass,
    undoMove: undoMove,
    reshuffleTableau: reshuffleTableau,
    checkEndStatus: checkEndStatus,
    getBestHint: getBestHint
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Rules = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
