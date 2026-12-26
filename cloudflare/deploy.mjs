// Publish the verified export only. DNS and host bindings are managed separately.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const {
  CLOUDFLARE_ACCOUNT_ID: account,
  CLOUDFLARE_API_TOKEN: token,
  GITHUB_SHA: sha,
} = process.env;
const script = "higher-standards-studio";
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
assert.equal(process.env.GITHUB_REF, "refs/heads/main");
assert.equal(process.env.GITHUB_REPOSITORY, "david-mackay/higherstandards");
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
      "Cloudflare request failed with HTTP " + res.status + " for " + path,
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
