"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const DRIVES = [
  ["", "Any drive"],
  ["LHD", "LHD"],
  ["RHD", "RHD"],
] as const;

const BODIES = [
  ["", "Any body"],
  ["SW", "Wagon"],
  ["PU", "Pick-up"],
] as const;

const KINDS = [
  ["", "All drawings"],
  ["workshop", "Workshop sheets"],
  ["schematic", "Community schematics"],
] as const;

export type WiringFilterState = {
  query: string;
  drive: string;
  body: string;
  kind: string;
  module: string;
  bus: string;
};

export function WiringFilters(props: WiringFilterState) {
  const router = useRouter();
  const [text, setText] = useState(props.query);
  const [seen, setSeen] = useState(props.query);
  if (props.query !== seen) {
    setSeen(props.query);
    setText(props.query);
  }

  const { query, drive, body, kind, module: moduleName, bus } = props;
  useEffect(() => {
    if (text === query) return;
    const id = window.setTimeout(() => {
      replace(router, { query: text, drive, body, kind, module: moduleName, bus });
    }, 180);
    return () => window.clearTimeout(id);
  }, [text, query, drive, body, kind, moduleName, bus, router]);

  const set = (patch: Partial<WiringFilterState>) => {
    replace(router, { ...props, query: text, ...patch });
  };

  return (
    <div className="registry-tools wiring-filters">
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Search module, system, or sheet"
        aria-label="Search wiring sheets"
      />
      <div className="seg" role="group" aria-label="Drawing type">
        {KINDS.map(([value, label]) => (
          <button key={label} type="button" aria-pressed={props.kind === value} onClick={() => set({ kind: value })}>
            {label}
          </button>
        ))}
      </div>
      <div className="seg" role="group" aria-label="Drive side">
        {DRIVES.map(([value, label]) => (
          <button key={label} type="button" aria-pressed={props.drive === value} onClick={() => set({ drive: value })}>
            {label}
          </button>
        ))}
      </div>
      <div className="seg" role="group" aria-label="Body style">
        {BODIES.map(([value, label]) => (
          <button key={label} type="button" aria-pressed={props.body === value} onClick={() => set({ body: value })}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function replace(router: ReturnType<typeof useRouter>, state: WiringFilterState) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.drive) params.set("drive", state.drive);
  if (state.body) params.set("body", state.body);
  if (state.kind) params.set("kind", state.kind);
  if (state.module) params.set("module", state.module);
  if (state.bus) params.set("bus", state.bus);
  const text = params.toString();
  router.replace(text ? `/wiring?${text}` : "/wiring", { scroll: false });
}
