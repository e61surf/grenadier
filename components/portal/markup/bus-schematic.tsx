"use client";


export function BusSchematic({ active, onSelect }: { active: string; onSelect: (key: string) => void }) {
  return (
    <>
{"            "}
    <svg viewBox="0 0 840 430" className="w-full h-auto" role="img" aria-label="Grenadier multiplex CAN bus architecture schematic">
      <g stroke="#262927" strokeWidth="1" strokeDasharray="3,3">
        <line x1="0" y1="75" x2="820" y2="75" />
        <line x1="0" y1="195" x2="820" y2="195" />
        <line x1="0" y1="315" x2="820" y2="315" />
      </g>
      <g className={"bus-node" + (active === "dlc" ? " is-active" : "")} data-bus-node="dlc" onClick={() => onSelect("dlc")}>
        <rect x="16" y="120" width="165" height="150" rx="8" fill="#181A19" stroke="#6F8F8A" strokeWidth="2" />
        <text x="98" y="145" textAnchor="middle" fill="#6F8F8A" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="700">{"SAE J1962 16-Pin DLC"}</text>
        <text x="98" y="162" textAnchor="middle" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="10">{"Beneath Steering Column"}</text>
        <line x1="30" y1="172" x2="166" y2="172" stroke="#262927" />
        <text x="32" y="190" fill="#ECEDEB" fontFamily="var(--font-plex-mono), monospace" fontSize="10">{"Pin 4 : Chassis GND"}</text>
        <text x="32" y="206" fill="#ECEDEB" fontFamily="var(--font-plex-mono), monospace" fontSize="10">{"Pin 5 : Signal GND"}</text>
        <text x="32" y="222" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="10" fontWeight="600">{"Pin 6 : CAN High (500k)"}</text>
        <text x="32" y="238" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="10" fontWeight="600">{"Pin 14: CAN Low (500k)"}</text>
        <text x="32" y="254" fill="#B0B4B1" fontFamily="var(--font-plex-mono), monospace" fontSize="10">{"Pin 16: +12V Unswitched"}</text>
      </g>
      <line x1="181" y1="188" x2="258" y2="188" stroke="#6F8F8A" strokeWidth="3" />
      <line x1="181" y1="202" x2="258" y2="202" stroke="#6F8F8A" strokeWidth="3" strokeDasharray="5,3" opacity="0.7" />
      <text x="219" y="178" textAnchor="middle" fill="#6F8F8A" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"ISO 11898-2"}</text>
      <text x="219" y="220" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"UDS / ISO-TP"}</text>
      <g className={"bus-node" + (active === "etgw" ? " is-active" : "")} data-bus-node="etgw" onClick={() => onSelect("etgw")}>
        <rect x="258" y="88" width="190" height="214" rx="8" fill="#1F2220" stroke="#B08D57" strokeWidth="2.5" />
        <text x="353" y="114" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-plex-mono), monospace" fontSize="13" fontWeight="700">{"ETGW"}</text>
        <text x="353" y="130" textAnchor="middle" fill="#B08D57" fontFamily="var(--font-plex-mono), monospace" fontSize="10">{"Req: 0x0682 | Res: 0x0602"}</text>
        <line x1="274" y1="140" x2="432" y2="140" stroke="#3A3E3B" />
        <text x="353" y="158" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="10" fontWeight="600">{"Security Firewall & Router"}</text>
        <text x="274" y="176" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="9.5">{"• Blocks raw frame injection"}</text>
        <text x="274" y="192" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="9.5">{"• Filters 0x07DF broadcasts"}</text>
        <text x="274" y="208" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="9.5">{"• Routes addressed UDS (0x22/2E)"}</text>
        <text x="274" y="224" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="9.5">{"• Terminal Power & Immobilizer"}</text>
        <rect x="268" y="234" width="170" height="54" rx="4" fill="#111312" stroke="#262927" />
        <text x="353" y="250" textAnchor="middle" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="8">{"FI16 30A · FI19 15A"}</text>
        <text x="353" y="263" textAnchor="middle" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="8">{"FI37 7.5A · FU05 5A"}</text>
        <text x="353" y="276" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="7.5">{"FI37 rear · FU05 bay"}</text>
      </g>
      <path d="M 448 125 L 515 60 L 540 60" fill="none" stroke="#B06A5C" strokeWidth="3" />
      <path d="M 448 175 L 540 165" fill="none" stroke="#5B8F6B" strokeWidth="3" />
      <path d="M 448 225 L 540 275" fill="none" stroke="#A8945A" strokeWidth="3" />
      <path d="M 353 302 L 353 367 L 540 367" fill="none" stroke="#7A6F8F" strokeWidth="2.5" strokeDasharray="6,4" />
      <g className={"bus-node" + (active === "facan" ? " is-active" : "")} data-bus-node="facan" onClick={() => onSelect("facan")}>
        <rect x="540" y="18" width="284" height="86" rx="8" fill="#181A19" stroke="#B06A5C" strokeWidth="2" />
        <text x="554" y="38" fill="#B06A5C" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="700">{"FACAN — Fast CAN (community)"}</text>
        <text x="554" y="53" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="10">{"Powertrain: Torque, Pedal, RPM, Gear"}</text>
        <text x="554" y="71" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"DME/DDE 0x0692 · EGS 0x0618"}</text>
        <text x="554" y="86" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"GWS 0x065E · TTC 0x0690"}</text>
      </g>
      <g className={"bus-node" + (active === "chcan" ? " is-active" : "")} data-bus-node="chcan" onClick={() => onSelect("chcan")}>
        <rect x="540" y="116" width="284" height="98" rx="8" fill="#181A19" stroke="#5B8F6B" strokeWidth="2" />
        <text x="554" y="136" fill="#5B8F6B" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="700">{"CHCAN — Chassis (community)"}</text>
        <text x="554" y="151" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="10">{"Stability, Steering, Yaw & ADAS Vision"}</text>
        <text x="554" y="169" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"ESC 0x06A9 · EHPS 0x06AA"}</text>
        <text x="554" y="184" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"FCM 0x0691 · SCM 0x069A"}</text>
        <text x="554" y="199" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"PDC 0x0686"}</text>
      </g>
      <g className={"bus-node" + (active === "bodycan" ? " is-active" : "")} data-bus-node="bodycan" onClick={() => onSelect("bodycan")}>
        <rect x="540" y="226" width="284" height="98" rx="8" fill="#181A19" stroke="#A8945A" strokeWidth="2" />
        <text x="554" y="246" fill="#A8945A" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="700">{"BodyCAN — Cabin (community)"}</text>
        <text x="554" y="261" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="10">{"Lighting, TPMS, HU, HVAC, Towing"}</text>
        <text x="554" y="279" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"BCM 0x0681 · HU 0x0683"}</text>
        <text x="554" y="294" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"TRM 0x06BB · CCU 0x0689"}</text>
        <text x="554" y="309" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"RVC 0x0687 · ACM 0x0688"}</text>
      </g>
      <g className={"bus-node" + (active === "lin" ? " is-active" : "")} data-bus-node="lin" onClick={() => onSelect("lin")}>
        <rect x="540" y="336" width="284" height="62" rx="8" fill="#181A19" stroke="#7A6F8F" strokeWidth="2" />
        <text x="554" y="356" fill="#C4B6DC" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="700">{"Single-Wire LIN Sub-Buses"}</text>
        <text x="554" y="372" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="9.5">{"Key Barrel Transponder Reader (to ETGW)"}</text>
        <text x="554" y="386" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="9">{"Column Switch Matrix · Door Mirrors"}</text>
      </g>
    </svg>
    </>
  );
}
