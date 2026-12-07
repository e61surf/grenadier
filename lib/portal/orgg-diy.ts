/** ORGG-TW1 DIY 4-wire kit. Facts follow the Oct 25, 2026 research note. */

export const ORGG_DIY_MODE_ID = "pathB_orgg_diy";

export type ClaimStatus = "verified" | "unverified";

export type OutLink = { label: string; href: string };

export const FOUR_WIRE_BANNER = {
  lede:
    "The ORGG kit, and this DIY copy, only carry left turn/stop, right turn/stop, tail/park, and ground. 12 V auxiliary (trailer charge), electric brake control, and reverse are not included. Those pins on the 7-pin socket are left blank.",
  feed: "The converter needs a fused 12 V feed to run. That feed does not go to the trailer’s 12 V pin.",
  blanks: [
    {
      id: "AX",
      label: "12 V auxiliary",
      text: "No trailer charging. The trailer battery will not charge, the breakaway battery is not maintained, and a fridge or other trailer accessory gets no power. A wireless brake controller that runs off the vehicle’s 7-way 12 V pin, such as the Curt Echo, will not work until a fused 12 V feed is added.",
    },
    {
      id: "EB",
      label: "Electric brake",
      text: "Trailer electric brakes do nothing. Many US states require trailer brakes above roughly 1,500–3,000 lb GVWR, and the cutoff varies by state. The Grenadier’s full tow rating assumes a braked trailer. Use this for light, unbraked utility trailers only, or add a brake controller and the pin wiring later.",
    },
    {
      id: "BU",
      label: "Reverse",
      text: "No trailer backup lights. On surge-brake boat trailers there is no reverse-lockout solenoid, so the brakes can bind when backing. BU is also the 5-flat’s 5th pin, and it stays empty.",
    },
  ],
  integration:
    "No vehicle trailer integration. There are no trailer bulb-out warnings, no trailer-mode handling (trailer stability, rear park-sensor suppression, or a turn-indicator change), and nothing is coded at the dealer. Expect the rear park sensors to beep when a trailer is attached.",
};

export const ORGG_PRODUCT = {
  researched: "Oct 25, 2026",
  vehicle: "INEOS Grenadier, US-spec, built without the factory tow pack",
  qm: "ORGG also sells a Quartermaster kit, part ORGG-TW2. It has no product listing of its own (Dec 2026); order it by part number.",
  summary:
    "ORGG-TW1 is a powered taillight converter, a Hopkins 48470-style socket, taps, a fuse kit, and a bumper adapter plate. The value is the pre-sorted parts and the mount. No CAN integration, brake controller, or trailer 12 V is included.",
  facts: [
    {
      item: "Product",
      finding: "ORGG – Grenadier Trailer Wiring Kit – Easy Install. SKU ORGG-TW1. Quartermaster kit is ORGG-TW2.",
      source: { label: "ORGG product page", href: "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install" },
      status: "verified" as const,
    },
    {
      item: "Price",
      finding: "$425.00. Ships within the US only. 30-day returns.",
      source: { label: "ORGG product page", href: "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install" },
      status: "verified" as const,
    },
    {
      item: "Claims",
      finding: "Trailer plug bolts into the factory location. Easy installation. Over 200 units sold. Made in the USA.",
      source: { label: "ORGG product page", href: "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install" },
      status: "verified" as const,
    },
    {
      item: "Seller",
      finding: "Off-Road Gear Guys, Sinton, TX, (361) 254-1427.",
      source: { label: "ORGG product page", href: "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install" },
      status: "verified" as const,
    },
    {
      item: "Matching hitch",
      finding: "ORGG/Road Armor receiver hitch 1241IR-RHB, $395, 10K rating. Sold separately from the wiring kit. Other bolt-on 2-inch receivers: CAtuned Off-Road $229 and DVA Mechanics $299 (Dec 2026).",
      source: { label: "ORGG hitch page", href: "https://offroadgearguys.com/products/rear-receiver-hitch-grenadier-qm" },
      status: "verified" as const,
    },
    {
      item: "Instructions",
      finding: "No install instructions or PDF on the product page.",
      source: { label: "ORGG product page", href: "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install" },
      status: "verified" as const,
    },
    {
      item: "Reviews",
      finding:
        "No reviews on the product page. One forum recommendation, from rob88: “A good aftermarket kit like ORGG is simpler, more robust…”",
      source: { label: "theineosforum thread", href: "https://www.theineosforum.com/threads/factory-or-aftermarket-trailer-wiring.12420123/" },
      status: "unverified" as const,
      flag: "Quote unverified",
    },
  ],
  box: [
    {
      item: "7-pin socket",
      finding:
        "Photos show a Hopkins Endurance Multi-Tow (7-blade + 5-flat + 4-flat): HOPKINS lid, hex bosses, and the rotating 4/5-flat holder. That is the same family as Hopkins 48470, which the public DIY build uses. ORGG does not print the Hopkins SKU.",
      status: "verified" as const,
      flag: "Exact Hopkins SKU unverified",
    },
    {
      item: "Mount adapter",
      finding:
        "A curved black plate behind the Hopkins bracket, bolted with two fasteners into the bumper’s two unthreaded holes. Material is not stated. A forum post in the aftermarket-hitch thread describes a micarta plate and two rivnuts. Whether that post is ORGG’s is unverified.",
      status: "unverified" as const,
      flag: "Material and forum post unverified",
    },
    {
      item: "Harness bag",
      finding:
        "Bag marked GRN-PART 1 / GREN-TW: a 4-flat harness (white/brown/yellow/green), a red/orange 12 V lead with an inline fuse holder, a ring terminal, butt connectors, and IDC taps. The taps in the photo look like blue/red Scotchlok. The photo may predate a tap upgrade. What ORGG ships for taps now is unverified.",
      status: "unverified" as const,
      flag: "Current taps unverified",
    },
    {
      item: "Converter",
      finding:
        "A small black box with yellow/green/brown/white labels. Brand and model are not legible. It is consistent with a Curt-type or generic powered 3-to-2 converter. Brand and model are unverified.",
      status: "unverified" as const,
      flag: "Brand and model unverified",
    },
    {
      item: "Pigtail",
      finding:
        "A round multi-pin connector on a short loomed pigtail, bare ends marked with red heat-shrink. Purpose is not stated. It may mate to a factory trailer-prep connector. Purpose is unverified.",
      status: "unverified" as const,
      flag: "Purpose unverified",
    },
  ],
};

export const DIY_REFERENCE = {
  title: "DIY Trailer Hitch and Wiring For The Ineos Grenadier",
  by: "Zero to Awesome, 2024 Grenadier Fieldmaster, published Aug 22, 2025",
  href: "https://www.youtube.com/watch?v=E1dY_cIUlnY",
  parts: "CURT 59187 powered 3-to-2 converter kit, Hopkins 48470 Multi-Tow socket, a CA Tuned 2 inch hitch receiver, and a 3-D adapter file.",
  thangs: { label: "Thangs file 1408336", href: "https://thangs.com/mythangs/file/1408336" },
  thangsNote: "File contents unverified.",
  notes: [
    "The builder said to throw the blue taps away and buy Posi-Taps.",
    "He printed the adapter, then had it cut in aluminum by SendCutSend for about $18, and screwed it on with M-size rivnuts.",
    "He spent about $100 on wiring parts.",
  ],
  why: "It has to be a powered 3-to-2 converter. The Grenadier has separate amber turn and red stop lamps (a 3-wire system), and its lamp outputs come from a body module. Per the video, modern cars send a signal to the tail light. Forum users found that passive or unpowered taps throw fault codes with heavier or smart LED trailer loads. A powered converter takes a small signal current from the vehicle and drives the trailer from its own fused battery feed.",
};

export type DiyLine = {
  id: string;
  part: string;
  pick: string;
  price: string;
  note: string;
  links: OutLink[];
  minCost: number | null;
  maxCost: number | null;
  flag?: string;
  presets: Array<"curt" | "cheap" | "hd">;
};

export const DIY_LINES: DiyLine[] = [
  {
    id: "59187",
    part: "Powered 3-to-2 converter kit",
    pick: "CURT 59187. Includes the 55151 power kit: 20 ft of 12 ga wire, inline fuse holder, 10 A ATC fuse, ring terminal, and butt connector. 3 A per turn/brake circuit. 4-flat output.",
    price: "$59.95 MSRP · $63.95 TrailerJacks · ≈$48.49 Amazon",
    note: "Fine for LED or light utility trailers. With bigger loads it pulses on overload or thermal protection (Curt 59236 install-sheet behavior).",
    links: [
      { label: "Curt 59187", href: "https://www.curtmfg.com/part/59187" },
      { label: "TrailerJacks", href: "https://www.trailerjacks.com/curt-powered-3-to-2-wire-splice-in-trailer-tail-light-converter-kit-4-pin-wiring-59187" },
      { label: "Amazon", href: "https://www.amazon.com/dp/B0051NNUHQ" },
    ],
    minCost: 48,
    maxCost: 64,
    flag: "Amazon price unverified",
    presets: ["curt"],
  },
  {
    id: "59190",
    part: "Heavy-duty converter kit",
    pick: "CURT 59190. 7.5 A per circuit. Includes the 55151 power kit. For incandescent or multi-lamp trailers.",
    price: "$81.95 MSRP",
    note: "Use this instead of 59187 when the trailer lamps draw more than the 3 A converter.",
    links: [{ label: "Curt 59190", href: "https://www.curtmfg.com/part/59190" }],
    minCost: 82,
    maxCost: 82,
    presets: ["hd"],
  },
  {
    id: "ymiko",
    part: "No-name powered converter",
    pick: "Ymiko powered 3-to-2, Amazon B09JM2FLM9. The listing snippet says about 5 A on turn/brake and 7.5 A on tail.",
    price: "≈ $20–35",
    note: "Unverified listing. Thin leads, unknown potting and QC, often a cheap inline fuse and IDC taps. Upgrade the taps and the fuse holder, mount it inside the cabin, and check that it does not get warm.",
    links: [{ label: "Amazon listing", href: "https://www.amazon.com/dp/B09JM2FLM9" }],
    minCost: 20,
    maxCost: 35,
    flag: "Listing and price unverified",
    presets: ["cheap"],
  },
  {
    id: "48470",
    part: "7-blade + 5/4-flat socket",
    pick: "Hopkins 48470 Endurance Multi-Tow, with bracket.",
    price: "$31.47 Humphreys · ≈$34.99 Amazon",
    note: "Cut the converter’s 4-flat plug off and land the wires on the screw terminals. The 4-flat and 5-flat sockets are fed from the same terminals.",
    links: [
      { label: "Humphreys", href: "https://www.humphreystrailerparts.com/index.php?main_page=product_info&products_id=6053" },
    ],
    minCost: 31,
    maxCost: 35,
    flag: "Amazon price unverified",
    presets: ["curt", "cheap", "hd"],
  },
  {
    id: "pta",
    part: "Taps",
    pick: "Posi-Tap PTA2022. 20–22 ga run wire, 18–24 ga accessory lead, 6-pack ZRTL-604-6. If the Grenadier wire is another gauge, use PTA1800M (18 ga) or PTA2426 (24–26 ga).",
    price: "$10.29 for 6, free US freight direct",
    note: "Replaces the blue Scotchloks. Confirm the Grenadier wire gauge before ordering. The gauge for this tap size is unverified.",
    links: [{ label: "Posi-Products", href: "https://posi-products.com/shoponline.cfm" }],
    minCost: 10,
    maxCost: 11,
    flag: "Wire gauge unverified",
    presets: ["curt", "cheap", "hd"],
  },
  {
    id: "plate-print",
    part: "Bumper adapter, printed",
    pick: "Thangs file 1408336, printed in ASA or PETG. PLA is the wrong plastic: the exhaust is nearby.",
    price: "≈ $5 printed",
    note: "File contents unverified. Price is approximate.",
    links: [{ label: "Thangs file", href: "https://thangs.com/mythangs/file/1408336" }],
    minCost: 5,
    maxCost: 5,
    flag: "File and price unverified",
    presets: ["cheap"],
  },
  {
    id: "plate-al",
    part: "Bumper adapter, aluminum",
    pick: "The same file, cut in aluminum. The video builder paid SendCutSend about $18.",
    price: "≈ $18 (video)",
    note: "Heat-tolerant. Either this plate or the printed plate, not both.",
    links: [{ label: "SendCutSend", href: "https://www.sendcutsend.com/" }],
    minCost: 18,
    maxCost: 18,
    presets: ["curt", "hd"],
  },
  {
    id: "rivnut",
    part: "Rivnuts and screws",
    pick: "M6 steel or stainless rivnuts, plus stainless screws and washers. The bumper holes are unthreaded. Measure the hole first.",
    price: "≈ $10–15",
    note: "Generic hardware. Price is unverified. A rivnut tool is about $30 more if you do not own one, and that tool is outside the published build bands.",
    links: [],
    minCost: 10,
    maxCost: 15,
    flag: "Price unverified",
    presets: ["curt", "hd"],
  },
  {
    id: "splice",
    part: "Splices and protection",
    pick: "Heat-shrink solder-seal butt connectors, split loom, zip ties, and a grommet or a slit in the existing grommet.",
    price: "≈ $10–15",
    note: "Generic. Price is unverified.",
    links: [],
    minCost: 10,
    maxCost: 15,
    flag: "Price unverified",
    presets: ["curt", "cheap", "hd"],
  },
  {
    id: "meter",
    part: "Test tool",
    pick: "Digital multimeter, or an LED circuit tester that is safe on module-driven circuits.",
    price: "≈ $15–25 if you do not own one",
    note: "Do not use an old incandescent test light on these circuits. Left out of the published build bands.",
    links: [],
    minCost: 15,
    maxCost: 25,
    flag: "Price unverified",
    presets: [],
  },
];

export const DIY_PRESETS: { id: "curt" | "cheap" | "hd"; label: string }[] = [
  { id: "curt", label: "DIY 4-wire, Curt" },
  { id: "cheap", label: "DIY 4-wire, cheapest" },
  { id: "hd", label: "DIY 4-wire, heavy-duty" },
];

export const CONVERTER_ALTS: {
  name: string;
  powered: string;
  rating: string;
  price: string;
  caveats: string;
  href?: string;
  flag?: string;
  avoid?: boolean;
}[] = [
  {
    name: "CURT 59187 (kit)",
    powered: "Yes",
    rating: "3 A",
    price: "~$48–64",
    caveats: "LED or light utility trailers. Bigger loads can pulse on overload or thermal protection.",
    href: "https://www.curtmfg.com/part/59187",
    flag: "Amazon low unverified",
  },
  {
    name: "CURT 56187 (converter only)",
    powered: "Yes",
    rating: "3 A",
    price: "$42.95 MSRP + $22.95 for the 55151 kit",
    caveats: "No saving over the 59187 kit.",
  },
  {
    name: "CURT 59190 (kit)",
    powered: "Yes",
    rating: "7.5 A",
    price: "$81.95 MSRP",
    caveats: "Incandescent or boat trailers.",
    href: "https://www.curtmfg.com/part/59190",
  },
  {
    name: "CURT 56190 (converter only)",
    powered: "Yes",
    rating: "7.5 A",
    price: "$62.95 MSRP + 55151",
    caveats: "Buy the power kit as well. Curt lists both MSRPs.",
  },
  {
    name: "Ymiko powered 3-to-2 (Amazon B09JM2FLM9)",
    powered: "Yes",
    rating: "≈5 A turn/brake, 7.5 A tail, per the listing snippet",
    price: "≈ $20–35",
    caveats: "No-name: thin leads, unknown potting and QC, often a cheap inline fuse and IDC taps. Upgrade the taps and the fuse holder, mount it inside the cabin, and check that it does not get warm.",
    href: "https://www.amazon.com/dp/B09JM2FLM9",
    flag: "Listing and price unverified",
  },
  {
    name: "Generic “4 Way Flat Powered 3 to 2” (Amazon B07WVVMB9H)",
    powered: "Yes",
    rating: "Unknown",
    price: "Unverified",
    caveats: "Same no-name caveats. Ratings are often overstated.",
    href: "https://www.amazon.com/dp/B07WVVMB9H",
    flag: "Rating and price unverified",
  },
  {
    name: "Tekonsha 119130, CARROFIX non-powered",
    powered: "No",
    rating: "2.1 A",
    price: "—",
    caveats: "Avoid. Unpowered units load the vehicle circuits, and Grenadier owners report fault codes.",
    avoid: true,
  },
];

export const NONAME_RULES = [
  "Fuse the power feed within about 18 in of the source, at 10 A or less (Curt’s maximum).",
  "Use a solid ring-terminal ground to bare metal or a factory ground stud.",
  "Mount it inside the cargo-area trim, not in road spray and not near the exhaust.",
  "Carry a spare. Failures usually show up as one dead function.",
];

export type HookStatus = "tied" | "blank";

export const VEHICLE_HOOKUP = {
  where:
    "Behind the right-rear (passenger) cargo-area side trim, in the loom near the trailer-module connector. Remove the two T45 tie-downs and the hidden 10 mm nuts behind the three small plugs (the plugs are directional), then pry the panel off.",
  source: "Colors are from the 2024 US Fieldmaster video, confirmed by a forum installer (May 2025).",
  flag: "This color list is unverified for MY25/26 and non-US builds. Check every wire with a meter before tapping.",
  rows: [
    {
      curt: "Yellow",
      fn: "Left turn",
      wire: "Yellow with a grey/silver stripe",
      notes: "Curt input color is from the 59187 install sheet.",
      flag: "Vehicle color unverified on MY25+ / non-US",
    },
    {
      curt: "Green",
      fn: "Right turn",
      wire: "Brown with a green stripe. One report says green with a brown stripe.",
      notes: "A forum user says the right-turn and tail primary/stripe colors may be swapped. Verify with a meter.",
      flag: "Stripe pair unverified · verify with a meter",
    },
    {
      curt: "Red",
      fn: "Stop / brake",
      wire: "Blue with an orange stripe",
      notes: "Purple/red and purple/orange showed no signal on a 2024 wagon.",
      flag: "Vehicle color unverified on MY25+ / non-US",
    },
    {
      curt: "Brown",
      fn: "Tail / park",
      wire: "Green with a purple stripe",
      notes: "Confirm it is tail and not the right-turn pair. See the meter note on the green input.",
      flag: "Vehicle color unverified on MY25+ / non-US",
    },
    {
      curt: "White",
      fn: "Ground",
      wire: "Factory chassis ground stud. There are several in the right-rear area.",
      notes: "Bare metal, star washer. Confirm which stud you use in the vehicle.",
    },
    {
      curt: "Black/red (55151)",
      fn: "Converter 12 V supply",
      wire: "Fused at 10 A or less, to battery positive or a fused aux point.",
      notes: "The video used points under the rear seat. Do not tap the NATO/Anderson high-current feed unfused. This wire is not the trailer AX pin.",
    },
  ],
};

export const SOCKET_HOOKUP: { output: string; terminal: string; status: HookStatus; note: string }[] = [
  { output: "White (ground)", terminal: "GD", status: "tied", note: "Connected" },
  { output: "Brown (tail)", terminal: "TM (tail/marker)", status: "tied", note: "Connected" },
  { output: "Yellow (left turn/stop)", terminal: "LT", status: "tied", note: "Connected" },
  { output: "Green (right turn/stop)", terminal: "RT", status: "tied", note: "Connected" },
  { output: "—", terminal: "AX (12 V auxiliary / trailer charge)", status: "blank", note: "Leave empty" },
  { output: "—", terminal: "EB (electric brake output)", status: "blank", note: "Leave empty" },
  { output: "—", terminal: "BU (reverse; also the 5-flat’s 5th pin)", status: "blank", note: "Leave empty" },
];

export const SOCKET_NOTE =
  "Cut the converter’s 4-flat plug off and land the wires on the 48470 screw terminals. The Multi-Tow’s 4-flat and 5-flat sockets are fed internally from the same terminals. RV 7-blade wire colors vary by brand (RV brown is right turn on some sockets; Curt green is right turn). Go by the terminal labels, not the colors.";

export const INSTALL_TOOLS = [
  "T45 bit",
  "10 mm socket",
  "Trim tools",
  "Small pick",
  "Wire strippers and cutters",
  "Heat gun",
  "Multimeter or LED tester",
  "Drill",
  "Rivnut tool",
  "Torque wrench (for the hitch)",
  "Razor knife",
];

export const INSTALL_STEPS = [
  "Disconnect the 12 V negative, or follow INEOS guidance for the battery-disconnect procedure.",
  "Remove the right-rear cargo side trim. Slit the loom tape near the trailer-module area.",
  "Reconnect the battery temporarily and identify left turn, right turn, stop, and tail with a meter, operating each function. Confirm each signal toggles at about 12 V. Disconnect the battery again.",
  "Tap the four inputs with Posi-Taps and ground the white wire to a factory ground stud.",
  "Run the 12 ga converter power lead to battery positive or a fused aux point. Put the fuse holder somewhere reachable (under the rear seat, as in the video). Leave the fuse out until the end.",
  "Mount the converter inside the trim with tape or Velcro, away from heat. Zip-tie the leads.",
  "Route the 4-wire output through the grommet behind the right rear wheel. Slit the grommet and seal it. Follow the NATO-plug loom, staying above and behind the exhaust heat shield.",
  "Install rivnuts in the bumper’s two unthreaded holes. Bolt on the adapter plate and the Hopkins 48470.",
  "Land GD, TM, LT, and RT on the socket. Apply dielectric grease, tighten the strain relief, and leave AX, EB, and BU empty.",
  "Fit the fuse, reconnect the battery, and test every function with a tester, then with the trailer. Check for warning lights or DTCs and that the converter stays cool. Refit the trim.",
];

export const INSTALL_TIME = "About 2–3 hours.";

export const SAFETY_NOTES = [
  {
    title: "Verify before tapping",
    text: "Use a digital multimeter or an LED tester, not an old incandescent test light, on module-driven circuits.",
  },
  {
    title: "Never tap CAN or LIN",
    text: "Data lines are typically twisted pairs and show about 2.5 V or a fluctuating voltage. Only tap a lamp feed that switches cleanly to about 12 V with the function.",
  },
  {
    title: "Powered converter only",
    text: "The separate turn and stop lamps, and the module-driven outputs, need a powered 3-to-2. Unpowered units have thrown codes on Grenadiers. Tekonsha 119130 and CARROFIX non-powered converters are the avoid list (119130 is unpowered, 2.1 A).",
  },
  {
    title: "Fuse at 10 A or less",
    text: "Fuse the converter feed at the source. Curt’s maximum is 10 A. Use a grommet wherever wire passes through metal. Keep wiring away from the exhaust.",
  },
  {
    title: "Ground",
    text: "Ground to a factory stud or clean bare metal. A bad ground causes most trailer-light problems.",
  },
  {
    title: "Heat-tolerant plate",
    text: "Print the adapter in ASA or PETG, or cut it in aluminum. Do not use PLA. The exhaust is nearby.",
  },
  {
    title: "Bulb-out detection",
    text: "A powered converter’s high-impedance inputs should not trip vehicle lamp monitoring, but there is no trailer bulb-out monitoring. Check the trailer lights before each trip.",
  },
];

export const WARRANTY_NOTE =
  "Forum members warn that INEOS may push back on electrical claims after aftermarket splicing. In the US, Magnuson-Moss requires them to show cause. In Europe, owners report that only the OE kit is compliant. The OE retrofit was quoted at $1,600–$6,000 on the forum and at $4,000 in the video.";

export const LEGALITY_NOTE =
  "Without brakes, stay inside your state’s unbraked-trailer limit. A 4-wire setup is not suitable for the Grenadier’s full tow rating.";

export const ORGG_SCHEMATIC = {
  vehicleTitle: "Right-rear cargo trim",
  vehicleSub: "2024 US · meter first",
  inputs: [
    { swatch: "#A8945A", label: "YEL/GRY", detail: "Left turn · Curt yel" },
    { swatch: "#5B8F6B", label: "BRN/GRN", detail: "Right turn · verify" },
    { swatch: "#7A9E8E", label: "BLU/ORG", detail: "Stop · Curt red" },
    { swatch: "#7A6F8F", label: "GRN/PUR", detail: "Tail · Curt brn" },
    { swatch: "#C8CDC6", label: "WHT", detail: "Ground stud" },
    { swatch: "#C4A35A", label: "BLK/RED", detail: "Conv 12 V · not AX" },
  ],
  vehicleFoot: ["Unverified MY25+ / non-US", "RT stripe may be swapped", "12 V feed is not pin AX"],
  diy: {
    title: "CURT 59187",
    sub: "Powered 3-to-2 kit",
    notes: ["3 A turn/brake · 59190 is 7.5 A", "Fuse the feed at ≤10 A", "That feed does not land on AX", "Splice-in. Not inductive."],
  },
  turnkey: {
    title: "ORGG-TW1 converter",
    sub: "Brand unverified",
    notes: ["Powered box in the kit photos", "Own fused feed is not pin AX", "4-wire out: LT RT tail GND", "AX, EB, and BU stay blank"],
  },
  calloutTitle: "4-WIRE OUTPUT",
  calloutLines: ["LT · RT · tail · ground", "AX   EB   BU   BLANK", "No charge · no brakes", "No reverse lamps"],
  socketTitle: "Hopkins 48470",
  socketSub: "Go by terminal labels",
  terminals: [
    { id: "GD", name: "Ground", state: "tied" as const },
    { id: "TM", name: "Tail / marker", state: "tied" as const },
    { id: "LT", name: "Left turn/stop", state: "tied" as const },
    { id: "RT", name: "Right turn/stop", state: "tied" as const },
    { id: "AX", name: "12 V auxiliary", state: "blank" as const },
    { id: "EB", name: "Electric brake", state: "blank" as const },
    { id: "BU", name: "Reverse", state: "blank" as const },
  ],
  socketFoot: "Curt out: WHT GD · BRN TM · YEL LT · GRN RT",
};

export const ORGG_SCHEMATIC_LEGEND: [string, string][] = [
  ["#5B8F6B", "Tied — GD, TM, LT, RT"],
  ["#C45C4A", "Blank — AX, EB, BU"],
  ["#C4A35A", "Converter 12 V feed, not AX"],
  ["#A8945A", "Vehicle colors unverified MY25+ / non-US"],
];

export const ORGG_DIY_SEARCH: { type: string; title: string; sub: string; href: string; keywords: string }[] = [
  {
    type: "Tow / TRM Hardware",
    title: "ORGG-TW1 DIY 4-wire trailer kit",
    sub: "Left and right turn/stop, tail/park, and ground. Hopkins AX, EB, and BU stay blank. About $108–158 in parts on the Curt route versus the $425 kit.",
    href: "/towing#orgg-diy",
    keywords: "orgg orgg-tw1 orgg-tw2 4-wire four wire trailer wiring diy kit hopkins 48470 blank ax eb bu off-road gear guys",
  },
  {
    type: "Tow / TRM Hardware",
    title: "CURT 59187 / 59190 powered 3-to-2",
    sub: "59187 is 3 A per turn/brake and includes the 55151 fused 12 V lead. 59190 is the 7.5 A kit. The feed is not the trailer 12 V pin.",
    href: "/towing#orgg-diy",
    keywords: "curt 59187 59190 56187 56190 55151 powered converter 3-to-2 tail light",
  },
  {
    type: "Tow / TRM Hardware",
    title: "Grenadier 4-wire tap colors (verify with a meter)",
    sub: "2024 US Fieldmaster: yellow/grey left, brown/green right, blue/orange stop, green/purple tail. Unverified for MY25+ and non-US.",
    href: "/towing#orgg-diy",
    keywords: "yel/gry yellow grey brown green blu/org blue orange grn/pur green purple wire color positap pta2022",
  },
  {
    type: "Tow / TRM Hardware",
    title: "Avoid unpowered Grenadier trailer converters",
    sub: "Tekonsha 119130 and CARROFIX non-powered units load the lamp circuits. Owners report fault codes. Use a powered converter only.",
    href: "/towing#orgg-diy",
    keywords: "unpowered tekonsha 119130 carrofix fault code scotchlok",
  },
];
