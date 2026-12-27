/* Suit & Summit — Interactive 6-Step Guided Training with Animated Finger Pointer */
(function (root) {
  'use strict';

  function c(rank, suit, faceUp) {
    var labels = {1:'A',2:'2',3:'3',4:'4',5:'5',6:'6',7:'7',8:'8',9:'9',10:'10',11:'J',12:'Q',13:'K'};
    return { id: labels[rank] + suit, rank: rank, suit: suit, faceUp: !!faceUp };
  }

  function createTrainingDeal() {
    return {
      anchors: {
        north: c(4, 'C', true),
        east: c(1, 'H', true),
        south: c(8, 'C', true),
        west: c(5, 'C', true)
      },
      northAnchor: c(4, 'C', true),
      eastAnchor: c(1, 'H', true),
      southAnchor: c(8, 'C', true),
      westAnchor: c(5, 'C', true),
      columns: [
        [c(1, 'S', false), c(5, 'S', false), c(3, 'S', false), c(4, 'D', false), c(7, 'C', false), c(6, 'C', true)],
        [c(7, 'S', false), c(3, 'H', false), c(8, 'S', false), c(9, 'D', false), c(11, 'S', false), c(13, 'D', true)],
        [c(13, 'H', false), c(11, 'C', false), c(10, 'C', false), c(4, 'H', false), c(5, 'D', false), c(12, 'D', true)],
        [c(12, 'C', false), c(1, 'D', false), c(6, 'H', false), c(2, 'C', false), c(3, 'D', false), c(9, 'S', true)],
        [c(6, 'D', false), c(10, 'D', false), c(7, 'D', false), c(12, 'S', false), c(11, 'H', false), c(2, 'S', true)],
        [c(9, 'H', false), c(7, 'H', false), c(13, 'S', false), c(10, 'H', false), c(1, 'C', false), c(8, 'H', true)]
      ],
      stock: [
        c(2, 'D', false), c(3, 'C', false), c(4, 'S', false), c(2, 'H', false),
        c(6, 'S', false), c(8, 'D', false), c(9, 'C', false), c(10, 'S', false),
        c(11, 'D', false), c(12, 'H', false), c(13, 'C', false), c(5, 'H', false)
      ],
      solutionMoves: []
    };
  }

  var STEPS = [
    {
      id: 'match-west',
      stepNum: 1,
      title: 'Match ±1 & Suit Bonus',
      instruction: 'Tap or drag 6♣ from Column 1 onto the West Trail (5♣). Cards match when they are 1 rank higher or lower — and matching the same suit awards a +5 Suit Bonus!',
      highlightCol: 0,
      highlightTrail: 'west',
      pointerFrom: { type: 'col', colIdx: 0 },
      pointerTo: { type: 'trail', trailKey: 'west' },
      expectAction: 'play',
      expectCol: 0,
      expectTrail: 'west'
    },
    {
      id: 'wrap-east',
      stepNum: 2,
      title: 'Ace–King Wrap on East Trail',
      instruction: 'Aces and Kings wrap around! Tap the East Trail (A♥) and tap K♦ — or drag K♦ directly onto East — to wrap King onto Ace and extend your streak.',
      highlightCol: 1,
      highlightTrail: 'east',
      pointerFrom: { type: 'col', colIdx: 1 },
      pointerTo: { type: 'trail', trailKey: 'east' },
      expectAction: 'play',
      expectCol: 1,
      expectTrail: 'east'
    },
    {
      id: 'drag-east',
      stepNum: 3,
      title: 'Drag-and-Drop & Gold Glow',
      instruction: 'Drag Q♦ from Column 3 directly onto the East Trail (K♦). All four trails — North, East, South, and West — glow gold when valid and red when invalid as you drag. (You can also tap if you prefer!)',
      highlightCol: 2,
      highlightTrail: 'east',
      pointerFrom: { type: 'col', colIdx: 2 },
      pointerTo: { type: 'trail', trailKey: 'east' },
      expectAction: 'play',
      expectCol: 2,
      expectTrail: 'east'
    },
    {
      id: 'draw-stock',
      stepNum: 4,
      title: 'Draw from the Stock Pile',
      instruction: 'Tap the Stock pile. The card pops up just above the trails, then tap or drag it onto a trail it matches by ±1 or the Ace–King wrap (only matching trails glow). Placing it resets your streak, so clear board chains first whenever possible.',
      highlightElement: '#stock-pile',
      pointerFrom: { type: 'selector', selector: '#stock-pile' },
      pointerTo: { type: 'selector', selector: '#stock-pile' },
      expectAction: 'stock',
      drawn: false,
      placeInstruction: 'The drawn card is waiting just above the trails. Tap or drag it onto a glowing trail it matches by ±1 (here, the West Trail). No match? Tap Stock for the next card.',
      placePointerFrom: { type: 'selector', selector: '#drawn-card' },
      placePointerTo: { type: 'trail', trailKey: 'west' }
    },
    {
      id: 'use-compass',
      stepNum: 5,
      title: 'Compass Wild',
      instruction: 'Tap the Compass Wild button, then play 9♠ (Column 4) onto any trail — a Compass Wild lets any open card go onto any trail, regardless of rank! The gold badge shows your charges. You earn +1 Compass Wild every 30 cards cleared.',
      highlightCol: 3,
      highlightElement: '#btn-compass',
      pointerFrom: { type: 'selector', selector: '#btn-compass' },
      pointerTo: { type: 'selector', selector: '#btn-compass' },
      pointerArmedFrom: { type: 'col', colIdx: 3 },
      pointerArmedTo: { type: 'trail', trailKey: 'selected' },
      expectAction: 'compass-play'
    },
    {
      id: 'smart-hint',
      stepNum: 6,
      title: 'Smart Context-Sensitive Hint',
      instruction: 'Tap the Hint button to see lookahead advice that spots multi-card chains and +5 suit bonuses. Tap Hint now to finish your training!',
      highlightElement: '#btn-hint',
      pointerFrom: { type: 'selector', selector: '#btn-hint' },
      pointerTo: { type: 'selector', selector: '#btn-hint' },
      expectAction: 'hint'
    }
  ];

  function createTrainingController() {
    STEPS.forEach(function (st) { if ('drawn' in st) st.drawn = false; });
    var stepIndex = 0;
    var active = true;
    var completed = false;

    return {
      isActive: function () { return active; },
      isCompleted: function () { return completed; },
      getStepIndex: function () { return stepIndex; },
      getTotalSteps: function () { return STEPS.length; },
      getCurrentStep: function () {
        if (!active || completed) return null;
        return STEPS[stepIndex] || null;
      },
      advance: function () {
        stepIndex += 1;
        if (stepIndex >= STEPS.length) {
          completed = true;
        }
        return this.getCurrentStep();
      },
      handleAction: function (actionType, detail) {
        if (!active || completed) return { matched: false };
        var step = STEPS[stepIndex];
        if (!step) return { matched: false };
        if (step.expectAction === 'play' && actionType === 'play') {
          if (detail.colIdx === step.expectCol && detail.trailKey === step.expectTrail) {
            this.advance();
            return { matched: true, completed: completed };
          }
        } else if (step.expectAction === 'stock' && actionType === 'stock') {
          step.drawn = true;
          return { matched: true, completed: false, awaitingPlace: true };
        } else if (step.expectAction === 'stock' && actionType === 'place-drawn') {
          step.drawn = false;
          this.advance();
          return { matched: true, completed: completed };
        } else if (step.expectAction === 'compass-play' && actionType === 'play' && detail.usedCompass) {
          this.advance();
          return { matched: true, completed: completed };
        } else if (step.expectAction === 'hint' && actionType === 'hint') {
          this.advance();
          return { matched: true, completed: completed };
        }
        return { matched: false };
      },
      stop: function () {
        active = false;
      }
    };
  }

  var api = {
    STEPS: STEPS,
    createTrainingDeal: createTrainingDeal,
    createTrainingController: createTrainingController
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Training = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
