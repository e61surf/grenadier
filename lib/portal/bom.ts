export const BOM_ITEMS = [
  {
    "id": "1A",
    "checked": true,
    "code": "1A",
    "name": "Tekonsha ZCI Zero-Contact Interface (119250 KIT)",
    "url": "https://www.tekonsha.com/product/119250_zero-contact-universal-modulite",
    "note": "Inductive sensor clamps over GRN/BRN, YEL/GRY, BLU/ORG, and GRN/PUR in RR quarter panel; zero wire cutting.",
    "minCost": 115,
    "maxCost": 135
  },
  {
    "id": "1B",
    "checked": false,
    "code": "1B",
    "name": "Off-Road Gear Guys ORGG-TW1 Grenadier trailer wiring kit",
    "url": "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install",
    "note": "Turnkey 4-wire kit, $425 (product page, Oct 25, 2026). Powered converter, Hopkins-style socket, taps, fuse, and bumper plate. Ships in the US; 30-day returns. AX, EB, and BU stay blank. Quartermaster kit is ORGG-TW2. Hitch 1241IR-RHB is $395 separately. The DIY 4-wire option is the parts-level copy.",
    "minCost": 425,
    "maxCost": 425
  },
  {
    "id": "2",
    "checked": true,
    "code": "2",
    "name": "Hopkins / Curt 4-Flat to 7-Way RV Blade Adapter Socket",
    "url": "https://www.theineosforum.com/threads/usa-7-pin-round-brake-controller-wiring.12415154/",
    "note": "Converts 4-flat output from Item 1A into 7-pin NAS blade socket at rear bumper; adds Electric Brake & +12V Aux pins.",
    "minCost": 25,
    "maxCost": 40
  },
  {
    "id": "3",
    "checked": true,
    "code": "3",
    "name": "REDARC Tow-Pro Elite V3 Electric Brake Controller (EBRH-ACCV3-NA)",
    "url": "https://www.redarcelectronics.com/us/tow-pro-elite-electric-brake-controller",
    "note": "Mounts under rear passenger seat; ties to factory pre-wired YEL/RED (+12V), BLK (GND), and GRY (12 AWG Brake Out). $290 at Redarc US and ORGG (Dec 7, 2026). Agile Offroad sells it with a Grenadier under-seat bracket for $329.99 (bracket alone $32.99).",
    "minCost": 280,
    "maxCost": 330
  },
  {
    "id": "4",
    "checked": true,
    "code": "4",
    "name": "REDARC 13ft (4m) Remote Head Extension Cable (RHWK-004)",
    "url": "https://www.redarcelectronics.com/us/electric-brake-controller/13ft-tow-pro-elite-remote-head-wiring-kit",
    "note": "Mandatory when mounting Redarc main unit under rear seat and routing control knob to center console / dash. $30 at Redarc US and ORGG (Dec 7, 2026).",
    "minCost": 30,
    "maxCost": 30
  },
  {
    "id": "5A",
    "checked": true,
    "code": "5A",
    "name": "Standard rectifier, 1N5408 (3 A, 1000 V) or 6A10 (6 A, 1000 V)",
    "url": "https://www.onsemi.com/pdf/datasheet/1n5400-d.pdf",
    "note": "Neither part is a 10 A Schottky. Community splices use them on the Redarc Red lead to upstream BLU/ORG (Pin 9); orient the cathode stripe toward Redarc. EPDK-001 is the 7 A encapsulated alternative.",
    "minCost": 3,
    "maxCost": 5
  },
  {
    "id": "5B",
    "checked": false,
    "code": "5B",
    "name": "REDARC Encapsulated Protection Device (EPDK-001 7A Diode)",
    "url": "https://www.redarcelectronics.com/us/encapsulated-power-diode",
    "note": "Potted OEM-style alternative to bare 1N5408 diode; prevents +12V manual override back-feed into BCM.",
    "minCost": 55,
    "maxCost": 65
  },
  {
    "id": "6",
    "checked": true,
    "code": "6",
    "name": "12 AWG & 16 AWG Automotive GPT/TXL Wire + 15A Inline Fuse (15–20 ft)",
    "url": "https://fuseboxinfo.com/index.php/cars/113-ineos/5460-ineos-grenadier-2023-fuses",
    "note": "15 A is the feed-wire fuse, not the ZCI output rating (retail listings: 4.2 A turn/stop, 7.5 A tail). Plus 16 AWG trigger wire and 12 AWG brake output through the round floor grommet.",
    "minCost": 25,
    "maxCost": 35
  },
  {
    "id": "7",
    "checked": true,
    "code": "7",
    "name": "Uninsulated Butt Connectors, Adhesive Heat-Shrink & Split Loom",
    "url": "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-14",
    "note": "Soldering diode/splices into uninsulated butt connectors prevents solder wicking into stranded wire.",
    "minCost": 15,
    "maxCost": 20
  }
] as const;
