import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, ROUTES } from "../src/i18n/meta.mjs";
import { LOCALES, LOCALE_LIST } from "../src/i18n/index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_DIR = path.join(ROOT, "site");
const ASSET_VER = SITE.siteVersion;

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function absUrl(routePath) {
  return `${SITE.origin}${routePath}`;
}

function writeOut(relPath, content) {
  const fullPath = path.join(SITE_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

function resolveExternal(key) {
  const map = {
    repo: SITE.repoUrl,
    releases: SITE.releasesUrl,
    releaseTag: SITE.releaseTagUrl,
    issues: SITE.issuesUrl,
    license: SITE.licenseUrl,
    changelog: SITE.changelogUrl,
    cloudflarePrivacy: SITE.cloudflarePrivacyUrl,
  };
  return map[key] || SITE.repoUrl;
}

// Adaptive real app screenshot: defaults to Light capture in pre-rendered HTML
// and swaps seamlessly between `${base}-light` and `${base}` when Dark theme is active.
function renderAppPicture(imgBase, alt, { eager = false, idPrefix = "", defaultDark = false } = {}) {
  const initialBase = defaultDark ? imgBase : `${imgBase}-light`;
  const picId = idPrefix ? ` id="${idPrefix}-picture"` : "";
  const srcId = idPrefix ? ` id="${idPrefix}-webp"` : "";
  const imgId = idPrefix ? ` id="${idPrefix}"` : "";
  const loadAttr = eager
    ? ' fetchpriority="high" decoding="async"'
    : ' loading="lazy" decoding="async"';
  return `<picture${picId} data-theme-picture data-shot-base="${esc(imgBase)}" data-asset-ver="${ASSET_VER}"><source${srcId} type="image/webp" srcset="/${esc(initialBase)}.webp?v=${ASSET_VER}" /><img${imgId} src="/${esc(initialBase)}.png?v=${ASSET_VER}" width="496" height="666"${loadAttr} alt="${esc(alt)}" /></picture>`;
}

// Inline Ritavo ripple emblem (exact geometry from site/icon.svg) enabling smooth ring micro-animations.
function renderBrandMark(size = 30, cls = "brand-svg") {
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
          <rect class="b-frame" x=".5" y=".5" width="99" height="99" rx="25.5" />
          <circle class="b-core" cx="50" cy="50" r="7.6" />
          <g class="b-ring b-r1" fill="none" stroke-linecap="round" stroke-width="3.9">
            <path d="M62.123 40.183A15.6 15.6 0 0 1 62.123 59.817" />
            <path d="M54.038 65.068A15.6 15.6 0 0 1 45.962 65.068" />
            <path d="M37.877 59.817A15.6 15.6 0 0 1 37.877 40.183" />
            <path d="M45.962 34.932A15.6 15.6 0 0 1 54.038 34.932" />
          </g>
          <g class="b-ring b-r2" fill="none" stroke-linecap="round" stroke-width="3.9">
            <path d="M69.273 34.393A24.8 24.8 0 0 1 69.273 65.607" />
            <path d="M59.690 72.829A24.8 24.8 0 0 1 40.310 72.829" />
            <path d="M30.727 65.607A24.8 24.8 0 0 1 30.727 34.393" />
            <path d="M40.310 27.171A24.8 24.8 0 0 1 59.690 27.171" />
          </g>
          <g class="b-ring b-r3" fill="none" stroke-linecap="round" stroke-width="3.9">
            <path d="M76.423 28.603A34 34 0 0 1 76.423 71.397" />
            <path d="M66.484 79.737A34 34 0 0 1 33.516 79.737" />
            <path d="M23.577 71.397A34 34 0 0 1 23.577 28.603" />
            <path d="M33.516 20.263A34 34 0 0 1 66.484 20.263" />
          </g>
        </svg>`;
}

function renderWinIcon() {
  return `<svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M0 0h8v8H0zm10 0h8v8h-8zM0 10h8v8H0zm10 0h8v8h-8z" /></svg>`;
}

function renderGitHubIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.8 11.8 0 0 0-3.7 23c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0C17.3 4.8 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.4c0 .3.2.7.8.6A11.8 11.8 0 0 0 12 .5Z" /></svg>`;
}

function renderCounterIcon() {
  return `<svg class="counter-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" /><path d="M16.2 7.8a6 6 0 0 1 0 8.4" /><path d="M7.8 16.2a6 6 0 0 1 0-8.4" /><path d="M19.4 4.6a10.5 10.5 0 0 1 0 14.8" /><path d="M4.6 19.4a10.5 10.5 0 0 1 0-14.8" /></svg>`;
}

function renderRippleMotif(cls = "ripple-rings") {
  return `<svg class="${cls}" viewBox="0 0 360 360" fill="none" aria-hidden="true">
              <g class="ring-g ring-1" stroke="currentColor" stroke-linecap="round" stroke-width="1.3">
                <path d="M236 135A72 72 0 0 1 236 225" />
                <path d="M198 250A72 72 0 0 1 162 250" />
                <path d="M124 225A72 72 0 0 1 124 135" />
                <path d="M162 110A72 72 0 0 1 198 110" />
              </g>
              <g class="ring-g ring-2" stroke="currentColor" stroke-linecap="round" stroke-width="1.15">
                <path d="M268 109A114 114 0 0 1 268 251" />
                <path d="M224 285A114 114 0 0 1 136 285" />
                <path d="M92 251A114 114 0 0 1 92 109" />
                <path d="M136 75A114 114 0 0 1 224 75" />
              </g>
              <g class="ring-g ring-3" stroke="currentColor" stroke-linecap="round" stroke-width="1.0">
                <path d="M300 83A156 156 0 0 1 300 277" />
                <path d="M255 317A156 156 0 0 1 105 317" />
                <path d="M60 277A156 156 0 0 1 60 83" />
                <path d="M105 43A156 156 0 0 1 255 43" />
              </g>
            </svg>`;
}

function renderHreflangTags(routeKey) {
  const routes = ROUTES[routeKey];
  const links = LOCALE_LIST.map(
    (loc) =>
      `    <link rel="alternate" hreflang="${esc(loc.code)}" href="${esc(absUrl(routes[loc.code]))}" />`
  );
  links.push(
    `    <link rel="alternate" hreflang="x-default" href="${esc(absUrl(routes[SITE.defaultLocale]))}" />`
  );
  return links.join("\n");
}

function renderFontPreloads(langCode) {
  const list = [
    `    <link rel="preload" href="/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />`,
    `    <link rel="preload" href="/jetbrains-mono-latin-500.woff2" as="font" type="font/woff2" crossorigin />`,
  ];
  if (langCode !== "en") {
    list.push(
      `    <link rel="preload" href="/manrope-latin-ext-wght-normal.woff2" as="font" type="font/woff2" crossorigin />`,
      `    <link rel="preload" href="/jetbrains-mono-latin-ext-500.woff2" as="font" type="font/woff2" crossorigin />`
    );
  }
  return list.join("\n");
}

function renderHeader(loc, routeKey) {
  const homeHref = ROUTES.home[loc.code];
  const isHome = routeKey === "home";
  const prefix = isHome ? "" : homeHref;
  const navLinks = [
    { href: `${prefix}#workflow`, section: "workflow", label: loc.nav.workflow },
    { href: `${prefix}#guides`, section: "guides", label: loc.nav.guides },
    { href: `${prefix}#security`, section: "security", label: loc.nav.security },
    { href: `${prefix}#faq`, section: "faq", label: loc.nav.faq },
  ];

  const desktopNav = navLinks
    .map(
      (n) => `<a href="${esc(n.href)}" data-nav-section="${esc(n.section)}">${esc(n.label)}</a>`
    )
    .join("");
  const mobileNavItems = navLinks
    .map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`)
    .join("");

  const langItems = LOCALE_LIST.map((other) => {
    const href = ROUTES[routeKey][other.code];
    const current = other.code === loc.code ? ' aria-current="page"' : "";
    return `<li><a href="${esc(href)}" hreflang="${esc(other.code)}" lang="${esc(other.code)}" data-lang-choice="${esc(other.code)}"${current}>${esc(other.name)}</a></li>`;
  }).join("");

  return `<a class="skip-link" href="#main">${esc(loc.skipToContent)}</a>
    <header class="site-header">
      <div class="wrap bar">
        <a href="${esc(homeHref)}" class="brand" aria-label="${esc(loc.homeLinkLabel)}">${renderBrandMark(30, "brand-svg")}<span>Ritavo</span></a>
        <nav class="primary-nav" aria-label="${esc(loc.primaryNavLabel)}" data-primary-nav>
          ${desktopNav}
          <span class="nav-indicator" data-nav-indicator aria-hidden="true"></span>
        </nav>
        <div class="tools">
          <a class="tool-link git" href="${esc(SITE.repoUrl)}" aria-label="GitHub" rel="noopener">${renderGitHubIcon()}<span>GitHub</span></a>
          <details class="menu-dd lang-menu" data-menu>
            <summary aria-label="${esc(loc.langMenuLabel)}"><span>${esc(loc.shortName)}</span><span class="chev" aria-hidden="true">▾</span></summary>
            <ul class="menu-panel" aria-label="${esc(loc.langMenuLabel)}">${langItems}</ul>
          </details>
          <button type="button" id="theme" class="tool-btn" aria-label="${esc(loc.themeLabel)}" title="${esc(loc.themeLabel)}"><span class="theme-glyph" aria-hidden="true">◐</span></button>
          <details class="menu-dd nav-menu" data-menu>
            <summary aria-label="${esc(loc.navMenuLabel)}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
            <ul class="menu-panel" aria-label="${esc(loc.navMenuLabel)}">${mobileNavItems}</ul>
          </details>
        </div>
      </div>
    </header>`;
}

function renderFooter(loc) {
  const homeHref = ROUTES.home[loc.code];
  const colsHtml = loc.footer.cols
    .map((col) => {
      const linksHtml = col.links
        .map((item) => {
          if (item.routeKey) {
            return `<a href="${esc(ROUTES[item.routeKey][loc.code])}">${esc(item.label)}</a>`;
          }
          if (item.external) {
            return `<a href="${esc(resolveExternal(item.external))}" target="_blank" rel="noopener noreferrer">${esc(item.label)}</a>`;
          }
          return `<a href="${esc(item.href)}">${esc(item.label)}</a>`;
        })
        .join("");
      return `<div class="footer-col"><h3>${esc(col.heading)}</h3>${linksHtml}</div>`;
    })
    .join("");

  return `<footer class="site-footer">
      <div class="wrap footer-grid">
        <div class="footer-identity">
          <a href="${esc(homeHref)}" class="brand">${renderBrandMark(30, "brand-svg")}<span>Ritavo</span></a>
          <p>${esc(loc.footer.tag)}</p>
          <small class="footer-meta">${esc(loc.footer.meta)}</small>
        </div>
        ${colsHtml}
      </div>
      <div class="wrap footer-fine">
        <span>${esc(loc.footer.copyright)}</span>
        <a href="#top">${esc(loc.footer.backToTop)}</a>
      </div>
    </footer>`;
}

// Minimalist v1.6.0 counter: crisp icon + single tabular number + unit only.
// No formula prose, no info button, no tooltip.
function renderCounter(loc) {
  const c = loc.counter;
  return `<div
            class="counter-inline"
            data-counter-root
            data-reference-base="${SITE.referenceBase}"
            data-unit="${esc(c.unit)}"
          >
            ${renderCounterIcon()}
            <span class="counter-readout" aria-live="polite" aria-atomic="true">
              <span class="counter-num-wrap"><span class="counter-num" data-counter-total>${SITE.referenceBase}</span></span>
              <span class="counter-unit">${esc(c.unit)}</span>
            </span>
          </div>`;
}

// Hero 3D mechanical 4-key deck (ESC, F7, F8, F9) — purely visual in-page interactive demo.
function renderHeroDeck(loc) {
  const h = loc.home;
  const k = h.deckKeys;
  const s = h.deckStates;

  return `<div class="deck-stage"
            data-hero-deck
            role="region"
            aria-label="${esc(h.deckLabel)}"
            data-state-idle="${esc(s.idle)}"
            data-state-f7="${esc(s.f7)}"
            data-state-f8="${esc(s.f8)}"
            data-state-f9="${esc(s.f9)}"
            data-state-esc="${esc(s.esc)}"
          >
            <div class="deck-backdrop" aria-hidden="true">
              <div class="deck-halo"></div>
              ${renderRippleMotif("deck-rings")}
              <svg class="deck-burst-svg" viewBox="0 0 360 360" fill="none" data-deck-burst>
                <circle class="burst-ring br-1" cx="180" cy="180" r="56" />
                <circle class="burst-ring br-2" cx="180" cy="180" r="98" />
                <circle class="burst-ring br-3" cx="180" cy="180" r="142" />
                <g class="burst-crosshair">
                  <line x1="180" y1="156" x2="180" y2="170" />
                  <line x1="180" y1="190" x2="180" y2="204" />
                  <line x1="156" y1="180" x2="170" y2="180" />
                  <line x1="190" y1="180" x2="204" y2="180" />
                  <circle cx="180" cy="180" r="16" />
                </g>
              </svg>
            </div>

            <div class="deck-perspective">
              <div class="deck-rig" data-deck-rig>
                <div class="deck-plate" aria-hidden="true"></div>
                <div class="deck-hub" aria-hidden="true">
                  ${renderBrandMark(34, "hub-svg")}
                </div>

                <div class="deck-cluster">
                  <button type="button" class="deck-key key-esc" data-deck-key="esc" aria-pressed="false">
                    <span class="key-body">
                      <span class="key-shadow" aria-hidden="true"></span>
                      <span class="key-skirt" aria-hidden="true"></span>
                      <span class="key-cap">
                        <span class="key-glint" aria-hidden="true"></span>
                        <span class="key-top">
                          <span class="key-code">${esc(k.esc.code)}</span>
                          <span class="key-glyph" aria-hidden="true">
                            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="3.5" width="9" height="9" rx="1.6" /></svg>
                          </span>
                        </span>
                        <span class="key-label">${esc(k.esc.label)}</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" class="deck-key key-f7" data-deck-key="f7" aria-pressed="false">
                    <span class="key-body">
                      <span class="key-shadow" aria-hidden="true"></span>
                      <span class="key-skirt" aria-hidden="true"></span>
                      <span class="key-cap">
                        <span class="key-glint" aria-hidden="true"></span>
                        <span class="key-top">
                          <span class="key-code">${esc(k.f7.code)}</span>
                          <span class="key-led" aria-hidden="true"></span>
                        </span>
                        <span class="key-label">${esc(k.f7.label)}</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" class="deck-key key-f8" data-deck-key="f8" aria-pressed="false">
                    <span class="key-body">
                      <span class="key-shadow" aria-hidden="true"></span>
                      <span class="key-skirt" aria-hidden="true"></span>
                      <span class="key-cap">
                        <span class="key-glint" aria-hidden="true"></span>
                        <span class="key-top">
                          <span class="key-code">${esc(k.f8.code)}</span>
                          <span class="key-glyph" aria-hidden="true">
                            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="4.2" /><path d="M8 1.5v2.2M8 12.3v2.2M1.5 8h2.2M12.3 8h2.2" /></svg>
                          </span>
                        </span>
                        <span class="key-label">${esc(k.f8.label)}</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" class="deck-key key-f9 is-featured" data-deck-key="f9" aria-pressed="false">
                    <span class="key-body">
                      <span class="key-shadow" aria-hidden="true"></span>
                      <span class="key-skirt" aria-hidden="true"></span>
                      <span class="key-cap">
                        <span class="key-glint" aria-hidden="true"></span>
                        <span class="key-top">
                          <span class="key-code">${esc(k.f9.code)}</span>
                          <span class="key-glyph" aria-hidden="true">
                            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4.6 3.2L13 8l-8.4 4.8V3.2z" /></svg>
                          </span>
                        </span>
                        <span class="key-label">${esc(k.f9.label)}</span>
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div class="deck-hud" data-deck-hud>
              <span class="hud-dot" aria-hidden="true"></span>
              <span class="hud-status" data-deck-status aria-live="polite">${esc(s.idle)}</span>
              <svg class="hud-wave" viewBox="0 0 72 18" fill="none" aria-hidden="true">
                <path class="hud-wave-base" d="M2 9h68" stroke="currentColor" stroke-width="1" opacity="0.2" />
                <path class="hud-wave-line" data-deck-wave d="M2 9 Q10 9 16 9 T32 9 T48 9 T64 9 L70 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
              <span class="hud-metric" data-deck-metric>100 ms</span>
            </div>
          </div>`;
}

function renderHead({ loc, routeKey, title, description, keywords, jsonLdList, noindex = false }) {
  const canonical = routeKey ? absUrl(ROUTES[routeKey][loc.code]) : null;
  const hreflangs = routeKey ? renderHreflangTags(routeKey) : "";
  const ogUrl = canonical || SITE.origin;
  const ogImageUrl = absUrl(loc.ogImage);
  const robotsMeta = noindex
    ? `    <meta name="robots" content="noindex, nofollow" />`
    : `    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`;
  const canonicalTag = canonical
    ? `    <link rel="canonical" href="${esc(canonical)}" />`
    : "";
  const keywordsMeta = keywords
    ? `    <meta name="keywords" content="${esc(keywords)}" />`
    : "";
  const ogAlternate = routeKey
    ? LOCALE_LIST.filter((o) => o.code !== loc.code)
        .map(
          (o) =>
            `    <meta property="og:locale:alternate" content="${esc(o.ogLocale)}" />`
        )
        .join("\n")
    : "";
  const ldBlocks = (jsonLdList || [])
    .map(
      (obj) =>
        `    <script type="application/ld+json">${safeJsonLd(obj)}</script>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="${esc(loc.code)}" data-route-key="${esc(routeKey || "notfound")}" data-home-tr="${esc(ROUTES.home.tr)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
${keywordsMeta}
    <meta name="ritavo-app-version" content="${esc(SITE.appVersion)}" />
    <meta name="ritavo-site-version" content="${esc(SITE.siteVersion)}" />
${robotsMeta}
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#f4f3ee" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#09090a" media="(prefers-color-scheme: dark)" />
    <link rel="icon" href="/icon.svg" type="image/svg+xml" />
${canonicalTag}
${hreflangs}
    <meta property="og:type" content="${routeKey === "home" ? "website" : "article"}" />
    <meta property="og:site_name" content="${esc(SITE.brand)}" />
    <meta property="og:locale" content="${esc(loc.ogLocale)}" />
${ogAlternate}
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(ogUrl)}" />
    <meta property="og:image" content="${esc(ogImageUrl)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(loc.ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(ogImageUrl)}" />
${renderFontPreloads(loc.code)}
    <link rel="stylesheet" href="/style.css?v=${ASSET_VER}" />
    <script defer src="/vendor/gsap.min.js?v=${ASSET_VER}"></script>
    <script defer src="/vendor/ScrollTrigger.min.js?v=${ASSET_VER}"></script>
    <script defer src="/app.js?v=${ASSET_VER}"></script>
${ldBlocks}
  </head>`;
}

function buildHomePage(loc) {
  const h = loc.home;
  const canonical = absUrl(ROUTES.home[loc.code]);
  const primaryShot = h.chapters[0].imgBase;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${canonical}#website`,
    url: canonical,
    name: SITE.brand,
    alternateName:
      loc.code === "tr"
        ? "Ritavo Otomatik Tıklayıcı ve Fare Makro Kaydedici"
        : "Ritavo Auto Clicker & Mouse Macro Recorder",
    inLanguage: loc.code,
    description: h.description,
    publisher: {
      "@type": "Person",
      name: SITE.author,
      url: SITE.authorUrl,
    },
  };
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonical}#software`,
    name: SITE.brand,
    alternateName:
      loc.code === "tr"
        ? ["Ritavo Otomatik Tıklayıcı", "Ritavo Fare Makro Kaydedici"]
        : ["Ritavo Auto Clicker", "Ritavo Mouse Macro Recorder"],
    description: h.description,
    keywords: h.keywords,
    url: canonical,
    inLanguage: ["en", "tr"],
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Desktop Mouse Automation",
    operatingSystem: "Windows 10, Windows 11",
    softwareRequirements: "Windows 10 or Windows 11 (64-bit x64)",
    processorRequirements: "x64",
    softwareVersion: SITE.appVersion,
    datePublished: SITE.releaseDate,
    dateModified: SITE.siteLastMod,
    fileSize: `${SITE.exeSizeKb}KB`,
    downloadUrl: SITE.downloadUrl,
    releaseNotes: SITE.releaseTagUrl,
    license: SITE.licenseUrl,
    isAccessibleForFree: true,
    image: absUrl(`/${primaryShot}.png`),
    screenshot: h.chapters.map((ch) => absUrl(`/${ch.imgBase}.png`)),
    featureList: h.softwareFeatures,
    author: {
      "@type": "Person",
      name: SITE.author,
      url: SITE.authorUrl,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: h.qa.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const ledgerHtml = h.ledger
    .map(
      (item) => `<div class="ledger-cell"><strong>${esc(item.value)}</strong><span>${esc(item.label)}</span></div>`
    )
    .join("");

  const chaptersHtml = h.chapters
    .map(
      (ch, i) => `<article class="story-step${i === 0 ? " is-active" : ""}" data-step="${i}" data-img-base="${esc(ch.imgBase)}" data-img-alt="${esc(ch.imgAlt)}">
              <div class="step-meta">
                <span class="step-num">${esc(ch.num)}</span>
                <span class="step-key">${esc(ch.keyHint)}</span>
              </div>
              <h3><button type="button" class="step-trigger" data-step-btn="${i}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(ch.title)}</button></h3>
              <p>${esc(ch.body)}</p>
            </article>`
    )
    .join("\n            ");

  const stepTabsHtml = h.chapters
    .map(
      (ch, i) => `<button type="button" class="stage-tab${i === 0 ? " is-active" : ""}" data-step-btn="${i}" aria-pressed="${i === 0 ? "true" : "false"}"><span class="stage-tab-num">${esc(ch.num)}</span><span>${esc(ch.tabLabel)}</span></button>`
    )
    .join("");

  const guideRowsHtml = h.guideRows
    .map(
      (row) => `<a class="guide-row" href="${esc(ROUTES[row.routeKey][loc.code])}">
            <span class="guide-num">${esc(row.num)}</span>
            <div class="guide-row-main">
              <span class="guide-row-tag">${esc(row.tag)}</span>
              <h3>${esc(row.title)}</h3>
              <p>${esc(row.summary)}</p>
            </div>
            <span class="guide-arrow" aria-hidden="true">→</span>
          </a>`
    )
    .join("\n          ");

  const faqHtml = h.qa
    .map(
      (item) => `<details class="faq-item" data-faq><summary><span>${esc(item.q)}</span><span class="faq-plus" aria-hidden="true"></span></summary><div class="faq-body"><p>${esc(item.a)}</p></div></details>`
    )
    .join("\n          ");

  const head = renderHead({
    loc,
    routeKey: "home",
    title: h.title,
    description: h.description,
    keywords: h.keywords,
    jsonLdList: [websiteSchema, softwareSchema, faqSchema],
  });

  return `${head}
  <body id="top">
    ${renderHeader(loc, "home")}
    <main id="main">
      <section class="hero-band">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <h1 class="hero-title"><span class="h1-line"><span class="h1-inner">${esc(h.h1Main)}</span></span><span class="h1-line"><em class="h1-inner">${esc(h.h1Sub)}</em></span></h1>
            <p class="hero-lead">${esc(h.lead)}</p>
            <div class="hero-actions">
              <a class="btn-primary download" data-download-source="hero" href="${esc(SITE.downloadUrl)}"><span class="btn-sheen" aria-hidden="true"></span>${renderWinIcon()}<span>${esc(loc.common.downloadWindows)}</span></a>
              <a class="btn-ghost" href="#workflow"><span>${esc(loc.common.howItWorks)}</span><span class="btn-arrow" aria-hidden="true">↓</span></a>
            </div>
            ${renderCounter(loc)}
            <p class="hero-meta">${esc(loc.common.metaLine)}</p>
          </div>

          ${renderHeroDeck(loc)}
        </div>
      </section>

      <section class="ledger-band" aria-label="${esc(loc.specsLabel)}" data-anim-ledger>
        <div class="wrap ledger-grid">
          ${ledgerHtml}
        </div>
      </section>

      <section id="workflow" class="workflow-band" data-nav-target="workflow">
        <span id="inside" class="anchor-alias" aria-hidden="true"></span>
        <div class="wrap">
          <div class="section-head">
            <span class="kicker">${esc(h.workflowLabel)}</span>
            <h2>${esc(h.workflowHeading)}</h2>
            <p>${esc(h.workflowLead)}</p>
          </div>

          <div class="workflow-layout">
            <div class="story-column">
              ${chaptersHtml}
            </div>

            <div class="sticky-stage" id="demo"
              data-sandbox
              data-state-ready="${esc(h.sandbox.stateReady)}"
              data-state-clicking="${esc(h.sandbox.stateClicking)}"
              data-state-recording="${esc(h.sandbox.stateRecording)}"
              data-state-replaying="${esc(h.sandbox.stateReplaying)}"
              data-state-stopped="${esc(h.sandbox.stateStopped)}"
            >
              <div class="stage-chrome">
                <div class="stage-tabs" role="group" aria-label="${esc(h.workflowLabel)}">
                  ${stepTabsHtml}
                </div>
              </div>

              <div class="stage-split">
                <div class="stage-screen" data-product-frame>
                  ${renderAppPicture(h.chapters[0].imgBase, h.chapters[0].imgAlt, { eager: false, idPrefix: "stage-shot" })}
                </div>

                <div class="sandbox-pane">
                  <div class="sandbox-canvas" data-sandbox-canvas>
                    <svg class="sandbox-svg" viewBox="0 0 320 210" fill="none" aria-label="${esc(h.sandbox.reticleLabel)}">
                      <defs>
                        <pattern id="sb-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                          <circle cx="1" cy="1" r="0.9" fill="currentColor" opacity="0.16" />
                        </pattern>
                      </defs>
                      <rect width="320" height="210" fill="url(#sb-grid)" />
                      <path class="sb-path-bg" d="M46 156 C92 146, 108 66, 162 72 C214 78, 224 148, 272 108" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.24" />
                      <path class="sb-path-active" data-sb-path d="M46 156 C92 146, 108 66, 162 72 C214 78, 224 148, 272 108" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                      <g class="sb-target" data-sb-pt="0" transform="translate(46,156)">
                        <circle class="sb-ring" r="14" stroke="currentColor" stroke-width="1.3" />
                        <circle class="sb-dot" r="4" fill="currentColor" />
                        <text x="12" y="-10" class="sb-lbl">P1</text>
                      </g>
                      <g class="sb-target" data-sb-pt="1" transform="translate(162,72)">
                        <circle class="sb-ring" r="14" stroke="currentColor" stroke-width="1.3" />
                        <circle class="sb-dot" r="4" fill="currentColor" />
                        <text x="12" y="-10" class="sb-lbl">P2</text>
                      </g>
                      <g class="sb-target" data-sb-pt="2" transform="translate(272,108)">
                        <circle class="sb-ring" r="14" stroke="currentColor" stroke-width="1.3" />
                        <circle class="sb-dot" r="4" fill="currentColor" />
                        <text x="-28" y="-10" class="sb-lbl">P3</text>
                      </g>
                      <g class="sb-marker" data-sb-marker transform="translate(46,156)">
                        <circle class="sb-pulse" r="16" stroke="currentColor" stroke-width="1.4" />
                        <circle r="6" stroke="currentColor" stroke-width="1.8" fill="var(--bg)" />
                        <circle r="2.2" fill="currentColor" />
                      </g>
                    </svg>

                    <div class="sb-timeline">
                      <div class="sb-track"><span class="sb-fill" data-sb-progress></span></div>
                      <div class="sb-readout">
                        <span class="sb-status" data-sb-status aria-live="polite">${esc(h.sandbox.stateReady)}</span>
                        <span class="sb-metric" data-sb-metric>0 · 0.0 s</span>
                      </div>
                    </div>
                  </div>

                  <div class="sandbox-controls">
                    <button type="button" class="sb-btn is-accent" data-sb-action="play"><kbd>F9</kbd><span>${esc(h.sandbox.playBtn)}</span></button>
                    <button type="button" class="sb-btn" data-sb-action="record"><kbd>F7</kbd><span>${esc(h.sandbox.recBtn)}</span></button>
                    <button type="button" class="sb-btn" data-sb-action="stop"><kbd>Esc</kbd><span>${esc(h.sandbox.stopBtn)}</span></button>
                    <button type="button" class="sb-btn" data-sb-action="reset"><span>${esc(h.sandbox.resetBtn)}</span></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="guides" class="guides-band" data-nav-target="guides">
        <div class="wrap">
          <div class="section-head">
            <span class="kicker">${esc(h.guidesLabel)}</span>
            <h2>${esc(h.guidesHeading)}</h2>
          </div>
          <div class="guide-ledger" data-anim-guides>
            ${guideRowsHtml}
          </div>
        </div>
      </section>

      <section id="security" class="vault-band" data-nav-target="security">
        <span id="about" class="anchor-alias" aria-hidden="true"></span>
        <div class="wrap">
          <div class="vault" data-anim-vault>
            <div class="vault-intro">
              <span class="kicker">${esc(h.aboutLabel)}</span>
              <h2>${esc(h.aboutHeading)}</h2>
              <p>${esc(h.aboutBody)}</p>
              <div class="link-row">
                <a href="${esc(SITE.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.source)}</a>
                <a href="${esc(SITE.changelogUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.changelog)}</a>
                <a href="${esc(SITE.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.license)}</a>
                <a href="${esc(SITE.issuesUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.issues)}</a>
              </div>
              <a class="vault-guide-link" href="${esc(ROUTES.security[loc.code])}">${esc(h.aboutLinks.guide)}</a>
            </div>

            <div class="vault-content">
              <div class="vault-block">
                <h3>${esc(h.signingHeading)}</h3>
                <p>${esc(h.signingBody)}</p>
                <div class="terminal-box">
                  <div class="terminal-head">
                    <span>${esc(loc.common.powershellLabel)}</span>
                    <button type="button" class="copy-btn" data-copy-target="cmd-sha" data-copy-label="${esc(loc.common.copyCommand)}" data-copied-label="${esc(loc.common.copied)}">${esc(loc.common.copyCommand)}</button>
                  </div>
                  <code id="cmd-sha">${esc(SITE.powershellHashCmd)}</code>
                  <div class="hash-line"><span>SHA-256 (v${esc(SITE.appVersion)})</span><code>${esc(SITE.sha256Hash)}</code></div>
                  <div class="verify-actions">
                    <a href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
                    <a href="${esc(SITE.sha256SumsUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.shaSumsLink)}</a>
                  </div>
                </div>
              </div>

              <div class="vault-block" id="privacy">
                <h3>${esc(h.privacyHeading)}</h3>
                <p>${esc(h.privacyBody)}</p>
                <a class="vault-link" href="${esc(SITE.cloudflarePrivacyUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.cfLink)}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" class="faq-band" data-nav-target="faq">
        <div class="wrap faq-grid">
          <div class="faq-head">
            <span class="kicker">${esc(h.faqLabel)}</span>
            <h2>${esc(h.faqHeading)}</h2>
          </div>
          <div class="faq-list">
            ${faqHtml}
          </div>
        </div>
      </section>

      <section id="download" class="cta-band">
        <div class="wrap">
          <div class="cta-monument" data-anim-cta>
            ${renderRippleMotif("cta-rings")}
            <div class="cta-logo">${renderBrandMark(58, "cta-svg")}</div>
            <h2>${esc(h.endHeading)}</h2>
            <p>${esc(h.endSub)}</p>
            <div class="cta-actions">
              <a class="btn-primary download" data-download-source="footer" href="${esc(SITE.downloadUrl)}"><span class="btn-sheen" aria-hidden="true"></span>${renderWinIcon()}<span>${esc(loc.common.downloadWindows)}</span></a>
              <a href="${esc(SITE.releaseTagUrl)}" class="checksum-link" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
            </div>
          </div>
        </div>
      </section>
    </main>
    ${renderFooter(loc)}
  </body>
</html>
`;
}

function buildGuidePage(loc, routeKey) {
  const guide = loc.guides[routeKey];
  const canonical = absUrl(ROUTES[routeKey][loc.code]);
  const homeCanonical = absUrl(ROUTES.home[loc.code]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE.brand, item: homeCanonical },
      { "@type": "ListItem", position: 2, name: guide.crumb, item: canonical },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.h1,
    description: guide.description,
    keywords: guide.keywords,
    inLanguage: loc.code,
    datePublished: SITE.siteLastMod,
    dateModified: SITE.siteLastMod,
    mainEntityOfPage: canonical,
    image: absUrl(`/${guide.heroImgBase}.png`),
    author: { "@type": "Person", name: SITE.author, url: SITE.authorUrl },
    about: {
      "@type": "SoftwareApplication",
      name: SITE.brand,
      softwareVersion: SITE.appVersion,
      operatingSystem: "Windows 10, Windows 11",
      url: homeCanonical,
    },
  };

  const sectionsHtml = guide.sections
    .map((sec, idx) => {
      const paras = sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n            ");
      const hashBox = sec.hashBox
        ? `<div class="terminal-box guide-terminal">
            <div class="terminal-head">
              <span>${esc(loc.common.powershellLabel)}</span>
              <button type="button" class="copy-btn" data-copy-target="cmd-guide-sha" data-copy-label="${esc(loc.common.copyCommand)}" data-copied-label="${esc(loc.common.copied)}">${esc(loc.common.copyCommand)}</button>
            </div>
            <code id="cmd-guide-sha">${esc(SITE.powershellHashCmd)}</code>
            <div class="hash-line"><span>SHA-256 (v${esc(SITE.appVersion)} · ${SITE.exeSizeKb} KB)</span><code>${esc(SITE.sha256Hash)}</code></div>
            <div class="verify-actions">
              <a href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
              <a href="${esc(SITE.sha256SumsUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.shaSumsLink)}</a>
            </div>
          </div>`
        : "";
      const attBox = sec.attestationBox
        ? `<div class="terminal-box guide-terminal">
            <div class="terminal-head">
              <span>${esc(loc.common.ghVerifyLabel)}</span>
              <button type="button" class="copy-btn" data-copy-target="cmd-guide-gh" data-copy-label="${esc(loc.common.copyCommand)}" data-copied-label="${esc(loc.common.copied)}">${esc(loc.common.copyCommand)}</button>
            </div>
            <code id="cmd-guide-gh">${esc(SITE.ghAttestationCmd)}</code>
            <div class="verify-actions">
              <a href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
            </div>
          </div>`
        : "";
      const bullets =
        sec.bullets && sec.bullets.length
          ? `<ul class="guide-list">${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
          : "";
      const figure = sec.imgBase
        ? `<figure class="guide-figure"><div class="app-chassis compact">${renderAppPicture(sec.imgBase, sec.imgAlt, { eager: false })}</div><figcaption>${esc(sec.imgAlt)}</figcaption></figure>`
        : "";
      return `<section class="guide-section" id="step-${idx + 1}">
            <h2>${esc(sec.heading)}</h2>
            ${paras}
            ${hashBox}
            ${attBox}
            ${bullets}
            ${figure}
          </section>`;
    })
    .join("\n          ");

  const relatedKeys = ["autoClicker", "mouseMacro", "security"].filter((k) => k !== routeKey);
  const relatedHtml = relatedKeys
    .map((k) => {
      const row = loc.home.guideRows.find((r) => r.routeKey === k);
      return `<a class="guide-row" href="${esc(ROUTES[k][loc.code])}">
            <span class="guide-num">${esc(row.num)}</span>
            <div class="guide-row-main">
              <span class="guide-row-tag">${esc(row.tag)}</span>
              <h3>${esc(row.title)}</h3>
              <p>${esc(row.summary)}</p>
            </div>
            <span class="guide-arrow" aria-hidden="true">→</span>
          </a>`;
    })
    .join("\n          ");

  const head = renderHead({
    loc,
    routeKey,
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    jsonLdList: [breadcrumbSchema, articleSchema],
  });

  return `${head}
  <body id="top">
    ${renderHeader(loc, routeKey)}
    <main id="main">
      <div class="wrap guide-shell">
        <nav class="breadcrumbs" aria-label="${esc(loc.breadcrumbLabel)}">
          <ol>
            <li><a href="${esc(ROUTES.home[loc.code])}">${esc(SITE.brand)}</a></li>
            <li aria-current="page">${esc(guide.crumb)}</li>
          </ol>
        </nav>

        <header class="guide-hero">
          <div class="guide-hero-copy">
            <span class="kicker">${esc(guide.eyebrow)}</span>
            <h1>${esc(guide.h1)}</h1>
            <p class="hero-lead">${esc(guide.lead)}</p>
            <div class="hero-actions guide-actions">
              <a class="btn-primary download" data-download-source="guide" href="${esc(SITE.downloadUrl)}"><span class="btn-sheen" aria-hidden="true"></span>${renderWinIcon()}<span>${esc(loc.common.downloadWindows)}</span></a>
              <a class="btn-ghost" href="${esc(ROUTES.home[loc.code])}">← ${esc(loc.common.backToHome)}</a>
            </div>
            <p class="hero-meta">${esc(loc.common.metaLine)}</p>
          </div>
          <div class="guide-stage">
            <div class="app-chassis compact">
              ${renderAppPicture(guide.heroImgBase, guide.heroImgAlt, { eager: true })}
            </div>
          </div>
        </header>

        <article class="guide-body">
          ${sectionsHtml}
        </article>

        <section class="guide-related">
          <h2>${esc(loc.common.relatedGuides)}</h2>
          <div class="guide-ledger">
            ${relatedHtml}
          </div>
        </section>

        <section class="cta-band compact-cta" id="download">
          <div class="cta-monument" data-anim-cta>
            ${renderRippleMotif("cta-rings")}
            <div class="cta-logo">${renderBrandMark(54, "cta-svg")}</div>
            <h2>${esc(loc.home.endHeading)}</h2>
            <p>${esc(loc.home.endSub)}</p>
            <div class="cta-actions">
              <a class="btn-primary download" data-download-source="footer" href="${esc(SITE.downloadUrl)}"><span class="btn-sheen" aria-hidden="true"></span>${renderWinIcon()}<span>${esc(loc.common.downloadWindows)}</span></a>
              <a href="${esc(SITE.releaseTagUrl)}" class="checksum-link" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
            </div>
          </div>
        </section>
      </div>
    </main>
    ${renderFooter(loc)}
  </body>
</html>
`;
}

function buildNotFoundPage() {
  const loc = LOCALES.en;
  const head = renderHead({
    loc,
    routeKey: null,
    title: "404 — Page Not Found | Ritavo",
    description: "The requested Ritavo page could not be found.",
    keywords: "",
    jsonLdList: [],
    noindex: true,
  });

  return `${head}
  <body id="top">
    <header class="site-header">
      <div class="wrap bar">
        <a href="/" class="brand">${renderBrandMark(30, "brand-svg")}<span>Ritavo</span></a>
        <div class="tools">
          <a class="tool-link" href="/">English</a>
          <a class="tool-link" href="/tr/" lang="tr">Türkçe</a>
          <button type="button" id="theme" class="tool-btn" aria-label="Switch color theme" title="Switch color theme"><span class="theme-glyph" aria-hidden="true">◐</span></button>
        </div>
      </div>
    </header>
    <main id="main" class="wrap not-found">
      <span class="kicker">404 · NOT FOUND</span>
      <h1>Page not found.</h1>
      <p>The address you entered does not exist on ritavo.haking.tr. Aradığınız sayfa bulunamadı.</p>
      <div class="hero-actions guide-actions">
        <a class="btn-primary" href="/"><span class="btn-sheen" aria-hidden="true"></span><span>Ritavo (English)</span></a>
        <a class="btn-ghost" href="/tr/" lang="tr">Ritavo (Türkçe) →</a>
      </div>
    </main>
  </body>
</html>
`;
}

function buildRobotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${SITE.origin}/sitemap.xml`,
    "",
  ].join("\n");
}

function buildSitemapXml() {
  const routeKeys = Object.keys(ROUTES);
  const urlEntries = [];

  for (const key of routeKeys) {
    const alternates = LOCALE_LIST.map(
      (loc) =>
        `    <xhtml:link rel="alternate" hreflang="${loc.code}" href="${absUrl(ROUTES[key][loc.code])}" />`
    );
    alternates.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(ROUTES[key][SITE.defaultLocale])}" />`
    );

    for (const loc of LOCALE_LIST) {
      const imgList =
        key === "home"
          ? [
              { loc: absUrl(loc.ogImage), title: loc.ogImageAlt },
              ...loc.home.chapters.map((ch) => ({
                loc: absUrl(`/${ch.imgBase}.png`),
                title: ch.imgAlt,
              })),
            ]
          : [
              {
                loc: absUrl(`/${loc.guides[key].heroImgBase}.png`),
                title: loc.guides[key].heroImgAlt,
              },
            ];

      const imageTags = imgList.map(
        (im) =>
          `    <image:image><image:loc>${esc(im.loc)}</image:loc><image:title>${esc(im.title)}</image:title></image:image>`
      );

      urlEntries.push(
        [
          "  <url>",
          `    <loc>${absUrl(ROUTES[key][loc.code])}</loc>`,
          `    <lastmod>${SITE.siteLastMod}</lastmod>`,
          ...alternates,
          ...imageTags,
          "  </url>",
        ].join("\n")
      );
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urlEntries,
    "</urlset>",
    "",
  ].join("\n");
}

function routeToFile(routePath) {
  const clean = routePath.replace(/^\/+/, "");
  return clean ? path.join(clean, "index.html") : "index.html";
}

function main() {
  const generated = [];

  for (const loc of LOCALE_LIST) {
    const homeFile = routeToFile(ROUTES.home[loc.code]);
    writeOut(homeFile, buildHomePage(loc));
    generated.push(homeFile);

    for (const guideKey of ["autoClicker", "mouseMacro", "security"]) {
      const guideFile = routeToFile(ROUTES[guideKey][loc.code]);
      writeOut(guideFile, buildGuidePage(loc, guideKey));
      generated.push(guideFile);
    }
  }

  writeOut("404.html", buildNotFoundPage());
  generated.push("404.html");

  writeOut("robots.txt", buildRobotsTxt());
  generated.push("robots.txt");

  writeOut("sitemap.xml", buildSitemapXml());
  generated.push("sitemap.xml");

  console.log(`Built ${generated.length} files for Ritavo site v${SITE.siteVersion} (app v${SITE.appVersion}):`);
  for (const file of generated) console.log(`  - site/${file.replace(/\\/g, "/")}`);
}

main();
