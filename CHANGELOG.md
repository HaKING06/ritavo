# 1.6.0 (Website)

Comprehensive UI/UX, 3D tactile hero, motion design, and copy-simplification update (Windows desktop binary remains **v1.4.0**, SHA-256 unchanged; Cloudflare D1 counter data untouched).

- Replaced the hero screenshot with an interactive 3D mechanical 4-key shortcut deck (`ESC`, `F7`, `F8`, `F9`) featuring gentle levitation, pointer-reactive perspective and specular highlights, mechanical press physics, concentric Ritavo ripple reactions, an autonomous visual demo, live hardware readout strip, and a thumb-friendly mobile 2×2 touch pad. Real Light/Dark app screenshots now anchor the scroll-scrubbed Features showcase below.
- Added a locally hosted motion stack (**GSAP + ScrollTrigger** in `site/vendor/`, **View Transitions API** radial theme switch, **CSS 3D Transforms**, **Web Animations API** smooth FAQ accordions, sliding active nav indicator, animated inline SVG Ritavo rings, metallic CTA sheen, and rolling counter digits) governed by viewport, tab-visibility, low-power device, and `prefers-reduced-motion` guards.
- Simplified the homepage counter UI to a clean single metric (`703 etkileşim` / `703 interactions` + SVG icon), removing explanatory formula copy, info button, and tooltip from the user interface while keeping the live D1 backend and maintainer documentation intact.
- Streamlined Turkish and English homepage copy for natural scannability and added locally hosted **JetBrains Mono** (SIL OFL 1.1, with full Turkish `latin-ext` glyph support) alongside local **Manrope** Variable.

# 1.5.0 (Website)

Website redesign and counter upgrade (Windows desktop binary remains **v1.4.0**, SHA-256 unchanged).

- Redesigned the full site around Ritavo’s concentric ripple geometry and native Light/Dark product photography (adaptive real Dark & Light Ritavo 1.4.0 app screenshots in both English and Turkish).
- Added a scroll-linked 3-chapter workflow and contained interactive sandbox demo (interval cadence, `F7` mouse path trace, `F9` replay, `Esc` stop & reset) with viewport pause, `prefers-reduced-motion`, and JS-off fallbacks.
- Replaced the two-part `692` counter with a single combined interaction total starting at `703` (`692 reported users + 11 past GitHub downloads + new download requests`), backed by backward-compatible idempotent D1 migration `0002_counter_v2_baseline_703.sql`, throttled D1 cleanup, versioned `sessionStorage` cache, monotonic updates, and production `RATE_LIMIT_SALT` secret support.
- Resolved touch-target gaps (all interactive controls and links ≥44×44 px), strengthened semantic SEO metadata, added `FAQPage` JSON-LD and `<image:image>` sitemap entries, and refreshed the public GitHub `README.md` showcase (moving ops docs to `docs/DEPLOYMENT.md`).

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
