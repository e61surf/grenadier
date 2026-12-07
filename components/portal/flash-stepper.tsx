import { FLASH_STEPS } from "@/lib/portal/flash-steps";

export function FlashStepper() {
  return (
    <section id="flashSequence" className="doc-section">
      <h2>Flashing sequence</h2>
      <p className="prose muted">
        The eight UDS steps an AUTOSAR bootloader expects when reflashing a module, with example CAN / ISO-TP traces.
      </p>
      <ol className="steps">
        {FLASH_STEPS.map((step) => (
          <li key={step.step}>
            <strong>{step.title}</strong> <span className="mono muted small">{step.service}</span>
            <p className="mt-1">{step.desc}</p>
            <pre className="mt-2 overflow-x-auto">{step.trace}</pre>
            <p className="mt-2 muted small">{step.sec}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
