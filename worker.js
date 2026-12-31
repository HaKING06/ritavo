// Give Cloudflare's injected challenge script a fresh CSP nonce on each document.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (!response.headers.get("Content-Type")?.startsWith("text/html")) return response;
    const headers = new Headers(response.headers);
    const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18))));
    headers.set("Content-Security-Policy", [
      "default-src 'self'",
      "script-src 'self' 'nonce-" + nonce + "' https://static.cloudflareinsights.com",
      "connect-src 'self' https://cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "object-src 'none'",
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "form-action 'none'"
    ].join("; "));
    headers.set("Cache-Control", "private, no-store");
    headers.delete("ETag");
    return new Response(response.body, {status:response.status,headers});
  }
};
