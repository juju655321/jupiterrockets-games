/* Suit & Summit — 8 Unlockable Collector's-Edition Card Decks (ultra-realistic bundled WebP backs + inline SVG fallback) */
(function (root) {
  'use strict';

  var DECKS = [
    {
      id: 'classic',
      backImage: 'assets/decks/classic-back.webp',
      name: 'Classic',
      price: 0,
      tagline: 'Crisp ivory faces, illustrated courts & crimson lattice back',
      faceBg: '#fcfaf4',
      faceBorder: '#d8cfb8',
      redColor: '#c0282c',
      blackColor: '#1b2420',
      goldAccent: '#c99738',
      courtBg: '#f6efe0',
      backPrimary: '#8c1d24',
      backSecondary: '#581016',
      backAccent: '#e5ba70',
      backPattern: 'lattice'
    },
    {
      id: 'monochrome',
      backImage: 'assets/decks/monochrome-back.webp',
      name: 'Monochrome',
      price: 250,
      tagline: 'Minimalist charcoal & slate typography, geometric obsidian back',
      faceBg: '#f7f8f9',
      faceBorder: '#c8ced4',
      redColor: '#54606b',
      blackColor: '#15191d',
      goldAccent: '#788490',
      courtBg: '#ebeff2',
      backPrimary: '#1b2026',
      backSecondary: '#0f1317',
      backAccent: '#c5ced6',
      backPattern: 'geometric'
    },
    {
      id: 'ocean-tide',
      backImage: 'assets/decks/ocean-tide-back.webp',
      name: 'Ocean Tide',
      price: 430,
      tagline: 'Sea-glass aqua faces & deep indigo wave-crest back',
      faceBg: '#eef8f8',
      faceBorder: '#a9d3d4',
      redColor: '#c94c4c',
      blackColor: '#123a4a',
      goldAccent: '#2b8a99',
      courtBg: '#dff1f2',
      backPrimary: '#10344c',
      backSecondary: '#091f30',
      backAccent: '#6cd4d9',
      backPattern: 'waves'
    },
    {
      id: 'desert-dusk',
      backImage: 'assets/decks/desert-dusk-back.webp',
      name: 'Desert Dusk',
      price: 650,
      tagline: 'Warm sandstone faces with copper accents & Petra dune-arch back',
      faceBg: '#fbf1e4',
      faceBorder: '#dfb893',
      redColor: '#b53f28',
      blackColor: '#3a2219',
      goldAccent: '#c97a3e',
      courtBg: '#f4e2cc',
      backPrimary: '#6d2d20',
      backSecondary: '#3f1711',
      backAccent: '#f0b17a',
      backPattern: 'dunes'
    },
    {
      id: 'midnight-gold',
      backImage: 'assets/decks/midnight-gold-back.webp',
      name: 'Midnight Gold',
      price: 900,
      tagline: 'Dark obsidian faces, luminous jewel suits & gold filigree back',
      faceBg: '#161b22',
      faceBorder: '#a9853b',
      redColor: '#ff6b72',
      blackColor: '#f3d488',
      goldAccent: '#e5ba70',
      courtBg: '#1f2631',
      backPrimary: '#10151d',
      backSecondary: '#090c12',
      backAccent: '#e8c16f',
      backPattern: 'filigree',
      isDarkFace: true
    },
    {
      id: 'alpine-frost',
      backImage: 'assets/decks/alpine-frost-back.webp',
      name: 'Alpine Frost',
      price: 1150,
      tagline: 'Glacial porcelain faces & ice-blue silver compass-rose back',
      faceBg: '#f3f8fc',
      faceBorder: '#b7d0e6',
      redColor: '#be3b57',
      blackColor: '#1d3654',
      goldAccent: '#6a9cc7',
      courtBg: '#e4eff9',
      backPrimary: '#1d3f63',
      backSecondary: '#11263d',
      backAccent: '#b8e0ff',
      backPattern: 'compass'
    },
    {
      id: 'jade-summit',
      backImage: 'assets/decks/jade-summit-back.webp',
      name: 'Jade Summit',
      price: 1450,
      tagline: 'Botanical ivory faces & emerald-gold mountain-ridge back',
      faceBg: '#f5f8f2',
      faceBorder: '#b2ccb6',
      redColor: '#b83735',
      blackColor: '#143827',
      goldAccent: '#c49b42',
      courtBg: '#e6efe4',
      backPrimary: '#13422c',
      backSecondary: '#0a2619',
      backAccent: '#e5ba70',
      backPattern: 'summit'
    },
    {
      id: 'royal-wonder',
      backImage: 'assets/decks/royal-wonder-back.webp',
      name: 'Royal Wonder',
      price: 1800,
      tagline: 'Antique parchment faces & crimson hammered-gold medallion back',
      faceBg: '#f7eed9',
      faceBorder: '#cca352',
      redColor: '#9e1c26',
      blackColor: '#231b14',
      goldAccent: '#c48f29',
      courtBg: '#efe0be',
      backPrimary: '#5e1420',
      backSecondary: '#360a12',
      backAccent: '#f2cb72',
      backPattern: 'medallion'
    }
  ];

  var SUIT_SYMBOL = { S: '♠', H: '♥', C: '♣', D: '♦' };
  var RANK_LABEL = {
    1: 'A', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7',
    8: '8', 9: '9', 10: '10', 11: 'J', 12: 'Q', 13: 'K'
  };

  function getDeckById(id) {
    for (var i = 0; i < DECKS.length; i++) {
      if (DECKS[i].id === id) return DECKS[i];
    }
    return DECKS[0];
  }

  function suitPath(suit, cx, cy, size, fill) {
    var s = size / 24;
    if (suit === 'H') {
      return '<path d="M0 8 C-10 -2 -12 -11 -5 -12 C-1 -12 0 -8 0 -8 C0 -8 1 -12 5 -12 C12 -11 10 -2 0 8 Z" transform="translate(' + cx + ',' + cy + ') scale(' + s + ')" fill="' + fill + '"/>';
    }
    if (suit === 'D') {
      return '<path d="M0 -12 L9 0 L0 12 L-9 0 Z" transform="translate(' + cx + ',' + cy + ') scale(' + s + ')" fill="' + fill + '"/>';
    }
    if (suit === 'S') {
      return '<path d="M0 -12 C8 -3 11 3 6 7 C3 9 1 7 0 5 C-1 7 -3 9 -6 7 C-11 3 -8 -3 0 -12 Z M-2 5 L2 5 L4 12 L-4 12 Z" transform="translate(' + cx + ',' + cy + ') scale(' + s + ')" fill="' + fill + '"/>';
    }
    return '<path d="M0 -11 C4 -11 6 -7 3 -4 C8 -5 11 -1 8 3 C6 6 2 5 1 3 L3 12 L-3 12 L-1 3 C-2 5 -6 6 -8 3 C-11 -1 -8 -5 -3 -4 C-6 -7 -4 -11 0 -11 Z" transform="translate(' + cx + ',' + cy + ') scale(' + s + ')" fill="' + fill + '"/>';
  }

  var PIP_LAYOUTS = {
    2: [[50, 34], [50, 106]],
    3: [[50, 32], [50, 70], [50, 108]],
    4: [[34, 34], [66, 34], [34, 106], [66, 106]],
    5: [[34, 34], [66, 34], [50, 70], [34, 106], [66, 106]],
    6: [[34, 32], [66, 32], [34, 70], [66, 70], [34, 108], [66, 108]],
    7: [[34, 32], [66, 32], [50, 50], [34, 70], [66, 70], [34, 108], [66, 108]],
    8: [[34, 30], [66, 30], [50, 49], [34, 70], [66, 70], [50, 91], [34, 110], [66, 110]],
    9: [[34, 28], [66, 28], [34, 54], [66, 54], [50, 70], [34, 86], [66, 86], [34, 112], [66, 112]],
    10: [[34, 27], [66, 27], [50, 42], [34, 57], [66, 57], [34, 83], [66, 83], [50, 98], [34, 113], [66, 113]]
  };

  function renderCourtArtwork(rank, suit, color, deck) {
    var gold = deck.goldAccent;
    var bg = deck.courtBg;
    var crown = '';
    var emblem = '';
    if (rank === 11) {
      // Jack: plumed cap + shield
      crown = '<path d="M36 52 Q50 38 64 52 L60 58 L40 58 Z" fill="' + color + '"/>' +
              '<path d="M58 44 Q70 34 68 48" stroke="' + gold + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
      emblem = '<path d="M40 66 L60 66 L60 82 Q50 94 40 82 Z" fill="' + color + '" opacity="0.16" stroke="' + gold + '" stroke-width="1.6"/>' +
               suitPath(suit, 50, 78, 15, color);
    } else if (rank === 12) {
      // Queen: diadem + rose medallion
      crown = '<path d="M34 55 L39 42 L46 50 L50 38 L54 50 L61 42 L66 55 Z" fill="' + gold + '" stroke="' + color + '" stroke-width="1"/>' +
              '<circle cx="50" cy="36" r="2.4" fill="' + color + '"/>';
      emblem = '<circle cx="50" cy="78" r="15" fill="' + color + '" opacity="0.14" stroke="' + gold + '" stroke-width="1.6"/>' +
               suitPath(suit, 50, 78, 16, color);
    } else {
      // King: imperial crown + crossed scepter diamond
      crown = '<path d="M32 56 L36 39 L44 49 L50 36 L56 49 L64 39 L68 56 Z" fill="' + gold + '" stroke="' + color + '" stroke-width="1.2"/>' +
              '<rect x="33" y="54" width="34" height="4.5" rx="2" fill="' + color + '"/>';
      emblem = '<rect x="36" y="64" width="28" height="28" rx="4" transform="rotate(45 50 78)" fill="' + color + '" opacity="0.14" stroke="' + gold + '" stroke-width="1.6"/>' +
               suitPath(suit, 50, 78, 17, color);
    }
    return '<rect x="22" y="26" width="56" height="88" rx="6" fill="' + bg + '" stroke="' + gold + '" stroke-width="1.2" opacity="0.95"/>' +
           '<rect x="25" y="29" width="50" height="82" rx="4" fill="none" stroke="' + color + '" stroke-width="0.6" stroke-dasharray="2 2" opacity="0.5"/>' +
           crown + emblem +
           '<line x1="32" y1="102" x2="68" y2="102" stroke="' + gold + '" stroke-width="1.2" opacity="0.7"/>';
  }

  function renderCardFaceSVG(card, deckId) {
    var deck = typeof deckId === 'string' ? getDeckById(deckId) : (deckId || DECKS[0]);
    var isRed = card.suit === 'H' || card.suit === 'D';
    var color = isRed ? deck.redColor : deck.blackColor;
    if (!deck.isDarkFace) {
      // High-contrast jumbo palette: deep navy-charcoal / vibrant berry-crimson, tinted per deck
      color = isRed ? deck.redColor : deck.blackColor;
    }
    var label = RANK_LABEL[card.rank] || String(card.rank);
    var bigSize = label === '10' ? 62 : 78;
    var cornerSize = label === '10' ? 20 : 24;
    var frame = deck.isDarkFace ? deck.goldAccent : deck.faceBorder;

    return '<svg viewBox="0 0 100 140" class="card-svg jumbo-face" aria-hidden="true">' +
      '<rect x="1" y="1" width="98" height="138" rx="11" fill="' + deck.faceBg + '" stroke="' + frame + '" stroke-width="2"/>' +
      '<rect x="5" y="5" width="90" height="130" rx="8" fill="none" stroke="' + frame + '" stroke-width="0.8" opacity="0.55"/>' +
      '<text x="13" y="27" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="' + cornerSize + '" fill="' + color + '" text-anchor="middle">' + label + '</text>' +
      suitPath(card.suit, 84, 19, 20, color) +
      '<text x="50" y="104" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="' + bigSize + '" fill="' + color + '" text-anchor="middle" letter-spacing="-2">' + label + '</text>' +
      '</svg>';
  }

  function renderCardBackSVGBase(deckId) {
    var deck = typeof deckId === 'string' ? getDeckById(deckId) : (deckId || DECKS[0]);
    var p = deck.backPrimary;
    var s = deck.backSecondary;
    var a = deck.backAccent;
    var motif = '';

    if (deck.backPattern === 'lattice') {
      motif = '<path d="M16 20 L84 120 M84 20 L16 120 M16 54 L84 120 M16 20 L84 86 M84 54 L16 120 M84 20 L16 86" stroke="' + a + '" stroke-width="0.8" opacity="0.35"/>' +
              '<polygon points="50,42 66,70 50,98 34,70" fill="' + s + '" stroke="' + a + '" stroke-width="1.6"/>' +
              '<circle cx="50" cy="70" r="7" fill="' + a + '"/>';
    } else if (deck.backPattern === 'geometric') {
      motif = '<rect x="24" y="34" width="52" height="72" fill="none" stroke="' + a + '" stroke-width="1.2" opacity="0.5"/>' +
              '<polygon points="50,34 76,70 50,106 24,70" fill="none" stroke="' + a + '" stroke-width="1.4"/>' +
              '<polygon points="50,50 64,70 50,90 36,70" fill="' + a + '" opacity="0.22"/>' +
              '<line x1="24" y1="70" x2="76" y2="70" stroke="' + a + '" stroke-width="0.9" opacity="0.6"/>';
    } else if (deck.backPattern === 'waves') {
      motif = '<path d="M14 44 Q32 32 50 44 T86 44 M14 62 Q32 50 50 62 T86 62 M14 80 Q32 68 50 80 T86 80 M14 98 Q32 86 50 98 T86 98" fill="none" stroke="' + a + '" stroke-width="1.6" opacity="0.55"/>' +
              '<circle cx="50" cy="70" r="14" fill="' + s + '" stroke="' + a + '" stroke-width="1.5"/>' +
              '<path d="M40 72 Q50 60 60 72 Q50 68 40 72 Z" fill="' + a + '"/>';
    } else if (deck.backPattern === 'dunes') {
      motif = '<path d="M18 110 L18 56 Q50 24 82 56 L82 110 Z" fill="none" stroke="' + a + '" stroke-width="1.6" opacity="0.7"/>' +
              '<path d="M28 110 L28 62 Q50 38 72 62 L72 110 Z" fill="' + s + '" stroke="' + a + '" stroke-width="1.1" opacity="0.8"/>' +
              '<circle cx="50" cy="64" r="9" fill="' + a + '" opacity="0.85"/>' +
              '<path d="M18 96 Q38 84 54 94 T82 92" fill="none" stroke="' + a + '" stroke-width="1.5"/>';
    } else if (deck.backPattern === 'filigree') {
      motif = '<circle cx="50" cy="70" r="28" fill="none" stroke="' + a + '" stroke-width="1.3" stroke-dasharray="3 2"/>' +
              '<circle cx="50" cy="70" r="18" fill="none" stroke="' + a + '" stroke-width="1.5"/>' +
              '<path d="M50 34 L54 64 L82 70 L54 76 L50 106 L46 76 L18 70 L46 64 Z" fill="' + a + '" opacity="0.82"/>';
    } else if (deck.backPattern === 'compass') {
      motif = '<circle cx="50" cy="70" r="26" fill="none" stroke="' + a + '" stroke-width="1.2" opacity="0.75"/>' +
              '<polygon points="50,36 55,65 80,70 55,75 50,104 45,75 20,70 45,65" fill="' + a + '" opacity="0.85"/>' +
              '<polygon points="34,54 50,66 66,54 54,70 66,86 50,74 34,86 46,70" fill="' + a + '" opacity="0.4"/>' +
              '<circle cx="50" cy="70" r="5" fill="' + s + '" stroke="' + a + '" stroke-width="1.4"/>';
    } else if (deck.backPattern === 'summit') {
      motif = '<path d="M14 96 L38 52 L54 76 L68 48 L86 96 Z" fill="' + s + '" stroke="' + a + '" stroke-width="1.5"/>' +
              '<path d="M38 52 L44 63 L33 63 Z M68 48 L74 60 L62 60 Z" fill="' + a + '" opacity="0.85"/>' +
              '<circle cx="50" cy="34" r="7" fill="none" stroke="' + a + '" stroke-width="1.4"/>' +
              '<path d="M18 106 L82 106" stroke="' + a + '" stroke-width="1.2" opacity="0.6"/>';
    } else {
      // Royal Wonder medallion
      motif = '<circle cx="50" cy="70" r="27" fill="' + s + '" stroke="' + a + '" stroke-width="1.8"/>' +
              '<circle cx="50" cy="70" r="21" fill="none" stroke="' + a + '" stroke-width="0.9" stroke-dasharray="2 2"/>' +
              '<polygon points="50,48 54,62 68,62 57,71 61,85 50,76 39,85 43,71 32,62 46,62" fill="' + a + '"/>' +
              '<circle cx="24" cy="24" r="3" fill="' + a + '"/><circle cx="76" cy="24" r="3" fill="' + a + '"/>' +
              '<circle cx="24" cy="116" r="3" fill="' + a + '"/><circle cx="76" cy="116" r="3" fill="' + a + '"/>';
    }

    return '<svg viewBox="0 0 100 140" class="card-svg card-back-svg" aria-hidden="true">' +
      '<rect x="0.5" y="0.5" width="99" height="139" rx="10" fill="#fbfaf6" stroke="#e6e1d6" stroke-width="1"/>' +
      '<rect x="4" y="4" width="92" height="132" rx="8" fill="' + p + '" stroke="' + a + '" stroke-width="1.2"/>' +
      '<rect x="6" y="6" width="88" height="128" rx="6" fill="none" stroke="' + a + '" stroke-width="1" opacity="0.72"/>' +
      '<rect x="10" y="10" width="80" height="120" rx="4" fill="' + s + '" opacity="0.45"/>' +
      motif +
      '</svg>';
  }

  /* Collector's-edition back: ultra-realistic image over the inline SVG fallback.
     If the image fails to load it removes itself and the inline SVG shows through. */
  function renderCardBackSVG(deckId) {
    var deck = typeof deckId === 'string' ? getDeckById(deckId) : (deckId || DECKS[0]);
    var svg = renderCardBackSVGBase(deck);
    if (!deck.backImage) return svg;
    return '<span class="card-back-art" data-deck="' + deck.id + '">' + svg +
      '<img class="card-back-img" src="' + deck.backImage + '" alt="" aria-hidden="true" draggable="false" loading="eager" decoding="sync" ' +
      'onerror="this.parentNode.classList.add(\'back-img-failed\');this.remove();">' +
      '</span>';
  }

  var preloadedBacks = {};
  function preloadDeckBack(deckId) {
    if (typeof Image === 'undefined') return null;
    var deck = typeof deckId === 'string' ? getDeckById(deckId) : (deckId || DECKS[0]);
    if (!deck.backImage) return null;
    if (preloadedBacks[deck.id]) return preloadedBacks[deck.id];
    var img = new Image();
    img.decoding = 'async';
    img.src = deck.backImage;
    preloadedBacks[deck.id] = img;
    return img;
  }
  function preloadAllDeckBacks() {
    DECKS.forEach(function (d) { preloadDeckBack(d.id); });
  }

  var api = {
    DECKS: DECKS,
    SUIT_SYMBOL: SUIT_SYMBOL,
    RANK_LABEL: RANK_LABEL,
    getDeckById: getDeckById,
    renderCardFaceSVG: renderCardFaceSVG,
    renderCardBackSVG: renderCardBackSVG,
    preloadDeckBack: preloadDeckBack,
    preloadAllDeckBacks: preloadAllDeckBacks
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Decks = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
