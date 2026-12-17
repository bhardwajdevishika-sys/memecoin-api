// Tiny client for https://memecoinapi.com — zero dependencies, Node 18+.
export const API = (process.env.MEMECOIN_API_URL || 'https://memecoinapi.com').replace(/\/$/, '');
export const KEY_URL = 'https://memecoinapi.com/keys';

export class MemecoinApiError extends Error {
  constructor(message, status = null, code = null, data = null) { super(message); this.name = 'MemecoinApiError'; this.status = status; this.code = code; this.data = data; }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Honour Retry-After (seconds or HTTP-date), else exponential backoff.
function retryDelay(res, attempt, baseDelayMs) {
  const header = res?.headers?.get?.('retry-after');
  if (header) {
    const seconds = Number(header);
    if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
    const at = Date.parse(header);
    if (!Number.isNaN(at)) return Math.max(0, at - Date.now());
  }
  return baseDelayMs * 2 ** attempt;
}

/** Call one memecoinapi.com endpoint. opts: { key, query, body, timeoutMs, signal, baseUrl, auth, retry, baseDelayMs }. */
export async function call(path, { key, query, body, timeoutMs = 30000, signal, baseUrl, auth = true, retry, baseDelayMs = 250 } = {}) {
  key = key || process.env.MEMECOIN_API_KEY;
  if (auth && !key) throw new MemecoinApiError(`No API key. Get a free one at ${KEY_URL} and set MEMECOIN_API_KEY or pass { key }.`, 401, 'no_key');
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(query || {})) if (v !== undefined && v !== null) q.set(k, String(v));
  const qs = q.toString();
  const endpoint = (baseUrl || process.env.MEMECOIN_API_URL || API).replace(/\/$/, '');
  const url = `${endpoint}${path}${qs ? '?' + qs : ''}`;
  const method = body ? 'POST' : 'GET';
  // Retry is opt-in and GET-only: POSTs are never replayed. `retry: true` = 2 retries.
  const retries = method === 'GET' && retry ? (retry === true ? 2 : Math.max(0, Math.floor(retry) || 0)) : 0;
  for (let attempt = 0; ; attempt++) {
    try {
      const timeoutSignal = AbortSignal.timeout(timeoutMs);
      const combined = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: `Bearer ${key}` } : {}) },
        ...(body ? { body: JSON.stringify(body) } : {}),
        signal: combined,
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const error = new MemecoinApiError(json?.error?.message || `HTTP ${res.status} ${path}`, res.status, json?.error?.code || null, json);
        if (attempt < retries && (res.status === 429 || res.status >= 500)) { await sleep(retryDelay(res, attempt, baseDelayMs)); continue; }
        throw error;
      }
      return json?.data;
    } catch (error) {
      if (error instanceof MemecoinApiError) throw error;
      if (attempt >= retries || signal?.aborted || error?.name === 'AbortError' || error?.name === 'TimeoutError') throw error;
      await sleep(baseDelayMs * 2 ** attempt);
    }
  }
}
