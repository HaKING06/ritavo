# Ritavo Website & Cloudflare Operations Guide

This guide covers building the static bilingual website, managing the Cloudflare D1 combined interaction counter, running migrations and local verification, and rolling back safely.

## Architecture Overview

- **Static site generator**: `scripts/build-site.mjs` compiles shared templates and locale dictionaries (`src/i18n/meta.mjs`, `src/i18n/en.mjs`, `src/i18n/tr.mjs`, `src/i18n/index.mjs`) into `site/` (8 canonical HTML pages, `404.html`, `robots.txt`, and `sitemap.xml` with reciprocal `hreflang` and `<image:image>` entries).
- **Assets**: `scripts/optimize-assets.py` generates lossless WebP screenshots for both native Dark and Light app captures (`en-0..2`, `tr-0..2`, `en-0..2-light`, `tr-0..2-light`) and `1200×630` Open Graph banners (`og-en.png`, `og-tr.png`). Local fonts (`Manrope` Variable and `JetBrains Mono`, SIL OFL 1.1) and vendored motion libraries (`site/vendor/gsap.min.js`, `site/vendor/ScrollTrigger.min.js`) are self-hosted under `site/` with immutable cache headers (`site/_headers`) so strict same-origin CSP remains intact.
- **Cloudflare Worker (`worker.js` & `wrangler.jsonc`)**:
  - Issues fresh per-response CSP nonces for HTML documents and JSON-LD `<script type="application/ld+json">` tags (preserving Cloudflare JavaScript Detections).
  - Enforces permanent `301` canonical redirects (`/index.html` → `/`, `/tr` → `/tr/`, missing trailing slashes, repeated slashes) and serves real `404` HTML pages with `X-Robots-Tag: noindex, nofollow`.
  - Serves static files directly from Cloudflare Assets (`run_worker_first` exclusions) with long-lived `Cache-Control` rules in `site/_headers`.
  - Powers read-only `GET /api/stats` and same-origin `POST /api/download` backed by Cloudflare D1 (`ritavo-stats`, binding `DB`).

## Combined Interaction Counter (`v2`)

- **Formula**: `total = 703 + max(0, download_counters.request_count - counter_cutovers.request_offset)`
  - `703` = `692` owner-reported users + `11` fixed snapshot of past GitHub downloads.
  - `counter_cutovers` records `request_offset` once atomically on migration (`INSERT OR IGNORE`) without deleting or mutating `download_counters`.
- **Privacy & efficiency**:
  - Never stores raw IP addresses, browser fingerprints, or persistent visitor IDs.
  - Deduplicates retries atomically via `download_events(event_id PRIMARY KEY)` + SQLite `AFTER INSERT` trigger.
  - Rate-limits (`5` requests / `10` min) using rotating salted SHA-256 buckets (`RATE_LIMIT_SALT` Worker secret in production; static default restricted to `localhost`/`127.0.0.1`).
  - Throttles expired-row cleanup to at most once per 30 minutes per Worker isolate.

## Build & Local Verification

```sh
python scripts/optimize-assets.py   # refresh WebP screenshots and OG previews
node scripts/build-site.mjs         # regenerate all HTML, robots.txt, and sitemap.xml
node scripts/verify-static.mjs      # validate HTML, canonicals, hreflang, JSON-LD, XML, and links
```

Apply local D1 migrations and run the Worker locally:

```sh
npx wrangler d1 migrations apply ritavo-stats --local
npx wrangler dev --local --ip 127.0.0.1 --port 8788
```

## Production Secrets & Migrations

Always provision production secrets and apply D1 migrations **before** pushing Worker code that relies on them:

```sh
# 1. Verify secret status (never prints values)
npx wrangler secret list

# 2. Set RATE_LIMIT_SALT if absent (generate locally, pipe directly without echoing)
# node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))" | npx wrangler secret put RATE_LIMIT_SALT

# 3. Apply idempotent migrations to production D1
npx wrangler d1 migrations apply ritavo-stats --remote
```

## Publishing & Rollback

- **Publishing**: Pushing to `main` triggers **Cloudflare Workers Builds** automatically. Do **not** run a second manual `wrangler deploy`, and do **not** create `v*` git tags for website-only patches (`v*` tags trigger `.github/workflows/release.yml` to build the Windows executable).
- **Code rollback**:
  ```sh
  git revert <commit-sha>
  git push origin main
  ```
  Or select the previous version in **Cloudflare Dashboard → Workers & Pages → `ritavo` → Deployments → Rollback**.
- **Database safety**: Both `0001_init_download_counter.sql` and `0002_counter_v2_baseline_703.sql` are additive and idempotent (`CREATE TABLE IF NOT EXISTS`, `INSERT OR IGNORE`). Rolling back `worker.js` to v1 (`3899d47`) continues to work cleanly because `download_counters` is never altered or dropped.

## Adding a New Language

1. Add a locale dictionary file under `src/i18n/<code>.mjs` and export it in `src/i18n/index.mjs`.
2. Add its localized routes to `src/i18n/meta.mjs` (`ROUTES`) and `worker.js` (`CANONICAL_HTML_ROUTES`).
3. Add dark & light screenshots (`<code>-0..2.png`, `<code>-0..2-light.png`) and run `scripts/optimize-assets.py`, `scripts/build-site.mjs`, and `scripts/verify-static.mjs`.
