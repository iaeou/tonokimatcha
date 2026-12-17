/**
 * Keeps Supabase from entering inactivity-pause or sending weekly low-activity
 * warning emails on the Free Tier.
 *
 * Why a bare `SELECT id LIMIT 1` once a day is not enough:
 * When `public.requests` has 0 rows, an empty SELECT touches 0 tuples
 * (`tup_returned = 0`, `tup_fetched = 0`, 0 WAL writes). Combined with a single
 * daily trigger, Supabase's weekly activity scanner still flags the project as
 * having "not seen sufficient activity for more than 7 days".
 *
 * Each heartbeat run therefore performs a complete, self-cleaning transaction cycle:
 *   1. UPSERT a deterministic transient probe row (`status = 'archived'`,
 *      `source = 'supabase-keepalive'`) -> generates real Postgres WAL + index writes.
 *   2. SELECT from the table -> guaranteed to scan and return >= 1 real tuple.
 *   3. DELETE that exact probe row (scoped by both `id` and `source`) in `finally`
 *      -> generates a second write while leaving `public.requests` 100% clean at rest.
 *   4. GET `/auth/v1/settings` -> registers active multi-service usage in Kong/GoTrue.
 */

import { env } from '$env/dynamic/private';

export const KEEPALIVE_PROBE_ID = '00000000-0000-4000-8000-000000000001';
export const KEEPALIVE_PROBE_SOURCE = 'supabase-keepalive';

export class SupabasePingError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.name = 'SupabasePingError';
    this.status = status;
  }
}

function supabaseKeepaliveConfig() {
  const url = env.SUPABASE_URL?.replace(/\/+$/, '');
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  const table = env.SUPABASE_REQUESTS_TABLE || 'requests';

  if (!url || !key) {
    throw new SupabasePingError(
      'SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for keepalive ping.',
      500
    );
  }

  return { url, key, table };
}

export interface PingOperations {
  upsert: boolean;
  select: boolean;
  cleanup: boolean;
  auth: boolean;
}

export interface PingResult {
  ok: boolean;
  table: string;
  operations: PingOperations;
  rowsRead: number;
  durationMs: number;
}

function authHeaders(key: string, extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    ...extra
  };
}

async function toPingError(step: string, response: Response): Promise<SupabasePingError> {
  const detail = await response.text().catch(() => '');
  return new SupabasePingError(
    `Supabase keepalive ${step} failed (${response.status}): ${detail.slice(0, 300)}`,
    response.status >= 500 ? 502 : response.status
  );
}

/**
 * Executes a real write + read + cleanup heartbeat against Supabase PostgREST,
 * plus a best-effort GoTrue Auth settings check.
 */
export async function pingSupabase(fetcher: typeof fetch = fetch): Promise<PingResult> {
  const { url, key, table } = supabaseKeepaliveConfig();
  const start = Date.now();
  const operations: PingOperations = {
    upsert: false,
    select: false,
    cleanup: false,
    auth: false
  };
  let rowsRead = 0;

  // 1. Write (UPSERT deterministic transient probe row)
  const upsertResponse = await fetcher(`${url}/rest/v1/${table}?on_conflict=id`, {
    method: 'POST',
    headers: authHeaders(key, {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation'
    }),
    body: JSON.stringify({
      id: KEEPALIVE_PROBE_ID,
      name: 'Supabase Keepalive Probe',
      email: 'keepalive@matchatonoki.com',
      message: 'Automated keepalive heartbeat transaction (transient probe row).',
      source: KEEPALIVE_PROBE_SOURCE,
      status: 'archived',
      notes: 'Transient probe row; removed immediately by keepalive cleanup.'
    })
  });

  if (!upsertResponse.ok) {
    throw await toPingError('upsert', upsertResponse);
  }
  operations.upsert = true;

  // 2. Read real tuples & 3. Guaranteed cleanup of transient probe row
  let readError: SupabasePingError | null = null;
  try {
    const selectResponse = await fetcher(
      `${url}/rest/v1/${table}?select=id,source,created_at&limit=5`,
      {
        method: 'GET',
        headers: authHeaders(key, {
          Accept: 'application/json',
          Prefer: 'count=exact'
        })
      }
    );

    if (!selectResponse.ok) {
      readError = await toPingError('select', selectResponse);
    } else {
      const rows = (await selectResponse.json().catch(() => [])) as unknown;
      rowsRead = Array.isArray(rows) ? rows.length : 0;
      operations.select = true;
    }
  } finally {
    const cleanupUrl =
      `${url}/rest/v1/${table}` +
      `?id=eq.${encodeURIComponent(KEEPALIVE_PROBE_ID)}` +
      `&source=eq.${encodeURIComponent(KEEPALIVE_PROBE_SOURCE)}`;

    const cleanupResponse = await fetcher(cleanupUrl, {
      method: 'DELETE',
      headers: authHeaders(key, {
        Prefer: 'return=minimal'
      })
    });

    if (!cleanupResponse.ok) {
      const cleanupErr = await toPingError('cleanup', cleanupResponse);
      if (!readError) {
        throw cleanupErr;
      }
    } else {
      operations.cleanup = true;
    }
  }

  if (readError) {
    throw readError;
  }

  // 4. Best-effort GoTrue Auth service heartbeat
  try {
    const authResponse = await fetcher(`${url}/auth/v1/settings`, {
      method: 'GET',
      headers: authHeaders(key, {
        Accept: 'application/json'
      })
    });
    operations.auth = authResponse.ok;
  } catch {
    operations.auth = false;
  }

  return {
    ok: true,
    table,
    operations,
    rowsRead,
    durationMs: Date.now() - start
  };
}
