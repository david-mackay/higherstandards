import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const root = process.env.STUDIO_EXPORT === "1" ? "out" : ".next/server/app";
const screens = {
  graider: ["check", "feedback", "class"],
  "letters-with-love": [
    "paper",
    "ember",
    "journey",
    "garnet",
    "gold",
    "pine",
    "iris",
  ],
  shh: ["pizza", "decks", "score"],
  "mackay-poker-club": ["table", "home", "sizing"],
  "abc-fast-or-slow": ["home", "play", "vote"],
};
const sources = {
  "expo-audio": "david-mackay/expo-two-way-audio-upsampled",
  "liquidity-monitoring": "david-mackay/pool-monitor",
};
const slugs = [
  ...Object.keys(screens),
  "content-studio",
  ...Object.keys(sources),
];
const read = (path) => readFileSync(join(root, path + ".html"), "utf8");
assert.deepEqual(
  readdirSync(join(root, "work"))
    .filter((f) => f.endsWith(".html"))
    .sort(),
  slugs.map((s) => s + ".html").sort(),
);
for (const path of [
  "index",
  "work",
  "philosophy",
  ...slugs.map((x) => "work/" + x),
]) {
  const html = read(path);
  assert.equal(
    html.includes("data-home-intro="),
    path === "index",
    path + " intro scope",
  );
  const mailLinks = [...html.matchAll(/href="mailto:([^"]+)"/g)];
  assert(
    mailLinks.length > 0 &&
      mailLinks.every(
        ([, address]) => address === "hello@higher-standards.com",
      ),
    path + " should link to the studio mailbox",
  );
  assert(
    !/screenshots coming soon|Letters with Love/i.test(html),
    path + " contains stale copy",
  );
  if (path === "index" || path === "work")
    for (const s of slugs) {
      assert(html.includes('href="/work/' + s + '"'), path + " missing " + s);
      if (screens[s])
        assert(
          html.includes("/projects/" + s + "/" + screens[s][0] + ".webp"),
          path + " missing preview " + s,
        );
    }
}
// The homepage uses the letter outlines inside the standalone mailbox logo.
const brandRoot = process.env.STUDIO_EXPORT === "1" ? root : "src/app";
const mark = readFileSync(join(brandRoot, "icon.svg"), "utf8");
assert.match(mark, /<path id="hs"/);
assert.match(read("index"), /href="\/icon\.svg#hs"/);
assert.match(read("index"), /rel="apple-touch-icon" href="\/apple-icon\.png/);
assert.equal(
  readFileSync(join(brandRoot, "apple-icon.png")).toString("ascii", 1, 4),
  "PNG",
);
for (const [slug, names] of Object.entries(screens)) {
  const html = read("work/" + slug);
  assert(html.includes("Next screen") && html.includes("Previous screen"));
  for (const name of names) {
    const src = "/projects/" + slug + "/" + name + ".webp";
    assert(html.includes(src), src + " missing from page data");
    const bytes = readFileSync("public" + src);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    assert(bytes.length < 125000, src + " larger than expected");
  }
}
assert(read("work/shh").includes("Pepperoni"));
assert(read("work/mackay-poker-club").includes("poker-chips-kappa.vercel.app"));
assert(
  read("work/abc-fast-or-slow").includes(
    "abc-fast-or-slow.pilot-47924eab.workers.dev",
  ),
);
for (const [slug, repo] of Object.entries(sources))
  assert(read("work/" + slug).includes("https://github.com/" + repo));
assert.match(
  read("index"),
  /Software should know what it(?:&#x27;|')s for\.<\/h1>/,
);
assert(read("work/graider").includes("6790534044"));
assert(read("work/letters-with-love").includes("6779045724"));
const studio = read("work/content-studio");
assert(studio.includes("Blender Cycles") && studio.includes("Unreal Engine"));
const movie = "/projects/content-studio/for-the-dog.mp4";
assert(studio.includes(`src="${movie}"`) && studio.includes('preload="none"'));
const film = readFileSync("public" + movie);
assert.equal(film.toString("ascii", 4, 8), "ftyp");
assert(film.length < 4_000_000, "ContentStudio preview is too large");
for (const name of ["whole", "corner", "eli", "june"]) {
  const src = "/projects/content-studio/" + name + ".webp";
  const image = readFileSync("public" + src);
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
  assert(image.length < 125_000);
  if (name !== "june") assert(studio.includes(src));
  if (name !== "whole") {
    for (const path of ["index", "work"]) {
      assert(read(path).includes(src));
      assert(!read(path).includes("<video"), "Keep video off the gallery");
    }
  }
}
console.log(
  "Verified projects, navigation, imagery, download links, HS branding and studio email links.",
);
