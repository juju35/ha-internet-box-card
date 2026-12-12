// Browser test (Chromium through Playwright): the card does not move the dashboard. A state change of an entity the
// card does not show writes nothing in its shadow DOM; a change of its own entities patches it in place (no node
// replaced, its pictures and icons kept) and its height stays the same on every animation frame, so the sections
// grid never reflows under the user. Skipped when Playwright or Chromium is not installed, except in CI, where it
// must run. CHROMIUM_PATH points to a local Chromium if needed.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { devices, entities, NOW, states } from "../scripts/mock-states.mjs";
import { source } from "./source.mjs";
const src = source;

let browser;
let skip = false;
before(async () => {
  try {
    const { chromium } = await import("playwright");
    browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  } catch (err) {
    if (process.env.CI) throw err;
    skip = `Chromium not available: ${err.message.split("\n")[0]}`;
  }
});
after(() => browser?.close());

// Like Home Assistant's <ha-card> (a Lit element): its content shows from its first update only, a microtask after it
// is connected (hasUpdated / updateComplete as Lit's), so whatever is measured before that is 0 px wide.
const HA_CARD = `customElements.define("ha-card", class extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }).innerHTML = "<style>:host{display:block;overflow:hidden}</style>"; }
  connectedCallback() {
    if (this.updateComplete) return;
    this.hasUpdated = false;
    this.updateComplete = Promise.resolve().then(() => { this.shadowRoot.appendChild(document.createElement("slot")); this.hasUpdated = true; return true; });
  }
});`;
const STUBS = HA_CARD;
const HASS = () => ({ states, entities, devices, language: "en", config: { time_zone: "UTC" } });

// Mounts the card, then sends 20 hass updates (even: an unrelated entity, odd: the card's own entities, through
// `mutate`) and records the card's height on every frame and the shadow DOM's mutations of each kind of update.
const probe = async (tag, config, width) => {
  const page = await browser.newPage({ viewport: { width: 800, height: 1400 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // The mock box booted at a fixed date before NOW: on the real clock, the uptime shown ("10 d 12 h") turned to the
  // next hour whenever the 20 updates below (61 s each) crossed it, a real write on an "unrelated" update. A fixed
  // clock 30 min before NOW keeps the whole run within one hour of uptime (12 h 19 min to 12 h 40 min).
  await page.clock.setFixedTime(new Date(Date.parse(NOW) - CLOCK_BEFORE_NOW));
  await page.setContent(`<!doctype html><body style="margin:0"><div id="root" style="width:${width}px"></div></body>`);
  if (STUBS) await page.addScriptTag({ content: STUBS });
  await page.addScriptTag({ content: src });
  const r = await page.evaluate(
    async ({ tag, config, hass, mutate }) => {
      const frames = (n) => new Promise((done) => { const f = (k) => (k ? requestAnimationFrame(() => f(k - 1)) : done()); f(n); });
      const el = document.createElement(tag);
      el.setConfig({ type: `custom:${tag}`, ...config });
      hass.callWS = () => new Promise(() => {});
      hass.callService = async () => {};
      el.hass = hass;
      document.getElementById("root").appendChild(el);
      // The height and the status pill's place on each of the first frames, then once settled: the same.
      const look = () => `${Math.round(el.getBoundingClientRect().height)} ${[...el.shadowRoot.querySelectorAll(".header, .header .titles")].map((t) => t.className).join("|")}`;
      const first = new Set();
      for (let k = 0; k < 6; k++) {
        await frames(1);
        first.add(look());
      }
      await new Promise((done) => setTimeout(done, 300));
      await frames(3);
      const settled = look();
      const step = new Function("states", "i", mutate);
      const counts = { unrelated: 0, removed: 0 };
      let kind = "unrelated";
      const count = (list) => {
        for (const m of list) {
          if (kind === "unrelated") counts.unrelated++;
          else if (m.type === "childList") counts.removed += [...m.removedNodes].filter((n) => n.nodeType === 1).length;
        }
      };
      const mo = new MutationObserver(count);
      const media = [...el.shadowRoot.querySelectorAll("img, svg")];
      mo.observe(el.shadowRoot, { subtree: true, childList: true, attributes: true, characterData: true });
      const heights = new Set();
      let run = true;
      const tick = () => {
        heights.add(Math.round(el.getBoundingClientRect().height));
        if (run) requestAnimationFrame(tick);
      };
      tick();
      // The clock crosses a minute on every update: the uptime's minute tick must not write either when it changes
      // nothing shown.
      const realNow = Date.now;
      let offset = 0;
      Date.now = () => realNow() + offset;
      let h = hass;
      for (let i = 0; i < 20; i++) {
        kind = i % 2 ? "related" : "unrelated";
        const states = { ...h.states };
        if (kind === "unrelated") states["sensor.layout_probe"] = { entity_id: "sensor.layout_probe", state: String(i), attributes: {} };
        else step(states, i);
        h = { ...h, states };
        offset += 61e3;
        el.hass = h;
        count(mo.takeRecords());
        await frames(2);
      }
      run = false;
      mo.disconnect();
      Date.now = realNow;
      return { ...counts, first: [...first], settled, heights: [...heights], mediaKept: media.every((n) => n.isConnected), media: media.length };
    },
    { tag, config, hass: HASS(), mutate: MUTATE }
  );
  await page.close();
  return { ...r, errors };
};

const CLOCK_BEFORE_NOW = 30 * 60e3;

const MUTATE = `const set = (id, v) => (states[id] = { ...states[id], state: String(v) });
set("sensor.freebox_download_speed", 1000 + ((i * 7919) % 90000));
set("sensor.freebox_upload_speed", 100 + ((i * 3571) % 9000));
set("sensor.freebox_temperature_cpu_0", 50 + (i % 9));`;

const LONG = { name: "Freebox Ultra of the main living room" };
const CASES = [["internet-box-mini-card", {}, 260], ["internet-box-mini-card", {}, 480], ["internet-box-card", {}, 300], ["internet-box-card", {}, 480]];
// At 300 px the pill goes under the title, at 400 px it stays beside it (a long name: under it at both widths).
for (const tag of ["internet-box-mini-card", "internet-box-card"]) for (const width of [300, 400]) CASES.push([tag, {}, width], [tag, LONG, width]);
for (const [tag, config, width] of CASES) {
  test(`${tag}${config === LONG ? " (long name)" : ""} at ${width} px: pill placed from the first frame, no write on unrelated updates, patched in place, constant height`, async (t) => {
    if (skip) return t.skip(skip);
    const r = await probe(tag, config, width);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.first, [r.settled], "the first frames show the pill where it settles, at the same height");
    assert.equal(r.unrelated, 0, "an unrelated state change writes nothing");
    assert.equal(r.removed, 0, "no element replaced by an update of the card's own entities");
    assert.ok(r.media > 0 && r.mediaKept, "the pictures and icons are kept");
    assert.equal(r.heights.length, 1, `one height on every frame, got ${r.heights}`);
  });
}
