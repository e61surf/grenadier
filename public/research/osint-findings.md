# OSINT findings — Grenadier control systems

**Wave:** 2 complete · Wave 3 validation done · Wave 4–5 portal corrections applied  
**Scope:** Public and open sources only (GitHub, forums, blogs, standards, NHTSA filings, supplier bulletins, fuse maps, commercial aftermarket tool pages).  
**Not affiliated** with INEOS Automotive. Do not treat dealer-only manuals as owned content.  
**Merged:** 2026-10-16 from Project Store `docs/osint-grenadier-control-systems.md` + `internal/osint-findings-for-local-merge.md`  
**Companion:** Local `citations.md`, `claims-register.md`, `sources/`

Confidence key: **high** = primary doc / multi-source agreement · **med** = credible secondary / single strong source · **low** = anecdotal, marketing, or contradicted.

---

## 1. Network architecture

### What public sources agree on

| Claim | Confidence | Notes | Claim cross-links |
| --- | --- | --- | --- |
| Vehicle uses a central **Entry & Terminal Gateway (ETGW)** between OBD/diagnostic path and ECUs | **high** | Named explicitly in NHTSA/OEM TSBs (e.g. IATSB004354v3) and aftermarket tool ECU lists | C-006, C-013, C-023 |
| Multiplex architecture includes **CAN** (and community discussion of **LIN**; FlexRay sometimes mentioned) | **med** | Forum / schematic discussion; not a full OEM network whitepaper in open web | C-016–C-020 |
| OBD-II DLC under steering column / driver footwell; CAN on pins **6/14** (ISO 15765 / SAE J1962) | **high** | Owner posts + TSB wording (“VCI connected to the OBD port in the driver’s footwell”) | C-007, C-008 |
| Diagnostic CAN at legislated **500 kbps** (ISO 15765-4 context) | **high** for DLC rate | Does **not** alone prove every internal domain is 500 kbps | C-001, C-008, C-009 |
| Domain labels **FACAN / CHCAN / BodyCAN** and “three HS-CAN domains @ 500 kbps” | **med** | `GrenadierBusTopology_MY24.svg` (Magna title block, V0.29, 14.12.2022) prints 500k on each. No public measurement | C-001, C-016–C-018 |
| Magna Steyr = series development partner | **high** | Official INEOS media release | C-005 |
| BMW B58/B57 + ZF 8HP powertrain hardware; vehicle electronics are **INEOS-specific** (BMW ISTA/E-Sys not drop-in) | **high** | OEM partner announcements + owner/tech interviews | C-046–C-049 |

### Open projects / diagrams

- **[koshari-dev/grenwiring-svg](https://github.com/koshari-dev/grenwiring-svg)** — public SVG schematics including bus topology, `ETGW.svg`, `BCM.svg`, `TRM.svg`, power/towing/mod diagrams. Forum: [grenadier wiring schematic SVG github repo](https://www.theineosforum.com/threads/grenadier-wiring-schematic-svg-github-repo.12422109/). **No LICENSE file** (GitHub license null). A copy is vendored at `3c6b72d` (2026-12-19) and shown on `/wiring`, with attribution, and is not claimed as owned content. The Grenadier drawings match the 2026-12-02 workshop import. **Confidence:** **high** existence; **med** electrical accuracy.
- Forum **Electrical System Schematics** resource (MY24 zip / V1.00 dated 14/12/2022) — often permission-gated. Pre-release / PTO3 caveats noted.

### Conflict flags

| Claim seen on live site / wild | Conflict | Claims |
| --- | --- | --- |
| Sole “Bosch ETGW” / jointly Magna Steyr & Robert Bosch for gateway | Haberl Supplier Bulletin 2021 + Haberl press: **entry system + engine↔network gateway**. Magna Steyr = series engineering. Forum also says “ETGW developed by Bosch.” → unresolved multi-supplier attribution | C-005, C-010, C-013, C-023, C-056 |
| “Post-2024 CAN bus fully encrypted” (DVA Mechanics) | Conflicts with Desert Rose / AVD / Grade-X UDS workflows. Likely conflates gateway filtering / SecOC with blanket encryption | (not a portal claim; reject if proposed) |
| NHTSA **26V104000** ↔ Grenadier TRM | **Ford** ITRM recall (F-150, Super Duty, etc.) — **not** INEOS | C-035, C-101 |
| Pelican “verified SAE J1979 PIDs” | Pelican page showed **“Tester needed”** (2026-10-16). As of 2026-12-20 the URL redirects to OBDb GitHub search `https://github.com/orgs/OBDb/repositories?q=ineos`, which has no Grenadier repository | C-086 |

---

## 2. ETGW / gateway

1. **Grenadier Supplier Bulletin – Partner Edition 2021** (PDF mirror): Haberl Electronic “supplies two essential components… the **entry system** and the **gateway that connects the engine to the electronic architecture**.” [defender2.net PDF](https://www.defender2.net/gallery/albums/userpics/24776/Grenadier-Supplier-Bulletin-Partner-Edition-2021.pdf) · [haberl-electronic.de](https://www.haberl-electronic.de/de/unternehmen/aktuelles/news/systemkomponenten-fuer-den-ineos-grenadier.html). **Confidence:** **high** for Haberl as gateway/entry supplier (2021 partner marketing).
2. **Type-approval / RF labels** on forum for Haberl entry hardware (Immo Reader `7M-7E7-X64-DSR`, Remote `7M-7E7-X66-DSR`). **Confidence:** **med**.
3. **OEM diagnostic naming:** Grade-X / TSB screens show **“ETGW – Entry & Terminal Gateway”**. Example: [oemdtc IATSB004354v3](https://oemdtc.com/tsb/11035632/). **Confidence:** **high** for official module name.
4. **Fuse power feeds labeled ETGW:** FI16 30A, FI19 15A, FI37 run-crank includes ETGW, FU05 5A. [fuseboxinfo 2025](https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses) (bot-challenged from some clients; Wave 1 local note used 2023 map). **Confidence:** **med–high**.
5. **Forum functional model:** OBD read broadly; authenticated write / SecurityAccess / coding gated; cloud token via Grade-X path. **Confidence:** **med**.

**Aftermarket:** Distinguish **Haberl engine/entry gateway hardware** vs **Bosch Grade-X diagnostic security stack** — both appear in public narrative; roles overlap in community language.

---

## 3. ECU IDs / module inventory

### Officially named modules (TSB / tool lists)

Engine (DME/DDE), SCR, GWS, TCM/EGS, EHPS, BCM, PDC, FCM/RVC, ACM, CCU, E.call, ESC, **ETGW**, HU, SCM, TTC, **TRM**. Sources: [diagnostics-tspro.com Diagnostics Update 2026](https://diagnostics-tspro.com/news/diagnostics-update-2026) · OEMDTC TSB extracts.

**Node count:** Desert Rose ~17 MY23 diesel / ~18 discovered; GlobeGuard/AVD marketing ~19. Use **16–19** range. **Confidence:** **med**.

### Arbitration IDs (`0x068x` family)

| Claim | Confidence | Status |
| --- | --- | --- |
| Live site table: req ~`0x0618`–`0x06BB`, many `0x068x`/`0x06Ax`, response **−0x80**, ZF unified req/res | **low (public OSINT)** | **No independent public table** outside Filbey/e61 live page. Dieter invites private PM of CAN IDs — not published. |
| `0x07DF` wakes only a subset (~4); full discovery needs sequential physical addressing | **med** | Desert Rose / forum narrative |

**Wave 3 priority:** Lab capture (can-utils / Desert Rose / AVD) before treating ID map as citation-grade.

---

## 4. UDS / DID

| Topic | Finding | Confidence |
| --- | --- | --- |
| Transport | UDS over ISO-TP / CAN via OBD | **high** |
| Read/clear many DTCs without Grade-X | Desert Rose, GlobeGuard, DIY | **high** / **med** for “all hard faults” |
| Service reset / coding / SecurityAccess | Historically Grade-X; commercial tools now claim reset/coding/TPMS | **med–high** that gated writes exist |
| Identification DIDs (F18x / VIN-class) | Expected; Desert Rose reports VIN/SW/HW | **med** |
| NRC `0x33` on unprotected writes | Community + UDS-consistent | **med** |
| Detailed DID map (`0xF101` CAFD, BCM TPMS hex, HU coding blocks) | Capability class supported; **addresses unverified** in public OSINT | **low–med** |

---

## 5. Wiring / power

| Asset | URL | Confidence |
| --- | --- | --- |
| grenwiring-svg | https://github.com/koshari-dev/grenwiring-svg | **high** existence / **med** accuracy |
| Fuse aggregator | fuseboxinfo 2023/2025 Grenadier maps | **med–high** |
| Main fuses thread | theineosforum main-fuses | **high** for fuse *types* |
| Rok_Dr supplement / cockpit fuse illustration | forum resources | **med** |

Prefer factory aux / DTP / AFB paths over CAN taps. Dual-battery Redarc BCDC diagram exists in grenwiring-svg.

---

## 6. Towing / TRM

| Finding | Confidence |
| --- | --- |
| TRM named ECU; FI14 40A, which also feeds FI31 (25A, 7-pin +12 V); trailer brake provision is FI13 (40A) feeding FI25 (25A) on the MY24 sheet | **high** |
| NA under-seat TBC pigtail; TRM RR quarter; BLU/ORG tap when VIO/ORG dead | **high** (community) |
| OEM tow needs TRM + harness + hitch + software enable | **med–high** |
| Diode/isolation when splicing Redarc/Tekonsha to BLU/ORG | **med** |
| **NHTSA 26V104000 / Ford 26C10 = Ford ITRM — not Grenadier** | **high** (NHTSA ack letter RCAK-26V104-7010) |

---

## 7. Tools / software (bookmark)

| Tool | Role | Confidence |
| --- | --- | --- |
| Bosch Grade-X | Dealer diagnostic / flash / coding (cloud) | **high** |
| Bosch ESI[tronic] Evolution | Independent shop; ~8 petrol / ~7 diesel claimed on forum | **med** |
| Desert Rose | Offline iOS multi-ECU read/clear — https://desertrose.app/ | **high** existence |
| Agile AVD | Windows; coding/TPMS/service; **$449.99** — https://agileoffroad.com/ | **high** marketing |
| GlobeGuard BASIC INEOS | Hardware + app; service reset per 2026 reviews — https://globeguard.ch | **high** |
| Pelican / OBDb | Former Pelican page was **“Tester needed”**; URL now redirects to OBDb GitHub INEOS search with no Grenadier repository | **low** for portal “verified” claim |
| Autel | No official Grenadier support (2025 staff) | **high** for unsupported |
| Open stacks | SocketCAN, udsoncan, can-isotp, SavvyCAN — no public Grenadier DBC | **high** as tools |

---

## 8. Citation validation priorities (Wave 3)

1. Soften/caveat “Bosch ETGW” → Haberl hardware + Bosch Grade-X roles.
2. Hold `0x068x` ID table pending vehicle capture.
3. Delete Ford 26V104000 ↔ Grenadier TRM link.
4. Fix Pelican “verified PIDs” wording.
5. Domain bitrates: read from the V0.29 topology drawing on 2026-12-31 (500k). Still wants a measurement on a truck.
6. Cite Red Noland #1 carefully — Part 4 covers B58/ZF/Tremec powertrain, **not** Magna Steyr+Bosch electronics partnership (use INEOS Magna press + Haberl bulletin instead).
7. Wiring integration: vendored 2026-12-14 at the owner's request, with attribution, outside the MIT and CC BY 4.0 grants. See `public/diagrams/wiring/NOTICE.md`.

---

## 9. Suggested next steps

1. The grenwiring-svg copy is vendored without an upstream license, by owner decision on 2026-12-14. A later license from the maintainers should replace this note.
2. Capture OBD arbitration ID pairs on a known MY vehicle.
3. Pull additional NHTSA TSB PDFs naming ECU lists.
4. Seek NCA/OFCOM/FCC exhibits for Haberl RF modules beyond forum photos.
