"use client";

import { useEffect, useState } from "react";
import { DiagramFrame } from "@/components/portal/diagram-frame";
import { TowSchematicSvg } from "@/components/portal/markup/tow-schematic";
import { ORGG_DIY_MODE_ID, ORGG_SCHEMATIC_LEGEND } from "@/lib/portal/orgg-diy";

type Tone = "err" | "ok" | "warn";

type TowMode = {
  id: string;
  title: string;
  pill: string;
  tone: Tone;
  desc: string;
  verdict: string;
  detail: string;
  svgTitle: string;
  svgSub: string;
  diode: number;
  variant?: "redarc" | "four-wire";
  fourWireKind?: "diy" | "turnkey";
};

const MODES: TowMode[] = [
  {
    id: "pathB_zci",
    title: "Path B DIY: Tekonsha ZCI 119250 + BLU/ORG splice",
    pill: "Diode required",
    tone: "err",
    desc: "Zero-contact inductive clamps on the right-rear harness. The Redarc red lead is spliced to upstream BLU/ORG (pin 9).",
    verdict: "Fit a blocking diode inline.",
    detail:
      "A 4-flat converter like the ZCI 119250 outputs combined turn/stop with no isolated brake-only wire, so the Redarc red lead on upstream BLU/ORG (pin 9) touches the raw BCM circuit. Fit an EPDK-001 or 1N5408 with the cathode stripe toward the Redarc to stop +12 V manual-override back-feed.",
    svgTitle: "Tekonsha ZCI 119250",
    svgSub: "Zero-Contact Inductive Isolator",
    diode: 1,
  },
  {
    id: "pathB_orgg",
    title: "Path B turnkey: ORGG-TW1 4-wire kit",
    pill: "4-wire · $425",
    tone: "warn",
    desc: "Powered converter, Hopkins socket, taps, fuse, and bumper plate. Lighting only.",
    verdict: "Lighting only. No diode if the Redarc taps the isolated output.",
    detail:
      "ORGG-TW1 does not land AX, EB, or BU, and the converter brand in the kit is unverified. Owners who connect the Redarc red trigger to the converter’s isolated output report no diode is needed: manual override lights the trailer brake lamps, and the converter blocks reverse current into the BCM. The converter’s own fused 12 V feed is not the trailer 12 V pin.",
    svgTitle: "ORGG-TW1 converter",
    svgSub: "Brand unverified · AX EB BU blank",
    diode: 0,
    variant: "four-wire",
    fourWireKind: "turnkey",
  },
  {
    id: ORGG_DIY_MODE_ID,
    title: "DIY 4-wire: CURT 59187 + Hopkins 48470",
    pill: "4-wire only",
    tone: "err",
    desc: "The parts-level copy of ORGG-TW1. Left and right turn/stop, tail/park, and ground.",
    verdict: "No trailer charge, electric brakes, or reverse.",
    detail: "Hopkins AX, EB, and BU stay blank. The full build is in the 4-wire DIY section below.",
    svgTitle: "CURT 59187 powered 3-to-2",
    svgSub: "AX, EB, and BU blank",
    diode: 0,
    variant: "four-wire",
    fourWireKind: "diy",
  },
  {
    id: "pathA_oem",
    title: "Path A: open-market OEM TRM (0x06BB) + UDS 0x2E coding",
    pill: "MY24 early: diode",
    tone: "warn",
    desc: "Enables trailer stability assist (0x06A9), rear PDC auto-mute (0x0686), and cluster bulb alerts.",
    verdict: "Needs UDS 0x2E variant coding. Check MY24 TRM pin 9.",
    detail:
      "An open-market OEM TRM (0x06BB) needs UDS 0x27/0x2E variant coding across the ETGW, BCM, ESC, PDC, and HU to enable trailer stability assist and rear PDC auto-mute. Early MY24 NA TRMs had a 0 V defect on the under-seat VIO/ORG wire that needs an EPDK-001 diode splice at pin 9 (BLU/ORG).",
    svgTitle: "OEM TRM (0x06BB / 0x063B)",
    svgSub: "BodyCAN Node + OEM Bumper Loom",
    diode: 0.85,
  },
  {
    id: "pathB_wireless",
    title: "Path B wireless: CURT Echo 51180 or Autowbrake",
    pill: "No diode needed",
    tone: "ok",
    desc: "Inline 7-pin Bluetooth or trailer-mounted brake controller.",
    verdict: "No under-seat wiring and no diode.",
    detail:
      "Pairing a Path B powered lighting module with an inline 7-pin wireless brake controller (CURT Echo 51180) or a trailer-mounted Autowbrake removes all under-seat brake trigger wiring and needs no blocking diode.",
    svgTitle: "Powered Converter + Curt Echo",
    svgSub: "Zero Under-Seat TBC Wiring",
    diode: 0.2,
  },
];

const LEGEND = [
  ["#5B8F6B", "Right turn"],
  ["#A8945A", "Left turn"],
  ["#7A6F8F", "Tail / running"],
  ["#8DBBA2", "Brake (Pin 9)"],
  ["#C4A35A", "Diode / warn"],
  ["#C45C4A", "Redarc red lead"],
];

export function TowLab() {
  const [modeId, setModeId] = useState("pathB_zci");
  const mode = MODES.find((item) => item.id === modeId) ?? MODES[0];
  const fourWire = mode.variant === "four-wire";
  const legend = fourWire ? ORGG_SCHEMATIC_LEGEND : LEGEND;

  // #orgg-diy and #orgg-diy-cost links show the DIY schematic and land on that section.
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash;
      if (hash !== "#orgg-diy" && hash !== "#orgg-diy-cost") return;
      setModeId(ORGG_DIY_MODE_ID);
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <section id="towConfigSelectorGroup" className="doc-section">
      <h2>Choose a setup</h2>
      <p className="prose muted">Five ways to add trailer lighting and brakes. Select one to see its wiring.</p>
      <div className="split">
        <div className="space-y-6">
          <ul className="choices">
            {MODES.map((item) => (
              <li key={item.id}>
                <button type="button" data-tow-mode={item.id} aria-pressed={item.id === mode.id} onClick={() => setModeId(item.id)}>
                  <strong>{item.title}</strong>
                  <span className={`status-pill ${item.tone}`}>{item.pill}</span>
                  <span className="block mt-1">{item.desc}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className={`note ${mode.tone}`} aria-live="polite">
            <p>
              <strong>{mode.verdict}</strong> {mode.detail}
            </p>
          </div>
        </div>
        <div className="space-y-3 min-w-0">
          <DiagramFrame label={fourWire ? "4-wire Hopkins 48470 schematic with AX, EB, and BU blank" : "Right-rear TRM connector and under-seat Redarc schematic"}>
            <TowSchematicSvg title={mode.svgTitle} subtitle={mode.svgSub} diodeOpacity={mode.diode} variant={mode.variant} fourWireKind={mode.fourWireKind} />
          </DiagramFrame>
          <p className="muted small">
            {fourWire
              ? "Lamp taps into a powered converter. GD, TM, LT, and RT are tied. AX, EB, and BU stay blank. The converter’s fused 12 V feed is not pin AX."
              : "Upstream BCM signals, the pin 9 BLU/ORG brake trigger, diode orientation, and the round floor grommet exit."}
          </p>
          <div className="tow-schematic-legend" aria-label="Wire color legend">
            {legend.map(([color, label]) => (
              <span key={label}>
                <span className="tow-swatch" style={{ background: color }} />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
