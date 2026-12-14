import Link from "next/link";
import { WiringCredit } from "@/components/portal/wiring-credit";
import { WiringFilters, type WiringFilterState } from "@/components/portal/wiring-filters";
import { WIRING_CATALOG, groupSheets, sheetMatchesBus, sheetSearchText } from "@/lib/portal/wiring";

export function WiringBrowse(props: WiringFilterState) {
  const modules = props.module
    .split(/[^A-Za-z0-9]+/)
    .map((part) => part.toUpperCase())
    .filter(Boolean);
  const needle = props.query.trim().toLowerCase();
  const sheets = WIRING_CATALOG.sheets.filter((sheet) => {
    if (props.kind && sheet.kind !== props.kind) return false;
    if (props.drive && sheet.drive && sheet.drive !== props.drive) return false;
    if (props.body && sheet.body && sheet.body !== props.body) return false;
    if (modules.length && !sheet.modules.some((id) => modules.includes(id))) return false;
    if (props.bus && !sheetMatchesBus(sheet, props.bus)) return false;
    if (needle && !sheetSearchText(sheet).includes(needle)) return false;
    return true;
  });
  const sections = WIRING_CATALOG.sections
    .map((section) => ({
      section,
      groups: groupSheets(sheets.filter((sheet) => sheet.sectionId === section.id)),
    }))
    .filter((entry) => entry.groups.length > 0);

  return (
    <section className="tab-panel doc">
      <header className="doc-head">
        <h1>Wiring</h1>
        <p className="lede">
          {WIRING_CATALOG.fileCount} community schematics and workshop sheets, read here instead of on another site. Workshop chapters follow the table of contents in the upstream set.
        </p>
      </header>

      <WiringCredit />

      <section className="doc-section">
        <WiringFilters {...props} />
        <p className="muted small">
          LHD and RHD are left- and right-hand drive. Wagon (SW) is the Grenadier. Pick-up (PU) is the Quartermaster. Sheets that share a system stay in one row, with a link for each variant.
          {modules.length || props.bus ? (
            <>
              {" "}
              Filtered
              {modules.length ? ` to ${modules.join(", ")}` : ""}
              {props.bus ? ` on ${props.bus}` : ""}. <Link href="/wiring">Clear</Link>
            </>
          ) : null}
        </p>
        <nav className="wiring-toc" aria-label="Sheet sections">
          {sections.map(({ section, groups }) => (
            <a key={section.id} href={`#section-${section.id}`}>
              {section.title}
              <span>{groups.length}</span>
            </a>
          ))}
        </nav>
      </section>

      {sections.length === 0 ? (
        <p className="prose">No sheets match.</p>
      ) : (
        sections.map(({ section, groups }) => (
          <section key={section.id} id={`section-${section.id}`} className="doc-section">
            <h2>
              {section.title}
              {section.id !== "schematics" && section.id !== "0" && section.id !== "1" && section.id !== "20" ? (
                <span className="muted"> PH-{section.id}</span>
              ) : null}
            </h2>
            <div className="wiring-groups">
              {groups.map((group) => {
                const single = group.variants.length === 1 && group.variants[0].sheets.length === 1;
                const sheet = group.variants[0].sheets[0];
                return (
                  <div key={group.key} className="wiring-group">
                    <div className="wiring-group-title">
                      {single ? <Link href={sheet.href}>{group.title}</Link> : <span>{group.title}</span>}
                      {group.ph ? <span className="mono">PH-{group.ph}</span> : null}
                    </div>
                    {single ? null : (
                      <div className="wiring-variants">
                        {group.variants.map((variant) => (
                          <Link key={variant.key} href={variant.sheets[0].href} className="wiring-chip">
                            {variant.label}
                            {variant.sheets.length > 1 ? ` · ${variant.sheets.length} pages` : ""}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))
      )}
    </section>
  );
}
