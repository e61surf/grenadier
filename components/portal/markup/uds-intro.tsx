export function UdsIntro() {
  return (
    <>
      <header className="doc-head">
        <h1>UDS diagnostics</h1>
        <p className="lede">Reading codes and data is open. Coding and flashing are locked behind security access.</p>
        <div className="prose">
          <p>
            The Grenadier implements <strong>ISO 14229-1 Unified Diagnostic Services (UDS)</strong> over{" "}
            <strong>ISO 15765-2 (ISO-TP)</strong> multi-frame transport. Some services answer anyone; others need{" "}
            <span className="mono">0x27 SecurityAccess</span>, and flashing also needs signatures checked by the{" "}
            <strong>Hardware Security Module (HSM)</strong>.
          </p>
        </div>
      </header>

      <section id="udsServices" className="doc-section">
        <h2>Services</h2>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Access</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Service">
                  <strong className="mono">0x19</strong> ReadDTCInformation
                </td>
                <td data-label="Access"><span className="status-pill ok">Open</span></td>
                <td data-label="What it does">
                  Works on all 16–18 internal nodes without authentication. Sub-function <span className="mono">0x19 02 09</span> returns
                  active, pending, and confirmed trouble codes.
                </td>
              </tr>
              <tr>
                <td data-label="Service">
                  <strong className="mono">0x14</strong> ClearDiagnosticInformation
                </td>
                <td data-label="Access"><span className="status-pill warn">One ECU at a time</span></td>
                <td data-label="What it does">
                  Slave ECUs behind the ETGW ignore global broadcasts (<span className="mono">0x07DF → 0x14 FF FF FF</span>). Address each
                  physical ECU in turn and wait for the positive response <span className="mono">0x54</span>.
                </td>
              </tr>
              <tr>
                <td data-label="Service">
                  <strong className="mono">0x22</strong> ReadDataByIdentifier
                </td>
                <td data-label="Access"><span className="status-pill ok">Open</span></td>
                <td data-label="What it does">
                  Reads the standard identification DIDs (
                  <span className="mono">0xF187, 0xF188, 0xF189, 0xF18C, 0xF190, 0xF191, 0xF101</span>) and the unencrypted BCM registers
                  that hold the TPMS sensor hex IDs, via ISO-TP multi-frame decode.
                </td>
              </tr>
              <tr>
                <td data-label="Service">
                  <strong className="mono">0x27 → 0x2E / 0x2F</strong> SecurityAccess, then write
                </td>
                <td data-label="Access"><span className="status-pill warn">Seed-key locked</span></td>
                <td data-label="What it does">
                  Memory writes (<span className="mono">0x2E</span>) and actuator overrides (<span className="mono">0x2F</span>) return{" "}
                  <span className="nrc-err">NRC 0x33</span> until the session switch (<span className="mono">0x10 03</span>), the odd seed
                  request (<span className="mono">0x27 01</span>), and the even calculated key (<span className="mono">0x27 02</span>) all
                  succeed.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
