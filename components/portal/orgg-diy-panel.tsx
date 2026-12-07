import type { ReactNode } from "react";
import {
  CONVERTER_ALTS,
  DIY_REFERENCE,
  FOUR_WIRE_BANNER,
  INSTALL_STEPS,
  INSTALL_TIME,
  INSTALL_TOOLS,
  LEGALITY_NOTE,
  NONAME_RULES,
  ORGG_PRODUCT,
  SAFETY_NOTES,
  SOCKET_HOOKUP,
  SOCKET_NOTE,
  VEHICLE_HOOKUP,
  WARRANTY_NOTE,
} from "@/lib/portal/orgg-diy";

function Flag({ children }: { children: string }) {
  return <span className="block muted small">{children}</span>;
}

function Ext({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} ↗
    </a>
  );
}

function Table({ columns, rows }: { columns: string[]; rows: { key: string; cells: ReactNode[] }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              {row.cells.map((cell, index) => (
                <td key={columns[index]} data-label={columns[index]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** ORGG-TW1 4-wire kit and its DIY copy. Always rendered; tow-lab scrolls here on #orgg-diy. */
export function OrggDiySection() {
  return (
    <section id="orgg-diy" className="doc-section">
      <h2>4-wire DIY build (ORGG-TW1 equivalent)</h2>
      <div className="note warn">
        <p>
          <strong>4 circuits only: left turn/stop, right turn/stop, tail/park, and ground.</strong> Hopkins AX, EB, and BU stay blank.{" "}
          {FOUR_WIRE_BANNER.feed}
        </p>
      </div>
      <ul className="list">
        {FOUR_WIRE_BANNER.blanks.map((pin) => (
          <li key={pin.id}>
            <strong>
              <span className="mono">{pin.id}</span> ({pin.label.toLowerCase()}):
            </strong>{" "}
            {pin.text}
          </li>
        ))}
        <li>
          <strong>No vehicle integration:</strong> {FOUR_WIRE_BANNER.integration.replace(/^No vehicle trailer integration\. /, "")}
        </li>
      </ul>

      <h3>What ORGG sells</h3>
      <p className="prose">
        {ORGG_PRODUCT.summary} Fits the {ORGG_PRODUCT.vehicle}. {ORGG_PRODUCT.qm}
      </p>
      <Table
        columns={["Item", "Finding", "Source"]}
        rows={ORGG_PRODUCT.facts.map((row) => ({
          key: row.item,
          cells: [
            <strong key="i">{row.item}</strong>,
            <span key="f">
              {row.finding}
              {row.status === "unverified" ? <Flag>{row.flag ?? "Unverified"}</Flag> : null}
            </span>,
            <Ext key="s" href={row.source.href}>
              {row.source.label}
            </Ext>,
          ],
        }))}
      />
      <h3>In the box, from ORGG’s photos</h3>
      <Table
        columns={["Item", "What the photos show"]}
        rows={ORGG_PRODUCT.box.map((row) => ({
          key: row.item,
          cells: [
            <strong key="i">{row.item}</strong>,
            <span key="f">
              {row.finding}
              <Flag>{row.flag}</Flag>
            </span>,
          ],
        }))}
      />

      <h3>The DIY copy</h3>
      <div className="prose">
        <p>
          Based on <Ext href={DIY_REFERENCE.href}>{DIY_REFERENCE.title}</Ext> ({DIY_REFERENCE.by}). Parts: {DIY_REFERENCE.parts} Adapter file:{" "}
          <Ext href={DIY_REFERENCE.thangs.href}>{DIY_REFERENCE.thangs.label}</Ext> ({DIY_REFERENCE.thangsNote.toLowerCase().replace(/\.$/, "")}).
        </p>
        <p>{DIY_REFERENCE.why}</p>
      </div>
      <ul className="list">
        {DIY_REFERENCE.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="prose muted">
        Parts and prices for three DIY builds are in <a href="#bom">Parts and cost</a>.
      </p>

      <h3>Converter alternatives</h3>
      <p className="prose">
        Use a powered 3-to-2 converter only. Tekonsha 119130 (unpowered, 2.1 A) and CARROFIX non-powered units load the vehicle circuits, and Grenadier owners report fault codes.
      </p>
      <Table
        columns={["Converter", "Powered", "Turn/brake", "Price", "Caveats"]}
        rows={CONVERTER_ALTS.map((row) => ({
          key: row.name,
          cells: [
            <strong key="n">{row.href ? <Ext href={row.href}>{row.name}</Ext> : row.name}</strong>,
            row.avoid ? <span key="p" className="orgg-blank">No, avoid</span> : row.powered,
            row.rating,
            <span key="c">
              {row.price}
              {row.flag ? <Flag>{row.flag}</Flag> : null}
            </span>,
            row.caveats,
          ],
        }))}
      />
      <p className="prose muted">For any no-name unit:</p>
      <ul className="list">
        {NONAME_RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>

      <h3>Vehicle side: Grenadier wire to converter input</h3>
      <div className="prose">
        <p>{VEHICLE_HOOKUP.where}</p>
        <p>{VEHICLE_HOOKUP.source}</p>
      </div>
      <div className="note warn">
        <p>{VEHICLE_HOOKUP.flag}</p>
      </div>
      <Table
        columns={["Curt input", "Function", "Grenadier wire", "Notes"]}
        rows={VEHICLE_HOOKUP.rows.map((row) => ({
          key: row.curt,
          cells: [
            <span key="c" className="mono">
              {row.curt}
            </span>,
            row.fn,
            <span key="w">
              {row.wire}
              {row.flag ? <Flag>{row.flag}</Flag> : null}
            </span>,
            row.notes,
          ],
        }))}
      />

      <h3>Converter output to Hopkins 48470</h3>
      <Table
        columns={["Converter output", "48470 terminal", "Status"]}
        rows={SOCKET_HOOKUP.map((row) => ({
          key: row.terminal,
          cells: [
            row.output,
            <span key="t" className="mono">
              {row.terminal}
            </span>,
            <span key="s" className={row.status === "blank" ? "orgg-blank" : "orgg-tied"}>
              {row.status === "blank" ? "Blank" : "Connected"}
            </span>,
          ],
        }))}
      />
      <p className="prose">{SOCKET_NOTE}</p>

      <h3>Install</h3>
      <p className="prose">
        {INSTALL_TIME} Tools: {INSTALL_TOOLS.join(", ")}.
      </p>
      <ol className="steps">
        {INSTALL_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <h3>Safety</h3>
      <ul className="list">
        {SAFETY_NOTES.map((note) => (
          <li key={note.title}>
            <strong>{note.title}.</strong> {note.text}
          </li>
        ))}
      </ul>

      <h3>Warranty and legality</h3>
      <div className="prose">
        <p>{WARRANTY_NOTE}</p>
        <p>{LEGALITY_NOTE}</p>
      </div>
    </section>
  );
}
