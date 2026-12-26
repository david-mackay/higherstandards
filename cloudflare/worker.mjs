const canonical = "www.higher-standards.com";

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.hostname === "higher-standards.com" ||
      (url.hostname === canonical && url.protocol !== "https:")
    ) {
      url.protocol = "https:";
      url.host = canonical;
      url.port = "";
      return Response.redirect(url.href, 308);
    }
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }
    if (url.pathname === "/.well-known/studio-release.json") {
      return Response.json(
        { commit: env.SOURCE_COMMIT, host: "Cloudflare Workers" },
        { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
      );
    }
    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    if (url.hostname !== canonical)
      response.headers.set("X-Robots-Tag", "noindex");
    if (asset.ok && url.pathname.startsWith("/_next/static/"))
      response.headers.set(
        "Cache-Control",
        "public, max-age=31536000, immutable",
      );
    return response;
  },
};
export default worker;
