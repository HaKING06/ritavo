# 1.4.1 (Website)

Website-only patch release (Windows desktop binary remains **v1.4.0**, SHA-256 unchanged).

- Pre-rendered bilingual English (`/`) and Turkish (`/tr/`) pages plus 6 dedicated bilingual guides (portable auto clicker, mouse macro recorder, and security/SHA-256 verification), all readable with JavaScript disabled.
- Added automated `/robots.txt`, `/sitemap.xml` with reciprocal `hreflang` (`en`/`tr`/`x-default`), self-referential canonicals, Open Graph previews (`og-en.png`, `og-tr.png`), lossless WebP screenshots, and CSP-nonce-compatible JSON-LD (`WebSite`, `SoftwareApplication`, `BreadcrumbList`, `TechArticle`).
- Updated Cloudflare Worker with permanent `301` canonical redirects, real `404` HTML responses, optimized asset caching, and an atomic, privacy-preserving Cloudflare D1 live download request counter (`/api/stats`, `/api/download`) showing the owner-reported `692` baseline separately from new download requests.

# 1.4.0

Bilingual project, security and privacy sections, local Manrope fonts and expanded navigation. Release checksum links now open in a separate tab.

# 1.3.1

Automated Cloudflare production builds on main. Scoped CSP support for Cloudflare scripts. Tagged Windows releases now include signed GitHub build provenance and SHA256SUMS.txt.

# 1.3.0

New ripple icon, MIT license, bilingual website and release packaging. Validate profile sizes, trailing data and off-screen targets before playback. Added compiler hardening and error handling.

# 1.2.0

Ritavo branding, interim R monogram, settings migration and backward-compatible profile import.

# 1.1.0

Taskbar minimization, click-to-bind global shortcuts with modifier support, explicit release on exit, neutral themes and an interim monochrome icon.

# 1.0.0

Initial Windows x64 release with multi-point clicking, mouse recording, playback speed controls, timing limits, portable profiles, tray support, Turkish and English, and light and dark appearances.
