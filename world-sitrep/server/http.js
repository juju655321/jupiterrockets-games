const DEFAULT_HEADERS = {
  // Guardian World RSS returns 403 to browser-style User-Agents.
  "User-Agent": "curl/8.5.0",
  Accept: "*/*",
};

export async function fetchText(url, { timeoutMs = 18000, headers = {} } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { ...DEFAULT_HEADERS, ...headers },
      signal: controller.signal,
      redirect: "follow",
    });
    const text = await response.text();
    return { ok: response.ok, status: response.status, text, url: response.url };
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchJson(url, options) {
  const result = await fetchText(url, options);
  if (!result.ok) {
    const error = new Error(`HTTP ${result.status} for ${url}`);
    error.status = result.status;
    error.body = result.text.slice(0, 240);
    throw error;
  }
  try {
    return JSON.parse(result.text);
  } catch {
    const error = new Error(`Invalid JSON from ${url}`);
    error.body = result.text.slice(0, 240);
    throw error;
  }
}

export async function fetchBuffer(url, { timeoutMs = 30000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: DEFAULT_HEADERS,
      signal: controller.signal,
      redirect: "follow",
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }
    return Buffer.from(await response.arrayBuffer());
  } finally {
    clearTimeout(timer);
  }
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
