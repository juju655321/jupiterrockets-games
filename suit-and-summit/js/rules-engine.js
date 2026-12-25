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

  /**
   * Guaranteed-solvable 52-card deal generator:
   * - 2 trail anchors (west, east)
   * - 24 tableau cards in 6 columns x 4 cards arranged in valid peel order
   * - 14 stock cards from remaining 26 cards (12 reserve)
   */
  function createGuaranteedDeal(rng) {
    var rand = rng || Math.random;

    for (var attempt = 0; attempt < 200; attempt++) {
      var pool = shuffle(createStandardDeck(), rand);
      var westAnchor = pool.pop();
      var eastAnchor = pool.pop();
      westAnchor.faceUp = true;
      eastAnchor.faceUp = true;

      var westHead = westAnchor.rank;
      var eastHead = eastAnchor.rank;
      var solutionSeq = [];
      var solutionTrails = [];

      var ok = true;
      for (var step = 0; step < 24; step++) {
        var candidates = [];
        for (var i = 0; i < pool.length; i++) {
          var c = pool[i];
          var wOk = isLegalRankMatch(c.rank, westHead);
          var eOk = isLegalRankMatch(c.rank, eastHead);
          if (wOk) candidates.push({ idx: i, trail: 'west' });
          if (eOk) candidates.push({ idx: i, trail: 'east' });
        }
        if (candidates.length === 0) {
          ok = false;
          break;
        }
        var pick = candidates[Math.floor(rand() * candidates.length)];
        var chosen = pool.splice(pick.idx, 1)[0];
        solutionSeq.push(chosen);
        solutionTrails.push(pick.trail);
        if (pick.trail === 'west') westHead = chosen.rank;
        else eastHead = chosen.rank;
      }

      if (!ok) continue;

      // Distribute solutionSeq[0..23] into 6 columns of 4 from bottom (row 3) up to top (row 0)
      // so solutionSeq[i] is ALWAYS exposed when step i is reached.
      var colSlots = [[], [], [], [], [], []];
      var solutionCols = [];
      for (var k = 0; k < 24; k++) {
        var availCols = [];
        for (var col = 0; col < 6; col++) {
          if (colSlots[col].length < 4) availCols.push(col);
        }
        var chosenCol = availCols[Math.floor(rand() * availCols.length)];
        colSlots[chosenCol].unshift(solutionSeq[k]);
        solutionCols.push(chosenCol);
      }

      var columns = colSlots.map(function (colCards) {
        return colCards.map(function (card, rowIdx) {
          var copy = cloneCard(card);
          copy.faceUp = (rowIdx === 3);
          return copy;
        });
      });

      var stock = pool.slice(0, 14).map(function (c) {
        var copy = cloneCard(c);
        copy.faceUp = false;
        return copy;
      });

      var solutionMoves = [];
      for (var m = 0; m < 24; m++) {
        solutionMoves.push({ colIdx: solutionCols[m], trailKey: solutionTrails[m], cardId: solutionSeq[m].id });
      }

      return {
        westAnchor: cloneCard(westAnchor),
        eastAnchor: cloneCard(eastAnchor),
        columns: columns,
        stock: stock,
        solutionMoves: solutionMoves
      };
    }

    throw new Error('Failed to generate guaranteed solvable deal');
  }

  function createGameState(opts) {
    var options = opts || {};
    var deal = options.deal || createGuaranteedDeal(options.rng);
    return {
      wonderId: options.wonderId || 'great-wall',
      isTraining: !!options.isTraining,
      trails: {
        west: [cloneCard(deal.westAnchor)],
        east: [cloneCard(deal.eastAnchor)]
      },
      selectedTrail: 'west',
      columns: deal.columns.map(function (col) {
        return col.map(cloneCard);
      }),
      stock: deal.stock.map(cloneCard),
      score: 0,
      streak: 0,
      maxStreak: 0,
      suitMatches: 0,
      cardsCleared: 0,
      undosLeft: 3,
      undoStack: [],
      compasses: typeof options.initialCompasses === 'number' ? options.initialCompasses : 1,
      compassArmed: false,
      compassUsed: 0,
      status: 'playing',
      winPayout: 0,
      solutionMoves: deal.solutionMoves || []
    };
  }

  function takeSnapshot(state) {
    return {
      trails: {
        west: state.trails.west.map(cloneCard),
        east: state.trails.east.map(cloneCard)
      },
      selectedTrail: state.selectedTrail,
      columns: state.columns.map(function (col) { return col.map(cloneCard); }),
      stock: state.stock.map(cloneCard),
      score: state.score,
      streak: state.streak,
      maxStreak: state.maxStreak,
      suitMatches: state.suitMatches,
      cardsCleared: state.cardsCleared,
      compasses: state.compasses,
      compassArmed: false,
      compassUsed: state.compassUsed,
      status: state.status
    };
  }

  function getExposedCard(state, colIdx) {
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
    var trailKeys = ['west', 'east'];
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
      state.winPayout = calculateWinPayout(state.score, state.stock.length);
      return 'won';
    }
    if (getLegalMoves(state).length === 0 && state.stock.length === 0 && state.compasses === 0) {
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
    var otherTrail = targetTrail === 'west' ? 'east' : 'west';
    var card = getExposedCard(state, colIdx);
    var top = getTrailTop(state, targetTrail);
    if (!card || !top) {
      return { ok: false, reason: 'No exposed card in that column.' };
    }

    var usedCompass = false;
    if (state.compassArmed && state.compasses > 0) {
      usedCompass = true;
    } else if (!isLegalRankMatch(card.rank, top.rank)) {
      var otherValid = canPlayCardOnTrail(state, colIdx, otherTrail, true);
      return {
        ok: false,
        otherTrailValid: otherValid,
        reason: otherValid
          ? "That card doesn't match that trail. Try the other trail."
          : "That card doesn't match either trail."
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
      pointsEarned = 10 + (sameSuit ? 5 : 0);
    } else {
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      pointsEarned = calculateMoveScore(state.streak, sameSuit);
    }

    if (sameSuit) state.suitMatches += 1;
    state.score += pointsEarned;
    state.cardsCleared += 1;

    var removed = state.columns[colIdx].pop();
    removed.faceUp = true;
    state.trails[targetTrail].push(removed);
    state.selectedTrail = targetTrail;

    var uncovered = null;
    if (state.columns[colIdx].length > 0) {
      uncovered = state.columns[colIdx][state.columns[colIdx].length - 1];
      uncovered.faceUp = true;
    }

    var newStatus = checkEndStatus(state);

    return {
      ok: true,
      card: removed,
      trailKey: targetTrail,
      sameSuit: sameSuit,
      usedCompass: usedCompass,
      pointsEarned: pointsEarned,
      streak: state.streak,
      uncovered: uncovered,
      status: newStatus,
      winPayout: state.winPayout
    };
  }

  function drawFromStock(state, trailKey) {
    if (state.status !== 'playing') {
      return { ok: false, reason: 'Round is already over.' };
    }
    if (state.stock.length === 0) {
      return { ok: false, reason: 'Stock pile is empty.' };
    }
    var targetTrail = trailKey || state.selectedTrail;
    state.undoStack.push(takeSnapshot(state));

    var drawn = state.stock.pop();
    drawn.faceUp = true;
    state.trails[targetTrail].push(drawn);
    state.selectedTrail = targetTrail;
    state.streak = 0;
    state.compassArmed = false;

    var newStatus = checkEndStatus(state);
    return {
      ok: true,
      card: drawn,
      trailKey: targetTrail,
      stockLeft: state.stock.length,
      status: newStatus
    };
  }

  function toggleCompass(state) {
    if (state.status !== 'playing') return { ok: false, reason: 'Round is not active.' };
    if (state.compasses <= 0) {
      return { ok: false, reason: 'No Compasses available. Clear 30 cards or acquire one in Collection.' };
    }
    state.compassArmed = !state.compassArmed;
    return { ok: true, armed: state.compassArmed };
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
    state.stock = snap.stock;
    state.score = snap.score;
    state.streak = snap.streak;
    state.maxStreak = snap.maxStreak;
    state.suitMatches = snap.suitMatches;
    state.cardsCleared = snap.cardsCleared;
    state.compasses = snap.compasses;
    state.compassArmed = false;
    state.compassUsed = snap.compassUsed;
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

    var directMoves = getLegalMoves(state);
    if (directMoves.length === 0) {
      if (state.stock.length > 0) {
        return {
          type: 'stock',
          trailKey: state.selectedTrail,
          reason: 'No direct tableau matches — draw a card from Stock onto your selected trail.'
        };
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
          reason: 'No direct matches and Stock is empty — use a Compass wild to clear ' + formatCard(getExposedCard(state, deepestCol)) + '.'
        };
      }
      return { type: 'none', reason: 'No legal moves remain.' };
    }

    var MAX_DEPTH = 4;

    function search(cols, wTop, eTop, streak, depth) {
      if (depth >= MAX_DEPTH) return { chain: 0, pts: 0, depthBonus: 0 };
      var best = { chain: 0, pts: 0, depthBonus: 0 };
      for (var c = 0; c < cols.length; c++) {
        var len = cols[c].length;
        if (len === 0) continue;
        var card = cols[c][len - 1];
        var targets = [
          { key: 'west', top: wTop },
          { key: 'east', top: eTop }
        ];
        for (var t = 0; t < 2; t++) {
          if (!isLegalRankMatch(card.rank, targets[t].top.rank)) continue;
          var sameSuit = card.suit === targets[t].top.suit;
          var nextStreak = streak + 1;
          var pts = calculateMoveScore(nextStreak, sameSuit);
          var popped = cols[c].pop();
          var sub = search(
            cols,
            targets[t].key === 'west' ? card : wTop,
            targets[t].key === 'east' ? card : eTop,
            nextStreak,
            depth + 1
          );
          cols[c].push(popped);

          var totalChain = 1 + sub.chain;
          var totalPts = pts + sub.pts;
          var totalDepthBonus = len + sub.depthBonus;
          var scoreA = totalChain * 1000 + totalPts * 10 + totalDepthBonus;
          var scoreB = best.chain * 1000 + best.pts * 10 + best.depthBonus;
          if (scoreA > scoreB) {
            best = { chain: totalChain, pts: totalPts, depthBonus: totalDepthBonus };
          }
        }
      }
      return best;
    }

    var bestMove = null;
    var bestMetric = -1;
    var bestChain = 1;

    var colsCopy = state.columns.map(function (col) { return col.slice(); });
    var wTop = getTrailTop(state, 'west');
    var eTop = getTrailTop(state, 'east');

    for (var m = 0; m < directMoves.length; m++) {
      var mv = directMoves[m];
      var colDepth = colsCopy[mv.colIdx].length;
      var movePts = calculateMoveScore(state.streak + 1, mv.sameSuit);
      var popped = colsCopy[mv.colIdx].pop();
      var sub = search(
        colsCopy,
        mv.trailKey === 'west' ? mv.card : wTop,
        mv.trailKey === 'east' ? mv.card : eTop,
        state.streak + 1,
        1
      );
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

    var trailLabel = bestMove.trailKey === 'west' ? 'West' : 'East';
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
      reason: 'Play ' + formatCard(bestMove.card) + ' onto ' + trailLabel + ' ' + formatCard(bestMove.targetCard) + detail + '.'
    };
  }

  var api = {
    SUITS: SUITS,
    SUIT_SYMBOL: SUIT_SYMBOL,
    RANK_LABEL: RANK_LABEL,
    createStandardDeck: createStandardDeck,
    formatCard: formatCard,
    isLegalRankMatch: isLegalRankMatch,
    calculateMoveScore: calculateMoveScore,
    calculateWinPayout: calculateWinPayout,
    createGuaranteedDeal: createGuaranteedDeal,
    createGameState: createGameState,
    getExposedCard: getExposedCard,
    getTrailTop: getTrailTop,
    getCardsLeft: getCardsLeft,
    canPlayCardOnTrail: canPlayCardOnTrail,
    getLegalMoves: getLegalMoves,
    playCard: playCard,
    drawFromStock: drawFromStock,
    toggleCompass: toggleCompass,
    undoMove: undoMove,
    getBestHint: getBestHint
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Rules = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
