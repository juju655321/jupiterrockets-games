const WAR_WORDS = [
  "war",
  "airstrike",
  "air strike",
  "missile",
  "shelling",
  "offensive",
  "invasion",
  "troops",
  "ceasefire",
  "artillery",
  "drone strike",
  "front line",
  "frontline",
  "military",
  "warship",
];

const CIVIL_WORDS = [
  "civil war",
  "insurgent",
  "insurgency",
  "militia",
  "rebel",
  "junta",
  "coup",
  "gang",
  "jihadist",
  "boko haram",
  "al-shabaab",
  "rsf",
];

const PROTEST_WORDS = [
  "protest",
  "protester",
  "demonstration",
  "unrest",
  "riot",
  "rally",
  "uprising",
  "strike action",
  "barricade",
];

const CRISIS_WORDS = [
  "earthquake",
  "quake",
  "flood",
  "hurricane",
  "cyclone",
  "typhoon",
  "landslide",
  "mudslide",
  "outbreak",
  "ebola",
  "famine",
  "drought",
  "wildfire",
  "disaster",
  "blackout",
  "stampede",
  "crush",
  "cholera",
];

export function classifyText(text, fallback = "crisis") {
  const hay = ` ${String(text || "").toLowerCase()} `;
  const scores = {
    war: score(hay, WAR_WORDS),
    civil_war: score(hay, CIVIL_WORDS),
    protest: score(hay, PROTEST_WORDS),
    crisis: score(hay, CRISIS_WORDS),
  };
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  if (!best || best[1] === 0) return fallback;
  return best[0];
}

export function matchHotspots(text, hotspots) {
  const hay = String(text || "").toLowerCase();
  const hits = [];
  for (const spot of hotspots) {
    const needles = [
      spot.name,
      spot.country,
      ...(spot.keywords || []),
      ...(spot.aliases || []),
    ].map((item) => String(item).toLowerCase());
    if (needles.some((needle) => needle && includesTerm(hay, needle))) {
      hits.push(spot.id);
    }
  }
  return hits;
}

export function matchGazetteer(text, gazetteer) {
  const hay = String(text || "").toLowerCase();
  let best = null;
  let bestLen = 0;
  for (const place of gazetteer) {
    const names = [place.name, ...(place.aliases || [])];
    for (const name of names) {
      const needle = String(name).toLowerCase();
      if (needle.length < 3) continue;
      if (includesTerm(hay, needle) && needle.length > bestLen) {
        best = place;
        bestLen = needle.length;
      }
    }
  }
  return best;
}

export function haversineKm(aLat, aLon, bLat, bLon) {
  const toRad = (n) => (n * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLon = toRad(bLon - aLon);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

export function nearestHotspot(lat, lon, hotspots, maxKm = 900) {
  let best = null;
  let bestKm = maxKm;
  for (const spot of hotspots) {
    const km = haversineKm(lat, lon, spot.lat, spot.lon);
    if (km < bestKm) {
      best = spot;
      bestKm = km;
    }
  }
  return best;
}

function includesTerm(hay, needle) {
  const term = String(needle || "").toLowerCase().trim();
  if (!term) return false;
  if (term.length <= 4 || term.includes(" ")) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(hay);
  }
  return hay.includes(term);
}

function score(hay, words) {
  return words.reduce((sum, word) => (hay.includes(word) ? sum + 1 : sum), 0);
}
