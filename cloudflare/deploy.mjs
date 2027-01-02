// Publish the verified export only. DNS and host bindings are managed separately.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const {
  CLOUDFLARE_ACCOUNT_ID: account = process.env.STUDIO_ACCOUNT,
  CLOUDFLARE_API_TOKEN: token,
  WORKERS_CI_COMMIT_SHA: sha,
} = process.env;
const script = "higher-standards-studio";
assert.equal(process.env.WORKERS_CI, "1");
assert.equal(process.env.WORKERS_CI_BRANCH, "main");
if (process.env.STUDIO_ACCOUNT && account !== process.env.STUDIO_ACCOUNT) {
  throw Error("The selected Cloudflare account does not match the studio");
}
assert(
  /^[a-f0-9]{32}$/.test(account ?? "") &&
    token &&
    /^[a-f0-9]{40}$/.test(sha ?? ""),
  "Missing deployment credentials or revision",
);
assert.equal(
  execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim(),
  sha,
);
const base =
  "https://api.cloudflare.com/client/v4/accounts/" + account + "/workers";
async function api(path, body, key = token) {
  const form = body instanceof FormData;
  const res = await fetch(base + path, {
    method: path.endsWith("/scripts/" + script) ? "PUT" : "POST",
    headers: {
      Authorization: "Bearer " + key,
      ...(form ? {} : { "Content-Type": "application/json" }),
    },
    body: form ? body : JSON.stringify(body),
    redirect: "error",
  });
  const data = await res.json();
  if (!res.ok || !data.success)
    throw Error(
      `Cloudflare HTTP ${res.status} for ${path}, codes ${data.errors?.map(e => e.code).join(",")}`,
    );
  return data.result;
}
const types = {
  css: "text/css; charset=utf-8",
  js: "application/javascript; charset=utf-8",
  html: "text/html; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  json: "application/json",
  webp: "image/webp",
  mp4: "video/mp4",
  woff2: "font/woff2",
  png: "image/png",
  svg: "image/svg+xml",
  ico: "image/x-icon",
};
const manifest = {},
  blobs = new Map();
for (const file of readdirSync("out", { recursive: true })) {
  const path = "out/" + file;
  if (!statSync(path).isFile()) continue;
  const ext = extname(file).slice(1),
    type = types[ext];
  assert(type && !file.startsWith("."), "Unexpected file " + file);
  const bytes = readFileSync(path);
  const hash = createHash("sha256")
    .update(bytes)
    .update(ext)
    .digest("hex")
    .slice(0, 32);
  manifest["/" + file] = { hash, size: bytes.length };
  blobs.set(hash, new Blob([bytes.toString("base64")], { type }));
}
assert(manifest["/index.html"] && manifest["/404.html"]);
const session = await api("/scripts/" + script + "/assets-upload-session", {
  manifest,
});
let completion = session.buckets.length ? null : session.jwt;
for (const bucket of session.buckets) {
  const form = new FormData();
  for (const hash of bucket) form.append(hash, blobs.get(hash), hash);
  const result = await api("/assets/upload?base64=true", form, session.jwt);
  if (result?.jwt) completion = result.jwt;
}
assert(completion, "Incomplete asset upload");
const metadata = {
  main_module: "worker.mjs",
  compatibility_date: "2026-12-19",
  bindings: [
    { type: "assets", name: "ASSETS" },
    { type: "plain_text", name: "SOURCE_COMMIT", text: sha },
  ],
  assets: {
    jwt: completion,
    config: {
      html_handling: "drop-trailing-slash",
      not_found_handling: "404-page",
      run_worker_first: true,
    },
  },
};
const form = new FormData();
form.append(
  "metadata",
  new Blob([JSON.stringify(metadata)], { type: "application/json" }),
);
form.append(
  "worker.mjs",
  new Blob([readFileSync("cloudflare/worker.mjs")], {
    type: "application/javascript+module",
  }),
  "worker.mjs",
);
const deployed = await api("/scripts/" + script, form);
console.log("Published", script, sha, deployed.id);

const origin = "https://www.higher-standards.com";
async function checkProduction() {
  const release = await fetch(origin + "/.well-known/studio-release.json", {
    redirect: "error",
    signal: AbortSignal.timeout(5000),
    cache: "no-store",
  });
  assert.equal(release.status, 200);
  assert.equal((await release.json()).commit, sha);
  const pages = [
    "/", "/work", "/philosophy",
    ...readdirSync("out/work")
      .filter((file) => file.endsWith(".html"))
      .map((file) => "/work/" + file.slice(0, -5)),
  ];
  await Promise.all(pages.map(async path => {
    const response = await fetch(origin + path, {
      method: "HEAD",
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html/);
  }));
  const image = await fetch(origin + "/projects/letters-with-love/paper.webp", {
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type") ?? "", /^image\/webp/);
  const bytes = Buffer.from(await image.arrayBuffer());
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  const probe = await fetch(origin + "/projects/content-studio/for-the-dog.mp4", {
    headers: { Range: "bytes=0-1" },
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(probe.status, 206);
  assert.match(probe.headers.get("content-type") ?? "", /^video\/mp4/);
  assert.match(probe.headers.get("content-range") ?? "", /^bytes 0-1\/\d+$/);
  assert.equal((await probe.arrayBuffer()).byteLength, 2);
  const apex = await fetch("https://higher-standards.com/work/shh?ref=ci", {
    redirect: "manual",
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(apex.status, 308);
  assert.equal(apex.headers.get("location"), origin + "/work/shh?ref=ci");
}
for (let attempt = 1; ; attempt++) {
  try {
    await checkProduction();
    console.log("Verified public revision, all pages, a WebP and apex redirect", sha);
    break;
  } catch (error) {
    if (attempt >= 12) throw error;
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
}
