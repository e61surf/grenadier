import Link from "next/link";
import { TowProFigureGrid } from "@/components/portal/markup/tow-pro-figures";
import {
  TOW_PRO_AU,
  TOW_PRO_CAVEATS,
  TOW_PRO_CHMSL,
  TOW_PRO_DIODE,
  TOW_PRO_LINK,
  TOW_PRO_PARTS,
  TOW_PRO_RELATED,
  TOW_PRO_SOURCES,
  TOW_PRO_STAGES,
  TOW_PRO_SUMMARY,
  TOW_PRO_WIRES,
} from "@/lib/portal/tow-pro";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const sources = TOW_PRO_SOURCES;

export function TowProCredit() {
  return (
    <aside className="credit" aria-label="Attribution">
      <p>
        The install notes on this page are our summary of posts on {sources.site}, starting with{" "}
        <a href={sources.master.url} {...ext}>
          “{sources.master.title}”
        </a>{" "}
        by {sources.master.starter}, {sources.master.started}. Related threads cover the{" "}
        <a href={sources.trigger.url} {...ext}>
          trigger wire
        </a>
        , the{" "}
        <a href={sources.diode.url} {...ext}>
          diode
        </a>
        , and the{" "}
        <a href={sources.linkNa.url} {...ext}>
          Tow-Pro LINK
        </a>
        .
      </p>
      <p>
        Forum posts and any photos in those threads stay with their authors. They are outside this site&apos;s MIT and CC BY 4.0
        grants. This page does not host those photos.
      </p>
      <p>
        Figures 1–5 are original diagrams by this site, licensed CC BY 4.0. Figures 6 and 7 are community wiring drawings, shown
        with credit and linked to the wiring viewer. They are not covered by the MIT or CC BY 4.0 grants.
      </p>
      <p className="inline-links">
        <a href={sources.master.url} {...ext}>
          Master thread
        </a>
        <a href={sources.trigger.url} {...ext}>
          Trigger wire
        </a>
        <a href={sources.diode.url} {...ext}>
          Diode or not
        </a>
        <a href={sources.link.url} {...ext}>
          Tow-Pro LINK
        </a>
        <a href={sources.linkNa.url} {...ext}>
          NA LINK installs
        </a>
      </p>
    </aside>
  );
}

export function TowProGuide() {
  return (
    <>
      <header className="doc-head">
        <p className="crumb">
          <Link href="/towing">Towing</Link>
        </p>
        <h1>Redarc Tow-Pro Elite install</h1>
        <p className="lede">Wiring a Tow-Pro Elite on a North American Grenadier with the factory tow package.</p>
        <div className="prose">
          <p>{TOW_PRO_SUMMARY}</p>
        </div>
      </header>

      <TowProCredit />

      <section id="before" className="doc-section">
        <h2>Before you start</h2>
        <div className="note warn">
          <p>
            <strong>Read these first.</strong>
          </p>
          <ul className="list">
            {TOW_PRO_CAVEATS.map((caveat) => (
              <li key={caveat}>{caveat}</li>
            ))}
          </ul>
        </div>
        <h3>Parts</h3>
        <ul className="list">
          {TOW_PRO_PARTS.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
        <p className="prose muted">
          The same parts, with prices, are on the <Link href="/towing#bom">towing parts list</Link>.
        </p>
        <TowProFigureGrid numbers={[1]} />
      </section>

      <section id="wires" className="doc-section">
        <h2>Wire mapping</h2>
        <div className="prose">
          <p>Redarc Tow-Pro Elite to the NA factory pigtail, as posted in the master thread.</p>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Redarc</th>
              <th>Role</th>
              <th>Grenadier</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {TOW_PRO_WIRES.map((row) => (
              <tr key={row.redarc}>
                <td data-label="Redarc">
                  <strong>{row.redarc}</strong>
                </td>
                <td data-label="Role">{row.role}</td>
                <td data-label="Grenadier">
                  <span className="mono">{row.vehicle}</span>
                </td>
                <td data-label="Note">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <TowProFigureGrid numbers={[2]} />
      </section>

      {TOW_PRO_STAGES.map((stage) => (
        <section key={stage.id} id={stage.id} className="doc-section">
          <h2>{stage.title}</h2>
          <ol className="steps alpha prose">
            {stage.steps.map((step) => (
              <li key={step}>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          {stage.id === "pigtail" ? (
            <p className="prose muted">
              Fuse location:{" "}
              <a href={sources.pages.fuse} {...ext}>
                master thread, page 3
              </a>
              . Four-wire versus three-wire check:{" "}
              <a href={sources.pages.bundleAndPin} {...ext}>
                page 15
              </a>
              .
            </p>
          ) : null}
          {stage.id === "trigger" ? (
            <>
              <div className="note warn">
                <p>
                  <strong>{TOW_PRO_DIODE.title}.</strong> {TOW_PRO_DIODE.text}
                </p>
              </div>
              <p className="prose muted">
                Dead trigger measurements:{" "}
                <a href={sources.pages.triggerDead} {...ext}>
                  page 6
                </a>
                . Pin 9 tap:{" "}
                <a href={sources.pages.trmTap} {...ext}>
                  page 7
                </a>
                . Diode restore at pins 9 and 2:{" "}
                <a href={sources.pages.diodeRestore} {...ext}>
                  page 13
                </a>
                . NTE506 and the warning messages:{" "}
                <a href={sources.pages.nte506} {...ext}>
                  page 14
                </a>
                .
              </p>
            </>
          ) : null}
          {stage.id === "test" ? (
            <p className="prose muted">
              Missing trailer-brake pin report:{" "}
              <a href={sources.pages.bundleAndPin} {...ext}>
                page 15
              </a>
              . Later MY26 trigger report:{" "}
              <a href={sources.pages.my26} {...ext}>
                page 16
              </a>
              .
            </p>
          ) : null}
          <TowProFigureGrid numbers={stage.figures} />
        </section>
      ))}

      <section id="chmsl" className="doc-section">
        <h2>Center high-mount stop lamp</h2>
        <div className="prose">
          <p>{TOW_PRO_CHMSL}</p>
        </div>
      </section>

      <section id="au-row" className="doc-section">
        <h2>AU and rest of world</h2>
        <div className="prose">
          <p>{TOW_PRO_AU}</p>
          <p>
            See the <Link href="/wiring/au-towing">AU towing sheet</Link>.
          </p>
        </div>
      </section>

      <section id="link" className="doc-section">
        <h2>Tow-Pro LINK</h2>
        <div className="prose">
          <p>{TOW_PRO_LINK}</p>
          <p className="muted">
            Sources:{" "}
            <a href={sources.linkNa.url} {...ext}>
              NA LINK installs
            </a>
            {" · "}
            <a href={sources.link.url} {...ext}>
              Tow-Pro LINK thread
            </a>
            .
          </p>
        </div>
      </section>

      <section id="related" className="doc-section">
        <h2>Related pages</h2>
        <ul className="link-list">
          {TOW_PRO_RELATED.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                {item.label}
                <span className="font-sans! max-w-[50%]">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
