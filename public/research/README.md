# Research library

Local reference library for validating and enriching the Grenadier Technical Reference portal (`index.html`).

**Constraints:** Independent aftermarket guide — no dealer-only scrapes presented as owned content; no INEOS brand assets; cite grassroots/open sources. See Project Context in the Agent Store.

## Layout

| Path | Purpose |
|---|---|
| `claims-register.md` | Every factual claim on the portal + location, wording, cited support, status |
| `citations.md` | Every external URL / named reference (Sources registry + inline/BOM use) |
| `osint-findings.md` | Wave 2 OSINT merged; Wave 3 validation cross-links |
| `sources/` | One markdown note per major cited source (provenance, license, what it supports) |
| `audio/` | DIY audio upgrade paths — factory OSINT, L1–L3 packages, tap-point matrix (portal: Audio tab · `index.html?tab=audio` / `audio.html` shim) |
| `media/` | Install-visual media catalogs (towing + audio) — link-out candidates only; portal sections `#tow-install-visuals` / `#audio-install-visuals` |

Related (sibling dirs):

| Path | Purpose |
|---|---|
| `../diagrams/` | Wiring-diagram provenance + integration notes; `wiring/` for vendored/linked assets |
| `../vendor/` | Optional clones of upstream repos (e.g. koshari) — empty until Wave 4 |

## Status workflow

1. **Wave 1:** Inventory claims + citations; scaffold tree.
2. **Wave 2:** OSINT search → `osint-findings.md` + `sources/` notes (merged from Project Store).
3. **Wave 3:** Validate claims → `confirmed` / `supported` / `conflict` / `unverified` / `incorrect`. Corrections brief in Agent Store `docs/validation-corrections-brief.md`.
4. **Wave 4–5 (applied):** Site corrections on `master` + wiring link/iframe attribution (no SVG vendoring; no LICENSE on grenwiring-svg). Soft caveats for ECU IDs / domain bitrates; Haberl / Magna / Desert Rose / GlobeGuard Sources.

## How to add a source note

Create `sources/<short-kebab-name>.md` with: URL, access date, license (if any), what portal claims it allegedly supports, IP/risk notes, and excerpts only when freely redistributable. Prefer links + summaries over wholesale copies.

## Refresh log

### 2026-12-14

Community wiring sheets from `koshari-dev/grenwiring-svg` are vendored under `public/diagrams/wiring/`, pinned to `3c6b72d8287d9f8772cd380fc41d880b4c845258` (2026-12-19). The Grenadier schematics and workshop sheets are the same drawings as the 2026-12-02 import. The two later commits only add `misc/` files, which the importer does not copy. The owner accepted the copy knowing the upstream repo has no license. The sheets are credited on `/wiring` and are outside both the MIT code license and the CC BY 4.0 content license. Original site writing and the two e61 diagrams moved to CC BY 4.0 (`LICENSE-CONTENT`). Re-import with `node scripts/kb/sync-wiring.mjs <sha>`. The weekly watcher says when a re-sync is available.

### 2026-12-07

Four research agents swept diagnostics, towing, audio and vehicle news (briefs in `kb/research-briefs.md`). The first run of the watcher (`kb/README.md`) checked links and prices. Changes:

- **Bus model.** The community wiring repo added workshop bus-topology sheets on 2026-12-02. FA-CAN is only PCM ↔ ETGW. EGS, GWS and SCR sit on LP-CAN behind the PCM. FlexRay joins PCM, ESC and ETGW. TTC and PDC are on Body-CAN. The head unit has its own HMI-CAN. The OBD port uses a dedicated D-CAN, and the ETGW runs LIN-1 (SCM) and LIN-2 (immobiliser). Updated `lib/portal/buses.ts`, `ecus.ts`, the bus schematic, and the architecture paper's correction note. Claims C-001 and C-016 to C-020 in `claims-register.md` are superseded by this.
- **Tools.** AVD licence terms, the $3,500/yr Dealer Edition, and changelog v4.7.0. Desert Rose is now a TestFlight beta with 400+ users (Aug 2026). GlobeGuard service reset is live and TPMS announced. ETAS and the Desert Rose VIN tool moved.
- **Towing.** The Redarc Tow-Pro Elite is now $290 and RHWK-004 is $30; BOM item 4 had pointed at the controller page. Added the Agile Offroad bracket kit, other 2-inch receivers, and the ORGG-TW2 listing status. Added forum reports on the pin 9 wire colour and Prodigy P2 warnings, and the Redarc Tow-Pro Link (fit unverified). The Top RV Hopkins link is dead.
- **Audio.** Car-U V3 and V4M prices are unchanged. Added Car-U's smaller kits and three install videos. The Audison B-CON product page is gone.
- **Vehicle.** US assembly from 2028 and BYD talks for Hambach (INEOS, 2026-11-24). No new INEOS recalls at NHTSA or Transport Canada since 2025. NHTSA files Quartermaster under GRENADIER.
- **Not settled.** Forum threads sit behind a bot challenge, so forum-only claims (findings from search snippets) are marked as forum reports. Low-confidence items not applied: the factory premium audio price, and Android Auto on Android 16 (MY23).
