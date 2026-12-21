import Link from "next/link";
import { TOOL_MATRIX } from "@/lib/portal/tools";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ToolsSection() {
  return (
    <section id="tab-ecosystem" className="tab-panel doc">
      <header className="doc-head">
        <h1>Tools</h1>
        <p className="lede">
          The diagnostic apps, dealer systems, and open-source stacks that work with the Grenadier, and what each can do.
        </p>
      </header>

      <section className="doc-section">
        <h2>Desert Rose</h2>
        <div className="prose">
          <p>
            Dieter Reuter&apos;s <a href="https://www.facebook.com/groups/754330368649291/posts/2232344700847843/" {...ext}>Grenadier OBD2</a>, known as{" "}
            <a href="https://desertrose.app/" {...ext}>Desert Rose</a>, is an iOS/iPadOS app built for remote travel. It runs fully offline,
            with no cellular connection or cloud tokens. It is in a public TestFlight beta, and{" "}
            <a href="https://overland-europe.com/ineos-grenadier-independent-diagnostics/" {...ext}>Overland Europe</a> reported more than{" "}
            <strong>400 owners</strong> using it and a new Apple CarPlay view (Aug 2026).
          </p>
        </div>
        <ul className="list">
          <li>
            <strong>ECU discovery.</strong> It showed that a <span className="mono">0x07DF</span> broadcast only wakes 4 primary ECUs, then probes{" "}
            <span className="mono">0x0618–0x06BB</span> one by one to find all 17+ nodes (MY23 Diesel through MY24–MY26 Petrol and Diesel).
          </li>
          <li>
            <strong>TPMS sensor IDs.</strong> It swept thousands of BCM (<span className="mono">0x0681</span>) DIDs with ISO-TP multi-frame decoding to
            find the unencrypted TPMS sensor hex registers, so aftermarket stems can be cloned without a dealer BCM write.
          </li>
          <li>
            <strong>Tested BLE adapters.</strong> Full multi-frame arbitration and pin voltage reading are confirmed on the vLinker MC+, vLinker BM+, OBDLink CX,
            and Vgate iCar Pro BLE 4.0.
          </li>
        </ul>
        <p className="inline-links">
          <a href="https://desertrose.app/vin/" {...ext}>Grenadier VIN inspector ↗</a>
          <a href="https://www.theineosforum.com/threads/looking-for-real-obd2-can-bus-experts.12421509/" {...ext}>CAN bus experts thread ↗</a>
        </p>
      </section>

      <section className="doc-section">
        <h2>Agile Vehicle Diagnostics</h2>
        <div className="prose">
          <p>
            AVD-GREN-BASIC, by Dustie at <a href="https://agileoffroad.com/products/agile-vehicle-diagnostic-for-ineos-grenadier-by-agile-offroad" {...ext}>Agile Offroad</a>,
            is a Windows app. The licence costs <strong>$449.99</strong> ($499.99 bundled with an OpenPort interface) and covers one VIN with two years of
            updates; extra VINs and renewals are $99.99 a year. It uses a USB J2534 / OpenPort dongle. A Dealer Edition launched in November 2026 at{" "}
            <a href="https://agileoffroad.com/products/dealer-edition-agile-vehicle-diagnostic-for-ineos-grenadier-by-agile-offroad" {...ext}>$3,500 a year</a>{" "}
            for unlimited VINs on up to three PCs. Health scans (15–20 s) and DTC clearing work
            offline; coding goes through a cloud backend that resolves the dynamic UDS <span className="mono">0x27</span> security keys.
          </p>
        </div>
        <ul className="list">
          <li>
            <strong>TPMS.</strong> Sends wake-up commands, writes new sensor IDs, and overrides the ~4.3 PSI factory warning tolerance for airing down off-road.
          </li>
          <li>
            <strong>Head unit (<span className="mono">0x0683</span>) coding.</strong> Reads, backs up, and writes coding blocks to turn off seatbelt chimes,
            change warning tones, and swap the boot splash screen, with OEM backup and restore.
          </li>
          <li>
            <strong>ADAS and service.</strong> Guided toggles for the MY24–MY26 mandatory speed warnings and mirror prompts, plus oil service interval resets
            (days and mileage).
          </li>
          <li>
            <strong>Recent releases.</strong> The{" "}
            <a href="https://agileoffroad.com/pages/avd-whats-new" {...ext}>changelog</a> runs to v4.7.0. It added fleet comparison in health scans, SCR/AdBlue fault reading,
            recognition of the E-Call and Driver Monitoring modules, Quartermaster and LHD/RHD detection, steering-angle and transmission-adaptation resets, a DPF service, and
            battery registration. On North American trucks the E-Call module can show &quot;no communication&quot;.
          </li>
        </ul>
        <p className="inline-links">
          <a href="https://www.theineosforum.com/threads/avd-vehicle-health-scans-post-yours.12422390/" {...ext}>Owner health scans ↗</a>
          <a href="https://www.theineosforum.com/threads/avd-tool-adas-off-releasing-very-soon-get-prepared.12422590/" {...ext}>ADAS coding thread ↗</a>
        </p>
      </section>

      <section className="doc-section">
        <h2>Dealer and workshop systems</h2>
        <div className="prose">
          <p>
            Dealers run <strong>Grade-X Runtime</strong> (version varies) over{" "}
            <a href="https://www.etas.com/en/products-services/diagnosis-information-solutions/grade-x/" {...ext}>ETAS cloud-hosted diagnostics</a>.
            Consultancies such as <a href="https://optimotive.co.uk/consultancy/" {...ext}>Optimotive</a> publish Grade-X / ODX capability, though that
            shows consultancy presence rather than a Grenadier product.
          </p>
          <p>
            Independent shops can reach about 8 petrol or 7 diesel modules with <strong>Bosch ESI[tronic] Evolution</strong> (AutoAuth). Coverage varies,
            and questions have been reported about diesel engine management coverage.
          </p>
        </div>
        <ul className="list">
          <li>
            The former Pelican Grenadier PID page now redirects to the{" "}
            <a href="https://github.com/orgs/OBDb/repositories?q=ineos" {...ext}>OBDb GitHub search for INEOS</a>.
            That catalog currently has no Grenadier-specific parameter repository, so extended OBD-II PIDs remain unverified.
          </li>
          <li>
            <a href="https://globeguard.ch" {...ext}>GlobeGuard BASIC – INEOS</a> and the{" "}
            <a href="https://expeditionhq.com.au/product/ucr9000-obd2-diagnostic-scanner-ineos-grenadier-quartermaster/" {...ext}>Expedition HQ UCR9000</a>{" "}
            are regional and workshop scan options. GlobeGuard now does service-interval resets; TPMS is announced but not yet available (Dec 2026).
          </li>
        </ul>
      </section>

      <section className="doc-section">
        <h2>Wiring schematics</h2>
        <div className="prose">
          <p>
            The community schematics by <a href="https://github.com/koshari-dev" {...ext}>koshari-dev (holto)</a> are not OEM. On 2026-12-02 the upstream repo
            added 164 sheets taken from a workshop PDF, including the bus topology this site&apos;s bus map follows. Those drawings are on{" "}
            <Link href="/wiring">Wiring</Link>, credited on every sheet, and the copy is pinned to commit{" "}
            <a href="https://github.com/koshari-dev/grenwiring-svg/tree/3c6b72d8287d9f8772cd380fc41d880b4c845258" {...ext}>3c6b72d</a> (2026-12-19).
            Git history at the pin names koshari-dev as the only author.
            The repo still has no license, so the copies stay the authors&apos; property and are outside this site&apos;s MIT and CC BY 4.0 grants. The set covers the Redarc BCDC
            power schematic, the auxiliary fuse box, AU and NA towing looms, HVAC, diff locks, and winch prep.
          </p>
        </div>
        <p className="inline-links">
          <Link href="/wiring">Wiring sheets</Link>
          <a href="https://grenadierwiring.netlify.app" {...ext}>Upstream viewer ↗</a>
          <a href="https://www.theineosforum.com/threads/grenadier-wiring-schematic-svg-github-repo.12422109/" {...ext}>Forum discussion ↗</a>
        </p>
      </section>

      <section className="doc-section">
        <h2>Build your own interface</h2>
        <div className="prose">
          <p>
            A dual-channel design pairs an <strong>STM32H743ZI</strong> or <strong>NXP S32K3</strong> MCU with <strong>TI TCAN1042V-Q1 / TCAN1044-Q1</strong>{" "}
            transceivers (±58 V fault protection) and <strong>Analog Devices ADuM1201</strong> isolation. Channel 1 connects to the OBD-II port (pins 6 and 14);
            channel 2 taps an internal domain bus (for example BodyCAN or CHCAN) directly, behind the ETGW.
          </p>
        </div>
      </section>

      <section className="doc-section">
        <h2>Comparison</h2>
        <div className="overflow-x-auto">
          <table className="tools-matrix data-table">
            <thead>
              <tr>
                <th>Tool</th>
                <th>Role</th>
                <th>Protocol layer</th>
                <th>License</th>
                <th>On the Grenadier</th>
              </tr>
            </thead>
            <tbody>
              {TOOL_MATRIX.map((row) => (
                <tr key={row.tool}>
                  <td>
                    <strong>{row.href ? <a href={row.href} {...ext}>{row.tool}</a> : row.tool}</strong>
                  </td>
                  <td>{row.role}</td>
                  <td>{row.layer}</td>
                  <td>{row.license}</td>
                  <td>{row.fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
