const COUNTER_ID = "ritavo_exe_v1";
const BASELINE_USERS = 692;
const MAX_BODY_BYTES = 512;
const EVENT_TTL_SECONDS = 86400; // 24 hours for atomic retry deduplication
const RATE_WINDOW_SECONDS = 600; // 10-minute rotating window
const RATE_MAX_REQUESTS = 5;

const UUID_V4_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ALLOWED_SOURCES = new Set(["hero", "footer", "guide"]);

const BOT_UA_RE =
  /(googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|ahrefsbot|semrushbot|mj12bot|dotbot|bytespider|gptbot|claudebot|ccbot|petalbot|applebot|facebookexternalhit|twitterbot|linkedinbot|discordbot|telegrambot|whatsapp|curl\/|wget\/|python-|pycurl|scrapy|libwww|httpie|go-http-client|java\/|okhttp|axios\/|node-fetch|undici|postmanruntime|insomnia)/i;

// Canonical HTML routes -> underlying static asset path inside ./site
const CANONICAL_HTML_ROUTES = new Map([
  ["/", "/index.html"],
  ["/tr/", "/tr/index.html"],
  ["/guides/auto-clicker/", "/guides/auto-clicker/index.html"],
  ["/guides/mouse-macro-recorder/", "/guides/mouse-macro-recorder/index.html"],
  ["/guides/security-and-verification/", "/guides/security-and-verification/index.html"],
  ["/tr/rehber/otomatik-tiklayici/", "/tr/rehber/otomatik-tiklayici/index.html"],
  ["/tr/rehber/fare-makro-kaydedici/", "/tr/rehber/fare-makro-kaydedici/index.html"],
  ["/tr/rehber/guvenlik-ve-dogrulama/", "/tr/rehber/guvenlik-ve-dogrulama/index.html"],
]);

function applyBaseSecurityHeaders(headers) {
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("X-Frame-Options", "DENY");
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
    ...extraHeaders,
  });
  applyBaseSecurityHeaders(headers);
  return new Response(JSON.stringify(payload), { status, headers });
}

function redirectResponse(location, status = 301) {
  const headers = new Headers({
    Location: location,
    "Cache-Control": "public, max-age=86400",
  });
  applyBaseSecurityHeaders(headers);
  return new Response(null, { status, headers });
}

function resolveCanonicalRedirect(pathname) {
  // Collapse consecutive slashes (e.g. //tr// -> /tr/)
  let collapsed = pathname.replace(/\/{2,}/g, "/");
  if (!collapsed.startsWith("/")) collapsed = "/" + collapsed;

  // Strip /index.html suffix
  if (collapsed === "/index.html") {
    return "/";
  }
  if (collapsed.endsWith("/index.html")) {
    const dirPath = collapsed.slice(0, -10); // keeps trailing '/'
    if (CANONICAL_HTML_ROUTES.has(dirPath)) {
      return dirPath;
    }
  }

  // Add trailing slash for canonical directory pages
  if (!collapsed.endsWith("/") && CANONICAL_HTML_ROUTES.has(collapsed + "/")) {
    return collapsed + "/";
  }

  // Redirect if slashes were collapsed on a known page or static path
  if (collapsed !== pathname && CANONICAL_HTML_ROUTES.has(collapsed)) {
    return collapsed;
  }

  return null;
}

function makeNonce() {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18))));
}

function withHtmlSecurity(response, statusOverride = null, isHead = false) {
  const status = statusOverride ?? response.status;
  const nonce = makeNonce();
  const headers = new Headers(response.headers);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      `script-src 'self' 'nonce-${nonce}' https://static.cloudflareinsights.com`,
      "connect-src 'self' https://cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "object-src 'none'",
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "form-action 'none'",
    ].join("; ")
  );
  applyBaseSecurityHeaders(headers);
  headers.set("Cache-Control", "private, no-store");
  headers.delete("ETag");
  if (status === 404) {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  if (isHead) {
    return new Response(null, { status, headers });
  }

  const rewritten = new HTMLRewriter()
    .on('script[type="application/ld+json"]', {
      element(el) {
        el.setAttribute("nonce", nonce);
      },
    })
    .transform(new Response(response.body, { status, headers }));

  return rewritten;
}

async function readBoundedText(request, maxBytes) {
  const clHeader = request.headers.get("Content-Length");
  if (clHeader !== null) {
    const parsedLen = Number(clHeader);
    if (!Number.isFinite(parsedLen) || parsedLen < 0 || parsedLen > maxBytes) {
      return { tooLarge: true, text: "" };
    }
  }
  if (!request.body) {
    return { tooLarge: false, text: "" };
  }
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return { tooLarge: true, text: "" };
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { tooLarge: false, text: new TextDecoder().decode(merged) };
}

async function computeEphemeralBucketKey(request, url, windowId, salt) {
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "local";
  const input = new TextEncoder().encode(
    `rl:v1:${windowId}:${url.origin}:${salt}:${ip}`
  );
  const digest = await crypto.subtle.digest("SHA-256", input);
  const bytes = new Uint8Array(digest).slice(0, 8);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${windowId}:${hex}`;
}

async function fetchCounterRow(db) {
  return db
    .prepare(
      "SELECT baseline_users, request_count, tracking_started_at, updated_at FROM download_counters WHERE id = ?1"
    )
    .bind(COUNTER_ID)
    .first();
}

async function handleStats(request, env) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse(
      { error: "method_not_allowed" },
      405,
      { Allow: "GET, HEAD" }
    );
  }
  if (!env.DB) {
    return jsonResponse(
      { error: "stats_unavailable", baseline: BASELINE_USERS },
      503
    );
  }
  try {
    const row = await fetchCounterRow(env.DB);
    if (!row) {
      return jsonResponse(
        { error: "stats_uninitialized", baseline: BASELINE_USERS },
        503
      );
    }
    const body = {
      baseline: Number(row.baseline_users),
      requests: Number(row.request_count),
      trackingStartedAt: row.tracking_started_at,
      updatedAt: row.updated_at,
    };
    if (request.method === "HEAD") {
      const res = jsonResponse(body, 200);
      return new Response(null, { status: 200, headers: res.headers });
    }
    return jsonResponse(body, 200);
  } catch {
    return jsonResponse(
      { error: "stats_unavailable", baseline: BASELINE_USERS },
      503
    );
  }
}

async function handleDownload(request, env, ctx, url) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "method_not_allowed" }, 405, { Allow: "POST" });
  }

  // Origin & fetch metadata validation
  const origin = request.headers.get("Origin");
  if (!origin || origin !== url.origin) {
    return jsonResponse({ error: "invalid_origin" }, 403);
  }
  const secFetchSite = request.headers.get("Sec-Fetch-Site");
  if (secFetchSite && secFetchSite !== "same-origin") {
    return jsonResponse({ error: "cross_site_rejected" }, 403);
  }
  const referer = request.headers.get("Referer");
  if (
    referer &&
    referer !== url.origin &&
    !referer.startsWith(`${url.origin}/`)
  ) {
    return jsonResponse({ error: "invalid_referer" }, 403);
  }

  // Basic bot & automated client filter
  const ua = (request.headers.get("User-Agent") || "").trim();
  if (!ua || ua.length < 10 || BOT_UA_RE.test(ua)) {
    return jsonResponse({ error: "automated_client_rejected" }, 403);
  }
  if (request.headers.get("cf-mitigated")) {
    return jsonResponse({ error: "mitigated_request" }, 403);
  }
  if (request.cf?.botManagement?.verifiedBot === true) {
    return jsonResponse({ error: "verified_bot_rejected" }, 403);
  }

  // Content-Type & bounded payload check
  const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    return jsonResponse({ error: "unsupported_media_type" }, 415);
  }

  const { tooLarge, text } = await readBoundedText(request, MAX_BODY_BYTES);
  if (tooLarge) {
    return jsonResponse({ error: "payload_too_large" }, 413);
  }

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return jsonResponse({ error: "invalid_json" }, 400);
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }

  const keys = Object.keys(parsed);
  if (
    keys.length === 0 ||
    keys.length > 2 ||
    !keys.every((k) => k === "eventId" || k === "source")
  ) {
    return jsonResponse({ error: "unexpected_fields" }, 400);
  }

  const { eventId, source } = parsed;
  if (typeof eventId !== "string" || !UUID_V4_RE.test(eventId)) {
    return jsonResponse({ error: "invalid_event_id" }, 400);
  }
  if (source !== undefined && (typeof source !== "string" || !ALLOWED_SOURCES.has(source))) {
    return jsonResponse({ error: "invalid_source" }, 400);
  }

  if (!env.DB) {
    return jsonResponse(
      { error: "counter_unavailable", baseline: BASELINE_USERS },
      503
    );
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const windowId = Math.floor(nowSec / RATE_WINDOW_SECONDS);
  const windowExpiresAt = (windowId + 1) * RATE_WINDOW_SECONDS;
  const retryAfter = Math.max(1, windowExpiresAt - nowSec);

  try {
    const salt = env.RATE_LIMIT_SALT || "ritavo-ephemeral-v1";
    const bucketKey = await computeEphemeralBucketKey(
      request,
      url,
      windowId,
      salt
    );

    const rlRow = await env.DB.prepare(
      `INSERT INTO rate_limit_buckets (bucket_key, hits, expires_at)
       VALUES (?1, 1, ?2)
       ON CONFLICT(bucket_key) DO UPDATE SET hits = hits + 1
       RETURNING hits`
    )
      .bind(bucketKey, windowExpiresAt)
      .first();

    if (rlRow && Number(rlRow.hits) > RATE_MAX_REQUESTS) {
      const current = await fetchCounterRow(env.DB);
      return jsonResponse(
        {
          error: "rate_limited",
          baseline: current ? Number(current.baseline_users) : BASELINE_USERS,
          requests: current ? Number(current.request_count) : undefined,
        },
        429,
        { "Retry-After": String(retryAfter) }
      );
    }

    // Atomic deduplicated insert: SQLite AFTER INSERT trigger increments request_count
    // by exactly +1 if and only if event_id was inserted (never on duplicates).
    const insertRes = await env.DB.prepare(
      "INSERT OR IGNORE INTO download_events (event_id, created_at) VALUES (?1, ?2)"
    )
      .bind(eventId.toLowerCase(), nowSec)
      .run();

    const inserted = Number(insertRes?.meta?.changes || 0) > 0;
    const row = await fetchCounterRow(env.DB);
    if (!row) {
      return jsonResponse(
        { error: "counter_uninitialized", baseline: BASELINE_USERS },
        503
      );
    }

    // Prune short-lived deduplication IDs (>24h) and expired rate-limit buckets.
    const prunePromise = env.DB.batch([
      env.DB.prepare("DELETE FROM download_events WHERE created_at < ?1").bind(
        nowSec - EVENT_TTL_SECONDS
      ),
      env.DB.prepare(
        "DELETE FROM rate_limit_buckets WHERE expires_at < ?1"
      ).bind(nowSec),
    ]).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil(prunePromise);
    } else {
      await prunePromise;
    }

    return jsonResponse(
      {
        recorded: inserted,
        duplicate: !inserted,
        baseline: Number(row.baseline_users),
        requests: Number(row.request_count),
        trackingStartedAt: row.tracking_started_at,
        updatedAt: row.updated_at,
      },
      200
    );
  } catch {
    return jsonResponse(
      { error: "counter_unavailable", baseline: BASELINE_USERS },
      503
    );
  }
}

async function serveNotFound(request, env, url) {
  const isHead = request.method === "HEAD";
  const notFoundReq = new Request(new URL("/404.html", url.origin), {
    method: isHead ? "HEAD" : "GET",
  });
  const notFoundRes = await env.ASSETS.fetch(notFoundReq);
  if (notFoundRes.ok) {
    return withHtmlSecurity(notFoundRes, 404, isHead);
  }
  const headers = new Headers({
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  });
  applyBaseSecurityHeaders(headers);
  return new Response(isHead ? null : "404 Not Found", { status: 404, headers });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    // 1. API routes
    if (pathname === "/api/stats") {
      return handleStats(request, env);
    }
    if (pathname === "/api/download") {
      return handleDownload(request, env, ctx, url);
    }
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return jsonResponse({ error: "not_found" }, 404);
    }

    // 2. Method enforcement for static/HTML routes
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    // 3. Canonical 301 redirects (/index.html, missing trailing slash, repeated slashes)
    const redirectTarget = resolveCanonicalRedirect(pathname);
    if (redirectTarget) {
      return redirectResponse(`${redirectTarget}${url.search}`, 301);
    }

    // 4. Canonical pre-rendered HTML documents with per-response CSP nonce
    const isHead = request.method === "HEAD";
    if (pathname === "/404.html") {
      return serveNotFound(request, env, url);
    }
    const htmlAssetPath = CANONICAL_HTML_ROUTES.get(pathname);
    if (htmlAssetPath) {
      const assetReq = new Request(new URL(htmlAssetPath, url.origin), {
        method: request.method,
        headers: request.headers,
      });
      const response = await env.ASSETS.fetch(assetReq);
      if (response.ok) {
        return withHtmlSecurity(response, 200, isHead);
      }
      return serveNotFound(request, env, url);
    }

    // 5. Fallback to static asset binding or real 404 HTML page
    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404) {
      return serveNotFound(request, env, url);
    }
    if (assetRes.headers.get("Content-Type")?.startsWith("text/html")) {
      return withHtmlSecurity(assetRes, null, isHead);
    }
    return assetRes;
  },
};
