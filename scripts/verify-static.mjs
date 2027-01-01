import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, ROUTES } from "../src/i18n/meta.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_DIR = path.join(ROOT, "site");

const errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

const canonicalRoutes = [];
for (const [routeKey, locs] of Object.entries(ROUTES)) {
  for (const [lang, routePath] of Object.entries(locs)) {
    canonicalRoutes.push({ routeKey, lang, routePath });
  }
}

const titles = new Set();
const descriptions = new Set();

for (const { routeKey, lang, routePath } of canonicalRoutes) {
  const rel = routePath.replace(/^\/+/, "");
  const filePath = path.join(SITE_DIR, rel ? path.join(rel, "index.html") : "index.html");
  assert(fs.existsSync(filePath), `Missing built HTML: ${filePath}`);
  const html = fs.readFileSync(filePath, "utf8");

  assert(html.includes(`<html lang="${lang}"`), `${routePath}: wrong <html lang>`);
  assert(
    html.includes(`<meta name="ritavo-site-version" content="${SITE.siteVersion}"`),
    `${routePath}: missing site version ${SITE.siteVersion}`
  );
  assert(
    html.includes(`<meta name="ritavo-app-version" content="${SITE.appVersion}"`),
    `${routePath}: missing app version ${SITE.appVersion}`
  );

  // Ensure legacy counter strings are completely removed everywhere.
  assert(!html.includes("692 users ·"), `${routePath}: legacy EN 692 counter string still present`);
  assert(!html.includes("692 kullanıcı ·"), `${routePath}: legacy TR 692 counter string still present`);
  assert(!html.includes("0 new download requests"), `${routePath}: legacy EN 0 new string still present`);
  assert(!html.includes("0 yeni indirme isteği"), `${routePath}: legacy TR 0 yeni string still present`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  assert(titleMatch && titleMatch[1].trim().length > 10, `${routePath}: missing/short <title>`);
  if (titleMatch) {
    assert(!titles.has(titleMatch[1]), `${routePath}: duplicate <title>: ${titleMatch[1]}`);
    titles.add(titleMatch[1]);
  }

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  assert(descMatch && descMatch[1].trim().length > 40, `${routePath}: missing/short meta description`);
  if (descMatch) {
    assert(!descriptions.has(descMatch[1]), `${routePath}: duplicate meta description`);
    descriptions.add(descMatch[1]);
  }

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/g) || [];
  assert(h1Matches.length === 1, `${routePath}: expected exactly 1 <h1>, found ${h1Matches.length}`);

  const expectedCanonical = `${SITE.origin}${routePath}`;
  assert(
    html.includes(`<link rel="canonical" href="${expectedCanonical}" />`),
    `${routePath}: missing self-canonical ${expectedCanonical}`
  );

  for (const altLang of ["en", "tr"]) {
    const altUrl = `${SITE.origin}${ROUTES[routeKey][altLang]}`;
    assert(
      html.includes(`<link rel="alternate" hreflang="${altLang}" href="${altUrl}" />`),
      `${routePath}: missing hreflang="${altLang}" -> ${altUrl}`
    );
  }
  const xDefUrl = `${SITE.origin}${ROUTES[routeKey].en}`;
  assert(
    html.includes(`<link rel="alternate" hreflang="x-default" href="${xDefUrl}" />`),
    `${routePath}: missing hreflang="x-default" -> ${xDefUrl}`
  );

  assert(html.includes('property="og:title"'), `${routePath}: missing og:title`);
  assert(html.includes('property="og:image"'), `${routePath}: missing og:image`);
  assert(html.includes('<link rel="icon" href="/icon.svg"'), `${routePath}: missing icon.svg`);

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(ldMatches.length >= 2, `${routePath}: expected >=2 JSON-LD blocks, found ${ldMatches.length}`);
  const types = new Set();
  for (const m of ldMatches) {
    try {
      const obj = JSON.parse(m[1]);
      types.add(obj["@type"]);
      assert(!obj.aggregateRating, `${routePath}: must not include fabricated aggregateRating`);
      assert(!obj.review, `${routePath}: must not include fabricated review`);
    } catch (e) {
      errors.push(`${routePath}: invalid JSON-LD: ${e.message}`);
    }
  }
  if (routeKey === "home") {
    assert(types.has("WebSite"), `${routePath}: missing WebSite JSON-LD`);
    assert(types.has("SoftwareApplication"), `${routePath}: missing SoftwareApplication JSON-LD`);
    assert(types.has("FAQPage"), `${routePath}: missing FAQPage JSON-LD`);
    // Verify single counter root with exact initial 703
    const counterRoots = html.match(/data-counter-root/g) || [];
    assert(counterRoots.length === 1, `${routePath}: expected exactly 1 counter on home page, found ${counterRoots.length}`);
    assert(html.includes(`data-counter-total>${SITE.referenceBase}<`), `${routePath}: counter must start at ${SITE.referenceBase}`);
    assert(!html.includes("703+"), `${routePath}: must not render 703+`);
    // Verify preserved anchor IDs
    for (const anchor of ['id="inside"', 'id="demo"', 'id="guides"', 'id="about"', 'id="security"', 'id="privacy"', 'id="faq"', 'id="download"']) {
      assert(html.includes(anchor), `${routePath}: missing required anchor ${anchor}`);
    }
    const shaLinks = [
      ...html.matchAll(
        /<a\b[^>]*href="https:\/\/github\.com\/HaKING06\/ritavo\/releases\/tag\/v1\.4\.0"[^>]*>/g
      ),
    ];
    assert(shaLinks.length >= 2, `${routePath}: expected >=2 SHA-256 release links`);
    for (const sl of shaLinks) {
      assert(
        sl[0].includes('target="_blank"') && sl[0].includes('rel="noopener noreferrer"'),
        `${routePath}: SHA-256 link missing safe target/rel: ${sl[0]}`
      );
    }
  } else {
    assert(types.has("BreadcrumbList"), `${routePath}: missing BreadcrumbList JSON-LD`);
    assert(types.has("TechArticle"), `${routePath}: missing TechArticle JSON-LD`);
  }

  assert(html.includes(`href="${SITE.downloadUrl}"`), `${routePath}: missing verified download URL`);
  assert(!html.includes("apps.microsoft.com"), `${routePath}: unlisted Microsoft Store link must not be active`);

  const imgs = [...html.matchAll(/<img\b[^>]*>/g)];
  for (const img of imgs) {
    assert(img[0].includes("width="), `${routePath}: <img> missing width: ${img[0]}`);
    assert(img[0].includes("height="), `${routePath}: <img> missing height: ${img[0]}`);
    assert(img[0].includes("alt="), `${routePath}: <img> missing alt: ${img[0]}`);
  }
}

const html404 = fs.readFileSync(path.join(SITE_DIR, "404.html"), "utf8");
assert(html404.includes('content="noindex, nofollow"'), "404.html missing noindex, nofollow");

const robots = fs.readFileSync(path.join(SITE_DIR, "robots.txt"), "utf8");
assert(robots.includes("Allow: /"), "robots.txt missing Allow: /");
assert(robots.includes("Disallow: /api/"), "robots.txt missing Disallow: /api/");
assert(robots.includes(`Sitemap: ${SITE.origin}/sitemap.xml`), "robots.txt missing Sitemap URL");

const sitemap = fs.readFileSync(path.join(SITE_DIR, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert(locs.length === canonicalRoutes.length, `sitemap.xml expected ${canonicalRoutes.length} locs, got ${locs.length}`);
assert(sitemap.includes("<image:image>"), "sitemap.xml missing image sitemap entries");
for (const loc of locs) {
  assert(!loc.includes("/api/"), `sitemap.xml must not include /api/: ${loc}`);
  assert(!loc.includes("#"), `sitemap.xml must not include hash: ${loc}`);
  assert(!loc.includes("404"), `sitemap.xml must not include 404: ${loc}`);
  assert(!loc.endsWith("index.html"), `sitemap.xml must not include index.html: ${loc}`);
}

if (errors.length) {
  console.error("Static verification FAILED:");
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}

console.log(`Static verification PASSED (site v${SITE.siteVersion}, ${canonicalRoutes.length} canonical pages + 404 + robots.txt + image sitemap.xml).`);
