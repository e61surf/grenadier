export function ArchitectureIntro() {
  return (
    <header className="doc-head">
      <h1>Architecture</h1>
      <p className="lede">How the diagnostic port, the gateway, and the internal CAN buses fit together.</p>
      <div className="prose">
        <p>
          The OBD-II port never talks to the vehicle&apos;s modules directly. Every request passes through the{" "}
          <strong>Entry &amp; Terminal Gateway (ETGW)</strong>, which isolates the port from the internal domain buses.
        </p>
        <p>
          Public partner materials credit{" "}
          <a href="https://www.haberl-electronic.de/de/unternehmen/aktuelles/news/systemkomponenten-fuer-den-ineos-grenadier.html" target="_blank" rel="noopener noreferrer">Haberl Electronic</a>{" "}
          with the entry/immobilizer and engine↔network gateway hardware (
          <a href="https://www.defender2.net/gallery/albums/userpics/24776/Grenadier-Supplier-Bulletin-Partner-Edition-2021.pdf" target="_blank" rel="noopener noreferrer">Supplier Bulletin 2021</a>
          ). Dealer diagnostics and coding run on the Bosch Grade-X / ETAS cloud path, and{" "}
          <a href="https://ineosgrenadier.com/en/us/news/ineos-automotive-announces-engineering-partner-for-the-grenadier-development" target="_blank" rel="noopener noreferrer">Magna Steyr</a>{" "}
          led series engineering. Until a primary bill of materials says otherwise, don&apos;t assume Bosch built the gateway itself.
        </p>
      </div>
      <dl className="facts" id="atAGlance">
        <div>
          <dt>OBD-II CAN rate</dt>
          <dd>500 kbps<span>Pins 6 and 14, ISO 15765-4</span></dd>
        </div>
        <div>
          <dt>Mapped modules</dt>
          <dd>16–18<span>Community IDs 0x0618–0x06BB</span></dd>
        </div>
        <div>
          <dt>Coding</dt>
          <dd>AUTOSAR DIDs<span>Local 0x2E writes, 0xF101 CAFD</span></dd>
        </div>
      </dl>
    </header>
  );
}
