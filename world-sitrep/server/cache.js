import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const memory = new Map();

export function cacheDir(root) {
  const candidates = [path.join(root, ".cache"), path.join(os.tmpdir(), "world-sitrep-cache")];
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // Published hosts can mount the app folder read-only.
    }
  }
  return null;
}

export function getCache(key) {
  const hit = memory.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    return { ...hit, stale: true };
  }
  return { ...hit, stale: false };
}

export function setCache(key, value, ttlMs, dir) {
  const entry = {
    value,
    storedAt: Date.now(),
    expiresAt: Date.now() + ttlMs,
  };
  memory.set(key, entry);
  if (dir) {
    try {
      fs.writeFileSync(
        path.join(dir, `${safeName(key)}.json`),
        JSON.stringify({ key, ...entry }),
      );
    } catch {
      // Disk cache is best-effort.
    }
  }
  return value;
}

export function loadDiskCache(dir) {
  if (!dir || !fs.existsSync(dir)) return;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      if (parsed?.key && parsed.value !== undefined) {
        memory.set(parsed.key, {
          value: parsed.value,
          storedAt: parsed.storedAt || Date.now(),
          expiresAt: parsed.expiresAt || 0,
        });
      }
    } catch {
      // Ignore corrupt cache files.
    }
  }
}

export async function cachedFetch(key, ttlMs, dir, loader) {
  const hit = getCache(key);
  if (hit && !hit.stale) return { data: hit.value, cached: true, stale: false };
  try {
    const data = await loader();
    setCache(key, data, ttlMs, dir);
    return { data, cached: false, stale: false };
  } catch (error) {
    if (hit) {
      return {
        data: hit.value,
        cached: true,
        stale: true,
        error: String(error.message || error),
      };
    }
    throw error;
  }
}

function safeName(key) {
  return key.replace(/[^a-zA-Z0-9._-]+/g, "_").slice(0, 80);
}
