// Builds the static World Sitrep snapshot for GitHub Pages.
// Reuses the verified server feed loaders (RSS newsrooms, ReliefWeb RSS, GDELT, USGS, Bluesky, GDACS)
// and writes the same payload shape that /api/sitrep returned.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cacheDir } from "../server/cache.js";
import { loadBluesky, loadGdacs, loadGdelt, loadReliefWeb, loadRss, loadUsgs } from "../server/feeds.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(__dirname, "..");
const OUT = path.join(SITE, "data", "live-feed-snapshot.json");
const DIR = cacheDir(path.join(SITE, ".."));
const CATEGORIES = new Set(["war", "civil_war", "protest", "crisis"]);

const curated = loadCuratedHotspots();
const gazetteer = JSON.parse(fs.readFileSync(path.join(SITE, "data/gazetteer.json"), "utf8"));
const sponsorConfig = loadSponsorConfig();

const previous = readPrevious();

const errors = [];
const feeds = {};
const jobs = [
  ["rss", () => loadRss(DIR, curated, gazetteer)],
  ["usgs", () => loadUsgs(DIR, curated)],
  ["gdacs", () => loadGdacs(DIR, curated, gazetteer)],
  ["reliefweb", () => loadReliefWeb(DIR, curated, gazetteer)],
  ["bluesky", () => loadBluesky(DIR, curated, gazetteer)],
  ["gdelt", () => loadGdelt(DIR, curated, gazetteer)],
];
const settled = await Promise.allSettled(jobs.map(([, run]) => run()));
const liveHotspots = [];
const items = [];
settled.forEach((result, index) => {
  const name = jobs[index][0];
  if (result.status === "fulfilled") {
    const payload = result.value;
    feeds[name] = {
      ok: true,
      cached: payload.cached,
      stale: payload.stale,
      error: payload.error || payload.data?.error || null,
      via: payload.data?.via || null,
    };
    const data = payload.data || {};
    if (Array.isArray(data.items)) items.push(...data.items);
    if (Array.isArray(data.hotspots)) liveHotspots.push(...data.hotspots);
    if (data.ok === false && data.error && name !== "reliefweb") errors.push(`${name}: ${data.error}`);
  } else {
    feeds[name] = { ok: false, error: String(result.reason?.message || result.reason) };
    errors.push(`${name}: ${feeds[name].error}`);
  }
});

let finalItems = dedupe(items).slice(0, 400);
let carriedOver = false;
// If upstream sources all fail, keep the previous snapshot's items rather than publishing an empty feed.
if (finalItems.length === 0 && previous?.items?.length) {
  finalItems = previous.items;
  carriedOver = true;
}

const hotspots = hydrateHotspots(curated, liveHotspots, finalItems);
const snapshot = {
  updatedAt: new Date().toISOString(),
  headline: buildHeadline(hotspots),
  hotspots,
  items: finalItems,
  feeds,
  errors,
  carriedOver,
  sponsor: sponsorConfig.sponsor,
  sponsorConfig,
  categories: {
    war: "Wars & Armed Conflicts",
    civil_war: "Civil Wars & Insurgencies",
    protest: "Major Protests & Unrest",
    crisis: "Breaking Crises & Disasters",
  },
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(snapshot, null, 1));
console.log(`Snapshot: ${hotspots.length} hotspots, ${finalItems.length} items, errors=${errors.length}${carriedOver ? " (carried over previous items)" : ""}`);
for (const [name, info] of Object.entries(feeds)) console.log(`  ${name}: ${info.ok ? "ok" : "down"}${info.error ? " - " + info.error : ""}${info.via ? " via " + info.via : ""}`);

function readPrevious() {
  try { return JSON.parse(fs.readFileSync(OUT, "utf8")); } catch { return null; }
}

function hydrateHotspots(base, live, items = []) {
  const merged = [...base.map((spot) => ({ ...spot, curated: true, live: false })), ...live];
  return merged.map((spot) => {
    const related = items.filter((item) => (item.hotspotIds || []).includes(spot.id));
    const latest = related.find((item) => item.status === "Reported" || item.status === "Verified") || related[0];
    return {
      ...spot,
      eventCount: Math.max(spot.baselineCount || 1, related.length || 0, spot.eventCount || 0),
      latestTitle: latest?.title || null,
      latestAt: latest?.publishedAt || null,
    };
  });
}

function buildHeadline(hotspots) {
  const top = [...hotspots].sort((a, b) => (b.severityRank || 0) - (a.severityRank || 0) || b.eventCount - a.eventCount)[0];
  if (!top) return "Global current-events radar standing by.";
  return `${top.name}: ${top.summary}`;
}

function dedupe(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = (item.url || item.id).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  const rank = { Reported: 0, Verified: 1, "Live Feed": 2, Unconfirmed: 3 };
  return out.sort((a, b) => {
    const rankDiff = (rank[a.status] ?? 9) - (rank[b.status] ?? 9);
    if (rankDiff) return rankDiff;
    return new Date(b.publishedAt) - new Date(a.publishedAt);
  });
}

function loadCuratedHotspots() {
  const payload = JSON.parse(fs.readFileSync(path.join(SITE, "data/global_hotspots.json"), "utf8"));
  const rows = Array.isArray(payload) ? payload : payload.hotspots || [];
  return rows.map(normalizeHotspot).filter(Boolean);
}

function normalizeHotspot(spot) {
  const lat = Number(spot.lat);
  const lon = Number(spot.lon);
  if (!spot?.id || !spot?.name || !Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  const category = CATEGORIES.has(spot.category) ? spot.category : "crisis";
  const severity = String(spot.severity || "elevated");
  return {
    id: String(spot.id),
    name: String(spot.name),
    country: spot.country || "",
    region: spot.region || "Global",
    category,
    severity,
    severityRank: severity === "critical" || severity === "high" ? 5 : severity === "elevated" || severity === "medium" ? 3 : 2,
    lat,
    lon,
    summary: String(spot.summary || ""),
    keywords: Array.isArray(spot.keywords) ? spot.keywords : [],
    aliases: [spot.country, ...(spot.aliases || [])].filter(Boolean),
    baselineCount: 1,
  };
}

function loadSponsorConfig() {
  const fallback = { schema_version: "1.0.0", sponsor: { enabled: false, name: "" } };
  try { return JSON.parse(fs.readFileSync(path.join(SITE, "sponsor_config.json"), "utf8")); } catch { return fallback; }
}
