"use client";

import { useState } from "react";
import Link from "next/link";
import { BusSchematic } from "@/components/portal/markup/bus-schematic";
import { BUS_DETAILS } from "@/lib/portal/buses";
import { sheetsForBus, variantLabel } from "@/lib/portal/wiring";

const BUSES = [
  ["dlc", "OBD-II port"],
  ["etgw", "Gateway"],
  ["facan", "Powertrain"],
  ["chcan", "CHCAN"],
  ["bodycan", "BodyCAN"],
  ["lin", "LIN"],
] as const;

type BusKey = (typeof BUSES)[number][0];

export function BusExplorer() {
  const [bus, setBus] = useState<BusKey>("dlc");
  const detail = BUS_DETAILS[bus];

  return (
    <section id="busTopologyPanel" className="doc-section">
      <h2>Bus map</h2>
      <p className="prose muted">Select a bus, or click it in the diagram, to see its modules and traffic rules.</p>
      <div className="seg" role="group" aria-label="Bus">
        {BUSES.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={bus === key} onClick={() => setBus(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="figure">
        <BusSchematic active={bus} onSelect={(key) => setBus(key as BusKey)} />
      </div>
      <div className="detail" aria-live="polite">
        <h3>{detail.title}</h3>
        <p className="muted small">{detail.speed}</p>
        <p>{detail.desc}</p>
        <ul>
          {detail.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <BusSheets bus={bus} />
      </div>
    </section>
  );
}

function BusSheets({ bus }: { bus: BusKey }) {
  const sheets = sheetsForBus(bus);
  if (sheets.length === 0) return null;
  const primary = sheets.find((sheet) => sheet.kind === "workshop") ?? sheets[0];
  const where = variantLabel(primary);
  return (
    <p className="inline-links">
      <Link href={primary.href}>
        Workshop sheet: {primary.title}
        {where ? `, ${where}` : ""}
      </Link>
      <Link href={`/wiring?bus=${bus}`}>All {sheets.length} sheets</Link>
      <a href={primary.upstreamUrl} target="_blank" rel="noopener noreferrer">
        View upstream
      </a>
    </p>
  );
}
