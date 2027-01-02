# ha-internet-box-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-internet-box-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-internet-box-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-internet-box-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-internet-box-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-internet-box-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-internet-box-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-internet-box-card)](https://github.com/juju35/ha-internet-box-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-internet-box-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/icon.svg" alt="Internet Box Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-internet-box-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/free.svg" alt="Free" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/orange.svg" alt="Orange" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sfr.svg" alt="SFR" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox.svg" alt="Bouygues Telecom" height="40"><br><br>
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/fritz.svg" alt="FRITZ!" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/vodafone.svg" alt="Vodafone" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/telekom.svg" alt="Telekom" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/swisscom.svg" alt="Swisscom" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/salt.svg" alt="Salt" height="40"><br><br>
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/kpn.svg" alt="KPN" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/delta.svg" alt="DELTA Fiber" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/proximus.svg" alt="Proximus" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bt.svg" alt="BT" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/eir.svg" alt="eir" height="40"><br><br>
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/masmovil.svg" alt="MásMóvil" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/telia.svg" alt="Telia" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/tdc.svg" alt="TDC" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bell.svg" alt="Bell" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/optus.svg" alt="Optus" height="40"><br><br>
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="Sagemcom" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/huawei.svg" alt="Huawei" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/zte.svg" alt="ZTE" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/starlink.svg" alt="Starlink" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/cable-modem.svg" alt="Cable modem" height="40">&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/buffalo.svg" alt="Buffalo" height="40">
</p>

Lovelace cards for Home Assistant to monitor an internet box at a glance: download / upload rates, connection, temperatures, fans, storage, Wi-Fi, missed calls and connected devices. They work with the **Freebox**, **Livebox** (Orange, KPN), **SFR Box**, **Bbox** (Bouygues Telecom), **FRITZ!Box**, **Vodafone Station**, **Swisscom Internet-Box**, **Sagemcom F@st** (Proximus, KPN, Telekom, BT, Bell…), **Bell Giga Hub**, **Huawei LTE**, **ZTE Hyperbox**, **Starlink**, **Cable Modem Monitor** (DOCSIS cable modems) and **Buffalo AirStation** integrations ([by country](#supported-integrations)); each section shows only what the box's integration exposes.

Entities are **discovered automatically**, you don't have to pick them one by one.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-internet-box-card&category=plugin)

| Internet Box Card | Internet Box Mini Card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card.png" alt="internet-box-card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/mini-card.png" alt="internet-box-mini-card" width="400"> |

## Features

- Two cards: a full **Internet Box Card** and a compact **Internet Box Mini Card**
- Animated illustrated header (90 px, on both cards): the fibre arriving into the box, Wi-Fi waves to the connected devices and a network strip under the banner; the box model drawn big; offline, the fibre is cut, the Wi-Fi off and the strip turns red. Night picture with a dark Home Assistant theme (day with a light one), forced with `illustration_theme`; `illustration: false` keeps the classic header; animations stop with the system's reduced motion setting
- Detail button at the top right of the mini card: it shows the full card in its place (same box and options), and the collapse button, or a click anywhere outside the card, brings the compact view back (`zoom: false` removes it)
- Automatic discovery of the box entities, whatever the language of the entity ids (several boxes supported)
- Header icon of the kind of connection (fibre, xDSL, 4G / 5G, satellite, else a box) coloured with the state of the internet link like the status pill (green online, orange while the DSL line syncs, red offline or on a line fault, grey unavailable; the operator colour when the box reports no link state), with the operator logo as a badge; accent colour, website and admin links follow the detected operator, and the internet provider of the box model when it is not the integration's (a Bell Home Hub on the Sagemcom F@st integration, a KPN Box 12 on the Livebox one)
- Picture and commercial name of the box model, detected automatically or set with the `model` option, and firmware version
- Connection status and type (FTTH, xDSL, LTE, satellite…), public IPv4 (IPv6 on hover) and uptime, from the box tracker or the integration's own external IP and uptime sensors. The status is the real link state when the integration exposes it (Livebox WAN status, SFR Box WAN / DSL / FTTH status, with "Syncing" while the DSL line trains and "Line fault" on a line defect), else the box's own tracker
- The last speed test of the [Speedtest.net](https://www.home-assistant.io/integrations/speedtestdotnet/) or [Fast.com](https://www.home-assistant.io/integrations/fastdotcom/) integration (download, upload, ping) next to the uptime, found automatically, or of another speed test (LibreSpeed…) set in `entities`, with a button that runs a new test (its icon turns while it runs)
- Sensors of your choice for the box's values and the speed test, in YAML or in the visual editor
- Download / upload rates, in bytes (kB/s, MB/s) or bits (kb/s, Mb/s), with their last 24 hours drawn behind each tile, on the full card and the mini card (recorder statistics)
- Internet outages history (`show_outages`): the availability of the month, its number of outages and the longest one, a calendar of the month (a tile a day: green without outage, amber under 5 min, orange under 30 min, red longer; a tap on a day opens its 24 hours, with the time and the length of each outage), the last three outages (date, length, a line cut or a restart of the box) and a foldable **Downtime · 12 months** section (a bar a month and the availability over the year), from the recorder history of the internet link; the banner's ground strip becomes the month (a segment a day, today outlined), and during an outage the pill reads "Offline · 12 min" and the subtitle "Outage since 21:12"
- Temperature gauges and fans speed
- Storage: free space of the disk partitions and RAID status
- Services: Wi-Fi state, missed calls and connected devices (the mini card footer always shows the missed calls, orange when there are some)
- A switch next to the Wi-Fi state (Services tile, header chip and mini card footer) turns the box's Wi-Fi on, or off after a confirmation popup; hidden while the Wi-Fi switch is unavailable
- A check button next to the missed calls marks them as read, shown only when there are missed calls and the integration has that button
- A restart button at the top right of the full card reboots the box, after a confirmation popup; shown only when the integration exposes it
- Colors turn orange / red when a threshold is crossed (temperatures, disk usage, missed calls); the temperature and disk usage thresholds can be set
- Click any value (except a connected devices count made over several trackers) to open its Home Assistant history (more-info dialog)
- Click the operator logo to open its website, and the box picture to open the box admin interface
- Visual editor in the dashboard UI for both cards (no YAML needed)
- Light and dark mode, 22 languages (English, French, German, Spanish, Serbian Cyrillic and Latin, Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek, see [Translations](#translations))
- Unavailable entities (for example while the box restarts) are shown as unavailable, not as Wi-Fi off or 0 missed calls; the restart button is disabled meanwhile
- Sections view: the full card needs at least 9 columns, the mini card 6; on a narrow card the box picture gets smaller then hidden, and the status pill shows only its coloured dot
- Single file, no external dependency: the box pictures and operator logos are embedded (a provider whose logo file is not in `images/` shows the connection icon without a badge)

## Supported integrations

Each section shows only what the integration exposes. Built-in integrations ship with Home Assistant; custom ones are installed from their repository.

### France

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/freebox.png" alt="" width="16"> [Freebox](https://www.home-assistant.io/integrations/freebox/) (built in) | Free: Freebox Ultra, Pop, Delta, Revolution, mini 4K | Rates, connection, IP, uptime, temperatures, fans, storage, RAID, Wi-Fi, missed calls (mark as read), connected devices, reboot |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox.png" alt="" width="16"> [Livebox](https://github.com/cyr-ius/hass-livebox-component) (custom) | Orange: Livebox 4 to 7, Livebox S, Livebox Fibre | Line rates (xDSL) or WAN GPON / SFP / Optical ONT / fiber interface rates (fibre, including the Arcadyan and Sagemcom Livebox Fibre and the Livebox 4 behind an external ONT), WAN status and link type (the fibre line is also recognised from the `fiber_*` sensors), Wi-Fi, missed calls (clear), connected devices, reboot |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sfr.svg" alt="" width="16"> [SFR Box](https://www.home-assistant.io/integrations/sfr_box/) (built in) | SFR: SFR Box 7, 8, NB6VAC | DSL line sync rates, shown as "Line rate" (the integration has no throughput sensor, so no download / upload traffic nor 24 h curve), WAN / DSL / FTTH status (plus the DSL training, line status and access network sensors when enabled, they are disabled by default), temperature, reboot |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sfr.svg" alt="" width="16"> [SFR Box Plus](https://github.com/Dujonkev/sfr-box-plus) (custom) | SFR: SFR Box 8 | Internet and FTTH status, WAN IPv4 / IPv6, last boot, access network, temperature, Wi-Fi switch, reboot (the integration has no throughput sensor, so no download / upload traffic) |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox.svg" alt="" width="16"> [Bbox](https://www.home-assistant.io/integrations/bbox/) (built in, YAML) or its fork <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox.svg" alt="" width="16"> [custom_bbox](https://github.com/earion68/hass_custom_bbox) (custom, YAML) | Bouygues Telecom: Bbox Fibre, Ultym, Miami | Download / upload bandwidth, uptime. The fork reaches the firmwares the built-in one can no longer connect to since Home Assistant 2022.7 (SSL `DH_KEY_TOO_SMALL`); both create the same sensors |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox.svg" alt="" width="16"> [Bouygues Bbox](https://github.com/cyr-ius/hass-bbox2) (custom, config flow) | Bouygues Telecom: Bbox Wi-Fi 7, Fibre, Ultym, Miami | Download / upload rates, link status, public IPv4 / IPv6, uptime, Wi-Fi switch, missed calls (1.6.0 and later), connected devices, reboot. Before 1.6.0 its sensors have no translation key: they are recognised by their default entity id (`_download_speed`, `_upload_speed`, `_uptime`, `_ip_address`, `_ipv6_address`, `_link_status`, `button…_restart`), so keep those suffixes when renaming them with these versions |

### Germany

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/fritz.svg" alt="" width="16"> [FRITZ!Box Tools](https://www.home-assistant.io/integrations/fritz/) (built in) | AVM / FRITZ!: every FRITZ!Box (DSL, cable, fibre, LTE), from 1&1, O2, Telekom and the shops; also sold in Austria, Switzerland and the Netherlands | Download / upload rates, WAN connection, external IPv4 / IPv6, uptime, CPU temperature, main Wi-Fi switch, connected devices, reboot (not the reconnect button); the DSL line sync rates when there is no traffic sensor |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/vodafone.svg" alt="" width="16"> [Vodafone Station](https://www.home-assistant.io/integrations/vodafone_station/) (built in) | Vodafone: WiFi 6 Station (CGA6444VF) | Download / upload rates, active connection (DSL, fibre…), external IPv4 / IPv6, uptime, main Wi-Fi switch, connected devices, reboot (not the reconnect buttons) |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="" width="16"> [Sagemcom F@st](https://github.com/imicknl/ha-sagemcom-fast) (custom) | Telekom: Speedport Pro | Connected devices, reboot |

### Italy, United Kingdom, Ireland

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/vodafone.svg" alt="" width="16"> [Vodafone Station](https://www.home-assistant.io/integrations/vodafone_station/) (built in) | Vodafone Italy: Power Station (SHG3000), Power Station WiFi 6 (SHG3060), WiFi 6 Station (RHG3006), H300S; Vodafone UK: Ultra Hub, Vox 3.0 (THG3000); Vodafone Ireland: Gigabox | As in Germany above |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="" width="16"> [Sagemcom F@st](https://github.com/imicknl/ha-sagemcom-fast) (custom) | BT (UK): Smart Hub (F@st 5364); eir (Ireland): F3000 (F@st 5366SD) | Connected devices, reboot |

### Switzerland

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/swisscom.svg" alt="" width="16"> [Swisscom Internet-Box](https://www.home-assistant.io/integrations/swisscom/) (built in) | Swisscom: Internet-Box light, standard, plus | Connected devices only (the integration does presence detection and has no entity for the box itself): the box is the integration, its picture is the Internet-Box one |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="" width="16"> [Sagemcom F@st](https://github.com/imicknl/ha-sagemcom-fast) (custom) | Salt: FibreBox X6 (F@st 5688T) | Connected devices, reboot |

### Netherlands, Belgium

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox.png" alt="" width="16"> [Livebox](https://github.com/cyr-ius/hass-livebox-component) (custom) | KPN: Box 12 (Livebox OS) | As for the Livebox, with the KPN colour and links |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="" width="16"> [Sagemcom F@st](https://github.com/imicknl/ha-sagemcom-fast) (custom) | KPN: Experia Box 12 (F@st 5359), F@st 4360Air; DELTA Fiber / Zeelandnet: F@st 3890V3; Proximus (Belgium): b-box 3 (F@st 3865b) | Connected devices, reboot |

### Spain, Nordics

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="" width="16"> [Sagemcom F@st](https://github.com/imicknl/ha-sagemcom-fast) (custom) | MásMóvil (Spain): F@st 5655V2; Telia (Sweden): F@st 5370e; TDC (Denmark): F@st 5380 | Connected devices, reboot |

### Canada, Australia

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bell.svg" alt="" width="16"> [Bell Giga Hub](https://github.com/miskopisko/ha-gigahub) (custom) | Bell (Canada): Giga Hub (F@st 5690) | Internet download / upload rates, internet status, public IP, uptime (last boot), fibre module temperature, connected devices, reboot. The integration has no Wi-Fi switch, so no Wi-Fi tile. For the fibre rates (Fibe TV and voice included), set `rate_down` / `rate_up` in the `entities` option |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sagemcom.svg" alt="" width="16"> [Sagemcom F@st](https://github.com/imicknl/ha-sagemcom-fast) (custom) | Bell (Canada): Home Hub 3000 (F@st 5566), Home Hub 4000 (F@st 5689), Giga Hub (F@st 5689E, 5690); Optus (Australia): F@st 3864 | Connected devices, reboot |

<a id="any-country-4g--5g-and-satellite"></a>

### Any country: 4G / 5G, satellite and cable

| Integration | Boxes | Discovered |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-mobile.svg" alt="" width="16"> [Huawei LTE](https://www.home-assistant.io/integrations/huawei_lte/) (built in) | Huawei 4G / 5G routers (B535, B818, H122…), whatever the mobile operator | Download / upload rates, mobile connection, WAN IPv4 / IPv6, uptime, Wi-Fi state (read only), connected devices, reboot |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/zte.svg" alt="" width="16"> [ZTE Hyperbox](https://github.com/timniklas/hass-zte_hyperbox) (custom) | ZTE MC8810 Hyperbox 5G Lite | Download / upload rates, connection and reboot, recognised by their kind (data rate, connectivity, restart) as the card does not know the integration's own keys |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/starlink.svg" alt="" width="16"> [Starlink](https://www.home-assistant.io/integrations/starlink/) (built in) | Starlink dish | Download / upload throughput, connectivity, uptime (last restart), reboot |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/cable-modem.svg" alt="" width="16"> [Cable Modem Monitor](https://github.com/solentlabs/cable_modem_monitor) (custom) | DOCSIS cable modems of any provider (Rogers, Shaw, Comcast Xfinity, Cox, Spectrum, Vodafone Kabel…) | Modem status (DOCSIS lock and health: online, degraded, offline), uptime (last boot time), firmware, reboot. The integration has no throughput sensor: to show rates, set your own sensors with the `entities` option (`rate_down`, `rate_up`), for example a Derivative helper of *Total Downstream Bytes* |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/buffalo.svg" alt="" width="16"> [Buffalo AirStation](https://github.com/AudricSan/ha-buffalo-airstation) (custom) | Buffalo AirStation routers (Japan), tested on the WSR-1166DHPL2 | Internet state, IPv4 / IPv6 addresses, connected devices. The router gives no throughput nor uptime: set the sensors of the built-in [UPnP/IGD](https://www.home-assistant.io/integrations/upnp/) integration in `entities` (`rate_down`, `rate_up`, `boot`) |

## Prerequisites

Home Assistant 2024.8 or later, and one of the integrations above configured.

The connected devices count uses the `device_tracker` entities of the integration, which are often disabled by default: enable the ones you want to follow. The Bell Giga Hub counts them itself, in a sensor.

On a Freebox, the restart button needs the **Freebox settings modification** permission: if pressing it fails with an `insufficient_rights` error, open Freebox OS ([mafreebox.freebox.fr](https://mafreebox.freebox.fr)) → **Freebox settings** → **Access management** → **Applications**, and allow **Modification des réglages de la Freebox** for the **Home Assistant** application.

## Installation

<!-- ha-marketplace:exclude-start -->
### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-internet-box-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to. The resource is `/local/community/ha-internet-box-card/internet-box-card.js`.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-internet-box-card` — Type: **Dashboard**
3. Open **Internet Box Card** and click **Install**
4. Clear your browser cache and refresh

### Manual

1. Download `internet-box-card.js` and the `internet-box-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-internet-box-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/internet-box-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

### Upgrading from Freebox Card

The cards were called **Freebox Card** / **Freebox Mini Card** before version 2.0.0. The former types `custom:freebox-card` and `custom:freebox-mini-card` stay registered, so existing dashboards keep working. After updating, check that the dashboard resource points to `internet-box-card.js`: since 3.0.0 the releases no longer attach the former `freebox-card.js` copy.

## Configuration

### Visual editor

Edit a dashboard, click **Add card** and search for **Internet Box Card** or **Internet Box Mini Card**. The box is preselected; pick another one in the list if you have several, set an optional title, choose the sections to display, the rate unit and the language. The preview updates live, and options left at their default are kept out of the generated YAML.

### Minimal

```yaml
type: custom:internet-box-card
```

```yaml
type: custom:internet-box-mini-card
```

### Full options

```yaml
type: custom:internet-box-card
box: 0123456789abcdef0123456789abcdef
title: My box
model: delta
admin_url: https://mafreebox.freebox.fr
show_image: true
show_logo: true
illustration: true
illustration_theme: auto
show_network: true
show_system: true
show_storage: true
show_services: true
show_outages: true
outage_entity: binary_sensor.livebox_wan_status
# A probe that reports at regular intervals: its last successful check proves the line up for 15 minutes
outage_check: sensor.probe_last_success
outage_check_max_age: 900
temp_warning: 70
temp_critical: 85
disk_warning: 80
disk_critical: 95
rate_unit: bits
language: fr
entities:
  speedtest:
    download: sensor.librespeed_download
    upload: sensor.librespeed_upload
    ping: sensor.librespeed_ping
    run: button.librespeed_run
```

```yaml
type: custom:internet-box-mini-card
box: 0123456789abcdef0123456789abcdef
title: My box
model: livebox_7
admin_url: http://livebox.home
show_image: true
show_logo: true
illustration: true
illustration_theme: auto
show_network: true
show_system: true
zoom: true
rate_unit: bits
language: fr
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `box` | both | First box found | Box to display: its device id, for the Bbox its entity-id prefix, for the Swisscom Internet-Box `platform:swisscom` (only needed with several boxes, pick it in the visual editor) |
| `title` | both | Box model | Card title |
| `show_title` | both | `true` | Show the title in the header (e.g. `false` under a section heading of your own) |
| `show_subtitle` | both | `true` | Show the subtitle under the title |
| `model` | both | Detected | Box model, for its picture and the default title (see [Supported models](#supported-models)). Needed for the Bbox, whose integration exposes no model |
| `admin_url` | both | Operator default | Admin interface opened when clicking the box picture (Freebox: `https://mafreebox.freebox.fr`, Livebox: `http://livebox.home`, SFR: `http://192.168.1.1`, Bbox: `https://mabbox.bytel.fr`, FRITZ!Box: `http://fritz.box`, Swisscom: `http://internetbox.home`, Huawei LTE: `http://192.168.8.1`, Starlink: `http://192.168.100.1`…; else the box's own configuration URL when the integration gives one, as Sagemcom F@st does) |
| `show_image` | both | `true` | Show the box picture |
| `show_logo` | both | `true` | Show the header icon of the connection, coloured with the link state, with the operator logo (opens the operator website when clicked) |
| `illustration` | both | `true` | Illustrated header: the internet scene (fibre, Wi-Fi waves, connected devices, the box drawn big, the link state) on a 90 px banner; `false` keeps the classic header |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | Picture of the illustrated header: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `show_network` | both | `true` | Download / upload rates (and IPv4, uptime on the full card) |
| `show_history` | both | `true` | 24 h curve behind the download / upload tiles, from the recorder's 5-minute statistics (rate sensors with a `state_class`), on a time axis: the curve breaks where the recorder has no data |
| `show_outages` | both | `false` | Internet outages history (full card, and the mini card's detail view): month availability, outages and longest, calendar of the month, the last outages and the foldable twelve months, from the recorder history of the link entity, fetched again every 5 minutes; the banner's ground strip shows the month. An outage is the link entity's offline state (a WAN / connectivity binary sensor `off`, the router tracker `not_home`, the modem `offline`); one with a boot of the box within it or 2 minutes after is a restart, else a line cut. A line cut says which line went down from the kind of connection (fibre, DSL, cable, 4G / 5G, satellite); a restart during which the box's firmware changed (`installed_version` of its `update` entity, or the router tracker's `firmware_version`) is a restart for a firmware update. The time the entity is `unknown` or `unavailable` is neither online nor an outage: it is left out of the availability, a line says how much time is known and how much is not (from 1 % of the month), and the availability is *Undetermined* when the state was never known. Days and months without a known state, or older than the recorder's history, are greyed, with how long it is kept (see [Keeping the outages history](#keeping-the-outages-history)) |
| `show_outage_coverage` | both | `false` | With `show_outages`: always tells what the availability of the month covers, e.g. *100.00 % over 29 d 23 h known · 1 h 0 min without data*. By default, the line only comes when 1 % of the month or more is without data. The time without data is never counted as an outage |
| `outage_period` | both | `month` | With `show_outages`: `month`, the calendar month; `30_days`, today and the 29 days before it, for the availability, the outages (with their total time), the longest one, the calendar, what it covers and the banner's strip. The twelve months do not change |
| `outage_entity` | both | Status pill's entity | Entity whose history tells the outages: a WAN or connectivity `binary_sensor`, the router's `device_tracker`, or a status `sensor` (`online` / `offline`) |
| `outage_check` | both | — | With `show_outages` and `outage_check_max_age`: entity whose state is the time of the probe's last successful check, a timestamp `sensor` or an `input_datetime` with a date and a time (see [Checks at regular intervals](#checks-at-regular-intervals)) |
| `outage_check_max_age` | both | — | Longest time, in seconds, a successful check proves the line up. Without it, `outage_check` changes nothing |
| `show_system` | both | `true` | Temperatures and fans (hottest temperature on the mini card) |
| `show_storage` | both | `true` | Disk partitions and RAID status |
| `show_speedtest` | both | `true` | The last speed test in the network section (download, upload and ping, in the rate unit chosen; its time on hover), with a button that runs a new one: Speedtest.net's and Fast.com's sensors are refreshed (their integration runs a test), another speed test's needs `entities.speedtest.run`; its icon turns until the new results, 3 minutes at most: the [Speedtest.net](https://www.home-assistant.io/integrations/speedtestdotnet/) integration's, else [Fast.com](https://www.home-assistant.io/integrations/fastdotcom/)'s (download only), or the sensors of `entities.speedtest` |
| `entities` | both | — | Sensors of your choice (see below) |
| `show_services` | both | `true` | Wi-Fi, missed calls and connected devices |
| `temp_warning` | both | `75` | Temperature (in °C, whatever the sensor's unit) from which a temperature turns orange |
| `temp_critical` | both | `90` | Temperature (in °C) from which a temperature turns red |
| `disk_warning` | both | `80` | Disk usage (in % used) from which a partition turns orange (full card); `storage_warning` before 2.8.0, still read |
| `disk_critical` | both | `90` | Disk usage (in % used) from which a partition turns red (full card); `storage_critical` before 2.8.0, still read |
| `zoom` | mini | `true` | Detail button at the top right: shows the full card in place of the mini card, with the same options (so the full card's `show_*` options can be set on the mini card too, in its visual editor as well), and back |
| `rate_unit` | both | `bytes` | Rates unit: `bytes` (kB/s, MB/s) or `bits` (kb/s, Mb/s) |
| `language` | both | Auto | Force language: `en`, `fr`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

### Keeping the outages history

The outages history is the recorder's: Home Assistant keeps 10 days by default, so the calendar and the twelve months show older days greyed, with a line "History kept 10 days". To see a whole year, keep more days in `configuration.yaml`, for every entity:

```yaml
recorder:
  purge_keep_days: 400
```

or only for the entities the outages need (the link entity, the box's boot sensor or tracker, its `update` entity, the one of `outage_check`), with an automation that runs `recorder.purge_entities` on the others, or by excluding the noisy entities from the recorder (`recorder: exclude:`).

### Checks at regular intervals

A probe that says "connected" at 8:00, then at 12:00, without any report in between, does not prove four hours online. If yours also gives the time of its last successful check, the card can leave the time without proof out of the availability:

```yaml
type: custom:internet-box-card
show_outages: true
outage_entity: binary_sensor.probe_wan
outage_check: sensor.probe_last_success
outage_check_max_age: 900 # seconds
```

- The time the link entity says is up, more than `outage_check_max_age` after the last successful check, is unknown: left out of the availability and of the time known, and told on its day of the calendar: a hatched strip, and the hours in the detail a tap on the day opens. It is never counted as an outage.
- The outages are still those of the link entity: they stay in the calendar, the count and the list, checked or not.
- Before the first check in the history, everything is unknown, and the outages of that time do not weigh on the availability. Without any successful check in the period, the availability is *Undetermined* and the card names the entity.
- **Only for probes that report at regular intervals**, with a time that moves on at each successful check: leave both options out for an entity that is only written when its state changes. Take a maximum somewhat longer than the interval of the probe (e.g. 900 for a check every 10 minutes), or each late report leaves a gap.
- The checks are read from the recorder, like the outages: the entity must be recorded, and its history goes no further back than the recorder keeps it (see [Keeping the outages history](#keeping-the-outages-history)). A check every minute kept for a year is half a million states to read: prefer a longer interval, or a shorter history.

### Sensors of your choice

The cards find the box's sensors and the speed test by themselves. `entities` sets others: a speed test of another integration (LibreSpeed, Speedtest Tracker, a sensor of your own) or a box value read from another sensor. The box rates and the speed test can be picked in the visual editor too, under **Sensors of your choice**.

| Key | Value |
|---|---|
| `speedtest` | `download`, `upload` and `ping` sensors of a speed test (in Mbit/s and ms, or any unit Home Assistant gives them); set, they replace Speedtest.net's. `run`: the entity that starts a test, for the card's speed test button: a button or an `input_button` (pressed), a script (run) or an automation (triggered) |
| `rate_down`, `rate_up` | The box's download and upload rates |
| `sync_down`, `sync_up` | The line's sync rates |
| `ip`, `boot`, `wifi`, `missed` | The public IP address, the last boot, the Wi-Fi switch, the missed calls |
| `devices` | A sensor that counts the connected devices, shown instead of the count of the box's trackers |

Each value is an entity id, set under `entities` (not at the root of the card, and not `true`):

```yaml
type: custom:internet-box-card
entities:
  wifi: switch.my_box_wifi
  devices: sensor.my_box_connected_devices
```

## Supported models

The model is detected from the box device (model id or name); set `model` to force another picture, for example when the detection fails. The French operators' boxes have their own stylised drawings; the boxes of the other integrations are drawn with a generic form factor (router, hub, tower, 4G / 5G box, dish), never a copy of the product, and keep their own model name from the device (a "FRITZ!Box 7590", a "Huawei B535-232").

### France

#### Freebox (Free)

Without a detected model or `model` option, no box picture is shown.

| Freebox Ultra | Freebox Pop | Freebox Delta | Freebox Revolution | Freebox mini 4K |
|:---:|:---:|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/freebox-ultra.svg" alt="Freebox Ultra" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/freebox-pop.svg" alt="Freebox Pop" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/freebox-delta.svg" alt="Freebox Delta" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/freebox-revolution.svg" alt="Freebox Revolution" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/freebox-mini-4k.svg" alt="Freebox mini 4K" width="120"> |
| `ultra` (v9) | `pop` (v8) | `delta` (v7) | `revolution` (v6) | `mini_4k` |

#### Livebox (Orange)

| Livebox 7 | Livebox 6 | Livebox 5 | Livebox 4 | Livebox S |
|:---:|:---:|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox-7.svg" alt="Livebox 7" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox-6.svg" alt="Livebox 6" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox-5.svg" alt="Livebox 5" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox-4.svg" alt="Livebox 4" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/livebox-s.svg" alt="Livebox S" width="120"> |
| `livebox_7` | `livebox_6` | `livebox_5` | `livebox_4` | `livebox_s` |

#### SFR Box

| SFR Box 8 | SFR Box 7 | SFR Box (NB6VAC) |
|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sfr-box-8.svg" alt="SFR Box 8" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sfr-box-7.svg" alt="SFR Box 7" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/sfr-nb6vac.svg" alt="SFR Box NB6VAC" width="120"> |
| `sfr_box_8` | `sfr_box_7` | `sfr_nb6vac` |

#### Bbox (Bouygues Telecom)

The legacy Bbox integration (and its `custom_bbox` fork) exposes no device model: set the picture with the `model` option. With the Bouygues Bbox integration (hass-bbox2), the Bbox Wi-Fi 7 (Sagemcom F@st 5696b) is detected from its device model.

| Bbox Wi-Fi 7 | Bbox Fibre | Bbox Ultym | Bbox Miami |
|:---:|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="Bbox Wi-Fi 7" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox-fibre.svg" alt="Bbox Fibre" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox-ultym.svg" alt="Bbox Ultym" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/bbox-miami.svg" alt="Bbox Miami" width="120"> |
| `bbox_wifi7` | `bbox_fibre` | `bbox_ultym` | `bbox_miami` |

### Germany

#### FRITZ!Box

The model name comes from the device; the picture is a generic router, or a tower for the cable models (FRITZ!Box 6xxx).

| FRITZ!Box | FRITZ!Box Cable |
|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="FRITZ!Box" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="FRITZ!Box Cable" width="120"> |
| `fritz_box` | `fritz_box_cable` |

#### Vodafone Station (Germany, Italy, United Kingdom, Ireland)

| Power Station | WiFi 6 Station | Ultra Hub | Gigabox | Vox 3.0 | H300S |
|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="Power Station" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-hub.svg" alt="WiFi 6 Station" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="Ultra Hub" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="Gigabox" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-hub.svg" alt="Vox 3.0" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-hub.svg" alt="H300S" width="120"> |
| `vodafone_power_station` | `vodafone_wifi6_station` | `vodafone_ultra_hub` | `vodafone_gigabox` | `vodafone_vox` | `vodafone_h300s` |

#### Sagemcom F@st (by provider and country)

The model number of the F@st gateway gives the provider, whose name, colour and links the card takes. An unknown F@st keeps the Sagemcom name with its own model number.

| Provider | Country | Box | `model` | Picture |
|---|---|---|---|:---:|
| Telekom | Germany | Speedport Pro | `telekom_speedport_pro` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| BT | United Kingdom | Smart Hub (F@st 5364) | `bt_smart_hub` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| eir | Ireland | F3000 (F@st 5366SD) | `eir_f3000` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |
| Salt | Switzerland | FibreBox X6 (F@st 5688T) | `salt_fibrebox_x6` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| KPN | Netherlands | Experia Box 12 (F@st 5359) | `kpn_experia_box_12` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| KPN | Netherlands | F@st 4360Air | `kpn_fast_4360` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |
| DELTA Fiber / Zeelandnet | Netherlands | F@st 3890V3 | `delta_fast_3890` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| Proximus | Belgium | b-box 3 (F@st 3865b) | `proximus_bbox3` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| MásMóvil | Spain | F@st 5655V2 | `masmovil_fast_5655` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |
| Telia | Sweden | F@st 5370e | `telia_fast_5370` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |
| TDC | Denmark | F@st 5380 | `tdc_fast_5380` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |
| Bell | Canada | Giga Hub (F@st 5689E, 5690) | `bell_giga_hub` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| Bell | Canada | Home Hub 4000 (F@st 5689) | `bell_home_hub_4000` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| Bell | Canada | Home Hub 3000 (F@st 5566) | `bell_home_hub_3000` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="tower" width="60"> |
| Optus | Australia | F@st 3864 | `optus_fast_3864` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |
| Other F@st | — | Its own model number | `sagemcom_fast` | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-router.svg" alt="router" width="60"> |

### Switzerland

#### Swisscom Internet-Box

The integration has no entity for the box, so its model is not known: the Internet-Box picture is always shown.

| Internet-Box |
|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-hub.svg" alt="Internet-Box" width="120"> |
| `internet_box` |

### Netherlands

#### KPN Box 12 (Livebox integration)

| KPN Box 12 |
|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-hub.svg" alt="KPN Box 12" width="120"> |
| `kpn_box_12` |

The KPN Experia boxes are Sagemcom F@st gateways, see above.

<a id="any-country-4g--5g-and-satellite-1"></a>

### Any country: 4G / 5G, satellite and cable

| Huawei LTE | ZTE Hyperbox 5G Lite | Starlink | Cable modem |
|:---:|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-mobile.svg" alt="Huawei LTE" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-mobile.svg" alt="ZTE Hyperbox 5G Lite" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-dish.svg" alt="Starlink" width="120"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/images/generic-tower.svg" alt="Cable modem" width="120"> |
| `huawei_lte_router` | `zte_mc8810` | `starlink` | `cable_modem` |

## Screenshots

While the box is running, the card animates: the cooling fan spins at its live speed. It settles to a still card when it stops (and honours `prefers-reduced-motion`).

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/fan.gif" alt="fan" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/fan-dark.gif" alt="fan, dark theme" width="400"> |

### Operators

The full card with what each integration exposes, by country: the Freebox shows every section (rates, connection, temperatures, fan, storage, Wi-Fi, calls, devices, restart); the Livebox its line rates, Wi-Fi, missed calls (with the clear button), connected devices and restart button; the SFR Box its DSL line sync rates ("Line rate"), temperature and restart button; the Bbox its bandwidth (picture set with `model: bbox_fibre`); the others what is listed in [Supported integrations](#supported-integrations).

| Country | Operator | Light | Dark |
|---|---|---|---|
| France | Freebox (Free) | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card.png" alt="Freebox (Free) card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-dark.png" alt="Freebox (Free) card dark" width="400"> |
| France | Livebox (Orange) | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-livebox.png" alt="Livebox (Orange) card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-livebox-dark.png" alt="Livebox (Orange) card dark" width="400"> |
| France | SFR Box | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-sfr.png" alt="SFR Box card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-sfr-dark.png" alt="SFR Box card dark" width="400"> |
| France | Bbox (Bouygues Telecom) | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-bbox.png" alt="Bbox (Bouygues Telecom) card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-bbox-dark.png" alt="Bbox (Bouygues Telecom) card dark" width="400"> |
| Germany | FRITZ!Box | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-fritz.png" alt="FRITZ!Box card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-fritz-dark.png" alt="FRITZ!Box card dark" width="400"> |
| Germany, Italy, UK, Ireland | Vodafone Station | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-vodafone.png" alt="Vodafone Station card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-vodafone-dark.png" alt="Vodafone Station card dark" width="400"> |
| Switzerland | Swisscom Internet-Box | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-swisscom.png" alt="Swisscom Internet-Box card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-swisscom-dark.png" alt="Swisscom Internet-Box card dark" width="400"> |
| Netherlands | KPN Box 12 | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-kpn.png" alt="KPN Box 12 card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-kpn-dark.png" alt="KPN Box 12 card dark" width="400"> |
| Canada (and every Sagemcom F@st provider) | Bell Home Hub 4000 (Sagemcom F@st) | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-sagemcom.png" alt="Bell Home Hub 4000 (Sagemcom F@st) card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-sagemcom-dark.png" alt="Bell Home Hub 4000 (Sagemcom F@st) card dark" width="400"> |
| Any | Huawei LTE | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-huawei.png" alt="Huawei LTE card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-huawei-dark.png" alt="Huawei LTE card dark" width="400"> |
| Any | ZTE Hyperbox | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-zte.png" alt="ZTE Hyperbox card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-zte-dark.png" alt="ZTE Hyperbox card dark" width="400"> |
| Any | Starlink | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-starlink.png" alt="Starlink card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-starlink-dark.png" alt="Starlink card dark" width="400"> |
| Any (cable) | Cable modem (Cable Modem Monitor) | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-cable.png" alt="Cable modem card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-cable-dark.png" alt="Cable modem card dark" width="400"> |

### Outages history

With `show_outages: true`: the month as a calendar, the last outages and the twelve months folded (first row), then unfolded (second row); the third row is the last 30 days (`outage_period: 30_days`), the fourth a day opened in the calendar, with the checks of a probe (`outage_check`), the fifth the banner during an outage, the fibre cut and today red on the month strip.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages.png" alt="outages history" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-dark.png" alt="outages history, dark theme" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-months.png" alt="outages history, twelve months unfolded" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-months-dark.png" alt="outages history, twelve months unfolded, dark theme" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-30-days.png" alt="outages of the last 30 days" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-30-days-dark.png" alt="outages of the last 30 days, dark theme" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-day.png" alt="a day opened in the outages calendar" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outages-day-dark.png" alt="a day opened in the outages calendar, dark theme" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outage-now.png" alt="banner during an outage" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/card-outage-now-dark.png" alt="banner during an outage, dark theme" width="400"> |

### Mini card

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/mini-card.png" alt="mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/mini-card-dark.png" alt="mini card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/mini-card-zoom.png" alt="mini card, detail view" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-internet-box-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card dark, detail view" width="400"> |

The second row is the mini card after a click on its detail button (top right): the full card, with the collapse button in the same place.

## How it works

The cards read the entity and device registries of Home Assistant and keep the entities of the supported box integrations (`freebox`, `livebox`, `sfr_box`, `sfr_box_plus`, `bbox` (legacy or hass-bbox2) / `custom_bbox`, `fritz`, `vodafone_station`, `swisscom`, `sagemcom_fast`, `gigahub`, `huawei_lte`, `zte_hyperbox`, `starlink`, `cable_modem_monitor`, `buffalo_airstation`). Each box's sensors are recognized by their integration's own translation keys (for the Freebox: `rate_down`, `rate_up`, `missed`, `wifi`, `partition_free_space`, `raid_degraded`), so entity ids translated in another language (for example `sensor.freebox_vitesse_de_telechargement`) and renamed entities are supported. The legacy Bbox integration is a YAML platform without devices nor unique ids, so its sensors are not in the entity registry: they are found in the states by their entity-id suffix (`_currently_used_download_bandwidth`…). The Bouygues Bbox integration (hass-bbox2) shares the `bbox` domain and registers a device; before its version 1.6.0 its sensors have no translation key: the box's own entities are then matched by their entity-id suffix (`_download_speed`…). The box picture and the header logo, colour and links follow the detected operator, or the provider of the detected model (Sagemcom F@st and KPN boxes). A box with no rate sensor is found by its restart button (Sagemcom F@st) or its internet status sensor (SFR Box Plus); the Swisscom integration has only the trackers of the connected devices, so the integration itself is the box. On the ZTE Hyperbox, whose keys the card does not know, the rates are the data-rate sensors whose name says download / upload, and the connection and restart entities are found by their device class. A restart button with a translation key of its own is a reconnect button (FRITZ!Box, Vodafone), never taken for the reboot. Cable Modem Monitor's entities have no translation key either: the modem is found by its status sensor, told by its `docsis_status` attribute, whose state gives the status pill; its last boot time and restart button are matched by their entity-id suffix.

The box itself is the device of the download rate sensor (on a Livebox fibre line, which has no `down_rate` / `up_rate` sensor, the rates of the `WAN_GPON`, `WAN_SFP`, `veip0`, `Optical ONT` (Livebox 4 behind an external ONT) or `fiber` interface statistics sensors, never those of the Wi-Fi, Ethernet or DS-Lite interfaces; since the Livebox integration 3.0.0 they share the `interface_rate_rx` / `interface_rate_tx` key and the interface is read from the entity id). A Livebox without any of these rate sensors is still found by its WAN status binary sensor (`connectivity`) or its restart button (`restart_btn`); its fibre line is recognised from its `fiber_rx` / `fiber_tx` / `fiber_power_*` sensors when the WAN status reports no usable `link_type`. The Livebox missed calls are counted from the `callmissed` binary sensor's `missed_calls` list (its `callers` sensor counts every call, missed or not, and is only a fallback filtered on the missed ones). Temperature and fan sensors are recognized by their `temperature` device class and `rpm` unit, disk partitions by their parent device, and connected devices by the config entry they share with the box (with a single box, the connected devices trackers that have no device are counted too). The **mark calls as read** and **reboot** buttons are found by their translation key (the reboot button also by its `restart` device class). On a Freebox, the connection type, IP addresses and uptime come from the attributes of its `device_tracker`. The connection status comes from the integration's connectivity binary sensors when it has some (Livebox `connectivity` with its `link_type` attribute; SFR Box `wan_status`, else `dsl_status` / `ftth_status`, with the `dsl_training`, `dsl_line_status` and `net_infra` sensors), else from the box's `device_tracker` (Freebox). The Freebox integration gives the boot date without a time zone, in the system time zone of the Home Assistant process, and the card reads it in the time zone of Home Assistant (**Settings → System → General**). Both match on Home Assistant OS and Supervised; in a Docker container, start Home Assistant with `TZ` set to the same time zone (for example `-e TZ=Europe/Paris`), otherwise the uptime is off by the UTC offset. When the registry is not available, English Freebox entity ids (`sensor.freebox_download_speed`…) are used as a fallback.

Thresholds:

| Value | Orange | Red |
|---|---|---|
| Temperatures | 75 °C | 90 °C |
| Disk usage | 80 % | 90 % |
| Missed calls | 1 | — |

Temperatures are shown in the unit of their sensor (°F with the imperial unit system) and compared to these thresholds after conversion to °C.

## Development

```bash
npm install
npm run build        # bundles src/internet-box-card.js + the embedded logos (images/*.svg) into dist/internet-box-card.js
npm run check        # builds and checks the card (run in CI)
npm run screenshots  # renders the cards with mock data (scripts/mock-states.mjs, scripts/mock-operators.mjs) into screenshots/ (and fan.gif / fan-dark.gif, needs ffmpeg)
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built file to the release, which is where the Marketplace installs it from.

### Releasing

1. Bump `version` in `package.json`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-internet-box-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `internet-box-card.js` with its translation files

## Translations

The cards auto-detect the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-internet-box-card/blob/main/LICENSE)

Freebox and Free are trademarks of Free SAS, Livebox and Orange of Orange SA, SFR of SFR SA, Bbox and Bouygues Telecom of Bouygues Telecom SA. This project is not affiliated with any of them.

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
