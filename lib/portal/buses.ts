export const BUS_DETAILS = {
  "dlc": {
    "badge": "EXTERNAL INTERFACE",
    "title": "SAE J1962 16-Pin Diagnostic Link Connector (DLC)",
    "speed": "500 kbps (ISO 11898-2)",
    "desc": "Located beneath the steering column, the legislated 16-pin OBD-II port connects external test equipment to the Entry & Terminal Gateway (ETGW) over a dedicated diagnostic CAN (D-CAN). The workshop bus-topology sheets show pins 6/14 wired straight to the ETGW.",
    "bullets": [
      "Pin 6: D-CAN High (500 kbps) | Pin 14: D-CAN Low (500 kbps), both from ETGW connector C078_B",
      "Pin 9: a TxD line from the engine PCM (per the workshop LIN/D-CAN sheet; purpose not documented publicly)",
      "Pin 4: Chassis Ground | Pin 5: Signal Ground | Pin 16: Unswitched +12V Battery",
      "Standard broadcast (0x07DF) only receives replies from 4 primary powertrain/gateway nodes; full 16–18 module discovery requires addressed probing (0x0618–0x06BB)."
    ]
  },
  "etgw": {
    "badge": "SECURITY FIREWALL & ROUTER",
    "title": "Entry & Terminal Gateway (ETGW — 0x0682 / 0x0602)",
    "speed": "Multi-Domain Router",
    "desc": "ETGW sits between the SAE J1962 OBD-II port and internal domain buses as firewall, immobilizer coordinator, and terminal power manager. Public partner materials attribute entry/immo + engine↔network gateway hardware to Haberl Electronic; dealer diagnostics/coding use Bosch Grade-X / ETAS. Magna Steyr led series vehicle engineering — not confirmed as ETGW silicon vendor.",
    "bullets": [
      "Blocks unauthorized raw CAN frame injection and prevents internal broadcast traffic from leaking to the OBD-II port.",
      "Filters global broadcast DTC clears (0x07DF -> 0x14 FF FF FF) from reaching peripheral slave ECUs.",
      "Protected by fuses FI16 (30A), FI19 (15A), FI37 (7.5A under rear seat), and FU05 (5A in engine bay).",
      "Runs two LIN masters: ETGW LIN-1 to the steering column module and ETGW LIN-2 to the immobiliser / key transponder reader. It also terminates the separate HMI-CAN link to the head unit."
    ]
  },
  "facan": {
    "badge": "POWERTRAIN DOMAIN",
    "title": "Powertrain buses (FA-CAN, LP-CAN, FlexRay)",
    "speed": "FA-CAN and LP-CAN 500 kbps, FlexRay 10 Mbps (Magna V0.29 topology drawing; not measured)",
    "desc": "The workshop bus-topology sheets (koshari-dev/grenwiring-svg, Dec 2026) split the powertrain into three links. FA-CAN is only the engine PCM ↔ ETGW link. LP-CAN is a local powertrain bus behind the PCM that never reaches the gateway. FlexRay joins the PCM, the ESC, and the ETGW. Earlier versions of this page put the transmission, shifter, and telltale controller on FA-CAN; the sheets do not support that.",
    "bullets": [
      "FA-CAN: DME / DDE (0x0692 / 0x0612) ↔ ETGW only, through a bus terminator. Bosch MG1 (B58 petrol) or MD1 (B57 diesel).",
      "LP-CAN: PCM (terminating) ↔ EGS transmission via inline C021, GWS gear shifter (C109), and the SCR module on EU6 diesels. No ETGW node, so these modules are reached through the PCM.",
      "FlexRay: ESC ↔ ETGW ↔ PCM (PCM pins marked as start-up node)."
    ]
  },
  "chcan": {
    "badge": "DYNAMIC CHASSIS & ADAS",
    "title": "Chassis CAN (CHCAN — Stability, Steering & Vision)",
    "speed": "500 kbps (Magna V0.29 topology drawing; not measured)",
    "desc": "Chassis/ADAS domain. Per the workshop bus-topology sheets (koshari-dev/grenwiring-svg, Dec 2026) its nodes are ESC (terminating), EHPS, SCM, the front camera, the BCM, the yaw-rate sensor (terminating), and the ETGW. The workshop sheets don't state a bitrate; the older Magna V0.29 topology drawing in the same repo prints 500k.",
    "bullets": [
      "ESC (0x06A9 / 0x0629): Electronic Stability Control (handles Trailer Stability Assist with TRM); also on FlexRay",
      "EHPS (0x06AA / 0x062A): Electro-Hydraulic Power Steering | FCM (0x0691 / 0x0611): Front Camera ADAS (also on BodyCAN)",
      "SCM (0x069A / 0x061A): Steering Column Module | BCM (0x0681 / 0x0601) and the yaw-rate sensor also sit on this bus"
    ]
  },
  "bodycan": {
    "badge": "CABIN, LIGHTING & TOWING",
    "title": "BodyCAN (Cabin Convenience, Lighting & Trailer Bus)",
    "speed": "500 kbps (Magna V0.29 topology drawing; not measured)",
    "desc": "Cabin/utility domain. Per the workshop bus-topology sheets (koshari-dev/grenwiring-svg, Dec 2026) its nodes are the BCM, front camera, ETGW, restraints module, rear camera, trailer module, park aid, telltale controller, and climate unit. The head unit is not on BodyCAN: it has its own HMI-CAN link to the ETGW. The workshop sheets don't state a bitrate; the older Magna V0.29 topology drawing in the same repo prints 500k for both BodyCAN and HMI-CAN, and shows BodyCAN terminated at the BCM and the climate unit.",
    "bullets": [
      "BCM (0x0681 / 0x0601): Body Control Module (stores TPMS sensor hex IDs & lighting load thresholds)",
      "TRM (0x06BB / 0x063B): Trailer Control Module | PDC (0x0686 / 0x0606): Park aid | TTC (0x0690 / 0x0610): Telltale Controller",
      "CCU (0x0689 / 0x0609): Climate Control | RVC (0x0687 / 0x0607): Rear Camera | ACM (0x0688 / 0x0608): Airbag",
      "HMI-CAN (separate): HU (0x0683 / 0x0603) ↔ ETGW, with the E-Call module on it where fitted"
    ]
  },
  "lin": {
    "badge": "LOCAL SUB-NETWORKS",
    "title": "Single-Wire LIN (Local Interconnect Network) Sub-Buses",
    "speed": "19.2 kbps on BCM LIN-1 and LIN-2 (Magna V0.29 topology drawing; not measured)",
    "desc": "Tethered to regional master controllers (such as the ETGW, SCM, and BCM) to manage low-bandwidth peripheral switches, mirrors, and immobilizer transponders. The Magna V0.29 topology drawing prints 19200 baud on BCM LIN-1 and LIN-2 and gives no rate for the others.",
    "bullets": [
      "ETGW LIN-2: ignition key transponder reader / immobiliser, for start authorisation (confirmed by the workshop LIN/D-CAN sheet).",
      "ETGW LIN-1: steering column module (SCM 0x069A), which reads the column switch matrix.",
      "Exterior door mirror actuators and regional slave peripherals."
    ]
  }
} as const;
