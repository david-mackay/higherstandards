const canonical = "www.higher-standards.com";

// Safari probes a movie with a short byte request before starting playback.
// The asset binding can return the entire MP4 even for that probe.
async function videoResponse(request, response) {
  response.headers.set("Accept-Ranges", "bytes");
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("Range") ?? "");
  if (!range || (!range[1] && !range[2]) || request.method !== "GET")
    return response;
  const validator = request.headers.get("If-Range");
  if (validator && validator !== response.headers.get("ETag")) return response;

  // The export check caps this preview at 2 MB.
  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  const headers = response.headers;
  headers.delete("Content-Length");
  if (start > end) {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}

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
    if (
      asset.status === 200 &&
      url.pathname === "/projects/content-studio/for-the-dog.mp4"
    )
      return videoResponse(request, response);
    if (asset.ok && url.pathname.startsWith("/_next/static/"))
      response.headers.set(
        "Cache-Control",
        "public, max-age=31536000, immutable",
      );
    return response;
  },
};
export default worker;
