export type ToolRow = {
  tool: string;
  href?: string;
  role: string;
  layer: string;
  license: string;
  fit: string;
};

export const TOOL_MATRIX: ToolRow[] = [
  {
    tool: "Bosch Grade-X Runtime 2.0",
    href: "https://www.etas.com/en/products-services/diagnosis-information-solutions/cloud-hosted-diagnostics-solution/",
    role: "OEM dealer tool",
    layer: "Full app (UDS, cloud)",
    license: "Proprietary OEM",
    fit: "The factory system. Needs a live cloud token for 0x27 seed-key.",
  },
  {
    tool: "Agile Offroad AVD",
    href: "https://agileoffroad.com/products/agile-vehicle-diagnostic-for-ineos-grenadier-by-agile-offroad",
    role: "Aftermarket coding suite",
    layer: "Full app (UDS 0x2E / 0x27)",
    license: "Commercial ($449.99; $499.99 with OpenPort; $99.99/yr after 2 yrs)",
    fit: "Offline scans and DTCs; cloud-assisted 0x27 coding for TPMS, ADAS, head unit chimes, service resets.",
  },
  {
    tool: "Desert Rose (Grenadier OBD2)",
    href: "https://desertrose.app/",
    role: "Field app",
    layer: "App layer (UDS 0x19 / 14 / 22)",
    license: "Free TestFlight beta",
    fit: "Fully offline on iOS/iPadOS; 17+ ECU discovery, sequential DTC clear, BCM TPMS hex readout.",
  },
  {
    tool: "Linux SocketCAN / can-utils",
    role: "Kernel driver and CLI tools",
    layer: "Data link / physical",
    license: "Open source (GPLv2)",
    fit: "Packet capture (candump), frame injection (cansend), log playback.",
  },
  {
    tool: "udsoncan + can-isotp + python-can",
    href: "https://udsoncan.readthedocs.io/en/latest/udsoncan/examples.html",
    role: "Python protocol stack",
    layer: "ISO 14229-1 and ISO 15765-2",
    license: "Open source (MIT)",
    fit: "Base for custom UDS sessions, DID diffing, and 0x27 challenge-response.",
  },
  {
    tool: "SavvyCAN (collin80)",
    href: "https://www.savvycan.com/",
    role: "Reverse-engineering GUI",
    layer: "Bus sniffing and bit diffing",
    license: "Open source (GPLv3)",
    fit: "Live frame graphing, byte-diff highlighting, ISO-TP decoding with PCAN / VN1630.",
  },
  {
    tool: "koshari-dev/grenwiring-svg",
    href: "https://github.com/koshari-dev/grenwiring-svg",
    role: "Wiring reference",
    layer: "Physical harness and pinouts",
    license: "Public GitHub, no license yet",
    fit: "Community schematics (holto / koshari-dev), not OEM.",
  },
];
