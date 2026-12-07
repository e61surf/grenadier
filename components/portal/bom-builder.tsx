"use client";

import { useEffect, useState } from "react";
import { BOM_ITEMS } from "@/lib/portal/bom";
import { DIY_LINES, DIY_PRESETS, ORGG_PRODUCT, type OutLink } from "@/lib/portal/orgg-diy";

type Row = {
  key: string;
  part: string;
  href?: string;
  price: string;
  detail: string;
  links: readonly OutLink[];
  min: number | null;
  max: number | null;
  optional?: boolean;
  flag?: string;
};

type BuildId = "redarc" | "orgg" | (typeof DIY_PRESETS)[number]["id"];

const ORGG_PRICE = 425;

function usd(min: number, max: number) {
  return min === max ? `$${min}` : `$${min}–$${max}`;
}

function bomRows(codes: string[], optional: string[] = []): Row[] {
  return BOM_ITEMS.filter((item) => codes.includes(item.code) || optional.includes(item.code)).map((item) => ({
    key: item.code,
    part: item.name,
    href: item.url,
    price: usd(item.minCost, item.maxCost),
    detail: item.note,
    links: [],
    min: item.minCost,
    max: item.maxCost,
    optional: optional.includes(item.code),
  }));
}

function diyRows(preset: (typeof DIY_PRESETS)[number]["id"]): Row[] {
  return DIY_LINES.filter((line) => line.presets.includes(preset) || line.presets.length === 0).map((line) => ({
    key: line.id,
    part: line.part,
    price: line.price,
    detail: `${line.pick} ${line.note}`,
    links: line.links,
    min: line.minCost,
    max: line.maxCost,
    optional: line.presets.length === 0,
    flag: line.flag,
  }));
}

const BUILDS: { id: BuildId; label: string; rows: Row[] }[] = [
  { id: "redarc", label: "Path B + Redarc brakes", rows: bomRows(["1A", "2", "3", "4", "5A", "6", "7"], ["5B"]) },
  { id: "orgg", label: "ORGG-TW1 kit", rows: bomRows(["1B"]) },
  ...DIY_PRESETS.map((preset) => ({ id: preset.id, label: preset.label, rows: diyRows(preset.id) })),
];

// Totals count required rows only; optional rows are shown but excluded.
function total(rows: Row[]) {
  return rows.reduce(
    (sum, row) => (row.optional || row.min == null || row.max == null ? sum : { min: sum.min + row.min, max: sum.max + row.max }),
    { min: 0, max: 0 },
  );
}

export function BomBuilder() {
  const [buildId, setBuildId] = useState<BuildId>("redarc");
  const build = BUILDS.find((item) => item.id === buildId) ?? BUILDS[0];
  const sum = total(build.rows);
  const diy = DIY_PRESETS.some((preset) => preset.id === build.id);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#orgg-diy-cost") setBuildId("curt");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <section id="bom" className="doc-section">
      <h2>Parts and cost</h2>
      <p className="prose muted">
        Pick a build to see its parts. Prices were checked {ORGG_PRODUCT.researched}; Amazon prices are unverified.
      </p>
      <div id="orgg-diy-cost" className="space-y-6">
        <div className="seg" role="group" aria-label="Build">
          {BUILDS.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === build.id} onClick={() => setBuildId(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <dl className="facts">
          <div>
            <dt>Parts total</dt>
            <dd>
              {usd(sum.min, sum.max)}
              <span>{build.id === "orgg" ? "Plus shipping. US only." : "Optional rows not included"}</span>
            </dd>
          </div>
          {diy ? (
            <div>
              <dt>Versus the ${ORGG_PRICE} ORGG-TW1 kit</dt>
              <dd>
                Saves {usd(ORGG_PRICE - sum.max, ORGG_PRICE - sum.min)}
                <span>You source the parts and make the plate</span>
              </dd>
            </div>
          ) : null}
        </dl>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Part</th>
                <th>Price</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {build.rows.map((row) => (
                <tr key={row.key}>
                  <td data-label="Part">
                    <strong>
                      {row.href ? (
                        <a href={row.href} target="_blank" rel="noopener noreferrer">
                          {row.part}
                        </a>
                      ) : (
                        row.part
                      )}
                    </strong>
                    {row.optional ? <div className="muted small">Optional, not in total</div> : null}
                  </td>
                  <td data-label="Price" className="whitespace-nowrap">
                    {row.price}
                  </td>
                  <td data-label="Notes">
                    {row.detail}
                    {row.links.length ? (
                      <span className="block mt-1 small">
                        {row.links.map((link, index) => (
                          <span key={link.href}>
                            {index > 0 ? " · " : null}
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                              {link.label}
                            </a>
                          </span>
                        ))}
                      </span>
                    ) : null}
                    {row.flag ? <span className="block muted small">{row.flag}</span> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
