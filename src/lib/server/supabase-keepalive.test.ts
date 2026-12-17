import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  KEEPALIVE_PROBE_ID,
  KEEPALIVE_PROBE_SOURCE,
  pingSupabase,
  SupabasePingError
} from './supabase-keepalive';

vi.mock('$env/dynamic/private', () => ({
  env: {
    SUPABASE_URL: 'https://project.supabase.co/',
    SUPABASE_SERVICE_ROLE_KEY: 'service-key',
    SUPABASE_REQUESTS_TABLE: 'requests'
  }
}));

interface MockStep {
  status: number;
  body?: string;
}

function sequenceFetcher(steps: MockStep[]) {
  let index = 0;
  return vi.fn(async () => {
    const step = steps[Math.min(index, steps.length - 1)];
    index += 1;
    return new Response(step.status === 204 ? null : (step.body ?? ''), {
      status: step.status,
      statusText: step.status >= 200 && step.status < 300 ? 'OK' : 'Error'
    });
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('pingSupabase', () => {
  test('executes upsert, tuple select, immediate cleanup delete, and auth ping', async () => {
    const fetcher = sequenceFetcher([
      { status: 201, body: `[{"id":"${KEEPALIVE_PROBE_ID}"}]` }, // upsert
      { status: 200, body: `[{"id":"${KEEPALIVE_PROBE_ID}","source":"${KEEPALIVE_PROBE_SOURCE}"}]` }, // select
      { status: 204 }, // cleanup delete
      { status: 200, body: '{"external":{"email":true}}' } // auth settings
    ]);

    const result = await pingSupabase(fetcher as unknown as typeof fetch);

    expect(result.ok).toBe(true);
    expect(result.table).toBe('requests');
    expect(result.rowsRead).toBe(1);
    expect(result.operations).toEqual({
      upsert: true,
      select: true,
      cleanup: true,
      auth: true
    });
    expect(typeof result.durationMs).toBe('number');
    expect(fetcher).toHaveBeenCalledTimes(4);

    // 1. Upsert verification
    const [upsertUrl, upsertInit] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    expect(upsertUrl).toBe('https://project.supabase.co/rest/v1/requests?on_conflict=id');
    expect(upsertInit.method).toBe('POST');
    expect((upsertInit.headers as Record<string, string>).apikey).toBe('service-key');
    expect((upsertInit.headers as Record<string, string>).Authorization).toBe('Bearer service-key');
    expect((upsertInit.headers as Record<string, string>).Prefer).toContain(
      'resolution=merge-duplicates'
    );
    const payload = JSON.parse(upsertInit.body as string);
    expect(payload.id).toBe(KEEPALIVE_PROBE_ID);
    expect(payload.source).toBe(KEEPALIVE_PROBE_SOURCE);
    expect(payload.status).toBe('archived');

    // 2. Select verification
    const [selectUrl, selectInit] = fetcher.mock.calls[1] as unknown as [string, RequestInit];
    expect(selectUrl).toBe(
      'https://project.supabase.co/rest/v1/requests?select=id,source,created_at&limit=5'
    );
    expect(selectInit.method).toBe('GET');

    // 3. Cleanup delete verification (strictly scoped by id AND source)
    const [deleteUrl, deleteInit] = fetcher.mock.calls[2] as unknown as [string, RequestInit];
    expect(deleteUrl).toBe(
      `https://project.supabase.co/rest/v1/requests?id=eq.${KEEPALIVE_PROBE_ID}&source=eq.${KEEPALIVE_PROBE_SOURCE}`
    );
    expect(deleteInit.method).toBe('DELETE');

    // 4. Auth service ping verification
    const [authUrl, authInit] = fetcher.mock.calls[3] as unknown as [string, RequestInit];
    expect(authUrl).toBe('https://project.supabase.co/auth/v1/settings');
    expect(authInit.method).toBe('GET');
  });

  test('still runs cleanup delete if select fails, then throws SupabasePingError', async () => {
    const fetcher = sequenceFetcher([
      { status: 201, body: `[{"id":"${KEEPALIVE_PROBE_ID}"}]` }, // upsert succeeds
      { status: 500, body: 'Select timeout' }, // select fails
      { status: 204 } // cleanup still runs
    ]);

    await expect(pingSupabase(fetcher as unknown as typeof fetch)).rejects.toThrowError(
      SupabasePingError
    );

    expect(fetcher).toHaveBeenCalledTimes(3);
    const [deleteUrl, deleteInit] = fetcher.mock.calls[2] as unknown as [string, RequestInit];
    expect(deleteInit.method).toBe('DELETE');
    expect(deleteUrl).toContain(`id=eq.${KEEPALIVE_PROBE_ID}`);
  });

  test('succeeds overall even if best-effort auth ping fails', async () => {
    const fetcher = sequenceFetcher([
      { status: 201, body: `[{"id":"${KEEPALIVE_PROBE_ID}"}]` },
      { status: 200, body: `[{"id":"${KEEPALIVE_PROBE_ID}"}]` },
      { status: 204 },
      { status: 503, body: 'Auth restarting' }
    ]);

    const result = await pingSupabase(fetcher as unknown as typeof fetch);

    expect(result.ok).toBe(true);
    expect(result.operations.auth).toBe(false);
    expect(result.operations.upsert).toBe(true);
    expect(result.operations.select).toBe(true);
    expect(result.operations.cleanup).toBe(true);
  });

  test('throws SupabasePingError immediately when upsert fails', async () => {
    const fetcher = sequenceFetcher([{ status: 500, body: 'Database error' }]);

    await expect(pingSupabase(fetcher as unknown as typeof fetch)).rejects.toThrowError(
      SupabasePingError
    );
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
