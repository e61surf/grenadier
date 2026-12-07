export const BUS_DETAILS = {
  "dlc": {
    "badge": "EXTERNAL INTERFACE",
    "title": "SAE J1962 16-Pin Diagnostic Link Connector (DLC)",
    "speed": "500 kbps (ISO 11898-2)",
    "desc": "Located beneath the steering column, the legislated 16-pin OBD-II port connects external test equipment solely to the Entry & Terminal Gateway (ETGW) over high-speed CAN physical signaling.",
    "bullets": [
      "Pin 6: CAN High (500 kbps) | Pin 14: CAN Low (500 kbps)",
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
      "Protected by fuses FI16 (30A), FI19 (15A), FI37 (7.5A under rear seat), and FU05 (5A in engine bay); connects via single-wire LIN to the ignition key barrel transponder reader."
    ]
  },
  "facan": {
    "badge": "POWERTRAIN BACKBONE",
    "title": "Fast CAN (FACAN — Powertrain Domain)",
    "speed": "500 kbps (community; unconfirmed)",
    "desc": "Community-labeled powertrain domain (FACAN). Bitrate shown as 500 kbps pending schematic validation — only the OBD-II DLC rate is independently confirmed at 500 kbps (ISO 15765-4). High-priority traffic: pedal angles, torque requests, RPM, ZF 8HP shift requests.",
    "bullets": [
      "DME / DDE (0x0692 / 0x0612): Bosch MG1 (B58 Petrol) or Bosch MD1 (B57 Diesel) Engine Controller",
      "EGS (0x0618 / 0x0618): ZF 8HP51 (Petrol) / 8HP76 (Diesel) Transmission Control",
      "GWS (0x065E / 0x065E): BMW-sourced Gear Selector Switch | TTC (0x0690 / 0x0610): Telltale Controller"
    ]
  },
  "chcan": {
    "badge": "DYNAMIC CHASSIS & ADAS",
    "title": "Chassis CAN (CHCAN — Stability, Steering & Vision)",
    "speed": "500 kbps (community; unconfirmed)",
    "desc": "Community-labeled chassis/ADAS domain (CHCAN). Per-domain bitrate not independently confirmed in open sources. Typical nodes: ESC, EHPS, FCM, SCM, PDC.",
    "bullets": [
      "ESC (0x06A9 / 0x0629): Electronic Stability Control (handles Trailer Stability Assist with TRM)",
      "EHPS (0x06AA / 0x062A): Electro-Hydraulic Power Steering | FCM (0x0691 / 0x0611): Front Camera ADAS",
      "SCM (0x069A / 0x061A): Steering Column Module | PDC (0x0686 / 0x0606): Parking Distance Control"
    ]
  },
  "bodycan": {
    "badge": "CABIN, LIGHTING & TOWING",
    "title": "BodyCAN (Cabin Convenience, Lighting & Trailer Bus)",
    "speed": "500 kbps (community; unconfirmed)",
    "desc": "Community-labeled cabin/utility domain (BodyCAN). Per-domain bitrate not independently confirmed. Typical nodes: BCM, HU, TRM, CCU, RVC, ACM.",
    "bullets": [
      "BCM (0x0681 / 0x0601): Body Control Module (stores TPMS sensor hex IDs & lighting load thresholds)",
      "HU (0x0683 / 0x0603): Head Unit / Infotainment | TRM (0x06BB / 0x063B): Trailer Control Module",
      "CCU (0x0689 / 0x0609): Climate Control | RVC (0x0687 / 0x0607): Rear Camera | ACM (0x0688 / 0x0608): Airbag"
    ]
  },
  "lin": {
    "badge": "LOCAL SUB-NETWORKS",
    "title": "Single-Wire LIN (Local Interconnect Network) Sub-Buses",
    "speed": "19.2 kbps typical (vehicle-specific unconfirmed)",
    "desc": "Tethered to regional master controllers (such as the ETGW, SCM, and BCM) to manage low-bandwidth peripheral switches, mirrors, and immobilizer transponders. 19.2 kbps is a typical LIN rate — not independently confirmed for this vehicle.",
    "bullets": [
      "Physical ignition key barrel transponder reader links via LIN directly to ETGW for low-frequency start authorization.",
      "Mechanical steering column switch matrix interfaces via SCM (0x069A).",
      "Exterior door mirror actuators and regional slave peripherals."
    ]
  }
} as const;
