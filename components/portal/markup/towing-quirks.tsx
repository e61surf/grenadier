import Link from "next/link";
import { TOW_PRO_PATH } from "@/lib/portal/tow-pro";

export function TowingQuirks() {
  return (
    <section className="doc-section">
      <h2>Known issues</h2>
      <div className="detail">
        <h3>Dead VIO/ORG wire under the seat (NA factory tow)</h3>
        <p>
          NA factory-tow trucks often show about 0.2 V on the under-seat <span className="mono">VIO/ORG</span> wire, and it does not switch with the brake pedal, because the TRM does not pass brake-sense from <span className="mono">BLU/ORG</span> (pin 9) to pin 2. Owners still reported this on MY25 and MY26 trucks. A couple of live-wire reports are unconfirmed across the fleet. With a
          Redarc or Tekonsha controller, splice an{" "}
          <a href="https://www.redarcelectronics.com/us/encapsulated-power-diode" target="_blank" rel="noopener noreferrer">
            EPDK-001
          </a>{" "}
          (or equivalent) diode in at the TRM plug.
        </p>
        <p>
          Identify the pin 9 brake-sense wire by its function, not its colour. One 2025 Quartermaster owner found it <span className="mono">WHT/ORG</span> rather than{" "}
          <span className="mono">BLU/ORG</span>. A Tekonsha Prodigy P2 wired on a 2025 truck without the blocking diode raised TCM, Trailer Stability Assist, and AEB warnings with no trailer
          connected, and the diode cleared them. Both are{" "}
          <a href="https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/" target="_blank" rel="noopener noreferrer">
            forum reports
          </a>{" "}
          (Dec 2026), not INEOS documents. The factory-tow walkthrough is the{" "}
          <Link href={TOW_PRO_PATH}>Redarc Tow-Pro Elite install</Link>.
        </p>
      </div>
      <div className="detail">
        <h3>NA trucks carry stop and turn on the same rear wire</h3>
        <p>
          On the{" "}
          <Link href="/wiring/48-ph-5-4-1-trm-trailer-module-lhd-sw">MY24 trailer-module sheet</Link>, the NAFTA option feeds trailer-module pins 20 (left, <span className="mono">YE/GY</span>) and 19
          (right, <span className="mono">BN/GN</span>) from the BCM&apos;s brake-light outputs. The separate turn outputs are marked for other markets. So a tap on either wire should see the brake pedal
          as well as the turn signal. Pin 9 is the center brake light only. This is read from a community copy of the sheet, not measured.
        </p>
        <p>
          The same sheet runs the module&apos;s trailer outputs to the rear bumper connector <span className="mono">X8</span>, and the 7-pin&apos;s constant 12 V (FI31, 25 A) and electric-brake wire to{" "}
          <span className="mono">X8_B</span>. The bumper loom takes them on to the socket.
        </p>
      </div>
      <div className="detail">
        <h3>Plug-in brake controllers need a working factory 7-pin</h3>
        <p>
          Redarc&apos;s{" "}
          <a href="https://www.redarcelectronics.com/us/tow-pro-link-electric-brake-controller" target="_blank" rel="noopener noreferrer">
            Tow-Pro Link
          </a>{" "}
          ($399, Dec 2026) sits between the factory USCAR 7-pin and the trailer plug. Redarc&apos;s{" "}
          <a href="https://www.redarcelectronics.com/us/tow-pro-link-compatibility" target="_blank" rel="noopener noreferrer">
            compatibility list
          </a>{" "}
          doesn&apos;t mention the Grenadier either way, so fit is unverified. It only applies to trucks with a factory 7-pin socket and a live brake output. NA factory harnesses use an Aptiv Deutsch-style connector hardwired to the 7-pin, with no USCAR socket, so the LINK currently needs a splice. See the{" "}
          <Link href={`${TOW_PRO_PATH}#link`}>Tow-Pro LINK note</Link>.
        </p>
      </div>
      <div className="detail">
        <h3>LED trailers and Euro 13-pin adapters trigger warnings</h3>
        <p>
          The OEM TRM watches current draw and expects 21 W incandescent filaments. Low-draw LED trailers, or cross-wired Euro 13-pin to 7-pin adapters, raise{" "}
          <a href="https://www.theineosforum.com/threads/trailer-light-malfunction-error-message.12414920/" target="_blank" rel="noopener noreferrer">
            “Trailer Light Malfunction” warnings
          </a>{" "}
          on the head unit (<span className="mono">0x0683</span>) and telltale controller (<span className="mono">0x0690</span>). Parallel 21 W 12 V load resistors (such as Narva 90034BL) and blocking
          diodes stop them.
        </p>
      </div>
      <div className="detail">
        <h3>14.1 V vs 14.2 V and the cranking dip</h3>
        <p>
          A forum measurement, not an OEM spec, put trailer aux power at <strong>14.1 VDC with the engine off (about 100% charge)</strong> and <strong>14.2 VDC with it running</strong>. The same thread
          says that 0.1 V gap is too narrow for voltage-sensing DC-DC chargers such as a Victron Orion, and suggests a ~300 ms pause in Accessory before cranking to avoid brownouts (
          <a href="https://www.theineosforum.com/threads/switched-trailer-module-aux-power.12422244/" target="_blank" rel="noopener noreferrer">
            forum analysis
          </a>
          ).
        </p>
      </div>
    </section>
  );
}
