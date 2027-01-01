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

function renderPicture(imgBase, alt, { eager = false, idPrefix = "" } = {}) {
  const picId = idPrefix ? ` id="${idPrefix}-picture"` : "";
  const srcId = idPrefix ? ` id="${idPrefix}-webp"` : "";
  const imgId = idPrefix ? ` id="${idPrefix}"` : "";
  const loadingAttr = eager
    ? ' fetchpriority="high" decoding="async"'
    : ' loading="lazy" decoding="async"';
  return `<picture${picId}><source${srcId} type="image/webp" srcset="/${esc(imgBase)}.webp?v=${ASSET_VER}" /><img${imgId} src="/${esc(imgBase)}.png?v=${ASSET_VER}" width="496" height="666"${loadingAttr} alt="${esc(alt)}" /></picture>`;
}

function renderWinIcon() {
  return `<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M0 0h8v8H0zm10 0h8v8h-8zM0 10h8v8H0zm10 0h8v8h-8z" /></svg>`;
}

function renderGitHubIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.8 11.8 0 0 0-3.7 23c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0C17.3 4.8 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.4c0 .3.2.7.8.6A11.8 11.8 0 0 0 12 .5Z" /></svg>`;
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
  ];
  if (langCode !== "en") {
    list.push(
      `    <link rel="preload" href="/manrope-latin-ext-wght-normal.woff2" as="font" type="font/woff2" crossorigin />`
    );
  }
  return list.join("\n");
}

function renderHeader(loc, routeKey) {
  const homeHref = ROUTES.home[loc.code];
  const isHome = routeKey === "home";
  const prefix = isHome ? "" : homeHref;
  const navLinks = [
    { href: `${prefix}#inside`, label: loc.nav.features },
    { href: `${prefix}#guides`, label: loc.nav.guides },
    { href: `${prefix}#about`, label: loc.nav.about },
    { href: `${prefix}#security`, label: loc.nav.security },
    { href: `${prefix}#faq`, label: loc.nav.faq },
  ];

  const desktopNav = navLinks
    .map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`)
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
    <header>
      <div class="wrap bar">
        <a href="${esc(homeHref)}" class="brand" aria-label="${esc(loc.homeLinkLabel)}"><img src="/icon.svg" width="36" height="36" alt="" />Ritavo</a>
        <nav class="primary-nav" aria-label="${esc(loc.primaryNavLabel)}">${desktopNav}</nav>
        <div class="tools">
          <a class="git" href="${esc(SITE.repoUrl)}" aria-label="GitHub" rel="noopener">${renderGitHubIcon()}<span>GitHub</span></a>
          <details class="lang-menu" data-menu>
            <summary aria-label="${esc(loc.langMenuLabel)}"><span>${esc(loc.name)}</span><span class="chev" aria-hidden="true">▾</span></summary>
            <ul class="menu-panel" aria-label="${esc(loc.langMenuLabel)}">${langItems}</ul>
          </details>
          <button type="button" id="theme" aria-label="${esc(loc.themeLabel)}" title="${esc(loc.themeLabel)}">◐</button>
          <details class="nav-menu" data-menu>
            <summary aria-label="${esc(loc.navMenuLabel)}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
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
      return `<div><h3>${esc(col.heading)}</h3>${linksHtml}</div>`;
    })
    .join("");

  return `<footer class="base">
      <div class="wrap links">
        <div class="identity">
          <a href="${esc(homeHref)}" class="brand"><img src="/icon.svg" width="36" height="36" alt="" />Ritavo</a>
          <p>${esc(loc.footer.tag)}</p>
          <small>${esc(loc.footer.meta)}</small>
        </div>
        ${colsHtml}
      </div>
      <div class="wrap fine">
        <span>${esc(loc.footer.copyright)}</span>
        <a href="#top">${esc(loc.footer.backToTop)}</a>
      </div>
    </footer>`;
}

function renderCounter(loc) {
  const c = loc.counter;
  const initialNote = `${c.notePrefix} ${c.defaultDate} ${c.noteSuffix}`;
  return `<div
            class="stat-bar"
            data-counter-root
            data-baseline="${SITE.baselineUsers}"
            data-baseline-unit="${esc(c.baselineUnit)}"
            data-req-singular="${esc(c.requestSingular)}"
            data-req-plural="${esc(c.requestPlural)}"
            data-note-prefix="${esc(c.notePrefix)}"
            data-note-suffix="${esc(c.noteSuffix)}"
            data-fallback-note="${esc(c.fallbackNote)}"
            data-default-date="${esc(c.defaultDate)}"
          >
            <div class="stat-row">
              <span class="stat-text" data-counter-text aria-live="polite" aria-atomic="true"><span class="stat-num" data-counter-baseline>${SITE.baselineUsers}</span> ${esc(c.baselineUnit)}<span class="stat-extra" data-counter-extra> · <span class="stat-num" data-counter-requests>0</span> <span data-counter-label>${esc(c.requestPlural)}</span></span></span>
              <details class="stat-info" data-menu>
                <summary class="stat-info-btn" aria-label="${esc(c.infoLabel)}" title="${esc(c.infoLabel)}">i</summary>
                <div class="stat-popover" role="note">
                  <p data-counter-note>${esc(initialNote)}</p>
                </div>
              </details>
            </div>
          </div>`;
}

function renderHead({ loc, routeKey, title, description, jsonLdList, noindex = false }) {
  const canonical = routeKey ? absUrl(ROUTES[routeKey][loc.code]) : null;
  const hreflangs = routeKey ? renderHreflangTags(routeKey) : "";
  const ogUrl = canonical || SITE.origin;
  const ogImageUrl = absUrl(loc.ogImage);
  const robotsMeta = noindex
    ? `    <meta name="robots" content="noindex, nofollow" />`
    : `    <meta name="robots" content="index, follow" />`;
  const canonicalTag = canonical
    ? `    <link rel="canonical" href="${esc(canonical)}" />`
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
    <meta name="ritavo-app-version" content="${esc(SITE.appVersion)}" />
    <meta name="ritavo-site-version" content="${esc(SITE.siteVersion)}" />
${robotsMeta}
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#f7f6f2" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#151514" media="(prefers-color-scheme: dark)" />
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
    <script defer src="/app.js?v=${ASSET_VER}"></script>
${ldBlocks}
  </head>`;
}

function buildHomePage(loc) {
  const h = loc.home;
  const canonical = absUrl(ROUTES.home[loc.code]);
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${canonical}#website`,
    url: canonical,
    name: SITE.brand,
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
    description: h.description,
    url: canonical,
    inLanguage: ["en", "tr"],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows 10, Windows 11",
    processorRequirements: "x64",
    softwareVersion: SITE.appVersion,
    datePublished: SITE.releaseDate,
    dateModified: SITE.siteLastMod,
    fileSize: `${SITE.exeSizeKb}KB`,
    downloadUrl: SITE.downloadUrl,
    releaseNotes: SITE.releaseTagUrl,
    license: SITE.licenseUrl,
    isAccessibleForFree: true,
    image: absUrl(`/${h.tabs[0].imgBase}.png`),
    screenshot: h.tabs.map((tab) => absUrl(`/${tab.imgBase}.png`)),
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

  const tabsHtml = h.tabs
    .map(
      (tab, i) => `<div class="tab-item">
              <button
                type="button"
                class="tab-btn"
                data-tab-index="${i}"
                data-index="0${i + 1}"
                data-img-base="${esc(tab.imgBase)}"
                data-img-alt="${esc(tab.imgAlt)}"
                aria-pressed="${i === 0 ? "true" : "false"}"
                aria-expanded="${i === 0 ? "true" : "false"}"
              >${esc(tab.title)}</button>
              <p class="tab-panel" data-tab-panel="${i}">${esc(tab.body)}</p>
            </div>`
    )
    .join("\n            ");

  const guideCardsHtml = h.guideCards
    .map(
      (card) => `<article class="guide-card">
            <span class="card-tag">${esc(card.tag)}</span>
            <h3><a href="${esc(ROUTES[card.routeKey][loc.code])}">${esc(card.title)}</a></h3>
            <p>${esc(card.summary)}</p>
            <a class="card-more" href="${esc(ROUTES[card.routeKey][loc.code])}">${esc(loc.common.readGuide)}</a>
          </article>`
    )
    .join("\n          ");

  const faqHtml = h.qa
    .map(
      (item) =>
        `<details><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`
    )
    .join("\n          ");

  const ribbonHtml = h.ribbon
    .map(
      (item) => `<div><strong>${esc(item.value)}</strong><span>${esc(item.label)}</span></div>`
    )
    .join("\n        ");

  const head = renderHead({
    loc,
    routeKey: "home",
    title: h.title,
    description: h.description,
    jsonLdList: [websiteSchema, softwareSchema],
  });

  return `${head}
  <body id="top">
    ${renderHeader(loc, "home")}
    <main id="main">
      <section class="wrap hero">
        <div class="intro">
          <a class="eyebrow" href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer"><i></i>RITAVO ${esc(SITE.appVersion)} &nbsp; / &nbsp; <span>${esc(loc.common.openSource)}</span> ↗</a>
          <h1><span>${esc(h.h1Main)}</span><br /><em>${esc(h.h1Sub)}</em></h1>
          <p>${esc(h.lead)}</p>
          <div class="actions">
            <a class="primary download" data-download-source="hero" href="${esc(SITE.downloadUrl)}">${renderWinIcon()}<span>${esc(loc.common.downloadWindows)}</span></a>
            <a class="more" href="#demo"><span>${esc(loc.common.tryDemo)}</span> ↓</a>
          </div>
          ${renderCounter(loc)}
          <small class="hero-meta">${esc(loc.common.metaLine)}</small>
        </div>
        <div
          class="stage"
          id="demo"
          data-demo-idle="${esc(h.demoIdle)}"
          data-demo-playing="${esc(h.demoPlaying)}"
          data-demo-recording="${esc(h.demoRecording)}"
          data-demo-stopped="${esc(h.demoStopped)}"
        >
          <div class="waves" aria-hidden="true"></div>
          <div class="cluster">
            <button type="button" class="key ivory" data-key="esc"><b>esc</b><span>${esc(h.demoStop)}</span></button>
            <button type="button" class="key ivory" data-key="rec"><b>F7</b><span>${esc(h.demoRec)}</span><i></i></button>
            <button type="button" class="key black" data-key="logo" aria-label="Ritavo"><img src="/icon.svg" width="84" height="84" alt="" /></button>
            <button type="button" class="key ivory" data-key="play"><b>F9</b><span>${esc(h.demoPlay)}</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 3v18l14-9z" /></svg></button>
          </div>
          <div class="caption"><span class="pulse" aria-hidden="true"></span><span id="status" aria-live="polite">${esc(h.demoIdle)}</span></div>
        </div>
      </section>

      <section class="wrap ribbon" aria-label="${esc(loc.specsLabel)}">
        ${ribbonHtml}
      </section>

      <section id="inside" class="wrap inside">
        <div class="copy">
          <span class="kicker">${esc(h.insideLabel)}</span>
          <h2>${esc(h.insideHeading)}</h2>
          <div id="tabs">
            ${tabsHtml}
          </div>
        </div>
        <div class="screen">
          ${renderPicture(h.tabs[0].imgBase, h.tabs[0].imgAlt, { eager: false, idPrefix: "shot" })}
        </div>
      </section>

      <section id="guides" class="wrap guides-band">
        <div class="band-head">
          <span class="kicker">${esc(h.guidesLabel)}</span>
          <h2>${esc(h.guidesHeading)}</h2>
          <p>${esc(h.guidesIntro)}</p>
        </div>
        <div class="guide-grid">
          ${guideCardsHtml}
        </div>
      </section>

      <section class="wrap info" id="about">
        <div>
          <span class="kicker">${esc(h.aboutLabel)}</span>
          <h2>${esc(h.aboutHeading)}</h2>
        </div>
        <div>
          <p>${esc(h.aboutBody)}</p>
          <p>${esc(h.aboutMore)}</p>
          <div class="inline-links">
            <a href="${esc(SITE.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.source)}</a>
            <a href="${esc(SITE.changelogUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.changelog)}</a>
            <a href="${esc(SITE.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.license)}</a>
            <a href="${esc(SITE.issuesUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.aboutLinks.issues)}</a>
          </div>
        </div>
      </section>

      <section class="wrap info" id="security">
        <div>
          <span class="kicker">${esc(h.securityLabel)}</span>
          <h2>${esc(h.securityHeading)}</h2>
          <p>${esc(h.securityAdvice)}</p>
          <a href="${esc(ROUTES.security[loc.code])}">${esc(loc.common.readGuide)}</a>
        </div>
        <div>
          <h3>${esc(h.signingHeading)}</h3>
          <p>${esc(h.signingBody)}</p>
          <div class="verify">
            <small>${esc(loc.common.powershellLabel)}</small>
            <code id="cmd-sha">${esc(SITE.powershellHashCmd)}</code>
            <div class="verify-actions">
              <button type="button" class="copy-btn" data-copy-target="cmd-sha" data-copy-label="${esc(loc.common.copyCommand)}" data-copied-label="${esc(loc.common.copied)}">${esc(loc.common.copyCommand)}</button>
              <a href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
              <a href="${esc(SITE.sha256SumsUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.shaSumsLink)}</a>
            </div>
            <p class="hash-readout"><span>SHA-256 (v${esc(SITE.appVersion)}):</span> <code>${esc(SITE.sha256Hash)}</code></p>
          </div>
          <h3 id="privacy">${esc(h.privacyHeading)}</h3>
          <p>${esc(h.privacyApp)}</p>
          <p>${esc(h.privacySite)}</p>
          <a href="${esc(SITE.cloudflarePrivacyUrl)}" target="_blank" rel="noopener noreferrer">${esc(h.cfLink)}</a>
        </div>
      </section>

      <section class="wrap faq" id="faq">
        <div>
          <span class="kicker">${esc(h.faqLabel)}</span>
          <h2>${esc(h.faqHeading)}</h2>
        </div>
        <div id="questions">
          ${faqHtml}
        </div>
      </section>

      <section class="wrap end" id="download">
        <img src="/icon.svg" width="78" height="78" loading="lazy" decoding="async" alt="" />
        <h2>${esc(h.endHeading)}</h2>
        <a class="primary download" data-download-source="footer" href="${esc(SITE.downloadUrl)}"><span>${esc(loc.common.downloadWindows)}</span> ↓</a>
        <a href="${esc(SITE.releaseTagUrl)}" class="checksum" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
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
      {
        "@type": "ListItem",
        position: 1,
        name: SITE.brand,
        item: homeCanonical,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: guide.crumb,
        item: canonical,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.h1,
    description: guide.description,
    inLanguage: loc.code,
    datePublished: SITE.siteLastMod,
    dateModified: SITE.siteLastMod,
    mainEntityOfPage: canonical,
    image: absUrl(`/${guide.heroImgBase}.png`),
    author: {
      "@type": "Person",
      name: SITE.author,
      url: SITE.authorUrl,
    },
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
        ? `<div class="verify">
            <small>SHA-256 · Ritavo.exe v${esc(SITE.appVersion)} (${SITE.exeSizeKb} KB)</small>
            <code class="hash-code">${esc(SITE.sha256Hash)}</code>
            <small class="verify-gap">${esc(loc.common.powershellLabel)}</small>
            <code id="cmd-guide-sha">${esc(SITE.powershellHashCmd)}</code>
            <div class="verify-actions">
              <button type="button" class="copy-btn" data-copy-target="cmd-guide-sha" data-copy-label="${esc(loc.common.copyCommand)}" data-copied-label="${esc(loc.common.copied)}">${esc(loc.common.copyCommand)}</button>
              <a href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
              <a href="${esc(SITE.sha256SumsUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.shaSumsLink)}</a>
            </div>
          </div>`
        : "";
      const attBox = sec.attestationBox
        ? `<div class="verify">
            <small>${esc(loc.common.ghVerifyLabel)}</small>
            <code id="cmd-guide-gh">${esc(SITE.ghAttestationCmd)}</code>
            <div class="verify-actions">
              <button type="button" class="copy-btn" data-copy-target="cmd-guide-gh" data-copy-label="${esc(loc.common.copyCommand)}" data-copied-label="${esc(loc.common.copied)}">${esc(loc.common.copyCommand)}</button>
              <a href="${esc(SITE.releaseTagUrl)}" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
            </div>
          </div>`
        : "";
      const bullets =
        sec.bullets && sec.bullets.length
          ? `<ul class="guide-list">${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
          : "";
      const figure = sec.imgBase
        ? `<figure class="guide-figure"><div class="screen compact">${renderPicture(sec.imgBase, sec.imgAlt, { eager: false })}</div><figcaption>${esc(sec.imgAlt)}</figcaption></figure>`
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
      const card = loc.home.guideCards.find((c) => c.routeKey === k);
      return `<article class="guide-card">
            <span class="card-tag">${esc(card.tag)}</span>
            <h3><a href="${esc(ROUTES[k][loc.code])}">${esc(card.title)}</a></h3>
            <p>${esc(card.summary)}</p>
            <a class="card-more" href="${esc(ROUTES[k][loc.code])}">${esc(loc.common.readGuide)}</a>
          </article>`;
    })
    .join("\n          ");

  const head = renderHead({
    loc,
    routeKey,
    title: guide.title,
    description: guide.description,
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
            <p>${esc(guide.lead)}</p>
            <div class="actions">
              <a class="primary download" data-download-source="guide" href="${esc(SITE.downloadUrl)}">${renderWinIcon()}<span>${esc(loc.common.downloadWindows)}</span></a>
              <a class="more" href="${esc(ROUTES.home[loc.code])}">← ${esc(loc.common.backToHome)}</a>
            </div>
            <small class="hero-meta">${esc(loc.common.metaLine)}</small>
          </div>
          <div class="screen compact">
            ${renderPicture(guide.heroImgBase, guide.heroImgAlt, { eager: true })}
          </div>
        </header>

        <article class="guide-body">
          ${sectionsHtml}
        </article>

        <section class="guide-related">
          <h2>${esc(loc.common.relatedGuides)}</h2>
          <div class="guide-grid two-col">
            ${relatedHtml}
          </div>
        </section>

        <section class="end" id="download">
          <img src="/icon.svg" width="78" height="78" loading="lazy" decoding="async" alt="" />
          <h2>${esc(loc.home.endHeading)}</h2>
          <a class="primary download" data-download-source="footer" href="${esc(SITE.downloadUrl)}"><span>${esc(loc.common.downloadWindows)}</span> ↓</a>
          <a href="${esc(SITE.releaseTagUrl)}" class="checksum" target="_blank" rel="noopener noreferrer">${esc(loc.common.hashLink)}</a>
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
    description: "The requested Ritavo page could not be found. Browse the English or Turkish homepage and guides.",
    jsonLdList: [],
    noindex: true,
  });

  return `${head}
  <body id="top">
    <header>
      <div class="wrap bar">
        <a href="/" class="brand"><img src="/icon.svg" width="36" height="36" alt="" />Ritavo</a>
        <div class="tools">
          <a href="/">English</a>
          <a href="/tr/" lang="tr">Türkçe</a>
          <button type="button" id="theme" aria-label="Switch theme" title="Switch theme">◐</button>
        </div>
      </div>
    </header>
    <main id="main" class="wrap not-found">
      <span class="kicker">404 · NOT FOUND</span>
      <h1>Page not found.</h1>
      <p>The address you entered does not exist on ritavo.haking.tr. Aradığınız sayfa bulunamadı.</p>
      <div class="actions">
        <a class="primary" href="/">Ritavo (English)</a>
        <a class="more" href="/tr/" lang="tr">Ritavo (Türkçe) →</a>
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
      urlEntries.push(
        [
          "  <url>",
          `    <loc>${absUrl(ROUTES[key][loc.code])}</loc>`,
          `    <lastmod>${SITE.siteLastMod}</lastmod>`,
          ...alternates,
          "  </url>",
        ].join("\n")
      );
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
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
