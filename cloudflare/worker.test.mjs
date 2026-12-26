import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";
const env = {
  SOURCE_COMMIT: "demo",
  ASSETS: {
    fetch: async (r) =>
      new Response(null, {
        status: new URL(r.url).pathname === "/missing" ? 404 : 200,
      }),
  },
};
const get = (u, method = "GET") =>
  worker.fetch(new Request(u, { method }), env);
test("apex retains path and query string on the canonical host", async () => {
  const r = await get("http://higher-standards.com/work/shh?ref=1");
  assert.equal(r.status, 308);
  assert.equal(
    r.headers.get("location"),
    "https://www.higher-standards.com/work/shh?ref=1",
  );
});
test("serves the portfolio, a real 404 and a noindex preview", async () => {
  const origin = "https://www.higher-standards.com";
  assert.equal((await get(origin + "/work", "HEAD")).status, 200);
  assert.equal((await get(origin + "/missing")).status, 404);
  assert.equal((await get(origin + "/", "POST")).status, 405);
  assert.equal(
    (await get("https://example.workers.dev/")).headers.get("X-Robots-Tag"),
    "noindex",
  );
  assert.equal((await get(origin + "/")).headers.get("X-Robots-Tag"), null);
  assert.equal(
    (await (await get(origin + "/.well-known/studio-release.json")).json())
      .commit,
    "demo",
  );
});

test("the publisher refuses non-production branches before upload", async () => {
  const { spawnSync } = await import("node:child_process");
  const result = spawnSync(process.execPath, ["cloudflare/deploy.mjs"], {
    env: { WORKERS_CI: "1", WORKERS_CI_BRANCH: "preview" },
    encoding: "utf8",
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /preview/);
  assert.match(result.stderr, /main/);
});

test("the publisher rejects a mismatched account before uploading", async () => {
  const { spawnSync } = await import("node:child_process");
  const result = spawnSync(process.execPath, ["cloudflare/deploy.mjs"], {
    env: {
      WORKERS_CI: "1",
      WORKERS_CI_BRANCH: "main",
      STUDIO_ACCOUNT: "a".repeat(32),
      CLOUDFLARE_ACCOUNT_ID: "b".repeat(32),
    },
    encoding: "utf8",
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /does not match the studio/);
});
