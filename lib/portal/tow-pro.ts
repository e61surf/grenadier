/**
 * Redarc Tow-Pro Elite install on a North American Grenadier with the factory tow package.
 * The step text is this site's summary of forum posts. Forum posts and photos stay with their authors
 * and are outside this site's MIT and CC BY 4.0 grants.
 */

export const TOW_PRO_PATH = "/towing/tow-pro";

export const TOW_PRO_SOURCES = {
  site: "The INEOS Forum",
  master: {
    title: "NA Trailer Brake Controller Install",
    url: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/",
    starter: "ScottnAZ",
    started: "Mar 16, 2024",
  },
  trigger: {
    title: "Brake Controller Trigger Wire?",
    url: "https://www.theineosforum.com/threads/brake-controller-trigger-wire.12419544/",
  },
  diode: {
    title: "Redarc diode or not?",
    url: "https://www.theineosforum.com/threads/redarc-diode-or-not.12422073/",
  },
  link: {
    title: "Redarc Tow-Pro LINK",
    url: "https://www.theineosforum.com/threads/redarc-tow-pro-link.12422803/",
  },
  linkNa: {
    title: "Brake Controller - Tow Pro LINK by Red Arc - Any NA installs out there?",
    url: "https://www.theineosforum.com/threads/brake-controller-tow-pro-link-by-red-arc-any-na-installs-out-there.12422790/",
  },
  pages: {
    fuse: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-3",
    triggerDead: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-6",
    trmTap: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-7",
    diodeUse: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-9",
    diodeRestore: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-13",
    nte506: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-14",
    bundleAndPin: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-15",
    my26: "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-16",
  },
} as const;

export const TOW_PRO_SUMMARY =
  "A factory-tow NA Grenadier already has the trailer module, the 7-pin socket, and a four-wire brake-controller pigtail under the rear passenger seat. The Tow-Pro Elite still has to be wired in. On most NA trucks the under-seat Violet/Orange trigger is dead, so the brake signal has to come from the trailer module through a blocking diode. Without that, the controller only works from the manual override.";

export const TOW_PRO_PARTS = [
  "REDARC Tow-Pro Elite V3, NA part EBRH-ACCV3-NA",
  "REDARC 13 ft remote-head cable, RHWK-004, if the head has to reach the dash or center stack",
  "A blocking diode: REDARC EPDK-001, or a standard NTE506",
  "18 AWG wire if you run a new trigger lead forward from the trailer module",
];

export const TOW_PRO_CAVEATS = [
  "This is a summary of owner reports on The INEOS Forum, not an INEOS procedure. None of it has been checked against workshop information.",
  "It covers a North American truck with the factory tow package: trailer module, 7-pin socket, and the four-wire pigtail. AU and rest-of-world trucks, and the Tow-Pro LINK, are called out separately.",
  "Identify wires by color and by a meter. One 2025 Quartermaster owner found the trailer-module brake-sense wire as White/Orange rather than Blue/Orange. The MY24 workshop sheets agree: White/Orange at pin 9 on a Quartermaster, Blue/Orange on a wagon.",
  "A March 2024 towing software bulletin did not restore the under-seat trigger on the trucks owners kept measuring. A couple of later reports say a dealer or a MY24 truck had a live wire. That is unconfirmed across the fleet.",
  "In Oct 2026 one owner reported 12.4 V on the under-seat trigger of a MY26, and a Phoenix dealer tech said the MY26 bundle had been reliable. Treat that as an open report. Measure your own truck before you skip the trailer-module tap.",
];

export type TowProWire = {
  redarc: string;
  role: string;
  vehicle: string;
  note: string;
};

export const TOW_PRO_WIRES: TowProWire[] = [
  {
    redarc: "Black",
    role: "12 V constant",
    vehicle: "Yellow/Red",
    note: "Already fused: FI13 (40 A) feeds FI25 (25 A), which feeds this wire on the MY24 sheet. No extra inline fuse on the factory-tow reports.",
  },
  {
    redarc: "White",
    role: "Ground",
    vehicle: "Black",
    note: "Use the pigtail ground.",
  },
  {
    redarc: "Blue",
    role: "Trailer brake output",
    vehicle: "Grey, 12 AWG",
    note: "This is the feed toward the trailer brake pin.",
  },
  {
    redarc: "Red",
    role: "Brake signal trigger",
    vehicle: "Violet/Orange, 14 AWG",
    note: "Dead on the NA factory-tow trucks owners measured. Do not rely on it until you have seen it switch.",
  },
];

export const TOW_PRO_SCHEMATIC_DIR = "/assets/schematics";

export type TowProFigure = {
  n: number;
  src: string;
  alt: string;
  caption: string;
  kind: "original" | "community";
  href?: string;
  credit: string;
  width?: number;
  height?: number;
};

export const TOW_PRO_FIGURES: TowProFigure[] = [
  {
    n: 1,
    src: `${TOW_PRO_SCHEMATIC_DIR}/tow_pro_zone_overview.svg`,
    alt: "Top-down cabin zones for a Tow-Pro Elite install: dash remote head, driver-side FI13 and FI25, rear passenger seat and ZCASE, right-rear trailer module, and 7-pin socket.",
    caption: "Where the work sits: dash remote head, FI13 and FI25, the passenger-seat pigtail, the trailer module, and the 7-pin.",
    kind: "original",
    credit: "Original diagram by this site, CC BY 4.0.",
  },
  {
    n: 2,
    src: `${TOW_PRO_SCHEMATIC_DIR}/tow_pro_pigtail_map.svg`,
    alt: "Factory four-wire pigtail mapped to the Redarc Tow-Pro Elite: Yellow/Red to Black, Black to White, Grey 12 AWG to Blue, dead Violet/Orange left off, FI13 and FI25, and the diode-protected trigger into Redarc Red.",
    caption: "Under-seat map. Join Yellow/Red, Black, and Grey. Leave Violet/Orange off until it switches. Feed Redarc Red from the diode.",
    kind: "original",
    credit: "Original diagram by this site, CC BY 4.0.",
  },
  {
    n: 3,
    src: `${TOW_PRO_SCHEMATIC_DIR}/trm_redarc_diode_wiring.svg`,
    alt: "Original TRM and Redarc diode schematic: right-rear harness, Blue/Orange pin 9 brake tap, blocking diode with cathode toward the Redarc, under-seat pigtail colors, and NA 7-pin pinout.",
    caption:
      "Pin 9 Blue/Orange through a blocking diode, cathode toward the Redarc. The center box on this drawing is a Path B Tekonsha isolator, not the factory trailer module. On a factory-tow truck the live signal is still pin 9.",
    kind: "original",
    credit: "Original diagram by this site, CC BY 4.0.",
  },
  {
    n: 4,
    src: `${TOW_PRO_SCHEMATIC_DIR}/tow_pro_diode_approaches.svg`,
    alt: "Two trailer-module restore methods: Approach A runs a new 18 AWG lead from pin 9 through the diode to Redarc Red; Approach B jumpers pin 9 through the diode to pin 2 so Violet/Orange carries the signal.",
    caption: "Approach A runs a new trigger lead. Approach B puts the diode between pin 9 and pin 2 so the under-seat Violet/Orange wire can carry the signal.",
    kind: "original",
    credit: "Original diagram by this site, CC BY 4.0.",
  },
  {
    n: 5,
    src: `${TOW_PRO_SCHEMATIC_DIR}/tow_pro_seven_pin_test.svg`,
    alt: "NA 7-pin trailer socket with a 20 watt incandescent bulb between chassis ground pin 1 and electric-brake pin 2.",
    caption: "Check the brake pin, then load-test pin 2 against ground with about a 20 W bulb.",
    kind: "original",
    credit: "Original diagram by this site, CC BY 4.0.",
  },
  {
    n: 6,
    src: "/diagrams/wiring/schematics/TRM.svg",
    href: "/wiring/trm",
    alt: "Community trailer-module schematic showing the TRM connector and loom.",
    caption: "Preview of the community TRM drawing. Open the wiring viewer for the full sheet.",
    kind: "community",
    credit: "koshari-dev/grenwiring-svg. Third-party, not covered by this site's MIT or CC BY 4.0 grants.",
    width: 1122,
    height: 1587,
  },
  {
    n: 7,
    src: "/diagrams/wiring/schematics/Grenadier_Interior_Electrical_Centre.svg",
    href: "/wiring/grenadier-interior-electrical-centre",
    alt: "Community interior electrical centre drawing covering the under-rear-seat fuse area.",
    caption: "Preview of the community under-seat fuse drawing, including the brake-provision geography around FI13 and FI25. Open the wiring viewer for the full sheet.",
    kind: "community",
    credit: "koshari-dev/grenwiring-svg. Third-party, not covered by this site's MIT or CC BY 4.0 grants.",
    width: 1564,
    height: 1000,
  },
];

export function towProFigure(n: number): TowProFigure {
  const found = TOW_PRO_FIGURES.find((item) => item.n === n);
  if (!found) throw new Error(`Missing Tow-Pro figure ${n}`);
  return found;
}

export type TowProStage = {
  id: string;
  title: string;
  steps: string[];
  figures: number[];
};

export const TOW_PRO_STAGES: TowProStage[] = [
  {
    id: "pigtail",
    title: "1. Find the factory pigtail",
    figures: [7],
    steps: [
      "Remove the plastic covers under the rear seat. The four brake-controller wires are bundled and heat-shrunk on the passenger side, near the ZCASE fuse panel.",
      "Count the wires. Four wires are the brake-controller pigtail. A three-wire bundle in that area is compressor wiring, not the brake controller.",
      "The Yellow/Red feed is already fused under the driver's-side rear seat. Owners name FI13. The MY24 sheet shows FI13 (40 A) feeding FI25 (25 A), and FI25 feeding the wire, so check both if it is dead. The factory-tow installs did not add a second inline fuse.",
      "The wire ends are short and sealed with a waxy coat. Strip them without cutting more length than you need.",
    ],
  },
  {
    id: "map",
    title: "2. Map the four wires",
    figures: [],
    steps: [
      "Join Redarc Black to Yellow/Red, White to Black, and Blue to Grey.",
      "Leave Redarc Red off the Violet/Orange wire until you have measured that wire with the brake pedal pressed.",
      "On the NA trucks in the master thread, Violet/Orange sat near 0.2 V and did not switch with the pedal. Manual override still worked. Pedal braking did not.",
    ],
  },
  {
    id: "trigger",
    title: "3. Restore the brake trigger",
    figures: [3, 4, 6],
    steps: [
      "On a wagon, the trailer module is behind the right-rear trim panel below the window. On a Quartermaster it is on the cabin back wall. The rear seats have to come out to reach it there.",
      "The live brake signal is the Blue/Orange wire at trailer-module pin 9. Probe it. It should be near 0 V with the pedal up and about 12 V with the pedal down.",
      "Put a blocking diode on that signal, cathode band toward the Redarc. Without the diode, owners reported trailer-module, trailer stability assist, and emergency-braking errors as soon as the controller was plugged in.",
      "Approach A: tap Blue/Orange at pin 9, put the diode inline, and run a new 18 AWG wire forward to Redarc Red.",
      "Approach B: jumper pin 9 through the diode to pin 2, and move the Violet/Orange wire onto the diode output, EPDK pin 1, so the existing under-seat wire carries the signal.",
      "There are two Violet/Orange wires in the trailer-module loom. Trace the one that actually leaves pin 2, or work at the plug.",
    ],
  },
  {
    id: "mount",
    title: "4. Mount the main unit and the remote head",
    figures: [],
    steps: [
      "Mount the main unit under the rear seat. Owners zip-tied it to the bracket, or used an Agile under-seat bracket.",
      "A fabricated plate also appears in the same thread: a 1/16 inch aluminum plate on a VHB-taped base, held with thumb screws. That write-up is a Tekonsha dash mount, not a Redarc under-seat photo. Use it only as a fabrication idea.",
      "The remote head needs the 13 ft RHWK-004 cable to reach the dash or the center stack. The cable in the box is shorter. One owner reached a cupholder mount with the 6.5 ft kit.",
      "A 3D-printed cupholder overlay with a snap-in for the remote head is posted on the forum. The STL is in the forum Resources section.",
    ],
  },
  {
    id: "test",
    title: "5. Test and calibrate",
    figures: [5],
    steps: [
      "Before you chase wiring, look at the rear trailer plug. At least one owner found the trailer brake pin missing from the factory. That report is a 13-pin wagon socket. Check the NA 7-pin brake pin the same way.",
      "A blinking green and blue LED means the controller has not finished calibration. A short drive with real brake applications teaches orientation. Manual-override presses alone are a poor substitute once the trigger is live.",
      "Test brake output with a 12 V incandescent bulb, about 20 W, between ground and the trailer brake pin on the 7-way. Redarc's test note says a meter or an LED is a poor stand-in for that load. The controller wants a trailer connected before it will enter the manual test mode.",
      "Confirm the trigger at Redarc Red rises when the pedal is pressed, and that the dash stays clear of trailer-module, stability, and emergency-braking warnings.",
    ],
  },
];

export const TOW_PRO_DIODE = {
  title: "Diode",
  text: "The diode is required on the brake-signal line, cathode band toward the Redarc. Redarc's EPDK takes the vehicle signal on pin 2 and puts the protected outputs on pins 1 and 3. A single NTE506, band toward the controller, cleared the same warnings for one 2025 owner. Some early installs skipped the diode and later added one after warnings or a failed calibration.",
};

export const TOW_PRO_CHMSL =
  "The center high-mount stop lamp is an occasional alternate tap. INEOS told one dealer in 2024 to take the signal there until a factory fix existed. Redarc's own EPDK note says to confirm that lamp is a solid 12 V signal and not PWM. The NA 7-pin has no dedicated stop-lamp pin, so the trailer plug is the wrong place to look for this trigger.";

export const TOW_PRO_AU =
  "On AU and rest-of-world trucks the pre-wired under-seat stop wire has been reported live: about 0.22 V at rest and about 13 V with the pedal pressed on a 2024 AU Trialmaster. Those trucks do not need the NA trailer-module workaround if the wire actually switches. Euro trailers can need two diodes to combine the dual parking-light circuits, plus the usual Redarc blocking diode on the brake signal. The AU socket drawing is the contrast sheet for that loom.";

export const TOW_PRO_LINK =
  "The Tow-Pro LINK is not plug-and-play on NA Grenadiers or Quartermasters. Redarc's install expects a USCAR socket behind the 7-pin. The factory harness uses an Aptiv Deutsch-style connector hardwired to the 7-pin. One MY26 Quartermaster owner spliced CURT 56475 donor ends into that loom so the LINK could sit inline, and said a trailer test was still outstanding. No complete trailer-tested DIY write-up has been posted.";

export const TOW_PRO_RELATED = [
  { label: "Towing", href: "/towing", note: "Known issues, parts, and the no-tow-pack paths" },
  { label: "Rear bumper corner removal", href: "/towing/rear-bumper", note: "Right rear corner, if you need the bumper off" },
  { label: "TRM schematic", href: "/wiring/trm", note: "Community trailer-module drawing" },
  { label: "Workshop TRM sheet, LHD wagon", href: "/wiring/48-ph-5-4-1-trm-trailer-module-lhd-sw", note: "7-pin trailer module from the workshop set" },
  { label: "AU towing", href: "/wiring/au-towing", note: "AU socket and loom, for contrast with NA" },
  { label: "Interior electrical centre", href: "/wiring/grenadier-interior-electrical-centre", note: "Under-seat fuses, including the brake provision" },
] as const;

export const TOW_PRO_SEARCH: { type: string; title: string; sub: string; href: string; keywords: string }[] = [
  {
    type: "Guide",
    title: "Redarc Tow-Pro Elite install",
    sub: "NA factory tow package: under-seat pigtail, dead Violet/Orange trigger, diode at the trailer module, calibration. Original diagrams.",
    href: TOW_PRO_PATH,
    keywords:
      "redarc tow-pro tow pro elite link brake controller trailer install pigtail vio/org violet orange blu/org blue orange fi13 epdk nte506 rhwk-004 rhwk diode trm factory tow package diagram schematic figure",
  },
];
