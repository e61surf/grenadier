export function TowingIntro() {
  return (
    <header className="doc-head">
      <h1>Towing</h1>
      <p className="lede">Adding trailer wiring and a brake controller to a Grenadier built without the factory tow package.</p>
      <div className="prose">
        <p>
          You probably have most of the wiring already. These trucks <strong>include the upstream BodyCAN/lighting harness behind the right-rear quarter panel</strong>, and NA models have the{" "}
          <strong>4-wire electric brake controller pigtail under the rear passenger seat</strong>. What&apos;s missing is the TRM (<span className="mono">0x06BB</span>), its bracket, the socket, and the
          rear bumper PDC/trailer loom.
        </p>
        <p>
          There are two routes. <strong>Path A</strong> adds an OEM TRM and codes it in. <strong>Path B</strong> skips the TRM and uses an isolated aftermarket harness.
        </p>
      </div>
    </header>
  );
}
