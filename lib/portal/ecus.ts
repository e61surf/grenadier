export const ECU_LIST = [
  {
    "acronym": "BCM",
    "name": "Body Control Module",
    "req": "0x0681",
    "res": "0x0601",
    "bus": "BodyCAN / CHCAN",
    "filter": "BodyCAN",
    "notes": "Houses exterior lighting current monitoring & unencrypted TPMS sensor hex ID registers."
  },
  {
    "acronym": "ETGW",
    "name": "Entry & Terminal Gateway",
    "req": "0x0682",
    "res": "0x0602",
    "bus": "Gateway Router / Security Hub",
    "filter": "Gateway",
    "notes": "Central gateway firewall, UDS router, terminal power manager, and key immobilizer master. Haberl attributed for entry/gateway hardware; Bosch Grade-X for dealer diagnostics."
  },
  {
    "acronym": "HU",
    "name": "Head Unit / Infotainment Center",
    "req": "0x0683",
    "res": "0x0603",
    "bus": "HMI-CAN (private link to ETGW)",
    "filter": "HMI",
    "notes": "Stores Expert Coding Blocks for acoustic chimes, seatbelt warnings, and splash screens. Sits on its own HMI-CAN with E-Call (where fitted), not on BodyCAN. MY26 adds a head-unit shortcut that mutes the speed-limit (ISA) chime."
  },
  {
    "acronym": "PDC",
    "name": "Parking Distance Control",
    "req": "0x0686",
    "res": "0x0606",
    "bus": "BodyCAN",
    "filter": "BodyCAN",
    "notes": "Ultrasonic bumper sensors; automatically muted in reverse when coded TRM (0x06BB) detects a trailer."
  },
  {
    "acronym": "RVC",
    "name": "Rear View Camera",
    "req": "0x0687",
    "res": "0x0607",
    "bus": "BodyCAN",
    "filter": "BodyCAN",
    "notes": "Rear camera video/overlay node on BodyCAN."
  },
  {
    "acronym": "ACM",
    "name": "Airbag Control Module",
    "req": "0x0688",
    "res": "0x0608",
    "bus": "BodyCAN / Safety Subnet",
    "filter": "BodyCAN",
    "notes": "Supplemental Restraint System (SRS) crash sensing and pyrotechnic deployment controller."
  },
  {
    "acronym": "CCU",
    "name": "Climate Control Unit",
    "req": "0x0689",
    "res": "0x0609",
    "bus": "BodyCAN",
    "filter": "BodyCAN",
    "notes": "HVAC blower, blend doors, and cabin temperature regulation."
  },
  {
    "acronym": "TTC",
    "name": "Telltale Controller (Instrument Display)",
    "req": "0x0690",
    "res": "0x0610",
    "bus": "BodyCAN",
    "filter": "BodyCAN",
    "notes": "Telltale warning cluster. The workshop sheets put it on BodyCAN, not FA-CAN."
  },
  {
    "acronym": "FCM",
    "name": "Front Camera Module (ADAS System)",
    "req": "0x0691",
    "res": "0x0611",
    "bus": "CHCAN / BodyCAN",
    "filter": "CHCAN",
    "notes": "Target node for suppressing MY24–MY26 mandatory speed warnings & ADAS prompts. MY26 softened lane-keep and ISA warnings at the factory (press reviews, Jan 2026)."
  },
  {
    "acronym": "DME / DDE",
    "name": "Digital Motor Electronics (Powertrain Engine)",
    "req": "0x0692",
    "res": "0x0612",
    "bus": "FA-CAN / LP-CAN / FlexRay",
    "filter": "Powertrain",
    "notes": "Bosch MG1 (B58C Petrol) or MD1 (B57 Diesel) on Infineon TriCore AURIX; reports 0xF101 CAFD. Terminates LP-CAN, so the transmission and shifter are reached behind it."
  },
  {
    "acronym": "SCM",
    "name": "Steering Column Module",
    "req": "0x069A",
    "res": "0x061A",
    "bus": "CHCAN / LIN",
    "filter": "CHCAN",
    "notes": "Reads steering angle & column stalks over LIN and broadcasts to CHCAN."
  },
  {
    "acronym": "ESC",
    "name": "Electronic Stability Control",
    "req": "0x06A9",
    "res": "0x0629",
    "bus": "CHCAN / FlexRay",
    "filter": "CHCAN",
    "notes": "ABS, traction, and Trailer Stability Assist (TSA anti-sway compensation)."
  },
  {
    "acronym": "EHPS",
    "name": "Electro-Hydraulic Power Steering",
    "req": "0x06AA",
    "res": "0x062A",
    "bus": "CHCAN",
    "filter": "CHCAN",
    "notes": "Speed-sensitive electro-hydraulic steering pump controller."
  },
  {
    "acronym": "TRM",
    "name": "Trailer Control Module",
    "req": "0x06BB",
    "res": "0x063B",
    "bus": "BodyCAN",
    "filter": "BodyCAN",
    "notes": "Mounted behind RR cargo panel; subject to incandescent load-sense checks and early MY24 NA Pin 9 / VIO-ORG defect."
  },
  {
    "acronym": "EGS",
    "name": "Electronic Transmission Control (ZF 8HP)",
    "req": "0x0618",
    "res": "0x0618",
    "bus": "LP-CAN (behind the PCM)",
    "filter": "Powertrain",
    "notes": "ZF 8HP51 (Petrol) / 8HP76 (Diesel) mechatronic controller; uses unified Req/Res ID 0x0618 & 0xF101 CAFD."
  },
  {
    "acronym": "GWS",
    "name": "Gear Selector Switch",
    "req": "0x065E",
    "res": "0x065E",
    "bus": "LP-CAN (behind the PCM)",
    "filter": "Powertrain",
    "notes": "BMW-sourced electronic center console shifter; uses unified Req/Res ID 0x065E."
  }
] as const;
