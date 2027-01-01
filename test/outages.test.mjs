import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const { outDown, outSpans, outMonth, outYear, outCause, outUpdates, outVersions, outMerge, outFrom, outParts, InternetBoxCard } = load("internet-box-card.js", [
  "outUpdates",
  "outVersions",
  "outMerge",
  "outDown",
  "outSpans",
  "outMonth",
  "outYear",
  "outCause",
  "outFrom",
  "outParts",
  "InternetBoxCard",
]);
const json = (v) => JSON.parse(JSON.stringify(v));
const H = 36e5;
const NOW = Date.UTC(2026, 9, 20, 12); // 20 Oct 2026, 12:00 UTC
const row = (ms, s) => ({ s, lu: ms / 1000 });

test("outages: the link's states, a WAN sensor off, a router away, a modem offline", () => {
  assert.equal(outDown("binary_sensor.wan", "off"), true);
  assert.equal(outDown("binary_sensor.wan", "on"), false);
  assert.equal(outDown("device_tracker.box", "not_home"), true);
  assert.equal(outDown("device_tracker.box", "home"), false);
  assert.equal(outDown("sensor.modem", "No Signal"), true);
  assert.equal(outDown("sensor.modem", "Operational"), false);
  assert.equal(outDown("binary_sensor.wan", "unavailable"), null);
});

test("outages: spans from the history (compressed rows), one still running ends now", () => {
  const rows = [row(NOW - 50 * H, "on"), row(NOW - 30 * H, "off"), row(NOW - 29 * H, "on"), row(NOW - 2 * H, "off")];
  const { spans, from } = outSpans(rows, "binary_sensor.wan", NOW);
  assert.equal(from, NOW - 50 * H);
  assert.deepEqual(json(spans), [
    { start: NOW - 30 * H, end: NOW - 29 * H, open: false },
    { start: NOW - 2 * H, end: NOW, open: true },
  ]);
  assert.deepEqual(json(outSpans([], "binary_sensor.wan", NOW)), { spans: [], from: null, unknown: [] });
});

test("outages: the month day by day, in Home Assistant's time zone, its availability over the history", () => {
  const tz = "Pacific/Auckland";
  // 20 Oct 12:00 UTC is 21 Oct 01:00 in Auckland: today is the 21st there.
  assert.equal(outParts(NOW, tz).d, 21);
  const spans = [
    { start: Date.UTC(2026, 9, 2, 10), end: Date.UTC(2026, 9, 2, 10, 47), open: false },
    { start: Date.UTC(2026, 9, 9, 3), end: Date.UTC(2026, 9, 9, 3, 6), open: false },
  ];
  const m = outMonth(spans, Date.UTC(2026, 8, 1), NOW, "UTC");
  assert.equal(m.days.length, 31);
  assert.equal(m.today, 19);
  assert.equal(m.days[1].level, "long", "47 min on the 2nd");
  assert.equal(m.days[8].level, "short", "6 min on the 9th");
  const tiny = outMonth([{ start: Date.UTC(2026, 9, 4, 1), end: Date.UTC(2026, 9, 4, 1, 3), open: false }], Date.UTC(2026, 8, 1), NOW, "UTC");
  assert.equal(tiny.days[3].level, "tiny", "3 min on the 4th");
  assert.equal(m.days[2].level, "none");
  assert.equal(m.days[25].level, "future");
  assert.equal(m.count, 2);
  assert.equal(m.longest.start, spans[0].start);
  const seen = NOW - Date.UTC(2026, 9, 1);
  assert.ok(Math.abs(m.availability - (1 - (53 * 60e3) / seen)) < 1e-9);
  // History from the 10th: the days before have no data, the availability counts from there.
  const late = outMonth([], Date.UTC(2026, 9, 10, 12), NOW, "UTC");
  assert.equal(late.days[5].level, "nodata");
  assert.equal(late.days[11].level, "none");
  assert.equal(late.availability, 1);
});

test("outages: the time without a value is neither up nor down, and left out of the availability", () => {
  const id = "binary_sensor.wan";
  const month = Date.UTC(2026, 9, 1);
  // Known from the 19th at 12:00, 24 h ago: 1 h without a value in the middle (unavailable, then unknown), no outage.
  const rows = [row(NOW - 24 * H, "on"), row(NOW - 5 * H, "unavailable"), row(NOW - 4.5 * H, "unknown"), row(NOW - 4 * H, "on")];
  const a = outSpans(rows, id, NOW);
  assert.deepEqual(json(a), { spans: [], from: NOW - 24 * H, unknown: [{ start: NOW - 5 * H, end: NOW - 4 * H }] });
  assert.equal(outMonth(a.spans, a.from, NOW, "UTC", a.unknown).availability, 1);
  // 1 h down over 23 h known, not over 24 h; an outage ends where the state is lost.
  const b = outSpans([...rows.slice(0, 1), row(NOW - 6 * H, "off"), ...rows.slice(1)], id, NOW);
  assert.deepEqual(json(b.spans), [{ start: NOW - 6 * H, end: NOW - 5 * H, open: false }]);
  assert.ok(Math.abs(outMonth(b.spans, b.from, NOW, "UTC", b.unknown).availability - 22 / 23) < 1e-9);
  assert.ok(Math.abs(outYear(b.spans, b.from, NOW, "UTC", b.unknown).availability - 22 / 23) < 1e-9);
  // Never a value: no availability, no data on any day nor month.
  const c = outSpans([row(Date.UTC(2026, 8, 1), "unknown")], id, NOW);
  assert.deepEqual(json(c.unknown), [{ start: Date.UTC(2026, 8, 1), end: NOW }]);
  const m = outMonth(c.spans, c.from, NOW, "UTC", c.unknown);
  assert.equal(m.availability, null);
  assert.ok(m.days.slice(0, 20).every((d) => d.level === "nodata"));
  assert.equal(m.days[20].level, "future");
  const y = outYear(c.spans, c.from, NOW, "UTC", c.unknown);
  assert.equal(y.availability, null);
  assert.ok(y.months.every((x) => !x.covered));
  // A whole day lost: that day only.
  const d = outSpans([row(month, "on"), row(month + 47 * H, "unavailable"), row(month + 73 * H, "on")], id, NOW);
  const days = outMonth(d.spans, d.from, NOW, "UTC", d.unknown).days;
  assert.deepEqual([days[1].level, days[2].level, days[3].level], ["none", "nodata", "none"]);
});

test("outages: twelve months, the months before the history not covered; the history asked from 11 months back", () => {
  const spans = [{ start: Date.UTC(2026, 7, 14, 9), end: Date.UTC(2026, 7, 14, 11), open: false }];
  const y = outYear(spans, Date.UTC(2026, 5, 1), NOW, "UTC");
  assert.equal(y.months.length, 12);
  assert.equal(y.months[11].start, Date.UTC(2026, 9, 1));
  assert.equal(y.months[9].down, 2 * H, "August");
  assert.equal(y.months[6].covered, false, "May");
  assert.equal(y.months[7].covered, true, "June");
  assert.equal(outFrom(NOW, "UTC"), Date.UTC(2025, 10, 1));
});

test("outages: a boot around an outage makes it a restart", () => {
  const s = { start: 1000e3, end: 1300e3 };
  assert.equal(outCause(s, [1100e3]), "restart");
  assert.equal(outCause(s, [1300e3 + 60e3]), "restart");
  assert.equal(outCause(s, [5000e3]), "line");
  // The firmware changed around the boot: a restart for an update.
  assert.equal(outCause(s, [1100e3], [1250e3]), "update");
  assert.equal(outCause(s, [1100e3], [9000e3]), "restart");
  assert.equal(outCause(s, [5000e3], [1250e3]), "line", "no boot, no restart");
});

const changes = (rows) => outUpdates(outVersions(rows));
test("outages: the firmware changes from an update entity's installed version or a tracker's firmware attribute", () => {
  assert.deepEqual(
    json(
      changes([
        { s: "off", a: { installed_version: "4.13.0" }, lu: 100 },
        { s: "on", a: { installed_version: "4.13.0", latest_version: "4.13.1" }, lu: 200 },
        { s: "off", a: { installed_version: "4.13.1" }, lu: 300 },
      ])
    ),
    [300e3]
  );
  assert.deepEqual(
    json(
      changes([
        { s: "home", a: { connection_type: "ftth", firmware_version: "4.12" }, lu: 10 },
        { s: "unavailable", a: {}, lu: 20 },
        { s: "home", a: { connection_type: "ftth", firmware_version: "4.13" }, lu: 30 },
      ])
    ),
    [30e3]
  );
});

test("outages: the state lost for a moment within an outage: one outage; lost for long, two", () => {
  const id = "binary_sensor.wan";
  const make = (back) => outSpans([row(NOW - 9 * H, "on"), row(NOW - 6 * H, "off"), row(NOW - 5 * H, "unavailable"), row(NOW - 5 * H + back, "off"), row(NOW - 2 * H, "on")], id, NOW);
  const a = make(0.5 * H);
  assert.deepEqual(json(a.spans), [{ start: NOW - 6 * H, end: NOW - 2 * H, open: false }]);
  // 3.5 h known down over 8.5 h known
  assert.ok(Math.abs(outMonth(a.spans, a.from, NOW, "UTC", a.unknown).availability - 5 / 8.5) < 1e-9);
  assert.ok(Math.abs(outYear(a.spans, a.from, NOW, "UTC", a.unknown).availability - 5 / 8.5) < 1e-9);
  assert.equal(make(1.5 * H).spans.length, 2);
  // Back online after the gap, then down again: two
  assert.equal(outSpans([row(NOW - 6 * H, "off"), row(NOW - 5 * H, "unknown"), row(NOW - 4.9 * H, "on"), row(NOW - 4 * H, "off")], id, NOW).spans.length, 2);
  // Still down now
  assert.deepEqual(json(outSpans([row(NOW - 3 * H, "off"), row(NOW - 2 * H, "unavailable"), row(NOW - 1.9 * H, "off")], id, NOW).spans), [{ start: NOW - 3 * H, end: NOW, open: true }]);
});

test("outages: what came since the last answer is added to the history", () => {
  const since = NOW - H;
  const old = [row(NOW - 5 * H, "on"), row(NOW - 0.5 * H, "off")];
  // The answer starts with the state at `since`, known already, and tells the last two minutes again
  assert.deepEqual(json(outMerge(old, [row(since, "on"), row(NOW - 0.5 * H, "off"), row(NOW - 0.2 * H, "on")], since)), [row(NOW - 5 * H, "on"), row(NOW - 0.5 * H, "off"), row(NOW - 0.2 * H, "on")]);
  assert.deepEqual(json(outMerge(old.slice(0, 1), undefined, since)), old.slice(0, 1));
});

const devices = { router: { id: "router", name: "Freebox v9 (r1)", model_id: "fbxgw9-r1", config_entries: ["e"] } };
const entities = {
  "sensor.down": { entity_id: "sensor.down", platform: "freebox", device_id: "router", translation_key: "rate_down" },
  "device_tracker.router": { entity_id: "device_tracker.router", platform: "freebox", device_id: "router" },
};
const hassWith = (calls, rows) => ({
  states: {
    "sensor.down": { entity_id: "sensor.down", state: "100", attributes: { unit_of_measurement: "kB/s" } },
    "device_tracker.router": { entity_id: "device_tracker.router", state: "home", attributes: { connection_type: "ftth" } },
  },
  entities,
  devices,
  language: "en",
  config: { time_zone: "UTC" },
  callWS: async (msg) => {
    calls.push(msg);
    if (msg.type === "history/history_during_period") return { "device_tracker.router": rows };
    return {};
  },
});

test("card: off by default, no history asked; with show_outages, the section, the month on the ground strip", async () => {
  // On the 20th: on the first days of a month, no day of it comes before the history
  class At extends Date {
    constructor(...args) {
      super(...(args.length ? args : [NOW]));
    }
    static now() {
      return NOW;
    }
  }
  const { InternetBoxCard: Card } = load("internet-box-card.js", ["InternetBoxCard"], { Date: At });
  const calls = [];
  const rows = [row(NOW - 400 * H, "home"), row(NOW - 3 * H, "not_home"), row(NOW - 3 * H + 40 * 60e3, "home")];
  const off = new Card();
  off._config = { box: "router" };
  off._hass = hassWith(calls, rows);
  assert.doesNotMatch(off._render(), /class="ground g-month"|data-action="outfold"/);
  assert.equal(calls.filter((c) => c.type === "history/history_during_period").length, 0);

  const el = new Card();
  el._config = { box: "router", show_outages: true, show_history: false };
  el._hass = hassWith(calls, rows);
  el._update = () => {
    el.html = el._render();
  };
  el._update();
  await new Promise((r) => setTimeout(r, 0));
  await new Promise((r) => setTimeout(r, 0));
  const asked = calls.find((c) => c.type === "history/history_during_period");
  assert.deepEqual(json(asked.entity_ids), ["device_tracker.router"]);
  assert.equal(asked.minimal_response, true);
  const html = el.html;
  assert.match(html, /class="ground g-month"/);
  assert.match(html, /class="gm-today"/);
  assert.match(html, /<div class="section-title">.*Outages/);
  assert.match(html, /Availability/);
  assert.match(html, /Last outages/);
  assert.match(html, /Fibre down/, "the line is FTTH");
  assert.match(html, /History kept \d+ days/, "the history starts 400 h ago");
  assert.match(html, /class="nodata"/);
  assert.match(html, /class="fold" data-action="outfold" aria-expanded="false"/);
  assert.doesNotMatch(html, /class="ybars"/, "folded");
  el._outOpen = true;
  el._update();
  assert.match(el.html, /class="ybars"/);
  assert.match(el.html, /aria-expanded="true"/);
});

test("card: the time known and unknown is told, not for a restart; never known, undetermined", async () => {
  const shown = async (rows, config = {}) => {
    const el = new InternetBoxCard();
    el._config = { box: "router", show_outages: true, show_history: false, ...config };
    el._hass = hassWith([], rows);
    el._update = () => {
      el.html = el._render();
    };
    el._update();
    await new Promise((r) => setTimeout(r, 0));
    await new Promise((r) => setTimeout(r, 0));
    return el.html;
  };
  // Minutes, so that the test holds in the first hours of a month too
  const at = (min) => Date.now() - min * 60e3;
  const part = await shown([row(at(20), "home"), row(at(15), "unavailable"), row(at(5), "home")]);
  assert.match(part, /<div class="known">100\.00 % over \d+ min known · \d+ min without data<\/div>/);
  assert.doesNotMatch(await shown([row(at(400), "home"), row(at(5), "unavailable"), row(at(4), "home")]), /class="known"/);
  // Always told with `show_outage_coverage` (#169), a history without a gap included
  const always = { show_outage_coverage: true };
  assert.match(await shown([row(at(400), "home"), row(at(5), "unavailable"), row(at(4), "home")], always), /<div class="known">100\.00 % over [^<]* known · 1 min without data<\/div>/);
  assert.match(await shown([row(at(400), "home")], always), / known · 0 min without data<\/div>/);
  assert.doesNotMatch(await shown([], always), /class="known"/);
  const never = await shown([row(at(20), "unavailable")]);
  assert.match(await shown([row(at(20), "unavailable")], always), /<div class="known">Availability undetermined/);
  assert.match(never, /Undetermined/);
  assert.match(never, /<div class="known">Availability undetermined/);
  assert.doesNotMatch(never, /No outage this month/);
});

test("card: an outage running now is red today and shown as ongoing", async () => {
  const calls = [];
  const rows = [row(Date.now() - 400 * H, "home"), row(Date.now() - 20 * 60e3, "not_home")];
  const el = new InternetBoxCard();
  el._config = { box: "router", show_outages: true, show_history: false };
  el._hass = hassWith(calls, rows);
  el._hass.states["device_tracker.router"].state = "not_home";
  el._update = () => {
    el.html = el._render();
  };
  el._update();
  await new Promise((r) => setTimeout(r, 0));
  await new Promise((r) => setTimeout(r, 0));
  const out = el._outCalc.data;
  assert.equal(out.down, true);
  assert.match(el.html, /Ongoing/);
  const today = out.month.today;
  assert.match(el.html, new RegExp(`<span class="long"[^>]*>${today + 1}<`));
  // The banner: "Offline · 20 min" and "Outage since …" under the title.
  assert.match(el.html, /Offline · 20 min/);
  assert.match(el.html, /Outage since \d\d:\d\d/);
});

test("card: the refresh asks for what came since the last one, the whole history once a day", async () => {
  const start = Date.now();
  const calls = [];
  let rows = [row(start - 400 * H, "home")];
  const el = new InternetBoxCard();
  el._config = { box: "router", show_outages: true, show_history: false };
  el._hass = hassWith(calls, []);
  const callWS = el._hass.callWS;
  el._hass.callWS = async (msg) => (msg.type === "history/history_during_period" ? (calls.push(msg), { "device_tracker.router": rows }) : callWS(msg));
  el._update = () => {
    el.html = el._render();
  };
  const refresh = async () => {
    el._update();
    for (let i = 0; i < 4; i++) await new Promise((r) => setImmediate(r));
    return calls.filter((c) => c.type === "history/history_during_period").at(-1);
  };
  assert.equal(Date.parse((await refresh()).start_time), outFrom(start, "UTC"));
  // Six minutes later
  const later = () => {
    el._outAt -= 6 * 60e3;
    el._outEnd = el._outAt;
    return el._outEnd;
  };
  const end = later();
  rows = [row(end - 2 * 60e3, "home"), row(end + 60e3, "not_home"), row(end + 5 * 60e3, "home")];
  assert.equal(Date.parse((await refresh()).start_time), end - 2 * 60e3);
  assert.deepEqual(json(el._outHist["device_tracker.router"].map((r) => r.s)), ["home", "not_home", "home"]);
  assert.match(el.html, /4 min/);
  later();
  el._outWholeAt -= 25 * H;
  assert.equal(Date.parse((await refresh()).start_time), outFrom(start, "UTC"));
});

test("outage_period: 30_days counts today and the 29 days before it, over a month's end and a clock change (#169)", () => {
  const tz = "Europe/Paris";
  const now = Date.UTC(2026, 10, 3, 12); // 3 November, the clocks changed on 25 October
  const cut = (mo, d, h, min) => ({ start: Date.UTC(2026, mo, d, h), end: Date.UTC(2026, mo, d, h, min), open: false });
  const spans = [cut(9, 4, 12, 50), cut(9, 6, 8, 10), cut(9, 28, 8, 40)];
  const m = outMonth(spans, Date.UTC(2026, 0, 1), now, tz, [{ start: Date.UTC(2026, 9, 20), end: Date.UTC(2026, 9, 20, 5) }], 30);
  assert.equal(m.days.length, 30);
  assert.deepEqual([m.days[0].d, m.days.at(-1).d, m.today], [5, 3, 29]);
  assert.equal(m.start, Date.UTC(2026, 9, 4, 22));
  assert.equal(m.count, 2, "the one of the 4th is out of the period");
  assert.equal(m.down, 50 * 60e3);
  assert.equal(m.unknown, 5 * 36e5);
  assert.equal(m.known, now - m.start - 5 * 36e5);
  assert.ok(!m.days.some((d) => d.level === "future"));
  assert.equal(outMonth(spans, Date.UTC(2026, 0, 1), now, tz).count, 0, "the calendar month forgets them");
});

test("card: the last 30 days name their dates and the total time down (#169)", async () => {
  const shown = async (config, rows) => {
    const el = new InternetBoxCard();
    el._config = { box: "router", show_outages: true, show_history: false, ...config };
    el._hass = hassWith([], rows);
    el._update = () => {
      el.html = el._render();
    };
    el._update();
    await new Promise((r) => setTimeout(r, 0));
    await new Promise((r) => setTimeout(r, 0));
    return el.html;
  };
  const at = (min) => Date.now() - min * 60e3;
  const cut = [row(at(60 * 24 * 40), "home"), row(at(60 * 24 * 20), "not_home"), row(at(60 * 24 * 20 - 42), "home")];
  const html = await shown({ outage_period: "30_days" }, cut);
  assert.match(html, /<div class="out-sub">[A-Z][a-z]{2} \d+ – [A-Z][a-z]{2} \d+<\/div>/);
  assert.match(html, /<div class="v ">1<\/div><div class="s">42 min in total<\/div>/);
  assert.equal(html.match(/<div class="cal"[\s\S]*?<\/div>/)[0].match(/<span/g).length, 30);
  assert.match(await shown({ outage_period: "30_days" }, [row(at(60 * 24 * 40), "home")]), /No outage in the last 30 days/);
  assert.doesNotMatch(await shown({}, cut), /in total/);
});
