# Engineering Architecture and Diagnostic System Design for the INEOS Grenadier

> **Update, December 2026.** Workshop bus-topology sheets published in the community repo [koshari-dev/grenwiring-svg](https://github.com/koshari-dev/grenwiring-svg) on 2026-12-02 change parts of this paper:
>
> - There are more than three domain buses. The sheets show FA-CAN, LP-CAN, FlexRay, CH-CAN, Body-CAN, HMI-CAN, a diagnostic D-CAN and LIN.
> - FA-CAN is only the engine PCM ↔ gateway link. The transmission (EGS), gear shifter (GWS) and SCR module sit on LP-CAN behind the PCM. The telltale controller is on Body-CAN, and the head unit is on its own HMI-CAN.
> - The workshop sheets don't state bitrates for the internal buses. The older Magna V0.29 topology drawing in the same repo prints 500k for FA-CAN, LP-CAN, CH-CAN, Body-CAN and HMI-CAN, and 10 Mb for FlexRay. Nobody has published a measurement.
> - The gateway and electronics supplier attribution is unresolved. Public partner material credits Haberl Electronic with the entry and gateway hardware, so read "engineered jointly by Magna Steyr and Robert Bosch" and "manufactured by Bosch" below as unconfirmed.
>
> The site's [Architecture page](/architecture) carries the corrected model. The sheets themselves are on [Wiring](/wiring). The rest of this paper is unchanged from its original version.

## Vehicle Electrical and Multiplex Bus Architecture
The INEOS Grenadier incorporates a distributed automotive electronic multiplex architecture engineered jointly by Magna Steyr and Robert Bosch GmbH. Rather than utilizing a single broadcast network, the vehicle isolates electronic control units across dedicated Controller Area Network (CAN) sub-buses segmented by functional domains and real-time performance requirements. The diagnostic physical interface conforms to the legislated SAE J1962 16-pin Diagnostic Link Connector (DLC) located beneath the steering column. The vehicle connects its diagnostic entry point to high-speed Controller Area Network physical signaling (ISO 11898-2) operating at a nominal bitrate of 500 kbps, using Pin 6 for CAN High and Pin 14 for CAN Low, alongside chassis ground on Pin 4, signal ground on Pin 5, and unswitched battery potential on Pin 16.

Internal multiplexing routes through three primary high-speed physical buses behind the central gateway. The Fast CAN (FACAN), operating at 500 kbps, serves as the powertrain backbone, transporting high-frequency, time-critical parameters such as accelerator pedal angles, engine dynamic statuses, transmission gear requests, and active drive torque values. Dynamic chassis control operates across the Chassis CAN (CHCAN), which interconnects the Electronic Stability Control (ESC) module, the electro-hydraulic power steering system, front camera driver-assistance modules, and yaw-rate or steering angle sensors. Cabin convenience, exterior lighting, climate controls, and human-machine interface components communicate across the BodyCAN bus. Peripheral sub-assemblies—including door mirrors, the mechanical steering column switch matrix, and the physical key barrel transponder reader—rely on single-wire Local Interconnect Network (LIN) sub-buses tethered to regional control modules.

Arbitration, security boundary enforcement, and inter-bus message translation are managed by a centralized Entry & Terminal Gateway (ETGW) manufactured by Bosch. The ETGW sits physically between the external SAE J1962 DLC and the vehicle's internal domain buses. Functioning as a secure firewall, the ETGW blocks unauthorized frame injection and broadcast frame leaking from the OBD-II port into dynamic sub-buses, while routing Unified Diagnostic Services (UDS) request and response frames between diagnostic equipment and downstream controllers. In addition to routing network frames, the ETGW integrates vehicle immobilizer authorization and terminal power management functions, coordinating low-frequency key identification before granting powertrain start authorization.

Diagnostic communication with individual electronic control units relies on standard 11-bit identifier pairs under ISO 15765-4 and ISO 14229 protocols. Across production model years, the vehicle network exposes sixteen to eighteen discrete physical nodes.

| ECU Acronym | Control Unit Identification | Diagnostic Request ID (Hex) | Diagnostic Response ID (Hex) | Domain Network Bus |
| :- | :- | :- | :- | :- |
| **BCM** | Body Control Module | 0x0681 | 0x0601 | BodyCAN |
| **ETGW** | Entry & Terminal Gateway | 0x0682 | 0x0602 | Gateway Router / Security Hub |
| **HU** | Head Unit / Infotainment Center | 0x0683 | 0x0603 | HMI-CAN |
| **PDC** | Parking Distance Control | 0x0686 | 0x0606 | BodyCAN |
| **RVC** | Rear View Camera | 0x0687 | 0x0607 | BodyCAN |
| **ACM** | Airbag Control Module | 0x0688 | 0x0608 | BodyCAN / Safety Subnet |
| **CCU** | Climate Control Unit | 0x0689 | 0x0609 | BodyCAN |
| **TTC** | Telltale Controller (Instrument Display) | 0x0690 | 0x0610 | BodyCAN |
| **FCM** | Front Camera Module (ADAS System) | 0x0691 | 0x0611 | CHCAN |
| **DME / DDE** | Digital Motor Electronics (Powertrain Engine) | 0x0692 | 0x0612 | FA-CAN / LP-CAN / FlexRay |
| **SCM** | Steering Column Module | 0x069A | 0x061A | CHCAN / LIN |
| **ESC** | Electronic Stability Control | 0x06A9 | 0x0629 | CHCAN |
| **EHPS** | Electro-Hydraulic Power Steering | 0x06AA | 0x062A | CHCAN |
| **TRM** | Trailer Control Module | 0x06BB | 0x063B | BodyCAN |
| **EGS** | Electronic Transmission Control (ZF 8HP) | 0x0618 | 0x0618 | LP-CAN |
| **GWS** | Gear Selector Switch | 0x065E | 0x065E | LP-CAN |

All functional request identifiers are organized in the 0x068X and 0x06AX range, with affirmative slave responses following an offset of -0x0080 (appearing in the 0x060X and 0x062X space), while mechatronic modules such as the ZF transmission controller and gear shifter utilize unified request-response IDs.

## Platform Heritage, Component Sharing, and Diagnostic Incompatibility
The Grenadier incorporates major mechanical and mechatronic systems sourced from BMW and ZF Friedrichshafen, tied together through structural integration performed by Magna Steyr. The internal combustion powertrains consist of BMW turbocharged 3.0-liter inline-six assemblies: the B58C direct-injection petrol engine and the B57 common-rail turbodiesel engine. Engine management is executed by Bosch engine control units—specifically the MG1 family for petrol models and the MD1 family for diesel variants—communicating directly with ZF 8-speed automatic transmissions (8HP51 paired with the B58, and 8HP76 paired with the B57) and the BMW-sourced electronic gear selector module.

Despite this reliance on BMW powertrain hardware, standard BMW dealership diagnostic software suites (such as ISTA, E-Sys, and INPA) and consumer-tier mobile configuration utilities (such as BimmerCode or BimmerLink) cannot communicate with or configure the vehicle. This operational incompatibility stems from several engineering factors:

First, the Grenadier omits BMW's proprietary gateway architectures, such as the Body Domain Controller (BDC) or Central Gateway Module (ZGW), which coordinate network communications in modern G-series BMW platforms. BMW diagnostic tools expect a specific ZGW boot sequence, standard BMW diagnostic variant identifiers, and Diagnostic over IP (DoIP) session announcements broadcast over specific TCP/UDP ports. In the Grenadier, the Bosch ETGW handles these network routing tasks. Because the ETGW does not emulate BMW gateway handshake routines, it filters out and drops unauthenticated BMW diagnostic frames.

Second, the calibration flash maps and underlying firmware stacks running on the Bosch MG1 and MD1 controllers are compiled specifically for INEOS Automotive. While the physical microcontroller architecture (Infineon TriCore AURIX series) is identical to BMW hardware, the application software layers feature bespoke memory allocation maps, sensor scaling values, and low-end torque profiles tuned for off-road duty.

Third, the seed-key access routines and diagnostic security layers governing the engine controller do not match BMW's security clearance tables. When BMW diagnostic software attempts to initiate an extended diagnostic session with the DME or read proprietary BMW Data Identifiers (DIDs), the Bosch ETGW and the DME reject the foreign requests, terminating the diagnostic session.

## Diagnostic Protocol Standards and Security Architecture
The Grenadier diagnostic network operates on the Unified Diagnostic Services (UDS) protocol defined by ISO 14229-1, using the ISO 15765-2 (ISO-TP) transport layer for frame segmentation and reassembly over the physical 500 kbps CAN bus. Generic legislated diagnostic operations defined under SAE J1979 / ISO 15031-5 remain accessible via standard OBD-II scan tools on CAN pins 6 and 14. These generic tools can poll basic emissions parameters, engine speeds, fluid temperatures, and unencrypted emissions fault codes. Accessing the deep vehicle architecture, however, requires navigating the multi-tiered diagnostic security features of the ETGW.

Diagnostic Trouble Code (DTC) reading through UDS Service 0x19 is universally accessible across all internal nodes without cryptographic authentication. Diagnostic tools can broadcast a request or query individual module physical addresses using sub-functions such as 0x19 02 09 to extract active, pending, and confirmed fault codes. In contrast, clearing diagnostic trouble codes via UDS Service 0x14 reveals an important architectural constraint: global broadcast requests (0x07DF) transmitting 0x14 FF FF FF are frequently filtered or ignored by peripheral slave modules located behind the ETGW. Successful fault clearing requires sending individual 0x14 commands addressed to each physical ECU identifier sequentially, followed by an explicit wait state to receive a positive response frame (0x54) from each controller.

Extracting system information via UDS Service 0x22 (ReadDataByIdentifier) is also broadly un-gated across the network. Critical diagnostic parameters can be polled openly:
- `0xF18C`: ECU Serial Number
- `0xF190`: Vehicle Identification Number (VIN)
- `0xF101`: System Variant / CAFD Software Version Descriptor
- Peripheral sensor parameters, such as reading physical tire pressure monitoring sensor (TPMS) IDs directly from the Body Control Module's internal memory tables.

Writing to control units, executing active component tests, clearing persistent system faults, or altering vehicle behaviors requires authorization through UDS Service 0x27 (SecurityAccess). The target ECU rejects memory writes (`0x2E WriteDataByIdentifier`) or actuator overrides (`0x2F InputOutputControlByIdentifier`) with Negative Response Codes (such as `NRC 0x33 - Security Access Denied`) unless an authorization sequence succeeds. The sequence begins with an Extended Diagnostic Session transition (`0x10 03`), followed by a seed request using an odd-numbered sub-function (`0x27 01` or `0x27 03`). The target module generates a pseudo-random seed byte string and returns it in a positive response (`0x67 01 [Seed]`). The diagnostic client must then process the seed through a proprietary transformation function—relying on secret algorithm keys, hashing functions, or symmetric encryption—and return the matching key via an even sub-function (`0x27 02 [Key]`). If the key matches the ECU's internal calculation, write access is unlocked until the session is terminated; invalid attempts increment failure counters and initiate temporary module lockout timers.

The factory engineering and dealership diagnostic toolchain for the vehicle is Bosch Grade-X, managed by ETAS and Bosch Automotive Service Solutions. The Grade-X platform uses an execution engine that operates in tandem with a cloud-hosted backend. Rather than embedding static cryptographic algorithms within local field software, Grade-X connects to an OEM server to generate dynamic security tokens and calculate seed-key responses for the ETGW during safety-critical service operations.

Despite this cloud architecture, aftermarket reverse-engineering efforts have developed independent diagnostic systems. The commercial Agile Vehicle Diagnostics (AVD) software suite, developed by Agile Offroad, interfaces with vehicles via standard J2534 hardware or dedicated OBD-II adapters. The software connects to an independent authentication backend to resolve seed-key exchanges, allowing users to modify TPMS warning thresholds, disable ADAS speed alerts, reset maintenance countdown intervals, and configure cabin control blocks. Similarly, the community-led Desert Rose project, developed by Dieter Reuter, uses targeted ISO-TP frame reverse-engineering to execute offline diagnostics, TPMS ID programming, and ECU discovery directly through commercial mobile Bluetooth adapters.

## Configuration Architecture and Software Flashing Methods
A large percentage of INEOS Grenadier owners and aftermarket engineers transition to the platform from a **Land Rover Defender (L663)** or other Jaguar Land Rover (JLR) vehicles, while others approach the truck expecting it to behave like a **BMW G-series** vehicle due to its shared B58/B57 and ZF 8HP powertrain. Understanding how the Grenadier stores and modifies configuration parameters in comparison to both JLR and BMW is essential before designing a diagnostic and coding tool:
- **Jaguar Land Rover (Defender L663 & JLR Platforms) — Reference for Transitioning Land Rover Owners:** Anyone coming over from a new Defender L663, Discovery, or Range Rover (especially users accustomed to the GAP Diagnostic IIDTool) is familiar with JLR's centralized **Car Configuration File (CCF)** architecture. On a Defender L663, vehicle options, equipment flags, and regional behaviors are stored in a master CCF binary/XML record housed in the central gateway/body controller (and mirrored in the instrument cluster). Retrofitting hardware or changing vehicle behavior on a Land Rover requires downloading the master CCF, toggling the desired option flags (e.g., enabling tow assist or dynamic modes), and flashing the modified master CCF back to the vehicle, which then dictates behavior across peripheral modules.
- **BMW (G-Series Donor Platforms, e.g., G20/G21 3 Series):** Modern BMW architectures use a hybrid configuration system combining a centralized **Vehicle Order (FA / *Fahrzeugauftrag*)**—an XML list of factory option codes (SALAPA elements) stored in the BMW Body Domain Controller (BDC) or Central Gateway (ZGW)—with localized **CAFD (*Coding Application File Description*)** files stored inside each individual ECU. In the BMW ecosystem (using E-Sys or BimmerCode), an engineer can either edit the central FA and "VO-code" dependent modules automatically, or bypass the FA and perform direct FDL (*Function Data Line*) coding by modifying individual parameters inside a specific module's local CAFD memory.

The INEOS Grenadier **does not** use a Land Rover-style centralized Car Configuration File (CCF), nor does it include a BMW-style BDC/ZGW gateway storing a master BMW Vehicle Order (FA). Instead, the Grenadier relies strictly on **Distributed AUTOSAR Variant Coding** directly aligned with the localized CAFD / DID layer of its German BMW and Bosch heritage.

| Architectural Characteristic | INEOS Grenadier | Jaguar Land Rover (Defender L663 / JLR) | BMW (G20/G21 & G-Series Platforms) |
| :- | :- | :- | :- |
| **Configuration Architecture** | Distributed AUTOSAR Variant Coding (CAFD / localized DIDs) | Centralized Master CCF (Car Configuration File) | Hybrid Vehicle Order (FA/VO) + Distributed CAFD Coding |
| **Physical Storage Location** | Localized across discrete ECUs (BCM, HU, DME, FCM, TRM) | Central Gateway / BCM (Mirrored in IPC) | FA stored in BDC/ZGW Gateway; CAFD localized in each ECU |
| **Modification Methodology** | Targeted UDS Service 0x2E writes to module DIDs / Coding Blocks | Global CCF download, option-flag editing, and master reflash | FA VO-coding or direct CAFD FDL parameter writes |
| **Primary Aftermarket Coding Tools** | Agile Offroad AVD, Desert Rose (read/service), Custom UDS | GAP Diagnostic IIDTool, Pathfinder / TOPIx Cloud | E-Sys, BimmerCode, BimmerUtility, ISTA+ |
| **Security Enforcement Point** | Bosch ETGW + module-level UDS Seed-Key (0x27) via cloud/tokens | JLR Gateway Seed-Key Access / DoIP authentication | BMW BDC/ZGW Gateway + Server-signed NCD 2.0 / Seed-Key |
| **Impact of Dealership Flashing** | Overwrites updated modules with VIN default build profile from INEOS cloud | Global CCF restoration against factory build database | ISTA resets module CAFD coding back to factory FA profile |

Firmware updates and low-level software flashing across the Grenadier's control modules adhere to AUTOSAR bootloader reprogramming standards under ISO 14229-1. Deploying new firmware follows a strict UDS sequence:
1. The diagnostic client requests a transition from the Default Diagnostic Session to the Programming Session via UDS Service `0x10 02`.
2. The diagnostic client requests high-privilege flashing authentication via UDS Service `0x27 01`, submitting the corresponding calculated response through `0x27 02`.
3. The client calls RoutineControl `0x31 01 FF 00` to erase the target non-volatile flash memory sectors.
4. The client initiates a data transfer using RequestDownload (`0x34`), specifying data compression formats, encryption types, target starting memory addresses, and uncompressed memory sizes.
5. The client transfers segmented binary blocks using sequential TransferData commands (`0x36`), tracking block sequences to guarantee packet ordering.
6. The client terminates data streaming using RequestTransferExit (`0x37`).
7. The target microcontroller's onboard Hardware Security Module (HSM) verifies the integrity of the uploaded payload by checking checksums and validating asymmetric digital signatures (RSA-2048 or ECC P-256) against factory certificates embedded in bootloader ROM.
8. Following successful cryptographic verification, the diagnostic tool issues an ECUReset command (`0x11 01`), prompting the microcontroller to boot into the newly flashed application space.

## Embedded Hardware Implementations and Open-Source Toolchains
| Diagnostic Tool / Framework | Architectural Role | Protocol Implementation | Licensing Model | INEOS Grenadier Compatibility Profile |
| :- | :- | :- | :- | :- |
| **Bosch Grade-X** | OEM Dealership Tool | Full Application (UDS/Cloud) | Proprietary / Commercial | Native factory system; requires live cloud token authentication |
| **Agile Offroad AVD** | Aftermarket Tool | Full Application (UDS / Coding) | Proprietary / Commercial | Fully compatible; supports variant coding, service resets, and DTC clearing |
| **Desert Rose / Grenadier OBD2** | Field Diagnostic Tool | Application Layer (UDS / DIDs) | Closed Prototype | Reads un-gated DIDs, maps vehicle ECUs, and reads/clears DTCs offline |
| **SocketCAN / can-utils** | Linux Driver & Bus Tools | Data Link / Physical Layer | Open Source (GPL v2) | Ideal for low-level packet capture, logging, and playback testing |
| **udsoncan (Python)** | UDS Protocol Engine | Application Layer (ISO 14229-1) | Open Source (MIT) | Foundation for custom cross-platform diagnostic software |
| **can-isotp (Python)** | Transport Protocol Engine | Transport Layer (ISO 15765-2) | Open Source (MIT) | Handles frame reassembly and flow-control timing over CAN |
| **SavvyCAN** | Reverse Engineering Tool | Analysis & Protocol Decoding | Open Source (GPL v3) | Analyzes bus traffic, reverses unknown DIDs, and monitors bit changes |
| **koshari-dev Repository** | Physical Wiring Reference | Hardware Schematics & Pinouts | Open Source (Public Repo) | Detailed reference for harness routing, power, and ETGW connections |

## Trailer Control Module (TRM) and Tow Harness Architecture
The OEM Trailer Control Module is an active node on the **BodyCAN** network (`0x06BB` Request / `0x063B` Response) mounted behind the right-rear (RR) interior quarter trim panel.

| Circuit / Signal Function | Harness Location | Wire Color Code | Engineering & Diagnostic Notes |
| :- | :- | :- | :- |
| **Right Turn Signal** | Upstream at RR TRM Plug | Green / Brown stripe (GRN/BRN) | Upstream lighting input to TRM |
| **Left Turn Signal** | Upstream at RR TRM Plug | Yellow / Gray stripe (YEL/GRY) | Upstream lighting input to TRM |
| **Tail / Running Lights** | Upstream at RR TRM Plug | Green / Purple (GRN/PUR or GRN/VIO) | Upstream running lamp input / fuse panel feed |
| **Brake Light Signal** | Upstream at RR TRM Plug | Blue / Orange stripe (BLU/ORG) | Pin 9 (4th wire from left on TRM plug); active +12V on brake |
| **TBC +12V Constant** | Under Rear Passenger Seat | Yellow / Red stripe (YEL/RED) | Connects to Redarc Black power supply wire |
| **TBC Ground** | Under Rear Passenger Seat | Solid Black (BLK) | Connects to Redarc White ground wire |
| **TBC Brake Output** | Under Rear Passenger Seat | Solid Gray, 12 AWG (GRY) | Connects to Redarc Blue output wire to 7-pin plug |
| **TBC Brake Trigger** | Under Rear Passenger Seat | Violet / Orange, 14 AWG (VIO/ORG) | Connects to Redarc Red wire; inactive on early NA TRMs |

### Bill of Materials (BOM): Path B Aftermarket Trailer Wiring & Redarc Brake Controller
| Item # | Component Category | Specific Part Number / Model | Quantity | Technical Role & Grenadier Integration Notes | Est. Cost (USD) |
| :- | :- | :- | :- | :- | :- |
| **1A** | **Powered Lighting Module (DIY Option)** | **Tekonsha ZCI Zero-Contact Interface (119250 KIT)** | 1 | Uses inductive clamps over GRN/BRN, YEL/GRY, BLU/ORG, and GRN/PUR at the RR quarter panel; zero wire cutting; mounts inside cabin. | ~$115 – $135 |
| **1B** | **Turnkey Aftermarket Kit (Alternative to 1A)** | **Off-Road Gear Guys ORGG-TW1** | 1 | 4-wire lighting kit (left/right turn-stop, tail/park, ground). AX, EB, and BU stay blank. Hitch 1241IR-RHB is $395 separately. Quartermaster kit is ORGG-TW2. | $425 |
| **2** | **7-Way RV Socket & Mounting Bracket** | **Hopkins / Curt 4-Flat to 7-Way RV Blade Adapter Kit** | 1 | Converts the 4-flat output from Item 1A into a 7-pin NAS blade socket at the rear bumper (right of hitch receiver); adds pins for Electric Brakes, +12V Aux, and Reverse. | ~$25 – $40 |
| **3** | **Electric Brake Controller** | **REDARC Tow-Pro Elite V3 (EBRH-ACCV3-NA)** | 1 | Main unit zip-ties or bolts under the rear passenger seat; connects to pre-wired YEL/RED (+12V), BLK (Ground), and GRY (12 AWG Brake Output). | ~$250 – $280 |
| **4** | **Remote Head Extension Cable** | **REDARC 13ft (4m) Remote Head Kit (RHWK-004)** | 1 | **Mandatory** if mounting the Redarc main module under the rear seat and routing the dash control knob to the front center console or left of the steering column. | ~$35 – $45 |
| **5** | **Inline Blocking Diode (Conditional)** | **REDARC EPDK-001 (7 A encapsulated) or a standard rectifier such as 1N5408 (3 A, 1000 V) or 6A10 (6 A, 1000 V)** | 1 | **Not needed** with ORGG kit or isolated brake relay output. **Required** if splicing Redarc Red wire directly to upstream BLU/ORG wire; orient cathode band toward Redarc. 1N5408 and 6A10 are not 10 A Schottky parts. | ~$3 (bare diode) or ~$60 (EPDK-001) |
| **6** | **Primary Wiring & Circuit Protection** | **12 AWG (Blue/Red) & 16 AWG (Red) Automotive GPT/TXL Wire + 15A Inline Fuse Holder** | 15–20 ft | 15A fused +12V feed from under-seat fuse box to power the ZCI/isolation module; 16 AWG wire from RR quarter panel to under-seat Redarc Red wire; 12 AWG wire through RR round grommet to 7-pin socket. | ~$25 – $35 |
| **7** | **Terminals & Loom Supplies** | **Uninsulated Butt Connectors, Adhesive Heat-Shrink, Split Loom, & Cable Ties** | Assorted | Soldering diode/splices into uninsulated butt connectors prevents solder wicking into stranded wire and simplifies serviceability. | ~$15 – $20 |
