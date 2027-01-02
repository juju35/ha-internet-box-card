// Browser test (Chromium through Playwright) of the detail of a day of the outages calendar: opened by a click or the
// keyboard, closed by the same day or its cross, big enough for a finger, inside the card at every
// width, without moving the page. Skipped when Playwright or Chromium is not installed, except in CI, where it must run.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { devices, entities, NOW, states } from "../scripts/mock-states.mjs";
import { source } from "./source.mjs";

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

const DAY = new Date(Date.parse(NOW) - 864e5).toISOString().slice(0, 10);

const open = async (width, language = "en", time_format = "24") => {
  const page = await browser.newPage({ viewport: { width: 700, height: 500 } });
  await page.clock.setFixedTime(new Date(NOW));
  await page.setContent(`<body style="margin:0"><div id="root" style="width:${width}px"></div><p id="out" style="height:900px">elsewhere</p></body>`);
  await page.addScriptTag({ content: source });
  await page.evaluate(
    ({ states, entities, devices, language, time_format, day }) => {
      const el = document.createElement("internet-box-card");
      el.setConfig({ type: "custom:internet-box-card", show_outages: true, outage_check: "sensor.probe", outage_check_max_age: 900 });
      const at = (time) => Date.parse(`${day}T${time}:00Z`) / 1000;
      const callWS = async (msg) => {
        if (msg.type !== "history/history_during_period") return {};
        const from = Date.parse(msg.start_time) / 1000;
        const checks = [];
        for (let t = at("00:00") - 864e3; t * 1000 <= Date.now(); t += 600) if (t < at("18:00") || t > at("20:00")) checks.push({ s: new Date(t * 1000).toISOString(), lu: t });
        return { [msg.entity_ids[0]]: [{ s: "home", lu: from }, { s: "not_home", lu: at("18:30") }, { s: "home", lu: at("18:42") }], "sensor.probe": checks };
      };
      el.hass = { states, entities, devices, language, locale: { language, time_format }, config: { time_zone: "UTC" }, callWS };
      document.getElementById("root").appendChild(el);
      window.card = el;
    },
    { states, entities, devices, language, time_format, day: DAY }
  );
  await page.locator(".cal").waitFor();
  return page;
};
const cell = `.cal [data-day="${Date.parse(DAY)}"]`;

test("a day opens under the calendar and closes, by pointer and keyboard, the page staying put", async (t) => {
  if (skip) return t.skip(skip);
  const page = await open(460);
  const day = page.locator(cell);
  const panel = page.locator(".oday");
  await day.scrollIntoViewIfNeeded();
  const top = async () => [await page.evaluate(() => scrollY), (await day.boundingBox()).y];
  const before = await top();
  await day.click();
  assert.equal(await panel.count(), 1);
  assert.deepEqual(await top(), before, "nothing above the detail moves");
  assert.match(await panel.innerText(), /Outage · 18:30 → 18:42\s*12 min/);
  await day.click();
  assert.equal(await panel.count(), 0, "the same day closes it");
  await day.press("Enter");
  assert.equal(await day.getAttribute("aria-expanded"), "true");
  await page.locator(".oday .close").press("Enter");
  assert.equal(await panel.count(), 0, "the cross closes it");
  assert.ok(await page.evaluate((sel) => window.card.shadowRoot.activeElement === window.card.shadowRoot.querySelector(sel), cell), "the focus goes back to the day");
  await day.click();
  await page.evaluate(() => scrollTo(0, 300 + document.getElementById("out").getBoundingClientRect().top + scrollY - innerHeight));
  const read = () => page.evaluate(() => document.getElementById("out").getBoundingClientRect().top);
  const at = await read();
  await page.mouse.click(20, 480);
  assert.equal(await read(), at, "a tap under the card does not move what is read there");
  await page.close();
});

test("the days fit a finger and the detail stays in the card, at every width", async (t) => {
  if (skip) return t.skip(skip);
  for (const [language, time] of [["en", "24"], ["en", "12"], ["es", "12"], ["bg", "24"], ["el", "12"]]) {
    for (const width of [280, 360, 460, 640]) {
      const page = await open(width, language, time);
      await page.locator(cell).click();
      const r = await page.evaluate((sel) => {
        const root = window.card.shadowRoot;
        const box = root.querySelector(".oday");
        const edge = box.getBoundingClientRect();
        const labels = [...box.querySelectorAll(".axis span")].map((n) => n.getBoundingClientRect());
        return {
          cell: root.querySelector(sel).getBoundingClientRect().height,
          cross: box.querySelector(".close").getBoundingClientRect().width,
          over: [...box.querySelectorAll("*")].filter((n) => !n.closest("svg, .hours") && (n.getBoundingClientRect().right > edge.right + 0.5 || n.getBoundingClientRect().left < edge.left - 0.5)).map((n) => n.className),
          overlap: labels.some((b, i) => i && b.left < labels[i - 1].right),
        };
      }, cell);
      assert.deepEqual(r, { cell: 36, cross: 44, over: [], overlap: false }, `${language} ${time} h ${width}px`);
      await page.close();
    }
  }
});

test("at the end of the page, closing a day or the twelve months keeps the page still; the space left goes as it scrolls up", async (t) => {
  if (skip) return t.skip(skip);
  for (const inner of [false, true]) {
    const page = await open(460);
    await page.evaluate((inner) => {
      document.getElementById("out").style.height = "20px";
      // The card in a box that scrolls, as in a dialog, or in the page itself
      if (inner) document.body.style.cssText = "margin:0;overflow:hidden";
      const box = document.createElement("div");
      box.id = "box";
      if (inner) box.style.cssText = "height:500px;overflow:auto";
      box.append(...document.body.children);
      document.body.append(box);
      window.scroller = inner ? box : document.scrollingElement;
    }, inner);
    await page.locator(".cal").waitFor();
    for (const [button, part] of [[cell, ".oday"], [".fold", ".ybars"]]) {
      const at = `${inner ? "box" : "page"} ${part}`;
      await page.locator(button).click();
      const natural = () => page.evaluate(() => window.card.offsetHeight - window.card.shadowRoot.querySelector("ha-card").offsetHeight);
      const where = () => page.evaluate((sel) => [window.scroller.scrollTop, window.card.shadowRoot.querySelector(sel).getBoundingClientRect().top], button);
      await page.evaluate(() => (window.scroller.scrollTop = 1e6));
      const before = await where();
      await page.evaluate((sel) => window.card.shadowRoot.querySelector(sel).click(), button);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      assert.equal(await page.locator(part).count(), 0, at);
      assert.deepEqual(await where(), before, `${at}: still`);
      const spare = await natural();
      assert.ok(spare > 20, `${at}: ${spare}px kept`);
      // A new state of the box draws the card again: still there
      await page.evaluate(() => window.card._update());
      assert.deepEqual(await where(), before, `${at}: still after a drawing`);
      await page.evaluate(() => (window.scroller.scrollTop -= 15));
      await page.waitForTimeout(60);
      assert.equal(await natural(), spare - 15, `${at}: given back as it scrolls`);
      await page.evaluate(() => (window.scroller.scrollTop -= 400));
      await page.waitForTimeout(60);
      assert.equal(await natural(), 0, `${at}: all given back`);
      assert.equal(await page.evaluate(() => window.card.style.minHeight), "");
    }
    await page.close();
  }
});

test("a click elsewhere leaves the twelve months open", async (t) => {
  if (skip) return t.skip(skip);
  const page = await open(460);
  await page.locator(".fold").click();
  await page.locator("#out").click({ position: { x: 5, y: 5 } });
  assert.equal(await page.locator(".ybars").count(), 1);
  await page.close();
});
