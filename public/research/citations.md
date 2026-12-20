# Citations — Grenadier portal (`index.html`)

Inventory of external links and named references used by the live portal. Wave 1 extract + Wave 3 link health.

**Excluded (build/CDN, not content cites):** `cdn.tailwindcss.com`, Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`).

**Counts:** 62 entries in `REFERENCES[]` (Sources tab); 46 inline content `<a href>` tags; 9 BOM item URLs; **62 unique content URLs** after merge.

## Wave 3 link health (2026-10-16 spot-check)

HTTP checks via `curl` (browser UA where needed). **200** = resolves; **403** = present but bot/WAF blocked from this agent (not necessarily dead for users); Facebook returns 200 but content is often login-gated.

| REF # | Result | Notes |
|---:|---|---|
| 1 Red Noland Part 4 | **200** (browser UA; bare curl 403) | Resolves. Content is B58/ZF/Tremec powertrain — **does not support** Magna Steyr+Bosch electronics claim used inline. |
| 2–3, 6, 8, 10, 12–17, 20–22, 25–28, 30–32, 34–41, 44–52 | **200** | theineosforum.com threads OK |
| 4 Pelican | **200** (2026-10-16); **302** as of 2026-12-20 | Wave 3: page showed **“Tester needed”**. The Pelican URL now redirects to `https://github.com/orgs/OBDb/repositories?q=ineos`. OBDb currently has no Grenadier parameter repository. |
| 5 FuseBoxInfo 2023 | **403** Cloudflare challenge | Likely alive for browsers; agent cannot scrape. Prefer also cite 2025 map URL. |
| 7 Expedition HQ UCR9000 | **200** | OK |
| 9 eBay.at Parts Box | not rechecked this pass | Regional store URL — recheck before publish if used prominently |
| 11, 19, 33, 43 Facebook group posts | **200** HTTP | Login/group gated; fragile cites — prefer Desert Rose site / forum mirrors |
| 18 Agile AVD | **200** | Price **$449.99** confirmed |
| 23 Grade-X Software Informer | **403** Cloudflare | Weak tertiary cite for dealer tool version; keep ETAS #24 as primary |
| 24 ETAS Cloud Diagnostics | **200** | OK |
| 29 Optimotive | **403** Forbidden | Page may geo/bot-block; company exists — note fragile |
| 42 Tactic Engineering Ford Ranger article | **200** | **Wrong topical cite** — Ford Ranger road-trip article, not Grenadier overland hardware. Flag as mis-cited. |
| 53 grenwiring-svg GitHub | **200** | **No LICENSE** (404 LICENSE; GitHub license null) |
| 54 grenadierwiring.netlify.app | **200** | OK |
| 55 Desert Rose VIN tool | **200** | OK |
| 56–59 Redarc / Tekonsha / ORGG | **200** | OK |
| 60–61 udsoncan / SavvyCAN | **200** | OK |
| 62 GAP IIDTool | **200** | OK |

### OSINT-only URLs (not yet in Sources tab — enhancement candidates)

| URL | Purpose |
|---|---|
| https://www.defender2.net/gallery/albums/userpics/24776/Grenadier-Supplier-Bulletin-Partner-Edition-2021.pdf | Haberl gateway/entry primary |
| https://www.haberl-electronic.de/de/unternehmen/aktuelles/news/systemkomponenten-fuer-den-ineos-grenadier.html | Haberl press |
| https://ineosgrenadier.com/en/us/news/ineos-automotive-announces-engineering-partner-for-the-grenadier-development | Magna Steyr series partner |
| https://static.nhtsa.gov/odi/rcl/2026/RCAK-26V104-7010.pdf | Proves 26V104000 is **Ford** (use to justify removal, not as Grenadier cite) |
| https://desertrose.app/ | Desert Rose product home |
| https://globeguard.ch | GlobeGuard INEOS tool |
| https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses | Newer fuse map (also CF-challenged) |
| https://oemdtc.com/tsb/11035632/ | ETGW named in TSB |
| https://diagnostics-tspro.com/news/diagnostics-update-2026 | Public ECU name checklist |

## Sources-tab registry (`REFERENCES[]`)

| # | Cat | Title | URL | Also used inline / BOM |
|---:|---|---|---|---|
| 1 | CAN_UDS | Part 4 – A Deep Dive into the INEOS Grenadier's Powertrain — Red Noland INEOS Grenadier | https://www.rednolandineosgrenadier.com/blog/2025/september/5/building-the-grenadier-ndash-part-4-ndash-a-deep-dive-into-the-ineos-grenadier-rsquo-s-powertrain.htm | inline `<a>` in tab `overview` as “Magna Steyr and Robert Bosch GmbH”; inline `<a>` in tab `heritage` as “Red Noland Powertrain Deep Dive ↗” |
| 2 | CAN_UDS | Looking for REAL OBD2 / CAN Bus Experts — The INEOS Forum | https://www.theineosforum.com/threads/looking-for-real-obd2-can-bus-experts.12421509/ | inline `<a>` in tab `ecosystem` as “CAN Bus Experts Thread ↗” |
| 3 | CAN_UDS | AVD Vehicle Health Scans - Post yours! — The INEOS Forum | https://www.theineosforum.com/threads/avd-vehicle-health-scans-post-yours.12422390/ | inline `<a>` in tab `ecosystem` as “AVD Health Scans Thread ↗” |
| 4 | CAN_UDS | INEOS OBD-II repositories — OBDb (GitHub) | https://github.com/orgs/OBDb/repositories?q=ineos | inline `<a>` in tab `ecosystem` as “OBDb GitHub search for INEOS”. The former Pelican Grenadier PID page redirects here. |
| 5 | TOOLS_HW | INEOS Grenadier 2023 Fuse Box Diagram & Assignments — FuseBoxInfo | https://fuseboxinfo.com/index.php/cars/113-ineos/5460-ineos-grenadier-2023-fuses | inline `<a>` in tab `overview` as “2023 Fuse Box Map ↗”; Towing BOM item 6: 12 AWG & 16 AWG Automotive GPT/TXL Wire + 15A Inline Fuse (15–20 ft) |
| 6 | CAN_UDS | Service Reset Procedure / Oil Change (Dealer Scan Tools) — The INEOS Forum | https://www.theineosforum.com/threads/service-reset-procedure-oil-change-currently-only-possible-with-dealer-level-scan-tools.12415359/page-7 | — |
| 7 | TOOLS_HW | UCR9000 OBD2 Diagnostic Scanner for INEOS Grenadier & Quartermaster — Expedition HQ | https://expeditionhq.com.au/product/ucr9000-obd2-diagnostic-scanner-ineos-grenadier-quartermaster/ | inline `<a>` in tab `ecosystem` as “Expedition HQ UCR9000” |
| 8 | TOOLS_HW | Has anyone installed a push start / remote start ignition? (ETGW & Key LIN) — The INEOS Forum | https://www.theineosforum.com/threads/has-anyone-installed-a-push-start-remote-start-ignition.12415261/page-2 | — |
| 9 | TOOLS_HW | Parts Box OEM — INEOS Grenadier Genuine Control Units — eBay.at | https://www.ebay.at/str/partsboxoem/GRENADIER/_i.html?store_cat=39847893017 | — |
| 10 | TOOLS_HW | AUSTRALIA: Third Party Suppliers for the INEOS Grenadier and QM — The INEOS Forum | https://www.theineosforum.com/threads/australia-third-party-suppliers-for-the-ineos-grenadier-and-qm.12414010/page-41 | — |
| 11 | CAN_UDS | Dieter Reuter — Project Desert Rose (Grenadier OBD2) Reverse Engineering Post | https://www.facebook.com/groups/754330368649291/posts/2232344700847843/ | inline `<a>` in tab `ecosystem` as “Grenadier OBD2 ("Desert Rose")” |
| 12 | CAN_UDS | EGR Service & Diagnostics — The INEOS Forum | https://www.theineosforum.com/threads/egr-service.12422535/ | — |
| 13 | CAN_UDS | OBD Codes & DTC Mapping — The INEOS Forum | https://www.theineosforum.com/threads/obd-codes-etc.12410760/ | — |
| 14 | CAN_UDS | ECU Coding / Cracking on the Grenadier — The INEOS Forum | https://www.theineosforum.com/threads/ecu-coding-cracking.12418501/ | inline `<a>` in tab `heritage` as “The INEOS Forum — ECU Coding / Cracking ↗” |
| 15 | TOOLS_HW | What tester are you using on your Grenadier? (Ancel BM700 G20/G21 Workaround) — The INEOS Forum | https://www.theineosforum.com/threads/what-tester-are-you-using-on-your-grenadier.12415404/page-2 | inline `<a>` in tab `heritage` as “Ancel BM700 manual G20/G21 selection ↗” |
| 16 | CAN_UDS | Right to Repair & Independent Diagnostics — The INEOS Forum | https://www.theineosforum.com/threads/right-to-repair.12417601/page-2 | — |
| 17 | CAN_UDS | Americas — Oil Change Reset Procedures — The INEOS Forum | https://www.theineosforum.com/threads/oil-change-reset.12419214/page-2 | — |
| 18 | TOOLS_HW | Agile Vehicle Diagnostics (AVD) for INEOS Grenadier — Agile Offroad | https://agileoffroad.com/products/agile-vehicle-diagnostic-for-ineos-grenadier-by-agile-offroad | inline `<a>` in tab `heritage` as “Agile Offroad AVD”; inline `<a>` in tab `ecosystem` as “Agile Offroad Product Page ↗”; inline `<a>` in tab `ecosystem` as “Agile Offroad”; inline `<a>` in tab `ecosystem` as “Agile Offroad AVD ↗” |
| 19 | CAN_UDS | Reliable OBD Scanners for the Grenadier — INEOS Community Group | https://www.facebook.com/groups/754330368649291/posts/1476408213108166/ | — |
| 20 | CAN_UDS | Agile Servicing Software — Service Reset, TPMS Management and More — The INEOS Forum | https://www.theineosforum.com/threads/agile-servicing-software-service-reset-tpms-management-and-more%E2%80%A6.12421872/ | — |
| 21 | TOOLS_HW | Diagnostic Device Options (Page 1) — The INEOS Forum | https://www.theineosforum.com/threads/diagnostic-device.12416554/ | — |
| 22 | TOOLS_HW | Diagnostic Device Options (Page 2) — The INEOS Forum | https://www.theineosforum.com/threads/diagnostic-device.12416554/page-2 | — |
| 23 | CAN_UDS | Bosch GRADE-X Runtime 2.0 (SAIC-GRADE-X.exe) Overview | https://grade-x-runtime.software.informer.com/ | — |
| 24 | CAN_UDS | ETAS Cloud-Hosted Diagnostics Solution for Vehicle Service | https://www.etas.com/en/products-services/diagnosis-information-solutions/cloud-hosted-diagnostics-solution/ | inline `<a>` in tab `ecosystem` as “ETAS Cloud Diagnostics ↗”; inline `<a>` in tab `ecosystem` as “ETAS Cloud-Hosted Diagnostics”; inline `<a>` in tab `ecosystem` as “Bosch Grade-X Runtime 2.0 ↗” |
| 25 | TOOLS_HW | Agile AVD Tool — Scanner Software Capabilities — The INEOS Forum | https://www.theineosforum.com/threads/agile-avd-tool-the-ineos-grenadier-scanner-software-tool-that-does-more-than-you-think.12422454/ | — |
| 26 | CAN_UDS | Op-Ed: Why OEM Software Tools Differ from Agile's AVD Tool — The INEOS Forum | https://www.theineosforum.com/threads/op-ed-sorry-your-ineos-software-tool-will-not-be-able-to-do-what-agile%E2%80%99s-avd-tool-currently-can.12423015/ | — |
| 27 | CAN_UDS | AVD Tool — ADAS OFF Coding Release — The INEOS Forum | https://www.theineosforum.com/threads/avd-tool-adas-off-releasing-very-soon-get-prepared.12422590/ | inline `<a>` in tab `ecosystem` as “ADAS Off Coding Thread ↗” |
| 28 | TOWING | NA Trailer Brake Controller Install (Master Technical Thread) — The INEOS Forum | https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/ | inline `<a>` in tab `trm` as “NA Brake Controller Thread ↗” |
| 29 | CAN_UDS | Optimotive — Automotive Diagnostics Consultancy (ODX & As-Built Engineering) | https://optimotive.co.uk/consultancy/ | inline `<a>` in tab `ecosystem` as “Optimotive” |
| 30 | CAN_UDS | I'm ready to start spending some intimate time with the CAN bus — The INEOS Forum | https://www.theineosforum.com/threads/im-ready-start-spending-some-intimate-time-with-the-can-bus.12420832/ | — |
| 31 | TOOLS_HW | Grenadier Wiring Schematic SVG GitHub Repo Announcement — The INEOS Forum | https://www.theineosforum.com/threads/grenadier-wiring-schematic-svg-github-repo.12422109/ | inline `<a>` in tab `ecosystem` as “Forum Discussion ↗” |
| 32 | TOWING | Redarc Diode or Not? (Back-Feed Analysis) — The INEOS Forum | https://www.theineosforum.com/threads/redarc-diode-or-not.12422073/ | inline `<a>` in tab `trm` as “Redarc Diode Thread ↗”; Towing BOM item 5A: standard rectifier 1N5408 (3 A / 1000 V) or 6A10 (6 A / 1000 V), not a 10 A Schottky |
| 33 | CAN_UDS | Dealer Service & Regional Support Discussion — INEOS Community | https://www.facebook.com/groups/754330368649291/posts/2271337036948609/ | — |
| 34 | TOWING | Trailer Wiring and Hitch Install — All Aftermarket (Path B) — The INEOS Forum | https://www.theineosforum.com/threads/trailer-wiring-and-hitch-install-all-aftermarket.12417254/ | — |
| 35 | TOWING | Brake Controller Trigger Wire (Pin 9 BLU/ORG vs VIO/ORG) — The INEOS Forum | https://www.theineosforum.com/threads/brake-controller-trigger-wire.12419544/ | — |
| 36 | TOWING | Installed 4-Wire Trailer Harness on Truck — The INEOS Forum | https://www.theineosforum.com/threads/installed-4-wire-trailer-harness-on-truck.12417080/ | — |
| 37 | TOWING | Q&A Americas — Class III Tow Hitch Options and Installation — The INEOS Forum | https://www.theineosforum.com/threads/class-iii-tow-hitch-options-and-installation.12412154/ | — |
| 38 | TOWING | NA Trailer Brake Controller Install (Page 10 — Pinouts & Testing) — The INEOS Forum | https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-10 | — |
| 39 | TOWING | USA 7-Pin Round Brake Controller Wiring — The INEOS Forum | https://www.theineosforum.com/threads/usa-7-pin-round-brake-controller-wiring.12415154/ | Towing BOM item 2: Hopkins / Curt 4-Flat to 7-Way RV Blade Adapter Socket |
| 40 | TOWING | OEM Tow Hitch & TRM Retrofit Install — The INEOS Forum | https://www.theineosforum.com/threads/oem-tow-hitch-install.12421889/ | — |
| 41 | TOWING | EP105: Tow Hook Bracket for INEOS Grenadier 4X4 2024 — The INEOS Forum | https://www.theineosforum.com/threads/ep105-tow-hook-bracket-for-ineos-grenadier-4x4-2024-by-summer-auto-parts.12415773/ | — |
| 42 | TOOLS_HW | Overland Hardware & Mounting Engineering Reference — Tactic Engineering | https://www.tacticengineering.com/blogs/news/7-common-ford-ranger-problems-on-a-road-trip-and-how-to-fix-them | — |
| 43 | TOWING | Adding Tow Hitch Afterward & Dealer Grade-X Retrofit Quotes — INEOS Community | https://www.facebook.com/groups/754330368649291/posts/1787407755341542/ | — |
| 44 | TOWING | Factory or Aftermarket Trailer Wiring Comparison — The INEOS Forum | https://www.theineosforum.com/threads/factory-or-aftermarket-trailer-wiring.12420123/ | — |
| 45 | TOWING | Trailer Light Malfunction Error Message (Page 2 — 21W Load Resistors) — The INEOS Forum | https://www.theineosforum.com/threads/trailer-light-malfunction-error-message.12414920/page-2 | — |
| 46 | TOWING | Trailer Light Malfunction Error Message (Page 1 — LED & Euro 13-Pin) — The INEOS Forum | https://www.theineosforum.com/threads/trailer-light-malfunction-error-message.12414920/ | inline `<a>` in tab `trm` as “"Trailer Light Malfunction" warnings” |
| 47 | TOWING | NA Trailer Brake Controller Install (Page 14 — Diode Orientation) — The INEOS Forum | https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-14 | Towing BOM item 7: Uninsulated Butt Connectors, Adhesive Heat-Shrink & Split Loom |
| 48 | TOWING | NA Trailer Brake Controller Install (Page 13 — Under-Seat Loom) — The INEOS Forum | https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-13 | — |
| 49 | TOWING | The Dreaded 10-Pin Plug & Auxiliary Harness — The INEOS Forum | https://www.theineosforum.com/threads/the-dreaded-10-pin-plug.12412412/page-2 | — |
| 50 | TOWING | Switched Trailer Module Aux Power (14.1V vs 14.2V Smart Alternator & 300ms Key Pause) — The INEOS Forum | https://www.theineosforum.com/threads/switched-trailer-module-aux-power.12422244/ | inline `<a>` in tab `trm` as “Forum analysis ↗” |
| 51 | TOWING | Fieldmaster Towing & Retrofit Options — The INEOS Forum | https://www.theineosforum.com/threads/made-offer-on-fieldmaster-towing-question.12421946/ | — |
| 52 | TOWING | NA Trailer Brake Controller Install (Page 6 — Early MY24 Trigger Fix) — The INEOS Forum | https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-6 | — |
| 53 | TOOLS_HW | koshari-dev/grenwiring-svg — Open-Source INEOS Grenadier Vector Schematics Repository | https://github.com/koshari-dev/grenwiring-svg | inline `<a>` in tab `overview` as “koshari-dev/grenwiring-svg ↗”; inline `<a>` in tab `ecosystem` as “GitHub Repo ↗”; inline `<a>` in tab `ecosystem` as “koshari-dev/grenwiring-svg ↗”; inline `<a>` in tab `references` as “koshari-dev GitHub ↗” |
| 54 | TOOLS_HW | Grenadier Wiring Interactive SVG Web Viewer (ETGW, AFB, Towing, Redarc BCDC) | https://grenadierwiring.netlify.app | inline `<a>` in tab `overview` as “ETGW.svg Interactive Viewer ↗”; inline `<a>` in tab `ecosystem` as “grenadierwiring.netlify.app”; inline `<a>` in tab `ecosystem` as “Open Interactive Schematic Viewer ↗”; inline `<a>` in tab `references` as “Open ↗”; inline `<a>` in tab `references` as “grenadierwiring.netlify.app ↗” |
| 55 | TOOLS_HW | Desert Rose Web VIN Inspector for INEOS Grenadier (by Dieter Reuter) | https://desertrose.app/vin/ | inline `<a>` in tab `ecosystem` as “Grenadier VIN Inspector ↗”; inline `<a>` in tab `ecosystem` as “Launch Web VIN Decoder ↗”; inline `<a>` in tab `ecosystem` as “Desert Rose (Grenadier OBD2) ↗”; inline `<a>` in tab `references` as “Desert Rose VIN Tool ↗” |
| 56 | TOWING | REDARC Tow-Pro Elite V3 Electric Brake Controller (EBRH-ACCV3-NA) Official Spec | https://www.redarcelectronics.com/us/tow-pro-elite-electric-brake-controller | Towing BOM item 3: REDARC Tow-Pro Elite V3 Electric Brake Controller (EBRH-ACCV3-NA); Towing BOM item 4: REDARC 13ft (4m) Remote Head Extension Cable (RHWK-004) |
| 57 | TOWING | REDARC Encapsulated Protection Device (EPDK-001 7A Blocking Diode) Official Spec | https://www.redarcelectronics.com/us/encapsulated-power-diode | inline `<a>` in tab `trm` as “EPDK-001 diode”; Towing BOM item 5B: REDARC Encapsulated Protection Device (EPDK-001 7A Diode) |
| 58 | TOWING | Tekonsha ZCI™ Zero Contact Interface Universal ModuLite® (Part #119250) | https://www.tekonsha.com/product/119250_zero-contact-universal-modulite | Towing BOM item 1A: Tekonsha ZCI Zero-Contact Interface (119250 KIT) |
| 59 | TOWING | Off-Road Gear Guys (ORGG) — INEOS Grenadier Aftermarket Hitch & Powered Tow Harness | https://offroadgearguys.com | Towing BOM item 1B now cites the ORGG-TW1 product page (see references 71+) |
| 60 | TOOLS_HW | udsoncan — Python Implementation of ISO 14229-1 Unified Diagnostic Services | https://udsoncan.readthedocs.io/en/latest/udsoncan/examples.html | inline `<a>` in tab `ecosystem` as “udsoncan Docs ↗”; inline `<a>` in tab `ecosystem` as “udsoncan + can-isotp + python-can ↗” |
| 61 | TOOLS_HW | SavvyCAN — Cross-Platform Qt CAN Bus Reverse Engineering & ISO-TP Analyzer | https://www.savvycan.com/ | inline `<a>` in tab `ecosystem` as “SavvyCAN Analyzer ↗”; inline `<a>` in tab `ecosystem` as “SavvyCAN (collin80) ↗” |
| 62 | TOOLS_HW | GAP Diagnostic IIDTool (Defender L663 CCF Reference Comparison) | https://www.gap-diagnostic.com/products/iidtool/ | inline `<a>` in tab `heritage` as “GAP Diagnostic IIDTool”; inline `<a>` in tab `heritage` as “GAP Diagnostic IIDTool” |
| 91 | TOWING | Redarc Tow-Pro LINK — The INEOS Forum | https://www.theineosforum.com/threads/redarc-tow-pro-link.12422803/ | `/towing/tow-pro` LINK callout |
| 92 | TOWING | Brake Controller - Tow Pro LINK by Red Arc - Any NA installs out there? — The INEOS Forum | https://www.theineosforum.com/threads/brake-controller-tow-pro-link-by-red-arc-any-na-installs-out-there.12422790/ | `/towing/tow-pro` LINK callout; Aptiv Deutsch-style connector and CURT 56475 splice |

## Inline / BOM URLs not in Sources registry

_None — all content URLs appear in `REFERENCES[]`._

## Alleged support mapping (high-level)

What each major source cluster is used to support on the site (claimed, not yet validated):

| Cluster | URLs / REF #s | Allegedly supports |
|---|---|---|
| Red Noland powertrain | #1 | Magna Steyr/Bosch partnership; B58/B57 + MG1/MD1 + ZF 8HP heritage |
| Desert Rose / Dieter | #11, #55, #2 | ECU discovery counts, TPMS hex in BCM, offline UDS 0x19/14/22, BLE adapter list |
| Agile AVD | #18, #3, #20, #25–27 | Cloud 0x27, HU coding, ADAS off, service reset, TPMS thresholds, $449.99 |
| koshari wiring | #53, #54, #31 | ETGW/AFB/towing SVG schematics, fuse callouts, interactive viewer |
| FuseBoxInfo 2023 | #5 | Fuse IDs FI16/FI19/FI37/FU05 and power feeds |
| ETAS / Grade-X | #23, #24, #29 | OEM dealership toolchain, cloud seed-key, Optimotive ODX |
| OBDb / Expedition HQ | #4, #7 | J1979 / extended OBD coverage; regional scanner options |
| Open-source stack | #60, #61 | udsoncan / SavvyCAN as aftermarket toolchain foundations |
| JLR comparison | #62 | GAP IIDTool / Defender L663 CCF contrast |
| NA towing master | #28 + pages #38,#47,#48,#52; #32; #35; #39; #45–46; #50; #91–92 | Pinouts, diode, VIO/ORG defect, 7-pin, LED load, 14.1/14.2V, Tow-Pro LINK |
| Product vendors | #56–59 | Redarc Tow-Pro/EPDK, Tekonsha ZCI, ORGG |
| Forum misc diagnostics | #6, #12–17, #19, #21–22, #30 | Oil reset, EGR, OBD codes, right-to-repair, testers |
| Parts / suppliers | #9, #10, #41 | OEM ECU market listings; AU third parties; tow brackets |