/* Fableleaf Solitaire — game logic, rendering, input, audio, shop, gamepad */
(function () {
  "use strict";

  // ---------------------------------------------------------------- data
  const SUITS = [
    { key: "S", symbol: "♠", red: false, name: "Spades" },
    { key: "H", symbol: "♥", red: true, name: "Hearts" },
    { key: "D", symbol: "♦", red: true, name: "Diamonds" },
    { key: "C", symbol: "♣", red: false, name: "Clubs" },
  ];
  const RANK_LABEL = { 1: "A", 11: "J", 12: "Q", 13: "K" };
  const rankLabel = (r) => RANK_LABEL[r] || String(r);
  const isRed = (c) => SUITS[c.suit].red;
  const SAVE_KEY = "fableleaf-solitaire-save-v1";

  // Level 1 fixed friendly deal (verified solvable). Order = deal order.
  const LEVEL1_DEAL = [[1,1],[3,2],[4,0],[7,1],[4,2],[1,2],[13,3],[10,1],[11,2],[11,0],[7,2],[7,0],[12,0],[5,1],[8,2],[10,3],[12,1],[6,2],[2,0],[6,1],[6,0],[3,0],[9,1],[6,3],[9,3],[5,3],[3,3],[2,2],[4,3],[8,1],[8,0],[10,0],[13,1],[11,3],[1,3],[13,0],[2,1],[10,2],[4,1],[7,3],[1,0],[8,3],[5,0],[12,3],[2,3],[5,2],[13,2],[11,1],[9,0],[9,2],[12,2],[3,1]];

  const FALLBACK_LEVELS = {
    gameTitle: "Fableleaf Solitaire",
    obstacleRules: {
      vine: { label: "Bramble Vine", hitsRequired: 1 },
      ice: { label: "Frostglass Seal", hitsRequired: 2 },
      lock: { label: "Gilded Clasp", hitsRequired: 1 },
    },
    levels: [
      { level: 1, name: "Whispering Meadow", chapter: "Chapter I: The Sunlit Clearing", tableauLayout: [1,1,2,2,3,3,4], faceDownCounts: [0,0,1,1,2,2,3], stockSize: 36, drawCount: 1, stockRecycleLimit: null, obstacles: { placements: [] }, parMoves: 68, parScore: 1400, starThresholds: { oneStar: 900, twoStar: 1400, threeStar: 1950 }, coinRewards: { base: 100, perStarBonus: 25, streakBonusCap: 60, firstClearBonus: 50 }, tip: "Drag alternating-color cards in descending order, or send Aces straight up to the four foundations." },
      { level: 2, name: "Lantern Brook", chapter: "Chapter I: The Sunlit Clearing", tableauLayout: [1,2,2,3,3,4,4], faceDownCounts: [0,1,1,2,2,3,3], stockSize: 33, drawCount: 1, stockRecycleLimit: null, obstacles: { placements: [] }, parMoves: 74, parScore: 1650, starThresholds: { oneStar: 1100, twoStar: 1650, threeStar: 2250 }, coinRewards: { base: 120, perStarBonus: 30, streakBonusCap: 75, firstClearBonus: 60 }, tip: "Chain foundation plays back-to-back to build your Streak multiplier for extra coins." },
      { level: 3, name: "Bramble Gate", chapter: "Chapter II: The Overgrown Path", tableauLayout: [1,2,3,3,4,4,5], faceDownCounts: [0,1,2,2,3,3,4], stockSize: 30, drawCount: 1, stockRecycleLimit: null, obstacles: { placements: [ { type: "vine", column: 3, cardIndexFromTop: 2, hitsRequired: 1 }, { type: "vine", column: 5, cardIndexFromTop: 3, hitsRequired: 1 } ] }, parMoves: 80, parScore: 1900, starThresholds: { oneStar: 1300, twoStar: 1900, threeStar: 2500 }, coinRewards: { base: 150, perStarBonus: 35, streakBonusCap: 90, firstClearBonus: 70 }, tip: "Bramble Vines loosen when you move a card from a neighboring column or play to a foundation." },
    ],
  };

  const SHOP = {
    backs: [
      { id: "classic_royal_linen", name: "Classic Royal Linen", price: 0, desc: "Woven royal blue linen with a gold sprig." },
      { id: "starlit_gold_filigree", name: "Starlit Gold Filigree", price: 150, desc: "Midnight sky traced with golden starlight." },
      { id: "emerald_woodland", name: "Emerald Woodland", price: 220, desc: "Deep forest green with curling leaves." },
      { id: "crimson_velvet", name: "Crimson Velvet", price: 300, desc: "Rich velvet red with a golden crown." },
      { id: "storybook_crown_gilded", name: "Gilded Storybook Crown", price: 0, reward: true, desc: "Earned by finishing Level 10." },
    ],
    scenes: [
      { id: "whispering_meadow", name: "Whispering Meadow", price: 0, desc: "Sunlit hills, a lantern cottage and drifting petals." },
      { id: "moonlit_harbor", name: "Moonlit Harbor", price: 250, desc: "A silver moon over quiet boats and glowing docks." },
      { id: "sunlit_observatory", name: "Sunlit Observatory", price: 350, desc: "A brass dome on a hill beneath a bright sky." },
    ],
    upgrades: [
      { id: "streak_bonus", name: "Streak Bonus +", price: 120, max: 3, icon: "🔥", desc: "Each level adds +25% streak score bonus." },
      { id: "extra_undos", name: "Extra Starting Undos", price: 100, max: 3, icon: "↶", desc: "Start every level with +2 more Undos." },
      { id: "wild_charge", name: "Wild Card Charge", price: 160, max: 3, icon: "🌈", desc: "Start every level with +1 Wild Card." },
      { id: "hint_sparkle", name: "Hint Sparkle", price: 90, max: 2, icon: "✨", desc: "Hints sparkle longer and highlight every helpful move." },
    ],
  };

  // ---------------------------------------------------------------- state
  let LEVELS = FALLBACK_LEVELS;
  let save = loadSave();
  const G = {
    levelIndex: 0,
    level: null,
    tableau: [], stock: [], waste: [], foundations: [[], [], [], []],
    score: 0, moves: 0, streak: 0, bestStreak: 0, charge: 0,
    undos: 3, wilds: 1, recycles: 0,
    history: [],
    won: false, stuckShown: false,
    wildArmed: false,
    held: null,
    dealAnim: false,
  };

  function defaultSave() {
    return {
      coins: 0,
      ownedBacks: ["classic_royal_linen"],
      ownedScenes: ["whispering_meadow"],
      back: "classic_royal_linen",
      scene: "whispering_meadow",
      upgrades: { streak_bonus: 0, extra_undos: 0, wild_charge: 0, hint_sparkle: 0 },
      stars: {}, cleared: {},
      unlocked: 1,
      muted: false,
      seenHelp: false,
    };
  }
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultSave();
      const s = Object.assign(defaultSave(), JSON.parse(raw));
      s.upgrades = Object.assign(defaultSave().upgrades, s.upgrades || {});
      return s;
    } catch (e) { return defaultSave(); }
  }
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* private mode */ }
  }

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------------------------------------------------------------- audio
  const AudioFX = {
    ctx: null,
    unlocked: false,
    ensure() {
      if (save.muted || !this.unlocked) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    },
    tone(freq, dur, type, gain, when, slide) {
      const ctx = this.ensure(); if (!ctx) return;
      const t0 = ctx.currentTime + (when || 0);
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, t0);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain || 0.18, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    },
    noise(dur, gain, freq) {
      const ctx = this.ensure(); if (!ctx) return;
      const n = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const src = ctx.createBufferSource(); src.buffer = buf;
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq || 2400;
      const g = ctx.createGain(); g.gain.value = gain || 0.25;
      src.connect(f).connect(g).connect(ctx.destination);
      src.start();
    },
    flick() { this.noise(0.07, 0.22, 3200); this.tone(520, 0.06, "triangle", 0.06); },
    deal() { this.noise(0.05, 0.16, 2600); },
    snap() { this.tone(300, 0.09, "triangle", 0.16, 0, 180); this.noise(0.04, 0.12, 1500); },
    flip() { this.noise(0.06, 0.18, 4200); this.tone(700, 0.08, "sine", 0.05, 0.02, 1100); },
    bad() { this.tone(180, 0.16, "sawtooth", 0.06, 0, 120); },
    combo(mult) {
      const base = 523.25 * Math.pow(1.1225, Math.min(mult, 8));
      [0, 4, 7, 12].forEach((semi, i) => this.tone(base * Math.pow(2, semi / 12), 0.22, "sine", 0.14, i * 0.06));
    },
    wild() { [0, 3, 7, 10, 14].forEach((s, i) => this.tone(440 * Math.pow(2, s / 12), 0.25, "triangle", 0.12, i * 0.05)); },
    fanfare() { [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => this.tone(392 * Math.pow(2, s / 12), 0.35, "triangle", 0.15, i * 0.09)); },
    buy() { this.tone(880, 0.1, "square", 0.06); this.tone(1318, 0.18, "square", 0.06, 0.08); },
    win() {
      const seq = [523, 659, 784, 1046, 784, 1046, 1318];
      seq.forEach((f, i) => this.tone(f, 0.4, "triangle", 0.16, i * 0.13));
      [659, 784, 1046].forEach((f) => this.tone(f, 1.2, "sine", 0.06, 0.95));
    },
  };

  // ---------------------------------------------------------------- backdrops
  function svgWrap(inner, defs) {
    return '<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' + (defs || "") + inner + "</svg>";
  }
  function flowers(list, color) {
    return list.map(([x, y, s]) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 v26" stroke="#3f7a3a" stroke-width="3"/><circle r="7" fill="' + color + '"/><circle r="3" fill="#fff3b0"/></g>').join("");
  }
  const SCENES = {
    whispering_meadow() {
      const defs = '<defs>' +
        '<linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f2"/><stop offset=".55" stop-color="#c9ecff"/><stop offset="1" stop-color="#fff1c9"/></linearGradient>' +
        '<radialGradient id="mSun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#ffe58a"/><stop offset="1" stop-color="#ffe58a" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="mHill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccf6a"/><stop offset="1" stop-color="#4f9a4a"/></linearGradient>' +
        '<linearGradient id="mHill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fae55"/><stop offset="1" stop-color="#2d6a3c"/></linearGradient>' +
        '<linearGradient id="mBrook" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6fc3e8"/><stop offset="1" stop-color="#3d8fc4"/></linearGradient>' +
        '</defs>';
      let s = '<rect width="1600" height="1000" fill="url(#mSky)"/>';
      s += '<circle cx="1280" cy="170" r="230" fill="url(#mSun)"/><circle cx="1280" cy="170" r="78" fill="#fff4b8" stroke="#ffd86b" stroke-width="6"/>';
      const cloud = (x, y, k) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')" fill="#ffffff" opacity=".9"><ellipse cx="0" cy="0" rx="70" ry="26"/><ellipse cx="40" cy="-18" rx="46" ry="30"/><ellipse cx="-40" cy="-10" rx="40" ry="24"/></g>';
      s += cloud(260, 150, 1.1) + cloud(760, 100, .8) + cloud(1050, 230, .6);
      s += '<path d="M0 520 C 220 400, 420 470, 640 430 S 1040 380, 1260 440 S 1500 420, 1600 400 L1600 1000 L0 1000Z" fill="#a8d98a" opacity=".85"/>';
      s += '<path d="M0 600 C 260 500, 520 600, 800 540 S 1300 500, 1600 560 L1600 1000 L0 1000Z" fill="url(#mHill1)"/>';
      s += '<path d="M0 760 C 300 660, 600 800, 900 720 S 1400 680, 1600 740 L1600 1000 L0 1000Z" fill="url(#mHill2)"/>';
      s += '<path d="M700 560 C 760 680, 640 760, 760 860 S 700 960, 820 1000 L1040 1000 C 940 940, 1000 880, 900 800 S 900 660, 820 560Z" fill="url(#mBrook)" opacity=".9"/>';
      s += '<path d="M760 640 q 30 10 60 0 M740 760 q 40 12 80 0 M800 900 q 40 12 80 0" stroke="#e6f8ff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>';
      s += '<g transform="translate(690 720)"><path d="M0 40 Q 120 -30 250 40 L250 62 Q120 -6 0 62Z" fill="#9a6232" stroke="#5e3816" stroke-width="4"/>';
      s += '<path d="M0 0 Q 120 -60 250 0" stroke="#6e421c" stroke-width="7" fill="none"/><path d="M10 8 v40 M60 -12 v44 M125 -20 v46 M190 -12 v44 M240 8 v40" stroke="#6e421c" stroke-width="5"/></g>';
      s += '<g transform="translate(180 600)">';
      s += '<rect x="0" y="60" width="190" height="130" rx="6" fill="#f3dfb4" stroke="#7a4e26" stroke-width="5"/>';
      s += '<path d="M-22 70 L95 -20 L212 70 Z" fill="#b5503a" stroke="#6e2c1e" stroke-width="5"/>';
      s += '<rect x="76" y="110" width="40" height="80" rx="18" fill="#7a4e26"/>';
      s += '<circle cx="108" cy="152" r="3" fill="#f2c14e"/>';
      s += '<rect x="20" y="90" width="40" height="40" rx="6" fill="#ffe08a" stroke="#7a4e26" stroke-width="4"/>';
      s += '<rect x="132" y="90" width="40" height="40" rx="6" fill="#ffe08a" stroke="#7a4e26" stroke-width="4"/>';
      s += '<path d="M40 90 v40 M20 110 h40 M152 90 v40 M132 110 h40" stroke="#7a4e26" stroke-width="3"/>';
      s += '<rect x="150" y="-6" width="26" height="40" fill="#8d6a4a" stroke="#5e3816" stroke-width="3"/>';
      s += '<path d="M240 190 V60" stroke="#4a2e16" stroke-width="7"/><path d="M240 60 h34" stroke="#4a2e16" stroke-width="6"/>';
      s += '<circle cx="274" cy="92" r="34" fill="#ffd86b" opacity=".35"/>';
      s += '<rect x="262" y="70" width="24" height="34" rx="6" fill="#ffdf70" stroke="#4a2e16" stroke-width="4"/>';
      s += '</g>';
      const tree = (x, y, k) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><rect x="-12" y="0" width="24" height="90" rx="6" fill="#6b4423"/><circle cx="0" cy="-30" r="62" fill="#3f8a45"/><circle cx="-40" cy="0" r="44" fill="#4c9c4c"/><circle cx="42" cy="-2" r="46" fill="#367a3e"/><circle cx="10" cy="-70" r="40" fill="#55a854"/></g>';
      s += tree(1470, 560, 1.3) + tree(60, 700, 1.1) + tree(1360, 760, .8);
      s += '<path d="M0 900 C 400 860, 1200 940, 1600 880 L1600 1000 L0 1000Z" fill="#245a32"/>';
      s += flowers([[80, 930, 1.4], [150, 960, 1], [240, 925, 1.2], [420, 950, 1.3], [520, 920, .9], [1180, 940, 1.3], [1260, 915, 1], [1400, 950, 1.4], [1500, 920, 1.1], [330, 900, .8]], "#ff8fb3");
      s += flowers([[110, 905, 1], [470, 905, 1.1], [1230, 970, 1], [1460, 975, .9], [600, 960, 1]], "#fff4b0");
      return svgWrap(s, defs);
    },
    moonlit_harbor() {
      const defs = '<defs>' +
        '<linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1233"/><stop offset=".6" stop-color="#23306b"/><stop offset="1" stop-color="#4a4f8f"/></linearGradient>' +
        '<linearGradient id="hSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4a86"/><stop offset="1" stop-color="#12224d"/></linearGradient>' +
        '<radialGradient id="hMoon"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#e8eeff"/><stop offset="1" stop-color="#c9d6ff" stop-opacity="0"/></radialGradient>' +
        '</defs>';
      let s = '<rect width="1600" height="1000" fill="url(#hSky)"/>';
      let stars = "";
      for (let i = 0; i < 70; i++) {
        const x = (i * 227) % 1600, y = (i * 131) % 480, r = 1 + (i % 3) * 0.7;
        stars += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" opacity="' + (0.4 + (i % 5) * 0.12) + '"/>';
      }
      s += stars;
      s += '<circle cx="1180" cy="200" r="200" fill="url(#hMoon)"/><circle cx="1180" cy="200" r="80" fill="#f4f6ff"/><circle cx="1150" cy="180" r="14" fill="#dde3fb"/><circle cx="1205" cy="225" r="9" fill="#dde3fb"/>';
      s += '<path d="M0 560 C 300 470, 600 560, 900 500 S 1400 480, 1600 530 L1600 640 L0 640Z" fill="#1a2552"/>';
      s += '<g transform="translate(140 380)"><path d="M0 200 L20 0 L70 0 L90 200Z" fill="#f1e6cf" stroke="#2a2140" stroke-width="4"/><path d="M8 120 h76 M13 60 h66" stroke="#c9403a" stroke-width="22"/><rect x="14" y="-34" width="62" height="36" fill="#ffe08a" stroke="#2a2140" stroke-width="4"/><path d="M8 -34 L45 -64 L82 -34Z" fill="#c9403a"/><path d="M76 -16 L420 -90 L420 60Z" fill="#fff3b0" opacity=".18"/></g>';
      s += '<rect y="620" width="1600" height="380" fill="url(#hSea)"/>';
      s += '<path d="M1120 620 h120 l40 380 h-200z" fill="#dfe6ff" opacity=".18"/>';
      for (let i = 0; i < 14; i++) {
        const y = 650 + i * 24;
        s += '<path d="M' + ((i * 173) % 500) + ' ' + y + ' q 40 -8 80 0 t 80 0" stroke="#8fb0ee" stroke-width="3" fill="none" opacity=".45"/>';
        s += '<path d="M' + (900 + (i * 97) % 600) + ' ' + (y + 10) + ' q 40 -8 80 0 t 80 0" stroke="#8fb0ee" stroke-width="3" fill="none" opacity=".4"/>';
      }
      const boat = (x, y, k, hull) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-90 0 H90 L60 40 H-60Z" fill="' + hull + '" stroke="#1a1020" stroke-width="4"/><path d="M0 -10 V-150" stroke="#3a2a1a" stroke-width="6"/><path d="M6 -145 L80 -30 H6Z" fill="#f6ecd2" stroke="#3a2a1a" stroke-width="3"/><path d="M-6 -130 L-64 -30 H-6Z" fill="#e8d6ad" stroke="#3a2a1a" stroke-width="3"/></g>';
      s += boat(520, 760, 1.1, "#8a3b2a") + boat(980, 840, .8, "#2f5d50");
      s += '<g><rect x="0" y="880" width="520" height="34" fill="#6b4423" stroke="#3a2410" stroke-width="4"/><path d="M40 914 v86 M180 914 v86 M330 914 v86 M480 914 v86" stroke="#4a2e16" stroke-width="16"/>';
      [90, 260, 430].forEach((x) => { s += '<path d="M' + x + ' 880 v-70" stroke="#3a2410" stroke-width="6"/><circle cx="' + x + '" cy="826" r="30" fill="#ffd86b" opacity=".3"/><rect x="' + (x - 12) + '" y="810" width="24" height="32" rx="5" fill="#ffdf70" stroke="#3a2410" stroke-width="3"/>'; });
      s += '</g>';
      s += '<rect y="960" width="1600" height="40" fill="#0c1738" opacity=".6"/>';
      return svgWrap(s, defs);
    },
    sunlit_observatory() {
      const defs = '<defs>' +
        '<linearGradient id="oSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3e8"/><stop offset=".6" stop-color="#a9dcff"/><stop offset="1" stop-color="#ffe7b0"/></linearGradient>' +
        '<radialGradient id="oSun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffdf6e"/><stop offset="1" stop-color="#ffdf6e" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="oHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b46a"/><stop offset="1" stop-color="#8a6a34"/></linearGradient>' +
        '<linearGradient id="oDome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#c9973a"/><stop offset="1" stop-color="#7d5a1c"/></linearGradient>' +
        '</defs>';
      let s = '<rect width="1600" height="1000" fill="url(#oSky)"/>';
      s += '<circle cx="300" cy="180" r="260" fill="url(#oSun)"/><circle cx="300" cy="180" r="84" fill="#fff3b0"/>';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        s += '<path d="M' + (300 + Math.cos(a) * 110) + ' ' + (180 + Math.sin(a) * 110) + ' L' + (300 + Math.cos(a) * 170) + ' ' + (180 + Math.sin(a) * 170) + '" stroke="#ffe58a" stroke-width="8" stroke-linecap="round" opacity=".8"/>';
      }
      const cloud = (x, y, k) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')" fill="#ffffff" opacity=".85"><ellipse cx="0" cy="0" rx="80" ry="26"/><ellipse cx="40" cy="-18" rx="50" ry="30"/><ellipse cx="-46" cy="-8" rx="40" ry="22"/></g>';
      s += cloud(900, 150, 1) + cloud(1350, 260, .8);
      s += '<path d="M0 620 C 300 520, 700 640, 1000 560 S 1400 540, 1600 600 L1600 1000 L0 1000Z" fill="#c9a35c" opacity=".7"/>';
      s += '<path d="M0 720 C 400 600, 900 760, 1600 660 L1600 1000 L0 1000Z" fill="url(#oHill)"/>';
      s += '<g transform="translate(980 380)">';
      s += '<rect x="0" y="150" width="340" height="230" fill="#efe1c2" stroke="#6b4a1c" stroke-width="6"/>';
      s += '<path d="M0 150 A170 170 0 0 1 340 150 Z" fill="url(#oDome)" stroke="#6b4a1c" stroke-width="6"/>';
      s += '<path d="M170 -20 L200 150 L140 150 Z" fill="#2b3d66" stroke="#6b4a1c" stroke-width="4"/>';
      s += '<path d="M176 10 L330 -120" stroke="#6b4a1c" stroke-width="14" stroke-linecap="round"/>';
      s += '<path d="M176 10 L330 -120" stroke="#d9b25a" stroke-width="7" stroke-linecap="round"/>';
      s += '<rect x="140" y="250" width="60" height="130" rx="28" fill="#6b4a1c"/>';
      s += '<rect x="40" y="210" width="50" height="60" rx="24" fill="#9fd4ff" stroke="#6b4a1c" stroke-width="4"/>';
      s += '<rect x="250" y="210" width="50" height="60" rx="24" fill="#9fd4ff" stroke="#6b4a1c" stroke-width="4"/>';
      s += '<path d="M-10 150 H350" stroke="#6b4a1c" stroke-width="8"/>';
      s += '</g>';
      s += '<g transform="translate(420 800)"><path d="M-40 90 L0 0 L40 90" stroke="#3a2a1a" stroke-width="8" fill="none"/><path d="M-70 10 L70 -50" stroke="#caa14a" stroke-width="22" stroke-linecap="round"/><path d="M-70 10 L70 -50" stroke="#6b4a1c" stroke-width="4"/></g>';
      s += '<path d="M0 930 C 500 900, 1100 960, 1600 910 L1600 1000 L0 1000Z" fill="#6f5426"/>';
      s += flowers([[120, 950, 1.3], [220, 970, 1], [700, 960, 1.2], [820, 940, .9], [1450, 950, 1.3], [1520, 975, 1]], "#ffcf4a");
      return svgWrap(s, defs);
    },
  };

  function applyCosmetics() {
    const b = document.body;
    SHOP.backs.forEach((x) => b.classList.remove("back-" + x.id));
    SHOP.scenes.forEach((x) => b.classList.remove("scene-" + x.id));
    b.classList.add("back-" + save.back);
    b.classList.add("scene-" + save.scene);
    b.classList.toggle("sparkle-hint", (save.upgrades.hint_sparkle || 0) > 0);
    const fn = SCENES[save.scene] || SCENES.whispering_meadow;
    $("#backdrop").innerHTML = fn();
    spawnAmbient();
  }

  function spawnAmbient() {
    const layer = $("#fireflies");
    layer.innerHTML = "";
    for (let i = 0; i < 16; i++) {
      const f = document.createElement("div");
      f.className = "firefly";
      f.style.left = Math.random() * 100 + "%";
      f.style.top = 30 + Math.random() * 65 + "%";
      f.style.setProperty("--dur", 6 + Math.random() * 8 + "s");
      f.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      f.style.setProperty("--dy", (Math.random() * -60 - 10) + "px");
      f.style.animationDelay = (-Math.random() * 6) + "s";
      layer.appendChild(f);
    }
    for (let i = 0; i < 10; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "%";
      p.style.setProperty("--dur", 9 + Math.random() * 8 + "s");
      p.style.animationDelay = (-Math.random() * 12) + "s";
      layer.appendChild(p);
    }
  }

  // ---------------------------------------------------------------- card faces
  const PIP_POS = {
    2: [[50, 20], [50, 80]],
    3: [[50, 20], [50, 50], [50, 80]],
    4: [[32, 20], [68, 20], [32, 80], [68, 80]],
    5: [[32, 20], [68, 20], [50, 50], [32, 80], [68, 80]],
    6: [[32, 20], [68, 20], [32, 50], [68, 50], [32, 80], [68, 80]],
    7: [[32, 20], [68, 20], [50, 35], [32, 50], [68, 50], [32, 80], [68, 80]],
    8: [[32, 20], [68, 20], [50, 35], [32, 50], [68, 50], [50, 65], [32, 80], [68, 80]],
    9: [[32, 18], [68, 18], [32, 39], [68, 39], [50, 50], [32, 61], [68, 61], [32, 82], [68, 82]],
    10: [[32, 18], [68, 18], [50, 29], [32, 39], [68, 39], [32, 61], [68, 61], [50, 71], [32, 82], [68, 82]],
  };
  function courtSVG(rank, suit) {
    const color = SUITS[suit].red ? "#c8202e" : "#1d1d26";
    const gold = "#d9a62e";
    let head = "";
    if (rank === 11) {
      head = '<path d="M30 30 L36 14 L44 26 L50 10 L56 26 L64 14 L70 30 Z" fill="' + gold + '" stroke="#7a5a10" stroke-width="2"/>' +
        '<circle cx="50" cy="42" r="13" fill="#f7d7b5" stroke="#7a5a10" stroke-width="2"/>' +
        '<circle cx="45" cy="41" r="1.8" fill="#222"/><circle cx="55" cy="41" r="1.8" fill="#222"/>' +
        '<path d="M45 48 q5 4 10 0" stroke="#7a3a2a" stroke-width="1.6" fill="none"/>' +
        '<path d="M32 58 L50 54 L68 58 L72 90 L28 90 Z" fill="' + color + '" stroke="#222" stroke-width="2"/>' +
        '<path d="M50 56 L50 90" stroke="' + gold + '" stroke-width="3"/>';
    } else if (rank === 12) {
      head = '<path d="M32 28 L34 12 L42 22 L50 8 L58 22 L66 12 L68 28 Z" fill="' + gold + '" stroke="#7a5a10" stroke-width="2"/>' +
        '<circle cx="34" cy="12" r="3" fill="#e0407a"/><circle cx="50" cy="8" r="3" fill="#3a7bd5"/><circle cx="66" cy="12" r="3" fill="#e0407a"/>' +
        '<path d="M34 32 Q30 56 36 62 L64 62 Q70 56 66 32 Z" fill="#e8b23a"/>' +
        '<circle cx="50" cy="43" r="12" fill="#f9dcc0" stroke="#7a5a10" stroke-width="1.6"/>' +
        '<circle cx="45.5" cy="42" r="1.7" fill="#222"/><circle cx="54.5" cy="42" r="1.7" fill="#222"/>' +
        '<path d="M46 49 q4 3 8 0" stroke="#b0303a" stroke-width="1.6" fill="none"/>' +
        '<path d="M30 64 L50 58 L70 64 L76 90 L24 90 Z" fill="' + color + '" stroke="#222" stroke-width="2"/>' +
        '<circle cx="50" cy="74" r="4" fill="' + gold + '"/>';
    } else {
      head = '<path d="M28 30 L32 10 L42 22 L50 6 L58 22 L68 10 L72 30 Z" fill="' + gold + '" stroke="#7a5a10" stroke-width="2"/>' +
        '<rect x="28" y="28" width="44" height="6" fill="' + gold + '" stroke="#7a5a10" stroke-width="1.5"/>' +
        '<circle cx="50" cy="44" r="12" fill="#f7d7b5" stroke="#7a5a10" stroke-width="1.6"/>' +
        '<circle cx="45.5" cy="42" r="1.7" fill="#222"/><circle cx="54.5" cy="42" r="1.7" fill="#222"/>' +
        '<path d="M40 48 Q50 66 60 48 Q56 58 50 58 Q44 58 40 48Z" fill="#e8e2d6" stroke="#8a8070" stroke-width="1"/>' +
        '<path d="M28 64 L50 58 L72 64 L76 90 L24 90 Z" fill="' + color + '" stroke="#222" stroke-width="2"/>' +
        '<path d="M36 66 L50 90 L64 66" fill="#f4efe2" opacity=".85"/>';
    }
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + head + "</svg>";
  }
  function faceHTML(card) {
    const suit = SUITS[card.suit];
    const color = suit.red ? "red" : "black";
    const label = card.wild ? "★" : rankLabel(card.rank);
    const sym = card.wild ? "✦" : suit.symbol;
    let inner = '<div class="corner tl ' + color + '"><span class="r">' + label + '</span><span class="s">' + sym + "</span></div>" +
      '<div class="corner br ' + color + '"><span class="r">' + label + '</span><span class="s">' + sym + "</span></div>";
    if (card.wild) {
      inner += '<div class="pips"><span class="pip ace" style="left:50%;top:50%">★</span></div>';
    } else if (card.rank === 1) {
      inner += '<div class="pips"><span class="pip ace ' + color + '" style="left:50%;top:50%">' + suit.symbol + "</span></div>";
    } else if (card.rank >= 11) {
      inner += '<div class="court ' + color + '"><span class="court-letter">' + label + "</span>" + courtSVG(card.rank, card.suit) + '<span class="court-suit">' + suit.symbol + "</span></div>";
    } else {
      inner += '<div class="pips">' + PIP_POS[card.rank].map(([x, y]) =>
        '<span class="pip ' + color + (y > 50 ? " flip-pip" : "") + '" style="left:' + x + "%;top:" + y + '%">' + suit.symbol + "</span>").join("") + "</div>";
    }
    return inner;
  }

  // ---------------------------------------------------------------- dealing
  function makeDeck() {
    const d = [];
    for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ rank: r, suit: s });
    return d;
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  let cardSeq = 0;
  function mkCard(rank, suit, faceUp) {
    return { id: "c" + (++cardSeq), rank, suit, faceUp: !!faceUp, obstacle: null, wild: false };
  }

  function dealLevel(idx) {
    const levels = LEVELS.levels;
    G.levelIndex = Math.max(0, Math.min(idx, levels.length - 1));
    const L = levels[G.levelIndex];
    G.level = L;
    let order;
    if (L.level === 1) order = LEVEL1_DEAL.map(([r, s]) => ({ rank: r, suit: s }));
    else order = shuffle(makeDeck());
    const layout = L.tableauLayout || [1, 2, 3, 4, 5, 6, 7];
    const fd = L.faceDownCounts || layout.map((n) => n - 1);
    let i = 0;
    G.tableau = layout.map((n, ci) => {
      const col = [];
      for (let k = 0; k < n; k++) {
        const c = order[i++];
        col.push(mkCard(c.rank, c.suit, k >= fd[ci]));
      }
      return col;
    });
    G.stock = order.slice(i).map((c) => mkCard(c.rank, c.suit, false));
    G.waste = [];
    G.foundations = [[], [], [], []];
    // obstacles
    const placements = (L.obstacles && L.obstacles.placements) || [];
    placements.forEach((p) => {
      const col = G.tableau[p.column];
      if (!col || !col.length) return;
      const fromTop = p.cardIndexFromTop || 0;
      const idx2 = Math.max(0, Math.min(col.length - 1, col.length - 1 - fromTop));
      const card = col[idx2];
      const need = p.hitsRequired || (p.type === "ice" ? 2 : 1);
      card.obstacle = { type: p.type, hits: need, hitsRequired: need, color: isRed(card) ? "red" : "black" };
    });
    G.score = 0; G.moves = 0; G.streak = 0; G.bestStreak = 0; G.charge = 0;
    G.undos = 3 + 2 * (save.upgrades.extra_undos || 0);
    G.wilds = 1 + (save.upgrades.wild_charge || 0);
    G.recycles = 0;
    G.history = [];
    G.won = false; G.stuckShown = false; G.wildArmed = false; G.held = null;
    G.dealAnim = true;
    render();
    G.dealAnim = false;
    updateHUD();
    $("#tip-bar").textContent = L.tip || "";
    $("#level-name").textContent = "Level " + L.level + " · " + L.name;
    $("#level-chapter").textContent = L.chapter || "";
    hideModal("victory-modal"); hideModal("stuck-modal");
    let d = 0;
    $$(".card.deal-in").forEach((el) => { setTimeout(() => AudioFX.deal(), d); d += 28; });
    // Deal-in animates cards from an offset; refresh the gamepad cursor once they land so it lines up with its card.
    const dealt = $$(".card.deal-in");
    if (dealt.length) {
      const refresh = () => updateGpCursor();
      dealt[dealt.length - 1].addEventListener("animationend", refresh, { once: true });
      setTimeout(refresh, dealt.length * 30 + 500);
    }
  }

  // ---------------------------------------------------------------- rules
  function blocked(card) { return !!(card && card.obstacle && card.obstacle.hits > 0); }
  function topOf(zone, index) {
    if (zone === "waste") return G.waste[G.waste.length - 1] || null;
    if (zone === "foundation") { const f = G.foundations[index]; return f[f.length - 1] || null; }
    if (zone === "tableau") { const c = G.tableau[index]; return c[c.length - 1] || null; }
    return null;
  }
  function isRun(col, from) {
    for (let k = from; k < col.length; k++) {
      const c = col[k];
      if (!c.faceUp || blocked(c)) return false;
      if (k > from) {
        const p = col[k - 1];
        if (p.wild || c.wild) continue;
        if (!(p.rank === c.rank + 1 && isRed(p) !== isRed(c))) return false;
      }
    }
    return true;
  }
  function canPick(zone, index, cardIndex) {
    if (zone === "waste") return G.waste.length > 0 && cardIndex === G.waste.length - 1;
    if (zone === "foundation") { const f = G.foundations[index]; return f.length > 0 && cardIndex === f.length - 1 && !blocked(f[cardIndex]); }
    if (zone === "tableau") {
      const col = G.tableau[index];
      if (!col[cardIndex]) return false;
      return isRun(col, cardIndex);
    }
    return false;
  }
  function getStack(sel) {
    if (sel.zone === "waste") return [G.waste[G.waste.length - 1]];
    if (sel.zone === "foundation") { const f = G.foundations[sel.index]; return [f[f.length - 1]]; }
    return G.tableau[sel.index].slice(sel.cardIndex);
  }
  function canDrop(stack, zone, index, wild) {
    if (!stack || !stack.length) return false;
    const c = stack[0];
    if (zone === "foundation") {
      if (stack.length !== 1) return false;
      const f = G.foundations[index];
      const top = f[f.length - 1];
      if (c.wild) return true;
      if (wild) return true;
      if (!top) return c.rank === 1;
      if (top.wild) return true;
      return top.suit === c.suit && c.rank === top.rank + 1;
    }
    if (zone === "tableau") {
      const col = G.tableau[index];
      const top = col[col.length - 1];
      if (!top) return wild || c.wild || c.rank === 13;
      if (!top.faceUp || blocked(top)) return false;
      if (wild || c.wild || top.wild) return true;
      return top.rank === c.rank + 1 && isRed(top) !== isRed(c);
    }
    return false;
  }

  function snapshot() {
    const cloneCard = (c) => Object.assign({}, c, { obstacle: c.obstacle ? Object.assign({}, c.obstacle) : null });
    return JSON.stringify({
      tableau: G.tableau.map((col) => col.map(cloneCard)),
      stock: G.stock.map(cloneCard), waste: G.waste.map(cloneCard),
      foundations: G.foundations.map((f) => f.map(cloneCard)),
      score: G.score, moves: G.moves, streak: G.streak, bestStreak: G.bestStreak, charge: G.charge,
      wilds: G.wilds, recycles: G.recycles,
    });
  }
  function pushHistory() {
    G.history.push(snapshot());
    if (G.history.length > 60) G.history.shift();
  }
  function undo() {
    if (G.won) return;
    if (!G.history.length) { popupCenter("Nothing to undo"); AudioFX.bad(); return; }
    if (G.undos <= 0) { popupCenter("No Undos left"); AudioFX.bad(); return; }
    const s = JSON.parse(G.history.pop());
    G.tableau = s.tableau; G.stock = s.stock; G.waste = s.waste; G.foundations = s.foundations;
    G.score = s.score; G.moves = s.moves; G.streak = s.streak; G.bestStreak = s.bestStreak; G.charge = s.charge;
    G.wilds = s.wilds; G.recycles = s.recycles;
    G.undos--;
    G.wildArmed = false; G.held = null; G.stuckShown = false;
    hideModal("stuck-modal");
    AudioFX.flick();
    render(); updateHUD();
  }

  function multiplier() {
    const s = G.streak;
    if (s >= 8) return 5;
    if (s >= 6) return 4;
    if (s >= 4) return 3;
    if (s >= 2) return 2;
    return 1;
  }

  function popup(text, x, y, small) {
    const el = document.createElement("div");
    el.className = "popup" + (small ? " small" : "");
    el.textContent = text;
    el.style.left = x + "px"; el.style.top = y + "px";
    $("#fx-layer").appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }
  function popupCenter(text) { popup(text, window.innerWidth / 2, window.innerHeight * 0.42); }
  function popupAtEl(el, text, small) {
    if (!el) { popupCenter(text); return; }
    const r = el.getBoundingClientRect();
    popup(text, r.left + r.width / 2, r.top + r.height * 0.3, small);
  }

  // obstacle hits
  function hitObstacles(kind, ctx) {
    // kind: 'foundation' | 'tableauMove'
    const mult = multiplier();
    const cleared = [];
    G.tableau.forEach((col, ci) => {
      col.forEach((card) => {
        const o = card.obstacle;
        if (!o || o.hits <= 0) return;
        if (o.type === "vine") {
          if (kind === "foundation") o.hits--;
          else if (kind === "tableauMove" && ctx && Math.abs(ctx.fromCol - ci) === 1) o.hits--;
        } else if (o.type === "ice") {
          if (kind === "foundation") {
            if (mult >= 3) o.hits = 0; else o.hits--;
          }
        } else if (o.type === "lock") {
          if (kind === "foundation" && ctx && ctx.card && (ctx.card.rank === 1 || ctx.card.rank === 13)) o.hits--;
        }
        if (o.hits <= 0) cleared.push(card);
      });
    });
    cleared.forEach((card) => {
      const el = cardEl(card.id);
      const ob = el && el.querySelector(".obstacle");
      if (ob) ob.classList.add("clearing");
      if (!card.faceUp && el === cardEl(card.id)) {
        // will flip if exposed
      }
    });
    if (cleared.length) {
      AudioFX.combo(3);
      setTimeout(() => { revealExposed(); render(); }, 420);
    }
    return cleared.length;
  }
  function revealExposed() {
    let revealed = 0;
    G.tableau.forEach((col) => {
      const top = col[col.length - 1];
      if (top && !top.faceUp && !blocked(top)) { top.faceUp = true; revealed++; top._justFlipped = true; }
    });
    return revealed;
  }

  function addStreak(n, anchorEl) {
    G.streak += n;
    G.bestStreak = Math.max(G.bestStreak, G.streak);
    const mult = multiplier();
    G.charge += n;
    if (G.charge >= 6) {
      G.charge -= 6;
      G.wilds++;
      popupCenter("★ WILD CHARGED!");
      AudioFX.wild();
    }
    const m = $("#streak-mult");
    m.classList.remove("bump"); void m.offsetWidth; m.classList.add("bump");
    return mult;
  }

  function foundationScore(anchorEl) {
    const mult = multiplier();
    const bonus = 1 + 0.25 * (save.upgrades.streak_bonus || 0);
    const pts = Math.round(100 * mult * bonus) + (mult > 1 ? 50 : 0);
    G.score += pts;
    popupAtEl(anchorEl, "+" + pts + (mult > 1 ? " STREAK ×" + mult + "!" : ""));
  }

  // move execution. sel = {zone,index,cardIndex}; dest = {zone,index}
  function executeMove(sel, dest, wild) {
    const stack = getStack(sel);
    if (!canDrop(stack, dest.zone, dest.index, wild)) return false;
    pushHistory();
    // remove from source
    if (sel.zone === "waste") G.waste.pop();
    else if (sel.zone === "foundation") G.foundations[sel.index].pop();
    else G.tableau[sel.index].splice(sel.cardIndex);
    stack.forEach((c) => { c.faceUp = true; });
    if (dest.zone === "foundation") G.foundations[dest.index].push(stack[0]);
    else G.tableau[dest.index].push(...stack);
    G.moves++;
    if (wild) { G.wilds = Math.max(0, G.wilds - 1); G.wildArmed = false; }
    const movedCard = stack[0];
    if (wild && stack.length === 1) movedCard.wildUsed = true;

    let revealed = 0;
    if (sel.zone === "tableau") revealed = revealExposed();

    render();
    const destEl = dest.zone === "foundation"
      ? $('.foundation[data-index="' + dest.index + '"] .card:last-child')
      : $('.column[data-index="' + dest.index + '"] .card:last-child');
    if (destEl) { destEl.classList.add("snap"); }

    if (dest.zone === "foundation") {
      addStreak(1 + revealed, destEl);
      foundationScore(destEl);
      AudioFX.combo(multiplier() + G.streak);
      hitObstacles("foundation", { card: movedCard });
    } else {
      if (revealed) {
        addStreak(revealed);
        G.score += 25 * revealed;
        AudioFX.flip();
      } else {
        AudioFX.snap();
      }
      G.score += 5;
      if (sel.zone === "tableau") hitObstacles("tableauMove", { fromCol: sel.index });
      else if (sel.zone === "foundation") G.score += 0;
    }
    if (revealed && dest.zone === "foundation") { G.score += 25 * revealed; }
    updateHUD();
    setTimeout(checkEnd, 500);
    return true;
  }

  function drawStock() {
    if (G.won) return;
    const limit = G.level.stockRecycleLimit;
    if (!G.stock.length) {
      if (!G.waste.length) return;
      if (limit != null && G.recycles >= limit) { popupCenter("No more recycles"); AudioFX.bad(); return; }
      pushHistory();
      G.stock = G.waste.reverse().map((c) => { c.faceUp = false; return c; });
      G.waste = [];
      G.recycles++;
      G.moves++;
      G.streak = 0;
      AudioFX.flick();
      render(); updateHUD();
      setTimeout(checkEnd, 300);
      return;
    }
    pushHistory();
    const n = Math.min(G.level.drawCount || 1, G.stock.length);
    for (let i = 0; i < n; i++) {
      const c = G.stock.pop();
      c.faceUp = true;
      c._justFlipped = true;
      G.waste.push(c);
    }
    G.moves++;
    G.streak = 0;
    AudioFX.flick();
    render(); updateHUD();
    setTimeout(checkEnd, 300);
  }

  function sendToFoundation(sel) {
    const stack = getStack(sel);
    if (stack.length !== 1) return false;
    for (let f = 0; f < 4; f++) {
      if (canDrop(stack, "foundation", f, false)) return executeMove(sel, { zone: "foundation", index: f }, false);
    }
    return false;
  }

  // hints
  function findHints() {
    const hints = [];
    const sources = [];
    if (G.waste.length) sources.push({ zone: "waste", index: 0, cardIndex: G.waste.length - 1 });
    G.tableau.forEach((col, ci) => {
      for (let k = 0; k < col.length; k++) if (canPick("tableau", ci, k)) { sources.push({ zone: "tableau", index: ci, cardIndex: k }); break; }
    });
    G.foundations.forEach((f, fi) => { if (f.length) sources.push({ zone: "foundation", index: fi, cardIndex: f.length - 1 }); });
    // foundation first
    sources.forEach((s) => {
      if (s.zone === "foundation") return;
      const st = getStack(s);
      if (st.length !== 1) return;
      for (let f = 0; f < 4; f++) if (canDrop(st, "foundation", f, false)) { hints.push({ src: s, dest: { zone: "foundation", index: f }, pri: 0 }); break; }
    });
    sources.forEach((s) => {
      const st = getStack(s);
      for (let t = 0; t < 7; t++) {
        if (s.zone === "tableau" && s.index === t) continue;
        if (!canDrop(st, "tableau", t, false)) continue;
        let pri = 3;
        if (s.zone === "tableau") {
          const reveals = s.cardIndex > 0 && !G.tableau[s.index][s.cardIndex - 1].faceUp;
          const empties = s.cardIndex === 0;
          if (reveals) pri = 1;
          else if (empties && G.tableau[t].length === 0) continue;
          else if (s.zone === "foundation") pri = 5;
          else pri = 3;
        } else if (s.zone === "waste") pri = 2;
        else pri = 6;
        if (s.zone === "tableau" && s.cardIndex === 0 && G.tableau[t].length === 0) continue;
        hints.push({ src: s, dest: { zone: "tableau", index: t }, pri });
      }
    });
    hints.sort((a, b) => a.pri - b.pri);
    return hints;
  }

  function showHint() {
    clearHints();
    const hints = findHints();
    if (!hints.length) {
      if (G.stock.length || G.waste.length) {
        const st = $("#slot-stock");
        st.classList.add("hint-glow");
        popupAtEl(st, "Draw from the Stock");
        AudioFX.flip();
        setTimeout(clearHints, 1800 + 800 * (save.upgrades.hint_sparkle || 0));
      } else {
        popupCenter("No helpful moves");
      }
      return;
    }
    const sparkle = save.upgrades.hint_sparkle || 0;
    const list = sparkle > 0 ? hints.slice(0, 1 + sparkle) : hints.slice(0, 1);
    list.forEach((h) => {
      const srcCard = getStack(h.src)[0];
      const el = cardEl(srcCard.id);
      if (el) el.classList.add("hint-glow");
      const d = destEl(h.dest);
      if (d) d.classList.add("hint-glow");
    });
    AudioFX.flip();
    setTimeout(clearHints, 1800 + 900 * sparkle);
  }
  function clearHints() {
    $$(".hint-glow").forEach((e) => e.classList.remove("hint-glow"));
  }
  function destEl(d) {
    if (d.zone === "foundation") return $('.foundation[data-index="' + d.index + '"]');
    if (d.zone === "tableau") {
      const col = G.tableau[d.index];
      if (col.length) return cardEl(col[col.length - 1].id);
      return $('.column[data-index="' + d.index + '"]');
    }
    return null;
  }

  function toggleWild() {
    if (G.wilds <= 0) { popupCenter("No Wild Cards left"); AudioFX.bad(); return; }
    G.wildArmed = !G.wildArmed;
    $("#btn-wild").classList.toggle("armed", G.wildArmed);
    if (G.wildArmed) { popupCenter("Wild armed! Your next move can land anywhere"); AudioFX.wild(); }
    updateHUD();
  }

  // ---------------------------------------------------------------- end checks
  function foundationCount() { return G.foundations.reduce((a, f) => a + f.length, 0); }
  function checkEnd() {
    if (G.won) return;
    if (foundationCount() === 52) { victory(); return; }
    // auto-finish: all tableau face up, no obstacles, stock+waste can be played? only if no obstacles
    if (canAutoFinish()) { autoFinish(); return; }
    if (!hasAnyMove() && !G.stuckShown) {
      G.stuckShown = true;
      showModal("stuck-modal");
    }
  }
  function anyObstacle() {
    return G.tableau.some((col) => col.some((c) => blocked(c)));
  }
  function canAutoFinish() {
    if (anyObstacle()) return false;
    if (G.tableau.some((col) => col.some((c) => !c.faceUp))) return false;
    return true;
  }
  let autoTimer = null;
  function autoFinish() {
    if (autoTimer) return;
    const step = () => {
      autoTimer = null;
      if (G.won) return;
      if (foundationCount() === 52) { victory(); return; }
      // try tableau tops and waste
      for (let ci = 0; ci < 7; ci++) {
        const col = G.tableau[ci];
        if (!col.length) continue;
        const sel = { zone: "tableau", index: ci, cardIndex: col.length - 1 };
        if (sendToFoundation(sel)) { autoTimer = setTimeout(step, 110); return; }
      }
      if (G.waste.length) {
        const sel = { zone: "waste", index: 0, cardIndex: G.waste.length - 1 };
        if (sendToFoundation(sel)) { autoTimer = setTimeout(step, 110); return; }
      }
      // cycle stock/waste
      if (G.stock.length || G.waste.length) {
        // look ahead: is any card playable eventually?
        const pool = G.stock.concat(G.waste);
        const playable = pool.some((c) => {
          for (let f = 0; f < 4; f++) {
            const top = G.foundations[f][G.foundations[f].length - 1];
            if ((!top && c.rank === 1) || (top && top.suit === c.suit && c.rank === top.rank + 1) || c.wild) return true;
          }
          return false;
        });
        // also tableau might become playable? tableau tops already checked
        if (!playable) return;
        if (G.stock.length) { drawStock(); autoTimer = setTimeout(step, 110); return; }
        const limit = G.level.stockRecycleLimit;
        if (limit != null && G.recycles >= limit) return;
        drawStock(); autoTimer = setTimeout(step, 110); return;
      }
    };
    autoTimer = setTimeout(step, 350);
  }
  function hasAnyMove() {
    if (findHints().length) return true;
    if (G.stock.length) return true;
    const limit = G.level.stockRecycleLimit;
    if (G.waste.length > 1 && (limit == null || G.recycles < limit)) return true;
    if (G.wilds > 0) {
      // wild can place any single card somewhere useful; if any card exists outside foundations
      if (G.waste.length || G.tableau.some((c) => c.length)) return true;
    }
    return false;
  }

  function starsFor(score) {
    const t = G.level.starThresholds || { oneStar: 0, twoStar: 1e9, threeStar: 2e9 };
    if (score >= t.threeStar) return 3;
    if (score >= t.twoStar) return 2;
    return 1;
  }
  function victory() {
    if (G.won) return;
    G.won = true;
    const L = G.level;
    // bonus for remaining stock? no
    const moveBonus = Math.max(0, (L.parMoves || 0) - G.moves) * 10;
    G.score += moveBonus + 500;
    const stars = starsFor(G.score);
    const cr = L.coinRewards || { base: 100, perStarBonus: 25, streakBonusCap: 60, firstClearBonus: 50 };
    const first = !save.cleared[L.level];
    const streakBonus = Math.min(cr.streakBonusCap || 0, G.bestStreak * 5);
    const coins = (cr.base || 0) + (cr.perStarBonus || 0) * stars + streakBonus + (first ? (cr.firstClearBonus || 0) : 0);
    save.coins += coins;
    save.cleared[L.level] = true;
    save.stars[L.level] = Math.max(save.stars[L.level] || 0, stars);
    save.unlocked = Math.max(save.unlocked || 1, Math.min(LEVELS.levels.length, L.level + 1));
    if (L.unlockReward && L.unlockReward.type === "card_back" && !save.ownedBacks.includes(L.unlockReward.id)) {
      save.ownedBacks.push(L.unlockReward.id);
    }
    persist();
    updateHUD();
    $("#victory-title").textContent = L.name;
    $("#v-score").textContent = G.score;
    $("#v-moves").textContent = G.moves;
    $("#v-streak").textContent = "×" + Math.max(1, streakMultFor(G.bestStreak));
    $("#v-coins").textContent = "+" + coins;
    $$("#victory-stars .star").forEach((s) => s.classList.remove("lit"));
    $("#btn-next").style.display = G.levelIndex < LEVELS.levels.length - 1 ? "" : "none";
    showModal("victory-modal");
    AudioFX.win();
    cardCascade();
    for (let i = 0; i < stars; i++) {
      setTimeout(() => {
        const s = $('#victory-stars .star[data-s="' + (i + 1) + '"]');
        if (s) s.classList.add("lit");
        AudioFX.combo(i + 2);
      }, 450 + i * 380);
    }
  }
  function streakMultFor(s) {
    if (s >= 8) return 5;
    if (s >= 6) return 4;
    if (s >= 4) return 3;
    if (s >= 2) return 2;
    return 1;
  }
  function cardCascade() {
    const layer = $("#fx-layer");
    for (let i = 0; i < 26; i++) {
      const c = document.createElement("div");
      c.className = "card cascade-card";
      const faceUp = Math.random() > 0.35;
      if (!faceUp) c.classList.add("down");
      const rank = 1 + Math.floor(Math.random() * 13), suit = Math.floor(Math.random() * 4);
      c.innerHTML = '<div class="face">' + faceHTML({ rank, suit }) + '</div><div class="back"></div>';
      c.style.left = Math.random() * 100 + "vw";
      c.style.top = "0";
      c.style.setProperty("--cw", "54px");
      c.style.setProperty("--ch", "76px");
      c.style.setProperty("--dur", 2 + Math.random() * 1.8 + "s");
      c.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
      c.style.animationDelay = Math.random() * 0.8 + "s";
      layer.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }
  }

  // ---------------------------------------------------------------- rendering
  const cardEl = (id) => document.querySelector('.card[data-id="' + id + '"]');
  let layoutInfo = { cw: 92, ch: 130, fd: 14, fu: 30 };

  function computeLayout() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const board = $("#board");
    const gap = vw <= 600 ? 5 : vw <= 900 ? 8 : 10;
    const availW = Math.min(board.clientWidth || vw, vw) - 16;
    let cw = Math.floor((availW - gap * 6) / 7);
    cw = Math.max(40, Math.min(cw, vw > 900 ? 118 : 124));
    const ch = Math.round(cw * 1.4);
    const root = document.documentElement.style;
    root.setProperty("--cw", cw + "px");
    root.setProperty("--ch", ch + "px");
    root.setProperty("--gap", gap + "px");
    // vertical space for tableau
    const tab = $("#tableau");
    const top = tab.getBoundingClientRect().top;
    const boosters = $("#boosters").getBoundingClientRect().height + $("#tip-bar").getBoundingClientRect().height;
    const availH = vh - top - boosters - 8;
    let maxUnits = 1;
    G.tableau.forEach((col) => {
      let u = 0;
      col.forEach((c, k) => { if (k < col.length - 1) u += c.faceUp ? 1 : 0.45; });
      maxUnits = Math.max(maxUnits, u + 1);
    });
    let fu = Math.round(ch * 0.27);
    let fd = Math.round(ch * 0.12);
    const need = ch + (maxUnits - 1) * fu;
    if (need > availH && maxUnits > 1) {
      fu = Math.max(Math.round(ch * 0.15), Math.floor((availH - ch) / (maxUnits - 1)));
      fd = Math.max(6, Math.round(fu * 0.45));
    }
    layoutInfo = { cw, ch, fd, fu };
  }

  function obstacleHTML(card) {
    const o = card.obstacle;
    if (!o || o.hits <= 0) return "";
    const hits = o.type === "ice" && o.hits > 1 ? '<span class="hits">' + o.hits + "</span>" : "";
    return '<div class="obstacle ' + o.type + '" title="' + o.type + '">' + hits + "</div>";
  }

  function buildCard(card, opts) {
    const el = document.createElement("div");
    el.className = "card" + (card.faceUp ? "" : " down") + (card.wild ? " wild-card" : "");
    el.dataset.id = card.id;
    el.dataset.zone = opts.zone;
    el.dataset.index = String(opts.index);
    el.dataset.cardIndex = String(opts.cardIndex);
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", card.faceUp ? rankLabel(card.rank) + " of " + SUITS[card.suit].name : "Face-down card");
    el.innerHTML = '<div class="face">' + faceHTML(card) + '</div><div class="back"></div>' + obstacleHTML(card);
    el.style.transform = "translate(" + opts.x + "px," + opts.y + "px)";
    el.style.setProperty("--x", opts.x + "px");
    el.style.setProperty("--y", opts.y + "px");
    el.style.zIndex = String(opts.z || 1);
    if (card._justFlipped) { el.classList.add("flip"); delete card._justFlipped; }
    if (G.dealAnim && opts.deal) {
      el.classList.add("deal-in");
      el.style.animationDelay = (opts.dealDelay || 0) + "ms";
    }
    return el;
  }

  function render() {
    computeLayout();
    const { cw, ch, fd, fu } = layoutInfo;
    // stock
    const stockSlot = $("#slot-stock");
    stockSlot.querySelectorAll(".card, .stock-badge, .recycle-ico").forEach((e) => e.remove());
    if (G.stock.length) {
      const shown = Math.min(3, G.stock.length);
      for (let i = 0; i < shown; i++) {
        const c = G.stock[G.stock.length - shown + i];
        const el = buildCard(Object.assign({}, c, { faceUp: false, obstacle: null }), { zone: "stock", index: 0, cardIndex: i, x: -i * 1.5, y: -i * 1.5, z: i + 1 });
        el.style.pointerEvents = "none";
        stockSlot.appendChild(el);
      }
      const badge = document.createElement("div");
      badge.className = "stock-badge";
      badge.textContent = G.stock.length;
      stockSlot.appendChild(badge);
    } else {
      const r = document.createElement("div");
      r.className = "recycle-ico";
      const limit = G.level && G.level.stockRecycleLimit;
      const left = limit == null ? "" : Math.max(0, limit - G.recycles);
      r.textContent = G.waste.length && (limit == null || G.recycles < limit) ? "↻" : "";
      if (left !== "") r.dataset.left = left;
      stockSlot.appendChild(r);
    }
    // waste: show up to 3 fanned
    const wasteSlot = $("#slot-waste");
    wasteSlot.querySelectorAll(".card").forEach((e) => e.remove());
    const wn = G.waste.length;
    const showN = Math.min(3, wn);
    for (let i = wn - showN; i < wn; i++) {
      const c = G.waste[i];
      const off = (i - (wn - showN)) * Math.round(cw * 0.28);
      const el = buildCard(c, { zone: "waste", index: 0, cardIndex: i, x: showN > 1 ? off : 0, y: 0, z: i + 1 });
      if (i !== wn - 1) el.style.pointerEvents = "none";
      wasteSlot.appendChild(el);
    }
    // foundations
    for (let f = 0; f < 4; f++) {
      const slot = $('.foundation[data-index="' + f + '"]');
      slot.querySelectorAll(".card").forEach((e) => e.remove());
      const pile = G.foundations[f];
      const mark = slot.querySelector(".found-mark");
      if (mark) mark.style.opacity = pile.length ? "0" : "1";
      if (pile.length) {
        const c = pile[pile.length - 1];
        slot.appendChild(buildCard(c, { zone: "foundation", index: f, cardIndex: pile.length - 1, x: 0, y: 0, z: 2 }));
      }
    }
    // tableau
    let dealN = 0;
    G.tableau.forEach((col, ci) => {
      const colEl = $('.column[data-index="' + ci + '"]');
      colEl.querySelectorAll(".card").forEach((e) => e.remove());
      colEl.classList.toggle("empty-col", col.length === 0);
      let y = 0;
      col.forEach((c, k) => {
        const el = buildCard(c, { zone: "tableau", index: ci, cardIndex: k, x: 0, y, z: k + 1, deal: true, dealDelay: dealN * 30 });
        dealN++;
        colEl.appendChild(el);
        if (k < col.length - 1) y += c.faceUp ? fu : fd;
      });
      colEl.style.height = Math.max(ch, y + ch) + "px";
    });
    updateGpCursor();
  }

  function updateHUD() {
    $("#score").textContent = G.score;
    $("#moves").textContent = G.moves;
    $("#coins").textContent = save.coins;
    $("#shop-coins").textContent = save.coins;
    const m = multiplier();
    $("#streak-mult").textContent = "×" + m;
    const within = G.streak >= 8 ? 100 : ((G.streak % 2) / 2) * 100;
    $("#streak-fill").style.width = (G.streak === 0 ? 0 : G.streak >= 8 ? 100 : Math.min(100, (G.streak / 8) * 100)) + "%";
    $("#charge-fill").style.width = (G.charge / 6) * 100 + "%";
    $("#charge-count").textContent = "";
    $("#undo-count").textContent = G.undos;
    $("#wild-count").textContent = G.wilds;
    $("#btn-undo").disabled = G.undos <= 0 || !G.history.length;
    $("#btn-wild").classList.toggle("armed", G.wildArmed);
    $("#btn-mute").classList.toggle("muted", !!save.muted);
    $("#btn-mute").setAttribute("aria-label", save.muted ? "Unmute sound" : "Mute sound");
    void within;
  }

  // ---------------------------------------------------------------- pointer drag & drop
  const drag = { active: false, moved: false, sel: null, cards: [], startX: 0, startY: 0, offX: 0, offY: 0, pointerId: null, origin: [], tilt: 0 };
  let lastTap = { id: null, t: 0 };

  function zoneOf(el) {
    const z = el.closest("[data-zone]");
    if (!z) return null;
    return { zone: z.dataset.zone, index: Number(z.dataset.index || 0), el: z };
  }

  function onPointerDown(e) {
    if (G.won || drag.active) return;
    if (e.button != null && e.button !== 0) return;
    AudioFX.ensure();
    const cardNode = e.target.closest(".card");
    const slot = e.target.closest(".slot, .column");
    if (!slot) return;
    const zone = slot.dataset.zone;
    if (zone === "stock") {
      drag.stockTap = true; drag.pointerId = e.pointerId; drag.startX = e.clientX; drag.startY = e.clientY;
      return;
    }
    if (!cardNode) return;
    const sel = { zone: cardNode.dataset.zone, index: Number(cardNode.dataset.index), cardIndex: Number(cardNode.dataset.cardIndex) };
    if (sel.zone === "stock") return;
    const card = cardFromSel(sel);
    if (card && blocked(card) && card.faceUp) {
      cardNode.classList.add("shake");
      setTimeout(() => cardNode.classList.remove("shake"), 380);
      popupAtEl(cardNode, obstacleHint(card), true);
      AudioFX.bad();
      return;
    }
    if (!canPick(sel.zone, sel.index, sel.cardIndex)) return;
    drag.active = true; drag.moved = false; drag.sel = sel; drag.pointerId = e.pointerId;
    drag.startX = e.clientX; drag.startY = e.clientY;
    const r = cardNode.getBoundingClientRect();
    drag.offX = e.clientX - r.left; drag.offY = e.clientY - r.top;
    try { cardNode.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  }
  function obstacleHint(card) {
    const o = card.obstacle;
    if (!o) return "";
    if (o.type === "vine") return "Vines! Move a neighboring column or play to a foundation";
    if (o.type === "ice") return "Frostglass! " + o.hits + " more foundation play" + (o.hits > 1 ? "s" : "");
    return "Locked! Send an Ace or King to a foundation";
  }
  function cardFromSel(sel) {
    if (sel.zone === "waste") return G.waste[sel.cardIndex];
    if (sel.zone === "foundation") return G.foundations[sel.index][sel.cardIndex];
    if (sel.zone === "tableau") return G.tableau[sel.index][sel.cardIndex];
    return null;
  }

  function beginDragVisual() {
    const stack = getStack(drag.sel);
    const layer = $("#drag-layer");
    layer.innerHTML = "";
    drag.cards = [];
    drag.origin = [];
    const step = layoutInfo.fu;
    stack.forEach((c, i) => {
      const src = cardEl(c.id);
      if (!src) return;
      const r = src.getBoundingClientRect();
      drag.origin.push({ left: r.left, top: r.top });
      src.classList.add("ghost-src");
      const clone = src.cloneNode(true);
      clone.classList.remove("ghost-src", "hint-glow", "flip", "deal-in", "snap");
      clone.classList.add("dragging");
      clone.style.position = "absolute";
      clone.style.left = r.left + "px";
      clone.style.top = (r.top) + "px";
      clone.style.transform = "rotate(0deg) scale(1.04)";
      clone.style.zIndex = String(100 + i);
      clone.style.margin = "0";
      layer.appendChild(clone);
      drag.cards.push(clone);
    });
    void step;
    highlightTargets(true);
    AudioFX.flick();
  }

  function highlightTargets(on) {
    $$(".drop-ok, .drop-hot").forEach((e) => e.classList.remove("drop-ok", "drop-hot"));
    if (!on || !drag.sel) return;
    const stack = getStack(drag.sel);
    for (let f = 0; f < 4; f++) {
      if (canDrop(stack, "foundation", f, G.wildArmed)) $('.foundation[data-index="' + f + '"]').classList.add("drop-ok");
    }
    for (let t = 0; t < 7; t++) {
      if (drag.sel.zone === "tableau" && drag.sel.index === t) continue;
      if (canDrop(stack, "tableau", t, G.wildArmed)) {
        const col = G.tableau[t];
        const el = col.length ? cardEl(col[col.length - 1].id) : $('.column[data-index="' + t + '"]');
        if (el) el.classList.add("drop-ok");
      }
    }
  }

  function onPointerMove(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true;
      beginDragVisual();
    }
    if (!drag.moved) return;
    const tilt = Math.max(-8, Math.min(8, dx * 0.04));
    drag.cards.forEach((clone, i) => {
      const o = drag.origin[i];
      clone.style.left = (o.left + dx) + "px";
      clone.style.top = (o.top + dy) + "px";
      clone.style.transform = "rotate(" + tilt + "deg) scale(1.05)";
    });
    const target = dropTargetAt(e.clientX, e.clientY);
    $$(".drop-hot").forEach((x) => x.classList.remove("drop-hot"));
    if (target && target.ok && target.el) target.el.classList.add("drop-hot");
    e.preventDefault();
  }

  function dropTargetAt(x, y) {
    const els = document.elementsFromPoint(x, y);
    for (const el of els) {
      if (el.closest("#drag-layer")) continue;
      const z = el.closest(".foundation, .column, .card");
      if (!z) continue;
      let zone, index, host;
      if (z.classList.contains("card")) {
        zone = z.dataset.zone; index = Number(z.dataset.index); 
      } else {
        zone = z.dataset.zone; index = Number(z.dataset.index || 0);
      }
      if (zone === "foundation") host = $('.foundation[data-index="' + index + '"]');
      else if (zone === "tableau") {
        const col = G.tableau[index];
        host = col.length ? cardEl(col[col.length - 1].id) : $('.column[data-index="' + index + '"]');
      } else continue;
      if (drag.sel.zone === zone && drag.sel.index === index && zone === "tableau") return { zone, index, ok: false, el: host };
      const ok = canDrop(getStack(drag.sel), zone, index, G.wildArmed);
      return { zone, index, ok, el: host };
    }
    // proximity fallback: nearest column/foundation within card width
    return nearestTarget(x, y);
  }
  function nearestTarget(x, y) {
    let best = null, bestD = Infinity;
    const consider = (zone, index, el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = Math.max(r.left, Math.min(x, r.right));
      const cy = Math.max(r.top, Math.min(y, r.bottom));
      const d = Math.hypot(x - cx, y - cy);
      if (d < bestD) { bestD = d; best = { zone, index, el }; }
    };
    for (let f = 0; f < 4; f++) consider("foundation", f, $('.foundation[data-index="' + f + '"]'));
    for (let t = 0; t < 7; t++) {
      const col = G.tableau[t];
      consider("tableau", t, col.length ? cardEl(col[col.length - 1].id) : $('.column[data-index="' + t + '"]'));
    }
    if (best && bestD < layoutInfo.cw * 0.6) {
      best.ok = !(drag.sel.zone === best.zone && drag.sel.index === best.index && best.zone === "tableau") && canDrop(getStack(drag.sel), best.zone, best.index, G.wildArmed);
      return best;
    }
    return null;
  }

  function onPointerUp(e) {
    if (drag.stockTap && e.pointerId === drag.pointerId) {
      drag.stockTap = false;
      if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 10) drawStock();
      return;
    }
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const sel = drag.sel;
    drag.active = false;
    if (!drag.moved) {
      // tap
      handleTap(sel, e);
      drag.sel = null;
      return;
    }
    const target = dropTargetAt(e.clientX, e.clientY);
    highlightTargets(false);
    if (target && target.ok) {
      const wild = G.wildArmed && !canDrop(getStack(sel), target.zone, target.index, false);
      cleanupDrag();
      executeMove(sel, { zone: target.zone, index: target.index }, wild);
    } else {
      snapBack();
      if (target) AudioFX.bad();
    }
    drag.sel = null;
  }
  function cleanupDrag() {
    $("#drag-layer").innerHTML = "";
    $$(".ghost-src").forEach((e) => e.classList.remove("ghost-src"));
    drag.cards = [];
  }
  function snapBack() {
    const cards = drag.cards.slice();
    const origins = drag.origin.slice();
    cards.forEach((clone, i) => {
      clone.style.transition = "left .28s cubic-bezier(.2,.8,.3,1.2), top .28s cubic-bezier(.2,.8,.3,1.2), transform .28s";
      clone.style.left = origins[i].left + "px";
      clone.style.top = origins[i].top + "px";
      clone.style.transform = "rotate(0deg) scale(1)";
    });
    setTimeout(() => { cleanupDrag(); render(); }, 290);
  }

  function handleTap(sel, e) {
    const now = performance.now();
    const card = cardFromSel(sel);
    const id = card ? card.id : null;
    if (id && lastTap.id === id && now - lastTap.t < 380) {
      lastTap = { id: null, t: 0 };
      if (!sendToFoundation(sel)) {
        const el = cardEl(id);
        if (el) { el.classList.add("shake"); setTimeout(() => el.classList.remove("shake"), 380); }
        AudioFX.bad();
      }
      return;
    }
    lastTap = { id, t: now };
    // single tap with wild armed: try auto place
    if (G.wildArmed && card) {
      for (let f = 0; f < 4; f++) {
        if (getStack(sel).length === 1 && executeMove(sel, { zone: "foundation", index: f }, !canDrop(getStack(sel), "foundation", f, false))) return;
      }
    }
  }

  function onPointerCancel(e) {
    if (drag.active) { drag.active = false; if (drag.moved) snapBack(); highlightTargets(false); drag.sel = null; }
    drag.stockTap = false;
  }

  // ---------------------------------------------------------------- modals
  function showModal(id) { const m = document.getElementById(id); if (m) m.hidden = false; }
  function hideModal(id) { const m = document.getElementById(id); if (m) m.hidden = true; }
  function anyModalOpen() { return $$(".modal-backdrop").some((m) => !m.hidden); }

  // ---------------------------------------------------------------- shop
  let shopTab = "backs";
  function renderShop() {
    $("#shop-coins").textContent = save.coins;
    $$(".shop-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === shopTab));
    const grid = $("#shop-grid");
    grid.innerHTML = "";
    if (shopTab === "upgrades") {
      SHOP.upgrades.forEach((u) => {
        const lvl = save.upgrades[u.id] || 0;
        const maxed = lvl >= u.max;
        const price = u.price * (lvl + 1);
        const item = document.createElement("div");
        item.className = "shop-item";
        item.dataset.id = u.id;
        item.innerHTML = '<div class="preview-upgrade">' + u.icon + "</div><h3>" + u.name + "</h3><p>" + u.desc + '</p><div class="lvl">Level ' + lvl + " / " + u.max + "</div>";
        const b = document.createElement("button");
        b.className = "wood-btn";
        b.dataset.buy = u.id;
        b.innerHTML = maxed ? "MAX" : '<span class="coin-icon"></span> ' + price;
        b.disabled = maxed;
        item.appendChild(b);
        grid.appendChild(item);
      });
      return;
    }
    const list = SHOP[shopTab];
    list.forEach((it) => {
      const ownedList = shopTab === "backs" ? save.ownedBacks : save.ownedScenes;
      const equipped = shopTab === "backs" ? save.back === it.id : save.scene === it.id;
      const owned = ownedList.includes(it.id);
      if (it.reward && !owned) return;
      const item = document.createElement("div");
      item.className = "shop-item" + (equipped ? " equipped" : "");
      item.dataset.id = it.id;
      let preview = "";
      if (shopTab === "backs") {
        preview = '<div class="preview-back back-' + it.id + '"><div class="card down"><div class="face"></div><div class="back"></div></div></div>';
      } else {
        preview = '<div class="preview-scene">' + (SCENES[it.id] || SCENES.whispering_meadow)() + "</div>";
      }
      item.innerHTML = preview + "<h3>" + it.name + "</h3><p>" + it.desc + "</p>";
      const b = document.createElement("button");
      b.className = "wood-btn";
      b.dataset.buy = it.id;
      if (equipped) b.textContent = "Equipped ✓";
      else if (owned) b.textContent = "Equip";
      else b.innerHTML = '<span class="coin-icon"></span> ' + it.price;
      item.appendChild(b);
      grid.appendChild(item);
    });
  }
  function shopAction(id) {
    const msg = $("#shop-msg");
    if (shopTab === "upgrades") {
      const u = SHOP.upgrades.find((x) => x.id === id);
      const lvl = save.upgrades[u.id] || 0;
      if (lvl >= u.max) return;
      const price = u.price * (lvl + 1);
      if (save.coins < price) { msg.textContent = "Not enough coins yet. Finish tales to earn more!"; AudioFX.bad(); return; }
      save.coins -= price;
      save.upgrades[u.id] = lvl + 1;
      persist();
      AudioFX.fanfare();
      msg.textContent = u.name + " upgraded to level " + (lvl + 1) + "!";
      if (u.id === "hint_sparkle") document.body.classList.add("sparkle-hint");
      renderShop(); updateHUD();
      return;
    }
    const it = SHOP[shopTab].find((x) => x.id === id);
    const ownedKey = shopTab === "backs" ? "ownedBacks" : "ownedScenes";
    const equipKey = shopTab === "backs" ? "back" : "scene";
    if (!save[ownedKey].includes(id)) {
      if (save.coins < it.price) { msg.textContent = "Not enough coins yet. Finish tales to earn more!"; AudioFX.bad(); return; }
      save.coins -= it.price;
      save[ownedKey].push(id);
      msg.textContent = it.name + " unlocked!";
      AudioFX.fanfare();
    } else {
      AudioFX.buy();
      msg.textContent = it.name + " equipped!";
    }
    save[equipKey] = id;
    persist();
    applyCosmetics();
    renderShop(); updateHUD();
  }
  function openShop() { $("#shop-msg").textContent = ""; renderShop(); showModal("shop-modal"); AudioFX.flick(); }

  // ---------------------------------------------------------------- levels map
  function renderLevels() {
    const grid = $("#levels-grid");
    grid.innerHTML = "";
    LEVELS.levels.forEach((L, i) => {
      const b = document.createElement("button");
      const locked = L.level > (save.unlocked || 1);
      b.className = "level-node" + (locked ? " locked" : "") + (i === G.levelIndex ? " current" : "");
      const st = save.stars[L.level] || 0;
      b.innerHTML = "<span>" + (locked ? "🔒" : L.level) + "</span><small>" + L.name + '</small><span class="nstars">' + "★".repeat(st) + "☆".repeat(3 - st) + "</span>";
      b.disabled = locked;
      b.addEventListener("click", () => { hideModal("levels-modal"); dealLevel(i); });
      grid.appendChild(b);
    });
  }

  // ---------------------------------------------------------------- gamepad
  const GP = { cursor: { row: 1, col: 0 }, prev: {}, lastMove: 0, connected: false };
  function gpZones() {
    // row 0: stock(0), waste(1), foundations 0..3 at cols 3..6
    return GP.cursor.row;
  }
  function gpSelection() {
    const c = GP.cursor;
    if (c.row === 0) {
      if (c.col === 0) return { zone: "stock", index: 0 };
      if (c.col === 1) return { zone: "waste", index: 0, cardIndex: G.waste.length - 1 };
      if (c.col >= 3) return { zone: "foundation", index: c.col - 3, cardIndex: (G.foundations[c.col - 3].length - 1) };
      return { zone: "waste", index: 0, cardIndex: G.waste.length - 1 };
    }
    const col = G.tableau[c.col];
    let k = col.length - 1;
    // choose the highest face-up run start? use top card by default; if held from deeper, keep
    return { zone: "tableau", index: c.col, cardIndex: k };
  }
  function gpCursorEl() {
    const c = GP.cursor;
    if (c.row === 0) {
      if (c.col === 0) return $("#slot-stock");
      if (c.col === 1) return G.waste.length ? cardEl(G.waste[G.waste.length - 1].id) : $("#slot-waste");
      if (c.col === 2) return $("#slot-waste");
      const f = G.foundations[c.col - 3];
      return f.length ? cardEl(f[f.length - 1].id) : $('.foundation[data-index="' + (c.col - 3) + '"]');
    }
    const col = G.tableau[c.col];
    return col.length ? cardEl(col[col.length - 1].id) : $('.column[data-index="' + c.col + '"]');
  }
  function updateGpCursor() {
    const cur = $("#gp-cursor");
    if (!GP.connected) { cur.hidden = true; return; }
    const el = gpCursorEl();
    if (!el) { cur.hidden = true; return; }
    const r = el.getBoundingClientRect();
    cur.hidden = false;
    cur.style.left = r.left - 5 + "px";
    cur.style.top = r.top - 5 + "px";
    cur.style.width = r.width + 10 + "px";
    cur.style.height = r.height + 10 + "px";
    cur.classList.toggle("holding", !!G.held);
    $$(".selected-src").forEach((e) => e.classList.remove("selected-src"));
    if (G.held) {
      getStack(G.held).forEach((c) => { const ce = cardEl(c.id); if (ce) ce.classList.add("selected-src"); });
    }
  }
  function gpMove(dx, dy) {
    const c = GP.cursor;
    if (dx) {
      c.col = (c.col + dx + 7) % 7;
      if (c.row === 0 && c.col === 2) c.col = dx > 0 ? 3 : 1;
    }
    if (dy) {
      if (dy > 0) c.row = 1; else c.row = 0;
      if (c.row === 0 && c.col === 2) c.col = 1;
    }
    AudioFX.deal();
    updateGpCursor();
  }
  function gpConfirm() {
    if (anyModalOpen()) {
      const open = $$(".modal-backdrop").find((m) => !m.hidden);
      const btn = open && open.querySelector(".gold-btn");
      if (btn && btn.offsetParent !== null) btn.click();
      return;
    }
    const sel = gpSelection();
    if (!G.held) {
      if (sel.zone === "stock") { drawStock(); return; }
      // pick deepest? pick the top card; if top run, cardIndex is top. For stacks, pick start of run if user wants whole run: pick first movable in run
      if (sel.zone === "tableau") {
        const col = G.tableau[sel.index];
        let start = col.length - 1;
        while (start > 0 && canPick("tableau", sel.index, start - 1)) start--;
        sel.cardIndex = start;
      }
      if (sel.cardIndex < 0 || !canPick(sel.zone, sel.index, sel.cardIndex)) { AudioFX.bad(); return; }
      G.held = sel;
      AudioFX.flick();
      highlightHeldTargets();
      updateGpCursor();
      return;
    }
    // drop
    const held = G.held;
    if (sel.zone === "stock") { G.held = null; highlightTargets(false); updateGpCursor(); return; }
    if (held.zone === sel.zone && held.index === sel.index) { G.held = null; $$(".drop-ok").forEach((e) => e.classList.remove("drop-ok")); updateGpCursor(); return; }
    const stack = getStack(held);
    const wild = G.wildArmed && !canDrop(stack, sel.zone, sel.index, false);
    $$(".drop-ok").forEach((e) => e.classList.remove("drop-ok"));
    G.held = null;
    if (!executeMove(held, { zone: sel.zone, index: sel.index }, wild)) AudioFX.bad();
    updateGpCursor();
  }
  function highlightHeldTargets() {
    $$(".drop-ok").forEach((e) => e.classList.remove("drop-ok"));
    if (!G.held) return;
    const stack = getStack(G.held);
    for (let f = 0; f < 4; f++) if (canDrop(stack, "foundation", f, G.wildArmed)) $('.foundation[data-index="' + f + '"]').classList.add("drop-ok");
    for (let t = 0; t < 7; t++) {
      if (G.held.zone === "tableau" && G.held.index === t) continue;
      if (canDrop(stack, "tableau", t, G.wildArmed)) $('.column[data-index="' + t + '"]').classList.add("drop-ok");
    }
  }
  function pollGamepad(ts) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null;
    for (const p of pads) if (p) { gp = p; break; }
    if (gp) {
      if (!GP.connected) { GP.connected = true; updateGpCursor(); }
      const pressed = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
      const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
      const now = {
        left: pressed(14) || ax < -0.5, right: pressed(15) || ax > 0.5,
        up: pressed(12) || ay < -0.5, down: pressed(13) || ay > 0.5,
        a: pressed(0), b: pressed(1), x: pressed(2), y: pressed(3), start: pressed(9),
      };
      const edge = (k) => now[k] && !GP.prev[k];
      const repeatOk = ts - GP.lastMove > 180;
      if (edge("left") || (now.left && repeatOk && GP.prev.left)) { gpMove(-1, 0); GP.lastMove = ts; }
      if (edge("right") || (now.right && repeatOk && GP.prev.right)) { gpMove(1, 0); GP.lastMove = ts; }
      if (edge("up") || (now.up && repeatOk && GP.prev.up)) { gpMove(0, -1); GP.lastMove = ts; }
      if (edge("down") || (now.down && repeatOk && GP.prev.down)) { gpMove(0, 1); GP.lastMove = ts; }
      if (edge("a")) gpConfirm();
      if (edge("b")) { if (G.held) { G.held = null; $$(".drop-ok").forEach((e) => e.classList.remove("drop-ok")); updateGpCursor(); } else undo(); }
      if (edge("x")) drawStock();
      if (edge("y")) showHint();
      GP.prev = now;
    }
    requestAnimationFrame(pollGamepad);
  }

  // ---------------------------------------------------------------- wiring
  function unlockAudio() { AudioFX.unlocked = true; }
  window.addEventListener("pointerdown", unlockAudio, { capture: true });
  window.addEventListener("keydown", unlockAudio, { capture: true });

  function bindUI() {
    const board = $("#board");
    board.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    board.addEventListener("dblclick", (e) => {
      const cn = e.target.closest(".card");
      if (!cn || G.won) return;
      const sel = { zone: cn.dataset.zone, index: Number(cn.dataset.index), cardIndex: Number(cn.dataset.cardIndex) };
      if (sel.zone === "stock") return;
      if (!canPick(sel.zone, sel.index, sel.cardIndex)) return;
      sendToFoundation(sel);
    });
    window.addEventListener("resize", () => { render(); updateGpCursor(); });
    window.addEventListener("contextmenu", (e) => { if (e.target.closest("#board")) e.preventDefault(); });

    $("#btn-undo").addEventListener("click", undo);
    $("#btn-hint").addEventListener("click", showHint);
    $("#btn-wild").addEventListener("click", toggleWild);
    $("#btn-restart").addEventListener("click", () => dealLevel(G.levelIndex));
    $("#btn-shop").addEventListener("click", openShop);
    $("#btn-victory-shop").addEventListener("click", () => { hideModal("victory-modal"); openShop(); });
    $("#btn-help").addEventListener("click", () => showModal("help-modal"));
    $("#btn-levels").addEventListener("click", () => { renderLevels(); showModal("levels-modal"); });
    $("#btn-mute").addEventListener("click", () => { save.muted = !save.muted; persist(); updateHUD(); if (!save.muted) AudioFX.buy(); });
    $("#btn-next").addEventListener("click", () => dealLevel(G.levelIndex + 1));
    $("#btn-replay").addEventListener("click", () => dealLevel(G.levelIndex));
    $("#btn-stuck-undo").addEventListener("click", () => { hideModal("stuck-modal"); undo(); });
    $("#btn-stuck-restart").addEventListener("click", () => dealLevel(G.levelIndex));
    $$("[data-close]").forEach((b) => b.addEventListener("click", () => hideModal(b.dataset.close)));
    $$(".modal-backdrop").forEach((m) => m.addEventListener("pointerdown", (e) => { if (e.target === m && m.id !== "victory-modal") m.hidden = true; }));
    $$(".shop-tab").forEach((t) => t.addEventListener("click", () => { shopTab = t.dataset.tab; $("#shop-msg").textContent = ""; renderShop(); AudioFX.deal(); }));
    $("#shop-grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-buy]");
      if (b && !b.disabled) shopAction(b.dataset.buy);
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "z" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undo(); }
      else if (e.key === "u" || e.key === "U") undo();
      else if (e.key === "h" || e.key === "H") showHint();
      else if (e.key === " ") { e.preventDefault(); drawStock(); }
      else if (e.key === "Escape") $$(".modal-backdrop").forEach((m) => { if (m.id !== "victory-modal") m.hidden = true; });
    });
    window.addEventListener("gamepadconnected", () => { GP.connected = true; updateGpCursor(); });
  }

  async function loadLevels() {
    if (location.protocol === "file:") { LEVELS = FALLBACK_LEVELS; return; }
    try {
      const res = await fetch("levels.json", { cache: "no-store" });
      if (!res.ok) throw new Error("levels " + res.status);
      const data = await res.json();
      if (data && Array.isArray(data.levels) && data.levels.length) LEVELS = data;
    } catch (e) {
      LEVELS = FALLBACK_LEVELS;
    }
  }

  async function init() {
    bindUI();
    applyCosmetics();
    await loadLevels();
    const params = new URLSearchParams(location.search);
    let start = 0;
    const lv = Number(params.get("level"));
    if (lv >= 1) start = lv - 1;
    dealLevel(start);
    if (!save.seenHelp) { showModal("help-modal"); save.seenHelp = true; persist(); }
    requestAnimationFrame(pollGamepad);
  }

  // QA / debug hook
  window.Fableleaf = {
    state: () => ({
      level: G.level && G.level.level,
      score: G.score, moves: G.moves, streak: G.streak, multiplier: multiplier(),
      coins: save.coins, undos: G.undos, wilds: G.wilds,
      stock: G.stock.length, waste: G.waste.map((c) => rankLabel(c.rank) + SUITS[c.suit].key),
      foundations: G.foundations.map((f) => f.length),
      tableau: G.tableau.map((col) => col.map((c) => rankLabel(c.rank) + SUITS[c.suit].key + (c.faceUp ? "" : "v") + (blocked(c) ? "[" + c.obstacle.type + "]" : ""))),
      back: save.back, scene: save.scene, ownedBacks: save.ownedBacks.slice(), ownedScenes: save.ownedScenes.slice(),
      upgrades: Object.assign({}, save.upgrades),
      levelsLoaded: LEVELS.levels.length,
      won: G.won,
    }),
    addCoins: (n) => { save.coins += n; persist(); updateHUD(); renderShop(); },
    loadLevel: (n) => dealLevel(n - 1),
    findHints,
    resetSave: () => { save = defaultSave(); persist(); applyCosmetics(); updateHUD(); },
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
