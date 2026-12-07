const REPO = "https://raw.githubusercontent.com/koshari-dev/grenwiring-svg/refs/heads/main/";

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

export function ArchitectureWiring() {
  return (
    <section id="wiringDiagramsPanel" className="doc-section">
      <h2>Wiring diagrams</h2>
      <div className="prose">
        <p>
          Community schematics by holto and others, published in{" "}
          <a href="https://github.com/koshari-dev/grenwiring-svg" target="_blank" rel="noopener noreferrer">koshari-dev/grenwiring-svg</a>.
          They aren&apos;t OEM drawings and the repo has no license, so this site links to them rather than copying them.
        </p>
      </div>
      <ul className="link-list">
        {DIAGRAMS.map(([label, file]) => (
          <li key={file}>
            <a href={REPO + file} target="_blank" rel="noopener noreferrer">
              {label}
              <span>{file}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="inline-links">
        <a href="https://grenadierwiring.netlify.app" target="_blank" rel="noopener noreferrer">Browse all in the wiring viewer ↗</a>
        <a href="https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses" target="_blank" rel="noopener noreferrer">2025 fuse map ↗</a>
        <a href="https://fuseboxinfo.com/index.php/cars/113-ineos/5460-ineos-grenadier-2023-fuses" target="_blank" rel="noopener noreferrer">2023 fuse map ↗</a>
      </p>
    </section>
  );
}
