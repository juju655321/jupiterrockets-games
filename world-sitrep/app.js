const REGION_VIEWS = {
  Global: { lon: 15, lat: 20, height: 22_000_000 },
  Europe: { lon: 15, lat: 50, height: 6_200_000 },
  "Middle East": { lon: 44, lat: 29, height: 5_400_000 },
  Africa: { lon: 20, lat: 4, height: 8_400_000 },
  "Asia-Pacific": { lon: 118, lat: 16, height: 9_200_000 },
  Americas: { lon: -78, lat: 12, height: 9_400_000 },
};

const CATEGORY_LABEL = {
  war: "Wars & Armed Conflicts",
  civil_war: "Civil Wars & Insurgencies",
  protest: "Major Protests & Unrest",
  crisis: "Breaking Crises & Disasters",
};

const MARKERS = {
  war: "./feeds/assets/marker-war.svg",
  civil_war: "./feeds/assets/marker-civil-war.svg",
  protest: "./feeds/assets/marker-protest.svg",
  crisis: "./feeds/assets/marker-crisis.svg",
};

const FALLBACK = {
  carto_dark: ["black_marble", "blue_marble", "satellite"],
  satellite: ["carto_dark", "black_marble", "blue_marble"],
  black_marble: ["blue_marble", "satellite"],
  blue_marble: ["satellite"],
};

const TUNING = {
  carto_dark: [0.9, 1.1, 0.8, 1.0],
  satellite: [0.88, 1.12, 0.78, 1.0],
  black_marble: [1.0, 1.2, 0.9, 1.0],
  blue_marble: [0.95, 1.08, 0.82, 1.0],
};

const state = {
  sitrep: null,
  config: null,
  region: "Global",
  layers: { war: true, civil_war: true, protest: true, crisis: true },
  feedFilter: "all",
  selectedId: null,
  viewer: null,
  markerEls: new Map(),
  activeLayerId: null,
  activeLayer: null,
  tileErrors: 0,
  tileWindowStart: 0,
  cartoUsable: false,
};

const els = {
  globe: document.getElementById("globe"),
  markers: document.getElementById("markers"),
  searchForm: document.getElementById("search-form"),
  searchInput: document.getElementById("search-input"),
  hotspotList: document.getElementById("hotspot-list"),
  hotspotCount: document.getElementById("hotspot-count"),
  liveFeed: document.getElementById("live-feed"),
  briefing: document.getElementById("briefing"),
  status: document.getElementById("status-line"),
  clock: document.getElementById("clock"),
  aboutBtn: document.getElementById("about-btn"),
  aboutModal: document.getElementById("about-modal"),
  sourceStatus: document.getElementById("source-status"),
  sponsor: document.getElementById("sponsor-slot"),
};

init().catch((error) => {
  console.error(error);
  els.status.textContent = "Globe failed to start. Check the console.";
});

async function init() {
  tickClock();
  setInterval(tickClock, 1000);
  bindUi();
  state.config = await loadSponsorConfig();
  renderSponsor(state.config?.sponsor);
  await createGlobe();
  await refreshSitrep();
  setInterval(refreshSitrep, 90_000);
}

function bindUi() {
  els.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runSearch(els.searchInput.value);
  });
  document.getElementById("region-chips").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-region]");
    if (!button) return;
    state.region = button.dataset.region;
    for (const chip of document.querySelectorAll("#region-chips button")) {
      chip.classList.toggle("active", chip === button);
    }
    flyRegion(state.region);
    renderAll();
  });
  document.querySelectorAll("[data-layer]").forEach((input) => {
    input.addEventListener("change", () => {
      state.layers[input.dataset.layer] = input.checked;
      renderAll();
    });
  });
  document.getElementById("basemaps").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-base]");
    if (!button) return;
    setBasemap(button.dataset.base);
    for (const item of document.querySelectorAll("#basemaps button")) {
      item.classList.toggle("active", item === button);
    }
  });
  document.getElementById("feed-filters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    state.feedFilter = button.dataset.filter;
    for (const item of document.querySelectorAll("#feed-filters button")) {
      item.classList.toggle("active", item === button);
    }
    renderFeed();
  });
  document.getElementById("briefing-close").addEventListener("click", closeBriefing);
  els.aboutBtn.addEventListener("click", () => els.aboutModal.showModal());
}

async function loadSponsorConfig() {
  try {
    const response = await fetch("./sponsor_config.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("sponsor config missing");
    const json = await response.json();
    if (String(json.schema_version || "").split(".")[0] !== "1") throw new Error("bad schema");
    return json;
  } catch {
    return { schema_version: "1.0.0", sponsor: { enabled: false, name: "" } };
  }
}

async function createGlobe() {
  if (!window.Cesium) throw new Error("CesiumJS failed to load");
  Cesium.Ion.defaultAccessToken = "";

  const viewer = new Cesium.Viewer(els.globe, {
    baseLayer: false,
    terrainProvider: new Cesium.EllipsoidTerrainProvider(),
    animation: false,
    timeline: false,
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: false,
    vrButton: false,
    infoBox: false,
    selectionIndicator: false,
    shouldAnimate: true,
    contextOptions: { webgl: { failIfMajorPerformanceCaveat: false } },
  });

  viewer.scene.globe.baseColor = Cesium.Color.fromCssColorString("#0b0f14");
  viewer.scene.backgroundColor = Cesium.Color.fromCssColorString("#05070a");
  viewer.scene.globe.enableLighting = false;
  viewer.scene.fog.enabled = false;
  if (viewer.scene.skyAtmosphere) viewer.scene.skyAtmosphere.show = true;
  state.viewer = viewer;
  viewer.resize();
  window.addEventListener("resize", () => viewer.resize());

  state.cartoUsable = await probeCarto();
  const bootLayer = state.cartoUsable ? "carto_dark" : "blue_marble";
  setBaseLayer(bootLayer);
  markBasemapButton(bootLayer === "carto_dark" ? "dark" : "earth");
  if (!state.cartoUsable) {
    els.status.textContent = "CARTO tiles are watermarked without a key, so the globe is using NASA Blue Marble.";
  }

  flyRegion("Global", 0);
  viewer.scene.postRender.addEventListener(updateMarkers);
  window.worldSitrep = { viewer, state, openHotspot, runSearch };
  return viewer;
}

async function probeCarto() {
  try {
    const response = await fetch("https://a.basemaps.cartocdn.com/dark_all/3/4/2.png", { cache: "no-store" });
    if (!response.ok) return false;
    const bytes = await response.arrayBuffer();
    return bytes.byteLength > 8000;
  } catch {
    return false;
  }
}

function cartoProvider() {
  const retina = window.devicePixelRatio >= 2 && window.innerWidth > 768 ? "@2x" : "";
  return new Cesium.UrlTemplateImageryProvider({
    url: `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}${retina}.png`,
    subdomains: ["a", "b", "c", "d"],
    maximumLevel: 20,
    credit: new Cesium.Credit("© OpenStreetMap contributors © CARTO", true),
  });
}

function eoxProvider() {
  return new Cesium.UrlTemplateImageryProvider({
    url: "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg",
    maximumLevel: 14,
    credit: new Cesium.Credit(
      "Sentinel-2 cloudless by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2021)",
      true,
    ),
  });
}

function gibsProvider(layer, time, ext) {
  return new Cesium.WebMapTileServiceImageryProvider({
    url: `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${layer}/default/${time}/GoogleMapsCompatible_Level8/{TileMatrix}/{TileRow}/{TileCol}.${ext}`,
    layer,
    style: "default",
    format: ext === "png" ? "image/png" : "image/jpeg",
    tileMatrixSetID: "GoogleMapsCompatible_Level8",
    maximumLevel: 8,
    credit: new Cesium.Credit("NASA EOSDIS GIBS", true),
  });
}

function factory(id) {
  if (id === "carto_dark") return cartoProvider();
  if (id === "satellite") return eoxProvider();
  if (id === "black_marble") return gibsProvider("VIIRS_Black_Marble", "2016-01-01", "png");
  return gibsProvider("BlueMarble_NextGeneration", "default", "jpeg");
}

function setBaseLayer(id) {
  const viewer = state.viewer;
  const provider = factory(id);
  const layer = viewer.imageryLayers.addImageryProvider(provider, 0);
  const [brightness, contrast, saturation, gamma] = TUNING[id] || TUNING.carto_dark;
  layer.brightness = brightness;
  layer.contrast = contrast;
  layer.saturation = saturation;
  layer.gamma = gamma;
  provider.errorEvent.addEventListener((event) => onTileError(id, event));
  if (state.activeLayer) viewer.imageryLayers.remove(state.activeLayer, true);
  state.activeLayer = layer;
  state.activeLayerId = id;
  state.tileErrors = 0;
  viewer.scene.requestRender();
}

function onTileError(id, event) {
  const now = Date.now();
  if (now - state.tileWindowStart > 30000) {
    state.tileWindowStart = now;
    state.tileErrors = 0;
  }
  state.tileErrors += 1;
  if (event.timesRetried < 2 && state.tileErrors < 8) {
    event.retry = true;
    return;
  }
  event.retry = false;
  if (state.tileErrors >= 8) {
    const next = (FALLBACK[id] || [])[0];
    if (next) setBaseLayer(next);
  }
}

function setBasemap(kind) {
  if (kind === "dark") {
    setBaseLayer("carto_dark");
    return;
  }
  if (kind === "sat") {
    setBaseLayer("satellite");
    return;
  }
  if (kind === "earth") {
    setBaseLayer("blue_marble");
    return;
  }
  setBaseLayer("black_marble");
}

function markBasemapButton(kind) {
  for (const item of document.querySelectorAll("#basemaps button")) {
    item.classList.toggle("active", item.dataset.base === kind);
  }
}

async function refreshSitrep() {
  let payload = null;
  // Static hosting (GitHub Pages): read the snapshot that the scheduled
  // refresh workflow rebuilds from the verified feeds. No /api backend.
  try {
    const response = await fetch("./data/live-feed-snapshot.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Snapshot missing");
    payload = await response.json();
    if (!Array.isArray(payload.hotspots) || !payload.hotspots.length) throw new Error("Snapshot empty");
  } catch {
    payload = await loadFeedSnapshot();
  }
  state.sitrep = payload;
  renderAll();
  refreshDirectFeeds().catch(() => {});
  renderSponsor(payload.sponsor || state.config?.sponsor);
  const feedBits = Object.entries(payload.feeds || {})
    .map(([name, info]) => `${name}:${info.ok ? "ok" : "down"}`)
    .join(" · ");
  els.status.textContent = `${payload.hotspots.length} hotspots · ${payload.items?.length || 0} live items · ${feedBits || "snapshot"}`;
  els.sourceStatus.textContent = feedBits
    ? `Current feed status: ${feedBits}`
    : "Live feeds are still warming. The verified hotspot snapshot is on the globe.";
}

// Browser-side refresh of the keyless, CORS-friendly feeds (USGS GeoJSON and
// Bluesky public search). RSS newsrooms and GDELT are not CORS-enabled, so they
// come from the scheduled snapshot. Any failure here silently keeps the snapshot.
const DIRECT_USGS = [
  "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_week.geojson",
  "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson",
];
const DIRECT_BSKY = [
  "https://api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=ukraine+frontline&limit=25&sort=latest",
  "https://api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=gaza+ceasefire&limit=25&sort=latest",
  "https://api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=sudan+conflict&limit=25&sort=latest",
];

async function fetchJsonQuiet(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
    clearTimeout(timer);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

async function refreshDirectFeeds() {
  if (!state.sitrep) return;
  const [usgsResults, bskyResults, gazetteer] = await Promise.all([
    Promise.all(DIRECT_USGS.map(fetchJsonQuiet)),
    Promise.all(DIRECT_BSKY.map(fetchJsonQuiet)),
    loadGazetteer(),
  ]);
  const fresh = [];
  for (const json of usgsResults) {
    for (const feature of json?.features || []) {
      const [lon, lat] = feature.geometry?.coordinates || [];
      const props = feature.properties || {};
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || !props.title) continue;
      fresh.push({
        id: `usgs-${feature.id || props.code || props.title}`,
        title: props.title,
        summary: `USGS magnitude ${props.mag ?? "?"} earthquake${props.place ? ` near ${props.place}` : ""}.`,
        url: props.url,
        source: "USGS Earthquakes",
        publishedAt: new Date(props.time || Date.now()).toISOString(),
        status: "Verified",
        category: "crisis",
        kind: "usgs",
        lat,
        lon,
        hotspotIds: [],
      });
    }
  }
  for (const json of bskyResults) {
    for (const post of json?.posts || []) {
      const text = post.record?.text;
      if (!text) continue;
      const handle = post.author?.handle || "";
      const rkey = String(post.uri || "").split("/").pop();
      fresh.push({
        id: `bsky-${post.cid || rkey}`,
        title: text.length > 140 ? `${text.slice(0, 137)}...` : text,
        summary: text,
        url: handle && rkey ? `https://bsky.app/profile/${handle}/post/${rkey}` : undefined,
        source: `Bluesky · @${handle}`,
        publishedAt: post.record?.createdAt || post.indexedAt || new Date().toISOString(),
        status: "Unconfirmed",
        category: classifySimple(text),
        kind: "bluesky",
        hotspotIds: [],
      });
    }
  }
  if (!fresh.length) return;
  const existing = state.sitrep.items || [];
  const seen = new Set(existing.map((item) => String(item.url || item.id).toLowerCase()));
  // Match fresh items to hotspots by name/country/keyword, same idea as the server.
  const spots = state.sitrep.hotspots || [];
  const additions = [];
  for (const item of fresh) {
    const key = String(item.url || item.id).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const hay = `${item.title} ${item.summary || ""}`.toLowerCase();
    item.hotspotIds = spots
      .filter((spot) => [spot.name, spot.country, ...(spot.keywords || [])].some((n) => n && String(n).length > 3 && hay.includes(String(n).toLowerCase())))
      .map((spot) => spot.id);
    additions.push(item);
  }
  if (!additions.length) return;
  const rank = { Reported: 0, Verified: 1, "Live Feed": 2, Unconfirmed: 3 };
  state.sitrep.items = [...existing, ...additions]
    .sort((a, b) => ((rank[a.status] ?? 9) - (rank[b.status] ?? 9)) || (new Date(b.publishedAt) - new Date(a.publishedAt)))
    .slice(0, 400);
  renderAll();
  const count = els.liveFeed.querySelectorAll(".feed-item").length;
  els.status.textContent = `${state.sitrep.hotspots.length} hotspots · ${state.sitrep.items.length} live items · snapshot + live USGS/Bluesky`;
  void count;
  void gazetteer;
}

function classifySimple(text) {
  const hay = String(text || "").toLowerCase();
  if (/civil war|insurgent|militia|rebel|junta|coup/.test(hay)) return "civil_war";
  if (/protest|demonstrat|unrest|riot|rally/.test(hay)) return "protest";
  if (/war|airstrike|missile|shelling|offensive|troops|ceasefire|military/.test(hay)) return "war";
  return "crisis";
}

async function loadFeedSnapshot() {
  const response = await fetch("./feeds/hotspots.json");
  const json = await response.json();
  return {
    updatedAt: json.generated_at,
    hotspots: (json.hotspots || []).map((spot) => ({
      ...spot,
      name: spot.name || spot.title,
      eventCount: 1,
    })),
    items: [],
    feeds: {},
    sponsor: state.config?.sponsor,
  };
}

function renderAll() {
  renderHotspotList();
  renderMarkers();
  renderFeed();
  if (state.selectedId) {
    const spot = visibleHotspots().find((item) => item.id === state.selectedId);
    if (spot) fillBriefing(spot);
  }
}

function visibleHotspots() {
  const spots = state.sitrep?.hotspots || [];
  return spots.filter((spot) => {
    if (!state.layers[spot.category]) return false;
    if (state.region !== "Global" && spot.region !== state.region) return false;
    return true;
  });
}

function severityLabel(spot) {
  if (spot.severityRank) return `${spot.severity || "elevated"}`;
  return String(spot.severity || "elevated");
}

function renderHotspotList() {
  const spots = visibleHotspots().sort(
    (a, b) => (b.severityRank || 0) - (a.severityRank || 0) || (b.eventCount || 0) - (a.eventCount || 0),
  );
  els.hotspotCount.textContent = String(spots.length);
  els.hotspotList.innerHTML = spots
    .map(
      (spot) => `
      <article class="hotspot-card ${spot.id === state.selectedId ? "active" : ""}" data-id="${spot.id}">
        <div class="meta-row">
          <span class="cat-${spot.category}">${CATEGORY_LABEL[spot.category] || spot.category}</span>
          <span>${escapeHtml(severityLabel(spot))} · ${spot.eventCount || 1} events</span>
        </div>
        <strong>${escapeHtml(spot.name)}</strong>
        <p>${escapeHtml(spot.summary)}</p>
        ${spot.latestTitle ? `<p>Latest: ${escapeHtml(spot.latestTitle)}</p>` : ""}
      </article>`,
    )
    .join("");
  els.hotspotList.querySelectorAll(".hotspot-card").forEach((card) => {
    card.addEventListener("click", () => openHotspot(card.dataset.id));
  });
}

function renderMarkers() {
  const spots = visibleHotspots();
  const keep = new Set(spots.map((spot) => spot.id));
  for (const [id, node] of state.markerEls) {
    if (!keep.has(id)) {
      node.remove();
      state.markerEls.delete(id);
    }
  }
  for (const spot of spots) {
    let node = state.markerEls.get(spot.id);
    if (!node) {
      node = document.createElement("button");
      node.type = "button";
      node.className = `marker ${spot.category}`;
      node.dataset.id = spot.id;
      const src = MARKERS[spot.category] || MARKERS.crisis;
      node.innerHTML = `<span class="pulse"></span><img src="${src}" alt="" /><span class="label">${escapeHtml(spot.name)}</span>`;
      node.addEventListener("click", () => openHotspot(spot.id));
      els.markers.appendChild(node);
      state.markerEls.set(spot.id, node);
    }
  }
  updateMarkers();
}

function updateMarkers() {
  const viewer = state.viewer;
  if (!viewer) return;
  const occluder = new Cesium.EllipsoidalOccluder(
    viewer.scene.globe.ellipsoid,
    viewer.camera.positionWC,
  );
  for (const spot of visibleHotspots()) {
    const node = state.markerEls.get(spot.id);
    if (!node) continue;
    const cartesian = Cesium.Cartesian3.fromDegrees(spot.lon, spot.lat, 0);
    const visible = occluder.isPointVisible(cartesian);
    const canvas =
      Cesium.SceneTransforms.worldToWindowCoordinates?.(viewer.scene, cartesian) ||
      viewer.scene.cartesianToCanvasCoordinates?.(cartesian);
    if (!visible || !canvas) {
      node.style.display = "none";
      continue;
    }
    node.style.display = "block";
    node.style.left = `${canvas.x}px`;
    node.style.top = `${canvas.y}px`;
    const label = node.querySelector(".label");
    if (label) {
      const height = viewer.camera.positionCartographic.height;
      const showLabel = spot.id === state.selectedId || height < 4_500_000;
      label.style.display = showLabel ? "block" : "none";
    }
  }
}

function renderFeed() {
  const items = filteredItems().slice(0, 40);
  els.liveFeed.innerHTML = items.map(feedCard).join("") || `<article class="feed-item"><p>No live items in this filter yet.</p></article>`;
}

function filteredItems() {
  const items = state.sitrep?.items || [];
  return items.filter((item) => {
    if (state.feedFilter !== "all" && item.category !== state.feedFilter) return false;
    if (state.region !== "Global") {
      const spot = (state.sitrep.hotspots || []).find((entry) => (item.hotspotIds || []).includes(entry.id));
      if (spot && spot.region !== state.region) return false;
    }
    if (state.selectedId && !(item.hotspotIds || []).includes(state.selectedId) && state.briefingLock) {
      return false;
    }
    return true;
  });
}

function feedCard(item) {
  const badge = badgeClass(item.status);
  return `
    <article class="feed-item">
      <header>
        <span class="badge ${badge}">${escapeHtml(item.status || "Reported")}</span>
        <time>${relativeTime(item.publishedAt)}</time>
      </header>
      <a href="${escapeAttr(item.url || "#")}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title || "Untitled")}</a>
      <p>${escapeHtml(item.summary || "")}</p>
      <div class="meta-row"><span class="source">${escapeHtml(item.source || "Unknown")}</span><span class="cat-${item.category}">${escapeHtml(item.category || "")}</span></div>
    </article>`;
}

function openHotspot(id) {
  const spot = (state.sitrep?.hotspots || []).find((item) => item.id === id);
  if (!spot) return;
  state.selectedId = id;
  state.briefingLock = true;
  flyTo(spot.lon, spot.lat, 1_600_000);
  fillBriefing(spot);
  els.briefing.classList.remove("hidden");
  renderHotspotList();
}

function fillBriefing(spot) {
  document.getElementById("briefing-kicker").textContent = CATEGORY_LABEL[spot.category] || "Situation briefing";
  document.getElementById("briefing-title").textContent = spot.name;
  document.getElementById("briefing-severity").textContent = `Severity ${severityLabel(spot)}`;
  document.getElementById("briefing-count").textContent = `${spot.eventCount || 1} live events`;
  document.getElementById("briefing-region").textContent = spot.region;
  document.getElementById("briefing-summary").textContent = spot.latestTitle
    ? `${spot.summary} Latest: ${spot.latestTitle}`
    : spot.summary;
  const items = (state.sitrep.items || [])
    .filter((item) => (item.hotspotIds || []).includes(spot.id))
    .slice(0, 12);
  document.getElementById("briefing-feed").innerHTML =
    items.map(feedCard).join("") || `<article class="feed-item"><p>No matched live items yet. The verified briefing remains on the board.</p></article>`;
}

function closeBriefing() {
  state.selectedId = null;
  state.briefingLock = false;
  els.briefing.classList.add("hidden");
  renderHotspotList();
  renderFeed();
}

let gazetteerCache = null;
async function loadGazetteer() {
  if (gazetteerCache) return gazetteerCache;
  try {
    const response = await fetch("./data/gazetteer.json");
    gazetteerCache = response.ok ? await response.json() : [];
  } catch {
    gazetteerCache = [];
  }
  if (!Array.isArray(gazetteerCache)) gazetteerCache = gazetteerCache.places || [];
  return gazetteerCache;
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

// Client-side equivalent of the server's /api/search.
async function searchStatic(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return { query, results: [] };
  const results = [];
  for (const spot of state.sitrep?.hotspots || []) {
    const hay = `${spot.name} ${spot.country || ""} ${spot.region || ""} ${spot.summary || ""} ${(spot.keywords || []).join(" ")} ${(spot.aliases || []).join(" ")}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: "hotspot", id: spot.id, name: spot.name, region: spot.region, category: spot.category, lat: spot.lat, lon: spot.lon, summary: spot.summary });
    }
  }
  const gazetteer = await loadGazetteer();
  for (const place of gazetteer) {
    const hay = `${place.name} ${(place.aliases || []).join(" ")}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: "place", id: `place-${place.name}`, name: place.name, region: place.region, lat: place.lat, lon: place.lon });
    }
  }
  let best = null;
  let bestLen = 0;
  for (const place of gazetteer) {
    for (const name of [place.name, ...(place.aliases || [])]) {
      const needle = String(name).toLowerCase();
      if (needle.length < 3) continue;
      if (includesTerm(q, needle) && needle.length > bestLen) {
        best = place;
        bestLen = needle.length;
      }
    }
  }
  if (best && !results.some((row) => row.name === best.name)) {
    results.unshift({ type: "place", id: `place-${best.name}`, name: best.name, region: best.region, lat: best.lat, lon: best.lon });
  }
  for (const item of state.sitrep?.items || []) {
    const hay = `${item.title} ${item.source}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: "event", id: item.id, name: item.title, lat: item.lat, lon: item.lon, category: item.category, hotspotIds: item.hotspotIds });
    }
    if (results.length >= 24) break;
  }
  return { query, results: results.slice(0, 24) };
}

async function runSearch(raw) {
  const q = String(raw || "").trim();
  if (!q) return;
  const payload = await searchStatic(q);
  const hit =
    payload.results.find((row) => row.type === "hotspot") ||
    payload.results.find((row) => row.lat != null && row.lon != null);
  if (!hit) {
    els.status.textContent = `No match for “${q}”.`;
    return;
  }
  if (hit.type === "hotspot") {
    openHotspot(hit.id);
    return;
  }
  if (hit.hotspotIds?.[0]) {
    openHotspot(hit.hotspotIds[0]);
    return;
  }
  flyTo(hit.lon, hit.lat, 2_400_000);
}

function flyRegion(region, duration = 1.8) {
  const view = REGION_VIEWS[region] || REGION_VIEWS.Global;
  flyTo(view.lon, view.lat, view.height, duration);
}

function flyTo(lon, lat, height, duration = 2.2) {
  const destination = Cesium.Cartesian3.fromDegrees(lon, lat, height);
  const orientation = {
    heading: 0,
    pitch: Cesium.Math.toRadians(-90),
    roll: 0,
  };
  if (!duration) {
    state.viewer.camera.setView({ destination, orientation });
    return;
  }
  state.viewer.camera.flyTo({ destination, orientation, duration });
}

function renderSponsor(sponsor) {
  if (!sponsor?.enabled || !String(sponsor.name || "").trim()) {
    els.sponsor.classList.add("hidden");
    els.sponsor.innerHTML = "";
    return;
  }
  els.sponsor.classList.remove("hidden");
  els.sponsor.innerHTML = `
    <p class="kicker">${escapeHtml(sponsor.badge || "Sponsored")}</p>
    <strong>${escapeHtml(sponsor.name || "")}</strong>
    <p>${escapeHtml(sponsor.tagline || "")}</p>
    ${sponsor.cta_url ? `<a href="${escapeAttr(sponsor.cta_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sponsor.cta_label || "Open")}</a>` : ""}
    <p>${escapeHtml(sponsor.disclosure || "")}</p>
  `;
}

function tickClock() {
  const now = new Date();
  els.clock.textContent = `UTC ${now.toISOString().slice(11, 16)}`;
}

function relativeTime(value) {
  const delta = Date.now() - new Date(value).getTime();
  const minutes = Math.max(0, Math.round(delta / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours} h ago`;
  return `${Math.round(hours / 24)} d ago`;
}

function badgeClass(status) {
  const key = String(status || "").toLowerCase();
  if (key.startsWith("verified")) return "verified";
  if (key.startsWith("live")) return "live";
  if (key.startsWith("unconfirmed")) return "unconfirmed";
  return "reported";
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}
