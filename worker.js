const COUNTER_ID = "ritavo_exe_v1";
const REFERENCE_BASE = 703;
const REPORTED_USERS = 692;
const PAST_GITHUB_DOWNLOADS = 11;
const MAX_BODY_BYTES = 512;
const EVENT_TTL_SECONDS = 86400; // 24 hours for atomic retry deduplication
const RATE_WINDOW_SECONDS = 600; // 10-minute rotating window
const RATE_MAX_REQUESTS = 5;
const PRUNE_INTERVAL_SECONDS = 1800; // Prune at most once every 30 minutes per isolate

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

let lastPruneEpoch = 0;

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
  let collapsed = pathname.replace(/\/{2,}/g, "/");
  if (!collapsed.startsWith("/")) collapsed = "/" + collapsed;

  if (collapsed === "/index.html") {
    return "/";
  }
  if (collapsed.endsWith("/index.html")) {
    const dirPath = collapsed.slice(0, -10);
    if (CANONICAL_HTML_ROUTES.has(dirPath)) {
      return dirPath;
    }
  }
  if (!collapsed.endsWith("/") && CANONICAL_HTML_ROUTES.has(collapsed + "/")) {
    return collapsed + "/";
  }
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

  return new HTMLRewriter()
    .on('script[type="application/ld+json"]', {
      element(el) {
        el.setAttribute("nonce", nonce);
      },
    })
    .transform(new Response(response.body, { status, headers }));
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

function resolveRateLimitSalt(env, url, windowId) {
  if (typeof env.RATE_LIMIT_SALT === "string" && env.RATE_LIMIT_SALT.trim().length >= 16) {
    return env.RATE_LIMIT_SALT.trim();
  }
  const isLocal = url.hostname === "127.0.0.1" || url.hostname === "localhost";
  if (isLocal) {
    return "ritavo-local-dev-salt-only";
  }
  // Safe graceful transition in production if secret is temporarily absent.
  return `prod-window-fallback:${url.origin}:${windowId}`;
}

async function computeEphemeralBucketKey(request, env, url, windowId) {
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "local";
  const salt = resolveRateLimitSalt(env, url, windowId);
  const input = new TextEncoder().encode(
    `rl:v2:${windowId}:${url.origin}:${salt}:${ip}`
  );
  const digest = await crypto.subtle.digest("SHA-256", input);
  const bytes = new Uint8Array(digest).slice(0, 8);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${windowId}:${hex}`;
}

async function fetchCounterState(db) {
  const row = await db
    .prepare(
      `SELECT
         c.request_count,
         c.updated_at,
         k.reference_base,
         k.reported_users,
         k.past_github_downloads,
         k.request_offset,
         k.cutover_at
       FROM download_counters c
       LEFT JOIN counter_cutovers k ON k.counter_id = c.id
       WHERE c.id = ?1`
    )
    .bind(COUNTER_ID)
    .first();

  if (!row) return null;

  const referenceBase = Number(row.reference_base ?? REFERENCE_BASE);
  const reportedUsers = Number(row.reported_users ?? REPORTED_USERS);
  const pastGithubDownloads = Number(
    row.past_github_downloads ?? PAST_GITHUB_DOWNLOADS
  );
  const requestOffset = Number(row.request_offset ?? 0);
  const rawRequests = Number(row.request_count ?? 0);
  const requestsSinceCutover = Math.max(0, rawRequests - requestOffset);
  const total = referenceBase + requestsSinceCutover;

  return {
    schemaVersion: 2,
    total,
    referenceBase,
    reportedUsers,
    pastGithubDownloads,
    requestsSinceCutover,
    cutoverAt: row.cutover_at || null,
    updatedAt: row.updated_at,
  };
}

function maybeSchedulePrune(db, ctx, nowSec) {
  if (nowSec - lastPruneEpoch < PRUNE_INTERVAL_SECONDS) {
    return;
  }
  lastPruneEpoch = nowSec;
  const prunePromise = db
    .batch([
      db
        .prepare("DELETE FROM download_events WHERE created_at < ?1")
        .bind(nowSec - EVENT_TTL_SECONDS),
      db
        .prepare("DELETE FROM rate_limit_buckets WHERE expires_at < ?1")
        .bind(nowSec),
    ])
    .catch(() => {
      // Allow retry on next request if cleanup failed transiently.
      lastPruneEpoch = 0;
    });

  if (ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(prunePromise);
  }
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
      {
        error: "stats_unavailable",
        schemaVersion: 2,
        referenceBase: REFERENCE_BASE,
      },
      503
    );
  }
  try {
    const state = await fetchCounterState(env.DB);
    if (!state) {
      return jsonResponse(
        {
          error: "stats_uninitialized",
          schemaVersion: 2,
          referenceBase: REFERENCE_BASE,
        },
        503
      );
    }
    if (request.method === "HEAD") {
      const res = jsonResponse(state, 200);
      return new Response(null, { status: 200, headers: res.headers });
    }
    return jsonResponse(state, 200);
  } catch {
    return jsonResponse(
      {
        error: "stats_unavailable",
        schemaVersion: 2,
        referenceBase: REFERENCE_BASE,
      },
      503
    );
  }
}

async function handleDownload(request, env, ctx, url) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "method_not_allowed" }, 405, { Allow: "POST" });
  }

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
  if (
    source !== undefined &&
    (typeof source !== "string" || !ALLOWED_SOURCES.has(source))
  ) {
    return jsonResponse({ error: "invalid_source" }, 400);
  }

  if (!env.DB) {
    return jsonResponse(
      {
        error: "counter_unavailable",
        schemaVersion: 2,
        referenceBase: REFERENCE_BASE,
      },
      503
    );
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const windowId = Math.floor(nowSec / RATE_WINDOW_SECONDS);
  const windowExpiresAt = (windowId + 1) * RATE_WINDOW_SECONDS;
  const retryAfter = Math.max(1, windowExpiresAt - nowSec);

  try {
    const bucketKey = await computeEphemeralBucketKey(
      request,
      env,
      url,
      windowId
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
      const current = await fetchCounterState(env.DB);
      return jsonResponse(
        {
          error: "rate_limited",
          schemaVersion: 2,
          total: current ? current.total : undefined,
          referenceBase: REFERENCE_BASE,
        },
        429,
        { "Retry-After": String(retryAfter) }
      );
    }

    const insertRes = await env.DB.prepare(
      "INSERT OR IGNORE INTO download_events (event_id, created_at) VALUES (?1, ?2)"
    )
      .bind(eventId.toLowerCase(), nowSec)
      .run();

    const inserted = Number(insertRes?.meta?.changes || 0) > 0;
    const state = await fetchCounterState(env.DB);
    if (!state) {
      return jsonResponse(
        {
          error: "counter_uninitialized",
          schemaVersion: 2,
          referenceBase: REFERENCE_BASE,
        },
        503
      );
    }

    // Throttled cleanup reduces unnecessary D1 delete writes (max once per 30 min per isolate).
    maybeSchedulePrune(env.DB, ctx, nowSec);

    return jsonResponse(
      {
        recorded: inserted,
        duplicate: !inserted,
        ...state,
      },
      200
    );
  } catch {
    return jsonResponse(
      {
        error: "counter_unavailable",
        schemaVersion: 2,
        referenceBase: REFERENCE_BASE,
      },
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

    if (pathname === "/api/stats") {
      return handleStats(request, env);
    }
    if (pathname === "/api/download") {
      return handleDownload(request, env, ctx, url);
    }
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return jsonResponse({ error: "not_found" }, 404);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const redirectTarget = resolveCanonicalRedirect(pathname);
    if (redirectTarget) {
      return redirectResponse(`${redirectTarget}${url.search}`, 301);
    }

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
