export function TowingQuirks() {
  return (
    <section className="doc-section">
      <h2>Known issues</h2>
      <div className="detail">
        <h3>Dead VIO/ORG wire under the seat (early MY24 NA)</h3>
        <p>
          Early MY24 NA trucks often show 0 V on the under-seat <span className="mono">VIO/ORG</span> wire, because the TRM routes brake-sense from <span className="mono">BLU/ORG</span> (pin 9). With a
          Redarc or Tekonsha controller, splice an{" "}
          <a href="https://www.redarcelectronics.com/us/encapsulated-power-diode" target="_blank" rel="noopener noreferrer">
            EPDK-001
          </a>{" "}
          (or equivalent) diode in at the TRM plug.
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
