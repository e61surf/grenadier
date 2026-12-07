import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { UdsIntro } from "@/components/portal/markup/uds-intro";
import { FlashStepper } from "@/components/portal/flash-stepper";
import { PortalMain } from "@/components/portal/portal-main";

export const metadata: Metadata = { title: "UDS", alternates: markdownAlternate("/uds.md") };

export default function UdsPage() {
  return (
    <PortalMain>
      <section id="tab-uds" className="tab-panel doc">
        <UdsIntro />
        <FlashStepper />
      </section>
    </PortalMain>
  );
}
