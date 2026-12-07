const ROWS = [
  {
    label: "Configuration",
    ineos: (
      <>
        <strong>Distributed AUTOSAR variant coding</strong> (<span className="mono">0xF101 CAFD</span> / localized DIDs)
      </>
    ),
    jlr: (
      <>
        Centralized master <strong>CCF (Car Configuration File)</strong> XML/binary record
      </>
    ),
    bmw: (
      <>
        Hybrid <strong>Vehicle Order (FA / Fahrzeugauftrag)</strong> + localized CAFD files
      </>
    ),
  },
  {
    label: "Where it's stored",
    ineos: (
      <>
        EEPROM/flash of each ECU (<span className="mono">BCM, HU, DME, FCM, TRM</span>)
      </>
    ),
    jlr: "Central gateway / BCM, mirrored in the instrument cluster (IPC)",
    bmw: "Master FA (SALAPA codes) in the BDC/ZGW gateway; CAFD inside each ECU",
  },
  {
    label: "How it's changed",
    ineos: (
      <>
        Targeted UDS <span className="mono">0x2E</span> writes to specific module DIDs / coding blocks
      </>
    ),
    jlr: "Download the master CCF, toggle equipment flags, reflash it",
    bmw: "Edit central FA and VO-code modules, or write FDL parameters directly in CAFD",
  },
  {
    label: "Aftermarket tools",
    ineos: (
      <>
        <a href="https://agileoffroad.com/products/agile-vehicle-diagnostic-for-ineos-grenadier-by-agile-offroad" target="_blank" rel="noopener noreferrer">Agile Offroad AVD</a>, Desert Rose (read/service), custom Python UDS
      </>
    ),
    jlr: (
      <>
        <a href="https://www.gap-diagnostic.com/products/iidtool/" target="_blank" rel="noopener noreferrer">GAP Diagnostic IIDTool</a>, JLR Pathfinder / TOPIx Cloud
      </>
    ),
    bmw: "E-Sys, BimmerCode, BimmerUtility, ISTA+",
  },
  {
    label: "Security enforcement",
    ineos: (
      <>
        ETGW (<span className="mono">0x0682</span>) + module-level UDS seed-key (<span className="mono">0x27</span>) via Bosch Grade-X / cloud tokens
      </>
    ),
    jlr: "JLR gateway seed-key access / DoIP authentication",
    bmw: "BMW BDC/ZGW gateway + server-signed NCD 2.0 / seed-key",
  },
  {
    label: "Dealer flashing",
    ineos: "Bosch Grade-X overwrites updated modules with the VIN default build from the INEOS cloud",
    jlr: "Global CCF restore against the factory build database (needs a GAP backup to restore)",
    bmw: "ISTA resets module CAFD coding to the factory FA profile",
  },
];

export function HeritageSection() {
  return (
    <section id="tab-heritage" className="tab-panel doc">
      <header className="doc-head">
        <h1>Heritage</h1>
        <p className="lede">BMW engines and a ZF gearbox, but INEOS software. Why BMW tools don&apos;t work.</p>
        <div className="prose">
          <p>
            The Grenadier uses BMW 3.0L inline-sixes: the <strong>B58C petrol</strong> with a Bosch MG1 ECU and ZF 8HP51, and the{" "}
            <strong>B57 twin-turbo diesel</strong> with a Bosch MD1 ECU and ZF 8HP76, plus a BMW-sourced gear selector. Even so, standard BMW
            diagnostic suites (<span className="mono">ISTA, E-Sys, INPA, BimmerCode</span>) can&apos;t open a session. Three things get in the way.
          </p>
          <p>
            Where the trucks are built is changing. In November 2026 INEOS{" "}
            <a href="https://www.ineos.com/news/american-made-ineos-will-produce-the-grenadier-4x4-in-the-usa-to-drive-the-brands-worldwide-growth" target="_blank" rel="noopener noreferrer">
              announced
            </a>{" "}
            US assembly of the Grenadier and Quartermaster from 2028, at a site still to be chosen. In the same release it confirmed exclusive talks to sell the Hambach, France
            plant to BYD, with both models staying in production there for the medium term. No change to the BMW engine supply has been announced. MY27 so far brings only special
            editions such as the Helmsman, with no reported ECU, powertrain, or network changes.
          </p>
        </div>
      </header>

      <section className="doc-section">
        <h2>1. No BMW gateway handshake</h2>
        <div className="prose">
          <p>
            Modern G-series BMW tools expect a <strong>Body Domain Controller (BDC)</strong> or <strong>Central Gateway Module (ZGW)</strong>{" "}
            boot sequence and Diagnostic over IP (DoIP) session announcements on specific TCP/UDP ports. The Grenadier&apos;s{" "}
            <strong>ETGW (0x0682)</strong> doesn&apos;t emulate those handshakes and drops unauthenticated BMW diagnostic frames.
          </p>
          <p>
            Workaround: on an Ancel BM700, skip Auto-VIN and select G20/G21 manually (
            <a href="https://www.theineosforum.com/threads/what-tester-are-you-using-on-your-grenadier.12415404/page-2" target="_blank" rel="noopener noreferrer">forum thread</a>).
          </p>
        </div>
      </section>

      <section className="doc-section">
        <h2>2. INEOS-specific engine firmware</h2>
        <div className="prose">
          <p>
            The <strong>Infineon TriCore AURIX</strong> silicon in the Bosch MG1 (petrol) and MD1 (diesel) matches the BMW donor hardware, but
            the application software is compiled for INEOS, with its own memory maps, sensor scaling tables, and off-road low-end torque
            calibration (
            <a href="https://www.rednolandineosgrenadier.com/blog/2025/september/5/building-the-grenadier-ndash-part-4-ndash-a-deep-dive-into-the-ineos-grenadier-rsquo-s-powertrain.htm" target="_blank" rel="noopener noreferrer">Red Noland powertrain deep dive</a>).
          </p>
        </div>
      </section>

      <section className="doc-section">
        <h2>3. Different seed-key tables</h2>
        <div className="prose">
          <p>
            The UDS <span className="mono">0x27</span> seed-key algorithms and security tables for the DME (<span className="mono">0x0692</span>)
            and ETGW (<span className="mono">0x0682</span>) don&apos;t match BMW&apos;s. When BMW software requests an extended session (
            <span className="mono">0x10 03</span>) or a proprietary DID write, the ECU returns{" "}
            <span className="mono">NRC 0x33 (Security Access Denied)</span> (
            <a href="https://www.theineosforum.com/threads/ecu-coding-cracking.12418501/" target="_blank" rel="noopener noreferrer">forum discussion</a>).
          </p>
        </div>
      </section>

      <section className="doc-section">
        <h2>Grenadier vs. Defender L663 vs. BMW G-series</h2>
        <p className="prose muted">How vehicle configuration works on each platform, for owners coming from a Land Rover Defender or a BMW G20/G21.</p>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th></th>
                <th>INEOS Grenadier</th>
                <th>Land Rover Defender (L663)</th>
                <th>BMW (G20/G21, G-series)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <td data-label="">
                    <strong>{row.label}</strong>
                  </td>
                  <td data-label="INEOS Grenadier">{row.ineos}</td>
                  <td data-label="Land Rover Defender (L663)">{row.jlr}</td>
                  <td data-label="BMW (G20/G21, G-series)">{row.bmw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
