// Discovery of the integrations added after the French operators: each mock is shaped like what the integration
// really creates (translation keys, device classes, units), and the box must get the slots the card shows.
import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const { discover, listBoxes, boxModel, brandOf, bootSec, lineOf, OPERATORS, withEntities, InternetBoxCard, InternetBoxMiniCard } = load("internet-box-card.js", [
  "InternetBoxCard",
  "InternetBoxMiniCard",
  "discover",
  "listBoxes",
  "boxModel",
  "brandOf",
  "bootSec",
  "lineOf",
  "OPERATORS",
  "withEntities",
]);

// [entity id, translation key or null, state, attributes, device id (default: the box)].
const hassOf = (platform, device, rows, clients = []) => {
  const states = {};
  const entities = {};
  const devices = { box: { id: "box", config_entries: ["entry"], ...device } };
  for (const [id, key, state, attributes = {}, dev = "box"] of rows) {
    states[id] = { entity_id: id, state, attributes };
    entities[id] = { entity_id: id, platform, device_id: dev, ...(key ? { translation_key: key } : {}) };
  }
  for (const name of clients) {
    const id = `device_tracker.${name}`;
    devices[`dev_${name}`] = { id: `dev_${name}`, name, config_entries: ["entry"] };
    states[id] = { entity_id: id, state: "home", attributes: { source_type: "router" } };
    entities[id] = { entity_id: id, platform, device_id: `dev_${name}` };
  }
  return { states, entities, devices, config: { time_zone: "UTC" } };
};

test("FRITZ!Box: traffic rates, DSL sync, WAN, IPs, uptime, main Wi-Fi, reboot (not the reconnect button)", () => {
  const hass = hassOf(
    "fritz",
    { name: "FRITZ!Box 7590", model: "FRITZ!Box 7590", sw_version: "8.02" },
    [
      ["sensor.fritz_download", "kb_s_received", "1250", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
      ["sensor.fritz_upload", "kb_s_sent", "300", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
      ["sensor.fritz_link_down", "link_kb_s_received", "250000", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
      ["sensor.fritz_link_up", "link_kb_s_sent", "40000", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
      ["binary_sensor.fritz_connection", "is_connected", "on", { device_class: "connectivity" }],
      ["sensor.fritz_external_ip", "external_ip", "203.0.113.7"],
      ["sensor.fritz_external_ipv6", "external_ipv6", "2001:db8::7"],
      ["sensor.fritz_last_restart", null, "2026-11-01T10:00:00+00:00", { device_class: "uptime" }],
      ["sensor.fritz_cpu_temperature", "cpu_temperature", "61", { unit_of_measurement: "°C", device_class: "temperature" }],
      ["switch.fritz_wi_fi_main_2_4ghz", "wi_fi_main_2_4ghz", "on"],
      ["switch.fritz_wi_fi_guest", "wi_fi_guest", "off"],
      ["button.fritz_reconnect", "reconnect", "unknown", { device_class: "restart" }],
      ["button.fritz_restart", null, "unknown", { device_class: "restart" }],
    ],
    ["laptop", "phone"]
  );
  const box = discover(hass);
  assert.equal(box.operator.platform, "fritz");
  assert.equal(box.scalars.rate_down, "sensor.fritz_download");
  assert.equal(box.scalars.rate_up, "sensor.fritz_upload");
  assert.equal(box.scalars.sync_down, "sensor.fritz_link_down");
  assert.equal(box.scalars.wan, "binary_sensor.fritz_connection");
  assert.equal(box.scalars.ip, "sensor.fritz_external_ip");
  assert.equal(box.scalars.ip6, "sensor.fritz_external_ipv6");
  assert.equal(box.scalars.boot, "sensor.fritz_last_restart");
  assert.equal(box.scalars.wifi, "switch.fritz_wi_fi_main_2_4ghz");
  assert.equal(box.scalars.reboot, "button.fritz_restart");
  assert.equal(box.temps.length, 1);
  assert.equal(box.trackers.length, 2);
  assert.equal(box.lineType, "DSL");
  assert.equal(boxModel(box, {}).name, "FRITZ!Box 7590");
  assert.equal(boxModel(box, {}).pic, "generic_router");
  assert.equal(boxModel({ ...box, device: { model: "FRITZ!Box 6690 Cable" } }, {}).id, "fritz_box_cable");
});

test("Vodafone Station: rates, IPs, active connection, uptime, main Wi-Fi, reboot among the reconnect buttons", () => {
  const hass = hassOf("vodafone_station", { name: "Vodafone Station", model: "SHG3060" }, [
    ["sensor.vf_down", "down_stream", "900", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
    ["sensor.vf_up", "up_stream", "120", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
    ["sensor.vf_ip", "external_ipv4", "198.51.100.4"],
    ["sensor.vf_link", "active_connection", "fiber", { device_class: "enum" }],
    ["sensor.vf_uptime", null, "2026-11-08T00:00:00+00:00", { device_class: "uptime" }],
    ["switch.vf_main", "main", "on"],
    ["switch.vf_guest", "guest", "off"],
    ["button.vf_fiber_reconnect", "fiber_reconnect", "unknown", { device_class: "restart" }],
    ["button.vf_restart", null, "unknown", { device_class: "restart" }],
  ]);
  const box = discover(hass);
  assert.equal(box.scalars.rate_down, "sensor.vf_down");
  assert.equal(box.scalars.ip, "sensor.vf_ip");
  assert.equal(box.scalars.infra, "sensor.vf_link");
  assert.equal(box.scalars.boot, "sensor.vf_uptime");
  assert.equal(box.scalars.wifi, "switch.vf_main");
  assert.equal(box.scalars.reboot, "button.vf_restart");
  assert.equal(boxModel(box, {}).id, "vodafone_power_station");
  assert.equal(lineOf("FIBER"), "fibre");
});

test("Swisscom Internet-Box: the integration is the box, its connected devices counted", () => {
  const hass = hassOf("swisscom", {}, [], ["tv", "phone", "laptop"]);
  delete hass.devices.box;
  assert.equal(JSON.stringify(listBoxes(hass)), JSON.stringify([{ value: "platform:swisscom", label: "Swisscom Internet-Box" }]));
  const box = discover(hass);
  assert.equal(box.id, "platform:swisscom");
  assert.equal(box.trackers.length, 3);
  assert.equal(boxModel(box, {}).id, "internet_box");
});

test("Sagemcom F@st: the box is found by its reboot button, and its model gives the provider's branding", () => {
  const hass = hassOf(
    "sagemcom_fast",
    { name: "Sagemcom F@st 5689", model: "F@st 5689", configuration_url: "http://192.168.2.1" },
    [["button.fast_reboot", null, "unknown", { device_class: "restart" }]],
    ["phone"]
  );
  assert.equal(listBoxes(hass)[0].value, "box");
  const box = discover(hass);
  assert.equal(box.scalars.reboot, "button.fast_reboot");
  assert.equal(box.trackers.length, 1);
  assert.equal(boxModel(box, {}).id, "bell_home_hub_4000");
  const brand = brandOf(box, {});
  assert.equal(brand.name, "Bell");
  assert.equal(brand.color, "#00549a");
  // An unknown F@st keeps the integration's own branding and the device's model as its name.
  const other = { ...box, device: { model: "F@st 9999" } };
  assert.equal(brandOf(other, {}).name, "Sagemcom F@st");
  assert.equal(boxModel(other, {}).name, "F@st 9999");
});

test("Sagemcom F@st: the 5689E and the 5690 are Bell Giga Hubs, the 5689 stays a Home Hub 4000 (#155)", () => {
  const model = (m) => boxModel({ operator: { models: OPERATORS.sagemcom_fast.models }, device: { model: m } }, {}).id;
  for (const m of ["F@st 5689E", "FAST5689E", "FAST5689E_BELL", "F@st 5690"]) assert.equal(model(m), "bell_giga_hub", m);
  for (const m of ["F@st 5689", "FAST5689_BELL", "F@st 5689 Bell Home Hub 4000"]) assert.equal(model(m), "bell_home_hub_4000", m);
});

// The entities of miskopisko/ha-gigahub 0.8.1 (#155).
const RATE = { unit_of_measurement: "Mbit/s", device_class: "data_rate" };
const gigahub = () =>
  hassOf("gigahub", { name: "Giga Hub", model: "Giga Hub 5690", configuration_url: "http://192.168.2.50" }, [
    ["sensor.giga_hub_download_speed", "download_speed", "212.4", RATE],
    ["sensor.giga_hub_upload_speed", "upload_speed", "31.8", RATE],
    ["sensor.giga_hub_fibre_download_speed", "fibre_download_speed", "240.1", RATE],
    ["sensor.giga_hub_fibre_upload_speed", "fibre_upload_speed", "33.0", RATE],
    ["sensor.giga_hub_speed_test_download", "speed_test_download", "1480", RATE],
    ["sensor.giga_hub_lan_port_1_download", "port_download", "12", RATE],
    ["binary_sensor.giga_hub_internet", "internet", "on", { device_class: "connectivity" }],
    ["sensor.giga_hub_connected_since", "connected_since", "2026-12-20T10:00:00+00:00", { device_class: "timestamp" }],
    ["sensor.giga_hub_last_boot", "last_boot", "2026-12-01T10:00:00+00:00", { device_class: "timestamp" }],
    ["sensor.giga_hub_public_ip", "public_ip", "203.0.113.55"],
    ["sensor.giga_hub_fibre_module_temperature", "fibre_temperature", "48.5", { unit_of_measurement: "°C", device_class: "temperature" }],
    ["sensor.giga_hub_devices_connected", "devices_connected", "23"],
    ["sensor.giga_hub_wi_fi_devices", "wifi_devices", "17"],
    ["button.giga_hub_run_speed_test", "run_speed_test", "unknown"],
    ["button.giga_hub_restart", null, "unknown", { device_class: "restart" }],
    // A Wi-Fi device the user named: a device of its own, linked to the hub.
    ["sensor.tablet_download_speed", "client_download_speed", "5", RATE, "tablet"],
  ]);

test("Bell Giga Hub: found with its internet rates, not the fibre, speed test, port or client ones (#155)", () => {
  const hass = gigahub();
  hass.devices.tablet = { id: "tablet", name: "Tablet", via_device_id: "box", config_entries: ["entry"] };
  assert.equal(JSON.stringify(listBoxes(hass)), JSON.stringify([{ value: "box", label: "Giga Hub" }]));
  const box = discover(hass);
  assert.equal(
    JSON.stringify(Object.entries(box.scalars).sort()),
    JSON.stringify([
      ["boot", "sensor.giga_hub_last_boot"],
      ["devices", "sensor.giga_hub_devices_connected"],
      ["ip", "sensor.giga_hub_public_ip"],
      ["rate_down", "sensor.giga_hub_download_speed"],
      ["rate_up", "sensor.giga_hub_upload_speed"],
      ["reboot", "button.giga_hub_restart"],
      ["wan", "binary_sensor.giga_hub_internet"],
    ])
  );
  assert.equal(box.temps.length, 1);
  assert.equal(boxModel(box, {}).id, "bell_giga_hub");
  assert.equal(brandOf(box, {}).name, "Bell");
});

test("the full and mini cards render a Bell Giga Hub: name, colour, address of the hub (#155)", () => {
  const html = renderWith(InternetBoxCard, gigahub());
  assert.match(html, /--ibc-red:#00549a/);
  assert.match(html, /Bell Giga Hub/);
  assert.match(html, /203\.0\.113\.55/);
  assert.match(html, /href="http:\/\/192\.168\.2\.50"/);
  assert.match(renderWith(InternetBoxMiniCard, gigahub()), /Bell Giga Hub/);
});

test("the connected devices sensor fills the services section: the hub's, or the one of `entities` (#165)", () => {
  const tile = (html) => html.match(/data-entity="([^"]*devices[^"]*)"[\s\S]*?<div class="v">([^<]*)</)?.slice(1).join(" ");
  const hass = gigahub();
  assert.equal(tile(renderWith(InternetBoxCard, hass)), "sensor.giga_hub_devices_connected 23");
  const own = withEntities(discover(hass), { devices: "sensor.my_devices" });
  assert.equal(own.scalars.devices, "sensor.my_devices");
  hass.states["sensor.giga_hub_devices_connected"].state = "unavailable";
  assert.match(tile(renderWith(InternetBoxCard, hass)), /Unavailable/i);
});

test("KPN Box 12 on the Livebox integration is branded KPN", () => {
  const hass = hassOf("livebox", { name: "KPN Box 12", model: "KPN Box 12" }, [
    ["sensor.kpn_down", "down_rate", "100", { unit_of_measurement: "Mbit/s" }],
  ]);
  const box = discover(hass);
  assert.equal(boxModel(box, {}).id, "kpn_box_12");
  assert.equal(brandOf(box, {}).name, "KPN");
  assert.equal(brandOf(box, {}).website, "https://www.kpn.com");
});

test("Huawei LTE: rates, mobile connection, WAN IP, uptime in seconds, read-only Wi-Fi state", () => {
  const hass = hassOf("huawei_lte", { name: "B535-232", model: "B535-232" }, [
    ["sensor.hw_down", "current_download_rate", "52000", { unit_of_measurement: "B/s", device_class: "data_rate" }],
    ["sensor.hw_up", "current_upload_rate", "9000", { unit_of_measurement: "B/s", device_class: "data_rate" }],
    ["binary_sensor.hw_mobile", "mobile_connection", "on", { device_class: "connectivity" }],
    ["sensor.hw_ip", "wan_ip_address", "10.20.30.40"],
    ["sensor.hw_uptime", "uptime", "7200", { unit_of_measurement: "s", device_class: "duration" }],
    ["binary_sensor.hw_wifi", "wifi_status", "on"],
    ["button.hw_restart", null, "unknown", { device_class: "restart" }],
  ]);
  const box = discover(hass);
  assert.equal(box.scalars.wan, "binary_sensor.hw_mobile");
  assert.equal(box.scalars.boot, "sensor.hw_uptime");
  assert.equal(box.scalars.wifi, "binary_sensor.hw_wifi");
  assert.equal(box.scalars.reboot, "button.hw_restart");
  assert.equal(boxModel(box, {}).name, "Huawei B535-232");
  assert.equal(bootSec(hass.states["sensor.hw_uptime"]), 7200);
  assert.equal(lineOf(box.operator.line), "mobile");
});

test("Starlink: throughput in bit/s, last restart, connectivity without key, reboot", () => {
  const hass = hassOf("starlink", { name: "Starlink", model: "Starlink" }, [
    ["sensor.sl_down", "downlink_throughput", "120.5", { unit_of_measurement: "Mbit/s", device_class: "data_rate" }],
    ["sensor.sl_up", "uplink_throughput", "15.2", { unit_of_measurement: "Mbit/s", device_class: "data_rate" }],
    ["sensor.sl_restart", "last_restart", "2026-11-09T00:00:00+00:00", { device_class: "timestamp" }],
    ["binary_sensor.sl_connection", null, "on", { device_class: "connectivity" }],
    ["binary_sensor.sl_obstructed", "currently_obstructed", "off", { device_class: "problem" }],
    ["button.sl_reboot", null, "unknown", { device_class: "restart" }],
  ]);
  const box = discover(hass);
  assert.equal(box.scalars.rate_down, "sensor.sl_down");
  assert.equal(box.scalars.boot, "sensor.sl_restart");
  assert.equal(box.scalars.wan, "binary_sensor.sl_connection");
  assert.equal(box.scalars.reboot, "button.sl_reboot");
  assert.equal(lineOf(box.operator.line), "satellite");
  assert.equal(boxModel(box, {}).pic, "generic_dish");
});

test("ZTE Hyperbox: rates guessed from the data-rate sensors, connectivity and restart button by device class", () => {
  const hass = hassOf("zte_hyperbox", { name: "ZTE MC8810", model: "MC8810" }, [
    ["sensor.zte_download_rate", null, "3000", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
    ["sensor.zte_upload_rate", null, "400", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
    ["binary_sensor.zte_connected", null, "on", { device_class: "connectivity" }],
    ["button.zte_reboot", null, "unknown", { device_class: "restart" }],
  ]);
  const box = discover(hass);
  assert.equal(box.scalars.rate_down, "sensor.zte_download_rate");
  assert.equal(box.scalars.rate_up, "sensor.zte_upload_rate");
  assert.equal(box.scalars.wan, "binary_sensor.zte_connected");
  assert.equal(box.scalars.reboot, "button.zte_reboot");
});

test("Bbox (core or custom_bbox fork): the uptime sensor, a boot date, is read with the rates", () => {
  const states = Object.fromEntries(
    [
      ["sensor.bbox_currently_used_download_bandwidth", "300", { unit_of_measurement: "Mbit/s" }],
      ["sensor.bbox_currently_used_upload_bandwidth", "40", { unit_of_measurement: "Mbit/s" }],
      ["sensor.bbox_uptime", "2026-11-01T00:00:00+00:00", { device_class: "timestamp" }],
    ].map(([id, state, attributes]) => [id, { entity_id: id, state, attributes }])
  );
  const box = discover({ states, entities: {}, devices: {} });
  assert.equal(box.scalars.rate_down, "sensor.bbox_currently_used_download_bandwidth");
  assert.equal(box.scalars.boot, "sensor.bbox_uptime");
  assert.ok(bootSec(states["sensor.bbox_uptime"]) > 0);
});

// juju35/ha-internet-box-card#93: the "Bouygues Bbox" integration (hass-bbox2, custom) shares the `bbox` domain but
// registers a device; its sensors have hardcoded English names and no translation key.
const bbox2 = () =>
  hassOf("bbox", { name: "Bbox", manufacturer: "Bouygues", model: "F@st5696b", sw_version: "26.2.10" }, [
    ["sensor.bbox_download_speed", null, "312.6", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
    ["sensor.bbox_upload_speed", null, "48.2", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
    ["sensor.bbox_speedtest_download", null, "900000", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
    ["sensor.bbox_download_bandwidth_occupation", null, "12", { unit_of_measurement: "%" }],
    ["sensor.bbox_uptime", null, "93600", { unit_of_measurement: "s" }],
    ["sensor.bbox_ip_address", null, "89.80.1.2"],
    ["sensor.bbox_ipv6_address", null, "2001:861::1"],
    ["binary_sensor.bbox_ethernet_port_1", null, "on", { device_class: "connectivity" }],
    ["binary_sensor.bbox_link_status", null, "on", { device_class: "connectivity" }],
    ["button.bbox_refresh", null, "unknown"],
    ["button.bbox_restart", null, "unknown"],
    ["switch.bbox_wifi_all", "wifi", "on"],
    ["switch.bbox_wifi_2_4ghz", "wifi_24", "on"],
  ], ["phone"]);

test("Bbox (hass-bbox2 integration): found by its device, slots by entity-id suffix, Wi-Fi 7 model", () => {
  const hass = bbox2();
  assert.equal(JSON.stringify(listBoxes(hass)), JSON.stringify([{ value: "box", label: "Bbox" }]));
  const box = discover(hass);
  assert.equal(box.operator.name, "Bbox");
  assert.equal(box.scalars.rate_down, "sensor.bbox_download_speed");
  assert.equal(box.scalars.rate_up, "sensor.bbox_upload_speed");
  assert.equal(box.scalars.boot, "sensor.bbox_uptime");
  assert.equal(box.scalars.ip, "sensor.bbox_ip_address");
  assert.equal(box.scalars.ip6, "sensor.bbox_ipv6_address");
  assert.equal(box.scalars.wan, "binary_sensor.bbox_link_status");
  assert.equal(box.scalars.reboot, "button.bbox_restart");
  assert.equal(box.scalars.wifi, "switch.bbox_wifi_all");
  assert.equal(JSON.stringify(box.trackers), JSON.stringify(["device_tracker.phone"]));
  assert.equal(boxModel(box).id, "bbox_wifi7");
  assert.equal(bootSec(hass.states["sensor.bbox_uptime"]), 93600);
});

test("Bbox (hass-bbox2 with translation keys): discovered regardless of translated entity ids", () => {
  const hass = hassOf("bbox", { name: "Bbox", manufacturer: "Bouygues", model: "F@st5696b", sw_version: "26.2.10" }, [
    ["sensor.bbox_debit_descendant", "download_speed", "312.6", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
    ["sensor.bbox_debit_montant", "upload_speed", "48.2", { unit_of_measurement: "kbit/s", device_class: "data_rate" }],
    ["sensor.bbox_temps_de_fonctionnement", "uptime", "93600", { unit_of_measurement: "s" }],
    ["sensor.bbox_adresse_ip", "ip_address", "89.80.1.2"],
    ["sensor.bbox_adresse_ipv6", "ipv6_address", "2001:861::1"],
    ["sensor.bbox_appels_manques_voip", "voip_missed_calls", "2"],
    ["binary_sensor.bbox_etat_connexion", "link_status", "on", { device_class: "connectivity" }],
    ["button.bbox_redemarrer", "restart", "unknown"],
    ["switch.bbox_wifi_global", "wifi", "on"],
  ], ["phone"]);
  const box = discover(hass);
  assert.equal(box.operator.name, "Bbox");
  assert.equal(box.scalars.rate_down, "sensor.bbox_debit_descendant");
  assert.equal(box.scalars.rate_up, "sensor.bbox_debit_montant");
  assert.equal(box.scalars.boot, "sensor.bbox_temps_de_fonctionnement");
  assert.equal(box.scalars.ip, "sensor.bbox_adresse_ip");
  assert.equal(box.scalars.ip6, "sensor.bbox_adresse_ipv6");
  assert.equal(box.scalars.missed, "sensor.bbox_appels_manques_voip");
  assert.equal(box.scalars.wan, "binary_sensor.bbox_etat_connexion");
  assert.equal(box.scalars.reboot, "button.bbox_redemarrer");
  assert.equal(box.scalars.wifi, "switch.bbox_wifi_global");
});

const renderWith = (Card, hass, config = {}) => {
  const el = new Card();
  el._config = config;
  el._hass = { ...hass, language: "en" };
  return el._render();
};

test("the full and mini cards render a hass-bbox2 Bbox: rates, IP, uptime, Bbox colour", () => {
  const hass = bbox2();
  const html = renderWith(InternetBoxCard, hass);
  assert.match(html, /--ibc-red:#1246a0/);
  assert.match(html, /data-entity="sensor\.bbox_download_speed"/);
  assert.match(html, /89\.80\.1\.2/);
  assert.match(html, /data-entity="sensor\.bbox_uptime"/);
  assert.match(renderWith(InternetBoxMiniCard, hass), /data-entity="sensor\.bbox_download_speed"/);
});

test("the full and mini cards render the new boxes: external IP, uptime sensor, provider colour and links", () => {
  const hass = hassOf("huawei_lte", { name: "B535-232", model: "B535-232" }, [
    ["sensor.hw_down", "current_download_rate", "52000", { unit_of_measurement: "B/s", device_class: "data_rate" }],
    ["sensor.hw_up", "current_upload_rate", "9000", { unit_of_measurement: "B/s", device_class: "data_rate" }],
    ["sensor.hw_ip", "wan_ip_address", "10.20.30.40"],
    ["sensor.hw_uptime", "uptime", "93600", { unit_of_measurement: "s", device_class: "duration" }],
    ["binary_sensor.hw_wifi", "wifi_status", "on"],
  ]);
  const html = renderWith(InternetBoxCard, hass);
  assert.match(html, /--ibc-red:#c7000b/);
  assert.match(html, /10\.20\.30\.40/);
  assert.match(html, /data-entity="sensor\.hw_uptime"/);
  assert.match(html, /Huawei B535-232/);
  // The Huawei Wi-Fi state is read only: no on / off switch.
  assert.doesNotMatch(html, /data-action="wifi"/);
  assert.match(renderWith(InternetBoxMiniCard, hass), /data-key="uptime"/);

  const bell = hassOf(
    "sagemcom_fast",
    { name: "Sagemcom F@st 5689", model: "F@st 5689", configuration_url: "http://192.168.2.1" },
    [["button.fast_reboot", null, "unknown", { device_class: "restart" }]],
    ["phone"]
  );
  const b = renderWith(InternetBoxCard, bell);
  assert.match(b, /--ibc-red:#00549a/);
  assert.match(b, /href="https:\/\/www\.bell\.ca"/);
  assert.match(b, /Bell Home Hub 4000/);

  const swisscom = hassOf("swisscom", {}, [], ["tv", "phone"]);
  delete swisscom.devices.box;
  assert.match(renderWith(InternetBoxCard, swisscom), /Internet-Box/);
});

test("the generic pictures take the provider's colour, the French operators' drawings keep their own", () => {
  const { modelPic, OPERATORS, IMG_BOX } = load("internet-box-card.js", ["modelPic", "OPERATORS", "IMG_BOX"]);
  const fritz = OPERATORS.fritz.models.find((m) => m.id === "fritz_box");
  const tinted = decodeURIComponent(modelPic(fritz, "#1f6fd1"));
  assert.match(tinted, /#1f6fd1/);
  assert.equal(modelPic(fritz, "#1f6fd1"), modelPic(fritz, "#1f6fd1"));
  assert.equal(modelPic(fritz), IMG_BOX.generic_router);
  const livebox = OPERATORS.livebox.models.find((m) => m.id === "livebox_7");
  assert.equal(modelPic(livebox, "#ff7900"), IMG_BOX.livebox_7);
});

test("Vodafone: the active connection gives the status pill; the title's own device name is not repeated", () => {
  const hass = hassOf("vodafone_station", { name: "Vodafone Station", model: "SHG3060" }, [
    ["sensor.vf_down", "down_stream", "900", { unit_of_measurement: "kB/s", device_class: "data_rate" }],
    ["sensor.vf_link", "active_connection", "internet_key", { device_class: "enum" }],
  ]);
  const html = renderWith(InternetBoxCard, hass);
  assert.match(html, /chip status clickable ok[^>]*data-entity="sensor\.vf_link"/);
  assert.match(html, /Online · INTERNET KEY/);
  assert.equal(lineOf("INTERNET KEY"), "mobile");
  // Unknown line: no pill rather than a guess.
  hass.states["sensor.vf_link"].state = "unknown";
  assert.doesNotMatch(renderWith(InternetBoxCard, hass), /chip status/);

  const hw = hassOf("huawei_lte", { name: "B535-232", model: "B535-232", sw_version: "11.0.5.3" }, [
    ["sensor.hw_down", "current_download_rate", "52000", { unit_of_measurement: "B/s", device_class: "data_rate" }],
  ]);
  const sub = renderWith(InternetBoxCard, hw).match(/<div class="parts">(.*?)<\/div>/)[1];
  assert.doesNotMatch(sub, /B535-232/);
  assert.match(sub, /11\.0\.5\.3/);
});

// Buffalo AirStation: no rate, uptime nor restart entity, the box is found by its internet connectivity sensor.
const buffalo = (internet = "on") =>
  hassOf("buffalo_airstation", { name: "Buffalo AirStation", manufacturer: "BUFFALO", model: "WSR-1166DHPL2", sw_version: "2.07", configuration_url: "http://192.168.11.1/" }, [
    ["binary_sensor.buffalo_airstation_internet", "internet", internet, { device_class: "connectivity" }],
    ["binary_sensor.buffalo_airstation_wi_fi_5_ghz", "wifi_5g", "on"],
    ["sensor.buffalo_airstation_adresse_ipv4", "ipv4_address", "203.0.113.7"],
    ["sensor.buffalo_airstation_adresse_ipv6", "ipv6_address", "2001:db8::7"],
    ["sensor.buffalo_airstation_paquets_recus_internet", "wan_packets_received", "27405757", { unit_of_measurement: "packets", state_class: "total_increasing" }],
    ["sensor.buffalo_airstation_paquets_envoyes_internet", "wan_packets_sent", "59629567", { unit_of_measurement: "packets", state_class: "total_increasing" }],
  ]);

test("Buffalo AirStation: found by its internet sensor, addresses, no rate from the packet counters", () => {
  const hass = buffalo();
  assert.equal(JSON.stringify(listBoxes(hass)), JSON.stringify([{ value: "box", label: "Buffalo AirStation" }]));
  const box = discover(hass);
  assert.equal(box.operator.platform, "buffalo_airstation");
  assert.equal(box.scalars.wan, "binary_sensor.buffalo_airstation_internet");
  assert.equal(box.scalars.ip, "sensor.buffalo_airstation_adresse_ipv4");
  assert.equal(box.scalars.ip6, "sensor.buffalo_airstation_adresse_ipv6");
  assert.equal(box.scalars.rate_down, undefined);
  assert.equal(box.scalars.rate_up, undefined);
  assert.equal(boxModel(box, {}).name, "WSR-1166DHPL2");
  assert.equal(boxModel(box, {}).pic, "generic_router");
});

test("Buffalo AirStation: the internet sensor gives the status pill", () => {
  const pill = (state) => renderWith(InternetBoxCard, buffalo(state)).match(/<span class="chip status clickable (\w+)"/)[1];
  assert.equal(pill("on"), "ok");
  assert.equal(pill("off"), "crit");
});

// juju35/ha-internet-box-card#139: Cable Modem Monitor, DOCSIS modems. Hardcoded English names, no translation key:
// the status sensor is told by its attributes, the last boot time and the restart button by their entity-id suffix.
// An unavailable sensor (the integration cannot poll the modem) loses its attributes, as in Home Assistant.
const cableModem = (status = "Operational", device = "Cable Modem") => {
  const slug = device.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  const off = status === "unavailable";
  const attrs = (a) => (off ? {} : a);
  return hassOf("cable_modem_monitor", { name: device, manufacturer: "Technicolor", model: "XB7", sw_version: "Prod_23.2", configuration_url: "http://192.168.100.1" }, [
    [`sensor.${slug}_ds_channel_count`, null, off ? status : "32", attrs({ state_class: "measurement" })],
    [`sensor.${slug}_last_boot_time`, null, off ? status : "2026-11-09T00:00:00+00:00", attrs({ device_class: "timestamp" })],
    [`sensor.${slug}_provisioning_status`, null, off ? status : "complete"],
    [`sensor.${slug}_status`, null, status, attrs({ connection_status: "online", health_status: "responsive", docsis_status: "operational", diagnosis: "" })],
    [`sensor.${slug}_total_downstream_bytes`, null, off ? status : "123456789", attrs({ device_class: "data_size", unit_of_measurement: "B" })],
    [`button.${slug}_restart_modem`, null, "unknown"],
    [`button.${slug}_update_modem_data`, null, "unknown"],
  ]);
};

test("Cable Modem Monitor: found by its status sensor, last boot time, restart button, DOCSIS line", () => {
  const hass = cableModem();
  assert.equal(JSON.stringify(listBoxes(hass)), JSON.stringify([{ value: "box", label: "Cable Modem" }]));
  const box = discover(hass);
  assert.equal(box.operator.platform, "cable_modem_monitor");
  assert.equal(box.scalars.modem, "sensor.cable_modem_status");
  assert.equal(box.scalars.boot, "sensor.cable_modem_last_boot_time");
  assert.equal(box.scalars.reboot, "button.cable_modem_restart_modem");
  assert.equal(box.scalars.rate_down, undefined);
  assert.equal(lineOf(box.operator.line), "cable");
  assert.equal(boxModel(box, {}).name, "XB7");
  assert.equal(boxModel(box, {}).pic, "generic_tower");
});

test("Cable Modem Monitor: the status sensor gives the status pill", () => {
  const pill = (status) => renderWith(InternetBoxCard, cableModem(status)).match(/<span class="chip status clickable (\w+)"[^>]*title="([^"]*)"/).slice(1).join(" ");
  assert.equal(pill("Operational"), "ok Online · DOCSIS");
  assert.equal(pill("ICMP Blocked"), "ok Online · DOCSIS");
  assert.equal(pill("Partial Lock"), "warn Degraded · DOCSIS");
  assert.equal(pill("Not Locked"), "crit Offline · DOCSIS");
  assert.equal(pill("Unresponsive"), "crit Offline · DOCSIS");
  assert.equal(pill("Auth Failed"), "off Unavailable");
  assert.equal(pill("Ranging"), "warn Syncing · DOCSIS");
  const html = renderWith(InternetBoxCard, cableModem());
  assert.match(html, /--ibc-red:#5e35b1/);
  assert.match(html, /data-entity="sensor\.cable_modem_last_boot_time"/);
  assert.match(html, /href="http:\/\/192\.168\.100\.1"/);
  assert.match(renderWith(InternetBoxMiniCard, cableModem()), /chip status clickable ok/);
});

test("Cable Modem Monitor: unavailable sensors keep the modem, status by its id, pill unavailable", () => {
  for (const device of ["Cable Modem", "Cable Modem 192.168.100.1"]) {
    const hass = cableModem("unavailable", device);
    const slug = device.toLowerCase().replace(/[^a-z0-9]+/g, "_");
    assert.equal(listBoxes(hass).length, 1);
    const box = discover(hass);
    assert.equal(box.scalars.modem, `sensor.${slug}_status`);
    assert.equal(box.scalars.reboot, `button.${slug}_restart_modem`);
    assert.match(renderWith(InternetBoxCard, hass), /<span class="chip status clickable off"[^>]*title="Unavailable"/);
  }
  // Found by its restart button alone (no status sensor at all).
  const hass = cableModem("unavailable");
  delete hass.states["sensor.cable_modem_status"];
  hass.entities = Object.fromEntries(Object.entries(hass.entities).filter(([id]) => id !== "sensor.cable_modem_status"));
  assert.equal(listBoxes(hass).length, 1);
});

test("Cable Modem Monitor: a renamed status sensor is still told by its attribute", () => {
  const hass = cableModem();
  const rename = (o, from, to) => Object.fromEntries(Object.entries(o).map(([id, v]) => (id === from ? [to, { ...v, entity_id: to }] : [id, v])));
  hass.states = rename(hass.states, "sensor.cable_modem_status", "sensor.rogers_modem");
  hass.entities = rename(hass.entities, "sensor.cable_modem_status", "sensor.rogers_modem");
  assert.equal(discover(hass).scalars.modem, "sensor.rogers_modem");
});

test("Cable Modem Monitor: the default device name is left out of the header, the firmware shown", () => {
  for (const device of ["Cable Modem", "Cable Modem XB7"]) {
    const sub = renderWith(InternetBoxCard, cableModem("Operational", device)).match(/<div class="parts">([\s\S]*?)<\/div>/)[1];
    assert.equal(sub, "<span>Firmware Prod_23.2</span>");
  }
  const sub = renderWith(InternetBoxCard, cableModem("Operational", "Basement modem")).match(/<div class="parts">([\s\S]*?)<\/div>/)[1];
  assert.equal(sub, "<span>Basement modem</span><span>Firmware Prod_23.2</span>");
});

test("SFR Box on FTTH: no DSL sensor, the box is still found by its WAN status or its reboot button (#149)", () => {
  const rows = [
    ["binary_sensor.sfr_box_wan_status", "wan_status", "on", { device_class: "connectivity" }],
    ["binary_sensor.sfr_box_ftth_status", "ftth_status", "on", { device_class: "connectivity" }],
    ["sensor.sfr_box_net_infra", "net_infra", "ftth"],
    ["button.sfr_box_restart", null, "unknown", { device_class: "restart" }],
  ];
  const hass = hassOf("sfr_box", { name: "SFR Box", model: "NB6VAC-FXC-r0" }, rows);
  assert.equal(JSON.stringify(listBoxes(hass)), JSON.stringify([{ value: "box", label: "SFR Box" }]));
  const box = discover(hass);
  assert.equal(box.operator.platform, "sfr_box");
  assert.equal(box.scalars.wan, "binary_sensor.sfr_box_wan_status");
  assert.equal(box.scalars.reboot, "button.sfr_box_restart");
  // Found by the reboot button alone.
  const only = hassOf("sfr_box", { name: "SFR Box", model: "NB6VAC-FXC-r0" }, [rows[3]]);
  assert.equal(listBoxes(only).length, 1);
});
