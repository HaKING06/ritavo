# Ritavo 1.4.0

A free, open-source Windows mouse auto clicker and macro recorder. One portable x64 executable built with C++20, Win32 and GDI+. No sign-in, network connection or installer required.

[Website](https://ritavo.haking.tr) · [Download for Windows](https://github.com/HaKING06/ritavo/releases/download/v1.4.0/Ritavo.exe) · [Checksums and releases](https://github.com/HaKING06/ritavo/releases) · [MIT](LICENSE)

## First run

1. Download Ritavo.exe and compare Get-FileHash Ritavo.exe with the release SHA-256. The binary has no Windows Authenticode signature. See the signed build provenance below.
2. Select Clicker, set Repeat to 1, point at a harmless test target and press F9. Esc stops an active run. Zero repeats means continuous.
3. Press F7 to start and finish a mouse recording. Play it with F9 in Macro. Minimize Ritavo if it covers the target. Keep the original monitor layout. Never replay untrusted files.
4. Click the F9 label to rebind the shortcut. While running, Ritavo reserves it globally. Close the app to release it.

Settings and the last mouse profile are stored under %LOCALAPPDATA%\Ritavo. Export .ritavo profiles to carry them between machines. No keyboard content is recorded. Elevated apps may block input.

## Languages and website

English is the fallback. Turkish is selected on first use when the Windows UI or browser language is Turkish. Manual choices persist and direct language URLs are never overridden.

- **Desktop app**: Add translations to `lang.h` including `languageIds` and `languages`.
- **Website (site v1.4.1, app binary v1.4.0)**: Static bilingual HTML, `/robots.txt`, and `/sitemap.xml` are generated from shared templates and locale dictionaries under `src/i18n/` (`meta.mjs`, `en.mjs`, `tr.mjs`, `index.mjs`). To add a new language, add a dictionary file in `src/i18n/`, register its routes in `src/i18n/meta.mjs` and `worker.js`, add its three app screenshots (`<code>-0..2.png`), and rebuild:

```sh
python scripts/optimize-assets.py   # optional: regenerate WebP screenshots & OG images
node scripts/build-site.mjs         # builds EN/TR pages, guides, 404.html, robots.txt, sitemap.xml
node scripts/verify-static.mjs      # validates HTML, canonicals, hreflang, JSON-LD, XML, and links
```

## Live counter, Cloudflare D1, migrations and testing

The website displays the owner-reported baseline (`692`) separately from new download requests counted via Cloudflare D1 (`binding: "DB"`, database `ritavo-stats`). The Worker enforces same-origin `Origin`/`Sec-Fetch-Site`/`Referer` checks, strict JSON schema and UUID v4 validation, bot filtering, and a 10-minute rotating hashed rate limit without storing raw IP addresses, fingerprints, or persistent visitor IDs. Short-lived event IDs (24 h TTL) and SQLite `AFTER INSERT` triggers provide atomic retry deduplication with zero lost updates.

### Setup & migrations

1. Ensure Cloudflare Wrangler is authenticated (`npx wrangler whoami`) and the D1 database in `wrangler.jsonc` (`ritavo-stats`) exists.
2. Apply idempotent migrations to production **before** pushing Worker code that depends on new tables:

```sh
npx wrangler d1 migrations apply ritavo-stats --remote
```

3. Apply migrations locally for development and testing:

```sh
npx wrangler d1 migrations apply ritavo-stats --local
npx wrangler dev --local --ip 127.0.0.1 --port 8788
```

### Local verification

- Run `node scripts/verify-static.mjs` to validate all generated HTML pages, JSON-LD blocks, `robots.txt`, and `sitemap.xml`.
- With `wrangler dev --local` running, verify read-only `GET /api/stats`, `POST /api/download` deduplication/concurrency/rate-limiting, `301` canonical redirects (`/index.html` → `/`, `/tr` → `/tr/`), real `404` responses, and responsive layouts at `390px` and `768px` in both English and Turkish across light and dark themes. Never send synthetic test clicks to the production counter.

## Publishing and rollback

Each push to `main` triggers **Cloudflare Workers Builds** automatically using `wrangler.jsonc` (Worker + static assets from `site/` + D1 binding `DB`). Do **not** run a second manual `wrangler deploy` after pushing to `main`, and do **not** push a `v*` tag for website-only patches (tags trigger `.github/workflows/release.yml`). The Worker issues a fresh per-response CSP nonce for HTML documents and JSON-LD blocks so Cloudflare JavaScript Detections work safely. Preview branches do not publish to production.

### Rollback

- **Code / content rollback**: Run `git revert <commit-sha>` on `main` and `git push origin main` (or promote the previous Worker version in Cloudflare Dashboard → Workers & Pages → `ritavo` → Deployments).
- **Database safety**: Because `migrations/0001_init_download_counter.sql` uses `CREATE TABLE IF NOT EXISTS` and `INSERT OR IGNORE`, redeploys and rollbacks never reset `request_count` or `tracking_started_at`. If the D1 binding is temporarily unavailable, `GET /api/stats` returns `503`, download links continue pointing directly to GitHub Releases, and the UI gracefully falls back to the last verified count or the fixed `692` baseline.

### Search Console & Bing Webmaster

If automated API access is not connected, submit `https://ritavo.haking.tr/sitemap.xml` manually in Google Search Console (Sitemaps) and Bing Webmaster Tools (Sitemaps), and use URL Inspection on `/` and `/tr/` to verify canonical and `hreflang` indexing.

## Code signing policy

Version tags trigger .github/workflows/release.yml on Windows runners. The workflow runs self-tests, rebuilds the release binary, checks its version, creates a GitHub build provenance attestation and verifies it before publishing. A maintainer must push a matching version tag. This does not embed an Authenticode signature or remove SmartScreen warnings. Never import an untrusted root certificate.

Verify the downloaded executable using GitHub CLI:

```sh
gh attestation verify Ritavo.exe --repo HaKING06/ritavo --signer-workflow HaKING06/ritavo/.github/workflows/release.yml
```

## Türkçe

Windows 10/11 x64 • C++20 • Win32 / GDI+ • Türkçe / English

## Başlangıç
Ritavo.exe tek başına çalışır. Sayıya tıklayıp yeni değeri yazın ve Enter'a basın. İlk denemede Tekrar alanını 1 yapın. 0 sürekli çalıştırır. Tekrar sayısı iki sekmede ortaktır. F9 seçili Tıklayıcı veya Makro sekmesini çalıştırır. Esc durdurur. Küçültme düğmesi bildirim alanına gönderir. Simgeye tıklayarak geri açın.

- Tıklayıcı aralığı 1–60000 ms. CPS bir hedeftir. Gerçek hız Windows ve hedef uygulamaya bağlıdır. İmleç uygulama üstündeyken takibi duraklatır.
- Nokta ekle düğmesine basın ve hedefte F8 kullanın. En çok 256 nokta sırayla işlenir. Tekrar sayısı nokta başına bir artar. Çöp kutusu son noktayı veya tümünü kaldırır.
- F7 ile fare kaydını başlatın ve bitirin. Klavye kaydedilmez. İlk hareket öncesi bekleme kırpılır. Kayıt en fazla 15 dakika veya 150.000 olay sürer. Oynatma hızı 0,25–4×. Ekran koordinatları sabittir. Pencereleri aynı konuma getirin. Ritavo hedefi örtüyorsa küçültün. Yönetici olarak çalışan hedefler girişi engelleyebilir.
- Ayarlar bölümünde gecikme 0–60 saniye, çalışma sınırı 0–86400 saniyedir. 0 sınırı kaldırır. F7 ve F8 ayrılmıştır. Bir tuş doluysa diğer uygulamadan serbest bırakın ve yeniden açın.
- Normal kapanışta tercihler ve son kayıt %LOCALAPPDATA%\Ritavo içine yazılır. Başka PC'ye aktarmak için Ayarlar üzerinden .ritavo profilini kaydedin. Profil fare koordinatları ve zamanlamaları içerir. Yalnızca güvendiğiniz profilleri oynatın. İnternet, servis veya başlangıç kaydı gerekmez.

## Build and release
Use Visual Studio 2022 Desktop development with C++ and Windows SDK. Run build.cmd for a static CRT x64 release. logo.ico is included. Regenerating it with logo.py optionally requires Python and Pillow.
Run build.cmd test in a disposable source copy. Run Ritavo.exe --self-test and --window-test separately and wait for exit 0. The former writes numbered PNGs and test profiles in the working directory. The latter registers shortcuts, installs then releases the mouse hook and simulates shortcut messages. Both simulate outgoing mouse input. Close other Ritavo instances first. Rebuild with build.cmd before distribution. Check app.rc and the Settings version, sign with your own certificate and verify on target systems before public release.
To add a language, append its native name to languages and languageIds in lang.h and append one translation per row in words, preserving order. Rebuild and inspect all tabs. Keep Windows headers before dependent headers.

## 1.2.0 migration
The first run copies preferences and the last profile from Vellune if available. Open legacy .vellune files via Settings. New files use .ritavo. Close Vellune before launching Ritavo to release keyboard shortcuts.
