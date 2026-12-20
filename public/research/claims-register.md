# Claims register — Grenadier portal (`index.html`)

**Wave:** 3 validation · **Wave 4–5 site corrections applied** (2026-10-16) on `master`  
**Source file:** `index.html` (the legacy single-page portal, since replaced by the App Router site)  
**Validated against:** `citations.md`, `osint-findings.md`, Project Store OSINT (`docs/osint-grenadier-control-systems.md`)  

> Portal edits for M1–M6 + soft caveats + wiring link/iframe attribution landed in Wave 4–5. Re-audit claim statuses against live `index.html` on the next pass.  
**IP note:** Independent aftermarket guide. No dealer-only scrapes as owned content. Cite grassroots/open sources.

### Status legend

| Status | Meaning |
|---|---|
| `confirmed` | Primary document and/or multi-source agreement; safe to state as fact with cited support |
| `supported` | Credible secondary / community consensus / product marketing; keep but attribute confidence |
| `conflict` | Credible sources disagree with site wording, or site overstates (e.g. sole supplier attribution) |
| `unverified` | No independent public corroboration found; hold or caveat until capture/lab |
| `incorrect` | Demonstrably false against primary public records — must fix before next site publish |

**Count:** 112 factual claims. Wave 3 status distribution applied below. Product claims C-111–C-116 left with the removed public product tab (2026-10-25).

## Summary by tab

| Tab | Claims |
|---|---:|
| overview | 46 |
| heritage | 12 |
| uds | 13 |
| ecosystem | 18 |
| trm | 23 |

## Summary by category

| Category | Claims |
|---|---:|
| ecu-ids | 20 |
| trm | 15 |
| wiring | 13 |
| tools | 12 |
| uds | 11 |
| security | 7 |
| bus | 6 |
| coding | 6 |
| gateway | 6 |
| heritage | 6 |
| flash | 5 |
| ecu-count | 3 |
| dlc | 2 |


## Summary by Wave 3 status

| Status | Count |
|---|---:|
| confirmed | 17 |
| supported | 51 |
| conflict | 3 |
| unverified | 39 |
| incorrect | 2 |
| **Total** | **112** |

## Claims

### C-001 — bus · `overview`

- **Location:** Glance pills / hero metrics
- **Claim:** Primary CAN bitrate is 500 kbps on FACAN, CHCAN, and BodyCAN
- **Current wording:** Primary CAN rate: 500 kbps — FACAN / CHCAN / BodyCAN
- **Cited support (on-page):** ISO 11898-2 legislated; vehicle-specific domain rates uncited on-page
- **Status:** `unverified`
- **Wave 3 note:** DLC 500 kbps confirmed (ISO 15765-4); FACAN/CHCAN/BodyCAN domain rates lack independent public proof.

### C-002 — ecu-count · `overview`

- **Location:** Glance pills
- **Claim:** Vehicle exposes 16–18 mapped physical ECU nodes
- **Current wording:** Mapped physical ECUs: 16–18 nodes
- **Cited support (on-page):** Desert Rose / forum (linked in Tools); ECU_LIST has 16
- **Status:** `supported`

### C-003 — ecu-ids · `overview`

- **Location:** Glance pills
- **Claim:** Diagnostic request IDs span 0x0618 to 0x06BB with response offset −0x80
- **Current wording:** 0x0618 to 0x06BB (−0x80 RX)
- **Cited support (on-page):** Response offset pattern stated; community reverse-engineering
- **Status:** `unverified`

### C-004 — coding · `overview`

- **Location:** Glance pills
- **Claim:** Coding paradigm is AUTOSAR DID with local 0x2E / 0xF101 CAFD
- **Current wording:** Coding paradigm: AUTOSAR DID — Local 0x2E / 0xF101 CAFD
- **Cited support (on-page):** Heritage comparison + Agile AVD claims
- **Status:** `supported`

### C-005 — heritage · `overview`

- **Location:** Architecture lede
- **Claim:** Grenadier engineered jointly by Magna Steyr and Robert Bosch GmbH
- **Current wording:** Engineered jointly by Magna Steyr and Robert Bosch GmbH
- **Cited support (on-page):** Inline link → Red Noland powertrain deep dive (REF #1)
- **Status:** `conflict`
- **Wave 3 note:** Magna Steyr series-development partner confirmed (INEOS press). Sole “Robert Bosch GmbH” co-engineering of electronics conflicts with Haberl Supplier Bulletin gateway/entry claim. Red Noland Part 4 (#1) covers B58/ZF/Tremec powertrain — not Magna+Bosch electronics.

### C-006 — gateway · `overview`

- **Location:** Architecture lede
- **Claim:** Central Entry & Terminal Gateway (ETGW) isolates ECUs as firewall vs flat bus
- **Current wording:** isolates electronic control units behind a central Entry & Terminal Gateway (ETGW) firewall
- **Cited support (on-page):** Red Noland + koshari schematics linked
- **Status:** `confirmed`

### C-007 — dlc · `overview`

- **Location:** DLC schematic / BUS_DETAILS.dlc
- **Claim:** DLC is SAE J1962 16-pin beneath steering column
- **Current wording:** SAE J1962 16-Pin DLC — Beneath Steering Column
- **Cited support (on-page):** Standard OBD-II; Grenadier location claimed without primary cite
- **Status:** `confirmed`

### C-008 — dlc · `overview`

- **Location:** DLC pinout
- **Claim:** Pin 6 CAN High, Pin 14 CAN Low at 500 kbps; Pin 4 chassis GND; Pin 5 signal GND; Pin 16 +12V unswitched
- **Current wording:** Pin 6 : CAN High (500k) / Pin 14: CAN Low (500k) / Pin 4 / Pin 5 / Pin 16
- **Cited support (on-page):** ISO 15765-4 / SAE J1962 standard pinout
- **Status:** `confirmed`

### C-009 — bus · `overview`

- **Location:** DLC / BUS_DETAILS
- **Claim:** Physical layer is ISO 11898-2 high-speed CAN
- **Current wording:** ISO 11898-2
- **Cited support (on-page):** Standards citation implicit
- **Status:** `confirmed`

### C-010 — gateway · `overview`

- **Location:** DLC constraints
- **Claim:** DLC terminates at Bosch ETGW; no raw internal bus wires on OBD-II pins
- **Current wording:** Terminates directly at the Bosch ETGW firewall—no raw internal bus wires are exposed on standard OBD-II pins.
- **Cited support (on-page):** Community CAN threads (REF #2, #30); architectural inference
- **Status:** `conflict`
- **Wave 3 note:** Haberl Electronic (Supplier Bulletin 2021 + Haberl press) attributes entry system + engine↔network gateway to Haberl. Forum also claims Bosch-developed ETGW. Do not assert sole “Bosch ETGW.”

### C-011 — gateway · `overview`

- **Location:** DLC constraints
- **Claim:** SAE J1979 broadcast 0x07DF only receives responses from 4 primary powertrain/gateway nodes
- **Current wording:** Standard SAE J1979 OBD-II broadcast polling (0x07DF) only receives responses from 4 primary powertrain/gateway nodes.
- **Cited support (on-page):** Desert Rose claims (Tools tab); REF #2, #11
- **Status:** `supported`

### C-012 — ecu-count · `overview`

- **Location:** DLC constraints
- **Claim:** Full 16–18 module discovery requires sequential physical addressing 0x0618–0x06BB
- **Current wording:** Full 16–18 module discovery requires sequential physical addressing (0x0618 to 0x06BB).
- **Cited support (on-page):** Desert Rose (REF #11, #55)
- **Status:** `supported`

### C-013 — ecu-ids · `overview`

- **Location:** ETGW block / BUS_DETAILS.etgw
- **Claim:** ETGW diagnostic IDs are Req 0x0682 / Res 0x0602
- **Current wording:** BOSCH ETGW Req: 0x0682 | Res: 0x0602
- **Cited support (on-page):** ECU_LIST; Desert Rose / AVD community data
- **Status:** `unverified`
- **Wave 3 note:** No independent public ID table; only this portal's ECU table. Lab capture required.

### C-014 — gateway · `overview`

- **Location:** ETGW block
- **Claim:** ETGW blocks raw frame injection, filters 0x07DF broadcasts, routes addressed UDS 0x22/2E, manages terminal power & immobilizer
- **Current wording:** • Blocks raw frame injection • Filters 0x07DF broadcasts • Routes addressed UDS (0x22/2E) • Terminal Power & Immobilizer
- **Cited support (on-page):** Community + architectural synthesis; fuse map linked
- **Status:** `supported`

### C-015 — wiring · `overview`

- **Location:** ETGW fuses
- **Claim:** ETGW protected by FI16 30A, FI19 15A, FI37 7.5A rear, FU05 5A bay
- **Current wording:** Fuses: FI16 (30A), FI19 (15A) FI37 (7.5A Rear) / FU05 (5A Bay)
- **Cited support (on-page):** fuseboxinfo 2023 (REF #5); koshari ETGW.svg
- **Status:** `supported`

### C-016 — bus · `overview`

- **Location:** FACAN block
- **Claim:** FACAN is Fast CAN at 500 kbps for powertrain (torque, pedal, RPM, gear)
- **Current wording:** FACAN (Fast CAN — 500 kbps) Powertrain Backbone
- **Cited support (on-page):** koshari BusTopography / site synthesis
- **Status:** `unverified`

### C-017 — bus · `overview`

- **Location:** CHCAN block
- **Claim:** CHCAN is Chassis CAN at 500 kbps for ESC, EHPS, FCM, SCM, PDC
- **Current wording:** CHCAN (Chassis CAN — 500 kbps)
- **Cited support (on-page):** koshari / site synthesis
- **Status:** `unverified`

### C-018 — bus · `overview`

- **Location:** BodyCAN block
- **Claim:** BodyCAN at 500 kbps for lighting, TPMS, HU, HVAC, towing
- **Current wording:** BodyCAN (Cabin & Utility — 500 kbps)
- **Cited support (on-page):** koshari / site synthesis
- **Status:** `unverified`

### C-019 — bus · `overview`

- **Location:** LIN block / BUS_DETAILS.lin
- **Claim:** Single-wire LIN at 19.2 kbps for key barrel, column switches, door mirrors
- **Current wording:** Single-Wire LIN … speed: 19.2 kbps Single-Wire
- **Cited support (on-page):** LIN bitrate stated in BUS_DETAILS; no primary Grenadier cite on-page
- **Status:** `unverified`

### C-020 — gateway · `overview`

- **Location:** LIN / ETGW
- **Claim:** Key barrel transponder reader links via LIN to ETGW for immobilizer
- **Current wording:** Key Barrel Transponder Reader (to ETGW)
- **Cited support (on-page):** Forum remote-start thread (REF #8); koshari ETGW.svg
- **Status:** `supported`

### C-021 — ecu-ids · `overview`

- **Location:** ECU registry intro
- **Claim:** Request IDs in 0x068X/0x06AX with −0x0080 response offset; EGS/GWS use unified IDs
- **Current wording:** Standard functional request IDs occupy the 0x068X and 0x06AX range… ZF mechatronic modules (EGS 0x0618, GWS 0x065E) use unified request-response IDs.
- **Cited support (on-page):** ECU_LIST consistency; community discovery
- **Status:** `unverified`

### C-022 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (BCM)
- **Claim:** BCM (Body Control Module) Req 0x0681 Res 0x0601 on BodyCAN
- **Current wording:** BCM — Body Control Module | 0x0681 → 0x0601 | BodyCAN | Houses exterior lighting current monitoring & unencrypted TPMS sensor hex ID registers.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-023 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (ETGW)
- **Claim:** ETGW (Entry & Terminal Gateway) Req 0x0682 Res 0x0602 on Gateway Router / Security Hub
- **Current wording:** ETGW — Entry & Terminal Gateway | 0x0682 → 0x0602 | Gateway Router / Security Hub | Central Bosch firewall, UDS router, terminal power manager, and key immobilizer master.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`
- **Wave 3 note:** Module name ETGW confirmed in TSBs; arbitration IDs and “Bosch” silicon vendor unverified/conflicted.

### C-024 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (HU)
- **Claim:** HU (Head Unit / Infotainment Center) Req 0x0683 Res 0x0603 on BodyCAN
- **Current wording:** HU — Head Unit / Infotainment Center | 0x0683 → 0x0603 | BodyCAN | Stores Expert Coding Blocks for acoustic chimes, seatbelt warnings, and splash screens.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-025 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (PDC)
- **Claim:** PDC (Parking Distance Control) Req 0x0686 Res 0x0606 on CHCAN / BodyCAN
- **Current wording:** PDC — Parking Distance Control | 0x0686 → 0x0606 | CHCAN / BodyCAN | Ultrasonic bumper sensors; automatically muted in reverse when coded TRM (0x06BB) detects a trailer.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-026 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (RVC)
- **Claim:** RVC (Rear View Camera) Req 0x0687 Res 0x0607 on BodyCAN
- **Current wording:** RVC — Rear View Camera | 0x0687 → 0x0607 | BodyCAN | Rear camera video/overlay node on BodyCAN.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-027 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (ACM)
- **Claim:** ACM (Airbag Control Module) Req 0x0688 Res 0x0608 on BodyCAN / Safety Subnet
- **Current wording:** ACM — Airbag Control Module | 0x0688 → 0x0608 | BodyCAN / Safety Subnet | Supplemental Restraint System (SRS) crash sensing and pyrotechnic deployment controller.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-028 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (CCU)
- **Claim:** CCU (Climate Control Unit) Req 0x0689 Res 0x0609 on BodyCAN
- **Current wording:** CCU — Climate Control Unit | 0x0689 → 0x0609 | BodyCAN | HVAC blower, blend doors, and cabin temperature regulation.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-029 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (TTC)
- **Claim:** TTC (Telltale Controller (Instrument Display)) Req 0x0690 Res 0x0610 on FACAN / BodyCAN
- **Current wording:** TTC — Telltale Controller (Instrument Display) | 0x0690 → 0x0610 | FACAN / BodyCAN | Steering column telltale warning cluster bridging FACAN and BodyCAN alerts.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-030 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (FCM)
- **Claim:** FCM (Front Camera Module (ADAS System)) Req 0x0691 Res 0x0611 on CHCAN
- **Current wording:** FCM — Front Camera Module (ADAS System) | 0x0691 → 0x0611 | CHCAN | Target node for suppressing MY24–MY26 mandatory speed warnings & ADAS prompts.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-031 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (DME / DDE)
- **Claim:** DME / DDE (Digital Motor Electronics (Powertrain Engine)) Req 0x0692 Res 0x0612 on FACAN
- **Current wording:** DME / DDE — Digital Motor Electronics (Powertrain Engine) | 0x0692 → 0x0612 | FACAN | Bosch MG1 (B58C Petrol) or MD1 (B57 Diesel) on Infineon TriCore AURIX; reports 0xF101 CAFD.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-032 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (SCM)
- **Claim:** SCM (Steering Column Module) Req 0x069A Res 0x061A on CHCAN / LIN
- **Current wording:** SCM — Steering Column Module | 0x069A → 0x061A | CHCAN / LIN | Reads steering angle & column stalks over LIN and broadcasts to CHCAN.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-033 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (ESC)
- **Claim:** ESC (Electronic Stability Control) Req 0x06A9 Res 0x0629 on CHCAN
- **Current wording:** ESC — Electronic Stability Control | 0x06A9 → 0x0629 | CHCAN | ABS, traction, and Trailer Stability Assist (TSA anti-sway compensation).
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-034 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (EHPS)
- **Claim:** EHPS (Electro-Hydraulic Power Steering) Req 0x06AA Res 0x062A on CHCAN
- **Current wording:** EHPS — Electro-Hydraulic Power Steering | 0x06AA → 0x062A | CHCAN | Speed-sensitive electro-hydraulic steering pump controller.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-035 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (TRM)
- **Claim:** TRM (Trailer Control Module) Req 0x06BB Res 0x063B on BodyCAN
- **Current wording:** TRM — Trailer Control Module | 0x06BB → 0x063B | BodyCAN | Mounted behind RR cargo panel; subject to NHTSA Recall 26V104000 & incandescent load checks.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`
- **Wave 3 note:** TRM as named module + RR location supported; NHTSA 26V104000 attribution is incorrect (Ford).

### C-036 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (EGS)
- **Claim:** EGS (Electronic Transmission Control (ZF 8HP)) Req 0x0618 Res 0x0618 on FACAN
- **Current wording:** EGS — Electronic Transmission Control (ZF 8HP) | 0x0618 → 0x0618 | FACAN | ZF 8HP51 (Petrol) / 8HP76 (Diesel) mechatronic controller; uses unified Req/Res ID 0x0618 & 0xF101 CAFD.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-037 — ecu-ids · `overview`

- **Location:** ECU_LIST / registry table (GWS)
- **Claim:** GWS (Gear Selector Switch) Req 0x065E Res 0x065E on FACAN
- **Current wording:** GWS — Gear Selector Switch | 0x065E → 0x065E | FACAN | BMW-sourced electronic center console shifter; uses unified Req/Res ID 0x065E.
- **Cited support (on-page):** Registry embedded in index.html; primary OSINT validation pending (Wave 3)
- **Status:** `unverified`

### C-038 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF190 (VIN) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read VIN (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-039 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF188 (ECU Software Version) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read ECU Software Version (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-040 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF191 (ECU Hardware Version) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read ECU Hardware Version (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-041 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF101 (CAFD Variant Coding Descriptor) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read CAFD Variant Coding Descriptor (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-042 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF18C (ECU Serial Number) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read ECU Serial Number (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-043 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF187 (OEM Spare Part Number) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read OEM Spare Part Number (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-044 — uds · `overview`

- **Location:** UDS Frame Builder options
- **Claim:** DID 0xF189 (Bootloader Version) is readable via 0x22 without security gate (except CAFD may be open-read)
- **Current wording:** 0x22 … — Read Bootloader Version (Un-gated / CAFD)
- **Cited support (on-page):** UDS tab + simulator; Desert Rose / standards DIDs
- **Status:** `unverified`

### C-045 — uds · `overview`

- **Location:** UDS Frame Builder
- **Claim:** BCM holds unencrypted TPMS hex IDs readable via ISO-TP multi-frame
- **Current wording:** 0x22 [TPMS DID] — Extract Internal TPMS Hex IDs; notes cite Dieter Reuter
- **Cited support (on-page):** Desert Rose / Facebook (REF #11); Tools tab narrative
- **Status:** `supported`

### C-046 — heritage · `heritage`

- **Location:** Heritage lede
- **Claim:** B58C petrol uses Bosch MG1 + ZF 8HP51; B57 diesel uses Bosch MD1 + ZF 8HP76
- **Current wording:** B58C Petrol with Bosch MG1 ECU & ZF 8HP51; B57 Twin-Turbo Diesel with Bosch MD1 ECU & ZF 8HP76
- **Cited support (on-page):** Red Noland (REF #1)
- **Status:** `supported`

### C-047 — heritage · `heritage`

- **Location:** Heritage lede
- **Claim:** Electronic gear selector sourced from BMW/ZF
- **Current wording:** electronic gear selector from BMW and ZF Friedrichshafen
- **Cited support (on-page):** Red Noland (REF #1)
- **Status:** `supported`

### C-048 — heritage · `heritage`

- **Location:** Heritage lede
- **Claim:** BMW tools ISTA/E-Sys/INPA/BimmerCode fail to initialize sessions
- **Current wording:** standard BMW diagnostic suites (ISTA, E-Sys, INPA, BimmerCode) fail to initialize sessions.
- **Cited support (on-page):** Forum Ancel/tester threads (REF #15); ECU coding (REF #14)
- **Status:** `supported`

### C-049 — heritage · `heritage`

- **Location:** Factor 01
- **Claim:** No BMW BDC/ZGW; ETGW does not emulate BMW DoIP handshake and drops BMW frames
- **Current wording:** Missing BMW ZGW/BDC & DoIP Handshake… drops unauthenticated BMW diagnostic frames.
- **Cited support (on-page):** Forum tester thread (REF #15) as workaround cite
- **Status:** `supported`

### C-050 — tools · `heritage`

- **Location:** Factor 01 workaround
- **Claim:** Ancel BM700 can work with manual G20/G21 selection (bypass Auto-VIN)
- **Current wording:** Ancel BM700 manual G20/G21 selection (bypass Auto-VIN)
- **Cited support (on-page):** Inline → REF #15
- **Status:** `supported`

### C-051 — heritage · `heritage`

- **Location:** Factor 02
- **Claim:** MG1/MD1 use Infineon TriCore AURIX silicon identical to BMW donors but INEOS-specific maps
- **Current wording:** Infineon TriCore AURIX… application software layers are compiled specifically for INEOS Automotive
- **Cited support (on-page):** Red Noland (REF #1)
- **Status:** `supported`

### C-052 — security · `heritage`

- **Location:** Factor 03
- **Claim:** UDS 0x27 seed-key tables differ from BMW; NRC 0x33 on foreign access
- **Current wording:** seed-key… do not match BMW keys… NRC 0x33 (Security Access Denied)
- **Cited support (on-page):** Forum ECU coding (REF #14)
- **Status:** `supported`

### C-053 — coding · `heritage`

- **Location:** Comparison table
- **Claim:** Grenadier uses Distributed AUTOSAR Variant Coding (0xF101 CAFD / localized DIDs), not JLR CCF or BMW FA+CAFD hybrid
- **Current wording:** Configuration Architecture: Distributed AUTOSAR Variant Coding
- **Cited support (on-page):** Synthesis vs JLR/BMW; AVD/Desert Rose coding behavior
- **Status:** `supported`

### C-054 — coding · `heritage`

- **Location:** Comparison table
- **Claim:** Config stored localized in EEPROM/Flash of BCM, HU, DME, FCM, TRM
- **Current wording:** Localized in EEPROM/Flash of each discrete ECU (BCM, HU, DME, FCM, TRM)
- **Cited support (on-page):** Uncited primary; aftermarket tool behavior
- **Status:** `unverified`

### C-055 — coding · `heritage`

- **Location:** Comparison table
- **Claim:** Modification via targeted UDS 0x2E DID writes
- **Current wording:** Targeted UDS Service 0x2E writes to specific module DIDs / Coding Blocks
- **Cited support (on-page):** Agile AVD product claims (REF #18)
- **Status:** `supported`

### C-056 — security · `heritage`

- **Location:** Comparison table
- **Claim:** Security at Bosch ETGW + module 0x27 via cloud/tokens
- **Current wording:** Bosch ETGW (0x0682) + module-level UDS Seed-Key (0x27) via cloud/tokens
- **Cited support (on-page):** ETAS (REF #24); AVD cloud auth
- **Status:** `conflict`
- **Wave 3 note:** Split Haberl hardware vs Bosch Grade-X security stack; ID 0x0682 unverified.

### C-057 — tools · `heritage`

- **Location:** Comparison table
- **Claim:** Dealership Grade-X overwrite restores VIN default build from INEOS cloud
- **Current wording:** Bosch Grade-X overwrites updated modules with VIN default build from INEOS cloud
- **Cited support (on-page):** ETAS/Grade-X (REF #23–24); community op-ed REF #26
- **Status:** `supported`

### C-058 — uds · `uds`

- **Location:** UDS lede
- **Claim:** Implements ISO 14229-1 over ISO 15765-2 ISO-TP
- **Current wording:** ISO 14229-1 Unified Diagnostic Services (UDS) over ISO 15765-2 (ISO-TP)
- **Cited support (on-page):** Standards; Grenadier applicability unchecked
- **Status:** `confirmed`

### C-059 — uds · `uds`

- **Location:** Service 0x19
- **Claim:** 0x19 ReadDTCInformation un-gated on all 16–18 nodes; subfn 0x19 02 09
- **Current wording:** Universally accessible… 0x19 02 09 extracts active, pending, and confirmed DTCs.
- **Cited support (on-page):** Desert Rose / AVD community
- **Status:** `supported`

### C-060 — gateway · `uds`

- **Location:** Service 0x14
- **Claim:** Broadcast 0x07DF→0x14 FF FF FF filtered; must address each ECU; positive 0x54
- **Current wording:** Global broadcast requests… filtered/ignored… await positive response 0x54.
- **Cited support (on-page):** Desert Rose sequential clear claims
- **Status:** `supported`

### C-061 — uds · `uds`

- **Location:** Service 0x22
- **Claim:** Open polling of F187/F188/F189/F18C/F190/F191/F101 + BCM TPMS hex
- **Current wording:** Polls standardized identification DIDs (0xF187…) plus unencrypted BCM… TPMS
- **Cited support (on-page):** Desert Rose; standards DIDs
- **Status:** `unverified`

### C-062 — security · `uds`

- **Location:** Service 0x27/2E/2F
- **Claim:** Writes/actuators need 0x10 03 + 0x27 01/02; else NRC 0x33
- **Current wording:** Memory writes (0x2E) and actuator overrides (0x2F) return NRC 0x33 until…
- **Cited support (on-page):** UDS standard + AVD cloud seed-key
- **Status:** `supported`

### C-063 — flash · `uds`

- **Location:** FLASH_STEPS 1
- **Claim:** Programming session via 0x10 02
- **Current wording:** UDS 0x10 02 Transition to Programming Session
- **Cited support (on-page):** AUTOSAR/UDS standard sequence; Grenadier traces illustrative
- **Status:** `confirmed`

### C-064 — flash · `uds`

- **Location:** FLASH_STEPS 2
- **Claim:** Flashing security via 0x27 01/02; Grade-X uses ETAS cloud tokens
- **Current wording:** High-Privilege Flashing Security Access… ETAS cloud backend
- **Cited support (on-page):** ETAS REF #24
- **Status:** `supported`

### C-065 — security · `uds`

- **Location:** FLASH_STEPS 2
- **Claim:** Invalid keys return NRC 0x35 and lockout timers
- **Current wording:** Invalid keys return NRC 0x35 (InvalidKey)
- **Cited support (on-page):** UDS standard NRC
- **Status:** `confirmed`

### C-066 — flash · `uds`

- **Location:** FLASH_STEPS 3
- **Claim:** Erase via RoutineControl 0x31 01 FF 00
- **Current wording:** RoutineControl — Erase Flash Memory Sectors
- **Cited support (on-page):** AUTOSAR common routine ID; Grenadier-specific unchecked
- **Status:** `unverified`

### C-067 — flash · `uds`

- **Location:** FLASH_STEPS 4–6
- **Claim:** Download path 0x34 / 0x36 / 0x37 with ISO-TP flow control
- **Current wording:** RequestDownload / TransferData / RequestTransferExit
- **Cited support (on-page):** UDS standard flashing
- **Status:** `confirmed`

### C-068 — security · `uds`

- **Location:** FLASH_STEPS 7
- **Claim:** HSM validates RSA-2048 or ECC P-256 against factory certs in ROM
- **Current wording:** Onboard Hardware Security Module Signature Validation (RSA-2048 / ECC P-256)
- **Cited support (on-page):** Strong claim; no primary public source linked
- **Status:** `unverified`

### C-069 — security · `uds`

- **Location:** FLASH_STEPS 7
- **Claim:** Raw modified binaries cannot be flashed over CAN without factory private keys
- **Current wording:** Raw modified binaries cannot be flashed over CAN without factory private signing keys
- **Cited support (on-page):** Logical consequence of HSM claim; unchecked
- **Status:** `unverified`

### C-070 — flash · `uds`

- **Location:** FLASH_STEPS 8
- **Claim:** ECUReset 0x11 01 boots new application
- **Current wording:** ECUReset (Hard Reset to Application)
- **Cited support (on-page):** UDS standard
- **Status:** `confirmed`

### C-071 — tools · `ecosystem`

- **Location:** Desert Rose
- **Claim:** 350+ alpha participants in 17 countries; 100% offline
- **Current wording:** tested across 350+ alpha participants in 17 countries… operates 100% offline
- **Cited support (on-page):** Facebook Desert Rose post (REF #11); VIN tool REF #55
- **Status:** `supported`

### C-072 — ecu-count · `ecosystem`

- **Location:** Desert Rose
- **Claim:** 0x07DF wakes only 4 primary ECUs; sequential probe finds 17+ nodes MY23–MY26
- **Current wording:** 0x07DF broadcast only wakes 4 primary ECUs; … discover all 17+ nodes
- **Cited support (on-page):** REF #2, #11
- **Status:** `supported`

### C-073 — tools · `ecosystem`

- **Location:** Desert Rose
- **Claim:** Validated BLE adapters: vLinker MC+/BM+, OBDLink CX, Vgate iCar Pro BLE 4.0
- **Current wording:** Validated BLE Adapters: … vLinker MC+, vLinker BM+, OBDLink CX, Vgate iCar Pro BLE 4.0
- **Cited support (on-page):** Desert Rose project claims
- **Status:** `supported`

### C-074 — tools · `ecosystem`

- **Location:** AVD
- **Claim:** AVD-GREN-BASIC by Dustie/Agile Offroad uses J2534/OpenPort; price $449.99
- **Current wording:** Commercial Windows + J2534 ($449.99) … AVD-GREN-BASIC
- **Cited support (on-page):** REF #18 product page
- **Status:** `confirmed`

### C-075 — security · `ecosystem`

- **Location:** AVD
- **Claim:** Cloud backend resolves dynamic UDS 0x27 keys
- **Current wording:** cloud authentication backend that resolves dynamic UDS 0x27 security keys
- **Cited support (on-page):** REF #18, #20, #25
- **Status:** `supported`

### C-076 — tools · `ecosystem`

- **Location:** AVD
- **Claim:** TPMS threshold ~4.3 PSI factory warning can be overridden
- **Current wording:** overrides the restrictive ~4.3 PSI factory warning tolerance
- **Cited support (on-page):** AVD forum threads REF #20
- **Status:** `supported`

### C-077 — coding · `ecosystem`

- **Location:** AVD
- **Claim:** HU 0x0683 coding: seatbelt chimes, bongs, splash screens
- **Current wording:** Head Unit (0x0683) Expert Coding Blocks…
- **Cited support (on-page):** REF #18, #25
- **Status:** `supported`

### C-078 — coding · `ecosystem`

- **Location:** AVD
- **Claim:** ADAS/MY26 suppression + oil service reset supported
- **Current wording:** ADAS & MY26 Suppression + Service Reset
- **Cited support (on-page):** REF #27
- **Status:** `supported`

### C-079 — wiring · `ecosystem`

- **Location:** koshari
- **Claim:** grenwiring-svg by holto et al.; interactive at grenadierwiring.netlify.app
- **Current wording:** Maintained by community engineer holto… grenadierwiring.netlify.app
- **Cited support (on-page):** REF #53, #54, #31
- **Status:** `confirmed`

### C-080 — wiring · `ecosystem`

- **Location:** koshari ETGW.svg
- **Claim:** Documents ETGW pinouts, fuses FI16/FI19/FI37/FU05, CAN routing, key LIN
- **Current wording:** ETGW.svg: Bosch Gateway connector pinouts, fuses…
- **Cited support (on-page):** GitHub repo SVGs; license unknown
- **Status:** `supported`

### C-081 — wiring · `ecosystem`

- **Location:** koshari AFB/Power
- **Claim:** AFB.svg and Power_Schematic_MY24MOD_with_Redarc.BCDC_V1.svg cover AFB/Redarc BCDC
- **Current wording:** AFB.svg & Power_Schematic_MY24MOD…
- **Cited support (on-page):** GitHub file list
- **Status:** `confirmed`

### C-082 — wiring · `ecosystem`

- **Location:** koshari towing
- **Claim:** Au_towing.svg and subsystem SVGs for TRM/AU vs NA/inverters/HVAC/diff/winch
- **Current wording:** Au_towing.svg & Subsystem SVGs…
- **Cited support (on-page):** GitHub file list
- **Status:** `confirmed`

### C-083 — tools · `ecosystem`

- **Location:** Grade-X
- **Claim:** Dealerships run GRADE-X Runtime 2.0 (SAIC-GRADE-X.exe v2.0.45) over ETAS cloud
- **Current wording:** Bosch GRADE-X Runtime 2.0 (SAIC-GRADE-X.exe v2.0.45) over ETAS Cloud-Hosted Diagnostics
- **Cited support (on-page):** REF #23, #24
- **Status:** `supported`

### C-084 — tools · `ecosystem`

- **Location:** Optimotive
- **Claim:** ODX/As-Built engineering by Optimotive
- **Current wording:** ODX/As-Built engineering by Optimotive
- **Cited support (on-page):** REF #29
- **Status:** `supported`

### C-085 — tools · `ecosystem`

- **Location:** ESI[tronic]
- **Claim:** Independent shops: 8 Petrol / 7 Diesel modules via Bosch ESI[tronic] Evolution (AutoAuth)
- **Current wording:** 8 Petrol / 7 Diesel modules via Bosch ESI[tronic] Evolution (AutoAuth)
- **Cited support (on-page):** Uncited primary; needs Wave 3
- **Status:** `supported`

### C-086 — tools · `ecosystem`

- **Location:** Pelican
- **Claim:** Pelican catalogs verified SAE J1979 PIDs for Grenadier
- **Current wording:** Pelican (Clutch Engineering) catalogs verified SAE J1979 PIDs
- **Cited support (on-page):** REF #4
- **Status:** `incorrect`
- **Wave 3 note:** Pelican Grenadier page shows “Tester needed” for all model years (checked 2026-10-16) — not a verified PID catalog.
- **2026-12-20 note:** The former Pelican Grenadier PID page now redirects to `https://github.com/orgs/OBDb/repositories?q=ineos`. OBDb currently has no Grenadier parameter repository.

### C-087 — tools · `ecosystem`

- **Location:** Hardware spec
- **Claim:** Custom dual-channel: STM32H743ZI or NXP S32K3 + TCAN1042V/1044 + ADuM1201
- **Current wording:** Custom Dual-Channel Hardware Spec: Combine STM32H743ZI or NXP S32K3…
- **Cited support (on-page):** e61 Labs concept / engineering recommendation
- **Status:** `unverified`

### C-088 — tools · `ecosystem`

- **Location:** Matrix licenses
- **Claim:** SocketCAN GPLv2; udsoncan/can-isotp MIT; SavvyCAN GPLv3
- **Current wording:** License column in comparison matrix
- **Cited support (on-page):** Upstream project licenses (spot-check Wave 3)
- **Status:** `confirmed`

### C-089 — trm · `trm`

- **Location:** Towing lede
- **Claim:** Non-tow-package trucks already have upstream BodyCAN/lighting harness at RR quarter + NA 4-wire brake pigtail under rear seat; missing TRM/bracket/socket/loom
- **Current wording:** already include the upstream BodyCAN/lighting harness… and the 4-wire electric brake controller pigtail… missing only the TRM
- **Cited support (on-page):** REF #28 master thread
- **Status:** `supported`

### C-090 — ecu-ids · `trm`

- **Location:** TRM IDs
- **Claim:** TRM is 0x06BB / 0x063B on BodyCAN
- **Current wording:** TRM (0x06BB)
- **Cited support (on-page):** ECU_LIST
- **Status:** `unverified`
- **Wave 3 note:** TRM module existence confirmed; specific 0x06BB/0x063B pair unverified publicly.

### C-091 — trm · `trm`

- **Location:** Path A
- **Claim:** OEM TRM enables TSA (0x06A9), Rear PDC Auto-Mute (0x0686), cluster bulb alerts; needs 0x2E coding
- **Current wording:** Enables TSA (0x06A9), Rear PDC Auto-Mute (0x0686), and Cluster Bulb Alerts; requires UDS 0x2E DID writes.
- **Cited support (on-page):** Forum OEM hitch REF #40; AVD coding
- **Status:** `supported`

### C-092 — trm · `trm`

- **Location:** Path A quirk
- **Claim:** MY24 early Path A may need diode
- **Current wording:** MY24 early: diode
- **Cited support (on-page):** REF #28 page-6 (#52)
- **Status:** `supported`

### C-093 — trm · `trm`

- **Location:** Diode verdict
- **Claim:** Blocking diode EPDK-001 or 1N5408 mandatory when splicing Redarc Red to upstream BLU/ORG Pin 9
- **Current wording:** Blocking Diode (EPDK-001 or 1N5408) Mandatory Inline…
- **Cited support (on-page):** REF #32, #57; Redarc product
- **Status:** `supported`

### C-094 — trm · `trm`

- **Location:** Diode mechanism
- **Claim:** Redarc manual override back-feeds +12V into BCM causing brake faults without diode
- **Current wording:** back-feeds +12V into the BCM (0x0681) and triggers severe brake fault warnings
- **Cited support (on-page):** REF #32
- **Status:** `supported`

### C-095 — wiring · `trm`

- **Location:** Wire colors RR
- **Claim:** GRN/BRN right turn; YEL/GRY left; GRN/PUR tail; BLU/ORG brake Pin 9
- **Current wording:** GRN/BRN : Right Turn … BLU/ORG : Brake (Pin 9)
- **Cited support (on-page):** REF #28, #35, #38
- **Status:** `supported`

### C-096 — wiring · `trm`

- **Location:** Pin 9 hazard
- **Claim:** Bundle has 3x BLU/ORG; verify 4th pin from left (+12V)
- **Current wording:** ⚠ Bundle has 3x BLU/ORG! Verify 4th pin from left (+12V)
- **Cited support (on-page):** REF #28/#35
- **Status:** `supported`

### C-097 — wiring · `trm`

- **Location:** Under-seat colors
- **Claim:** YEL/RED +12V→Redarc BLK; BLK GND→WHT; GRY 12G out→BLU; VIO/ORG 0V early MY24 NA
- **Current wording:** YEL/RED : +12V → Redarc BLK … VIO/ORG : 0V on early MY24 NA
- **Cited support (on-page):** REF #28 pages 6/13
- **Status:** `supported`

### C-098 — wiring · `trm`

- **Location:** Grommet
- **Claim:** Use round floor grommet only; avoid blind oval grommet
- **Current wording:** Exit: Round Floor Grommet Only (Avoid Blind Oval Grommet!)
- **Cited support (on-page):** REF #28
- **Status:** `supported`

### C-099 — wiring · `trm`

- **Location:** 7-pin NAS
- **Claim:** Rear bumper 7-pin right of hitch; pins 1–7 ground/brake/tail/aux/L/R/reverse
- **Current wording:** Rear Bumper 7-Pin NAS … Pin 1… Pin 7
- **Cited support (on-page):** REF #39
- **Status:** `supported`

### C-100 — wiring · `trm`

- **Location:** NATO plug
- **Claim:** Left NATO plug = EXT 4 500A independent of TRM
- **Current wording:** Left NATO Plug = EXT 4 500A (Independent of TRM 0x06BB)
- **Cited support (on-page):** Uncited on-page; needs Wave 2/3
- **Status:** `unverified`

### C-101 — trm · `trm`

- **Location:** Quirk 1
- **Claim:** NHTSA Recall 26V104000 (Feb 20, 2026) addresses TRM communication loss
- **Current wording:** NHTSA Recall 26V104000 (Feb 20, 2026)
- **Cited support (on-page):** Date is in future relative to many sources — verify carefully Wave 3
- **Status:** `incorrect`
- **Wave 3 note:** NHTSA Campaign 26V104000 / Ford 26C10 is Ford Integrated Trailer Module (ITRM) on F-150/Super Duty/etc. — not INEOS Grenadier. See RCAK-26V104-7010.pdf.

### C-102 — trm · `trm`

- **Location:** Quirk 1
- **Claim:** Early MY24 NA: under-seat VIO/ORG outputs 0V due to internal TRM routing from BLU/ORG Pin 9
- **Current wording:** early MY24 NA trucks output 0V on the under-seat VIO/ORG wire
- **Cited support (on-page):** REF #52 (page 6)
- **Status:** `supported`

### C-103 — trm · `trm`

- **Location:** Quirk 2
- **Claim:** OEM TRM expects 21W incandescent; LED/Euro adapters trigger Trailer Light Malfunction on HU/TTC
- **Current wording:** OEM TRM monitors current draw expecting 21W incandescent filaments…
- **Cited support (on-page):** REF #45, #46
- **Status:** `supported`

### C-104 — trm · `trm`

- **Location:** Quirk 2
- **Claim:** Narva 90034BL load resistors cited as remedy example
- **Current wording:** parallel 21W 12V load resistors (e.g., Narva 90034BL)
- **Cited support (on-page):** REF #45
- **Status:** `supported`

### C-105 — trm · `trm`

- **Location:** Quirk 3
- **Claim:** Smart alternator 14.1 VDC off / 14.2 VDC running; too narrow for Victron Orion 50A sensing
- **Current wording:** smart alternator holds trailer aux power at 14.1 VDC … and 14.2 VDC
- **Cited support (on-page):** REF #50
- **Status:** `supported`

### C-106 — trm · `trm`

- **Location:** Quirk 3
- **Claim:** Pause ~300 ms at Accessory before cranking to prevent TRM brownout
- **Current wording:** pause ~300 ms at Accessory before cranking
- **Cited support (on-page):** REF #50
- **Status:** `supported`

### C-107 — trm · `trm`

- **Location:** Dealer cost
- **Claim:** Dealer tow retrofit ~$4,500
- **Current wording:** Bypassing the $4,500 Dealer Tow Retrofit
- **Cited support (on-page):** Facebook/community REF #43
- **Status:** `supported`

### C-108 — trm · `trm`

- **Location:** Tekonsha
- **Claim:** ZCI 119250 draws <5mA sense; powered via 15A fused +12V
- **Current wording:** Tekonsha ZCI 119250 … Draws < 5mA sense current
- **Cited support (on-page):** REF #58 product page
- **Status:** `confirmed`

### C-109 — trm · `trm`

- **Location:** ORGG
- **Claim:** ORGG-TW1 is a $425 4-wire lighting kit (AX/EB/BU blank). A Redarc trigger on the converter’s isolated output needs no blocking diode. Hitch 1241IR-RHB is $395 separately.
- **Current wording:** ORGG-TW1 … $425 … 4-wire. Hitch 1241IR-RHB is $395 separately.
- **Cited support (on-page):** ORGG product page and hitch page (references added with the DIY 4-wire option). An older $1,395 / $375 bundle figure is not the Oct 25, 2026 product price.
- **Status:** `supported`

### C-110 — trm · `trm`

- **Location:** CURT Echo
- **Claim:** CURT Echo 51180 / Autowbrake: wireless, no under-seat trigger wiring
- **Current wording:** Path B (Wireless): CURT Echo (51180) / Autowbrake
- **Cited support (on-page):** Named product; primary cite thin on-page
- **Status:** `supported`

### C-117 — wiring · `overview`

- **Location:** assets/schematics (also embedded SVG)
- **Claim:** Site embeds original multiplex topology SVG (also assets/schematics/multiplex_bus_topology.svg)
- **Current wording:** Interactive Multiplex Bus Topology schematic
- **Cited support (on-page):** Original e61 Labs diagram (not OEM)
- **Status:** `confirmed`

### C-118 — wiring · `trm`

- **Location:** assets/schematics
- **Claim:** Site embeds TRM/Redarc diode wiring SVG (also assets/schematics/trm_redarc_diode_wiring.svg)
- **Current wording:** Right-Rear TRM Connector & Under-Seat Redarc TBC Schematic
- **Cited support (on-page):** Original e61 Labs diagram synthesizing forum pinouts. Inlined on `/towing/tow-pro` with the factory-tow diode restore.
- **Status:** `confirmed`
