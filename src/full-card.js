// ---------------------------------------------------------------------------
// Full card
// ---------------------------------------------------------------------------
import { ICONS } from "./core.js";
import { esc, fmtRate, fmtUptime, lineOf, noValue, num, numLang, svgIcon, temperature, toBps, tzOffset } from "./helpers.js";
import { boxFor, brandOf, discoverSpeedtest, listBoxes, partitionLabel, shortName } from "./entity-discovery.js";
import { OUT_GAP, OUT_SHORT, OUT_TINY, outDay, outUnion } from "./outages.js";
import { BANNER_STYLE, BASE_STYLE, InternetBoxBase, watchOutside } from "./shared-styles.js";

export const ring = (pct) => {
  const r = 26;
  const c = 2 * Math.PI * r;
  const p = pct === null ? 0 : Math.max(0, Math.min(100, pct));
  return `<svg class="ring" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="${r}" class="track"/>
    <circle cx="32" cy="32" r="${r}" class="value" stroke-dasharray="${((p / 100) * c).toFixed(1)} ${c.toFixed(1)}"/>
  </svg>`;
};

export const FULL_STYLE = `
  .content { padding: 0 12px 12px; display: flex; flex-direction: column; gap: 12px; }
  .section-title { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; text-transform: uppercase;
                   letter-spacing: .04em; color: var(--secondary-text-color); margin-bottom: 6px; }
  .section-title .icon { width: 16px; height: 16px; }
  .grid2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
  @container (max-width: 260px) { .grid2 { grid-template-columns: minmax(0, 1fr); } }
  .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 6px; }
  .facts { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 12px; margin-top: 6px; }
  .facts > span { display: inline-flex; align-items: center; gap: 4px; min-width: 0; }
  .facts .icon { width: 14px; height: 14px; color: var(--secondary-text-color); }
  .facts .speedtest-fact > span { display: inline-flex; align-items: center; gap: 4px; }
  .facts .run { display: grid; place-items: center; width: 20px; height: 20px; padding: 0; margin-left: 2px; box-sizing: border-box;
    border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent); border-radius: 50%; cursor: pointer;
    background: transparent; color: inherit; }
  .facts .run:hover:not([aria-disabled]) { background: color-mix(in srgb, var(--ibc-accent) 8%, transparent); border-color: color-mix(in srgb, var(--ibc-accent) 40%, transparent); }
  .facts .run[aria-disabled] { cursor: progress; }
  .gauges { display: grid; grid-template-columns: repeat(auto-fit, minmax(68px, 1fr)); gap: 6px; }
  .gauge { display: flex; flex-direction: column; align-items: center; position: relative; }
  .gauge .val .icon { width: 12px; height: 12px; }
  .ring { width: 52px; height: 52px; transform: rotate(-90deg); }
  .ring circle { fill: none; stroke-width: 6; }
  .ring .track { stroke: var(--divider-color, rgba(127,127,127,.25)); }
  .ring .value { stroke: var(--c, var(--ibc-accent)); stroke-linecap: round; transition: stroke-dasharray .6s ease; }
  .gauge .val { position: absolute; top: 0; height: 52px; display: flex; align-items: center; justify-content: center; }
  .gauge .val b { font-size: 14px; font-weight: 500; }
  .gauge .lbl { font-size: 12px; color: var(--secondary-text-color); margin-top: 0; text-align: center; white-space: nowrap;
                overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  .fans { margin-top: 8px; gap: 6px; }
  .part { margin-bottom: 8px; display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 8px; align-items: center; }
  .part .row { grid-column: 1; grid-row: 1; }
  .part:last-child { margin-bottom: 0; }
  .row { display: flex; align-items: center; gap: 8px; font-size: 13px; }
  /* The partition name is the row's identifier: it keeps 5em, the disk model gives way (ellipsis). */
  .row .grow { flex: 1 1 auto; min-width: 5em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row .muted { flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .part .bar { margin: 4px 0 0; grid-column: 1 / -1; grid-row: 2; }
  .part .detail { font-size: 11px; color: var(--secondary-text-color); display: flex; justify-content: flex-end; grid-column: 2; grid-row: 1; gap: 8px; }
  /* Narrow card: used / free under the bar, so the partition name keeps the whole first line. */
  @container (max-width: 300px) {
    .part .row { grid-column: 1 / -1; }
    .part .detail { grid-column: 1 / -1; grid-row: 3; justify-content: space-between; margin-top: 2px; }
  }
  .tile.svc { --c: var(--secondary-text-color); }
  .tile.svc.ok { --c: var(--ibc-ok); } .tile.svc.warn { --c: var(--ibc-warn); }
  .tiles.svc-row { display: flex; flex-wrap: wrap; }
  .tiles.svc-row .tile { flex: 1 1 auto; }
  .tile:has(.reset, .toggle) { padding-right: 6px; }
  .tile .toggle { margin-left: auto; }
  .tile:has(.reset) .v { overflow: hidden; text-overflow: ellipsis; }
  /* No filled button (ha-* charter): an outline on a see-through face, the icon in the tile's color. */
  .tile .reset { margin-left: auto; flex: none; display: grid; place-items: center; width: 22px; height: 22px; padding: 0; box-sizing: border-box;
    border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent); border-radius: 50%; cursor: pointer;
    color: color-mix(in srgb, var(--c) 60%, var(--primary-text-color)); background: transparent; }
  .tile .reset:hover { background: color-mix(in srgb, var(--c) 8%, transparent); border-color: color-mix(in srgb, var(--c) 40%, transparent); }
  .tile .reset .icon { width: 14px; height: 14px; }
  /* Outages: three figures, the month's calendar (a day's colour: its outages), the last ones, the twelve months. */
  .out-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .out-tiles .tile { flex-direction: column; align-items: flex-start; gap: 0; padding: 8px 10px; min-height: 0; }
  .out-tiles .k, .out-tiles .s { font-size: 11px; color: var(--secondary-text-color); }
  .out-tiles .s { margin-top: 1px; }
  .out-tiles .v { font-size: 15px; font-weight: 700; white-space: nowrap; }
  .out-tiles .v.ok { color: color-mix(in srgb, var(--ibc-ok) 78%, var(--primary-text-color)); }
  .out-tiles .v.warn { color: color-mix(in srgb, var(--ibc-warn) 78%, var(--primary-text-color)); }
  .out-tiles .v.crit { color: color-mix(in srgb, var(--ibc-crit) 85%, var(--primary-text-color)); }
  .out-sub { margin: 14px 2px 8px; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--secondary-text-color); }
  /* The month: a pastel tile a day, the same in both themes (the mock-up's palette). */
  .cal { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
  /* 36 px high: a day with something to tell is a button, for a finger too. */
  .cal > * { height: 36px; border-radius: 6px; display: grid; place-items: center; font-size: 12px; color: #37404d; background: #eef1f6; }
  .cal button { position: relative; overflow: hidden; margin: 0; padding: 0; border: 0; font-family: inherit; cursor: pointer; }
  .cal button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
  .cal button[aria-expanded="true"] { box-shadow: 0 0 0 2px var(--ha-card-background, var(--card-background-color, #fff)), 0 0 0 4px var(--primary-text-color); }
  /* Time online without a recent check: a hatched strip at the foot of the day. */
  .cal .gap::after { content: ""; position: absolute; inset: auto 0 0; height: 8px; }
  .cal .gap::after, .legend .gap { background: repeating-linear-gradient(135deg, #6f7889 0 2px, #eef1f6 2px 5px); }
  .legend i.gap { width: 14px; border-radius: 2px; }
  .cal .none, .legend .none { background: #dcefe2; } .cal .tiny, .legend .tiny { background: #f3d9a6; }
  .cal .short, .legend .short { background: #f0b38a; } .cal .long, .legend .long { background: #e08585; }
  .legend { display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 6px; font-size: 11px; color: var(--secondary-text-color); }
  .legend span { display: inline-flex; align-items: center; gap: 6px; }
  .legend i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex: none; }
  /* No data (older than the recorder keeps): greyed, hatched, apart from the days to come. */
  .cal .nodata, .legend .nodata { background: repeating-linear-gradient(135deg, #e3e6eb 0 3px, #eef1f6 3px 6px); }
  .cal .nodata { color: #5d6472; }
  /* The days to come follow the theme, quieter than the days told. */
  .cal .future { color: var(--secondary-text-color); background: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
  /* A day's detail: its 24 hours on a bar, then a line a period. */
  .oday { --down: #e8894a; --hatch: repeating-linear-gradient(135deg, color-mix(in srgb, var(--primary-text-color) 55%, transparent) 0 2px, color-mix(in srgb, var(--primary-text-color) 14%, transparent) 2px 6px);
          --up: color-mix(in srgb, var(--ibc-ok) 55%, var(--ha-card-background, var(--card-background-color, #fff))); --lost: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          margin-top: 10px; padding: 8px 12px 10px; border-radius: 10px; background: var(--secondary-background-color); font-size: 12.5px; }
  .oday .down.crit { --down: #d65c5c; }
  .oday .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; font-weight: 600; }
  .oday .close { flex: none; display: grid; place-items: center; width: 44px; height: 44px; margin: -6px -12px -6px 0; padding: 0; border: 0; background: none; color: var(--secondary-text-color); cursor: pointer; }
  .oday .close:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: -8px; border-radius: 14px; }
  .oday .close .icon { width: 18px; height: 18px; }
  .oday .hours { position: relative; height: 18px; margin-top: 4px; border-radius: 5px; overflow: hidden; background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .oday .hours i { position: absolute; top: 0; bottom: 0; min-width: 3px; }
  .oday .up { background: var(--up); } .oday .lost { background: var(--lost); }
  .oday .gap { background: var(--hatch), var(--secondary-background-color); } .oday .down { background: var(--down); }
  .oday .axis { position: relative; height: 15px; margin-top: 3px; font-size: 11px; color: var(--secondary-text-color); }
  .oday .axis span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
  .oday .axis span:first-child { transform: none; } .oday .axis span:last-child { transform: translateX(-100%); }
  .oday .line { display: flex; align-items: baseline; gap: 8px; margin-top: 5px; }
  .oday .line i { flex: none; width: 12px; height: 12px; border-radius: 3px; align-self: center; }
  .oday .line .what { flex: 1; min-width: 0; } .oday .line .what span { color: var(--secondary-text-color); }
  .oday .line b { white-space: nowrap; }
  .kept { margin-top: 4px; font-size: 11px; color: var(--secondary-text-color); opacity: .8; }
  .known { margin: 6px 2px 0; font-size: 11px; overflow-wrap: anywhere; color: var(--secondary-text-color); }
  .outs .row { gap: 10px; padding: 7px 2px; border-bottom: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent); }
  .outs .row.crit { --c: #cc3b3b; } .outs .row.warn { --c: #c27400; }
  .outs .badge { width: 30px; height: 30px; border-radius: 50%; flex: none; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 16%, transparent); }
  .outs .badge .icon { width: 17px; height: 17px; color: var(--c); }
  .outs .when { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .outs .when > span { font-weight: 600; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .outs .when small { font-size: 11.5px; color: var(--secondary-text-color); }
  .outs .dur { font-weight: 700; font-size: 13px; color: var(--c); white-space: nowrap; }
  .fold { all: unset; display: flex; align-items: center; gap: 4px; width: 100%; box-sizing: border-box; cursor: pointer; margin-top: 12px;
          font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--secondary-text-color); }
  .fold:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
  .fold .icon { width: 18px; height: 18px; color: #7a818e; transform: rotate(-90deg); transition: transform .2s ease; }
  .fold[aria-expanded="true"] .icon { transform: none; }
  .fold .end { margin-left: auto; text-transform: none; letter-spacing: 0; font-weight: 400; font-size: 12px; }
  @media (prefers-reduced-motion: reduce) { .fold .icon { transition: none; } }
  .ybars { display: flex; gap: 4px; margin-top: 8px; }
  .ybars > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }
  .ybars b { width: 100%; height: 46px; display: flex; align-items: flex-end; }
  .ybars i { width: 100%; border-radius: 4px 4px 2px 2px; background: color-mix(in srgb, #cc3b3b 40%, transparent); }
  .ybars .now i { background: #cc3b3b; }
  .ybars .nodata i { background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
  .ybars span { font-size: 10.5px; color: var(--secondary-text-color); }
  .spin { animation: spin 1.6s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .spin { animation: none; } .ring .value { transition: none; } }
  /* Full card only (and the zoomed mini, which uses this style): its header also carries the status pill and the
     restart button, so on a narrow card the box picture gets smaller to leave room for the title, then is hidden.
     The compact mini keeps its full-size picture (MINI_STYLE). */
  @container (max-width: 460px) { .box { height: 38px; } }
  @container (max-width: 380px) { .box { height: 32px; } }
  /* Up to 340 px (9 to 12 columns of a phone section) the title, the status pill under it and the restart button
     need the whole header: with the picture the title block would be narrower than the whole pill text (up to
     135 px, "Fuera de línea · FTTH"). */
  @container (max-width: 340px) { .box-link { display: none; } }
  /* At 6 columns of a narrow section: the dot goes to the subtitle line, the title takes the whole first line. */
  @container (max-width: 200px) {
    .titles > .name { grid-column: 1 / -1; }
    .titles > .chip.status { grid-row: 2; }
    /* The zoomed mini card has both the restart and the detail buttons: the logo gives them its place. */
    .header:has(.zoom) .logo-link { display: none; }
  }
`;

export class InternetBoxCard extends InternetBoxBase {
  static getConfigElement() {
    return document.createElement("internet-box-card-editor");
  }

  static getStubConfig(hass) {
    const box = hass ? listBoxes(hass)[0] : null;
    return box ? { box: box.value } : {};
  }

  getCardSize() {
    return 7;
  }

  // Below 9 columns (about 240 px in a narrow section) the full card's tiles and gauges no longer fit.
  getGridOptions() {
    return { columns: 12, min_columns: 9 };
  }

  _render() {
    const box = boxFor(this._hass, this._config);
    if (!box.id) return this._noBox();
    const c = this._config;
    const parts = [];
    if (c.show_network !== false) parts.push(this._network(box));
    if (c.show_outages) parts.push(this._outagesSection(box));
    if (c.show_system !== false) parts.push(this._system(box));
    if (c.show_storage !== false) parts.push(this._storage(box));
    if (c.show_services !== false) parts.push(this._services(box));
    // With the illustrated banner, the header chips open the content.
    if (c.illustration !== false) parts.unshift(this._chips(box));
    return `<style>${BASE_STYLE}${FULL_STYLE}${c.illustration !== false ? BANNER_STYLE : ""}</style>
      <ha-card style="--ibc-red:${brandOf(box, this._config).color}">
        ${this._header(box, true)}
        <div class="content">${parts.filter(Boolean).join("")}</div>
      </ha-card>`;
  }

  _network(box) {
    const sc = box.scalars;
    const rates = sc.rate_down || sc.rate_up || sc.sync_down || sc.sync_up;
    const router = this._s(sc.router);
    const facts = [];
    // Public IP: the router tracker's attributes (Freebox), else the integration's external IP sensors.
    const ip4 = this._s(sc.ip);
    const ip6 = this._s(sc.ip6);
    const ip = router?.attributes?.IPv4
      ? { entity: router.entity_id, v4: router.attributes.IPv4, v6: router.attributes.IPv6 }
      : ip4 && !noValue(ip4)
        ? { entity: ip4.entity_id, v4: ip4.state, v6: ip6 && !noValue(ip6) ? ip6.state : "" }
        : null;
    if (ip)
      facts.push(
        `<span class="clickable" role="button" tabindex="0" data-entity="${ip.entity}" title="${esc(ip.v6 || "")}">${svgIcon(ICONS.ip)}${esc(ip.v4)}</span>`
      );
    const up = this._uptime(router, box);
    if (up !== null)
      facts.push(
        `<span class="clickable" role="button" tabindex="0" data-entity="${this._uptimeEntity(router, box)}">${svgIcon(ICONS.timer)}${this._t("uptime")} ${fmtUptime(
          up,
          this._hass,
          this._config
        )}</span>`
      );
    const sp = this._config.show_speedtest !== false ? discoverSpeedtest(this._hass, this._config) : null;
    if (sp) {
      const dl = this._s(sp.download);
      const ul = this._s(sp.upload);
      const ping = Number.parseFloat(this._s(sp.ping)?.state);
      const parts = [
        dl ? `↓ ${fmtRate(toBps(dl), this._hass, this._config)}` : "",
        ul ? `↑ ${fmtRate(toBps(ul), this._hass, this._config)}` : "",
        Number.isFinite(ping) ? `${Math.round(ping)} ms` : "",
      ].filter(Boolean);
      const when = (dl || ul)?.last_changed;
      facts.push(
        `<span class="speedtest-fact"><span class="clickable speedtest" role="button" tabindex="0" data-entity="${sp.download || sp.upload}" title="${esc(
          `${this._t("speedtest")}${when ? ` · ${new Date(when).toLocaleString(numLang(this._hass, this._config))}` : ""}`
        )}">${svgIcon(ICONS.speedtest)}${esc(parts.join(" · "))}</span>${this._speedtestButton(sp)}</span>`
      );
    }
    // Without any rate or sync sensor, the IP address and the uptime are still shown.
    if (!rates && !facts.length) return "";
    const hist = !rates || this._config.show_history === false ? null : this._history([sc.rate_down, sc.rate_up].filter(Boolean));
    return `<div>
      <div class="section-title">${svgIcon(ICONS.network)}${this._t("network")}</div>
      ${rates ? `<div class="grid2">${this._rateTiles(sc, hist)}</div>` : ""}
      ${facts.length ? `<div class="facts">${facts.join("")}</div>` : ""}
    </div>`;
  }

  // The button that starts a speed test, its icon turning while the test runs. aria-disabled, not disabled, while it
  // runs: the button keeps the keyboard focus.
  _speedtestButton(sp) {
    if (!sp.run || this._s(sp.run)?.state === "unavailable") return "";
    const running = this._speedtestRunning(sp);
    const label = esc(this._t(running ? "speedtest_running" : "run_speedtest"));
    return `<button type="button" class="run" data-action="speedtest" title="${label}" aria-label="${label}"${
      running ? ' aria-busy="true" aria-disabled="true"' : ""
    }>${svgIcon(ICONS.refresh, running ? "spin" : "")}</button>`;
  }

  connectedCallback() {
    super.connectedCallback?.();
    // A click elsewhere folds the outages' twelve months back. Not the day's detail: closed while what is under the card
    // is being read, it would move it.
    (this._outWatch ??= watchOutside(this, () => {
      if (!this._outOpen) return;
      this._outOpen = false;
      this._update();
    })).on();
  }

  disconnectedCallback() {
    super.disconnectedCallback?.();
    this._outWatch?.off();
    // Left (another view, a conditional card hidden): comes back folded.
    this._outOpen = false;
    this._outDay = null;
  }

  // The outages section: the month's availability, outages and longest one, its days, the last three outages and,
  // folded, the downtime of the last twelve months.
  _outagesSection(box) {
    const out = this._outages(box);
    if (!out) return "";
    const title = `<div class="section-title">${svgIcon(ICONS.outage)}${esc(this._t("outages"))}</div>`;
    if (out.loading) return `<div>${title}<div class="muted">…</div></div>`;
    if (out.from === null) return `<div>${title}<div class="muted">${esc(this._t("no_history"))}</div></div>`;
    const fmt = (opts, ms) => this._outFmt(opts, ms);
    const min = (ms) => fmtUptime(Math.max(60, ms / 1000), this._hass, this._config);
    const dur = (s) => min(s.end - s.start);
    const loc = numLang(this._hass, this._config);
    const pct = (a) => (a === null ? "—" : `${(Math.floor(a * 10000) / 100).toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`);
    // Red from 30 min, amber below.
    const sev = (ms) => (ms >= OUT_SHORT ? "crit" : "warn");
    const m = out.month;
    const longest = m.longest;
    const tile = (k, v, sub, cls = "") =>
      `<div class="tile"><div class="k">${esc(k)}</div><div class="v ${cls}">${esc(v)}</div>${sub ? `<div class="s">${esc(sub)}</div>` : ""}</div>`;
    const rolling = this._config.outage_period === "30_days";
    const date = (ms) => fmt({ day: "numeric", month: "short" }, ms);
    const monthName = rolling ? `${date(m.start)} – ${date(m.days[m.today].start)}` : fmt({ month: "long" }, m.start);
    const avail = m.availability === null ? "" : m.availability >= 0.99 ? "ok" : m.availability >= 0.95 ? "warn" : "crit";
    // The state of the link never known this month: nothing can be said of its outages.
    // Or said up, without a successful check to prove it (`outage_check`).
    const unchecked = m.availability === null && m.days.some((d) => d.unproven);
    const never = unchecked || (!m.known && m.unknown > 0);
    const check = this._config.outage_check;
    const tiles = `<div class="out-tiles">${tile(this._t("availability"), never ? this._t("outage_undetermined") : pct(m.availability), monthName, avail)}${tile(this._t("outages"), never && !m.count ? "—" : String(m.count), rolling && m.down ? this._t("outage_total").replace("{1}", min(m.down)) : "")}${tile(
      this._t("longest"),
      longest ? dur(longest) : "—",
      longest ? fmt({ day: "numeric", month: "short" }, longest.start) : "",
      longest ? sev(longest.end - longest.start) : ""
    )}</div>`;
    // The time without a state, once it counts (a restart of Home Assistant does not), or always when asked for.
    const gap = unchecked
      ? this._t("outage_never_checked").replace("{1}", () => this._s(check)?.attributes?.friendly_name || check)
      : never
        ? this._t(rolling ? "outage_never_known_30" : "outage_never_known")
        : m.known && (this._config.show_outage_coverage === true || m.unknown >= OUT_GAP * (m.known + m.unknown))
          ? this._t("outage_known").replace("{1}", pct(m.availability)).replace("{2}", min(m.known)).replace("{3}", m.unknown ? min(m.unknown) : fmtUptime(0, this._hass, this._config))
          : "";
    const known = gap ? `<div class="known">${esc(gap)}</div>` : "";
    // What a day has to tell, for the pointer and the screen readers: its time down, and online without a recent enough
    // check. A day known, or without a check, is a button that opens its detail.
    const gone = (d) => d.unproven >= 60000;
    const day = (d) => [d.down ? min(d.down) : "", gone(d) ? this._t("outage_unproven").replace("{1}", min(d.unproven)) : ""].filter(Boolean).join(" · ");
    const live = (d) => gone(d) || (d.level !== "future" && d.level !== "nodata");
    const opened = m.days.find((d) => d.start === this._outDay && live(d));
    const cal = `<div class="out-sub">${esc(monthName)}</div><div class="cal" role="group" aria-label="${esc(`${this._t("outages")} · ${monthName}`)}">${m.days
      .map((d, i) => {
        const level = out.down && i === m.today ? "long" : d.level;
        if (!live(d)) return `<span class="${level}">${d.d}</span>`;
        const told = day(d);
        return `<button type="button" class="${level}${gone(d) ? " gap" : ""}" data-action="outday" data-day="${d.start}" aria-expanded="${d === opened}" aria-label="${esc(
          [fmt({ day: "numeric", month: "long" }, d.start), told].filter(Boolean).join(" · ")
        )}" title="${esc(told)}">${d.d}</button>`;
      })
      .join("")}</div>`;
    // The legend: none, under 5 min, under 30 min, longer (and "no data" when the history starts within the month).
    const keys = [
      ["none", this._t("outage_none")],
      ["tiny", `< ${min(OUT_TINY)}`],
      ["short", `< ${min(OUT_SHORT)}`],
      ["long", this._t("outage_long")],
      ...(m.days.some((d) => d.level === "nodata") ? [["nodata", this._t("outage_nodata")]] : []),
      ...(m.days.some(gone) ? [["gap", this._t("outage_unproven").replace("{1}", "").trim()]] : []),
    ];
    const legend = `<div class="legend">${keys.map(([k, v]) => `<span><i class="${k}"></i>${esc(v)}</span>`).join("")}</div>`;
    // Days the recorder no longer keeps: greyed, and how long it keeps the history.
    const kept =
      out.kept >= out.year.months[1].start
        ? `<div class="kept">${esc(this._t("history_kept"))} ${esc(this._outDays(Math.max(1, Math.round((Date.now() - out.kept) / 864e5))))}</div>`
        : "";
    // A line cut says which line went down (the kind of connection the card knows).
    const lineKey = { fibre: "cause_fibre", dsl: "cause_dsl", cable: "cause_cable", mobile: "cause_mobile", satellite: "cause_satellite" }[lineOf(this._linkType(box))] || "cause_line";
    const cause = (c) => this._t(c === "update" ? "cause_update" : c === "restart" ? "cause_restart" : lineKey);
    const rows = out.last.length
      ? `<div class="out-sub">${esc(this._t("last_outages"))}</div><div class="outs">${out.last
          .map((s) => {
            const when = `${fmt({ day: "numeric", month: "short" }, s.start)} · ${fmt({ hour: "2-digit", minute: "2-digit" }, s.start)}`;
            return `<div class="row ${s.open ? "crit" : sev(s.end - s.start)}"><span class="badge">${svgIcon(ICONS.outage)}</span><div class="when"><span>${esc(
              when
            )}</span><small>${esc(cause(s.cause))}</small></div><span class="dur">${esc(
              s.open ? `${this._t("ongoing")} · ${dur(s)}` : dur(s)
            )}</span></div>`;
          })
          .join("")}</div>`
      : never
        ? ""
        : `<div class="muted" style="margin-top:8px">${esc(this._t(rolling ? "no_outage_30" : "no_outage"))}</div>`;
    const y = out.year;
    const peak = Math.max(1, ...y.months.map((x) => x.down));
    const bars = this._outOpen
      ? `<div class="ybars">${y.months
          .map((x, i) => {
            const h = x.covered && x.down ? Math.max(3, (x.down / peak) * 46) : 3;
            return `<div class="${x.covered ? "" : "nodata"}${i === y.months.length - 1 ? " now" : ""}" title="${esc(
              x.covered ? fmtUptime(x.down / 1000, this._hass, this._config) : this._t("outage_nodata")
            )}"><b><i style="height:${h.toFixed(0)}px"></i></b><span>${esc(fmt({ month: "narrow" }, x.start + 864e5))}</span></div>`;
          })
          .join("")}</div>`
      : "";
    const fold = `<button type="button" class="fold" data-action="outfold" aria-expanded="${!!this._outOpen}">${svgIcon(ICONS.chevron)}${esc(
      this._t("outage_months")
    )}<span class="end">${esc(pct(y.availability))}</span></button>${bars}`;
    return `<div>${title}${tiles}${known}${cal}${legend}${opened ? this._outDayDetail(out, opened) : ""}${kept}${rows}${fold}</div>`;
  }

  // A day of the calendar: its 24 hours on a bar, its outages, its time without a recent check or without data, each with
  // its hours, and the time the line was up (proven by the checks, with `outage_check`).
  _outDayDetail(out, { start }) {
    const tz = this._hass.config?.time_zone;
    const d = outDay(start, out, Date.now(), tz);
    const len = d.end - d.start;
    const min = (ms) => fmtUptime(Math.max(60, ms / 1000), this._hass, this._config);
    const time = (ms) => this._outFmt({ hour: "2-digit", minute: "2-digit" }, ms);
    const cap = (s) => s.charAt(0).toLocaleUpperCase(numLang(this._hass, this._config)) + s.slice(1);
    const left = (ms) => `${+(((ms - d.start) / len) * 100).toFixed(2)}%`;
    const sev = (ms) => (ms >= OUT_SHORT ? " crit" : "");
    const kinds = [
      ["lost", this._t("outage_nodata"), d.lost],
      ["gap", this._t("outage_unproven").replace("{1}", "").trim(), out.unproven.length && d.unproven.reduce((n, s) => n + s.end - s.start, 0) >= 60000 ? d.unproven : []],
      ["down", this._t("outage"), d.down],
    ];
    const seg = (cls, s) => `<i class="${cls}" style="left:${left(s.start)};width:${+(((s.end - s.start) / len) * 100).toFixed(2)}%"></i>`;
    // Periods less than 5 minutes apart are drawn as one: a probe can leave hundreds of them in a day.
    const near = (list) => outUnion(list.map((s) => ({ start: s.start, end: s.end + 3e5 }))).map((s) => ({ start: s.start, end: s.end - 3e5 }));
    const bar = [seg("up", { start: d.start, end: d.until }), ...kinds.flatMap(([cls, , list]) => (cls === "down" ? list.map((s) => seg(`down${sev(s.whole)}`, s)) : near(list).map((s) => seg(cls, s))))];
    // A line a period, in time order; more than four of a kind make a single line.
    const lines = kinds
      .flatMap(([cls, name, list]) => {
        const long = (s) => s.end - s.start;
        const now = (s) => cls === "down" && out.down && s.end === d.until && d.until < d.end;
        if (list.length <= 4) return list.map((s) => ({ cls, name, at: s.start, when: now(s) ? `${time(s.start)} · ${this._t("ongoing")}` : `${time(s.start)} → ${time(s.end)}`, ms: long(s), top: s.whole }));
        return [{ cls, name, at: list[0].start, when: `× ${list.length}`, ms: list.reduce((n, s) => n + long(s), 0), top: Math.max(...list.map((s) => s.whole)) }];
      })
      .sort((a, b) => a.at - b.at);
    if (d.up >= 60000) lines.push({ cls: "up", name: this._t(out.checked ? "outage_proven" : "online"), ms: d.up, top: 0 });
    // Every six hours on the clock, also on the days of 23 and 25 hours.
    const ticks = [0, 6, 12, 18].map((h) => {
      const at = d.start + h * 36e5;
      return tz ? at - (tzOffset(tz, at) - tzOffset(tz, d.start)) * 60e3 : at;
    });
    const axis = [...ticks, d.end].map((at) => `<span style="left:${left(at)}">${esc(this._outFmt({ hour: "numeric" }, at))}</span>`);
    return `<div class="oday" role="group" data-key="oday" aria-label="${esc(this._outFmt({ day: "numeric", month: "long" }, start))}">
      <div class="top"><span>${esc(cap(this._outFmt({ weekday: "long", day: "numeric", month: "long" }, start)))}</span><button type="button" class="close" data-action="outday" data-day="${start}" title="${esc(this._t("close"))}" aria-label="${esc(this._t("close"))}">${svgIcon(ICONS.close)}</button></div>
      <div class="hours" aria-hidden="true">${bar.join("")}</div>
      <div class="axis" aria-hidden="true">${axis.join("")}</div>
      ${lines
        .map((l) => `<div class="line"><i class="${l.cls}${l.cls === "down" ? sev(l.top) : ""}"></i><span class="what">${esc(cap(l.name))}${l.when ? `<span> · ${esc(l.when)}</span>` : ""}</span><b>${esc(min(l.ms))}</b></div>`)
        .join("")}
    </div>`;
  }

  // "10 days" in the card's language.
  _outDays(n) {
    try {
      return new Intl.NumberFormat(numLang(this._hass, this._config), { style: "unit", unit: "day", unitDisplay: "long" }).format(n);
    } catch {
      return `${n} d`;
    }
  }

  _system(box) {
    if (!box.temps.length && !box.fans.length) return "";
    // "Température CPU 0" -> "CPU 0", "Température 1" -> "Temp. 1"; CPU sensors first.
    const temps = box.temps
      .map(({ id, name }) => {
        const short = name.replace(/^(temp[ée]rature|temp\.?)\s+/i, "");
        return { id, name, label: /^\d+$/.test(short) ? `${this._t("temperature")} ${short}` : short };
      })
      .sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true }));
    const gauges = temps.map(({ id, name, label }) => {
      // Thresholds and gauge (0-100) in °C, whatever unit the sensor reports; the value in its own unit.
      const { raw, c } = temperature(this._s(id));
      return `<div class="gauge clickable ${this._level(c, "temp")}" role="button" tabindex="0" data-key="${id}" data-entity="${id}" title="${esc(name)}">
        ${ring(c)}
        <div class="val"><b>${raw === null ? "—" : `${Math.round(raw)}°`}</b></div>
        <div class="lbl">${esc(label)}</div>
      </div>`;
    });
    const fans = box.fans.map(({ id, name }) => {
      const rpm = num(this._s(id));
      return `<div class="tile clickable" role="button" tabindex="0" data-key="${id}" data-entity="${id}">${svgIcon(ICONS.fan, rpm ? "spin" : "")}<div><div class="k">${esc(
        name
      )}</div><div class="v">${rpm === null ? "—" : `${Math.round(rpm)} ${this._t("rpm")}`}</div></div></div>`;
    });
    return `<div>
      <div class="section-title">${svgIcon(ICONS.temp)}${this._t("system")}</div>
      ${gauges.length ? `<div class="gauges">${gauges.join("")}</div>` : ""}
      ${fans.length ? `<div class="tiles fans">${fans.join("")}</div>` : ""}
    </div>`;
  }

  _storage(box) {
    const rows = box.partitions.map((p) => {
      const free = num(this._s(p.id));
      const used = free === null ? null : Math.max(0, Math.min(100, 100 - free));
      const cls = this._level(used, "disk");
      return `<div class="part clickable ${cls}" role="button" tabindex="0" data-key="${p.id}" data-entity="${p.id}">
        <div class="row"><span class="dot ${used === null ? "off" : cls || "ok"}"></span><span class="grow">${esc(partitionLabel(this._hass, p, this._t("disk")))}</span>
          <span class="muted">${esc(p.device?.model || "")}</span></div>
        <div class="bar"><div style="width:${used ?? 0}%"></div></div>
        <div class="detail"><span>${used === null ? "—" : `${Math.round(used)}% ${this._t("used")}`}</span>
          <span>${free === null ? "" : `${Math.round(free)}% ${this._t("free")}`}</span></div>
      </div>`;
    });
    for (const id of box.raids) {
      const degraded = this._s(id)?.state === "on";
      const cls = noValue(this._s(id)) ? "off" : degraded ? "crit" : "ok";
      const text = cls === "off" ? "unavailable" : degraded ? "raid_degraded" : "raid_ok";
      rows.push(`<div class="row clickable" role="button" tabindex="0" data-key="${id}" data-entity="${id}"><span class="dot ${cls}"></span>
        <span class="grow">${esc(shortName(this._hass, id, box.device))}</span>
        <span class="chip ${cls}">${this._t(text)}</span></div>`);
    }
    if (!rows.length) return "";
    return `<div><div class="section-title">${svgIcon(ICONS.database)}${this._t("storage")}</div>${rows.join("")}</div>`;
  }

  _services(box) {
    const sc = box.scalars;
    const tiles = [];
    const wifi = this._s(sc.wifi);
    if (wifi) {
      const on = wifi.state === "on";
      const unknown = noValue(wifi);
      // As on the Calls tile, the keyboard target is the label: the switch must not sit inside a role="button".
      tiles.push(`<div class="tile svc clickable ${on ? "ok" : unknown ? "off" : ""}" data-key="${wifi.entity_id}" data-entity="${
        wifi.entity_id
      }">${svgIcon(on || unknown ? ICONS.wifi : ICONS.wifi_off)}<div role="button" tabindex="0"><div class="k">${this._t("wifi")}</div><div class="v">${this._t(
        unknown ? "unavailable" : on ? "on" : "off"
      )}</div></div>${this._wifiToggle(wifi)}</div>`);
    }
    const calls = this._missedCalls(sc);
    if (calls) {
      const { missed, n, reset } = calls;
      // The keyboard target is the label, not the whole tile: the "mark as read" button must not sit inside
      // a role="button" element. A click anywhere on the tile still opens the more-info dialog (data-entity).
      const value = n === null ? this._t("unavailable") : `${n} ${this._tn("missed", n)}`;
      tiles.push(`<div class="tile svc clickable ${n > 0 ? "warn" : n === null ? "off" : ""}" data-key="${missed.entity_id}" data-entity="${
        missed.entity_id
      }">${svgIcon(n > 0 ? ICONS.phone_missed : ICONS.phone)}<div role="button" tabindex="0"><div class="k">${this._t(
        "calls"
      )}</div><div class="v">${value}</div></div>${reset}</div>`);
    }
    // The connected devices: a sensor that counts them (Bell Giga Hub, or the `entities` option's), else the client trackers.
    const devices = this._s(sc.devices);
    if (devices) {
      const n = num(devices);
      tiles.push(`<div class="tile svc clickable ${n === null ? "off" : "ok"}" role="button" tabindex="0" data-key="${devices.entity_id}" data-entity="${
        devices.entity_id
      }"><span>${svgIcon(ICONS.devices)}</span><div><div class="k">${this._t("devices_short")}</div><div class="v">${
        n === null ? this._t("unavailable") : Math.round(n)
      }</div></div></div>`);
    } else if (box.trackers.length) {
      // Unavailable / unknown trackers are left out of the count; when none is known, the tile says so.
      const known = box.trackers.filter((id) => !noValue(this._s(id)));
      const home = known.filter((id) => this._s(id).state === "home").length;
      tiles.push(`<div class="tile svc ${known.length ? "ok" : "off"}" data-key="devices"><span>${svgIcon(ICONS.devices)}</span><div><div class="k">${this._t(
        "devices_short"
      )}</div><div class="v">${known.length ? `${home} / ${known.length}` : this._t("unavailable")}</div></div></div>`);
    }
    if (!tiles.length) return "";
    return `<div><div class="section-title">${svgIcon(ICONS.services)}${this._t("services")}</div><div class="tiles svc-row">${tiles.join(
      ""
    )}</div></div>`;
  }
}
