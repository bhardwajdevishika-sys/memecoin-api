// Tiny client for memecoinapi.com — zero dependencies, Node 18+.
export const API = (process.env.MEMECOINAPI_URL || 'https://api.memecoinapi.com').replace(/\/$/, '');
export const KEY_URL = 'https://memecoinapi.com/keys';

export class MemecoinApiError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = 'MemecoinApiError';
    this.status = status;
    this.code = code;
  }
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
export async function call(path, { key = process.env.MEMECOINAPI_KEY, query, body, timeoutMs = 30000, signal, baseUrl, auth = true, retry, baseDelayMs = 250 } = {}) {
  if (auth && !key) throw new MemecoinApiError(`No API key. Make one at ${KEY_URL}, then: export MEMECOINAPI_KEY=c2a_...`, 401, 'missing_api_key');
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(query || {})) if (v !== undefined && v !== null && v !== '') q.set(k, String(v));
  const qs = q.toString();
  const endpoint = (baseUrl || process.env.MEMECOINAPI_URL || API).replace(/\/$/, '');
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
        headers: {
          ...(key ? { authorization: `Bearer ${key}` } : {}),
          accept: 'application/json',
          'user-agent': 'memecoinapi-oss',
          ...(body ? { 'content-type': 'application/json' } : {}),
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
        signal: combined,
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const error = new MemecoinApiError(json?.error?.message || `memecoinapi.com ${res.status}`, res.status, json?.error?.code);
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

export function addr(name, v) {
  if (v === undefined || v === null || v === '') throw new TypeError(`${name} is required (a Solana address)`);
  return String(v);
}
