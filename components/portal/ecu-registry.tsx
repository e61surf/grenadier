"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ECU_LIST } from "@/lib/portal/ecus";
import { UDS_SERVICES, buildUdsFrame, isUdsService } from "@/lib/portal/uds-sim";
import { useToast } from "@/components/portal/portal-chrome";
import { sheetsForEcu, variantLabel } from "@/lib/portal/wiring";

const FILTERS = [
  ["ALL", "All (16)"],
  ["Powertrain", "Powertrain"],
  ["CHCAN", "CHCAN"],
  ["BodyCAN", "BodyCAN"],
  ["HMI", "HMI-CAN"],
  ["Gateway", "Gateway"],
] as const;

export function EcuRegistry() {
  const searchParams = useSearchParams();
  const toast = useToast();
  const requested = searchParams.get("ecu");
  const requestedService = searchParams.get("service");
  const initial = ECU_LIST.find((ecu) => ecu.acronym === requested) ?? ECU_LIST[0];
  const initialService = isUdsService(requestedService ?? undefined) ? (requestedService ?? "read_vin") : "read_vin";
  const requestedEcu = ECU_LIST.find((ecu) => ecu.acronym === requested) ?? initial;
  const serviceParam = requestedService ?? undefined;
  const requestedServiceKey = isUdsService(serviceParam) ? serviceParam : initialService;
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>("ALL");
  const [query, setQuery] = useState("");
  const [pickedAcronym, setPickedAcronym] = useState(requestedEcu.acronym);
  const [service, setService] = useState(requestedServiceKey);
  const [queryStamp, setQueryStamp] = useState(`${requested ?? ""}|${requestedService ?? ""}`);
  const stamp = `${requested ?? ""}|${requestedService ?? ""}`;
  if (stamp !== queryStamp) {
    setQueryStamp(stamp);
    setPickedAcronym(requestedEcu.acronym);
    setService(requestedServiceKey);
  }
  const selected = ECU_LIST.find((ecu) => ecu.acronym === pickedAcronym) ?? requestedEcu;

  const rows = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return ECU_LIST.filter((ecu) => {
      const category = filter === "ALL" || ecu.filter === filter;
      const text = !needle || [ecu.acronym, ecu.name, ecu.req, ecu.res, ecu.notes, ecu.bus].some((field) => field.toLowerCase().includes(needle));
      return category && text;
    });
  }, [filter, query]);

  const frame = buildUdsFrame(selected, service);

  return (
    <section id="ecuTablePanel" className="doc-section registry">
      <h2>Module registry</h2>
      <p className="prose muted">
        The {ECU_LIST.length} modules in the public registry, with their diagnostic request and response IDs. Select one to build a SocketCAN frame for a UDS service.
      </p>
      <div className="registry-tools">
        <div className="seg" role="group" aria-label="Bus filter">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
        <input
          id="ecuSearchInput"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter by name, ID, or note"
          aria-label="Filter modules"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Module</th>
              <th>Request / response</th>
              <th>Bus</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody id="ecuTableBody">
            {rows.map((ecu) => (
              <tr
                key={ecu.acronym}
                aria-selected={ecu.acronym === selected.acronym}
                tabIndex={0}
                onClick={() => setPickedAcronym(ecu.acronym)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setPickedAcronym(ecu.acronym);
                  }
                }}
              >
                <td data-label="Module">
                  <div className="id">{ecu.acronym}</div>
                  <div>{ecu.name}</div>
                </td>
                <td data-label="Request / response" className="id">
                  <div>{ecu.req}</div>
                  <div className="muted">{ecu.res}</div>
                </td>
                <td data-label="Bus">{ecu.bus}</td>
                <td data-label="Notes">{ecu.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="builder">
        <h3>Frame builder</h3>
        <p className="muted small" id="simSelectedEcuTitle">
          {selected.acronym}, {selected.name} ({selected.req} → {selected.res}), {selected.bus}
        </p>
        <div>
          <label htmlFor="udsServiceSelect">UDS service</label>
          <select id="udsServiceSelect" value={service} onChange={(event) => setService(event.target.value)}>
            {UDS_SERVICES.map((item) => (
              <option key={item.key} value={item.key}>{item.label}</option>
            ))}
          </select>
        </div>
        <div className="builder-bar">
          <span className="muted small">SocketCAN frames</span>
          <button
            id="copyCanCmdBtn"
            type="button"
            className="text-btn"
            onClick={async () => {
              const line = frame.frame.split("\n")[0] ?? "";
              try {
                await navigator.clipboard.writeText(line);
                toast("Copied cansend command");
              } catch {
                toast("Clipboard unavailable");
              }
            }}
          >
            Copy cansend command
          </button>
        </div>
        <pre id="simCanFrameOutput">{frame.frame}</pre>
        <p id="simEngineeringNote" className="muted">{frame.note}</p>
        <EcuSheets acronym={selected.acronym} />
      </div>
    </section>
  );
}

function EcuSheets({ acronym }: { acronym: string }) {
  const sheets = sheetsForEcu(acronym);
  if (sheets.length === 0) return null;
  const primary = sheets[0];
  const where = variantLabel(primary);
  return (
    <p className="inline-links">
      <Link href={primary.href}>
        Wiring sheet: {primary.title}
        {where ? `, ${where}` : ""}
      </Link>
      {sheets.length > 1 ? <Link href={`/wiring?module=${encodeURIComponent(acronym)}`}>All {sheets.length} sheets</Link> : null}
      <a href={primary.upstreamUrl} target="_blank" rel="noopener noreferrer">
        View upstream
      </a>
    </p>
  );
}
