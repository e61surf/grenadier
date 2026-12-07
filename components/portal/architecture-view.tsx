import { Suspense } from "react";
import { ArchitectureIntro } from "@/components/portal/markup/architecture-intro";
import { ArchitectureWiring } from "@/components/portal/markup/architecture-wiring";
import { BusExplorer } from "@/components/portal/bus-explorer";
import { EcuRegistry } from "@/components/portal/ecu-registry";
import { PortalMain } from "@/components/portal/portal-main";

export function ArchitectureView() {
  return (
    <PortalMain>
      <section id="tab-overview" className="tab-panel doc">
        <ArchitectureIntro />
        <BusExplorer />
        <ArchitectureWiring />
        <Suspense fallback={null}>
          <EcuRegistry />
        </Suspense>
      </section>
    </PortalMain>
  );
}
