# 2026-12-17 — Definitive Multi-Layer Supabase Keepalive Overhaul

## Inbox Audit & Diagnosis

Reviewing Gmail messages from `ant.wilson@supabase.com` for project **Matcha Tonoki**
(`yytzsqvphsdjlwlgkapl`, org `The Most Important` / `yvmzrafvooixbjqiiylf`) showed:

- Warning emails continued arriving after the 2026-10-07 single Vercel Cron deploy:
  - `2026-10-23 00:09 UTC`
  - `2026-10-30 00:38 UTC`
  - `2026-11-18 00:10 UTC`
  - `2026-11-25 00:38 UTC`
  - `2026-12-09 02:43 UTC`
  - `2026-12-16 03:10 UTC`
- At the same time, **no "project has been paused" email was ever sent** for Matcha Tonoki
  across 10+ weeks (unlike sibling project `TMI`, which paused after two warnings in late
  September), and probing `GET https://matchatonoki.com/api/cron/keepalive` live returned
  `HTTP 200` (`durationMs: 1284` cold, `640` warm).

### Why the 2026-10-07 Setup Still Triggered Warning Alerts

1. **Insufficient query volume & read-only workload (`1` minimal `SELECT` per 24h, `0` writes)**:
   Direct inspection of Supabase's unified `edge_logs` confirmed the old `0 5 * * *` Vercel Cron
   **was** firing once daily (e.g. `2026-12-17T05:37:25 UTC` → `GET /rest/v1/requests?select=id&limit=1`),
   producing only 7 single-row `SELECT`s per week and `0` Postgres WAL/tuple mutations. Supabase
   explicitly documents that *"typically a few user requests to the database each day over the
   previous week is enough... low query volumes might still fall below the threshold required to
   exclude it from automatic pausing."*
2. **Single-scheduler, once-daily Hobby cron margin**:
   Relying on a single `0 5 * * *` Vercel Hobby cron gave only 1 best-effort invocation per
   24 hours (subject to Vercel Hobby's 1-hour cron jitter window) with zero margin if an
   invocation missed.

## Definitive Multi-Layer Solution

### 1. Self-Cleaning Read/Write Postgres + Auth Heartbeat (`src/lib/server/supabase-keepalive.ts`)

Every `pingSupabase()` call now executes **4 real operations**:

1. **`UPSERT` write** (`POST /rest/v1/requests?on_conflict=id` with
   `Prefer: resolution=merge-duplicates,return=representation`):
   Writes deterministic transient probe row `id = '00000000-0000-4000-8000-000000000001'`
   with `source = 'supabase-keepalive'` and `status = 'archived'` (never `'new'`). Forces real
   Postgres WAL, heap, and index writes while acting as a live canary for the `/request` form's
   write path.
2. **Tuple `SELECT` read** (`GET /rest/v1/requests?select=id,source,created_at&limit=5`
   with `Prefer: count=exact`):
   Because the transient probe row exists at this point, PostgreSQL is guaranteed to fetch and
   return `>= 1` real tuple (`rowsRead >= 1`).
3. **Guaranteed `DELETE` cleanup** (in `finally`, scoped by **both**
   `id=eq.00000000-0000-4000-8000-000000000001` and `source=eq.supabase-keepalive`):
   Executes a second SQL write while leaving `public.requests` completely clean at rest (zero
   synthetic rows left in the Supabase Table Editor) and mathematically unable to touch real
   customer inquiries.
4. **GoTrue Auth ping** (`GET /auth/v1/settings`, best-effort):
   Registers multi-service API activity through Kong/GoTrue alongside PostgREST.

### 2. 4x Daily Staggered Vercel Cron (`vercel.json` + `/api/cron/keepalive/[[slot]]`)

- Route moved to optional parameter `src/routes/api/cron/keepalive/[[slot]]/+server.ts` with
  `Cache-Control: no-store, no-cache, must-revalidate` so both `/api/cron/keepalive` and
  `/api/cron/keepalive/<slot>` match `@sveltejs/adapter-vercel` route validation with zero warnings.
- `vercel.json` schedules 4 distinct daily cron jobs (each running once/day, compliant with
  Vercel Hobby limits):
  - `/api/cron/keepalive/dawn` — `0 2 * * *`
  - `/api/cron/keepalive/morning` — `0 8 * * *`
  - `/api/cron/keepalive/afternoon` — `0 14 * * *`
  - `/api/cron/keepalive/night` — `0 20 * * *`

### 3. Optional Secondary External Scheduler Template (`scripts/github-workflow-supabase-keepalive.yml`)

- Local Git HTTPS OAuth credentials do not carry GitHub's `workflow` scope (`refusing to allow
  an OAuth App to create or update workflow without workflow scope`), so the ready-to-use
  6-hourly GitHub Actions workflow is stored at `scripts/github-workflow-supabase-keepalive.yml`.
- With the 4 staggered daily Vercel Cron jobs alone, Supabase now receives **4 heartbeat cycles/day
  (28 cycles = 112 real PostgREST write/read/delete + Auth requests every week)** instead of
  7 zero-tuple empty reads/week.
- For dual-provider redundancy, copy `scripts/github-workflow-supabase-keepalive.yml` to
  `.github/workflows/supabase-keepalive.yml` via the GitHub web editor (or after refreshing the
  local token with `workflow` scope), or point an external monitor (e.g. `cron-job.org` or
  Cloudflare Worker Cron) at `https://matchatonoki.com/api/cron/keepalive/external`.

## Verification

- **Build & Test Suite**:
  - `NODE_ENV=development npm test`: 20/20 test files passed (164 passed, 1 skipped).
  - `NODE_ENV=development npm run check`: 0 errors.
  - `VERCEL=1 NODE_ENV=development npm run build`: clean `@sveltejs/adapter-vercel` output with
    zero cron route warnings.
- **Live Supabase Telemetry (`supabase_mcp` on org `The Most Important` / `yvmzrafvooixbjqiiylf`)**:
  - Project `yytzsqvphsdjlwlgkapl` (`Matcha Tonoki`, `eu-west-1`, Postgres `17.11.0.018`)
    confirmed `ACTIVE_HEALTHY`.
  - `public.requests` table & `pg_stat_user_tables` verified: `leftover_probes = 0`,
    `total_rows = 3` (all real rows untouched), `n_tup_ins = 6`, `n_tup_del = 5`,
    `seq_tup_read = 99`.
  - Supabase `edge_logs` confirmed automatic production execution of the new staggered Vercel
    Crons on the day of deployment (within Vercel Hobby's standard 1-hour jitter window):
    - `05:37:25 UTC` (old `0 5 * * *` cron before deploy): single `GET ?select=id&limit=1` (`200`).
    - `14:47:42 UTC` (**new `afternoon` `0 14 * * *` Vercel Cron**): `POST ?on_conflict=id` (`201`) →
      `GET ?select=id,source,created_at&limit=5` (`200`) → `DELETE` transient probe (`204`) →
      `GET /auth/v1/settings` (`200`).
    - `20:52:09 UTC` (**new `night` `0 20 * * *` Vercel Cron**): `POST ?on_conflict=id` (`201`) →
      `GET ?select=id,source,created_at&limit=5` (`200`) → `DELETE` transient probe (`204`) →
      `GET /auth/v1/settings` (`200`).
  - Note for future agent sessions: Supabase MCP OAuth binds to one organization at login; make
    sure **`The Most Important`** (`yvmzrafvooixbjqiiylf`)—not the empty `jasubal's projects`
    org—is selected on Supabase's OAuth consent screen.
