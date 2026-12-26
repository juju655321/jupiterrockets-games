import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { XMLParser } from "fast-xml-parser";
import { cachedFetch } from "./cache.js";
import { fetchBuffer, fetchJson, fetchText, sleep } from "./http.js";
import {
  classifyText,
  matchGazetteer,
  matchHotspots,
  nearestHotspot,
} from "./classify.js";

const execFileAsync = promisify(execFile);
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
  textNodeName: "text",
  trimValues: true,
  processEntities: {
    enabled: true,
    maxTotalExpansions: 20000,
    maxExpandedLength: 2_000_000,
  },
});

const VERIFIED = JSON.parse(
  fs.readFileSync(new URL("../data/verified_global_feeds.json", import.meta.url), "utf8"),
);

const RSS_FEEDS = VERIFIED.verifiedEndpoints
  .filter((feed) => feed.feedType === "rss")
  .map((feed) => ({
    source: feed.name,
    url: feed.url,
    status: /UN News|ReliefWeb|Crisis Group/i.test(feed.name) ? "Verified" : "Reported",
  }));

const GDELT_QUERIES = VERIFIED.verifiedEndpoints
  .filter((feed) => feed.feedType === "gdelt_api")
  .map((feed) => ({ q: feed.url, category: "war", url: feed.url }));

const USGS_URLS = VERIFIED.verifiedEndpoints
  .filter((feed) => feed.feedType === "usgs_geojson")
  .map((feed) => feed.url);

const BSKY_URLS = VERIFIED.verifiedEndpoints
  .filter((feed) => feed.feedType === "bsky_api")
  .map((feed) => feed.url);

let gdeltChain = Promise.resolve();
let lastGdeltAt = 0;

export async function loadRss(dir, hotspots, gazetteer) {
  return cachedFetch("rss-verified-v3", 5 * 60 * 1000, dir, async () => {
    const results = await Promise.allSettled(
      RSS_FEEDS.map((feed) => fetchRssFeed(feed, hotspots, gazetteer)),
    );
    const items = [];
    const sources = [];
    results.forEach((result, index) => {
      const feed = RSS_FEEDS[index];
      if (result.status === "fulfilled") {
        items.push(...result.value);
        sources.push({ name: feed.source, ok: true, count: result.value.length });
      } else {
        sources.push({
          name: feed.source,
          ok: false,
          error: String(result.reason?.message || result.reason),
        });
      }
    });
    return { items: dedupeItems(items), sources };
  });
}

export async function loadUsgs(dir, hotspots) {
  return cachedFetch("usgs-v2", 5 * 60 * 1000, dir, async () => {
    const collections = await Promise.all(USGS_URLS.map((url) => fetchJson(url)));
    const features = [];
    const seen = new Set();
    for (const collection of collections) {
      for (const feature of collection.features || []) {
        if (seen.has(feature.id)) continue;
        seen.add(feature.id);
        features.push(feature);
      }
    }
    const items = [];
    const quakeHotspots = [];
    for (const feature of features) {
      const [lon, lat, depth] = feature.geometry?.coordinates || [];
      const mag = Number(feature.properties?.mag || 0);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
      const place = feature.properties?.place || "Unknown location";
      const item = decorateItem(
        {
          id: `usgs-${feature.id}`,
          title: `M${mag.toFixed(1)} earthquake — ${place}`,
          summary: `USGS reported a magnitude ${mag.toFixed(1)} earthquake at ${place}${
            Number.isFinite(depth) ? `, depth ${Math.round(depth)} km` : ""
          }.`,
          url: feature.properties?.url,
          source: "USGS",
          publishedAt: new Date(feature.properties?.time || Date.now()).toISOString(),
          status: "Verified",
          category: "crisis",
          lat,
          lon,
          kind: "usgs",
        },
        hotspots,
        [],
      );
      items.push(item);
      if (mag >= 5.5 || feature.properties?.sig >= 600) {
        quakeHotspots.push({
          id: `usgs-${feature.id}`,
          name: place,
          region: regionFromLon(lon),
          category: "crisis",
          lat,
          lon,
          severity: mag >= 6 ? "high" : "elevated",
          severityRank: mag >= 6.5 ? 5 : mag >= 6 ? 4 : 3,
          eventCount: 1,
          summary: item.summary,
          keywords: [place.toLowerCase()],
          aliases: [],
          live: true,
          curated: false,
        });
      }
    }
    return { items, hotspots: [] };
  });
}

export async function loadGdacs(dir, hotspots, gazetteer) {
  return cachedFetch("gdacs-v2", 10 * 60 * 1000, dir, async () => {
    const response = await fetchText("https://www.gdacs.org/xml/rss.xml");
    if (!response.ok) throw new Error(`GDACS HTTP ${response.status}`);
    const parsed = parser.parse(response.text.replace(/^\uFEFF/, ""));
    const rawItems = asArray(parsed?.rss?.channel?.item);
    const items = [];
    const extraHotspots = [];
    for (const raw of rawItems.slice(0, 40)) {
      const title = textOf(raw.title);
      const alert = String(raw["gdacs:alertlevel"] || raw.alertlevel || "").toLowerCase();
      const eventType = String(raw["gdacs:eventtype"] || raw.eventtype || "");
      const lat = Number(raw["geo:lat"] || raw.lat);
      const lon = Number(raw["geo:long"] || raw.long);
      if (alert === "green") continue;
      const item = decorateItem(
        {
          id: `gdacs-${hash(raw.link || title)}`,
          title,
          summary: textOf(raw.description) || title,
          url: textOf(raw.link),
          source: "GDACS",
          publishedAt: toIso(raw.pubDate),
          status: "Verified",
          category: "crisis",
          lat: Number.isFinite(lat) ? lat : null,
          lon: Number.isFinite(lon) ? lon : null,
          kind: "gdacs",
        },
        hotspots,
        gazetteer,
      );
      items.push(item);
      if (
        Number.isFinite(lat) &&
        Number.isFinite(lon) &&
        (alert === "orange" || alert === "red")
      ) {
        extraHotspots.push({
          id: item.id,
          name: title.slice(0, 72),
          region: regionFromLon(lon),
          category: "crisis",
          lat,
          lon,
          severity: alert === "red" ? "high" : "elevated",
          severityRank: alert === "red" ? 5 : 4,
          eventCount: 1,
          summary: title,
          keywords: [eventType.toLowerCase()],
          aliases: [],
          live: true,
          curated: false,
        });
      }
    }
    return { items, hotspots: [] };
  });
}

export async function loadReliefWeb(dir, hotspots, gazetteer) {
  return cachedFetch("reliefweb-rss-v2", 15 * 60 * 1000, dir, async () => {
    const attempts = ["https://reliefweb.int/updates/rss.xml"];
    const errors = [];
    for (const url of attempts) {
      try {
        if (url.includes("/api/")) {
          const json = await fetchJson(url);
          const items = (json.data || []).map((row) =>
            decorateItem(
              {
                id: `rw-${row.id}`,
                title: row.fields?.name || row.fields?.title || "ReliefWeb update",
                summary: row.fields?.name || "",
                url: row.fields?.url || `https://reliefweb.int/node/${row.id}`,
                source: "ReliefWeb",
                publishedAt: row.fields?.date?.created || new Date().toISOString(),
                status: "Verified",
                category: "crisis",
                kind: "reliefweb",
              },
              hotspots,
              gazetteer,
            ),
          );
          if (items.length) return { items, ok: true, via: url };
        } else {
          const response = await fetchText(url);
          if (!response.ok || !response.text.includes("<")) {
            throw new Error(`ReliefWeb RSS HTTP ${response.status}`);
          }
          const parsed = parser.parse(response.text.replace(/^\uFEFF/, ""));
          const rawItems = asArray(parsed?.rss?.channel?.item);
          const items = rawItems.slice(0, 20).map((raw) =>
            decorateItem(
              {
                id: `rw-${hash(textOf(raw.link) || textOf(raw.title))}`,
                title: textOf(raw.title),
                summary: stripHtml(textOf(raw.description)).slice(0, 240),
                url: textOf(raw.link),
                source: "ReliefWeb",
                publishedAt: toIso(raw.pubDate),
                status: "Verified",
                category: "crisis",
                kind: "reliefweb",
              },
              hotspots,
              gazetteer,
            ),
          );
          if (items.length) return { items, ok: true, via: url };
        }
      } catch (error) {
        errors.push(`${url}: ${error.message}`);
      }
    }
    return { items: [], ok: false, error: errors.join(" | ") };
  });
}

export async function loadBluesky(dir, hotspots, gazetteer) {
  return cachedFetch("bluesky", 4 * 60 * 1000, dir, async () => {
    const items = [];
    for (const url of BSKY_URLS) {
      try {
        const json = await fetchJson(url);
        for (const post of json.posts || []) {
          const handle = post.author?.handle || "bsky.app";
          const text = post.record?.text || "";
          const rkey = String(post.uri || "").split("/").pop();
          items.push(
            decorateItem(
              {
                id: `bsky-${post.cid || rkey}`,
                title: text.slice(0, 180) || `Post from @${handle}`,
                summary: text.slice(0, 280),
                url: `https://bsky.app/profile/${handle}/post/${rkey}`,
                source: `@${handle}`,
                publishedAt: post.record?.createdAt || post.indexedAt,
                status: "Unconfirmed",
                category: classifyText(`${url} ${text}`, "protest"),
                kind: "bluesky",
              },
              hotspots,
              gazetteer,
            ),
          );
        }
      } catch {
        // Keep going if one query fails.
      }
      await sleep(250);
    }
    return { items: dedupeItems(items) };
  });
}

export async function loadGdelt(dir, hotspots, gazetteer) {
  return cachedFetch("gdelt", 10 * 60 * 1000, dir, async () => {
    const doc = await tryGdeltDoc(hotspots, gazetteer);
    if (doc.items.length) return doc;
    const events = await loadGdeltExport(dir, hotspots, gazetteer);
    return {
      items: events.items,
      ok: events.items.length > 0,
      via: events.items.length ? "gdelt-2.0-export" : "unavailable",
      error: doc.error || events.error || null,
    };
  });
}

async function tryGdeltDoc(hotspots, gazetteer) {
  const items = [];
  let error = null;
  for (const query of GDELT_QUERIES) {
    try {
      const json = await gdeltDocRequest(query.url || query.q);
      for (const article of json.articles || []) {
        items.push(
          decorateItem(
            {
              id: `gdelt-${hash(article.url || article.title)}`,
              title: article.title,
              summary: article.seendate
                ? `GDELT indexed this article at ${article.seendate}.`
                : "GDELT Doc API article.",
              url: article.url,
              source: article.domain || "GDELT",
              publishedAt: parseGdeltDate(article.seendate),
              status: "Live Feed",
              category: classifyText(article.title, query.category),
              kind: "gdelt",
            },
            hotspots,
            gazetteer,
          ),
        );
      }
    } catch (err) {
      error = err.message;
      if (String(err.message).includes("429") || String(err.body || "").includes("limit requests")) {
        break;
      }
    }
  }
  return { items: dedupeItems(items), ok: items.length > 0, via: "gdelt-doc-api", error };
}

function gdeltDocRequest(query) {
  const run = gdeltChain.then(async () => {
    const wait = Math.max(0, 6000 - (Date.now() - lastGdeltAt));
    if (wait) await sleep(wait);
    lastGdeltAt = Date.now();
    const url = String(query).startsWith("http")
      ? query
      : "https://api.gdeltproject.org/api/v2/doc/doc?" +
        new URLSearchParams({
          query,
          mode: "artlist",
          maxrecords: "40",
          format: "json",
          timespan: "1d",
          sort: "datedesc",
        }).toString();
    const response = await fetchText(url, { timeoutMs: 22000 });
    if (response.status === 429 || response.text.includes("limit requests")) {
      const error = new Error("GDELT Doc API rate-limited");
      error.status = 429;
      error.body = response.text.slice(0, 200);
      throw error;
    }
    if (!response.ok) throw new Error(`GDELT HTTP ${response.status}`);
    try {
      return JSON.parse(response.text);
    } catch {
      throw new Error(response.text.slice(0, 180) || "GDELT returned non-JSON");
    }
  });
  gdeltChain = run.catch(() => {});
  return run;
}

async function loadGdeltExport(dir, hotspots, gazetteer) {
  try {
    const last = await fetchText("https://data.gdeltproject.org/gdeltv2/lastupdate.txt");
    if (!last.ok) throw new Error(`GDELT lastupdate HTTP ${last.status}`);
    const line = last.text.split("\n").find((row) => row.includes("export.CSV.zip"));
    if (!line) throw new Error("GDELT lastupdate missing export zip");
    const httpUrl = line.trim().split(/\s+/).pop();
    const zipUrl = httpUrl.replace("http://", "https://");
    const zipPath = path.join(dir, "gdelt-export.zip");
    const csvDir = path.join(dir, "gdelt-export");
    fs.mkdirSync(csvDir, { recursive: true });
    // GDELT sometimes lists the newest 15-minute export before the file is published (HTTP 404).
    // Step back in 15-minute increments until an export downloads.
    let zipBuffer = null;
    let lastZipError = null;
    const stampMatch = zipUrl.match(/(\d{14})\.export\.CSV\.zip$/);
    for (let back = 0; back < 6 && !zipBuffer; back++) {
      let candidate = zipUrl;
      if (stampMatch && back > 0) {
        const t = stampMatch[1];
        const d = new Date(Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(8, 10), +t.slice(10, 12)));
        d.setUTCMinutes(d.getUTCMinutes() - 15 * back);
        const pad = (n) => String(n).padStart(2, "0");
        const stamp = `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00`;
        candidate = zipUrl.replace(stampMatch[1], stamp);
      }
      try {
        zipBuffer = await fetchBuffer(candidate);
      } catch (err) {
        lastZipError = err;
      }
    }
    if (!zipBuffer) throw lastZipError || new Error("GDELT export unavailable");
    fs.writeFileSync(zipPath, zipBuffer);
    await execFileAsync("unzip", ["-o", zipPath, "-d", csvDir]);
    const csvName = fs.readdirSync(csvDir).find((name) => name.endsWith(".CSV"));
    if (!csvName) throw new Error("GDELT export CSV missing");
    const rows = fs.readFileSync(path.join(csvDir, csvName), "utf8").split("\n");
    const items = [];
    for (const row of rows) {
      if (!row.trim()) continue;
      const cols = row.split("\t");
      if (cols.length < 61) continue;
      const root = cols[28];
      const quad = cols[29];
      const mentions = Number(cols[31] || 0);
      const lat = Number(cols[56]);
      const lon = Number(cols[57]);
      const place = cols[52] || cols[53] || "Unknown";
      const url = cols[60];
      if (!url || !Number.isFinite(lat) || !Number.isFinite(lon)) continue;
      const interesting =
        ((root === "14" || root === "18" || root === "19" || root === "20") && mentions >= 4) ||
        (quad === "4" && mentions >= 10);
      if (!interesting) continue;
      const category =
        root === "14" ? "protest" : root === "20" || root === "19" ? "war" : "civil_war";
      items.push(
        decorateItem(
          {
            id: `gdelt-ev-${cols[0]}`,
            title: `${eventLabel(root)} reported near ${place}`,
            summary: `GDELT 2.0 coded a ${eventLabel(root).toLowerCase()} event at ${place}.`,
            url,
            source: hostname(url) || "GDELT",
            publishedAt: parseGdeltStamp(cols[59]),
            status: "Live Feed",
            category,
            lat,
            lon,
            kind: "gdelt",
          },
          hotspots,
          gazetteer,
        ),
      );
      if (items.length >= 80) break;
    }
    const linked = dedupeItems(items).filter((item) => (item.hotspotIds || []).length);
    return { items: linked.length ? linked : dedupeItems(items).slice(0, 20) };
  } catch (error) {
    return { items: [], error: error.message };
  }
}

async function fetchRssFeed(feed, hotspots, gazetteer) {
  const response = await fetchText(feed.url);
  if (!response.ok) throw new Error(`${feed.source} HTTP ${response.status}`);
  const parsed = parser.parse(response.text.replace(/^\uFEFF/, ""));
  const rawItems = collectRssItems(parsed);
  return rawItems.slice(0, 24).map((raw, index) => {
    const title = textOf(raw.title);
    const link = textOf(raw.link) || textOf(raw.guid) || feed.url;
    return decorateItem(
      {
        id: `${slug(feed.source)}-${hash(link || title || String(index))}`,
        title,
        summary: stripHtml(textOf(raw.description) || textOf(raw.summary) || "").slice(0, 240),
        url: link,
        source: feed.source,
        publishedAt: toIso(raw.pubDate || raw.published || raw.updated || raw["dc:date"]),
        status: feed.status,
        category: classifyText(`${title} ${textOf(raw.description)}`, "crisis"),
        kind: "rss",
      },
      hotspots,
      gazetteer,
    );
  });
}

function decorateItem(item, hotspots, gazetteer) {
  const text = `${item.title || ""} ${item.summary || ""}`;
  const hotspotIds = matchHotspots(text, hotspots);
  let lat = item.lat ?? null;
  let lon = item.lon ?? null;
  if ((lat == null || lon == null) && hotspotIds.length) {
    const spot = hotspots.find((entry) => entry.id === hotspotIds[0]);
    if (spot) {
      lat = spot.lat;
      lon = spot.lon;
    }
  }
  if (lat == null || lon == null) {
    const place = matchGazetteer(text, gazetteer);
    if (place) {
      lat = place.lat;
      lon = place.lon;
    }
  }
  const allowProximity = item.kind === "usgs" || item.kind === "gdacs";
  if (allowProximity && lat != null && lon != null && !hotspotIds.length) {
    const near = nearestHotspot(lat, lon, hotspots, 450);
    if (near) hotspotIds.push(near.id);
  }
  return {
    ...item,
    lat,
    lon,
    hotspotIds,
    category: item.category || classifyText(text),
    publishedAt: item.publishedAt || new Date().toISOString(),
  };
}

function collectRssItems(parsed) {
  if (parsed?.rss?.channel?.item) return asArray(parsed.rss.channel.item);
  const rdf = parsed?.RDF || parsed?.["rdf:RDF"];
  if (rdf?.item) return asArray(rdf.item);
  if (parsed?.feed?.entry) return asArray(parsed.feed.entry);
  return [];
}

function asArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function textOf(value) {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return String(value).trim();
  if (typeof value === "object") {
    if (value.text) return String(value.text).trim();
    if (value.href) return String(value.href).trim();
    if (value["#text"]) return String(value["#text"]).trim();
  }
  return "";
}

function stripHtml(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toIso(value) {
  const date = new Date(value || Date.now());
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function parseGdeltDate(value) {
  if (!value) return new Date().toISOString();
  const raw = String(value);
  if (/^\d{14}$/.test(raw)) {
    return parseGdeltStamp(raw);
  }
  return toIso(raw);
}

function parseGdeltStamp(value) {
  const raw = String(value || "");
  if (!/^\d{14}$/.test(raw)) return new Date().toISOString();
  const iso = `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}T${raw.slice(8, 10)}:${raw.slice(10, 12)}:${raw.slice(12, 14)}Z`;
  return toIso(iso);
}

function hash(value) {
  const text = String(value || "");
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function slug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function hostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function eventLabel(root) {
  if (root === "14") return "Protest";
  if (root === "18") return "Assault";
  if (root === "19") return "Fight";
  if (root === "20") return "Mass violence";
  return "Conflict event";
}

function regionFromLon(lon) {
  if (lon >= -30 && lon < 40) return "Europe";
  if (lon >= 40 && lon < 65) return "Middle East";
  if (lon >= -20 && lon < 55) return "Africa";
  if (lon >= 65) return "Asia-Pacific";
  return "Americas";
}

function dedupeItems(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = (item.url || item.title || item.id).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}
