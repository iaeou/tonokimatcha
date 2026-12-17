import { describe, expect, test, vi, beforeEach } from 'vitest';
import { GET } from './+server';
import type { RequestEvent } from './$types';
import * as keepaliveModule from '$lib/server/supabase-keepalive';

let mockCronSecret = '';

vi.mock('$env/dynamic/private', () => ({
  get env() {
    return {
      CRON_SECRET: mockCronSecret
    };
  }
}));

const sampleResult: keepaliveModule.PingResult = {
  ok: true,
  table: 'requests',
  operations: {
    upsert: true,
    select: true,
    cleanup: true,
    auth: true
  },
  rowsRead: 1,
  durationMs: 42
};

describe('GET /api/cron/keepalive/[[slot]]', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    mockCronSecret = '';
  });

  test('returns 200 with no-store headers on default route without CRON_SECRET', async () => {
    vi.spyOn(keepaliveModule, 'pingSupabase').mockResolvedValue(sampleResult);

    const mockRequest = new Request('https://matchatonoki.com/api/cron/keepalive');
    const event = {
      request: mockRequest,
      params: {},
      fetch: vi.fn()
    } as unknown as RequestEvent;

    const response = await GET(event);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store, no-cache, must-revalidate');
    expect(body.ok).toBe(true);
    expect(body.slot).toBe('default');
    expect(body.table).toBe('requests');
    expect(body.rowsRead).toBe(1);
    expect(body.operations.upsert).toBe(true);
    expect(body.message).toBe('Supabase keepalive ping successful');
  });

  test('echoes named schedule slot (e.g. morning, github)', async () => {
    vi.spyOn(keepaliveModule, 'pingSupabase').mockResolvedValue(sampleResult);

    const mockRequest = new Request('https://matchatonoki.com/api/cron/keepalive/morning');
    const event = {
      request: mockRequest,
      params: { slot: 'morning' },
      fetch: vi.fn()
    } as unknown as RequestEvent;

    const response = await GET(event);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.slot).toBe('morning');
  });

  test('blocks unauthorized requests when CRON_SECRET is set and header is absent/incorrect', async () => {
    mockCronSecret = 'super-secret-token';

    const mockRequest = new Request('https://matchatonoki.com/api/cron/keepalive/dawn', {
      headers: {
        authorization: 'Bearer wrong-token'
      }
    });
    const event = {
      request: mockRequest,
      params: { slot: 'dawn' },
      fetch: vi.fn()
    } as unknown as RequestEvent;

    const response = await GET(event);
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.error).toBe('Unauthorized');
  });

  test('allows authorized requests when CRON_SECRET matches', async () => {
    mockCronSecret = 'super-secret-token';
    vi.spyOn(keepaliveModule, 'pingSupabase').mockResolvedValue({
      ...sampleResult,
      durationMs: 15
    });

    const mockRequest = new Request('https://matchatonoki.com/api/cron/keepalive/night', {
      headers: {
        authorization: 'Bearer super-secret-token'
      }
    });
    const event = {
      request: mockRequest,
      params: { slot: 'night' },
      fetch: vi.fn()
    } as unknown as RequestEvent;

    const response = await GET(event);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.slot).toBe('night');
  });

  test('returns error status when keepalive ping fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(keepaliveModule, 'pingSupabase').mockRejectedValue(
      new keepaliveModule.SupabasePingError('Database offline', 502)
    );

    const mockRequest = new Request('https://matchatonoki.com/api/cron/keepalive');
    const event = {
      request: mockRequest,
      params: {},
      fetch: vi.fn()
    } as unknown as RequestEvent;

    const response = await GET(event);
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.ok).toBe(false);
    expect(body.error).toBe('Database offline');
  });
});
