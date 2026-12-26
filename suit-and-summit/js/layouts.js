/* Uncle Gary's World Tour Solitaire — 21 board layout styles */
(function (root) {
  'use strict';

  var LAYOUTS = [
    { id: 'classic', name: 'Classic Columns', description: 'Six even columns of six.', counts: [6, 6, 6, 6, 6, 6], offsets: [0, 0, 0, 0, 0, 0] },
    { id: 'twin-peaks', name: 'Twin Peaks', description: 'Two high peaks with shorter outer columns.', counts: [4, 7, 7, 7, 7, 4], offsets: [0.45, 0, 0.2, 0.2, 0, 0.45] },
    { id: 'great-pyramid', name: 'Great Pyramid', description: 'A pyramid rising to twin center spires.', counts: [3, 6, 9, 9, 6, 3], offsets: [0.65, 0.3, 0, 0, 0.3, 0.65] },
    { id: 'grand-canyon', name: 'Grand Canyon', description: 'Tall canyon walls around a low center.', counts: [8, 6, 4, 4, 6, 8], offsets: [0, 0.25, 0.55, 0.55, 0.25, 0] },
    { id: 'triple-crown', name: 'Triple Crown', description: 'Three crowns with dips between them.', counts: [6, 4, 8, 8, 4, 6], offsets: [0.1, 0.5, 0, 0, 0.5, 0.1] },
    { id: 'ascending-stairs', name: 'Ascending Stairs', description: 'Columns climb from left to right.', counts: [3, 4, 5, 7, 8, 9], offsets: [0.65, 0.52, 0.38, 0.25, 0.12, 0] },
    { id: 'descending-cascades', name: 'Descending Cascades', description: 'Columns cascade down from left to right.', counts: [9, 8, 7, 5, 4, 3], offsets: [0, 0.12, 0.25, 0.38, 0.52, 0.65] },
    { id: 'temple-pillars', name: 'Temple Pillars', description: 'Tall outer pillars and a temple center.', counts: [8, 3, 7, 7, 3, 8], offsets: [0, 0.55, 0.1, 0.1, 0.55, 0] },
    { id: 'sawtooth-ridge', name: 'Sawtooth Ridge', description: 'Alternating tall and short ridges.', counts: [8, 4, 8, 4, 8, 4], offsets: [0, 0.48, 0, 0.48, 0, 0.48] },
    { id: 'reverse-sawtooth', name: 'Reverse Sawtooth', description: 'Alternating short and tall ridges.', counts: [4, 8, 4, 8, 4, 8], offsets: [0.48, 0, 0.48, 0, 0.48, 0] },
    { id: 'diamond-arch', name: 'Diamond Arch', description: 'An arch peaking in the middle.', counts: [4, 6, 8, 8, 6, 4], offsets: [0.4, 0.18, 0, 0, 0.18, 0.4] },
    { id: 'suspension-bridge', name: 'Suspension Bridge', description: 'Tall towers holding a low span.', counts: [9, 5, 4, 4, 5, 9], offsets: [0, 0.42, 0.6, 0.6, 0.42, 0] },
    { id: 'pagoda-tiers', name: 'Pagoda Tiers', description: 'Tiered pagoda silhouette.', counts: [5, 7, 6, 6, 7, 5], offsets: [0.35, 0.12, 0, 0, 0.12, 0.35] },
    { id: 'hourglass', name: 'Hourglass', description: 'Wide ends pinching toward the middle.', counts: [7, 5, 6, 6, 5, 7], offsets: [0.05, 0.35, 0.2, 0.2, 0.35, 0.05] },
    { id: 'colosseum-bowl', name: 'Colosseum Bowl', description: 'A bowl with high sides and a low floor.', counts: [8, 7, 3, 3, 7, 8], offsets: [0, 0.18, 0.62, 0.62, 0.18, 0] },
    { id: 'oasis-waves', name: 'Oasis Waves', description: 'Rolling oasis waves.', counts: [5, 8, 5, 4, 8, 6], offsets: [0.32, 0, 0.35, 0.48, 0, 0.22] },
    { id: 'summit-spire', name: 'Summit Spire', description: 'Twin ten-card spires at the summit.', counts: [3, 5, 10, 10, 5, 3], offsets: [0.65, 0.38, 0, 0, 0.38, 0.65] },
    { id: 'fortress-battlements', name: 'Fortress Battlements', description: 'Battlements with a lowered center gate.', counts: [7, 7, 4, 4, 7, 7], offsets: [0, 0, 0.5, 0.5, 0, 0] },
    { id: 'machu-terraces', name: 'Machu Terraces', description: 'Stepped terraces climbing to the right.', counts: [4, 5, 7, 7, 8, 5], offsets: [0.5, 0.38, 0.18, 0.18, 0, 0.35] },
    { id: 'taj-domes', name: 'Taj Domes', description: 'Twin domes flanking a lower center.', counts: [5, 8, 5, 5, 8, 5], offsets: [0.35, 0, 0.38, 0.38, 0, 0.35] },
    { id: 'compass-cross', name: 'Compass Cross', description: 'A cross rising through the center.', counts: [4, 7, 7, 7, 7, 4], offsets: [0.42, 0.15, 0, 0, 0.15, 0.42] }
  ];

  function getLayout(id) {
    for (var i = 0; i < LAYOUTS.length; i++) {
      if (LAYOUTS[i].id === id) return LAYOUTS[i];
    }
    return LAYOUTS[0];
  }

  function pickLayout(excludeId, rng) {
    var rand = rng || Math.random;
    var pool = LAYOUTS.filter(function (l) { return l.id !== excludeId; });
    if (!pool.length) pool = LAYOUTS.slice();
    return pool[Math.floor(rand() * pool.length)];
  }

  function proportionalCounts(remaining, layoutCounts) {
    var counts = (layoutCounts && layoutCounts.length === 6) ? layoutCounts : [6, 6, 6, 6, 6, 6];
    var n = Math.max(0, remaining | 0);
    if (n === 0) return [0, 0, 0, 0, 0, 0];
    var raw = counts.map(function (c) { return c * n / 36; });
    var out = raw.map(function (v) { return Math.floor(v); });
    var left = n - out.reduce(function (a, b) { return a + b; }, 0);
    var order = raw.map(function (v, i) { return { i: i, frac: v - Math.floor(v) }; })
      .sort(function (a, b) { return b.frac - a.frac || a.i - b.i; });
    var k = 0;
    while (left > 0) {
      out[order[k % order.length].i] += 1;
      left -= 1;
      k += 1;
    }
    return out;
  }

  var api = {
    LAYOUTS: LAYOUTS,
    getLayout: getLayout,
    pickLayout: pickLayout,
    proportionalCounts: proportionalCounts
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Layouts = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
