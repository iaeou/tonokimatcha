import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';
import { pingSupabase, SupabasePingError } from '$lib/server/supabase-keepalive';

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate'
};

/**
 * Invoked multiple times per day by Vercel Cron (staggered daily slots in vercel.json)
 * and by GitHub Actions (`.github/workflows/supabase-keepalive.yml`) to keep the
 * Supabase Free Tier project active well above the 7-day low-activity threshold.
 *
 * Accepts both `/api/cron/keepalive` and `/api/cron/keepalive/<slot>`.
 */
export const GET: RequestHandler = async ({ request, params, fetch }) => {
  if (env.CRON_SECRET) {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${env.CRON_SECRET}`) {
      return json({ error: 'Unauthorized' }, { status: 401, headers: NO_CACHE_HEADERS });
    }
  }

  const slot = params.slot || 'default';

  try {
    const result = await pingSupabase(fetch);
    return json(
      {
        message: 'Supabase keepalive ping successful',
        slot,
        ...result,
        timestamp: new Date().toISOString()
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const status = error instanceof SupabasePingError ? error.status : 500;
    console.error(`[cron/keepalive:${slot}] Ping failed:`, message);

    return json(
      {
        ok: false,
        slot,
        error: message,
        timestamp: new Date().toISOString()
      },
      { status, headers: NO_CACHE_HEADERS }
    );
  }
};
