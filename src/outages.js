// ---------------------------------------------------------------------------
// Outages history: the internet link's state history from the recorder, cut into outages, laid on the days of the
// month and the last twelve months, in Home Assistant's time zone.
// ---------------------------------------------------------------------------
import { MODEM_LINK } from "./core.js";
import { parseDate, tzOffset } from "./helpers.js";

// Fetched again every 5 minutes; an outage under 30 minutes is a short one (amber), longer a long one (red). A boot
// of the box within 2 minutes of an outage makes it a restart, not a line cut.
export const OUT_REFRESH = 5 * 60000;
export const OUT_TINY = 5 * 60000;
export const OUT_SHORT = 30 * 60000;
export const OUT_BOOT_SLACK = 2 * 60000;
export const OUT_MONTHS = 12;
// A refresh asks for what came since the last one only, less the time the recorder may take to write a state; the whole
// history is read again once a day. The state lost for longer than an hour within an outage makes two outages.
export const OUT_OVERLAP = 2 * 60000;
export const OUT_WHOLE = 24 * 3600000;
export const OUT_LOST = 3600000;
// The share of the month without a state from which the card says so.
export const OUT_GAP = 0.01;

/** Year, month (0-11) and day of an instant in `tz` (Home Assistant's time zone; the browser's without one). */
export const outParts = (ms, tz) => {
  const off = tz ? tzOffset(tz, ms) : -new Date(ms).getTimezoneOffset();
  const d = new Date(ms + off * 60e3);
  return { y: d.getUTCFullYear(), mo: d.getUTCMonth(), d: d.getUTCDate() };
};

/** Midnight of a calendar day in `tz` (months and days out of range roll over, as with Date.UTC). */
export const outWall = (y, mo, d, tz) => {
  const day = new Date(Date.UTC(y, mo, d)).toISOString().slice(0, 19);
  return tz ? parseDate(day, tz) : new Date(y, mo, d).getTime();
};

/** Whether a state of the link entity means the internet is down: true, false, or null for no value. A WAN or line
 *  binary sensor is down when off, a router tracker when away, a cable modem on its offline states. */
export const outDown = (id, state) => {
  if (state === undefined || state === null || state === "unavailable" || state === "unknown" || state === "") return null;
  const domain = String(id).split(".")[0];
  if (domain === "binary_sensor") return state === "off";
  if (domain === "device_tracker") return state === "not_home";
  if (MODEM_LINK[state]) return MODEM_LINK[state][0] === "crit";
  return state === "off" || state === "offline" || state === "disconnected";
};

/** Time (ms) and state of a history row: the compressed rows of `minimal_response` ({ s, lu | lc } in seconds) or full
 *  states ({ state, last_changed }). */
export const outRow = (r) => {
  const at = r.lu ?? r.lc;
  return { at: at !== undefined ? at * 1000 : Date.parse(r.last_changed ?? r.last_updated), state: r.s ?? r.state };
};

/** The outages of a state history: { start, end, open } in time order (an outage still running ends now, open),
 *  `from`, the first instant the history knows (null without any row), and `unknown`, the periods since then when the
 *  link entity had no value (unavailable, unknown): neither up nor down, left out of the availability. A line down
 *  before and after a short period without a value (Home Assistant restarted) is a single outage. */
export const outSpans = (rows, id, now) => {
  const list = (rows || []).map(outRow).filter((r) => Number.isFinite(r.at)).sort((a, b) => a.at - b.at);
  const spans = [];
  const unknown = [];
  let start = null;
  let blind = null;
  // The outage the state was lost in, taken up again when the line is still down once it is back.
  let lost = null;
  for (const r of list) {
    const down = outDown(id, r.state);
    if (down === null) blind ??= r.at;
    else if (blind !== null) {
      unknown.push({ start: blind, end: r.at });
      if (down && lost && r.at - blind <= OUT_LOST) {
        spans.pop();
        start = lost.start;
      }
      blind = lost = null;
    }
    if (down && start === null) start = r.at;
    else if (!down && start !== null) {
      spans.push({ start, end: r.at, open: false });
      if (down === null) lost = spans.at(-1);
      start = null;
    }
  }
  if (start !== null) spans.push({ start, end: now, open: true });
  if (blind !== null) unknown.push({ start: blind, end: now });
  return { spans, from: list.length ? list[0].at : null, unknown };
};

const OUT_DATE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;
const OUT_NAIVE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/;

// Periods in time order, the overlapping ones joined.
export const outUnion = (periods) => {
  const out = [];
  for (const p of [...periods].sort((a, b) => a.start - b.start)) {
    const top = out.at(-1);
    if (top && p.start <= top.end) top.end = Math.max(top.end, p.end);
    else out.push({ start: p.start, end: p.end });
  }
  return out;
};

/** The seconds of `outage_check_max_age` in ms, 0 without a usable number: the checks are then not looked at. */
export const outAge = (v) => {
  const n = typeof v === "number" || typeof v === "string" ? Number(v) : 0;
  return Number.isFinite(n) && n > 0 ? n * 1000 : 0;
};

/** The periods the successful checks prove the line up, `age` ms from each, from the history of an entity whose state is
 *  the time of the last one (`outage_check`). That time counts, not the one it was written at, which it can't be after; a
 *  state that is no date with a time proves nothing. */
export const outProofs = (rows, tz, age) => {
  // A date without an offset (input_datetime) is in Home Assistant's time zone, looked up once an hour of history.
  const hours = new Map();
  const naive = (s) => {
    const hour = s.slice(0, 13);
    if (!hours.has(hour)) hours.set(hour, parseDate(`${hour}:00`, tz));
    return hours.get(hour) + Date.parse(`${s}Z`) - Date.parse(`${hour}:00Z`);
  };
  const out = [];
  for (const r of rows || []) {
    const { at, state } = outRow(r);
    if (!OUT_DATE.test(state)) continue;
    const s = state.replace(" ", "T");
    const start = Math.min(at, OUT_NAIVE.test(s) ? naive(s) : Date.parse(s));
    if (Number.isFinite(start)) out.push({ start, end: start + age });
  }
  return outUnion(out);
};

/** What the checks (`proofs`) leave of the time online: `unproven`, the periods the link entity says are up without a
 *  recent enough check, and the `unknown` periods with them. Before the first check known, no time online can be proven:
 *  that whole time is unknown, or its outages alone would make the availability; they stay in the outages. */
export const outProve = ({ spans, from, unknown }, proofs, now) => {
  if (from === null) return { unknown, unproven: [] };
  const unproven = [];
  let at = from;
  for (const p of outUnion([...spans, ...unknown, ...proofs, { start: now, end: now }])) {
    if (p.start > at) unproven.push({ start: at, end: Math.min(p.start, now) });
    at = Math.max(at, p.end);
    if (at >= now) break;
  }
  const first = proofs.length ? Math.min(proofs[0].start, now) : now;
  return { unknown: outUnion([...unknown, ...unproven, ...(first > from ? [{ start: from, end: first }] : [])]), unproven };
};

/** A history with what came since `since` added: the recorder's answer starts with the state at that instant, known
 *  already. */
export const outMerge = (rows, more, since) => [...(rows || []).filter((r) => outRow(r).at <= since), ...(more || []).filter((r) => outRow(r).at > since + 1)];

export const OUT_UPDATE_SLACK = 15 * 60000;

/** "update" when the box booted around the outage (`boots`: boot instants in ms) and its firmware changed around it
 *  too (`updates`: instants the installed version changed), "restart" when it only booted, else "line". */
export const outCause = (span, boots, updates = []) => {
  if (!boots.some((b) => b >= span.start - OUT_BOOT_SLACK && b <= span.end + OUT_BOOT_SLACK)) return "line";
  return updates.some((u) => u >= span.start - OUT_UPDATE_SLACK && u <= span.end + OUT_UPDATE_SLACK) ? "update" : "restart";
};

/** The firmware versions of a full history (rows with attributes), each with the instant it came: { at, version }. The
 *  `installed_version` of an update entity, the `firmware_version` of a router tracker, else the state of a firmware
 *  sensor. */
export const outVersions = (rows) => {
  const out = [];
  for (const r of rows || []) {
    const a = r.a ?? r.attributes ?? {};
    const version = a.installed_version ?? a.firmware_version ?? (a.connection_type === undefined ? (r.s ?? r.state) : undefined);
    if (version === undefined || version === null || version === "" || version === "unavailable" || version === "unknown") continue;
    const { at } = outRow(r);
    if (Number.isFinite(at) && version !== out.at(-1)?.version) out.push({ at, version });
  }
  return out;
};

/** The instants a firmware version changed: every version but the first one known. */
export const outUpdates = (versions) => versions.slice(1).map((v) => v.at);

// Time of the periods (outages, or unknown ones) within [a, b). They are in time order and apart: the first one that ends
// after `a` is looked up, a probe can leave thousands of them.
const outWithin = (spans, a, b) => {
  if (b <= a) return 0;
  let i = 0;
  for (let top = spans.length; i < top; ) {
    const mid = (i + top) >> 1;
    if (spans[mid].end > a) top = mid;
    else i = mid + 1;
  }
  let n = 0;
  for (; i < spans.length && spans[i].start < b; i++) n += Math.min(spans[i].end, b) - Math.max(spans[i].start, a);
  return n;
};

// The periods of `list` within [a, b), cut at its ends; `whole` is the length before the cut, the one that gives an outage
// over midnight the same colour as on the calendar.
const outClip = (list, a, b) => list.filter((s) => s.start < b && s.end > a).map((s) => ({ start: Math.max(s.start, a), end: Math.min(s.end, b), whole: s.end - s.start }));

// The periods less the `holes` (in time order and apart).
const outLess = (periods, holes) => {
  const out = [];
  for (const p of periods) {
    let at = p.start;
    for (const h of holes) {
      if (h.end <= at) continue;
      if (h.start >= p.end) break;
      if (h.start > at) out.push({ start: at, end: h.start });
      at = h.end;
    }
    if (at < p.end) out.push({ start: at, end: p.end });
  }
  return out;
};

/** A day (`start`, its midnight) hour by hour: its outages (`down`), its periods online without a recent check
 *  (`unproven`), the ones without data (`lost`: no state, or before the history), and the rest of its time, `up`, until
 *  `until` (now, for today). `end` is the next midnight: 23 or 25 h later on a clock change. */
export const outDay = (start, { spans, from, unknown = [], unproven = [] }, now, tz) => {
  const p = outParts(start, tz);
  const end = outWall(p.y, p.mo, p.d + 1, tz);
  const until = Math.min(end, now);
  const down = outClip(spans, start, until);
  const gaps = outClip(unproven, start, until);
  const before = from === null ? until : Math.min(from, until);
  const blind = outUnion([...outClip(unknown, start, until), ...(before > start ? [{ start, end: before }] : [])]);
  const lost = outLess(blind, outUnion([...down, ...gaps]));
  const sum = (list) => list.reduce((n, s) => n + s.end - s.start, 0);
  return { start, end, until, down, unproven: gaps, lost, up: Math.max(0, until - start - sum(down) - sum(gaps) - sum(lost)) };
};

// Time known to be down within [a, b): the outages, less the periods without a value within them.
const outDownKnown = (spans, unknown, a, b) =>
  outWithin(spans, a, b) - spans.reduce((n, s) => n + outWithin(unknown, Math.max(s.start, a), Math.min(s.end, b)), 0);

// Time within [a, b) the state of the link is known: since the history starts, less the unknown periods.
const outKnown = (from, unknown, a, b) => {
  if (from === null) return 0;
  const start = Math.max(a, from);
  return Math.max(0, b - start - outWithin(unknown, start, b));
};

// The availability over the time known, null when nothing is: nor when outages are all that is known, the whole time online
// being without a recent check (`unproven`), which would read as a line down all along.
const outShare = (known, down, unproven) => (!known || (unproven && down >= known) ? null : Math.max(0, 1 - down / known));

/** The month of `now` day by day: each day's time down and its level (none, tiny, short, long, future, nodata), the
 *  month's availability (over the time the state of the link is known), its outages, the longest one, and today's
 *  index, and the time known and unknown since the history starts. A day without any known state has no data.
 *  `last`: that many days up to today in place of the month. `unproven`: the periods online without a recent check, told
 *  day by day. */
export const outMonth = (spans, from, now, tz, unknown = [], last = 0, unproven = []) => {
  const p = outParts(now, tz);
  const first = last ? p.d - last + 1 : 1;
  const days = [];
  for (let d = first; !last || d <= p.d; d++) {
    const start = outWall(p.y, p.mo, d, tz);
    const own = outParts(start, tz);
    if (!last && own.mo !== p.mo) break;
    const end = outWall(p.y, p.mo, d + 1, tz);
    const down = outWithin(spans, start, Math.min(end, now));
    let level = "none";
    if (start > now) level = "future";
    else if (!down && !outKnown(from, unknown, start, Math.min(end, now)) && start < now) level = "nodata";
    else if (down > 0) {
      // The day's level is its longest outage: under 5 min, under 30 min, longer.
      const top = Math.max(...spans.filter((s) => s.start < end && s.end > start).map((s) => s.end - s.start));
      level = top >= OUT_SHORT ? "long" : top >= OUT_TINY ? "short" : "tiny";
    }
    days.push({ d: own.d, start, down, level, unproven: outWithin(unproven, start, Math.min(end, now)) });
  }
  const start = days[0].start;
  const end = last ? outWall(p.y, p.mo, p.d + 1, tz) : outWall(p.y, p.mo + 1, 1, tz);
  const seen = outKnown(from, unknown, start, now);
  const down = outDownKnown(spans, unknown, start, now);
  const inMonth = spans.filter((s) => s.end > start && s.start < end);
  const longest = inMonth.reduce((a, s) => (!a || s.end - s.start > a.end - a.start ? s : a), null);
  return { days, today: last ? last - 1 : p.d - 1, down: outWithin(spans, start, now), availability: outShare(seen, down, outWithin(unproven, start, now)), count: inMonth.length, longest, start, known: seen, unknown: outWithin(unknown, start, now) };
};

/** The last twelve months, this one last: the time down in each and whether the state of the link is known (or an outage
 *  is) at some point of it, and the availability over the whole time it is known. */
export const outYear = (spans, from, now, tz, unknown = [], unproven = []) => {
  const p = outParts(now, tz);
  const months = [];
  let seen = 0;
  let down = 0;
  for (let k = OUT_MONTHS - 1; k >= 0; k--) {
    const start = outWall(p.y, p.mo - k, 1, tz);
    const end = Math.min(now, outWall(p.y, p.mo - k + 1, 1, tz));
    const known = outKnown(from, unknown, start, end);
    const d = outWithin(spans, start, end);
    const covered = known > 0 || d > 0;
    if (covered) {
      seen += known;
      down += outDownKnown(spans, unknown, start, end);
    }
    months.push({ start, down: d, covered });
  }
  return { months, availability: outShare(seen, down, outWithin(unproven, months[0].start, now)) };
};

/** Start of the history asked for: the first day of the month eleven months ago. */
export const outFrom = (now, tz) => {
  const p = outParts(now, tz);
  return outWall(p.y, p.mo - (OUT_MONTHS - 1), 1, tz);
};
