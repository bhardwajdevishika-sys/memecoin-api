/** TypeScript declarations for memecoin-api. */

export interface CallOptions {
  /** API key; defaults to process.env.MEMECOINAPI_KEY. */
  key?: string;
  /** Per-request timeout in milliseconds (default 30000). */
  timeoutMs?: number;
  signal?: AbortSignal;
  baseUrl?: string;
  /** Retry GET requests on HTTP 429/5xx and network errors. `true` = 2 retries. */
  retry?: boolean | number;
  /** Base delay for retry/reconnect backoff in milliseconds (default 250). */
  baseDelayMs?: number;
  /** Endpoint-specific query/body parameters. */
  [param: string]: unknown;
}

/** Every endpoint resolves with the API response `data` payload. */
export type Endpoint = (...args: any[]) => Promise<any>;

export const memecoin: Record<string, Endpoint>;
export const crypto: Record<string, Endpoint>;
export const API: string;
export const KEY_URL: string;

export function call(
  path: string,
  options?: CallOptions & {
    query?: Record<string, unknown>;
    body?: unknown;
    auth?: boolean;
  },
): Promise<any>;

export class MemecoinApiError extends Error {
  status: number | undefined;
  code: string | undefined;
  data: unknown;
  constructor(message: string, status?: number, code?: string, data?: unknown);
}

export interface StreamOptions {
  /** Stream channel to subscribe to (default 'launches'). */
  channel?: string;
  /** Optional mint address to filter the subscription. */
  mint?: string;
  onEvent?: (event: any) => void;
  onError?: (event: Event) => void;
  onClose?: (event: CloseEvent) => void;
  /** Reconnect (and resubscribe) after an unexpected close. */
  reconnect?: boolean;
  /** Maximum reconnect attempts (default 5). */
  maxReconnects?: number;
  /** Base delay for reconnect backoff in milliseconds (default 250). */
  baseDelayMs?: number;
  /** API key; defaults to process.env.MEMECOINAPI_KEY. */
  key?: string;
  WebSocketImpl?: typeof WebSocket;
}

export interface StreamHandle {
  /** Stop reconnecting and close the socket. */
  close: () => void;
  /** The current underlying socket, if connected. */
  readonly socket: WebSocket | null;
}

export function stream(options?: StreamOptions): StreamHandle;

declare const _default: {
  memecoin: typeof memecoin;
  crypto: typeof crypto;
  stream: typeof stream;
  call: typeof call;
};
export default _default;
