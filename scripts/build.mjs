// Bundles the ES modules of src/ (entry src/index.js, assembled by scripts/bundle.mjs) into the single HACS file dist/internet-box-card.js,
// inlining the operator logos (Free, Orange, SFR, Bbox) so the card needs no extra resource. The other providers'
// logos ("__IMG_FILE:<file>__") are inlined from images/<file> when that file is there, else left out (empty: the
// header then shows the connection icon without a logo badge).
// Usage: node scripts/build.mjs  (dist/ is not committed: CI and the release workflow build it)
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { splitDist } from "./i18n-split.mjs";
import { bundle } from "./bundle.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const pkg = JSON.parse(readFileSync(`${root}package.json`, "utf8"));
// An SVG as text rather than base64, a third longer and hardly compressed on its way to the browser. Escaped for the
// double-quoted string and the src="…" it goes through.
const dataUri = (file) => {
  const svg = readFileSync(`${root}images/${file}`, "utf8").trim();
  if (/[\\`]/.test(svg)) throw new Error(`images/${file}: a backslash or a backquote cannot be inlined`);
  return `data:image/svg+xml,${svg.replace(/%/g, "%25").replace(/#/g, "%23").replace(/&/g, "%26").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/'/g, "%27").replace(/"/g, "'").replace(/\s+/g, " ")}`;
};

const out = bundle("src/index.js")
  .replace("__VERSION__", pkg.version)
  .replace("__IMG_LOGO__", () => dataUri("free.svg"))
  .replace("__IMG_ORANGE__", () => dataUri("orange.svg"))
  .replace("__IMG_SFR__", () => dataUri("sfr.svg"))
  .replace("__IMG_BBOX__", () => dataUri("bbox.svg"))
  .replace(/__IMG_FILE:([\w.-]+)__/g, (_, file) => (existsSync(`${root}images/${file}`) ? dataUri(file) : ""));

mkdirSync(`${root}dist`, { recursive: true });
writeFileSync(`${root}dist/internet-box-card.js`, out);
console.log(`Built dist/internet-box-card.js (${(out.length / 1024).toFixed(1)} KB)`);

// Translations: English stays in the bundle, each other language goes to dist/internet-box-card.i18n.<lang>.js,
// fetched when a card needs it (scripts/i18n-split.mjs).
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) splitDist(`${root}dist`, "internet-box-card.js", { version: pkg.version });
