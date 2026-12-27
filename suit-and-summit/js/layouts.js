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


  /* ===================== 20 SCULPTED 2D LEVELS ===================== */
  // Stage coordinates: x, y are card CENTERS in 0..100 (% of stage width/height).
  // The stage keeps a fixed 3:2 aspect ratio, cards are 9% of stage width wide
  // with the standard 5:7 card aspect (=> 18.9% of stage height tall).
  var STAGE_ASPECT = 1.5;
  var CARD_W = 9;
  var CARD_H = CARD_W * STAGE_ASPECT * 1.4;

  // Keep every card face right-side up. A rectangle rotated by 180° has the
  // same footprint, so fold the angle into (-90°, 90°) by ±180°. Exact ±90°
  // is sideways (the top points left or right); ease those to ±75° so the
  // top of the face stays clearly upward while the card stays mostly tangent.
  function uprightAngle(angle) {
    var ang = Number(angle) || 0;
    ang = ((ang % 360) + 360) % 360;
    if (ang > 180) ang -= 360;
    while (ang > 90) ang -= 180;
    while (ang < -90) ang += 180;
    if (ang >= 85) ang = 75;
    if (ang <= -85) ang = -75;
    return Math.round(ang);
  }
  function C(x, y, angle, layer, token) {
    var c = { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, angle: uprightAngle(angle), layer: layer || 0 };
    if (token) c.token = true;
    return c;
  }
  function row(list, xs, y, layer, angle) {
    xs.forEach(function (x) { list.push(C(x, y, typeof angle === 'function' ? angle(x) : (angle || 0), layer)); });
  }
  function arc(list, cx, cy, rx, ry, a0, a1, n, layer, tilt) {
    for (var i = 0; i < n; i++) {
      var t = n === 1 ? 0.5 : i / (n - 1);
      var a = (a0 + (a1 - a0) * t) * Math.PI / 180;
      var x = cx + rx * Math.cos(a);
      var y = cy + ry * Math.sin(a);
      var ang = tilt ? (a0 + (a1 - a0) * t + 90) : 0;
      list.push(C(x, y, ang, layer));
    }
  }
  function ring(list, cx, cy, rx, ry, n, layer, rot, tilt) {
    for (var i = 0; i < n; i++) {
      var a = ((rot || 0) + 360 * i / n) * Math.PI / 180;
      var deg = (rot || 0) + 360 * i / n;
      var ang = tilt ? deg : 0;
      while (ang > 90) ang -= 180;
      while (ang < -90) ang += 180;
      list.push(C(cx + rx * Math.cos(a), cy + ry * Math.sin(a), ang, layer));
    }
  }

  function buildLevels() {
    var L = [];
    var c;
    // L1 Great Wall Watchtower: gentle fanned arch + 2 wings (18)
    c = [];
    arc(c, 50, 62, 30, 30, 200, 340, 7, 0, true);
    arc(c, 50, 62, 22, 22, 210, 330, 5, 1, true);
    arc(c, 50, 62, 13, 13, 225, 315, 3, 2, true);
    c.push(C(50, 50, 0, 3));
    c.push(C(12, 70, -18, 0)); c.push(C(88, 70, 18, 0));
    L.push({ name: 'Great Wall Watchtower', wonder: 'great-wall', cards: c });

    // L2 Silk Road Fan (20)
    c = [];
    arc(c, 50, 78, 40, 52, 205, 335, 9, 0, true);
    arc(c, 50, 78, 31, 40, 212, 328, 7, 1, true);
    arc(c, 50, 78, 21, 27, 222, 318, 3, 2, true);
    c.push(C(50, 62, 0, 3));
    L.push({ name: 'Silk Road Fan', wonder: 'great-wall', cards: c });

    // L3 Petra Sandstone Gate: twin angled pillars + arch (22)
    c = [];
    [0, 1, 2, 3].forEach(function (i) {
      c.push(C(16 + i * 1.5, 30 + i * 14, -10, i));
      c.push(C(84 - i * 1.5, 30 + i * 14, 10, i));
    });
    arc(c, 50, 62, 26, 30, 195, 345, 7, 0, true);
    arc(c, 50, 62, 18, 21, 205, 335, 5, 1, true);
    c.push(C(50, 50, 0, 2));
    c.push(C(50, 84, 0, 0));
    L.push({ name: 'Petra Sandstone Gate', wonder: 'petra', cards: c });

    // L4 Treasury Diamond (22)
    c = [];
    row(c, [50], 16, 0);
    row(c, [42, 58], 30, 1);
    row(c, [34, 50, 66], 44, 2);
    row(c, [26, 42, 58, 74], 58, 3);
    row(c, [34, 50, 66], 72, 2);
    row(c, [42, 58], 84, 1);
    c.push(C(12, 50, -22, 0)); c.push(C(88, 50, 22, 0));
    c.push(C(14, 72, -14, 1)); c.push(C(86, 72, 14, 1));
    L.push({ name: 'Treasury Diamond', wonder: 'petra', cards: c });

    // L5 Colosseum Crescent (24)
    c = [];
    arc(c, 50, 40, 40, 30, 20, 160, 9, 0, true);
    arc(c, 50, 40, 31, 22, 25, 155, 7, 1, true);
    arc(c, 50, 40, 21, 14, 30, 150, 5, 2, true);
    row(c, [30, 50, 70], 70, 0);
    c.push(C(40, 82, -8, 1)); c.push(C(60, 82, 8, 1));
    L.push({ name: 'Colosseum Crescent', wonder: 'colosseum', cards: c });

    // L6 Twin Compass Shields (24)
    c = [];
    ring(c, 27, 46, 15, 22, 7, 0, -90, true);
    ring(c, 27, 46, 7, 10, 3, 1, 30, false);
    ring(c, 73, 46, 15, 22, 7, 0, -90, true);
    ring(c, 73, 46, 7, 10, 3, 1, 30, false);
    row(c, [44, 50, 56], 50, 2);
    c.push(C(50, 72, 0, 1)); c.push(C(50, 86, 0, 0));
    L.push({ name: 'Twin Compass Shields', wonder: 'colosseum', cards: c });

    // L7 Chichen Itza Steps (26)
    c = [];
    row(c, [14, 26, 38, 50, 62, 74, 86], 82, 0);
    row(c, [20, 32, 44, 56, 68, 80], 66, 1);
    row(c, [26, 38, 50, 62, 74], 50, 2);
    row(c, [32, 44, 56, 68], 34, 3);
    row(c, [40, 50, 60], 20, 4);
    c.push(C(50, 10, 24, 5));
    L.push({ name: 'Chichén Itzá Steps', wonder: 'chichen-itza', cards: c });

    // L8 Feathered Serpent Wave (26)
    c = [];
    for (var i = 0; i < 13; i++) {
      var x = 10 + i * 6.6;
      var y = 50 + 22 * Math.sin(i * 0.55);
      c.push(C(x, y, 24 * Math.cos(i * 0.55), 0));
    }
    for (var j = 0; j < 9; j++) {
      var x2 = 13 + j * 9.2;
      var y2 = 50 + 22 * Math.sin((j + 0.5) * 0.55) - 8;
      c.push(C(x2, y2, 0, 1));
    }
    for (var k = 0; k < 4; k++) c.push(C(22 + k * 18, 50 + 14 * Math.sin(k * 1.1) - 16, 0, 2));
    L.push({ name: 'Feathered Serpent Wave', wonder: 'chichen-itza', cards: c });

    // L9 Machu Picchu Terraces (28)
    c = [];
    for (var t = 0; t < 3; t++) {
      for (var s = 0; s < 6; s++) c.push(C(12 + t * 26 + s * 5.2, 78 - t * 22 - s * 5.5, -20, s % 2));
    }
    for (var u = 0; u < 5; u++) c.push(C(20 + u * 15, 30 + (u % 2) * 8, 12, 2));
    for (var v = 0; v < 5; v++) c.push(C(24 + v * 13, 62 - v * 4, 0, 3));
    L.push({ name: 'Machu Picchu Terraces', wonder: 'machu-picchu', cards: c });

    // L10 Condor Wings (28)
    c = [];
    for (var w = 0; w < 6; w++) {
      c.push(C(44 - w * 6.5, 30 + w * 8, -24, w % 3));
      c.push(C(56 + w * 6.5, 30 + w * 8, 24, w % 3));
    }
    row(c, [50], 22, 0);
    row(c, [43, 57], 36, 1);
    row(c, [36, 50, 64], 50, 2);
    row(c, [43, 57], 64, 3);
    c.push(C(50, 78, 0, 4));
    c.push(C(30, 78, -10, 0)); c.push(C(70, 78, 10, 0));
    c.push(C(50, 90, 0, 0));
    L.push({ name: 'Condor Wings', wonder: 'machu-picchu', cards: c });

    // L11 Taj Mahal Lotus (30) + 1 token
    c = [];
    arc(c, 50, 70, 40, 46, 190, 350, 11, 0, true);
    arc(c, 50, 70, 30, 34, 200, 340, 9, 1, true);
    arc(c, 50, 70, 19, 22, 210, 330, 6, 2, true);
    c.push(C(50, 52, 0, 3, true));
    c.push(C(40, 60, -12, 3)); c.push(C(60, 60, 12, 3)); // spaced off the buried Compass token so both start exposed
    L.push({ name: 'Taj Mahal Lotus', wonder: 'taj-mahal', cards: c });

    // L12 Marble Minarets (30) + 1 token
    c = [];
    [12, 37, 63, 88].forEach(function (x, ti) {
      for (var s = 0; s < 5; s++) c.push(C(x + (ti < 2 ? s * 0.8 : -s * 0.8), 84 - s * 13, ti < 2 ? -6 : 6, s % 2));
    });
    arc(c, 50, 58, 20, 22, 200, 340, 6, 2, true);
    c.push(C(50, 40, 0, 3, true));
    row(c, [30, 70], 30, 2);
    c.push(C(50, 20, 0, 4));
    L.push({ name: 'Marble Minarets', wonder: 'taj-mahal', cards: c });

    // L13 Rio Twin Wheels (32) + 2 tokens
    c = [];
    ring(c, 28, 34, 16, 22, 8, 1, 0, true);
    c.push(C(28, 34, 0, 0, true));
    ring(c, 72, 34, 16, 22, 8, 1, 0, true);
    c.push(C(72, 34, 0, 0, true));
    row(c, [38, 50, 62], 62, 0);
    row(c, [32, 44, 56, 68], 76, 1);
    row(c, [38, 50, 62], 90, 2);
    c.push(C(50, 50, 0, 2));
    L.push({ name: 'Rio Twin Wheels', wonder: 'christ-redeemer', cards: c });

    // L14 Dragon Spine Ridge (32) + 2 tokens
    c = [];
    for (var d = 0; d < 16; d++) {
      c.push(C(8 + d * 5.6, d % 2 ? 62 : 38, d % 2 ? 18 : -18, 0));
    }
    for (var e = 0; e < 10; e++) c.push(C(11 + e * 8.6, e % 2 ? 44 : 56, 0, 1));
    c.push(C(30, 50, 0, 0, true)); c.push(C(70, 50, 0, 0, true));
    row(c, [40, 50, 60], 50, 2);
    c.push(C(50, 80, 0, 0));
    L.push({ name: 'Dragon Spine Ridge', wonder: 'great-wall', cards: c });

    // L15 Petra Canyon Bridges (34) + 1 token
    c = [];
    for (var p = 0; p < 8; p++) {
      c.push(C(10 + (p % 3) * 7, 22 + Math.floor(p / 3) * 20, -14, p % 2));
      c.push(C(90 - (p % 3) * 7, 22 + Math.floor(p / 3) * 20, 14, p % 2));
    }
    for (var q = 0; q < 4; q++) {
      c.push(C(14 + q * 5, 74, -8, 2));
      c.push(C(86 - q * 5, 74, 8, 2));
    }
    row(c, [32, 41, 50, 59, 68], 48, 3);
    row(c, [36, 45, 55, 64], 60, 4);
    c.push(C(50, 36, 0, 2, true));
    c.push(C(50, 80, 0, 0));
    L.push({ name: 'Petra Canyon Bridges', wonder: 'petra', cards: c });

    // L16 Colosseum Grand Ring (34) + 2 tokens
    c = [];
    ring(c, 50, 50, 38, 38, 14, 1, -90, true);
    ring(c, 50, 50, 27, 27, 9, 2, -70, true);
    ring(c, 50, 50, 14, 15, 5, 3, -90, false);
    c.push(C(50, 50, 0, 4));
    c.push(C(36, 50, 0, 0, true)); c.push(C(64, 50, 0, 0, true));
    c.push(C(50, 30, 0, 0, false));
    L.push({ name: 'Colosseum Grand Ring', wonder: 'colosseum', cards: c });

    // L17 Solstice Sunburst (36) + 2 tokens
    c = [];
    ring(c, 50, 50, 40, 40, 16, 0, -90, true);
    ring(c, 50, 50, 26, 27, 10, 1, -72, true);
    ring(c, 50, 50, 13, 14, 6, 2, -90, false);
    c.push(C(50, 50, 0, 3));
    c.push(C(33, 36, 0, 0, true)); c.push(C(67, 64, 0, 0, true));
    L.push({ name: 'Solstice Sunburst', wonder: 'chichen-itza', cards: c });

    // L18 Andean Crown (36) + 2 tokens
    c = [];
    [22, 50, 78].forEach(function (cx, pi) {
      var top = pi === 1 ? 12 : 26;
      c.push(C(cx, top, 0, 4));
      row(c, [cx - 6, cx + 6], top + 14, 3);
      row(c, [cx - 11, cx, cx + 11], top + 28, 2);
      row(c, [cx - 16, cx - 5, cx + 5, cx + 16], top + 42, 1);
    });
    c.push(C(36, 70, 0, 0, true)); c.push(C(64, 70, 0, 0, true));
    row(c, [14, 30, 50, 70, 86], 90, 0);
    L.push({ name: 'Andean Crown', wonder: 'machu-picchu', cards: c });

    // L19 Imperial Crown Jewel (38) + 2 tokens
    c = [];
    arc(c, 50, 62, 30, 40, 190, 350, 9, 1, true);
    arc(c, 50, 62, 20, 28, 200, 340, 7, 2, true);
    row(c, [44, 56], 40, 3);
    c.push(C(50, 26, 0, 4));
    ring(c, 15, 62, 9, 14, 5, 1, 0, true);
    ring(c, 85, 62, 9, 14, 5, 1, 0, true);
    c.push(C(15, 62, 0, 0, true)); c.push(C(85, 62, 0, 0, true));
    row(c, [20, 32, 44, 56, 68, 80], 88, 0);
    row(c, [26, 38, 50, 62, 74], 76, 1);
    L.push({ name: 'Imperial Crown Jewel', wonder: 'taj-mahal', cards: c });

    // L20 Summit Compass Rose (40) + 2 tokens
    c = [];
    // four wings
    for (var g = 0; g < 4; g++) {
      c.push(C(50, 8 + g * 7, 0, g));
      c.push(C(50, 92 - g * 7, 0, g));
      c.push(C(8 + g * 6, 50, 90, g));
      c.push(C(92 - g * 6, 50, 90, g));
    }
    ring(c, 22, 24, 10, 14, 6, 1, 0, true);
    ring(c, 78, 76, 10, 14, 6, 1, 0, true);
    c.push(C(22, 24, 0, 0, true)); c.push(C(78, 76, 0, 0, true));
    // central summit stack
    row(c, [40, 50, 60], 40, 1);
    row(c, [40, 50, 60], 60, 1);
    row(c, [44, 56], 50, 2);
    c.push(C(50, 50, 0, 3));
    c.push(C(78, 24, 20, 0)); c.push(C(22, 76, 20, 0));
    L.push({ name: 'Summit Compass Rose', wonder: 'christ-redeemer', cards: c });
    return L;
  }

  // Overlap test shrink: each card rectangle is inset to 97% so borders that
  // merely kiss (or rounded-corner slivers) don't false-block, while any real
  // visual overlap still counts.
  var OVERLAP_INSET = 0.99;
  function corners(card) {
    var a = uprightAngle(card.angle) * Math.PI / 180;
    var cs = Math.cos(a), sn = Math.sin(a);
    var hw = CARD_W / 2 * OVERLAP_INSET, hh = CARD_H / 2 * OVERLAP_INSET;
    return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(function (p) {
      // work in width-percent units; y percent -> width units via aspect
      var px = p[0], py = p[1] / STAGE_ASPECT;
      return [card.x + px * cs - py * sn, card.y / STAGE_ASPECT + px * sn + py * cs];
    });
  }
  function polysOverlap(A, B) {
    var polys = [A, B];
    for (var p = 0; p < 2; p++) {
      var poly = polys[p];
      for (var i = 0; i < poly.length; i++) {
        var j = (i + 1) % poly.length;
        var ax = -(poly[j][1] - poly[i][1]), ay = poly[j][0] - poly[i][0];
        var minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
        A.forEach(function (q) { var d = q[0] * ax + q[1] * ay; minA = Math.min(minA, d); maxA = Math.max(maxA, d); });
        B.forEach(function (q) { var d = q[0] * ax + q[1] * ay; minB = Math.min(minB, d); maxB = Math.max(maxB, d); });
        if (maxA <= minB + 1e-6 || maxB <= minA + 1e-6) return false;
      }
    }
    return true;
  }

  /* Strict visual paint order shared by the blocking rules and the renderer.
     Historically each sculpted card got z-index = 10 + layer*10 + (index % 9),
     ties broken by DOM order (layer, then index). The "% 9" made later cards in
     a crowded layer paint UNDER earlier ones, so "on top" is defined by that
     exact legacy key. paintOrder() returns slot indices from bottom to top;
     the renderer assigns z-index = 10 + position, which reproduces the same
     stacking exactly while making z-index strictly increase with paint order. */
  function legacyPaintKey(card, idx) {
    return 10 + (card.layer || 0) * 10 + (idx % 9);
  }
  function paintOrder(cards) {
    return cards.map(function (_, i) { return i; }).sort(function (a, b) {
      return (legacyPaintKey(cards[a], a) - legacyPaintKey(cards[b], b)) ||
        ((cards[a].layer || 0) - (cards[b].layer || 0)) || (a - b);
    });
  }
  function paintRanks(cards) {
    var order = paintOrder(cards);
    var ranks = [];
    order.forEach(function (idx, r) { ranks[idx] = r; });
    return ranks;
  }
  // coveredBy[i] = every card painted ABOVE card i whose rotated rectangle
  // visually overlaps it (any layer, including the same layer).
  function computeCoveredBy(cards) {
    var polys = cards.map(corners);
    var ranks = paintRanks(cards);
    return cards.map(function (card, i) {
      var by = [];
      cards.forEach(function (other, j) {
        if (i === j) return;
        if (ranks[j] > ranks[i] && polysOverlap(polys[i], polys[j])) by.push(j);
      });
      return by;
    });
  }

  var SCULPTED = null;
  function getSculptedLevels() {
    if (SCULPTED) return SCULPTED;
    SCULPTED = buildLevels().map(function (lv, idx) {
      var cards = lv.cards.map(function (c, i) { var o = { id: i, x: c.x, y: c.y, angle: c.angle, layer: c.layer }; if (c.token) o.token = true; return o; });
      // Buried tokens must start covered. If a token is exposed, lay a covering
      // card directly on top of it (higher layer) so it only unlocks later.
      var guard = 0;
      var cov = computeCoveredBy(cards);
      cards.forEach(function (tk, ti) {
        if (!tk.token || cov[ti].length) return;
        var maxLayer = 0;
        cards.forEach(function (o) { if (o.layer > maxLayer) maxLayer = o.layer; });
        cards.push({ id: cards.length, x: tk.x, y: Math.round((tk.y - 3) * 10) / 10, angle: uprightAngle((tk.angle || 0) + 12), layer: tk.layer + 1 });
      });
      return {
        level: idx + 1,
        id: 'sculpted-' + (idx + 1),
        name: lv.name,
        wonder: lv.wonder,
        cards: cards,
        coveredBy: computeCoveredBy(cards),
        tokens: cards.filter(function (c) { return c.token; }).length,
        bigBoard: cards.length >= 28
      };
    });
    return SCULPTED;
  }
  function getSculptedLevel(n) {
    var all = getSculptedLevels();
    return all[Math.max(1, Math.min(all.length, n | 0)) - 1];
  }

  var api = {
    LAYOUTS: LAYOUTS,
    getLayout: getLayout,
    pickLayout: pickLayout,
    proportionalCounts: proportionalCounts,
    getSculptedLevels: getSculptedLevels,
    getSculptedLevel: getSculptedLevel,
    uprightAngle: uprightAngle,
    computeCoveredBy: computeCoveredBy,
    paintOrder: paintOrder,
    paintRanks: paintRanks,
    cardsOverlap: function (a, b) { return polysOverlap(corners(a), corners(b)); },
    STAGE_ASPECT: STAGE_ASPECT,
    CARD_W: CARD_W,
    CARD_H: CARD_H
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Layouts = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
