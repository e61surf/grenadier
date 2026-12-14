import Link from "next/link";
import { sheetByFilename } from "@/lib/portal/wiring";

const DIAGRAMS = [
  ["12V power distribution and fuse boxes", "12VoltPowerDistribution.svg"],
  ["Bus topography", "BusTopography.svg"],
  ["ETGW gateway", "ETGW.svg"],
  ["BCM body control module", "BCM.svg"],
  ["Trailer module (TRM)", "TRM.svg"],
  ["AFB auxiliary fuse box", "AFB.svg"],
  ["UEC underhood electrical center", "UEC.svg"],
  ["Battery combiner, CTEK, compressor", "BatteryCombinerCTEK_Compressor.svg"],
] as const;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ArchitectureWiring() {
  return (
    <section id="wiringDiagramsPanel" className="doc-section">
      <h2>Wiring diagrams</h2>
      <div className="prose">
        <p>
          Community schematics by <a href="https://github.com/koshari-dev" {...ext}>koshari-dev (holto)</a>, pinned into this site from{" "}
          <a href="https://github.com/koshari-dev/grenwiring-svg" {...ext}>koshari-dev/grenwiring-svg</a>.
          They are not OEM drawings, and this site does not license them. The full workshop set, including LHD/RHD and wagon/pick-up variants, is on the{" "}
          <Link href="/wiring">wiring pages</Link>.
        </p>
      </div>
      <ul className="link-list">
        {DIAGRAMS.map(([label, file]) => {
          const sheet = sheetByFilename(file);
          if (!sheet) return null;
          return (
            <li key={file} className="wiring-source-row">
              <Link href={sheet.href}>
                {label}
                <span>{file}</span>
              </Link>
              <a href={sheet.upstreamUrl} {...ext}>
                View upstream
              </a>
            </li>
          );
        })}
      </ul>
      <p className="inline-links">
        <Link href="/wiring">All workshop sheets</Link>
        <a href="https://github.com/koshari-dev/grenwiring-svg" {...ext}>View upstream</a>
        <a href="https://grenadierwiring.netlify.app" {...ext}>Upstream viewer</a>
        <a href="https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses" {...ext}>2025 fuse map</a>
        <a href="https://fuseboxinfo.com/index.php/cars/113-ineos/5460-ineos-grenadier-2023-fuses" {...ext}>2023 fuse map</a>
      </p>
    </section>
  );
}
